/* Bundled offline from IcestoneTech/video-studio-core@2fc2bc6a74b6f78d802e7a3e8338eb7c74737d4f (@ovs/workbench-ui) */
import { C as Kn, P as rn, O as Wn, a as Xn, b as Fi, d as W, v as on, G as _t, c as Ui, e as Q, s as nt, f as G, T as Bi, V as sn, A as Yn, g as Zn, h as Vi, i as zi, j as ji, r as Hi, k as it, F as Jn, l as St, m as Gi, n as q, o as oe, t as se, p as qi, q as _e, u as xe, L as Qn, w as je, R as wt, x as be, y as Ki, z as vt, W as Et, S as zt, B as Wi, D as Xi, E as Yi, H as Zi, I as Ji } from "./core-schema.js";
import { e as ce, c as dt, s as O, n as j, b as ie, f as ei, r as Mt, o as J, a as Z, l as ge, d as Qi, Z as Qe } from "./zod-vendor.js";
ce([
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
const ea = dt([
  O(),
  j().finite(),
  ie(),
  ei()
]), ta = Mt(O(), ea), na = /* @__PURE__ */ new Set([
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
]), ia = [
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
], aa = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, ra = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], we = "[REDACTED]";
function ti(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function xt(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function oa(t) {
  return ti(t).join("_");
}
function bt(t, e) {
  const n = ti(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const i = n.join("_");
    for (const a of e.secretEnvVars)
      if (t.toLowerCase() === a.toLowerCase() || i === oa(a))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const i of n)
    if (na.has(i))
      return !0;
  for (let i = 0; i < n.length - 1; i += 1) {
    const a = n[i], r = n[i + 1];
    for (const [o, s] of ia)
      if (a === o && r === s)
        return !0;
  }
  return aa.test(t);
}
function ae(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const i = [...new Set(e.secretValues)].filter((a) => a.length > 0).sort((a, r) => r.length - a.length);
    for (const a of i) {
      if (n === a)
        return we;
      if (a.length >= 3)
        n.includes(a) && (n = n.split(a).join(we));
      else if (a.length === 2) {
        const r = new RegExp(
          `(?<![A-Za-z0-9])${xt(a)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(r, we);
      } else {
        const r = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${xt(a)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(r, we);
      }
    }
  }
  for (const i of ra)
    n = n.replace(i, we);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const i of e.secretEnvVars) {
      if (!i)
        continue;
      const a = new RegExp(
        `(["']?${xt(i)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(a, we);
    }
  return n;
}
const sa = 8;
function De(t, e, n = 0, i = /* @__PURE__ */ new WeakSet()) {
  if (n > sa)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return ae(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return ae(String(t), e);
  if (i.has(t))
    return "[CIRCULAR]";
  if (i.add(t), t instanceof Error) {
    const r = {
      name: ae(t.name || "Error", e),
      message: ae(t.message || "", e)
    }, o = t.code;
    o !== void 0 && (r.code = De(
      o,
      e,
      n + 1,
      i
    ));
    const s = t.cause;
    s !== void 0 && (r.cause = De(
      s,
      e,
      n + 1,
      i
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (bt(c, e) ? r[c] = we : r[c] = De(d, e, n + 1, i));
    return Object.freeze(r);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (r) => De(r, e, n + 1, i)
      )
    );
  if (t instanceof Map) {
    const r = {};
    for (const [o, s] of t.entries()) {
      const c = String(o);
      bt(c, e) ? r[c] = we : r[c] = De(s, e, n + 1, i);
    }
    return Object.freeze(r);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (r) => De(r, e, n + 1, i)
      )
    );
  const a = {};
  for (const [r, o] of Object.entries(t))
    bt(r, e) ? a[r] = we : a[r] = De(o, e, n + 1, i);
  return Object.freeze(a);
}
function cn(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [i, a] of Object.entries(t))
    bt(i, e) ? n[i] = we : typeof a == "string" ? n[i] = ae(a, e) : typeof a == "number" ? n[i] = Number.isFinite(a) ? a : null : n[i] = a;
  return Object.freeze(n);
}
class B extends Error {
  code;
  connectorId;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, i = {}) {
    super(ae(n, i.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = i.connectorId, this.retryable = i.retryable ?? ca(e), this.details = cn(
      i.details,
      i.redactionContext
    ), this.remediationHints = Object.freeze(
      (i.remediationHints ?? []).map(
        (a) => ae(a, i.redactionContext)
      )
    ), i.cause !== void 0 && (this.cause = De(
      i.cause,
      i.redactionContext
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
function ca(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function fe(t) {
  return t instanceof B;
}
function da(t, e) {
  const n = [];
  if (e)
    for (const i of t) {
      const a = e(i);
      typeof a == "string" && a.length > 0 && n.push(a);
    }
  return {
    secretEnvVars: [...t],
    ...n.length > 0 ? { secretValues: n } : {}
  };
}
const ni = "1.0.0", ii = ce([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), la = ce([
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
  // Local / Remote DCC Bridges (OVS-10, e.g. Adobe After Effects)
  "dcc:ae-bridge",
  "dcc:comp-roundtrip",
  "dcc:motion-graphics",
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
]), ua = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, ma = O().regex(
  ua,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), ai = dt([
  la,
  ma
]), ri = ce([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), yn = /^[a-z0-9][a-z0-9._-]{1,63}$/, fa = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, pa = /^[A-Z][A-Z0-9_]{1,127}$/, ha = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function ga(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function dn(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), i = e.lastIndexOf(":");
  if (n !== i)
    return null;
  if (n !== -1) {
    const a = e.slice(0, n).toLowerCase(), r = e.slice(n + 1);
    return !a || !ga(r) ? null : { host: a, port: r };
  }
  return { host: e.toLowerCase() };
}
function ln(t, e) {
  if (t.length === 0 || t.length > 253)
    return !1;
  if (t === "localhost")
    return !0;
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(t))
    return t.split(".").map(Number).every((r) => r >= 0 && r <= 255);
  const n = e && t.startsWith("*.") ? t.slice(2) : t;
  if (n.includes("*"))
    return !1;
  const i = n.split(".");
  return e && t.startsWith("*.") && i.length < 2 ? !1 : i.every((a) => ha.test(a));
}
function ba(t) {
  const e = dn(t);
  return e ? ln(e.host, !0) : !1;
}
function oi(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return null;
  let n = e;
  const i = n.indexOf("://");
  if (i !== -1) {
    const r = n.slice(0, i).toLowerCase();
    if (r !== "http" && r !== "https" && r !== "ws" && r !== "wss")
      return null;
    n = n.slice(i + 3);
    const o = n.search(/[/?#]/);
    o !== -1 && (n = n.slice(0, o));
  }
  if (n.includes("@"))
    return null;
  const a = dn(n);
  return !a || !ln(a.host, !1) ? null : a;
}
function jt(t, e) {
  const n = oi(t);
  if (!n)
    return !1;
  for (const i of e) {
    const a = dn(i);
    if (!(!a || !ln(a.host, !0)) && (a.port ?? void 0) === (n.port ?? void 0)) {
      if (a.host.startsWith("*.")) {
        const r = a.host.slice(1);
        if (n.host.endsWith(r) && n.host.length > r.length)
          return !0;
      } else if (a.host === n.host)
        return !0;
    }
  }
  return !1;
}
function Ht(t) {
  if (t.length === 0 || t.includes("\0") || t.trim().length === 0)
    return null;
  const e = t.replace(/\\/g, "/");
  if (!e.startsWith("/"))
    return null;
  const n = e.split("/"), i = [];
  for (const a of n)
    if (!(a === "" || a === ".")) {
      if (a === "..")
        return null;
      i.push(a);
    }
  return `/${i.join("/")}`;
}
function _n(t, e) {
  const n = Ht(t);
  if (!n)
    return !1;
  for (const i of e) {
    const a = Ht(i);
    if (a && (a === "/" || n === a || n.startsWith(`${a}/`)))
      return !0;
  }
  return !1;
}
const va = O().min(1).refine(ba, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), Ia = O().min(1).refine((t) => Ht(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), ka = O().regex(
  pa,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), ya = J({
  networkHosts: Z(va).default([]),
  filesystemRoots: Z(Ia).default([]),
  requiresHostBinary: ie().default(!1),
  secretEnvVars: Z(ka).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), si = J({
  id: O().regex(
    yn,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: O().regex(fa, "Connector version must be valid SemVer"),
  displayName: O().min(1).max(120),
  description: O().max(500).optional(),
  kind: ii,
  capabilities: Z(ai).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: ya,
  fallbackStrategy: ri,
  fallbackConnectorId: O().regex(
    yn,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: ie().default(!1),
  providerId: rn.optional(),
  tier: Kn.optional(),
  headlessOnly: ie().optional()
});
function ci(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: Qe.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: Qe.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: Qe.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: Qe.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: Qe.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const _a = si.superRefine(ci), Sa = J({
  kind: ge("stdio"),
  command: O().min(1),
  args: Z(O()),
  cwd: O().min(1).optional()
}), wa = J({
  kind: ge("streamable-http"),
  endpointUrl: O().url(),
  authHeaderName: O().min(1).optional(),
  authSecretEnvVar: O().min(1).optional()
}), Ma = Qi("kind", [
  Sa,
  wa
]), Ea = ce([
  "passthrough",
  "ovs_standard_adapter"
]), xa = J({
  capability: O().min(1),
  mcpToolName: O().min(1),
  inputMappingMode: Ea,
  timeoutMs: j().int().positive().optional()
}), Aa = si.extend({
  kind: ge("mcp-external"),
  headlessOnly: ge(!0),
  tier: ge("external_enhanced"),
  isMock: ge(!1).default(!1),
  transport: Ma,
  toolBindings: Z(xa).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(ci);
function di(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function Ge(t) {
  const e = _a.parse(t), n = Object.freeze({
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
const li = ce([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), It = J({
  connectorId: O().min(1).optional(),
  status: li,
  latencyMs: j().finite().nonnegative(),
  checkedAt: O().min(1),
  diagnostics: ta.default({}),
  remediationHints: Z(O().min(1)).default([])
}), Ta = J({
  total: j().int().nonnegative(),
  ready: j().int().nonnegative(),
  degraded: j().int().nonnegative(),
  unavailable: j().int().nonnegative(),
  misconfigured: j().int().nonnegative()
});
J({
  overallStatus: li,
  checkedAt: O().min(1),
  totalDurationMs: j().finite().nonnegative(),
  counts: Ta,
  reports: Mt(O(), It),
  entries: Z(It)
});
function Ca(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, i = 0;
  for (const a of t)
    a === "ready" ? e += 1 : a === "degraded" ? n += 1 : a === "misconfigured" && (i += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : i === t.length ? "misconfigured" : "unavailable";
}
function re(t, e, n) {
  const i = It.parse(e), a = cn(
    i.diagnostics,
    n
  ), r = Object.freeze(
    i.remediationHints.map(
      (o) => ae(o, n)
    )
  );
  return Object.freeze({
    connectorId: t,
    status: i.status,
    latencyMs: i.latencyMs,
    checkedAt: i.checkedAt,
    diagnostics: a,
    remediationHints: r
  });
}
const Ra = J({
  networkHosts: Z(O()),
  filesystemRoots: Z(O()),
  requiresHostBinary: ie(),
  requiredSecretEnvVars: Z(O()),
  missingSecretEnvVars: Z(O())
}), Oa = J({
  id: O().min(1),
  version: O().min(1),
  displayName: O().min(1),
  kind: ii,
  tier: Kn.optional(),
  headlessOnly: ie().optional(),
  capabilities: Z(ai),
  fallbackStrategy: ri,
  fallbackConnectorId: O().nullable(),
  isMock: ie(),
  sandboxSummary: Ra,
  health: It.nullable()
}), Na = J({
  total: j().int().nonnegative(),
  ready: j().int().nonnegative(),
  degraded: j().int().nonnegative(),
  unavailable: j().int().nonnegative(),
  misconfigured: j().int().nonnegative(),
  unchecked: j().int().nonnegative(),
  byKind: J({
    "ai-provider": j().int().nonnegative(),
    "dcc-bridge": j().int().nonnegative(),
    "webgpu-effect": j().int().nonnegative(),
    "lut-pack": j().int().nonnegative(),
    "audio-subtitle": j().int().nonnegative(),
    exporter: j().int().nonnegative(),
    "mcp-external": j().int().nonnegative().default(0)
  })
}), $a = J({
  schemaVersion: ge(Xn),
  coreSchemaVersion: ge(Wn),
  connectorSdkVersion: ge(ni),
  generatedAt: O().min(1),
  generatedAtMs: j().int().nonnegative(),
  summary: Na,
  connectors: Z(Oa)
});
function Sn() {
  return globalThis;
}
class La {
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
      addEventListener(n, i, a) {
        if (n === "abort") {
          if (e._aborted) {
            i();
            return;
          }
          e.listeners.set(i, !!a?.once);
        }
      },
      removeEventListener(n, i) {
        n === "abort" && e.listeners.delete(i);
      }
    };
  }
  abort(e) {
    if (this._aborted)
      return;
    this._aborted = !0, this._reason = e;
    const n = [...this.listeners.keys()];
    this.listeners.clear();
    for (const i of n)
      try {
        i();
      } catch {
      }
  }
}
function wn(t, e, n) {
  const i = new La();
  let a = !1, r = !1, o;
  const s = /* @__PURE__ */ new Set(), c = (p) => {
    const f = [...s];
    s.clear();
    for (const g of f)
      g(p);
  }, d = () => {
    if (i.signal.aborted)
      return;
    r = !0;
    const p = n("aborted");
    i.abort(p), c(p);
  }, m = () => {
    if (i.signal.aborted)
      return;
    a = !0;
    const p = n("timeout");
    i.abort(p), c(p);
  };
  if (t?.aborted)
    d();
  else {
    t?.addEventListener?.("abort", d, { once: !0 });
    const p = Sn();
    typeof p.setTimeout == "function" && Number.isFinite(e) && e > 0 && (o = p.setTimeout(m, e));
  }
  const u = () => {
    o !== void 0 && (Sn().clearTimeout?.(o), o = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (p) => i.signal.aborted ? (p.catch(() => {
  }), Promise.reject(
    n(r ? "aborted" : "timeout")
  )) : new Promise((f, g) => {
    let b = !1;
    const w = (y) => {
      b || (b = !0, s.delete(w), g(y));
    };
    s.add(w), p.then(
      (y) => {
        s.delete(w), !b && (b = !0, f(y));
      },
      (y) => {
        s.delete(w), !b && (b = !0, g(y));
      }
    );
  });
  return {
    signal: i.signal,
    isTimedOut: () => a,
    isParentAborted: () => r,
    raceAbort: l,
    dispose: u
  };
}
const Da = 5e3, Pa = 3e4;
function Fa(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Mn(t, e, n) {
  if (t === void 0)
    return e;
  if (!Number.isFinite(t) || t <= 0)
    throw new B(
      "SANDBOX_VIOLATION",
      `timeoutMs must be a positive finite number (received ${String(t)})`,
      {
        connectorId: n,
        retryable: !1
      }
    );
  return t;
}
class Ua {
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
      throw new B(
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
    for (const i of e.sandbox.secretEnvVars)
      this.hasEnvVar(i) || n.push(i);
    return n;
  }
  buildRedactionContext(e) {
    return da(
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
      n = Ge(e.manifest);
    } catch (i) {
      throw new B(
        "INVALID_MANIFEST",
        `Invalid connector manifest: ${i instanceof Error ? i.message : String(i)}`,
        {
          connectorId: typeof e?.manifest?.id == "string" ? e.manifest.id : void 0,
          retryable: !1,
          cause: i
        }
      );
    }
    if (this.entries.has(n.id))
      throw new B(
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
    const e = [...this.entries.values()].map((n) => n.manifest).sort((n, i) => n.id.localeCompare(i.id));
    return Object.freeze(e);
  }
  findByKind(e, n = {}) {
    const i = [...this.entries.values()].filter((a) => !(a.manifest.kind !== e || n.excludeMock && a.manifest.isMock)).sort((a, r) => a.manifest.id.localeCompare(r.manifest.id)).map((a) => a.connector);
    return Object.freeze(i);
  }
  findByCapability(e, n = {}) {
    return this.findByCapabilities([e], n);
  }
  findByCapabilities(e, n = {}) {
    const i = [...this.entries.values()].filter((a) => n.kind && a.manifest.kind !== n.kind || n.excludeMock && a.manifest.isMock ? !1 : e.every(
      (r) => a.manifest.capabilities.includes(r)
    )).sort((a, r) => a.manifest.id.localeCompare(r.manifest.id)).map((a) => a.connector);
    return Object.freeze(i);
  }
  /**
   * Runs a policy-bounded health check for a single connector, isolating
   * thrown errors/timeouts into a structured `ConnectorHealthReport`.
   */
  async healthCheck(e, n = {}) {
    this.assertActive();
    const i = this.entries.get(e);
    if (!i)
      throw new B(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    const a = Mn(
      n.timeoutMs,
      Da,
      e
    ), r = this.now(), o = this.getMissingSecretEnvVars(i.manifest), s = wn(
      n.signal,
      a,
      (d) => new B(
        d === "aborted" ? "ABORTED" : "TIMEOUT",
        d === "aborted" ? `Health check for '${e}' was aborted by caller` : `Health check for '${e}' timed out after ${a}ms`,
        { connectorId: e }
      )
    ), c = this.buildRedactionContext(i.manifest);
    try {
      const d = {
        signal: s.signal,
        timeoutMs: a,
        hasSecretEnv: (b) => i.manifest.sandbox.secretEnvVars.includes(b) ? this.hasEnvVar(b) : !1,
        isHostBinaryAvailable: () => s.raceAbort(this.checkHostBinaryAvailable(i.manifest))
      }, m = await s.raceAbort(
        i.connector.healthCheck(d)
      ), u = Math.max(0, this.now() - r);
      let l = m.status;
      const p = [...m.remediationHints ?? []], f = {
        ...m.diagnostics ?? {}
      };
      o.length > 0 && l === "ready" && (l = "misconfigured", f.missingSecretCount = o.length, p.push(
        `Configure required environment variable(s): ${o.join(", ")}`
      )), i.manifest.sandbox.requiresHostBinary && l === "ready" && !await s.raceAbort(
        this.checkHostBinaryAvailable(i.manifest)
      ) && (l = "unavailable", f.hostBinaryAvailable = !1, p.push(
        `Install or start the required host application for '${i.manifest.displayName}'.`
      ));
      const g = re(
        e,
        {
          ...m,
          connectorId: e,
          status: l,
          latencyMs: Number.isFinite(m.latencyMs) && m.latencyMs >= 0 ? m.latencyMs : u,
          checkedAt: m.checkedAt || new Date(this.now()).toISOString(),
          diagnostics: f,
          remediationHints: p
        },
        c
      );
      return this.entries.get(e) === i && (i.lastHealth = g), g;
    } catch (d) {
      const m = Math.max(0, this.now() - r), u = s.isTimedOut() || fe(d) && d.code === "TIMEOUT", l = s.isParentAborted() || fe(d) && d.code === "ABORTED", p = fe(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? ae(d.message, c) : ae(String(d), c), g = re(
        e,
        {
          connectorId: e,
          status: p,
          latencyMs: m,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: fe(d) ? d.code : u ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
            errorMessage: f
          },
          remediationHints: u ? [
            `Verify '${i.manifest.displayName}' is responsive or increase health check timeout.`
          ] : l ? ["Health check cancelled before completion."] : [
            `Inspect '${i.manifest.displayName}' host/network connectivity and configuration.`
          ]
        },
        c
      );
      return this.entries.get(e) === i && (i.lastHealth = g), g;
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
    const n = this.now(), i = [...this.entries.keys()].sort((d, m) => d.localeCompare(m)), a = await Promise.all(
      i.map((d) => this.healthCheck(d, e))
    ), r = {}, o = {
      total: a.length,
      ready: 0,
      degraded: 0,
      unavailable: 0,
      misconfigured: 0
    };
    for (const d of a) {
      const m = d.connectorId ?? "unknown";
      r[m] = d, o[d.status] += 1;
    }
    const s = Ca(
      a.map((d) => d.status)
    ), c = this.now();
    return Object.freeze({
      overallStatus: s,
      checkedAt: new Date(c).toISOString(),
      totalDurationMs: Math.max(0, c - n),
      counts: Object.freeze(o),
      reports: Object.freeze(r),
      entries: Object.freeze(a)
    });
  }
  /**
   * Enforces capability checks, sandbox boundaries, timeout/abort propagation,
   * and explicit fallback routing when invoking a connector.
   */
  async invokeWithPolicy(e, n, i = {}) {
    this.assertActive();
    const a = this.entries.get(e);
    if (!a)
      throw new B(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    if (i.signal?.aborted)
      throw new B(
        "ABORTED",
        `Invocation of '${e}' aborted before start`,
        { connectorId: e, retryable: !1 }
      );
    const r = Mn(
      i.timeoutMs,
      Pa,
      e
    );
    this.assertCapabilities(a.manifest, i.requiredCapabilities), this.assertSandboxRequestPolicy(a.manifest, i);
    const o = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(a.manifest);
      const I = await this.executeSingle(
        a,
        n,
        i,
        r,
        !1
      ), x = Math.max(0, this.now() - o), C = a.manifest.isMock, M = Object.freeze(C ? [
        `Executed mock connector '${a.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: a.manifest.id,
        requestedConnectorId: a.manifest.id,
        output: I,
        durationMs: x,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: C,
        warnings: M
      });
    } catch (I) {
      if (s = this.normalizeInvocationError(I, a.manifest), !this.isFallbackEligibleError(s, i))
        throw s;
    }
    const c = a.manifest.fallbackStrategy;
    if (!(i.allowFallback ?? !0) || c === "none")
      throw s;
    const m = this.buildRedactionContext(a.manifest), u = i.allowMockFallback ?? this.env.allowMockFallback ?? !0;
    if (c === "mock_sandbox" && !u)
      throw new B(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${a.manifest.id}' failed (${s.code}) and mock_sandbox fallback is disabled by policy`,
        {
          connectorId: a.manifest.id,
          retryable: !1,
          details: {
            primaryErrorCode: s.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            "Enable allowMockFallback or configure a production fallback connector."
          ],
          redactionContext: m,
          cause: s
        }
      );
    const l = this.resolveFallbackEntry(
      a.manifest,
      c,
      i,
      u
    );
    if (!l)
      throw new B(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${a.manifest.id}' failed (${s.code}) and no eligible '${c}' fallback connector is registered`,
        {
          connectorId: a.manifest.id,
          retryable: !1,
          details: {
            primaryErrorCode: s.code,
            fallbackStrategy: c,
            allowMockFallback: u
          },
          remediationHints: [
            ...s.remediationHints,
            `Register an eligible '${c}' fallback connector for '${a.manifest.kind}'.`
          ],
          redactionContext: m,
          cause: s
        }
      );
    if (l.manifest.isMock && (!u || c !== "mock_sandbox"))
      throw new B(
        "FALLBACK_UNAVAILABLE",
        `Fallback connector '${l.manifest.id}' is marked isMock=true and cannot satisfy '${c}' fallback (allowMockFallback=${String(u)})`,
        {
          connectorId: l.manifest.id,
          retryable: !1,
          details: {
            primaryConnectorId: a.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackStrategy: c,
            allowMockFallback: u
          },
          remediationHints: [
            ...s.remediationHints,
            "Configure a non-mock fallback connector or explicitly use fallbackStrategy: 'mock_sandbox' with allowMockFallback enabled."
          ],
          redactionContext: m,
          cause: s
        }
      );
    this.assertCapabilities(l.manifest, i.requiredCapabilities), this.assertSandboxRequestPolicy(l.manifest, i);
    try {
      await this.assertRuntimeAvailability(l.manifest);
    } catch (I) {
      const x = this.normalizeInvocationError(
        I,
        l.manifest
      );
      throw new B(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${a.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${x.code})`,
        {
          connectorId: l.manifest.id,
          retryable: x.retryable,
          details: {
            primaryConnectorId: a.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackErrorCode: x.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ...x.remediationHints
          ],
          redactionContext: this.buildRedactionContext(l.manifest),
          cause: x
        }
      );
    }
    const p = Math.max(0, this.now() - o), f = s.code === "TIMEOUT" ? r : Math.max(1, r - p), g = await this.executeSingle(
      l,
      n,
      i,
      f,
      !0
    ), b = Math.max(0, this.now() - o), w = l.manifest.isMock || c === "mock_sandbox", y = `${s.code}: ${s.message}`, h = [
      `Routed '${a.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return w && h.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: a.manifest.id,
      output: g,
      durationMs: b,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: y,
      isMock: w,
      warnings: Object.freeze(h)
    });
  }
  /**
   * Exports a read-only, deep-frozen diagnostics snapshot compatible with the
   * `orca-video-studio` bridge (`ovs.bridge.v1`, OVS-8). Contains zero secrets.
   */
  getDiagnosticsSnapshot() {
    const e = this.now(), n = [...this.entries.values()].sort(
      (u, l) => u.manifest.id.localeCompare(l.manifest.id)
    ), i = {
      "ai-provider": 0,
      "dcc-bridge": 0,
      "webgpu-effect": 0,
      "lut-pack": 0,
      "audio-subtitle": 0,
      exporter: 0,
      "mcp-external": 0
    };
    let a = 0, r = 0, o = 0, s = 0, c = 0;
    const d = n.map(
      (u) => {
        i[u.manifest.kind] += 1;
        const l = u.lastHealth ? re(
          u.manifest.id,
          u.lastHealth,
          this.buildRedactionContext(u.manifest)
        ) : null;
        l ? l.status === "ready" ? a += 1 : l.status === "degraded" ? r += 1 : l.status === "unavailable" ? o += 1 : s += 1 : c += 1;
        const p = this.getMissingSecretEnvVars(
          u.manifest
        );
        return {
          id: u.manifest.id,
          version: u.manifest.version,
          displayName: u.manifest.displayName,
          kind: u.manifest.kind,
          tier: di(u.manifest),
          ...u.manifest.headlessOnly !== void 0 ? { headlessOnly: u.manifest.headlessOnly } : {},
          capabilities: [...u.manifest.capabilities],
          fallbackStrategy: u.manifest.fallbackStrategy,
          fallbackConnectorId: u.manifest.fallbackConnectorId ?? null,
          isMock: u.manifest.isMock,
          sandboxSummary: {
            networkHosts: [...u.manifest.sandbox.networkHosts],
            filesystemRoots: [...u.manifest.sandbox.filesystemRoots],
            requiresHostBinary: u.manifest.sandbox.requiresHostBinary,
            requiredSecretEnvVars: [...u.manifest.sandbox.secretEnvVars],
            missingSecretEnvVars: p
          },
          health: l
        };
      }
    ), m = $a.parse({
      schemaVersion: Xn,
      coreSchemaVersion: Wn,
      connectorSdkVersion: ni,
      generatedAt: new Date(e).toISOString(),
      generatedAtMs: Math.max(0, Math.floor(e)),
      summary: {
        total: d.length,
        ready: a,
        degraded: r,
        unavailable: o,
        misconfigured: s,
        unchecked: c,
        byKind: i
      },
      connectors: d
    });
    return Fa(m);
  }
  assertCapabilities(e, n) {
    if (!n || n.length === 0)
      return;
    const i = n.filter(
      (a) => !e.capabilities.includes(a)
    );
    if (i.length > 0)
      throw new B(
        "CAPABILITY_NOT_SUPPORTED",
        `Connector '${e.id}' does not declare required capability(ies): ${i.join(", ")}`,
        {
          connectorId: e.id,
          retryable: !1,
          details: { missingCapabilities: i.join(",") },
          remediationHints: [
            `Select a connector declaring: ${i.join(", ")}`
          ]
        }
      );
  }
  assertSandboxRequestPolicy(e, n) {
    if (n.requestedNetworkHosts)
      for (const i of n.requestedNetworkHosts) {
        if (!jt(i, e.sandbox.networkHosts))
          throw new B(
            "SANDBOX_VIOLATION",
            `Connector '${e.id}' is not permitted by its manifest sandbox to access network host '${i}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: { violationType: "network_host", requestedHost: i },
              remediationHints: [
                `Add '${i}' to sandbox.networkHosts only if trusted for '${e.id}'.`
              ]
            }
          );
        if (this.env.allowedNetworkHosts && !jt(i, this.env.allowedNetworkHosts))
          throw new B(
            "SANDBOX_VIOLATION",
            `Host policy blocks network access to '${i}' for connector '${e.id}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "host_network_policy",
                requestedHost: i
              },
              remediationHints: [
                `Allow '${i}' in the host environment network policy if required.`
              ]
            }
          );
      }
    if (n.requestedFilesystemPaths)
      for (const i of n.requestedFilesystemPaths) {
        if (!_n(i, e.sandbox.filesystemRoots))
          throw new B(
            "SANDBOX_VIOLATION",
            `Connector '${e.id}' is not permitted by its manifest sandbox to access path '${i}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "filesystem_root",
                requestedPath: i
              },
              remediationHints: [
                `Keep file access within declared sandbox.filesystemRoots for '${e.id}'.`
              ]
            }
          );
        if (this.env.allowedFilesystemRoots && !_n(i, this.env.allowedFilesystemRoots))
          throw new B(
            "SANDBOX_VIOLATION",
            `Host policy blocks filesystem access to '${i}' for connector '${e.id}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "host_filesystem_policy",
                requestedPath: i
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
      throw new B(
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
      throw new B(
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
  async executeSingle(e, n, i, a, r) {
    const o = e.manifest.id, s = `req_${o}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = wn(
      i.signal,
      a,
      (l) => new B(
        l === "aborted" ? "ABORTED" : "TIMEOUT",
        l === "aborted" ? `Invocation '${s}' on '${o}' was aborted by caller` : `Invocation '${s}' on '${o}' timed out after ${a}ms`,
        {
          connectorId: o,
          retryable: l === "timeout",
          details: { requestId: s, timeoutMs: a }
        }
      )
    ), m = i.onProgress ? (l) => {
      const p = Number.isFinite(l.progress) ? Math.min(1, Math.max(0, l.progress)) : 0;
      i.onProgress?.({
        ...l,
        progress: p,
        isMock: l.isMock ?? e.manifest.isMock
      });
    } : void 0, u = {
      requestId: s,
      signal: d.signal,
      timeoutMs: a,
      isFallbackExecution: r,
      ...m ? { onProgress: m } : {},
      getSecretEnv: (l) => {
        if (!c.has(l))
          throw new B(
            "SANDBOX_VIOLATION",
            `Connector '${o}' attempted to read undeclared secret environment variable '${l}'`,
            {
              connectorId: o,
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
          throw new B(
            "SANDBOX_VIOLATION",
            `Connector '${o}' attempted to probe undeclared secret environment variable '${l}'`,
            {
              connectorId: o,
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
        () => e.connector.invoke(n, u)
      );
      return await d.raceAbort(l);
    } catch (l) {
      const p = this.buildRedactionContext(e.manifest);
      throw d.isParentAborted() ? new B(
        "ABORTED",
        `Invocation '${s}' on '${o}' was aborted by caller`,
        { connectorId: o, retryable: !1, redactionContext: p, cause: l }
      ) : d.isTimedOut() ? new B(
        "TIMEOUT",
        `Invocation '${s}' on '${o}' timed out after ${a}ms`,
        {
          connectorId: o,
          retryable: !0,
          details: { timeoutMs: a },
          redactionContext: p,
          cause: l
        }
      ) : this.normalizeInvocationError(l, e.manifest);
    } finally {
      d.dispose();
    }
  }
  normalizeInvocationError(e, n) {
    const i = n.id, a = this.buildRedactionContext(n);
    if (fe(e))
      return new B(e.code, e.message, {
        connectorId: e.connectorId ?? i,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: a,
        cause: e.cause ?? e
      });
    const r = e instanceof Error ? ae(e.message, a) : ae(String(e), a);
    return new B(
      "INVOCATION_FAILED",
      `Connector '${i}' failed: ${r}`,
      {
        connectorId: i,
        retryable: !1,
        redactionContext: a,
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
  resolveFallbackEntry(e, n, i, a) {
    const r = i.fallbackConnectorId ?? e.fallbackConnectorId;
    if (r) {
      if (r === e.id)
        return;
      const s = this.entries.get(r);
      if (!s)
        return;
      if (s.manifest.isMock) {
        if (!a || n !== "mock_sandbox")
          return;
      } else if (n === "mock_sandbox")
        return;
      return s;
    }
    const o = [...this.entries.values()].filter((s) => s.manifest.id !== e.id).filter((s) => a || !s.manifest.isMock).filter((s) => i.requiredCapabilities && i.requiredCapabilities.length > 0 ? i.requiredCapabilities.every(
      (c) => s.manifest.capabilities.includes(c)
    ) : s.manifest.capabilities.some(
      (c) => e.capabilities.includes(c)
    )).sort((s, c) => s.manifest.id.localeCompare(c.manifest.id));
    if (n === "mock_sandbox")
      return o.find(
        (s) => s.manifest.isMock && s.manifest.kind === e.kind
      ) ?? o.find((s) => s.manifest.isMock);
    if (n === "native_webgpu")
      return o.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary && s.manifest.kind === "webgpu-effect"
      ) ?? o.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary
      );
    if (n === "remote_node")
      return o.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary && s.manifest.sandbox.networkHosts.length > 0
      );
  }
}
const Ba = J({
  preferExternalEnhanced: ie().default(!0),
  silentBuiltinFallback: ie().default(!0),
  forbidMockForProductionOutput: ie().default(!0)
}), Va = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), at = "Using built-in engine (optional external MCP upgrades available)";
function za(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function At(t, e, n, i) {
  if (i.checkHealth === !1) {
    const a = t.getLastHealth(e.id), r = za(a);
    return {
      manifest: e,
      tier: n,
      healthy: r,
      statusLabel: a?.status ?? "unchecked",
      ...a && !r && a.diagnostics.errorMessage ? { failureDetail: String(a.diagnostics.errorMessage) } : {}
    };
  }
  try {
    const a = await t.healthCheck(e.id, {
      ...i.healthTimeoutMs !== void 0 ? { timeoutMs: i.healthTimeoutMs } : {},
      ...i.signal !== void 0 ? { signal: i.signal } : {}
    }), r = a.status === "ready" || a.status === "degraded";
    return {
      manifest: e,
      tier: n,
      healthy: r,
      statusLabel: a.status,
      ...a.diagnostics.errorMessage ? { failureDetail: String(a.diagnostics.errorMessage) } : {}
    };
  } catch (a) {
    const r = a instanceof Error ? a.message : String(a);
    return {
      manifest: e,
      tier: n,
      healthy: !1,
      statusLabel: "unavailable",
      failureDetail: r
    };
  }
}
async function Tt(t, e, n = {}) {
  const i = Ba.parse({
    ...Va,
    ...n.policy ?? {}
  }), a = t.list().filter(
    (p) => p.capabilities.includes(e)
  ), r = [], o = [], s = [];
  for (const p of a) {
    const f = di(p);
    f === "external_enhanced" ? r.push(p) : f === "builtin_baseline" ? o.push(p) : s.push(p);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      r.map(
        (p) => At(t, p, "external_enhanced", n)
      )
    ),
    Promise.all(
      o.map(
        (p) => At(t, p, "builtin_baseline", n)
      )
    )
  ]), m = c.filter((p) => p.healthy), u = c.filter((p) => !p.healthy), l = d.filter((p) => p.healthy);
  if (i.preferExternalEnhanced) {
    const p = m[0];
    if (p)
      return Object.freeze({
        capability: e,
        selectedConnectorId: p.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: l.length > 0
      });
    const f = l[0];
    if (f) {
      if (u.length > 0 && !i.silentBuiltinFallback) {
        const b = u.map((w) => `${w.manifest.id} (${w.statusLabel})`).join(", ");
        throw new B(
          "CONNECTOR_UNAVAILABLE",
          `External enhanced connector(s) unavailable for '${e}' [${b}] and silentBuiltinFallback is disabled`,
          {
            retryable: !0,
            details: {
              capability: e,
              failedExternalCount: u.length
            }
          }
        );
      }
      const g = u.length > 0 ? `External connector(s) unavailable [${u.map(
        (b) => b.failureDetail ? `${b.manifest.id}: ${b.statusLabel} (${b.failureDetail})` : `${b.manifest.id}: ${b.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        ...g !== void 0 ? { fallbackReason: g } : {},
        notice: at
      });
    }
  } else {
    const p = l[0];
    if (p)
      return Object.freeze({
        capability: e,
        selectedConnectorId: p.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        notice: at
      });
    const f = m[0];
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: !1
      });
  }
  if (s.length > 0) {
    if (i.forbidMockForProductionOutput)
      throw new B(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `Capability '${e}' has only dev_mock_only connector(s) [${s.map((g) => g.id).join(", ")}] which are forbidden for production output`,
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
        (g) => At(t, g, "dev_mock_only", n)
      )
    )).find((g) => g.healthy);
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "dev_mock_only",
        upgradedFromBuiltin: !1,
        notice: "Using dev_mock_only connector (non-production mode)"
      });
  }
  throw new B(
    "CAPABILITY_UNAVAILABLE",
    `No healthy production connector is available for capability '${e}'`,
    {
      retryable: !0,
      details: {
        capability: e,
        externalCandidateCount: r.length,
        builtinCandidateCount: o.length
      },
      remediationHints: [
        `Ensure the built-in baseline connector for '${e}' is registered and healthy.`
      ]
    }
  );
}
const ja = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), Ha = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), Ga = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ...ja,
  ...Ha,
  ...Ga,
  ...Fi
});
const qa = "1.0.0", Ka = ce([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), ui = ce([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), Wa = ce([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
ce([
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
const Xa = ce([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), mi = dt([
  O(),
  j().finite(),
  ie()
]), Ya = J({
  id: O().min(1),
  name: O().min(1),
  kind: Xa,
  defaultValue: mi,
  required: ie().default(!1),
  min: j().finite().optional(),
  max: j().finite().optional(),
  description: O().optional()
}), fi = J({
  id: O().min(1),
  name: O().min(1),
  format: ui,
  requiredPlugins: Z(O().min(1)).default([]),
  params: Z(Ya).default([]),
  sourcePath: O().min(1).optional(),
  compName: O().min(1).optional(),
  width: j().int().positive().default(1920),
  height: j().int().positive().default(1080),
  fps: j().finite().positive().default(24),
  durationSec: j().finite().positive().default(5)
}), Za = J({
  status: Wa,
  platform: O().min(1),
  aerenderPath: O().min(1).nullable(),
  version: O().min(1).nullable(),
  installedPlugins: Z(O().min(1)).default([]),
  probeDurationMs: j().finite().nonnegative(),
  diagnostics: Mt(
    O(),
    dt([O(), j().finite(), ie(), ei()])
  ).default({})
}), Ja = /^[A-Z][A-Z0-9_]{1,127}$/;
function Qa(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const i = n[2];
  return !(!i || i.includes("@"));
}
const er = J({
  endpoint: O().min(1).refine(Qa, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: O().regex(
    Ja,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: Z(O().min(1)).default([]),
  enabled: ie().default(!0),
  healthy: ie().optional(),
  timeoutMs: j().int().positive().max(6e5).default(3e4)
}), tr = ce([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), We = J({
  compId: O().min(1),
  templateId: O().min(1),
  templateFormat: ui,
  executionMode: Ka,
  fidelity: tr,
  isMock: ie(),
  projectPath: O().min(1).optional(),
  compName: O().min(1).optional(),
  outputUri: O().min(1),
  paramValues: Mt(O(), mi).default({}),
  renderedAt: O().min(1),
  warnings: Z(O()).default([]),
  mappedParams: Z(O()).optional(),
  unmappedParams: Z(O()).optional()
});
class Oe extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, i = {}) {
    super(ae(n)), this.name = "AeBridgeError", this.code = e, this.retryable = i.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = cn(i.details), this.remediationHints = Object.freeze(
      (i.remediationHints ?? []).map((a) => ae(a))
    ), i.cause !== void 0 && (this.cause = i.cause);
  }
}
function En(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Ct(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(En)), i = [], a = /* @__PURE__ */ new Set();
  for (const r of t) {
    const o = En(r);
    !o || a.has(o) || (a.add(o), n.has(o) || i.push(r.trim()));
  }
  return i;
}
function nr(t) {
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
function xn() {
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
function ir(t) {
  const e = fi.parse(t.template), n = Za.parse(t.hostDiscovery), i = t.remoteNode ? er.parse(t.remoteNode) : null, a = n.status === "ready" && n.aerenderPath !== null, r = !!(i && i.enabled && i.healthy !== !1), o = e.requiredPlugins, s = a ? Ct(o, n.installedPlugins) : [...o], c = r ? Ct(o, i?.availablePlugins ?? []) : [...o], d = a && s.length === 0, m = r && c.length === 0;
  if (o.length > 0) {
    if (t.preferredMode === "remote_ae_node" && m)
      return Object.freeze({
        canExecute: !0,
        selectedMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        diagnosticCode: null,
        reason: `Remote AE node satisfies all required plugins (${o.join(", ")}).`,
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
        reason: `Local After Effects (${n.version ?? "installed"}) satisfies all required plugins (${o.join(", ")}).`,
        missingPlugins: Object.freeze([]),
        remediationOptions: Object.freeze([]),
        warnings: Object.freeze([])
      });
    if (m)
      return Object.freeze({
        canExecute: !0,
        selectedMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        diagnosticCode: null,
        reason: `Local host cannot satisfy required plugins; routed to Remote AE node supporting (${o.join(", ")}).`,
        missingPlugins: Object.freeze([]),
        remediationOptions: Object.freeze([]),
        warnings: Object.freeze([
          "Routed to Tier 4 Remote AE Node because local host lacks required proprietary AE plugins."
        ])
      });
    const u = a ? s : r ? c : Ct(o, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${u.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(u),
      remediationOptions: nr(u),
      warnings: Object.freeze([
        `Missing proprietary AE plugins: ${u.join(", ")}.`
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
  }) : e.format === "aep" ? t.preferredMode === "remote_ae_node" && r ? Object.freeze({
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "Binary .aep routed to preferred Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : Object.freeze(a ? {
    canExecute: !0,
    selectedMode: "local_aerender",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: `Binary .aep routed to local Adobe After Effects (${n.version ?? "ready"}).`,
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  } : r ? {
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
    remediationOptions: xn(),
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
  }) : t.preferredMode === "remote_ae_node" && r ? Object.freeze({
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "MOGRT template routed to preferred Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : a ? Object.freeze({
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
    remediationOptions: Object.freeze(r ? [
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
  }) : r ? Object.freeze({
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
    remediationOptions: xn(),
    warnings: Object.freeze([])
  });
}
function X(t) {
  return Object.freeze(t);
}
const ar = Object.freeze([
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
      X({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      X({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      X({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F8FAFC",
        required: !1
      }),
      X({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      X({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      X({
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
      X({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      X({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      X({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#A78BFA",
        required: !1
      }),
      X({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#EEF2FF",
        required: !1
      }),
      X({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      X({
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
      X({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      X({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      X({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#34D399",
        required: !1
      }),
      X({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      X({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      X({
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
      X({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      X({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      X({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      X({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#FBBF24",
        required: !1
      }),
      X({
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
      X({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !0
      }),
      X({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#0F172A",
        required: !1
      }),
      X({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      X({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      X({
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
      X({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      X({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      X({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      X({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#0C0E13",
        required: !1
      }),
      X({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      X({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function pi(t) {
  return ar.find((e) => e.id === t);
}
function ke(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
  const n = t.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(n)) {
    const i = Number.parseInt(n[0] + n[0], 16), a = Number.parseInt(n[1] + n[1], 16), r = Number.parseInt(n[2] + n[2], 16);
    return { r: i, g: a, b: r, a: 255 };
  }
  if (/^[0-9a-fA-F]{6}$/.test(n)) {
    const i = Number.parseInt(n.slice(0, 2), 16), a = Number.parseInt(n.slice(2, 4), 16), r = Number.parseInt(n.slice(4, 6), 16);
    return { r: i, g: a, b: r, a: 255 };
  }
  if (/^[0-9a-fA-F]{8}$/.test(n)) {
    const i = Number.parseInt(n.slice(0, 2), 16), a = Number.parseInt(n.slice(2, 4), 16), r = Number.parseInt(n.slice(4, 6), 16), o = Number.parseInt(n.slice(6, 8), 16);
    return { r: i, g: a, b: r, a: o };
  }
  return e;
}
function Ye(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function An(t) {
  return 1 - (1 - Ye(t)) ** 3;
}
function rr(t) {
  const e = Ye(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Rt(t, e, n, i) {
  const a = Ye(n.a / 255 * i);
  if (a <= 0) return;
  const r = (t[e + 3] ?? 0) / 255, o = a + r * (1 - a);
  if (o <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * a + s * r * (1 - a)) / o), t[e + 1] = Math.round((n.g * a + c * r * (1 - a)) / o), t[e + 2] = Math.round((n.b * a + d * r * (1 - a)) / o), t[e + 3] = Math.round(o * 255);
}
function hi(t, e, n) {
  const i = new Uint8ClampedArray(t * e * 4);
  for (const a of n) {
    const r = Ye(a.opacity);
    if (!(r <= 0)) {
      if (a.kind === "rect") {
        const o = Math.max(0, Math.floor(a.x)), s = Math.max(0, Math.floor(a.y)), c = Math.min(t, Math.ceil(a.x + a.width)), d = Math.min(e, Math.ceil(a.y + a.height));
        for (let m = s; m < d; m++)
          for (let u = o; u < c; u++)
            Rt(i, (m * t + u) * 4, a.color, r);
      } else if (a.kind === "circle") {
        const o = Math.max(0, a.radius), s = o * o, c = Math.max(0, Math.floor(a.cx - o)), d = Math.max(0, Math.floor(a.cy - o)), m = Math.min(t, Math.ceil(a.cx + o)), u = Math.min(e, Math.ceil(a.cy + o));
        for (let l = d; l < u; l++)
          for (let p = c; p < m; p++) {
            const f = p + 0.5 - a.cx, g = l + 0.5 - a.cy;
            f * f + g * g <= s && Rt(i, (l * t + p) * 4, a.color, r);
          }
      } else if (a.kind === "text") {
        const o = a.text;
        if (o.length === 0) continue;
        const s = Math.max(2, Math.round(a.fontSize * 0.55)), c = Math.max(3, Math.round(a.fontSize * 0.8)), d = o.length * s;
        let m = a.x;
        a.align === "center" ? m = a.x - d / 2 : a.align === "right" && (m = a.x - d);
        for (let u = 0; u < o.length; u++) {
          const l = o.charCodeAt(u);
          if (l === 32) continue;
          const p = Math.max(0, Math.floor(m + u * s)), f = Math.min(t, Math.ceil(m + u * s + Math.max(1, s - 1))), g = l % 3, b = Math.max(0, Math.floor(a.y - c + g)), w = Math.min(e, Math.ceil(a.y));
          for (let y = b; y < w; y++)
            for (let h = p; h < f; h++)
              (h - p + (y - b) + l) % 5 !== 0 && Rt(i, (y * t + h) * 4, a.color, r);
        }
      }
    }
  }
  return i;
}
function or(t, e) {
  const n = {};
  for (const i of t.params) {
    const a = e?.[i.id];
    if (a !== void 0)
      if (i.kind === "number" && typeof a == "number" && Number.isFinite(a)) {
        const r = i.min !== void 0 ? Math.max(i.min, a) : a;
        n[i.id] = i.max !== void 0 ? Math.min(i.max, r) : r;
      } else i.kind === "boolean" && typeof a == "boolean" || (i.kind === "text" || i.kind === "color" || i.kind === "media") && typeof a == "string" ? n[i.id] = a : n[i.id] = i.defaultValue;
    else
      n[i.id] = i.defaultValue;
  }
  return n;
}
function sr(t) {
  const e = pi(t.templateId);
  if (!e)
    throw new Oe(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), i = Math.max(16, Math.round(t.height ?? e.height)), a = t.fps ?? e.fps, r = t.durationSec ?? e.durationSec, o = Math.max(1, Math.round(a * r)), s = Math.max(0, Math.min(o - 1, Math.floor(t.frameIndex))), c = s / a, d = o > 1 ? s / (o - 1) : 1, m = An(Math.min(1, d / 0.25)), u = or(e, t.params), l = n / 1920, p = i / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const b = String(u.headline ?? ""), w = String(u.subheadline ?? ""), y = ke(String(u.primaryColor ?? "#F8FAFC")), h = ke(String(u.accentColor ?? "#38BDF8")), I = Number(u.fontSize ?? 92) * p;
      !!(u.transparentBg ?? !0) || f.push({
        kind: "rect",
        id: "bg",
        x: 0,
        y: 0,
        width: n,
        height: i,
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: 1
      });
      const C = Math.round(n * 0.42 * m);
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round((n - C) / 2),
        y: Math.round(i * 0.52),
        width: C,
        height: Math.max(2, Math.round(10 * p)),
        color: h,
        opacity: m
      }), f.push({
        kind: "text",
        id: "headline",
        text: b,
        x: n / 2,
        y: Math.round(i * 0.48 + (1 - m) * 40 * p),
        fontSize: I,
        color: y,
        opacity: m,
        align: "center"
      }), w.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: w,
        x: n / 2,
        y: Math.round(i * 0.62),
        fontSize: Math.max(8, I * 0.38),
        color: h,
        opacity: An(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const b = String(u.speakerName ?? ""), w = String(u.speakerRole ?? ""), y = ke(String(u.brandColor ?? "#A78BFA")), h = ke(String(u.textColor ?? "#EEF2FF")), I = Number(u.offsetX ?? 96) * l, x = !!(u.showAccentRail ?? !0), C = Math.round(n * 0.38 * m), M = Math.max(12, Math.round(i * 0.14)), _ = Math.round(i * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x: I,
        y: _,
        width: C,
        height: M,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: m
      }), x && f.push({
        kind: "rect",
        id: "rail",
        x: I,
        y: _,
        width: Math.max(2, Math.round(12 * l)),
        height: M,
        color: y,
        opacity: m
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: b,
        x: I + Math.round(32 * l),
        y: _ + Math.round(M * 0.48),
        fontSize: Math.max(8, 42 * p),
        color: h,
        opacity: m,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: w,
        x: I + Math.round(32 * l),
        y: _ + Math.round(M * 0.82),
        fontSize: Math.max(6, 24 * p),
        color: y,
        opacity: m,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const b = String(u.featureTitle ?? ""), w = String(u.badgeLabel ?? ""), y = ke(String(u.accentColor ?? "#34D399")), h = Math.round(Number(u.anchorX ?? 0.62) * n), I = Math.round(Number(u.anchorY ?? 0.42) * i);
      if (!!(u.showPulse ?? !0)) {
        const _ = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: h,
          cy: I,
          radius: Math.max(3, 24 * p * _),
          color: y,
          opacity: 0.35 * m
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: h,
        cy: I,
        radius: Math.max(2, 10 * p),
        color: y,
        opacity: m
      });
      const C = Math.min(n - Math.round(n * 0.3), h + Math.round(36 * l)), M = Math.max(8, I - Math.round(44 * p));
      f.push({
        kind: "rect",
        id: "callout_box",
        x: C,
        y: M,
        width: Math.max(20, Math.round(n * 0.28 * m)),
        height: Math.max(12, Math.round(88 * p)),
        color: { r: 15, g: 23, b: 42, a: 235 },
        opacity: m
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: w,
        x: C + Math.round(18 * l),
        y: M + Math.round(32 * p),
        fontSize: Math.max(6, 20 * p),
        color: y,
        opacity: m,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: b,
        x: C + Math.round(18 * l),
        y: M + Math.round(68 * p),
        fontSize: Math.max(7, 26 * p),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: m,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const b = Number(u.metricTarget ?? 10), w = String(u.metricSuffix ?? ""), y = String(u.metricLabel ?? ""), h = ke(String(u.accentColor ?? "#FBBF24")), x = !!(u.animateCountUp ?? !0) ? Math.round(b * m) : b, C = Math.round(n * 0.32), M = Math.round(i * 0.22), _ = Math.round(n * 0.08), S = Math.round(i * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: _,
        y: S,
        width: C,
        height: M,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: m
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: _,
        y: S,
        width: Math.round(C * m),
        height: Math.max(2, Math.round(8 * p)),
        color: h,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${x}${w}`,
        x: _ + Math.round(28 * l),
        y: S + Math.round(M * 0.56),
        fontSize: Math.max(10, 64 * p),
        color: h,
        opacity: m,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: y,
        x: _ + Math.round(28 * l),
        y: S + Math.round(M * 0.84),
        fontSize: Math.max(6, 24 * p),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: m,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const b = ke(String(u.primaryColor ?? "#38BDF8")), w = ke(String(u.secondaryColor ?? "#0F172A")), y = String(u.brandMarkText ?? "ORCA"), h = Number(u.stripeWidthRatio ?? 0.18), I = !!(u.reverseDirection ?? !1), x = rr(d), C = n * (1 + h), M = I ? n - x * C : x * C - n * h, _ = Math.max(4, Math.round(n * h));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(M - (I ? -_ : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: i,
        color: w,
        opacity: 0.95
      }), f.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(M),
        y: 0,
        width: _,
        height: i,
        color: b,
        opacity: 1
      }), y.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: y,
        x: n / 2,
        y: i * 0.54,
        fontSize: Math.max(10, 72 * p),
        color: { r: 255, g: 255, b: 255, a: 255 },
        opacity: 1 - Math.abs(d - 0.5) * 4,
        align: "center"
      });
      break;
    }
    case "ovs_tpl_logo_endcard": {
      const b = String(u.brandName ?? ""), w = String(u.ctaText ?? ""), y = ke(String(u.primaryColor ?? "#38BDF8")), h = ke(String(u.backgroundColor ?? "#0C0E13"));
      !!(u.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: i,
        color: h,
        opacity: 1
      }), f.push({
        kind: "circle",
        id: "logo_emblem",
        cx: n / 2,
        cy: i * 0.36,
        radius: Math.max(6, 56 * p * m),
        color: y,
        opacity: m
      }), f.push({
        kind: "text",
        id: "brand_wordmark",
        text: b,
        x: n / 2,
        y: i * 0.56,
        fontSize: Math.max(10, 68 * p),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: m,
        align: "center"
      });
      const x = Math.round(n * 0.28), C = Math.max(10, Math.round(64 * p));
      f.push({
        kind: "rect",
        id: "cta_pill",
        x: Math.round((n - x) / 2),
        y: Math.round(i * 0.66),
        width: x,
        height: C,
        color: y,
        opacity: m
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: w,
        x: n / 2,
        y: Math.round(i * 0.66 + C * 0.7),
        fontSize: Math.max(6, 26 * p),
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: m,
        align: "center"
      });
      break;
    }
  }
  const g = hi(n, i, f);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: o,
    timeSec: c,
    progress: d,
    width: n,
    height: i,
    alphaMode: "straight",
    rgba: g,
    drawOps: Object.freeze(f),
    resolvedParams: Object.freeze(u)
  });
}
function he(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function gi(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((r) => Number(r));
  return e.some((r) => !Number.isFinite(r)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((r) => Math.round(Ye(r) * 255)) : e.map((r) => Math.max(0, Math.min(255, Math.round(r))))).map((r) => r.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function cr(t, e) {
  const n = he(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const r = n.k.map((o) => he(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const s = Array.isArray(o.s) ? Number(o.s[0]) : Number(o.s ?? e), c = o.e !== void 0 ? Array.isArray(o.e) ? Number(o.e[0]) : Number(o.e) : void 0;
      return {
        t: Number(o.t),
        s: Number.isFinite(s) ? s : e,
        ...c !== void 0 && Number.isFinite(c) ? { e: c } : {}
      };
    }).sort((o, s) => o.t - s.t);
    return {
      animated: r.length > 0,
      staticValue: r[0]?.s ?? e,
      keyframes: r
    };
  }
  const a = Array.isArray(n.k) ? Number(n.k[0]) : Number(n.k ?? e);
  return {
    animated: !1,
    staticValue: Number.isFinite(a) ? a : e,
    keyframes: []
  };
}
function Tn(t, e) {
  const n = he(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const a = n.k.map((r) => he(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const o = Array.isArray(r.s) ? r.s : e, s = Array.isArray(r.e) ? r.e : void 0, c = Number(o[0] ?? e[0]), d = Number(o[1] ?? e[1]), m = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let u;
      if (s) {
        const l = Number(s[0] ?? m[0]), p = Number(s[1] ?? m[1]);
        u = [Number.isFinite(l) ? l : m[0], Number.isFinite(p) ? p : m[1]];
      }
      return { t: Number(r.t), s: m, ...u ? { e: u } : {} };
    }).sort((r, o) => r.t - o.t);
    return {
      animated: a.length > 0,
      staticValue: a[0]?.s ?? e,
      keyframes: a
    };
  }
  if (Array.isArray(n.k)) {
    const a = Number(n.k[0] ?? e[0]), r = Number(n.k[1] ?? e[1]);
    return {
      animated: !1,
      staticValue: [
        Number.isFinite(a) ? a : e[0],
        Number.isFinite(r) ? r : e[1]
      ],
      keyframes: []
    };
  }
  return { animated: !1, staticValue: e, keyframes: [] };
}
function bi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = he(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const i = he(n.c);
          if (i && Array.isArray(i.k)) {
            const a = gi(i.k);
            if (a) return a;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const i = bi(n.it);
          if (i) return i;
        }
      }
    }
}
function dr(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (u) {
      throw new Oe(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${u instanceof Error ? u.message : String(u)}`,
        { cause: u }
      );
    }
  else
    e = t;
  const n = he(e);
  if (!n)
    throw new Oe(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const i = Number(n.w), a = Number(n.h), r = Number(n.fr), o = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(a) || a <= 0 || !Number.isFinite(r) || r <= 0 || !Number.isFinite(s) || s <= o)
    throw new Oe(
      "LOTTIE_PARSE_ERROR",
      "Lottie document requires valid positive w, h, fr, and op > ip",
      {
        details: {
          w: Number.isFinite(i) ? i : null,
          h: Number.isFinite(a) ? a : null,
          fr: Number.isFinite(r) ? r : null
        }
      }
    );
  if (!Array.isArray(n.layers))
    throw new Oe(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], m = [];
  for (let u = 0; u < n.layers.length; u++) {
    const l = he(n.layers[u]);
    if (!l) continue;
    const p = typeof l.ind == "number" ? l.ind : u + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${p}`, g = l.ty, b = g === 1 ? "solid" : g === 3 ? "null" : g === 4 ? "shape" : g === 5 ? "text" : "other", w = he(l.ks) ?? {}, y = cr(w.o, 100), h = Tn(w.p, [i / 2, a / 2]), I = Tn(w.s, [100, 100]);
    let x, C, M, _, S;
    if (b === "solid")
      typeof l.sc == "string" && (M = l.sc, m.push(f)), _ = typeof l.sw == "number" ? l.sw : i, S = typeof l.sh == "number" ? l.sh : a;
    else if (b === "shape")
      M = bi(l.shapes), M && m.push(f);
    else if (b === "text") {
      const R = he(l.t), N = he(R?.d), E = Array.isArray(N?.k) ? N.k : [], k = he(E[0]), F = he(k?.s);
      F && (typeof F.t == "string" && (x = F.t, d.push(f)), typeof F.s == "number" && F.s > 0 && (C = F.s), M = gi(F.fc) ?? "#FFFFFF", m.push(f));
    }
    c.push(
      Object.freeze({
        ind: p,
        name: f,
        kind: b,
        inPoint: typeof l.ip == "number" ? l.ip : o,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: y,
        position: h,
        scale: I,
        ...x !== void 0 ? { text: x } : {},
        ...C !== void 0 ? { fontSize: C } : {},
        ...M !== void 0 ? { colorHex: M } : {},
        ..._ !== void 0 ? { solidWidth: _ } : {},
        ...S !== void 0 ? { solidHeight: S } : {}
      })
    );
  }
  return Object.freeze({
    version: typeof n.v == "string" ? n.v : "5.9.0",
    name: typeof n.nm == "string" && n.nm.length > 0 ? n.nm : "Lottie Comp",
    frameRate: r,
    inPoint: o,
    outPoint: s,
    width: i,
    height: a,
    layers: Object.freeze(c),
    editableTextLayers: Object.freeze([...new Set(d)]),
    editableColorLayers: Object.freeze([...new Set(m)])
  });
}
function lr(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let a = 0; a < t.keyframes.length - 1; a++) {
    const r = t.keyframes[a], o = t.keyframes[a + 1];
    if (e >= r.t && e <= o.t) {
      const s = o.t - r.t, c = s > 0 ? (e - r.t) / s : 1, d = r.e ?? o.s;
      return r.s + (d - r.s) * c;
    }
  }
  const i = t.keyframes[t.keyframes.length - 1];
  return i.e ?? i.s;
}
function Cn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let a = 0; a < t.keyframes.length - 1; a++) {
    const r = t.keyframes[a], o = t.keyframes[a + 1];
    if (e >= r.t && e <= o.t) {
      const s = o.t - r.t, c = s > 0 ? (e - r.t) / s : 1, d = r.e ?? o.s;
      return [
        r.s[0] + (d[0] - r.s[0]) * c,
        r.s[1] + (d[1] - r.s[1]) * c
      ];
    }
  }
  const i = t.keyframes[t.keyframes.length - 1];
  return i.e ?? i.s;
}
function ur(t, e, n = {}) {
  const i = Math.max(16, Math.round(n.width ?? t.width)), a = Math.max(16, Math.round(n.height ?? t.height)), r = i / t.width, o = a / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let u = t.layers.length - 1; u >= 0; u--) {
    const l = t.layers[u], p = s >= l.inPoint && s < l.outPoint, f = Ye(lr(l.opacity, s) / 100), g = Cn(l.position, s), b = Cn(l.scale, s), w = n.textOverrides?.[l.name], y = n.colorOverrides?.[l.name], h = w ?? l.text, I = ke(y ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: p,
        opacity: f,
        position: g,
        scale: b,
        ...h !== void 0 ? { text: h } : {},
        color: I
      })
    ), !p || f <= 0) continue;
    const x = g[0] * r, C = g[1] * o, M = Math.max(0.05, b[0] / 100), _ = Math.max(0.05, b[1] / 100);
    if (l.kind === "solid") {
      const S = (l.solidWidth ?? t.width) * r * M, R = (l.solidHeight ?? t.height) * o * _;
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: x - S / 2,
        y: C - R / 2,
        width: S,
        height: R,
        color: I,
        opacity: f
      });
    } else if (l.kind === "shape") {
      const S = Math.max(8, t.width * 0.25 * r * M), R = Math.max(8, t.height * 0.12 * o * _);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: x - S / 2,
        y: C - R / 2,
        width: S,
        height: R,
        color: I,
        opacity: f
      });
    } else l.kind === "text" && h !== void 0 && d.push({
      kind: "text",
      id: `lottie_${l.ind}`,
      text: h,
      x,
      y: C,
      fontSize: Math.max(8, (l.fontSize ?? 48) * o * _),
      color: I,
      opacity: f,
      align: "center"
    });
  }
  const m = hi(i, a, d);
  return Object.freeze({
    name: t.name,
    frameIndex: s,
    timeSec: (s - t.inPoint) / t.frameRate,
    width: i,
    height: a,
    alphaMode: "straight",
    layers: Object.freeze(c),
    drawOps: Object.freeze(d),
    rgba: m
  });
}
function Rn(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const i = `${e}_${n}`;
  return t.add(i), i;
}
function mr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const i of n.clips)
      for (const a of i.takes)
        e.add(a.id);
  return e;
}
function Ps(t) {
  const { project: e, clipId: n, expectedProjectRevision: i, actor: a, applyMode: r } = t;
  if (i !== e.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      message: `Expected project revision ${i}, but current revision is ${e.revision}.`
    };
  if (a === "orca-plugin" && r === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      currentRevision: e.revision,
      message: "Actor 'orca-plugin' cannot directly commit AE round-trip mutations; use applyMode='propose_only' and require human confirmation."
    };
  const o = We.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = W(e), d = W(e);
  let m = null, u = null;
  for (const x of d.tracks) {
    const C = x.clips.find((M) => M.id === n);
    if (C) {
      m = x.id, u = C;
      break;
    }
  }
  if (!u || !m)
    return {
      ok: !1,
      code: "CLIP_NOT_FOUND",
      currentRevision: e.revision,
      message: `Clip '${n}' was not found in project '${e.id}'.`
    };
  const l = mr(d), p = u.takes.map(
    (x) => x.status === "active" ? { ...x, status: "candidate" } : { ...x }
  );
  if (p.length === 0) {
    const x = Rn(
      l,
      `take_${u.id}_original`
    );
    p.push({
      id: x,
      clipId: u.id,
      providerId: "comfyui",
      label: `Original Media (${u.name})`,
      status: "candidate",
      mediaRef: W(u.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = Rn(
    l,
    t.renderTakeId ?? `take_ae_${o.compId}`
  ), g = t.renderTakeLabel ?? `AE Bridge (${o.executionMode}${o.isMock ? " · MOCK" : ""})`, b = {
    uri: o.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: o
    }
  }, w = {
    id: f,
    clipId: u.id,
    providerId: o.isMock ? "mock" : "comfyui",
    label: g,
    status: "active",
    mediaRef: W(b),
    createdAt: o.renderedAt
  };
  p.push(w);
  const y = u.metadata ?? {}, h = y.originalMediaRef ?? W(u.mediaRef);
  if (u.takes = p, u.activeTakeId = f, u.mediaRef = b, u.metadata = {
    ...y,
    originalMediaRef: h,
    aeCompRef: o
  }, r === "propose_only")
    return {
      ok: !0,
      applied: !1,
      project: c,
      proposal: {
        clipId: u.id,
        trackId: m,
        expectedProjectRevision: i,
        proposedTakeId: f,
        proposedClip: W(u),
        provenance: o
      }
    };
  if (!Number.isSafeInteger(d.revision + 1) || d.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${d.revision} cannot be safely incremented.`
    );
  d.revision = e.revision + 1, d.updatedAt = s;
  const I = on(d);
  return I.valid ? {
    ok: !0,
    applied: !0,
    project: d,
    previousProject: c,
    trackId: m,
    clipId: u.id,
    takeId: f,
    provenance: o
  } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    currentRevision: e.revision,
    message: `AE round-trip commit violated project invariants: ${I.issues.map((x) => `${x.code}@${x.path}: ${x.message}`).join("; ")}`
  };
}
const On = Ge({
  id: "dcc.adobe.after-effects",
  version: qa,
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
function fr() {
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
function pr(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class Fs {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? fr, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? pr(this.remoteNodeConfig.endpoint) : null, i = On.sandbox, a = [
      .../* @__PURE__ */ new Set([
        ...i.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], r = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = Ge({
      ...On,
      ...e.manifestOverrides,
      isMock: e.manifestOverrides?.isMock ?? !!e.localRunner?.isMock,
      sandbox: {
        ...i,
        ...e.manifestOverrides?.sandbox,
        networkHosts: a,
        secretEnvVars: r
      }
    });
  }
  async healthCheck(e) {
    const n = this.now(), i = await this.discoverHostFn();
    let a = null;
    this.remoteTransport && !e.signal.aborted && (a = (await this.remoteTransport.healthCheck(e.signal)).healthy);
    const r = i.status === "ready" && i.aerenderPath !== null, o = r || a === !0 ? "ready" : "degraded", s = [];
    return r || (s.push(
      "Local Adobe After Effects was not found; Tier 2 Native Motion & Lottie engine is active for zero-AE rendering."
    ), a || s.push(
      "Configure a Tier 4 Remote AE Render Node or install Adobe After Effects locally to render binary .aep projects or proprietary AE plugins."
    )), re(this.manifest.id, {
      connectorId: this.manifest.id,
      status: o,
      latencyMs: Math.max(0, this.now() - n),
      checkedAt: new Date(this.now()).toISOString(),
      diagnostics: {
        localAeStatus: i.status,
        localAeVersion: i.version,
        installedPluginCount: i.installedPlugins.length,
        tier2NativeMotionReady: !0,
        remoteNodeHealthy: a,
        activeDefaultTier: r ? "local_aerender" : a ? "remote_ae_node" : "native_motion_webgpu"
      },
      remediationHints: s
    });
  }
  async invoke(e, n) {
    if (n.signal.aborted)
      throw new B(
        "ABORTED",
        "After Effects bridge invocation was aborted before start.",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = fi.parse(e.template), a = await this.discoverHostFn(), r = ir({
      template: i,
      hostDiscovery: a,
      remoteNode: this.remoteNodeConfig,
      preferredMode: e.preferredMode,
      allowAiVfxFallback: e.allowAiVfxFallback,
      hasNativeFallbackMapping: e.hasNativeFallbackMapping ?? !0
    });
    if (e.operation === "plan_route" || !r.canExecute || !r.selectedMode)
      return Object.freeze({
        executed: !1,
        hostDiscovery: a,
        route: r,
        provenance: null,
        isMock: this.manifest.isMock,
        warnings: r.warnings
      });
    const o = e.jobId ?? `ae_job_${n.requestId}`, s = new Date(this.now()).toISOString(), c = e.params ?? {};
    if (r.selectedMode === "local_aerender") {
      if (!this.localRunner)
        throw new Oe(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!a.aerenderPath)
        throw new Oe(
          "INVALID_AE_BINARY_PATH",
          "Tier 1 local_aerender selected without a valid aerender binary path."
        );
      const m = await this.localRunner.render({
        jobId: o,
        aerenderPath: a.aerenderPath,
        template: i,
        params: c,
        outputPath: e.outputPath ?? `/tmp/${o}.mov`,
        signal: n.signal,
        onProgress: (l, p) => {
          n.onProgress?.({
            progress: l,
            stage: "local_aerender",
            message: p,
            isMock: this.localRunner?.isMock
          });
        }
      }), u = We.parse({
        compId: o,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "local_aerender",
        fidelity: m.isMock ? "mock_render" : "exact_ae_render",
        isMock: m.isMock,
        projectPath: i.sourcePath,
        compName: i.compName ?? i.name,
        outputUri: m.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...r.warnings, ...m.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: a,
        route: r,
        provenance: u,
        isMock: m.isMock,
        warnings: Object.freeze([...r.warnings, ...m.warnings])
      });
    }
    if (r.selectedMode === "native_motion_webgpu") {
      n.onProgress?.({
        progress: 0.25,
        stage: "native_motion_webgpu",
        message: `Evaluating Tier 2 motion frame for '${i.id}'`,
        isMock: !1
      });
      const m = e.previewFrameIndex ?? 12;
      if (i.format === "lottie_json") {
        if (e.lottieDocument === void 0)
          throw new Oe(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = dr(e.lottieDocument), g = {}, b = {};
        for (const [h, I] of Object.entries(c))
          typeof I == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(I.trim()) ? b[h] = I : g[h] = I);
        const w = ur(f, m, {
          textOverrides: g,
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
        const y = We.parse({
          compId: o,
          templateId: i.id,
          templateFormat: i.format,
          executionMode: "native_motion_webgpu",
          fidelity: "native_motion_exact",
          isMock: !1,
          compName: f.name,
          outputUri: `ovs://native-motion/lottie/${encodeURIComponent(o)}.rgba`,
          paramValues: c,
          renderedAt: s,
          warnings: [...r.warnings]
        });
        return Object.freeze({
          executed: !0,
          hostDiscovery: a,
          route: r,
          provenance: y,
          lottieFrame: w,
          isMock: !1,
          warnings: r.warnings
        });
      }
      const u = i.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : pi(i.id)?.id ?? "ovs_tpl_kinetic_title", l = sr({
        templateId: u,
        frameIndex: m,
        width: e.width ?? i.width,
        height: e.height ?? i.height,
        fps: i.fps,
        durationSec: i.durationSec,
        params: c
      });
      n.onProgress?.({
        progress: 1,
        stage: "native_motion_webgpu",
        message: "Tier 2 Native Motion frame evaluation complete",
        isMock: !1
      });
      const p = We.parse({
        compId: o,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "native_motion_webgpu",
        fidelity: r.fidelity ?? "native_motion_exact",
        isMock: !1,
        compName: u,
        outputUri: `ovs://native-motion/${encodeURIComponent(u)}/${encodeURIComponent(o)}.rgba`,
        paramValues: l.resolvedParams,
        renderedAt: s,
        warnings: [...r.warnings],
        ...e.mappedParams ? { mappedParams: [...e.mappedParams] } : {},
        ...e.unmappedParams ? { unmappedParams: [...e.unmappedParams] } : {}
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: a,
        route: r,
        provenance: p,
        nativeFrame: l,
        isMock: !1,
        warnings: r.warnings
      });
    }
    if (r.selectedMode === "remote_ae_node") {
      if (!this.remoteTransport)
        throw new Oe(
          "REMOTE_AE_NODE_UNREACHABLE",
          "Tier 4 remote_ae_node selected, but no RemoteAeTransport was configured."
        );
      n.onProgress?.({
        progress: 0.2,
        stage: "remote_ae_node",
        message: `Submitting job '${o}' to Remote AE Node`,
        isMock: !1
      });
      const m = await this.remoteTransport.submitJob(
        {
          jobId: o,
          templateId: i.id,
          templateFormat: i.format,
          compName: i.compName ?? i.name,
          params: c,
          width: e.width ?? i.width,
          height: e.height ?? i.height,
          fps: i.fps,
          durationSec: i.durationSec
        },
        n.signal
      );
      n.onProgress?.({
        progress: 1,
        stage: "remote_ae_node",
        message: `Remote AE job '${m.jobId}' ${m.status}`,
        isMock: !1
      });
      const u = We.parse({
        compId: m.jobId,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        isMock: !1,
        compName: i.compName ?? i.name,
        outputUri: m.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...r.warnings, ...m.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: a,
        route: r,
        provenance: u,
        isMock: !1,
        warnings: Object.freeze([...r.warnings, ...m.warnings])
      });
    }
    n.onProgress?.({
      progress: 1,
      stage: "ai_vfx_and_ffmpeg",
      message: "Prepared Tier 3 AI VFX + FFmpeg proxy job descriptor",
      isMock: !1
    });
    const d = We.parse({
      compId: o,
      templateId: i.id,
      templateFormat: i.format,
      executionMode: "ai_vfx_and_ffmpeg",
      fidelity: "ai_vfx_proxy",
      isMock: !1,
      compName: i.compName ?? i.name,
      outputUri: `ovs://ai-vfx-ffmpeg/${encodeURIComponent(o)}.mov`,
      paramValues: c,
      renderedAt: s,
      warnings: [...r.warnings]
    });
    return Object.freeze({
      executed: !0,
      hostDiscovery: a,
      route: r,
      provenance: d,
      isMock: !1,
      warnings: r.warnings
    });
  }
  async dispose() {
    this.localRunner?.dispose && await this.localRunner.dispose();
  }
}
const ve = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), vi = J({
  width: j().int().positive(),
  height: j().int().positive()
}), hr = ce([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Ii = J({
  request: _t,
  batchId: O().min(1).optional(),
  variantId: O().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: ie().optional()
}), Gt = J({
  jobId: O().min(1),
  providerId: rn,
  modelName: O().min(1),
  assetUri: O().min(1),
  thumbnailUri: O().min(1).optional(),
  mimeType: O().min(1),
  mediaKind: ce(["video", "image", "generated"]),
  seed: j().int(),
  latencyMs: j().finite().nonnegative(),
  costEstimateUsd: j().finite().nonnegative(),
  resolution: vi,
  durationSeconds: j().finite().positive(),
  fps: j().finite().positive(),
  isMock: ie(),
  executionMode: hr,
  warnings: Z(O()).default([]),
  completedAt: O().min(1)
});
function qt() {
  return globalThis;
}
class ki {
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
      addEventListener(n, i, a) {
        if (n === "abort") {
          if (e._aborted) {
            i();
            return;
          }
          e.listeners.set(i, !!a?.once);
        }
      },
      removeEventListener(n, i) {
        n === "abort" && e.listeners.delete(i);
      }
    };
  }
  abort(e) {
    if (this._aborted) return;
    this._aborted = !0, this._reason = e;
    const n = [...this.listeners.keys()];
    this.listeners.clear();
    for (const i of n)
      try {
        i();
      } catch {
      }
  }
}
function un(t) {
  const e = new ki();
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
function mn(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const i = Math.max(0, Math.floor(t));
  if (i === 0)
    return Promise.resolve();
  const a = qt(), r = a.setTimeout;
  return typeof r != "function" ? Promise.resolve() : new Promise((o, s) => {
    let c = !1, d;
    const m = () => {
      d !== void 0 && (a.clearTimeout?.(d), d = void 0), e?.removeEventListener?.("abort", u);
    }, u = () => {
      c || (c = !0, m(), s(n()));
    };
    e?.addEventListener?.("abort", u, { once: !0 }), d = r(() => {
      c || (c = !0, m(), o());
    }, i);
  });
}
function Ae(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Fe(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const i = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return Ae(i) % 9e5 + 1e5;
}
function Ie(t, e) {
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
function gr(t) {
  return `${t.width}x${t.height}`;
}
function br(t, e, n) {
  const i = new ki();
  let a = !1, r = !1, o, s;
  const c = () => {
    if (i.signal.aborted) return;
    r = !0;
    const l = n("aborted");
    i.abort(l), s?.(l);
  }, d = () => {
    if (i.signal.aborted) return;
    a = !0;
    const l = n("timeout");
    i.abort(l), s?.(l);
  };
  if (t?.aborted)
    c();
  else {
    t?.addEventListener?.("abort", c, {
      once: !0
    });
    const p = qt().setTimeout;
    typeof p == "function" && Number.isFinite(e) && e > 0 && (o = p(d, e));
  }
  const m = () => {
    o !== void 0 && (qt().clearTimeout?.(o), o = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, u = (l) => i.signal.aborted ? (l.catch(() => {
  }), Promise.reject(
    n(r ? "aborted" : "timeout")
  )) : new Promise((p, f) => {
    let g = !1;
    s = (b) => {
      g || (g = !0, f(b));
    }, l.then(
      (b) => {
        g || (g = !0, p(b));
      },
      (b) => {
        g || (g = !0, f(b));
      }
    );
  });
  return {
    signal: i.signal,
    isTimedOut: () => a,
    isParentAborted: () => r,
    raceAbort: u,
    dispose: m
  };
}
function pt(t, e = [], n = []) {
  const i = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return ae(t, i);
}
function Nn(t, e) {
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
  const a = oi(n);
  return a ? e.length > 0 && !jt(n, e) ? {
    valid: !1,
    reason: `Endpoint host '${a.host}${a.port ? `:${a.port}` : ""}' is outside the connector sandbox networkHosts allowlist.`
  } : {
    valid: !0,
    host: a.port ? `${a.host}:${a.port}` : a.host
  } : {
    valid: !1,
    reason: "Endpoint URL contains an invalid host or port."
  };
}
class lt {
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
  #a = 0;
  #i = !1;
  constructor(e, n = {}) {
    this.descriptor = e, this.id = e.providerId, this.providerId = e.providerId, this.displayName = e.displayName, this.modelName = n.modelName?.trim() || e.defaultModelName, this.endpointUrl = n.endpointUrl !== void 0 ? n.endpointUrl.trim() || null : e.defaultEndpointUrl, this.capabilities = Object.freeze({
      ...e.providerCapabilities,
      ...n.capabilities ?? {}
    }), this.defaultMockMode = !!n.mockMode, this.isMock = this.defaultMockMode, this.mockLatencyMs = Math.max(0, n.mockLatencyMs ?? 0), this.nowFn = n.now ?? (() => Date.now()), this.#t = n.secretLookup, this.#e = n.transport;
    const i = Array.from(
      /* @__PURE__ */ new Set([
        ...e.defaultNetworkHosts,
        ...n.allowedNetworkHosts ?? []
      ])
    );
    this.manifest = Ge({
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
        networkHosts: i,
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
    const i = this.#t?.(e);
    return typeof i == "string" && i.trim().length > 0;
  }
  readDeclaredSecret(e, n) {
    const i = n?.getSecretEnv(e);
    if (typeof i == "string" && i.trim().length > 0)
      return i.trim();
    const a = this.#t?.(e);
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
  collectActiveSecrets(e) {
    const n = [];
    for (const i of this.manifest.sandbox.secretEnvVars) {
      const a = this.readDeclaredSecret(i, e);
      a && n.push(a);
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
    const n = this.nowFn(), i = new Date(n).toISOString(), a = this.buildRedactionContext();
    if (this.#i)
      return re(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: 0,
          checkedAt: i,
          diagnostics: { disposed: !0, providerId: this.providerId },
          remediationHints: [
            `Recreate or re-register '${this.displayName}' before invoking.`
          ]
        },
        a
      );
    if (e.signal.aborted)
      return re(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: i,
          diagnostics: { aborted: !0, providerId: this.providerId },
          remediationHints: ["Health check was cancelled before completion."]
        },
        a
      );
    if (this.defaultMockMode)
      return re(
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
        a
      );
    const r = Nn(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!r.valid)
      return re(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "misconfigured",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: i,
          diagnostics: {
            providerId: this.providerId,
            endpointValid: !1,
            reason: r.reason ?? "Invalid endpoint configuration"
          },
          remediationHints: [
            r.reason ?? `Configure a valid endpoint URL for '${this.displayName}'.`,
            "Or select MockSandboxProvider for deterministic offline testing."
          ]
        },
        a
      );
    const o = this.manifest.sandbox.secretEnvVars.filter(
      (s) => !this.hasDeclaredSecret(s, e)
    );
    if (o.length > 0)
      return re(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "misconfigured",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: i,
          diagnostics: {
            providerId: this.providerId,
            endpointHost: r.host ?? null,
            missingSecretCount: o.length,
            mockModeConfigured: this.defaultMockMode
          },
          remediationHints: [
            `Set ${o.join(", ")} in your local environment (never store API keys in ProjectDocument or logs).`,
            "Use MockSandboxProvider or explicit mockMode: true for deterministic offline generation."
          ]
        },
        a
      );
    if (this.manifest.sandbox.requiresHostBinary && !await e.isHostBinaryAvailable())
      return re(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: i,
          diagnostics: {
            providerId: this.providerId,
            endpointHost: r.host ?? null,
            hostBinaryAvailable: !1
          },
          remediationHints: [
            `Start local ${this.displayName} server at ${this.endpointUrl ?? "http://127.0.0.1:8188"}.`,
            "Or select MockSandboxProvider for deterministic offline testing."
          ]
        },
        a
      );
    if (this.descriptor.healthProbePath && this.endpointUrl) {
      if (!this.#e)
        return re(
          this.manifest.id,
          {
            connectorId: this.manifest.id,
            status: "unavailable",
            latencyMs: Math.max(0, this.nowFn() - n),
            checkedAt: new Date(this.nowFn()).toISOString(),
            diagnostics: {
              providerId: this.providerId,
              endpointHost: r.host ?? null,
              transportConfigured: !1,
              probePath: this.descriptor.healthProbePath
            },
            remediationHints: [
              `Start local ${this.displayName} server at ${this.endpointUrl} and configure an AiHttpTransport to verify ${this.descriptor.healthProbePath}.`,
              "Or select MockSandboxProvider / mockMode: true for deterministic offline testing."
            ]
          },
          a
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
          const m = c.status === 401 || c.status === 403;
          return re(
            this.manifest.id,
            {
              connectorId: this.manifest.id,
              status: m ? "misconfigured" : "unavailable",
              latencyMs: d,
              checkedAt: new Date(this.nowFn()).toISOString(),
              diagnostics: {
                providerId: this.providerId,
                endpointHost: r.host ?? null,
                httpStatus: c.status
              },
              remediationHints: m ? [
                `Verify credentials for '${this.displayName}' (${this.manifest.sandbox.secretEnvVars.join(", ") || "local auth"}).`
              ] : [
                `Ensure '${this.displayName}' service at ${r.host ?? "configured host"} is reachable (HTTP ${c.status}).`
              ]
            },
            a
          );
        }
      } catch (s) {
        const c = Math.max(0, this.nowFn() - n), d = pt(
          s instanceof Error ? s.message : String(s),
          a.secretValues,
          this.descriptor.secretEnvVars
        );
        return re(
          this.manifest.id,
          {
            connectorId: this.manifest.id,
            status: "unavailable",
            latencyMs: c,
            checkedAt: new Date(this.nowFn()).toISOString(),
            diagnostics: {
              providerId: this.providerId,
              endpointHost: r.host ?? null,
              probeError: d
            },
            remediationHints: [
              `Start or verify network reachability for '${this.displayName}' (${r.host ?? "configured endpoint"}).`,
              "Or switch to MockSandboxProvider for offline testing."
            ]
          },
          a
        );
      }
    }
    return re(
      this.manifest.id,
      {
        connectorId: this.manifest.id,
        status: "ready",
        latencyMs: Math.max(0, this.nowFn() - n),
        checkedAt: new Date(this.nowFn()).toISOString(),
        diagnostics: {
          providerId: this.providerId,
          modelName: this.modelName,
          endpointHost: r.host ?? null,
          transportConfigured: !!this.#e,
          ...this.descriptor.healthProbePath ? { probeVerified: !0 } : {}
        },
        remediationHints: []
      },
      a
    );
  }
  async invoke(e, n) {
    if (this.#i)
      throw new B(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has been disposed`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new B(
        "ABORTED",
        `Generation on '${this.manifest.id}' was aborted before execution`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Ii.parse(e);
    if (i.request.durationSeconds > this.capabilities.maxDurationSeconds)
      throw new B(
        "INVOCATION_FAILED",
        `Requested duration ${i.request.durationSeconds}s exceeds ${this.displayName} maximum of ${this.capabilities.maxDurationSeconds}s`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          details: {
            requestedDurationSeconds: i.request.durationSeconds,
            maxDurationSeconds: this.capabilities.maxDurationSeconds
          },
          remediationHints: [
            `Reduce durationSeconds to <= ${this.capabilities.maxDurationSeconds}s for '${this.providerId}'.`
          ]
        }
      );
    if (i.mockMode === !0 || this.defaultMockMode)
      return this.executeExplicitMock(i, n);
    const r = Nn(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!r.valid || !this.endpointUrl)
      throw new B(
        "CONNECTOR_MISCONFIGURED",
        `Provider '${this.manifest.id}' endpoint is misconfigured: ${r.reason ?? "missing endpoint"}`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          remediationHints: [
            r.reason ?? `Configure a valid endpoint URL for '${this.displayName}'.`
          ]
        }
      );
    const o = {}, s = [];
    for (const u of this.manifest.sandbox.secretEnvVars) {
      const l = this.readDeclaredSecret(u, n);
      l ? o[u] = l : s.push(u);
    }
    if (s.length > 0)
      throw new B(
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
    const c = Object.values(o), d = this.buildRedactionContext(c);
    if (!this.#e)
      throw new B(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has no live HTTP transport configured; refusing to fabricate a live response`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          details: {
            providerId: this.providerId,
            endpointHost: r.host ?? null
          },
          remediationHints: [
            `Provide an AiHttpTransport to '${this.displayName}' for live API calls, or explicitly opt into MockSandboxProvider / mockMode: true.`
          ],
          redactionContext: d
        }
      );
    const m = this.nowFn();
    n.onProgress?.({
      progress: 0.1,
      stage: "submitting",
      message: `Dispatching generation request to ${this.displayName} (${this.modelName})`,
      isMock: !1
    });
    try {
      const u = this.buildLiveHttpRequest(
        i.request,
        this.endpointUrl,
        o,
        n
      ), l = await this.#e({
        ...u,
        signal: n.signal,
        timeoutMs: n.timeoutMs
      });
      if (n.signal.aborted)
        throw new B(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      const p = Math.max(0, this.nowFn() - m);
      if (!l.ok) {
        const g = pt(
          l.bodyText,
          c,
          this.descriptor.secretEnvVars
        ).slice(0, 240);
        throw l.status === 401 || l.status === 403 ? new B(
          "CONNECTOR_MISCONFIGURED",
          `${this.displayName} rejected authentication (HTTP ${l.status}): ${g}`,
          {
            connectorId: this.manifest.id,
            retryable: !1,
            details: { httpStatus: l.status },
            remediationHints: [
              `Verify ${this.manifest.sandbox.secretEnvVars.join(", ") || "provider credentials"} for '${this.displayName}'.`
            ],
            redactionContext: d
          }
        ) : l.status === 429 || l.status >= 500 ? new B(
          "CONNECTOR_UNAVAILABLE",
          `${this.displayName} returned transient HTTP ${l.status}: ${g}`,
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
        ) : new B(
          "INVOCATION_FAILED",
          `${this.displayName} rejected request (HTTP ${l.status}): ${g}`,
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
      const f = Gt.parse(
        this.parseLiveHttpResponse(l, i.request, p)
      );
      return n.onProgress?.({
        progress: 1,
        stage: "completed",
        message: `${this.displayName} generation complete`,
        isMock: f.isMock
      }), f;
    } catch (u) {
      if (n.signal.aborted)
        throw new B(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      if (fe(u))
        throw new B(u.code, u.message, {
          connectorId: u.connectorId ?? this.manifest.id,
          retryable: u.retryable,
          details: u.details,
          remediationHints: u.remediationHints,
          redactionContext: d
        });
      const l = u instanceof Error ? u.message : String(u), p = pt(
        l,
        c,
        this.descriptor.secretEnvVars
      );
      throw new B(
        "CONNECTOR_UNAVAILABLE",
        `${this.displayName} network/transport error: ${p}`,
        {
          connectorId: this.manifest.id,
          retryable: !0,
          details: {
            providerId: this.providerId,
            transientReason: "network_error"
          },
          remediationHints: [
            `Check network connectivity to ${r.host ?? this.displayName} and retry.`
          ],
          redactionContext: d
        }
      );
    }
  }
  async executeExplicitMock(e, n) {
    const i = this.nowFn();
    if (n.onProgress?.({
      progress: 0.15,
      stage: "mock-queued",
      message: `Running ${this.displayName} in explicit mock mode (isMock=true)`,
      isMock: !0
    }), this.mockLatencyMs > 0 && await mn(
      this.mockLatencyMs,
      n.signal,
      () => new B(
        "ABORTED",
        `Explicit mock generation on '${this.manifest.id}' was aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new B(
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
    const a = Fe(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), r = Ae(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${a}`
    ).toString(16).padStart(8, "0"), o = Ie(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - i), c = s > 0 ? s : 250 + Ae(r) % 750;
    return Gt.parse({
      jobId: `mock_${this.providerId}_${r}`,
      providerId: this.providerId,
      modelName: `${this.modelName}-mock`,
      assetUri: `ovs://mock/${this.providerId}/${r}.${this.descriptor.fileExtension}`,
      thumbnailUri: `ovs://mock/${this.providerId}/${r}.thumb.png`,
      mimeType: this.descriptor.mimeType,
      mediaKind: this.descriptor.mediaKind,
      seed: a,
      latencyMs: c,
      costEstimateUsd: 0,
      resolution: o,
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
    const i = _t.parse(e);
    if (n?.aborted)
      throw new B(
        "ABORTED",
        `Submission to '${this.manifest.id}' aborted before start`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = `job_${this.providerId}_${++this.#a}`, r = new Date(this.nowFn()).toISOString(), o = {
      jobId: a,
      providerId: this.providerId,
      modelName: this.modelName,
      submittedAt: r
    }, s = un(n), c = {
      handle: o,
      controller: s.controller,
      status: "running",
      progress: 0.05
    };
    this.#n.set(a, c);
    const d = {
      requestId: a,
      signal: s.controller.signal,
      timeoutMs: 6e4,
      isFallbackExecution: !1,
      onProgress: (m) => {
        c.status === "running" && (c.progress = m.progress);
      },
      getSecretEnv: (m) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(m))
          throw new B(
            "SANDBOX_VIOLATION",
            `Connector '${this.manifest.id}' attempted to read undeclared secret '${m}'`,
            { connectorId: this.manifest.id, retryable: !1 }
          );
        return this.#t?.(m);
      },
      hasSecretEnv: (m) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(m))
          return !1;
        const u = this.#t?.(m);
        return typeof u == "string" && u.trim().length > 0;
      }
    };
    return c.promise = this.invoke({ request: i }, d).then((m) => {
      c.status !== "cancelled" && (c.output = m, c.status = "succeeded", c.progress = 1);
    }).catch((m) => {
      if (c.status === "cancelled" || fe(m) && m.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = pt(
        m instanceof Error ? m.message : String(m),
        this.collectActiveSecrets(),
        this.descriptor.secretEnvVars
      );
    }).finally(() => {
      s.dispose();
    }), o;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new B(
        "ABORTED",
        `Poll for '${e}' on '${this.manifest.id}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = this.#n.get(e);
    if (!i)
      throw new B(
        "INVOCATION_FAILED",
        `Unknown jobId '${e}' for provider '${this.providerId}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    return i.promise && i.status === "running" && await i.promise, {
      jobId: e,
      status: i.status,
      progress: i.progress,
      ...i.output?.assetUri ? { assetUri: i.output.assetUri } : {},
      ...i.output?.thumbnailUri ? { thumbnailUri: i.output.thumbnailUri } : {},
      ...i.output?.latencyMs !== void 0 ? { latencyMs: i.output.latencyMs } : {},
      ...i.output?.costEstimateUsd !== void 0 ? { costEstimateUsd: i.output.costEstimateUsd } : {},
      ...i.error ? { error: i.error } : {}
    };
  }
  async cancel(e) {
    const n = this.#n.get(e);
    n && (n.status === "queued" || n.status === "running") && (n.status = "cancelled", n.controller.abort("cancelled"));
  }
  async dispose() {
    this.#i = !0;
    for (const e of this.#n.values())
      (e.status === "queued" || e.status === "running") && (e.status = "cancelled", e.controller.abort("disposed"));
    this.#n.clear();
  }
}
function ut(t, e) {
  if (!t.trim())
    return {};
  try {
    const n = JSON.parse(t);
    return n && typeof n == "object" && !Array.isArray(n) ? n : {};
  } catch {
    throw new B(
      "INVOCATION_FAILED",
      `${e} returned non-JSON payload`,
      { retryable: !1 }
    );
  }
}
function le(t, e) {
  for (const n of e) {
    const i = t[n];
    if (typeof i == "string" && i.trim().length > 0)
      return i.trim();
  }
}
function $e(t, e) {
  for (const n of e) {
    const i = t[n];
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
}
const vr = {
  connectorId: ve.veo,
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
  fallbackConnectorId: ve.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class Ir extends lt {
  constructor(e = {}) {
    super(vr, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    return {
      method: "POST",
      url: `${n.replace(/\/+$/, "")}/v1beta/models/${encodeURIComponent(this.modelName)}:predictLongRunning`,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": i.VEO_API_KEY ?? "",
        "X-Request-Id": a.requestId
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
  parseLiveHttpResponse(e, n, i) {
    const a = ut(e.bodyText, this.displayName), r = $e(a, ["seed"]) ?? Fe("veo", n), o = le(a, ["name", "operationId", "jobId", "id"]) ?? `veo_${Ae(`${n.prompt}|${r}`).toString(16)}`, s = le(a, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(o)}`, c = le(a, ["thumbnailUri", "posterUri"]);
    return {
      jobId: o,
      providerId: "veo",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(r),
      latencyMs: i,
      costEstimateUsd: $e(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ie(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const kr = {
  connectorId: ve.kling,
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
  fallbackConnectorId: ve.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class yr extends lt {
  constructor(e = {}) {
    super(kr, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = e.referenceImageUri ? "/v1/videos/image2video" : "/v1/videos/text2video";
    return {
      method: "POST",
      url: `${r}${o}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${i.KLING_API_KEY ?? ""}`,
        "X-Request-Id": a.requestId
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
  parseLiveHttpResponse(e, n, i) {
    const a = ut(e.bodyText, this.displayName), r = $e(a, ["seed"]) ?? Fe("kling", n), o = le(a, ["task_id", "jobId", "id"]) ?? `kling_${Ae(`${n.prompt}|${r}`).toString(16)}`, s = le(a, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(o)}`, c = le(a, ["thumbnailUri", "cover_url"]);
    return {
      jobId: o,
      providerId: "kling",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(r),
      latencyMs: i,
      costEstimateUsd: $e(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ie(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const _r = {
  connectorId: ve.runway,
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
  fallbackConnectorId: ve.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class Sr extends lt {
  constructor(e = {}) {
    super(_r, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = e.referenceImageUri ? "/v1/image_to_video" : "/v1/text_to_video";
    return {
      method: "POST",
      url: `${r}${o}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${i.RUNWAY_API_KEY ?? ""}`,
        "X-Runway-Version": "2024-11-06",
        "X-Request-Id": a.requestId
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
  parseLiveHttpResponse(e, n, i) {
    const a = ut(e.bodyText, this.displayName), r = $e(a, ["seed"]) ?? Fe("runway", n), o = le(a, ["id", "taskId", "jobId"]) ?? `runway_${Ae(`${n.prompt}|${r}`).toString(16)}`, s = le(a, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(o)}`, c = le(a, ["thumbnailUri", "previewUrl"]);
    return {
      jobId: o,
      providerId: "runway",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(r),
      latencyMs: i,
      costEstimateUsd: $e(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ie(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const wr = {
  connectorId: ve.flux,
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
  fallbackConnectorId: ve.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class Mr extends lt {
  constructor(e = {}) {
    super(wr, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = Ie(e.aspectRatio, "flux");
    return {
      method: "POST",
      url: `${r}/v1/${encodeURIComponent(this.modelName)}`,
      headers: {
        "Content-Type": "application/json",
        "x-key": i.FLUX_API_KEY ?? "",
        "X-Request-Id": a.requestId
      },
      body: JSON.stringify({
        prompt: e.prompt,
        width: o.width,
        height: o.height,
        ...e.seed !== void 0 ? { seed: e.seed } : {},
        ...e.negativePrompt ? { negative_prompt: e.negativePrompt } : {}
      })
    };
  }
  parseLiveHttpResponse(e, n, i) {
    const a = ut(e.bodyText, this.displayName), r = $e(a, ["seed"]) ?? Fe("flux", n), o = le(a, ["id", "jobId"]) ?? `flux_${Ae(`${n.prompt}|${r}`).toString(16)}`, s = le(a, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(o)}`, c = le(a, ["thumbnailUri", "sample"]) ?? s;
    return {
      jobId: o,
      providerId: "flux",
      modelName: this.modelName,
      assetUri: s,
      thumbnailUri: c,
      mimeType: "image/png",
      mediaKind: "image",
      seed: Math.trunc(r),
      latencyMs: i,
      costEstimateUsd: $e(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ie(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Er = {
  connectorId: ve.comfyui,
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
  fallbackConnectorId: ve.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class xr extends lt {
  constructor(e = {}) {
    super(Er, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = Ie(e.aspectRatio, "comfyui");
    return {
      method: "POST",
      url: `${r}/prompt`,
      headers: {
        "Content-Type": "application/json",
        "X-Request-Id": a.requestId
      },
      body: JSON.stringify({
        client_id: "ovs-ai-providers",
        prompt: {
          workflow: this.modelName,
          positive: e.prompt,
          negative: e.negativePrompt ?? "",
          width: o.width,
          height: o.height,
          duration_seconds: e.durationSeconds,
          fps: e.fps,
          seed: Fe("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, i) {
    const a = ut(e.bodyText, this.displayName), r = $e(a, ["seed"]) ?? Fe("comfyui", n), o = le(a, ["prompt_id", "jobId", "id"]) ?? `comfyui_${Ae(`${n.prompt}|${r}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = le(a, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(o)}.mp4`, d = le(a, ["thumbnailUri", "previewUri"]);
    return {
      jobId: o,
      providerId: "comfyui",
      modelName: this.modelName,
      assetUri: c,
      ...d ? { thumbnailUri: d } : {},
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: Math.trunc(r),
      latencyMs: i,
      costEstimateUsd: 0,
      resolution: Ie(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class Ar {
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
    }), this.manifest = Ge({
      id: ve.mock,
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
    return this.disposed ? re(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? re(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : re(this.manifest.id, {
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
      throw new B(
        "CONNECTOR_UNAVAILABLE",
        "MockSandboxProvider has been disposed",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new B(
        "ABORTED",
        "MockSandboxProvider invocation aborted before start",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Ii.parse(e), a = ++this.invokeCount, r = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(i, a), this.simulatedDelayMs > 0 && await mn(
      this.simulatedDelayMs,
      n.signal,
      () => new B(
        "ABORTED",
        "MockSandboxProvider invocation aborted during simulated latency",
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new B(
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
    const o = Fe(
      "mock",
      i.request,
      i.variantId ?? ""
    ), s = Ae(
      `mock|${this.modelName}|${i.request.prompt}|${i.request.aspectRatio}|${i.request.durationSeconds}|${o}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - r), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + Ae(s) % 420);
    return Gt.parse({
      jobId: `mock_sandbox_${s}`,
      providerId: "mock",
      modelName: this.modelName,
      assetUri: `ovs://mock/sandbox/${s}.mp4`,
      thumbnailUri: `ovs://mock/sandbox/${s}.thumb.png`,
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: o,
      latencyMs: d,
      costEstimateUsd: 0,
      resolution: Ie(i.request.aspectRatio, "mock"),
      durationSeconds: i.request.durationSeconds,
      fps: i.request.fps,
      isMock: !0,
      executionMode: "mock-sandbox",
      warnings: [
        "Generated by MockSandboxProvider (isMock=true); not a live AI provider render."
      ],
      completedAt: new Date(this.nowFn()).toISOString()
    });
  }
  async submit(e, n) {
    const i = _t.parse(e);
    if (n?.aborted)
      throw new B(
        "ABORTED",
        "MockSandboxProvider submit aborted",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = `job_mock_${++this.jobSeq}`, r = {
      jobId: a,
      providerId: "mock",
      modelName: this.modelName,
      submittedAt: new Date(this.nowFn()).toISOString()
    }, o = un(n), s = {
      handle: r,
      controller: o.controller,
      status: "running",
      progress: 0.1
    };
    this.jobs.set(a, s);
    const c = {
      requestId: a,
      signal: o.controller.signal,
      timeoutMs: 3e4,
      isFallbackExecution: !1,
      onProgress: (d) => {
        s.status === "running" && (s.progress = d.progress);
      },
      getSecretEnv: () => {
      },
      hasSecretEnv: () => !1
    };
    return s.promise = this.invoke({ request: i }, c).then((d) => {
      s.status !== "cancelled" && (s.output = d, s.status = "succeeded", s.progress = 1);
    }).catch((d) => {
      if (s.status === "cancelled" || fe(d) && d.code === "ABORTED") {
        s.status = "cancelled";
        return;
      }
      s.status = "failed", s.error = d instanceof Error ? d.message : String(d);
    }).finally(() => {
      o.dispose();
    }), r;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new B(
        "ABORTED",
        `MockSandboxProvider poll for '${e}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = this.jobs.get(e);
    if (!i)
      throw new B(
        "INVOCATION_FAILED",
        `Unknown mock jobId '${e}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    return i.promise && i.status === "running" && await i.promise, {
      jobId: e,
      status: i.status,
      progress: i.progress,
      ...i.output?.assetUri ? { assetUri: i.output.assetUri } : {},
      ...i.output?.thumbnailUri ? { thumbnailUri: i.output.thumbnailUri } : {},
      ...i.output?.latencyMs !== void 0 ? { latencyMs: i.output.latencyMs } : {},
      ...i.output?.costEstimateUsd !== void 0 ? { costEstimateUsd: i.output.costEstimateUsd } : {},
      ...i.error ? { error: i.error } : {}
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
function Tr(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new Ir({ ...e, ...t.veo }),
    kling: new yr({ ...e, ...t.kling }),
    runway: new Sr({ ...e, ...t.runway }),
    flux: new Mr({ ...e, ...t.flux }),
    comfyui: new xr({ ...e, ...t.comfyui }),
    mock: new Ar({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function Us(t, e = {}) {
  const n = Tr(e);
  for (const i of Object.values(n))
    t.register(i);
  return n;
}
const Cr = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class $n {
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
    return new Promise((i, a) => {
      const r = () => {
        const s = this.waiters.indexOf(o);
        s !== -1 && this.waiters.splice(s, 1), o.cleanup(), a(n());
      }, o = {
        resolve: () => {
          o.cleanup(), i();
        },
        reject: (s) => {
          o.cleanup(), a(s);
        },
        cleanup: () => {
          e?.removeEventListener?.("abort", r);
        }
      };
      e?.addEventListener?.("abort", r, { once: !0 }), this.waiters.push(o);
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
const Rr = /* @__PURE__ */ new Set([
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
]), Or = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function Nr(t) {
  if (!fe(t) || Rr.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && Or.has(n));
  }
  return !1;
}
function Ln(t) {
  return Math.round(t * 1e4) / 1e4;
}
const $r = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class Bs {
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
      ...ve,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new $n(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...Cr,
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
    const i = this.perProviderLimits[e], a = this.resolveAdapter(e), r = i ?? a?.capabilities.maxConcurrentJobs ?? $r[e] ?? 2, o = new $n(r);
    return this.providerSemaphores.set(e, o), o;
  }
  resolveAdapter(e) {
    const n = this.adapters[e];
    if (n)
      return n;
    if (this.registry) {
      const i = this.connectorIdMap[e], a = this.registry.get(i);
      if (a && "providerId" in a)
        return a;
    }
  }
  async dispatchBatch(e) {
    const n = _t.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const i = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), a = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, r = new Date(this.nowFn()).toISOString(), o = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = un(e.signal), d = c.controller;
    this.activeBatches.set(a, d);
    const m = [], u = (f) => {
      m.push(f);
      try {
        e.onEvent?.(f);
      } catch {
      }
    }, l = [], p = /* @__PURE__ */ new Map();
    for (const f of e.providers)
      for (let g = 0; g < i; g += 1) {
        const b = (p.get(f) ?? 0) + 1;
        p.set(f, b);
        const w = String(b).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${a}_${f}_${w}`,
          slotIndex: b - 1
        });
      }
    u({
      type: "batch_started",
      batchId: a,
      providers: [...e.providers],
      totalVariants: l.length,
      timestamp: r
    });
    try {
      const g = (await Promise.allSettled(
        l.map(
          (E) => this.executeVariantSlot({
            batchId: a,
            slot: E,
            request: n,
            createdAt: r,
            mockMode: e.mockMode,
            allowMockFallback: e.allowMockFallback ?? !1,
            timeoutMs: e.timeoutMs ?? 3e4,
            retryPolicy: s,
            signal: d.signal,
            emit: u
          })
        )
      )).map((E, k) => {
        if (E.status === "fulfilled")
          return E.value;
        const F = l[k], L = ae(
          E.reason instanceof Error ? E.reason.message : String(E.reason)
        );
        return {
          variant: {
            id: F.variantId,
            batchId: a,
            providerId: F.providerId,
            modelName: `${F.providerId}-unknown`,
            status: "failed",
            error: L,
            createdAt: r,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: F.providerId,
          connectorId: this.connectorIdMap[F.providerId],
          isMock: F.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Ie(
            n.aspectRatio,
            F.providerId
          ),
          durationSeconds: n.durationSeconds,
          fps: n.fps,
          attempts: 1,
          errorCode: "INVOCATION_FAILED",
          warnings: [],
          remediationHints: []
        };
      }), b = Math.max(0, this.nowFn() - o);
      let w = 0, y = 0, h = 0, I = 0, x = 0, C = 0;
      const M = /* @__PURE__ */ new Map();
      for (const E of g) {
        const k = M.get(E.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        k.total += 1, k.latencySum += E.variant.latencyMs ?? 0;
        const F = E.variant.costEstimateUsd ?? 0;
        k.costSum += F, C += F, E.variant.status === "succeeded" ? (w += 1, k.succeeded += 1, E.isMock ? (I += 1, k.mockCount += 1) : x += 1) : E.variant.status === "cancelled" ? (h += 1, k.cancelled += 1) : (y += 1, k.failed += 1), M.set(E.providerId, k);
      }
      const _ = {};
      for (const [E, k] of M.entries())
        _[E] = Object.freeze({
          providerId: E,
          total: k.total,
          succeeded: k.succeeded,
          failed: k.failed,
          cancelled: k.cancelled,
          avgLatencyMs: k.total > 0 ? Math.round(k.latencySum / k.total) : 0,
          estimatedCostUsd: Ln(k.costSum),
          mockCount: k.mockCount
        });
      const S = Lr(
        w,
        y,
        h,
        d.signal.aborted
      ), R = Ui.parse({
        id: a,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: g.map((E) => E.variant),
        status: S,
        createdAt: r
      }), N = Object.freeze({
        totalDurationMs: b,
        totalEstimatedCostUsd: Ln(C),
        succeededCount: w,
        failedCount: y,
        cancelledCount: h,
        mockCount: I,
        liveCount: x,
        perProvider: Object.freeze(_)
      });
      return u({
        type: "batch_finished",
        batchId: a,
        status: S,
        totalDurationMs: b,
        totalEstimatedCostUsd: N.totalEstimatedCostUsd,
        succeededCount: w,
        failedCount: y,
        cancelledCount: h,
        mockCount: I,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: R,
        results: Object.freeze(g),
        telemetry: N,
        events: Object.freeze(m)
      });
    } finally {
      this.activeBatches.delete(a), c.dispose();
    }
  }
  async executeVariantSlot(e) {
    const {
      batchId: n,
      slot: i,
      request: a,
      createdAt: r,
      mockMode: o,
      allowMockFallback: s,
      timeoutMs: c,
      retryPolicy: d,
      signal: m,
      emit: u
    } = e, l = i.providerId, p = this.connectorIdMap[l], f = this.resolveAdapter(l), g = f?.modelName ?? `${l}-default`, b = !!(o || f?.isMock || f?.manifest.isMock || l === "mock"), w = Ie(
      a.aspectRatio,
      l
    ), y = this.nowFn();
    u({
      type: "variant_queued",
      batchId: n,
      variantId: i.variantId,
      providerId: l,
      modelName: g,
      timestamp: new Date(y).toISOString()
    });
    const h = () => new B(
      "ABORTED",
      `Variant '${i.variantId}' (${l}) was cancelled`,
      { connectorId: p, retryable: !1 }
    );
    if (m.aborted)
      return this.buildCancelledRecord({
        batchId: n,
        variantId: i.variantId,
        providerId: l,
        connectorId: p,
        modelName: g,
        isMock: b,
        createdAt: r,
        latencyMs: 0,
        resolution: w,
        request: a,
        attempts: 0,
        emit: u
      });
    const I = this.getProviderSemaphore(l);
    let x = !1, C = !1;
    try {
      await I.acquire(m, h), x = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(m, h), C = !0);
      const M = Math.max(1, 1 + Math.floor(d.maxRetries));
      let _ = 0, S;
      for (; _ < M; ) {
        if (m.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            connectorId: p,
            modelName: g,
            createdAt: r,
            latencyMs: Math.max(0, this.nowFn() - y),
            resolution: w,
            request: a,
            attempts: _,
            emit: u
          });
        _ += 1;
        const L = this.nowFn(), A = b ? 0 : f?.estimateCostUsd(a);
        u({
          type: "variant_started",
          batchId: n,
          variantId: i.variantId,
          providerId: l,
          modelName: g,
          attempt: _,
          isMock: b,
          timestamp: new Date(L).toISOString()
        });
        try {
          const $ = {
            request: i.slotIndex > 0 && a.seed !== void 0 ? { ...a, seed: a.seed + i.slotIndex } : a,
            batchId: n,
            variantId: i.variantId,
            ...o !== void 0 ? { mockMode: o } : {}
          }, v = await this.invokeSingleProvider({
            providerId: l,
            connectorId: p,
            adapter: f,
            input: $,
            allowMockFallback: s,
            timeoutMs: c,
            signal: m,
            onProgress: (z) => {
              u({
                type: "variant_progress",
                batchId: n,
                variantId: i.variantId,
                providerId: l,
                progress: z.progress,
                ...z.stage ? { stage: z.stage } : {},
                ...z.message ? { message: z.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - y),
                ...A !== void 0 ? { estimatedCostUsd: A } : {},
                isMock: z.isMock ?? b,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), T = Math.max(
            v.output.latencyMs,
            this.nowFn() - y
          ), D = v.isMock || v.output.isMock, U = {
            id: i.variantId,
            batchId: n,
            providerId: l,
            modelName: v.output.modelName,
            status: "succeeded",
            seed: v.output.seed,
            costEstimateUsd: v.output.costEstimateUsd,
            latencyMs: T,
            assetUri: v.output.assetUri,
            ...v.output.thumbnailUri ? { thumbnailUri: v.output.thumbnailUri } : {},
            createdAt: r,
            completedAt: v.output.completedAt
          };
          return u({
            type: "variant_completed",
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            modelName: U.modelName,
            latencyMs: T,
            costEstimateUsd: v.output.costEstimateUsd,
            seed: v.output.seed,
            isMock: D,
            fallbackUsed: v.fallbackUsed,
            assetUri: v.output.assetUri,
            attempts: _,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: U,
            providerId: l,
            connectorId: v.executedConnectorId,
            isMock: D,
            executionMode: v.output.executionMode,
            fallbackUsed: v.fallbackUsed,
            fallbackStrategyUsed: v.fallbackStrategyUsed,
            ...v.fallbackReason ? { fallbackReason: v.fallbackReason } : {},
            resolution: v.output.resolution,
            durationSeconds: v.output.durationSeconds,
            fps: v.output.fps,
            attempts: _,
            warnings: Object.freeze([
              ...v.warnings,
              ...v.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch ($) {
          if (S = $, m.aborted || fe($) && $.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: i.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: r,
              latencyMs: Math.max(0, this.nowFn() - y),
              resolution: w,
              request: a,
              attempts: _,
              emit: u
            });
          if (!(_ < M && Nr($)))
            break;
          const T = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, _ - 1)
            )
          ), D = ae(
            $ instanceof Error ? $.message : String($)
          );
          u({
            type: "variant_retrying",
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            attempt: _,
            maxRetries: d.maxRetries,
            delayMs: T,
            reason: D,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await mn(T, m, h);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: i.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: r,
              latencyMs: Math.max(0, this.nowFn() - y),
              resolution: w,
              request: a,
              attempts: _,
              emit: u
            });
          }
        }
      }
      const R = Math.max(0, this.nowFn() - y), N = fe(S) ? S.code : "INVOCATION_FAILED", E = ae(
        S instanceof Error ? S.message : String(S)
      ), k = fe(S) ? [...S.remediationHints] : [], F = {
        id: i.variantId,
        batchId: n,
        providerId: l,
        modelName: g,
        status: "failed",
        latencyMs: R,
        error: E,
        createdAt: r,
        completedAt: new Date(this.nowFn()).toISOString()
      };
      return u({
        type: "variant_failed",
        batchId: n,
        variantId: i.variantId,
        providerId: l,
        modelName: g,
        latencyMs: R,
        errorCode: N,
        error: E,
        attempts: _,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: F,
        providerId: l,
        connectorId: p,
        isMock: b,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: w,
        durationSeconds: a.durationSeconds,
        fps: a.fps,
        attempts: _,
        errorCode: N,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(k)
      });
    } catch (M) {
      if (m.aborted || fe(M) && M.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: i.variantId,
          providerId: l,
          connectorId: p,
          modelName: g,
          isMock: b,
          createdAt: r,
          latencyMs: Math.max(0, this.nowFn() - y),
          resolution: w,
          request: a,
          attempts: 0,
          emit: u
        });
      throw M;
    } finally {
      C && this.globalSemaphore && this.globalSemaphore.release(), x && I.release();
    }
  }
  async invokeSingleProvider(e) {
    const {
      providerId: n,
      connectorId: i,
      adapter: a,
      input: r,
      allowMockFallback: o,
      timeoutMs: s,
      signal: c,
      onProgress: d
    } = e, m = r.mockMode === !0 && !a?.isMock && !a?.manifest.isMock;
    if (this.registry && this.registry.has(i) && !m) {
      const f = await this.registry.invokeWithPolicy(i, r, {
        timeoutMs: s,
        signal: c,
        onProgress: d,
        allowFallback: o,
        allowMockFallback: o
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
    if (!a)
      throw new B(
        "CONNECTOR_NOT_FOUND",
        `No AI provider adapter registered for '${n}' ('${i}')`,
        {
          connectorId: i,
          retryable: !1,
          remediationHints: [
            `Register '${i}' in ConnectorRegistry or pass an adapter for '${n}'.`
          ]
        }
      );
    if (!Number.isFinite(s) || s <= 0)
      throw new B(
        "SANDBOX_VIOLATION",
        `timeoutMs must be a positive finite number (received ${String(s)})`,
        { connectorId: i, retryable: !1 }
      );
    const u = `direct_${i}_${this.nowFn()}`, l = br(
      c,
      s,
      (f) => new B(
        f === "aborted" ? "ABORTED" : "TIMEOUT",
        f === "aborted" ? `Direct invocation '${u}' on '${i}' was aborted by caller` : `Direct invocation '${u}' on '${i}' timed out after ${s}ms`,
        {
          connectorId: i,
          retryable: f === "timeout",
          details: { requestId: u, timeoutMs: s }
        }
      )
    ), p = {
      requestId: u,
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
        () => a.invoke(r, p)
      ), g = await l.raceAbort(f);
      return {
        output: g,
        executedConnectorId: a.manifest.id,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: a.isMock || a.manifest.isMock || g.isMock,
        warnings: []
      };
    } catch (f) {
      throw l.isParentAborted() ? new B(
        "ABORTED",
        `Direct invocation '${u}' on '${i}' was aborted by caller`,
        { connectorId: i, retryable: !1, cause: f }
      ) : l.isTimedOut() ? new B(
        "TIMEOUT",
        `Direct invocation '${u}' on '${i}' timed out after ${s}ms`,
        { connectorId: i, retryable: !0, details: { requestId: u, timeoutMs: s }, cause: f }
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
function Lr(t, e, n, i) {
  return i && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const yi = J({
  takeId: O().min(1),
  batchId: O().min(1),
  variantId: O().min(1),
  providerId: rn,
  modelName: O().min(1),
  label: O().min(1),
  prompt: O().min(1),
  seed: j().int().nullable(),
  latencyMs: j().finite().nonnegative().nullable(),
  costEstimateUsd: j().finite().nonnegative().nullable(),
  resolution: vi,
  durationSeconds: j().finite().positive(),
  fps: j().finite().positive(),
  isMock: ie(),
  assetUri: O().min(1).optional(),
  thumbnailUri: O().min(1).optional(),
  mimeType: O().min(1).optional(),
  score: j().min(0).max(1).optional(),
  createdAt: O().min(1)
});
function Dr(t, e, n = {}) {
  const i = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), a = n.resolution ?? Ie(e.aspectRatio, t.providerId), r = n.fps ?? 24;
  return yi.parse({
    takeId: n.takeId ?? `take_${t.id}`,
    batchId: e.id,
    variantId: t.id,
    providerId: t.providerId,
    modelName: t.modelName,
    label: n.label ?? `${t.providerId} · ${t.modelName}${i ? " [MOCK]" : ""}`,
    prompt: e.prompt,
    seed: t.seed ?? null,
    latencyMs: t.latencyMs ?? null,
    costEstimateUsd: t.costEstimateUsd ?? null,
    resolution: a,
    durationSeconds: e.durationSeconds,
    fps: r,
    isMock: i,
    ...t.assetUri ? { assetUri: t.assetUri } : {},
    ...t.thumbnailUri ? { thumbnailUri: t.thumbnailUri } : {},
    ...n.mimeType ? { mimeType: n.mimeType } : {},
    ...n.score !== void 0 ? { score: n.score } : {},
    createdAt: t.createdAt
  });
}
function Vs(t, e, n = {}) {
  return Dr(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function zs(t) {
  const e = yi.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, i = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), a = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), r = Q(
    G(0, e.fps),
    nt(e.durationSeconds, e.fps)
  );
  return Bi.parse({
    id: e.takeId,
    clipId: t.targetClipId,
    batchId: e.batchId,
    variantId: e.variantId,
    providerId: e.providerId,
    label: e.label,
    status: t.status ?? "candidate",
    mediaRef: {
      uri: n,
      kind: i,
      availableRange: r,
      mimeType: a,
      metadata: {
        modelName: e.modelName,
        isMock: e.isMock,
        resolution: gr(e.resolution),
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
const _i = "builtin.local-tts", Pr = "Samantha", Fr = "Tingting", Ur = ce([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Si = dt([ge(1), ge(2)]);
J({
  text: O().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: sn,
  outputPath: O().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: Yn.default(48e3),
  channels: Si.default(2)
});
J({
  outputPath: O().min(1),
  sampleRateHz: Yn,
  channels: Si,
  durationSeconds: j().finite().positive(),
  rmsDb: j().finite(),
  tier: Zn,
  connectorId: O().min(1),
  synthesisBackend: Ur,
  isMock: ge(!1),
  voiceProfileId: O().min(1),
  voiceName: O().min(1),
  warnings: Z(O()).default([])
});
function Br(t) {
  return t.trim().toLowerCase().startsWith("zh") ? Fr : Pr;
}
function js(t = {}) {
  const e = t.language ?? "en-US", n = Br(e), i = t.externalVoiceId ?? n, a = t.displayName ?? `Built-in Narrator (${i})`, r = sn.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: a,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? _i,
    externalVoiceId: i,
    ...t.referenceSampleUri !== void 0 ? { referenceSampleUri: t.referenceSampleUri } : {},
    language: e,
    speakingRate: t.speakingRate ?? 1,
    emotion: t.emotion ?? "neutral",
    pitchSemitones: t.pitchSemitones ?? 0,
    locked: t.locked ?? !0
  });
  return Object.freeze(r);
}
function Hs(t) {
  return Object.freeze(sn.parse(t));
}
const Vr = -14, zr = -1, jr = 11;
J({
  input_i: j().finite(),
  input_tp: j().finite(),
  input_lra: j().finite(),
  input_thresh: j().finite(),
  target_offset: j().finite(),
  output_i: j().finite().optional(),
  output_tp: j().finite().optional(),
  output_lra: j().finite().optional(),
  output_thresh: j().finite().optional(),
  normalization_type: O().min(1).optional()
});
function Gs(t = Vr, e = {}) {
  const n = Vi.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? zr,
    loudnessRangeLu: e.loudnessRangeLu ?? jr,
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
const Hr = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class qs {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? _i;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = Ge({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Hr],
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
    const n = this.now(), i = this.isHealthyCheck ? await this.isHealthyCheck(e) : !0, a = Math.max(0, this.now() - n);
    return {
      connectorId: this.manifest.id,
      status: i ? "ready" : "unavailable",
      latencyMs: a,
      checkedAt: new Date(this.now()).toISOString(),
      diagnostics: {
        tier: "builtin_baseline",
        headlessOnly: !0,
        capabilitiesCount: this.manifest.capabilities.length
      },
      remediationHints: i ? [] : [
        "Ensure the local audio toolchain (macOS say / FFmpeg or built-in PCM cadence fallback) is operational."
      ]
    };
  }
  async invoke(e, n) {
    if (this.executor) {
      const i = await this.executor(e, n);
      return {
        connectorId: this.manifest.id,
        tier: "builtin_baseline",
        capability: e.capability,
        isMock: !1,
        executedLocally: !0,
        result: i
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
const Gr = 5, wi = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), qr = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, Kr = /^(?:javascript|vbscript):/i, Wr = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function Dn() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function fn(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || Kr.test(e) ? !1 : e.startsWith("data:") ? Wr.test(e) : e.startsWith("/") ? e.length > 1 : qr.test(e);
}
function Xr(t) {
  return wi.has(t);
}
class Mi extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function Yr(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function ht(t, e, n, i, a, r) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: i,
    scope: a,
    message: r
  });
}
function pn(t, e, n = {}, i = {}) {
  const a = Dn(), r = i.validateSchemas ?? !0, o = i.requireVisualReferenceUris ?? !0, s = i.budgetMs ?? Gr, c = r ? t.map((y) => zi.parse(y)) : t.map((y) => ({
    ...y,
    canonicalTraitTokens: y.canonicalTraitTokens ?? [],
    referenceUris: y.referenceUris ?? []
  })), d = r ? e.map((y) => ji.parse(y)) : [...e], m = [], u = [];
  for (const y of d)
    y.enabled ? Yr(y, n) || u.push(y.id) : m.push(y.id);
  const l = Hi(
    c,
    d,
    n
  ), p = [], f = [];
  for (const y of l.warnings)
    y.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...y }));
  for (const y of l.effectiveLocks) {
    const { lock: h, asset: I, assetId: x } = y;
    if (!I) {
      p.push(
        ht(
          "ASSET_REFERENCE_MISSING",
          "error",
          h.id,
          x,
          h.scope,
          `ConsistencyLock '${h.id}' references missing assetId '${x}'.`
        )
      );
      continue;
    }
    if (wi.has(I.kind)) {
      if (I.referenceUris.filter(fn).length === 0) {
        const M = h.strength === "strict" && o ? "error" : "warning", _ = ht(
          "ASSET_REFERENCE_MISSING",
          M,
          h.id,
          I.id,
          h.scope,
          `Visual asset '${I.id}' (${I.kind}) has no usable referenceUris for ${h.strength} ConsistencyLock '${h.id}'.`
        );
        M === "error" ? p.push(_) : f.push(_);
      }
      continue;
    }
    if (I.kind === "brand_palette" && (!I.brandHexColors || I.brandHexColors.length === 0)) {
      const C = h.strength === "strict" ? "error" : "warning", M = ht(
        "ASSET_REFERENCE_MISSING",
        C,
        h.id,
        I.id,
        h.scope,
        `Brand palette asset '${I.id}' has no brandHexColors defined for ${h.strength} ConsistencyLock '${h.id}'.`
      );
      C === "error" ? p.push(M) : f.push(M);
      continue;
    }
    if (I.kind === "lut_preset" && !I.lutId) {
      const C = h.strength === "strict" ? "error" : "warning", M = ht(
        "ASSET_REFERENCE_MISSING",
        C,
        h.id,
        I.id,
        h.scope,
        `LUT preset asset '${I.id}' is missing lutId for ${h.strength} ConsistencyLock '${h.id}'.`
      );
      C === "error" ? p.push(M) : f.push(M);
    }
  }
  const g = Object.freeze(
    l.effectiveLocks.map(
      (y) => Object.freeze({
        assetId: y.assetId,
        lock: it(y.lock),
        asset: y.asset ? it(y.asset) : null,
        effectiveScope: y.effectiveScope,
        overriddenLockIds: Object.freeze([...y.overriddenLockIds])
      })
    )
  ), b = Math.max(0, Dn() - a), w = Object.freeze([...p, ...f]);
  return Object.freeze({
    target: it(l.target),
    effectiveLocks: g,
    valid: p.length === 0,
    errors: Object.freeze(p),
    warnings: Object.freeze(f),
    issues: w,
    ignoredDisabledLockIds: Object.freeze(m),
    nonMatchingScopeLockIds: Object.freeze(u),
    resolutionDurationMs: b,
    budgetMs: s,
    withinLatencyBudget: b <= s
  });
}
const Zr = ce([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), Jr = J({
  code: Zr,
  message: O().min(1),
  lockIds: Z(O().min(1)),
  assetIds: Z(O().min(1)).optional(),
  providerId: O().min(1).optional()
}), Qr = J({
  lutId: O().min(1).optional(),
  brandHexColors: Z(O().min(1)).optional()
});
J({
  appliedLockIds: Z(O().min(1)),
  visualReferenceLockIds: Z(O().min(1)).optional(),
  canonicalTraitTokens: Z(O().min(1)),
  promptConstraintBlock: O(),
  primaryReferenceUris: Z(O().min(1)),
  seedAnchor: j().int().optional(),
  framingAnchor: Jn.optional(),
  paletteLutRef: Qr.optional(),
  tier: Zn,
  warnings: Z(Jr)
});
const Kt = {
  project: 1,
  track: 2,
  clip: 3
}, Pn = {
  guided: 1,
  strict: 2
};
function eo(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const i = Kt[n.effectiveScope] - Kt[e.effectiveScope];
      if (i !== 0)
        return i;
      const a = Pn[n.lock.strength] - Pn[e.lock.strength];
      if (a !== 0)
        return a;
      const r = n.lock.weight - e.lock.weight;
      if (r !== 0)
        return r;
      const o = e.assetId.localeCompare(n.assetId);
      return o !== 0 ? o : e.lock.id.localeCompare(n.lock.id);
    })
  );
}
function ze(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function to(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function no(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function io(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function Ei(t, e = {}) {
  const n = no(t) ? t : pn(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const E = io(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Mi(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((k) => k.message).join("; ")}`,
      E
    );
  }
  const i = e.tier ?? "builtin_baseline", a = eo(n.effectiveLocks), r = [], o = [], s = [], c = /* @__PURE__ */ new Map(), d = [], m = [], u = /* @__PURE__ */ new Set(), l = [];
  for (const E of n.issues)
    l.push(
      ze({
        code: E.code,
        message: E.message,
        lockIds: [E.lockId],
        assetIds: [E.assetId]
      })
    );
  let p;
  const f = [];
  let g;
  const b = [];
  let w;
  const y = [], h = /* @__PURE__ */ new Set();
  let I = 0;
  for (const E of a) {
    const { lock: k, asset: F } = E;
    if (!F)
      continue;
    r.push(k.id);
    const L = F.referenceUris.map((v) => v.trim()).filter(fn);
    (Xr(F.kind) || L.length > 0) && o.push(k.id), s.push(
      `${F.name} (${F.kind}, ${k.strength}, w=${k.weight.toFixed(2)})`
    );
    const A = (k.strength === "strict" ? 2 : 1) * Math.max(0, k.weight), $ = Kt[E.effectiveScope];
    for (const v of F.canonicalTraitTokens) {
      const T = v.trim();
      if (T.length === 0)
        continue;
      const D = T.toLowerCase(), U = c.get(D);
      U ? (A > U.score || A === U.score && $ > U.scopeRank) && (U.token = T, U.score = A, U.scopeRank = $) : (c.set(D, {
        token: T,
        score: A,
        scopeRank: $,
        order: I
      }), I += 1);
    }
    if (L.length > 0) {
      d.push(L[0]);
      for (let v = 1; v < L.length; v += 1)
        m.push(L[v]);
    }
    if (typeof F.seedAnchor == "number" && Number.isInteger(F.seedAnchor) && (f.push({
      lockId: k.id,
      assetId: F.id,
      value: F.seedAnchor
    }), p === void 0 && (p = F.seedAnchor)), F.framingAnchor !== void 0 && (b.push({
      lockId: k.id,
      assetId: F.id,
      value: F.framingAnchor
    }), g === void 0 && (g = F.framingAnchor)), F.lutId !== void 0 && w === void 0 && (w = F.lutId), F.brandHexColors)
      for (const v of F.brandHexColors) {
        const T = v.trim().toUpperCase();
        T.length > 0 && !h.has(T) && (h.add(T), y.push(T));
      }
  }
  const x = new Set(f.map((E) => E.value));
  x.size > 1 && p !== void 0 && l.push(
    ze({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...x].join(", ")}); selected highest-priority seedAnchor ${p}.`,
      lockIds: f.map((E) => E.lockId),
      assetIds: f.map((E) => E.assetId)
    })
  );
  const C = new Set(b.map((E) => E.value));
  C.size > 1 && g !== void 0 && l.push(
    ze({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...C].join(", ")}); selected highest-priority framingAnchor '${g}'.`,
      lockIds: b.map((E) => E.lockId),
      assetIds: b.map((E) => E.assetId)
    })
  );
  const M = [];
  for (const E of [...d, ...m])
    u.has(E) || (u.add(E), M.push(E));
  const _ = [...c.values()].sort((E, k) => k.score !== E.score ? k.score - E.score : k.scopeRank !== E.scopeRank ? k.scopeRank - E.scopeRank : E.order - k.order).map((E) => E.token), S = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? _.slice(0, e.maxTraitTokens) : _, R = w !== void 0 || y.length > 0 ? Object.freeze({
    ...w !== void 0 ? { lutId: w } : {},
    ...y.length > 0 ? { brandHexColors: Object.freeze(y) } : {}
  }) : void 0, N = to({
    assetSummaries: s,
    canonicalTraitTokens: S,
    framingAnchor: g,
    paletteLutRef: R,
    seedAnchor: p
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(r),
    visualReferenceLockIds: Object.freeze(o),
    canonicalTraitTokens: Object.freeze(S),
    promptConstraintBlock: N,
    primaryReferenceUris: Object.freeze(M),
    ...p !== void 0 ? { seedAnchor: p } : {},
    ...g !== void 0 ? { framingAnchor: g } : {},
    ...R !== void 0 ? { paletteLutRef: R } : {},
    tier: i,
    warnings: Object.freeze(l)
  });
}
function ao(t, e, n, i = {}) {
  const a = n.trim(), r = i.promptPlacement ?? "prefix", o = t.warnings.map(ze), s = t.promptConstraintBlock.length === 0 ? a : a.length === 0 ? t.promptConstraintBlock : r === "suffix" ? `${a}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${a}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, o.push(
    ze({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, p = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && o.push(
      ze({
        code: "REFERENCE_IMAGES_TRUNCATED",
        providerId: e.providerId,
        lockIds: t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? t.visualReferenceLockIds : t.appliedLockIds,
        message: `Provider '${e.providerId}' accepts at most ${l} reference image(s); truncated ${t.primaryReferenceUris.length} URI(s) to top ${l} by priority.`
      })
    ), Object.freeze({
      providerId: e.providerId,
      prompt: s,
      basePrompt: a,
      promptConstraintBlock: t.promptConstraintBlock,
      canonicalTraitTokens: Object.freeze([...t.canonicalTraitTokens]),
      referenceImageUris: Object.freeze(p),
      ...p[0] !== void 0 ? { referenceImageUri: p[0] } : {},
      ...c !== void 0 ? { seed: c } : {},
      ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: it(t.paletteLutRef) } : {},
      appliedLockIds: Object.freeze([...t.appliedLockIds]),
      ignoredLockIds: Object.freeze([]),
      referenceImagesApplied: p.length > 0,
      tier: t.tier,
      warnings: Object.freeze(o)
    });
  }
  const d = t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? [...t.visualReferenceLockIds] : t.primaryReferenceUris.length > 0 ? [...t.appliedLockIds] : [], m = new Set(d), u = t.appliedLockIds.filter(
    (l) => !m.has(l)
  );
  return (d.length > 0 || t.primaryReferenceUris.length > 0) && o.push(
    ze({
      code: "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: d,
      message: `Provider '${e.providerId}' does not support reference images; visual consistency lock(s) [${d.join(", ")}] were NOT applied as reference images (prompt constraint tokens only).`
    })
  ), Object.freeze({
    providerId: e.providerId,
    prompt: s,
    basePrompt: a,
    promptConstraintBlock: t.promptConstraintBlock,
    canonicalTraitTokens: Object.freeze([...t.canonicalTraitTokens]),
    referenceImageUris: Object.freeze([]),
    ...c !== void 0 ? { seed: c } : {},
    ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: it(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(u),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(o)
  });
}
const ro = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), oo = "builtin.ovs.consistency.reference-pack", so = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class co {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = Ge({
      id: e.id ?? oo,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...ro],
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
      throw new B(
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
      throw new B(
        "ABORTED",
        `Reference pack compilation aborted for '${this.manifest.id}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = pn(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), a = Ei(i, {
      ...e.buildOptions,
      tier: "builtin_baseline"
    });
    return n.onProgress?.({
      progress: 1,
      stage: "reference_pack_compiled",
      message: `Compiled ${a.appliedLockIds.length} consistency lock(s) via builtin_baseline`,
      isMock: !1
    }), a;
  }
}
function lo(t, e) {
  for (const n of e)
    if (so.test(n.mcpToolName))
      throw new B(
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
function uo(t) {
  if (t.headlessOnly !== !0)
    throw new B(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = Aa.parse(t);
    lo(e.id, e.toolBindings);
  }
}
function mo(t) {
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
function Wt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function xi(t) {
  return Wt(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function fo(t, e) {
  const n = xi(e) ? e.structuredContent : e;
  if (!Wt(n))
    return Object.freeze({
      ...t,
      tier: "external_enhanced"
    });
  const i = new Set(
    t.canonicalTraitTokens.map((f) => f.toLowerCase())
  ), a = [...t.canonicalTraitTokens], r = n.additionalTraitTokens ?? n.canonicalTraitTokens;
  if (Array.isArray(r)) {
    for (const f of r)
      if (typeof f == "string") {
        const g = f.trim();
        g.length > 0 && !i.has(g.toLowerCase()) && (i.add(g.toLowerCase()), a.push(g));
      }
  }
  const o = /* @__PURE__ */ new Set(), s = [], c = n.enhancedReferenceUris ?? n.primaryReferenceUris;
  if (Array.isArray(c))
    for (const f of c)
      typeof f == "string" && fn(f) && !o.has(f.trim()) && (o.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    o.has(f) || (o.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, m = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, u = Jn.safeParse(n.framingAnchor), l = u.success ? u.data : t.framingAnchor;
  let p = t.paletteLutRef;
  if (Wt(n.paletteLutRef)) {
    const f = n.paletteLutRef, g = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, b = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (w) => typeof w == "string" && w.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (g !== void 0 || b && b.length > 0) && (p = Object.freeze({
      ...g !== void 0 ? { lutId: g } : {},
      ...b && b.length > 0 ? { brandHexColors: Object.freeze([...b]) } : {}
    }));
  }
  return Object.freeze({
    appliedLockIds: t.appliedLockIds,
    ...t.visualReferenceLockIds !== void 0 ? { visualReferenceLockIds: t.visualReferenceLockIds } : {},
    canonicalTraitTokens: Object.freeze(a),
    promptConstraintBlock: d,
    primaryReferenceUris: Object.freeze(s),
    ...m !== void 0 ? { seedAnchor: m } : {},
    ...l !== void 0 ? { framingAnchor: l } : {},
    ...p !== void 0 ? { paletteLutRef: p } : {},
    tier: "external_enhanced",
    warnings: t.warnings
  });
}
class Ks {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Ua(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new co(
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
    const i = {
      ...this.defaultPolicy,
      ...n.policy ?? {}
    };
    return Tt(this.registry, e, {
      policy: i,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, i, a) {
    const r = await Tt(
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
    if (r.tier !== "builtin_baseline")
      throw new B(
        "CAPABILITY_UNAVAILABLE",
        `External connector failed and no healthy builtin_baseline connector is available for '${e}'`,
        { retryable: !0 }
      );
    const o = await this.registry.invokeWithPolicy(
      r.selectedConnectorId,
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
      selectedConnectorId: r.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      fallbackReason: a,
      notice: at
    });
    return Object.freeze({
      capability: e,
      pack: o.output,
      lockResolution: i,
      resolution: s,
      connectorId: r.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: at,
      fallbackReason: a
    });
  }
  async compile(e) {
    const n = pn(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Mi(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const i = e.capability ?? mo(n), a = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, r = await Tt(
      this.registry,
      i,
      {
        policy: a,
        ...e.checkHealth !== void 0 ? { checkHealth: e.checkHealth } : {},
        ...e.healthTimeoutMs !== void 0 ? { healthTimeoutMs: e.healthTimeoutMs } : {},
        ...e.signal !== void 0 ? { signal: e.signal } : {}
      }
    );
    if (r.tier === "dev_mock_only")
      throw new B(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `ConsistencyEngine refuses dev_mock_only connector '${r.selectedConnectorId}' for production consistency compilation`,
        {
          connectorId: r.selectedConnectorId,
          retryable: !1
        }
      );
    const o = this.registry.get(r.selectedConnectorId);
    if (!o)
      throw new B(
        "CONNECTOR_NOT_FOUND",
        `Resolved connector '${r.selectedConnectorId}' is no longer registered`,
        { connectorId: r.selectedConnectorId, retryable: !0 }
      );
    if (uo(o.manifest), r.tier === "builtin_baseline") {
      const d = await this.registry.invokeWithPolicy(
        r.selectedConnectorId,
        {
          assets: e.assets,
          locks: e.locks,
          target: e.target,
          resolverOptions: e.resolverOptions,
          buildOptions: e.buildOptions
        },
        {
          requiredCapabilities: [i],
          allowFallback: !1,
          allowMockFallback: !1,
          ...e.invokeTimeoutMs !== void 0 ? { timeoutMs: e.invokeTimeoutMs } : {},
          ...e.signal !== void 0 ? { signal: e.signal } : {}
        }
      );
      return Object.freeze({
        capability: i,
        pack: d.output,
        lockResolution: n,
        resolution: r,
        connectorId: r.selectedConnectorId,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        notice: r.notice ?? at,
        ...r.fallbackReason !== void 0 ? { fallbackReason: r.fallbackReason } : {}
      });
    }
    const s = Ei(n, {
      ...e.buildOptions,
      tier: "builtin_baseline"
    }), c = o.manifest.kind === "mcp-external" ? {
      capability: i,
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
      capability: i,
      target: n.target,
      baselinePack: s,
      assets: e.assets,
      locks: e.locks
    };
    try {
      const d = await this.registry.invokeWithPolicy(r.selectedConnectorId, c, {
        requiredCapabilities: [i],
        allowFallback: !1,
        allowMockFallback: !1,
        ...e.invokeTimeoutMs !== void 0 ? { timeoutMs: e.invokeTimeoutMs } : {},
        ...e.signal !== void 0 ? { signal: e.signal } : {}
      });
      if (xi(d.output) && d.output.isError)
        throw new B(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${r.selectedConnectorId}' returned isError=true`,
          { connectorId: r.selectedConnectorId, retryable: !0 }
        );
      const m = fo(
        s,
        d.output
      );
      return Object.freeze({
        capability: i,
        pack: m,
        lockResolution: n,
        resolution: r,
        connectorId: r.selectedConnectorId,
        tier: "external_enhanced",
        upgradedFromBuiltin: r.upgradedFromBuiltin,
        externalResult: d.output
      });
    } catch (d) {
      if (fe(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !a.silentBuiltinFallback)
        throw d;
      const m = `External connector '${r.selectedConnectorId}' failed during invocation (${d instanceof Error ? d.message : String(d)}); silently fell back to built-in baseline`;
      return this.invokeBuiltinFallback(
        i,
        e,
        n,
        m
      );
    }
  }
  async compileAndApplyToProvider(e, n, i, a) {
    const r = await this.compile(e), o = ao(
      r.pack,
      n,
      i,
      a
    );
    return Object.freeze({
      ...r,
      providerRequest: o
    });
  }
}
const po = /* @__PURE__ */ new Set([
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
function me(t) {
  return JSON.parse(JSON.stringify(t));
}
function Xe(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function He(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: Xe(t.startTime),
    duration: Xe(t.duration)
  };
}
function ho(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (po.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const i = n[1], a = Number.parseInt(i.slice(0, 2), 16), r = Number.parseInt(i.slice(2, 4), 16), o = Number.parseInt(i.slice(4, 6), 16);
  return a > 210 && r > 210 && o > 210 ? "WHITE" : a < 45 && r < 45 && o < 45 ? "BLACK" : a >= 200 && r >= 160 && o < 100 ? "YELLOW" : a >= 200 && r >= 90 && r < 160 && o < 90 ? "ORANGE" : a >= 180 && r < 110 && o < 110 ? "RED" : a >= 180 && o >= 160 && r < 130 ? "MAGENTA" : o >= 160 && a >= 120 && r < 160 ? "PURPLE" : r >= 160 && o >= 160 && a < 140 ? "CYAN" : r >= 150 && a < 140 && o < 160 ? "GREEN" : o >= 160 && a < 120 ? "BLUE" : "PINK";
}
function Fn(t, e) {
  const n = t.availableRange ? He(t.availableRange) : null, i = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (i.mimeType = t.mimeType), t.metadata !== void 0 && (i.mediaMetadata = me(t.metadata)), t.kind === "missing" ? {
    OTIO_SCHEMA: "MissingReference.1",
    name: e,
    available_range: n,
    metadata: { ovs: i }
  } : {
    OTIO_SCHEMA: "ExternalReference.1",
    name: e,
    available_range: n,
    target_url: t.uri,
    metadata: { ovs: i }
  };
}
function Ai(t) {
  const e = t.duration ?? G(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = me(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: ho(t.color),
    marked_range: He(Q(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function go(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: He(
      Q(t.time, G(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: me(t)
      }
    }
  };
}
function bo(t, e) {
  if (!t) return [];
  const n = [];
  for (const i of t.nodes)
    if (i.kind === "lut_3d" && i.params.lutId !== null) {
      const a = e.get(i.params.lutId);
      a && n.push({
        lutId: a.id,
        title: a.title,
        size: a.size,
        sidecarFile: `luts/${a.id}.cube`,
        intensity: i.params.intensity
      });
    }
  return n;
}
function vo(t) {
  return t === "audio" ? "Audio" : "Video";
}
function Io(t, e, n, i, a) {
  const r = Fn(t.mediaRef, t.name), o = {
    DEFAULT_MEDIA: r
  }, s = i.includeTakeCandidates ? t.takes.map((p) => me(p)) : t.takes.filter((p) => p.id === t.activeTakeId).map((p) => me(p));
  for (const p of s)
    o[p.id] = Fn(p.mediaRef, p.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = bo(c, n), m = [];
  c && m.push({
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
  const u = [];
  if (i.includeMarkers) {
    for (const p of t.markers)
      u.push(Ai(p));
    for (const p of t.beatMarkers)
      u.push(go(p));
  }
  const l = {
    clipId: t.id,
    timelineStart: Xe(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((p) => ({
      ...me(p),
      range: He(p.range)
    })),
    beatMarkers: t.beatMarkers.map((p) => ({
      ...me(p),
      time: Xe(p.time)
    }))
  };
  return a && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = me(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = me(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: He(t.sourceRange),
    media_reference: r,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: o,
    effects: m,
    markers: u,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function ko(t, e, n, i, a, r) {
  const o = t.clips.map((u, l) => ({ clip: u, index: l }));
  o.sort((u, l) => {
    const p = q(u.clip.timelineStart, l.clip.timelineStart);
    return p !== 0 ? p : u.index - l.index;
  });
  const s = [];
  let c = G(0, e);
  for (const { clip: u } of o) {
    const l = q(u.timelineStart, c);
    let p = !1;
    if (l > 0) {
      const g = oe(u.timelineStart, c);
      g.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: He(
          Q(G(0, g.rate), g)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: Xe(c)
          }
        }
      });
    } else l < 0 && (p = !0, r.push(
      `Track "${t.id}" (${t.kind}) clip "${u.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      Io(u, n, i, a, p)
    );
    const f = se(
      Q(u.timelineStart, u.sourceRange.duration)
    );
    q(f, c) > 0 && (c = f);
  }
  const d = a.includeMarkers ? t.markers.map((u) => Ai(u)) : [], m = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (m.trackMetadata = me(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: vo(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: m }
  };
}
function Ws(t, e = {}) {
  const n = St.parse(t), i = Gi.parse({
    schemaVersion: e.schemaVersion,
    includeTakeCandidates: e.includeTakeCandidates,
    includeMarkers: e.includeMarkers,
    prettyPrint: e.prettyPrint
  }), a = e.embedLutData ?? !0, r = [], o = new Map(
    n.nodeGraphs.map((p) => [p.id, p])
  ), s = new Map(
    n.luts.map((p) => [p.id, p])
  ), c = [];
  for (const p of n.tracks)
    p.kind === "take-candidates" && !i.includeTakeCandidates || c.push(
      ko(
        p,
        n.settings.fps,
        o,
        s,
        i,
        r
      )
    );
  const d = n.luts.map((p) => ({
    id: p.id,
    title: p.title,
    size: p.size,
    domainMin: [...p.domainMin],
    domainMax: [...p.domainMax],
    sidecarFile: `luts/${p.id}.cube`,
    ...a ? { data: [...p.data] } : {}
  })), m = {
    schemaVersion: n.schemaVersion,
    otioExportVersion: i.schemaVersion,
    projectId: n.id,
    projectRevision: n.revision,
    settings: me(n.settings),
    playhead: Xe(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: me(n.nodeGraphs),
    luts: d,
    generationBatches: i.includeTakeCandidates ? me(n.generationBatches) : [],
    exportManifests: me(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (m.exportRange = He(e.range));
  const u = {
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
      ovs: m
    }
  }, l = i.prettyPrint ? JSON.stringify(u, null, 2) : JSON.stringify(u);
  return { document: u, json: l, warnings: r };
}
function ye(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Xt(t, e, n) {
  if (!ye(t) || t.OTIO_SCHEMA !== "RationalTime.1")
    return n.push({
      code: "INVALID_RATIONAL_TIME",
      path: e,
      message: `Expected RationalTime.1 at ${e}`
    }), !1;
  const i = t.value, a = t.rate;
  return typeof i != "number" || !Number.isSafeInteger(i) ? (n.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${e}.value`,
    message: `RationalTime.value must be a safe integer, received ${String(i)}`
  }), !1) : typeof a != "number" || !Number.isFinite(a) || a <= 0 ? (n.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${e}.rate`,
    message: `RationalTime.rate must be a positive finite number, received ${String(a)}`
  }), !1) : !0;
}
function kt(t, e, n, i) {
  if (!ye(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return i.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const a = Xt(
    t.start_time,
    `${e}.start_time`,
    i
  ), r = Xt(
    t.duration,
    `${e}.duration`,
    i
  );
  if (!a || !r)
    return !1;
  const o = t.duration.value;
  return (n ? o <= 0 : o < 0) ? (i.push({
    code: "INVALID_TIME_RANGE",
    path: `${e}.duration.value`,
    message: n ? `TimeRange duration must be strictly positive at ${e}` : `TimeRange duration must be non-negative at ${e}`
  }), !1) : !0;
}
function Un(t, e, n) {
  if (!ye(t)) {
    n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: e,
      message: `Expected media reference object at ${e}`
    });
    return;
  }
  const i = t.OTIO_SCHEMA;
  if (i === "ExternalReference.1")
    (typeof t.target_url != "string" || t.target_url.trim().length === 0) && n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: `${e}.target_url`,
      message: "ExternalReference.1 requires a non-empty target_url"
    });
  else if (i !== "MissingReference.1") {
    n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: `${e}.OTIO_SCHEMA`,
      message: `Unsupported media reference schema "${String(i)}"`
    });
    return;
  }
  t.available_range !== null && t.available_range !== void 0 && kt(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function Bn(t, e, n) {
  if (!ye(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), kt(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function Xs(t) {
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
  let i = 0, a = 0, r = 0, o = 0, s = !1;
  if (!ye(n) || n.OTIO_SCHEMA !== "Timeline.1")
    return e.push({
      code: "INVALID_SCHEMA",
      path: "$.OTIO_SCHEMA",
      message: 'Root object must have OTIO_SCHEMA === "Timeline.1"'
    }), {
      valid: !1,
      issues: e,
      summary: {
        trackCount: i,
        clipCount: a,
        gapCount: r,
        markerCount: o,
        hasTakeCandidateTracks: s
      }
    };
  (typeof n.name != "string" || n.name.trim().length === 0) && e.push({
    code: "INVALID_STRUCTURE",
    path: "$.name",
    message: "Timeline.1 requires a non-empty string name"
  }), n.global_start_time !== null && n.global_start_time !== void 0 && Xt(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!ye(c) || c.OTIO_SCHEMA !== "Stack.1")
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
    i = d.length, d.forEach((m, u) => {
      const l = `$.tracks.children[${u}]`;
      if (!ye(m) || m.OTIO_SCHEMA !== "Track.1") {
        e.push({
          code: "INVALID_SCHEMA",
          path: l,
          message: `Expected Track.1 at ${l}`
        });
        return;
      }
      m.kind !== "Video" && m.kind !== "Audio" && e.push({
        code: "INVALID_TRACK_KIND",
        path: `${l}.kind`,
        message: `Track.1 kind must be "Video" or "Audio", received "${String(m.kind)}"`
      });
      const p = ye(m.metadata) ? m.metadata.ovs : void 0;
      if (ye(p) && p.trackKind === "take-candidates" && (s = !0), Array.isArray(m.markers) && m.markers.forEach((f, g) => {
        o += 1, Bn(f, `${l}.markers[${g}]`, e);
      }), !Array.isArray(m.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${l}.children`,
          message: `Track.1 children must be an array at ${l}`
        });
        return;
      }
      m.children.forEach((f, g) => {
        const b = `${l}.children[${g}]`;
        if (!ye(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: b,
            message: `Expected Clip.2 or Gap.1 object at ${b}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (a += 1, kt(
            f.source_range,
            `${b}.source_range`,
            !0,
            e
          ), Un(
            f.media_reference,
            `${b}.media_reference`,
            e
          ), ye(f.media_references))
            for (const [w, y] of Object.entries(f.media_references))
              Un(
                y,
                `${b}.media_references.${w}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((w, y) => {
            o += 1, Bn(w, `${b}.markers[${y}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (r += 1, kt(
          f.source_range,
          `${b}.source_range`,
          !1,
          e
        )) : e.push({
          code: "INVALID_SCHEMA",
          path: `${b}.OTIO_SCHEMA`,
          message: `Unsupported Track child schema "${String(f.OTIO_SCHEMA)}"`
        });
      });
    });
  }
  return {
    valid: e.length === 0,
    issues: e,
    summary: {
      trackCount: i,
      clipCount: a,
      gapCount: r,
      markerCount: o,
      hasTakeCandidateTracks: s
    }
  };
}
function yt(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function P(t, e) {
  return `${t}="${yt(e)}"`;
}
function te(t) {
  const e = xe(t.rate), n = BigInt(t.value) * e.den, i = e.num;
  return `${n.toString()}/${i.toString()}s`;
}
function yo(t) {
  const e = xe(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function _o(t, e, n) {
  const i = xe(n), a = i.den === 1n ? i.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${a}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${a}` : t === 1280 && e === 720 ? `FFVideoFormat720p${a}` : `FFVideoFormat${t}x${e}p${a}`;
}
function So(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function wo(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function Mo(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const i = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${i}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${i}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function Vn(t, e, n) {
  const i = [
    { key: "com.ovs.clipId", value: t.id }
  ], a = [];
  if (t.nodeGraphId) {
    const r = e.get(t.nodeGraphId);
    if (i.push({ key: "com.ovs.nodeGraphId", value: t.nodeGraphId }), r) {
      a.push(`OVS NodeGraph: ${r.name}`);
      for (const o of r.nodes)
        if (o.enabled) {
          if (o.kind === "lut_3d" && o.params.lutId) {
            const s = n.get(o.params.lutId), c = s ? s.title : o.params.lutId, d = Math.round(o.params.intensity * 100), m = `luts/${o.params.lutId}.cube`;
            a.push(`LUT: ${c} (${m} @ ${d}%)`), i.push({
              key: "com.ovs.lutSidecar",
              value: `${m};intensity=${o.params.intensity.toFixed(2)}`
            });
          }
          if (o.kind === "color_grade") {
            const s = o.params;
            a.push(
              `Grade: exp=${s.exposure}, contrast=${s.contrast}, sat=${s.saturation}, temp=${s.temperature}, tint=${s.tint}`
            ), i.push({
              key: "com.ovs.colorGrade",
              value: `exposure=${s.exposure};contrast=${s.contrast};saturation=${s.saturation};temperature=${s.temperature};tint=${s.tint}`
            });
          }
        }
    }
  }
  if (t.metadata && "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0) {
    const r = typeof t.metadata.aeCompRef == "string" ? t.metadata.aeCompRef : JSON.stringify(t.metadata.aeCompRef);
    a.push(`AE Comp: ${r}`), i.push({ key: "com.ovs.aeCompRef", value: r });
  }
  return {
    note: a.length > 0 ? a.join(" | ") : null,
    metadataEntries: i
  };
}
function rt(t, e, n) {
  const i = oe(n, e);
  return _e(t, i);
}
function Ot(t, e, n, i, a, r) {
  const o = [], s = G(1, a);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, m = rt(
      n,
      i,
      c.time
    ), u = [
      P("start", te(m)),
      P("duration", te(d)),
      P("value", c.name)
    ];
    c.note && u.push(P("note", c.note)), o.push(`${r}<marker ${u.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, m = rt(
      n,
      i,
      c.time
    ), u = [
      P("start", te(m)),
      P("duration", te(s)),
      P("value", d),
      P("note", `strength=${c.strength.toFixed(2)}`)
    ];
    o.push(`${r}<marker ${u.join(" ")}/>`);
  }
  return { lines: o, count: o.length };
}
function Eo(t, e, n, i, a) {
  const r = t.style?.fontSize ?? 24, o = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = G(0, t.range.startTime.rate), d = [
    P("lane", String(n)),
    P("name", t.id),
    P("offset", te(e)),
    P("duration", te(t.range.duration)),
    P("start", te(c)),
    P("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${a}<caption ${d.join(" ")}>`,
    `${a}  <text><text-style ${P("ref", i)}>${yt(s)}</text-style></text>`,
    `${a}  <text-style-def ${P("id", i)}>`,
    `${a}    <text-style font="Helvetica" ${P("fontSize", String(r))} ${P("fontColor", o)}/>`,
    `${a}  </text-style-def>`,
    `${a}</caption>`
  ].join(`
`);
}
function Nt(t, e) {
  for (const n of t)
    if (q(e, n.start) >= 0 && q(e, n.end) < 0)
      return n;
  return t[0];
}
function xo(t, e) {
  let n = G(0, e);
  for (const i of t)
    if (i.kind !== "take-candidates")
      for (const a of i.clips) {
        const r = se(
          Q(a.timelineStart, a.sourceRange.duration)
        );
        q(r, n) > 0 && (n = r);
        for (const o of a.subtitleCues) {
          const s = se(o.range);
          q(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Ys(t, e = {}) {
  const n = St.parse(t), i = qi.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), a = [], r = n.settings.fps, o = new Map(
    n.nodeGraphs.map((v) => [v.id, v])
  ), s = new Map(
    n.luts.map((v) => [v.id, v])
  ), c = [], d = [], m = [];
  let u = 0, l = 0;
  for (const v of n.tracks) {
    if (v.kind === "take-candidates") {
      u += 1;
      for (const T of v.clips)
        l += Math.max(1, T.takes.length);
      continue;
    }
    for (const T of v.clips)
      for (const D of T.takes)
        (D.status !== "active" || D.id !== T.activeTakeId) && (l += 1);
    v.kind === "video" ? c.push(v) : v.kind === "audio" ? d.push(v) : v.kind === "subtitle" && m.push(v);
  }
  let p = 2;
  const f = "r1", g = /* @__PURE__ */ new Map(), b = (v, T, D) => {
    const U = Mo(
      v.mediaRef.uri,
      i.mediaPathMode,
      e.mediaRootDir
    ), z = `${U}|${T ? "V" : ""}${D ? "A" : ""}`, H = g.get(z);
    if (H)
      return H.id;
    const K = `r${p++}`, Y = v.mediaRef.availableRange ?? v.sourceRange, ee = [
      P("id", K),
      P("name", v.name),
      P("uid", `ovs-${n.id}-${v.id}`),
      P("start", te(Y.startTime)),
      P("duration", te(Y.duration)),
      P("hasVideo", T ? "1" : "0"),
      P("hasAudio", D ? "1" : "0")
    ];
    T && ee.push(P("format", f)), D && (ee.push(P("audioSources", "1")), ee.push(P("audioChannels", "2")), ee.push(
      P("audioRate", String(n.settings.sampleRate))
    ));
    const de = [
      `    <asset ${ee.join(" ")}>`,
      `      <media-rep kind="original-media" ${P("src", U)}/>`,
      "    </asset>"
    ].join(`
`);
    return g.set(z, { id: K, xml: de }), K;
  }, w = [
    ...c,
    ...d,
    ...m
  ], y = xo(w, r), h = y.value > 0 ? y : G(Math.max(1, Math.round(r)), r), I = [];
  let x = 0, C = 0, M = 0, _ = 0, S = 0;
  const R = c[0];
  if (R && R.clips.length > 0) {
    const v = [...R.clips].sort(
      (D, U) => q(D.timelineStart, U.timelineStart)
    );
    let T = G(0, r);
    for (const D of v) {
      if (q(D.timelineStart, T) > 0) {
        const H = oe(D.timelineStart, T);
        H.value > 0 && (x += 1, I.push({
          kind: "gap",
          start: T,
          end: D.timelineStart,
          duration: H,
          mediaStart: G(0, r),
          attachedLines: []
        }));
      }
      const U = b(D, !0, !1), z = se(
        Q(D.timelineStart, D.sourceRange.duration)
      );
      C += 1, I.push({
        kind: "clip",
        start: D.timelineStart,
        end: z,
        duration: D.sourceRange.duration,
        mediaStart: D.sourceRange.startTime,
        clip: D,
        assetId: U,
        attachedLines: []
      }), q(z, T) > 0 && (T = z);
    }
    if (q(h, T) > 0) {
      const D = oe(h, T);
      D.value > 0 && (x += 1, I.push({
        kind: "gap",
        start: T,
        end: h,
        duration: D,
        mediaStart: G(0, r),
        attachedLines: []
      }));
    }
  } else
    x += 1, I.push({
      kind: "gap",
      start: G(0, r),
      end: h,
      duration: h,
      mediaStart: G(0, r),
      attachedLines: []
    });
  if (c.slice(1).forEach((v, T) => {
    const D = T + 1, U = [...v.clips].sort(
      (z, H) => q(z.timelineStart, H.timelineStart)
    );
    for (const z of U) {
      const H = b(z, !0, !1);
      C += 1;
      const K = Nt(I, z.timelineStart), Y = rt(
        K.mediaStart,
        K.start,
        z.timelineStart
      ), ee = [
        P("ref", H),
        P("lane", String(D)),
        P("offset", te(Y)),
        P("name", z.name),
        P("start", te(z.sourceRange.startTime)),
        P("duration", te(z.sourceRange.duration)),
        P("tcFormat", "NDF")
      ];
      (!z.enabled || v.muted) && ee.push(P("enabled", "0"));
      const { note: de, metadataEntries: pe } = Vn(z, o, s), ft = Ot(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        r,
        "                "
      );
      _ += ft.count;
      const Be = [];
      if (de && Be.push(`                <note>${yt(de)}</note>`), Be.push(...ft.lines), pe.length > 0) {
        Be.push("                <metadata>");
        for (const kn of pe)
          Be.push(
            `                  <md ${P("key", kn.key)} ${P("value", kn.value)}/>`
          );
        Be.push("                </metadata>");
      }
      Be.length === 0 ? K.attachedLines.push(`              <asset-clip ${ee.join(" ")}/>`) : K.attachedLines.push(
        [
          `              <asset-clip ${ee.join(" ")}>`,
          ...Be,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((v, T) => {
    const D = -(T + 1), U = `music.A${T + 1}`, z = [...v.clips].sort(
      (H, K) => q(H.timelineStart, K.timelineStart)
    );
    for (const H of z) {
      const K = b(H, !1, !0);
      M += 1;
      const Y = Nt(I, H.timelineStart), ee = rt(
        Y.mediaStart,
        Y.start,
        H.timelineStart
      ), de = [
        P("ref", K),
        P("lane", String(D)),
        P("offset", te(ee)),
        P("name", H.name),
        P("start", te(H.sourceRange.startTime)),
        P("duration", te(H.sourceRange.duration)),
        P("audioRole", U),
        P("tcFormat", "NDF")
      ];
      (!H.enabled || v.muted) && de.push(P("enabled", "0"));
      const pe = Ot(
        H.markers,
        H.beatMarkers,
        H.sourceRange.startTime,
        H.timelineStart,
        r,
        "                "
      );
      _ += pe.count, pe.lines.length === 0 ? Y.attachedLines.push(`              <asset-clip ${de.join(" ")}/>`) : Y.attachedLines.push(
        [
          `              <asset-clip ${de.join(" ")}>`,
          ...pe.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), i.includeSubtitles) {
    let v = 1;
    const T = Math.max(1, c.length);
    m.forEach((D, U) => {
      if (D.muted) {
        a.push(`Muted subtitle track "${D.id}" omitted from captions.`);
        return;
      }
      const z = T + U;
      for (const H of D.clips)
        if (H.enabled)
          for (const K of H.subtitleCues) {
            S += 1;
            const Y = Nt(I, K.range.startTime), ee = rt(
              Y.mediaStart,
              Y.start,
              K.range.startTime
            ), de = `ts${v++}`;
            Y.attachedLines.push(
              Eo(K, ee, z, de, "              ")
            );
          }
    });
  }
  const N = [];
  for (const v of I) {
    if (v.kind === "gap") {
      const Y = [
        P("name", "Gap"),
        P("offset", te(v.start)),
        P("duration", te(v.duration)),
        P("start", te(v.mediaStart))
      ];
      v.attachedLines.length === 0 ? N.push(`            <gap ${Y.join(" ")}/>`) : N.push(
        [
          `            <gap ${Y.join(" ")}>`,
          ...v.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const T = v.clip, D = [
      P("ref", v.assetId),
      P("offset", te(T.timelineStart)),
      P("name", T.name),
      P("start", te(T.sourceRange.startTime)),
      P("duration", te(T.sourceRange.duration)),
      P("tcFormat", "NDF")
    ];
    (!T.enabled || R?.muted) && D.push(P("enabled", "0"));
    const { note: U, metadataEntries: z } = Vn(T, o, s), H = Ot(
      T.markers,
      T.beatMarkers,
      T.sourceRange.startTime,
      T.timelineStart,
      r,
      "              "
    );
    _ += H.count;
    const K = [];
    if (U && K.push(`              <note>${yt(U)}</note>`), K.push(...v.attachedLines), K.push(...H.lines), z.length > 0) {
      K.push("              <metadata>");
      for (const Y of z)
        K.push(
          `                <md ${P("key", Y.key)} ${P("value", Y.value)}/>`
        );
      K.push("              </metadata>");
    }
    K.length === 0 ? N.push(`            <asset-clip ${D.join(" ")}/>`) : N.push(
      [
        `            <asset-clip ${D.join(" ")}>`,
        ...K,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const k = [
    `    <format ${[
      P("id", f),
      P(
        "name",
        _o(
          n.settings.width,
          n.settings.height,
          r
        )
      ),
      P("frameDuration", yo(r)),
      P("width", String(n.settings.width)),
      P("height", String(n.settings.height)),
      P(
        "colorSpace",
        So(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...g.values()].map((v) => v.xml)
  ], F = e.eventName ?? (i.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), L = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, A = [
    P("format", f),
    P("duration", te(h)),
    P("tcStart", te(G(0, r))),
    P("tcFormat", "NDF"),
    P("audioLayout", "stereo"),
    P("audioRate", wo(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${P("version", i.version)}>`,
      "  <resources>",
      ...k,
      "  </resources>",
      `  <library ${P("location", L)}>`,
      `    <event ${P("name", F)}>`,
      `      <project ${P("name", n.name)}>`,
      `        <sequence ${A.join(" ")}>`,
      "          <spine>",
      ...N,
      "          </spine>",
      "        </sequence>",
      "      </project>",
      "    </event>",
      "  </library>",
      "</fcpxml>"
    ].join(`
`),
    summary: {
      formatVersion: i.version,
      resourceCount: 1 + g.size,
      committedVideoClips: C,
      committedAudioClips: M,
      subtitleCues: S,
      gapCount: x,
      markerCount: _,
      excludedTakeCandidateTracks: u,
      excludedUnadoptedTakes: l
    },
    warnings: a
  };
}
const Ao = /^(-?\d+)(?:\/([1-9]\d*))?s$/, To = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Co(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function Ti(t, e, n) {
  for (let i = 0; i < t.length; i++)
    if (t[i] === "&" && !To.test(t.slice(i))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function Ro(t, e, n) {
  const i = {}, a = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let r = "", o = a.exec(t);
  for (; o !== null; ) {
    const d = o[1], m = o[2];
    d in i && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), Ti(m, `${e}/@${d}`, n), m.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), i[d] = Co(m), r += o[0], o = a.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = r.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), i;
}
function et(t, e, n, i, a, r) {
  if (t === void 0) return;
  const o = Ao.exec(t);
  if (!o?.[1]) {
    r.push({
      code: "INVALID_RATIONAL_TIME",
      path: `${n}/@${e}`,
      message: `Invalid FCPXML rational time "${t}"`
    });
    return;
  }
  const s = BigInt(o[1]);
  !i && s < 0n && r.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${n}/@${e}`,
    message: `Negative rational time "${t}" not permitted for ${e}`
  }), a && s <= 0n && r.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${n}/@${e}`,
    message: `Rational time "${t}" must be strictly positive for ${e}`
  });
}
function Zs(t, e) {
  const n = [], i = t.trim();
  i.startsWith("<?xml") || n.push({
    code: "MISSING_DECLARATION",
    path: "/",
    message: 'FCPXML document must begin with <?xml version="1.0" encoding="UTF-8"?>'
  }), /<!DOCTYPE\s+fcpxml\b/i.test(i) || n.push({
    code: "MISSING_DOCTYPE",
    path: "/",
    message: "FCPXML document must include <!DOCTYPE fcpxml>"
  });
  const a = [], r = [];
  let o = null;
  const s = /(<\?[\s\S]*?\?>|<!DOCTYPE[\s\S]*?>|<!--[\s\S]*?-->|<\/?[A-Za-z_][\w:.-]*(?:\s+[^<>]*)?\/?>)|([^<]+)/g;
  let c = 0, d = s.exec(i);
  for (; d !== null; ) {
    if (d.index !== c) {
      n.push({
        code: "MALFORMED_XML",
        path: `/${a.join("/")}`,
        message: `Unexpected XML token near offset ${c}`
      });
      break;
    }
    c = s.lastIndex;
    const h = d[1], I = d[2];
    if (I !== void 0)
      I.trim().length > 0 && Ti(I, `/${a.join("/")}`, n);
    else if (h !== void 0 && !(h.startsWith("<?") || h.startsWith("<!DOCTYPE") || h.startsWith("<!--")))
      if (h.startsWith("</")) {
        const x = h.slice(2, -1).trim(), C = a.pop();
        C !== x && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...a, C ?? ""].join("/")}`,
          message: `Mismatched closing tag </${x}>; expected </${C ?? "EOF"}>`
        });
      } else {
        const x = h.endsWith("/>"), C = h.slice(1, x ? -2 : -1).trim(), M = C.search(/\s/), _ = M === -1 ? C : C.slice(0, M), S = M === -1 ? "" : C.slice(M + 1), R = a[a.length - 1] ?? null, N = `/${[...a, _].join("/")}`, E = Ro(S, N, n), k = {
          tagName: _,
          attrs: E,
          parentTag: R,
          insideResources: a.includes("resources"),
          insideSpine: a.includes("spine"),
          path: N
        };
        a.length === 0 && (o !== null && n.push({
          code: "INVALID_ROOT",
          path: N,
          message: "FCPXML document must have exactly one root element"
        }), o = k), r.push(k), x || a.push(_);
      }
    d = s.exec(i);
  }
  c !== i.length && n.push({
    code: "MALFORMED_XML",
    path: `/${a.join("/")}`,
    message: `Unparsed trailing XML content at offset ${c}`
  }), a.length > 0 && n.push({
    code: "UNBALANCED_TAGS",
    path: `/${a.join("/")}`,
    message: `Unclosed XML tag(s): ${a.join(", ")}`
  }), !o || o.tagName !== "fcpxml" ? n.push({
    code: "INVALID_ROOT",
    path: "/",
    message: "Root element must be <fcpxml>"
  }) : o.attrs.version !== "1.10" && o.attrs.version !== "1.11" && n.push({
    code: "INVALID_ROOT",
    path: "/fcpxml/@version",
    message: `Expected FCPXML version "1.10" or "1.11", received "${String(o.attrs.version)}"`
  });
  const m = ["resources", "library", "event", "project", "sequence", "spine"];
  for (const h of m)
    r.some((I) => I.tagName === h) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${h}`,
      message: `Missing required FCPXML element <${h}>`
    });
  const u = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let f = 0, g = 0, b = 0, w = 0, y = 0;
  for (const h of r) {
    if (h.insideResources && (h.tagName === "format" || h.tagName === "asset" || h.tagName === "effect")) {
      const I = h.attrs.id;
      I ? u.has(I) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${h.path}/@id`,
        message: `Duplicate resource id "${I}" in <resources>`
      }) : (u.add(I), h.tagName === "format" && l.add(I), h.tagName === "asset" && p.add(I)) : n.push({
        code: "MALFORMED_XML",
        path: h.path,
        message: `Resource <${h.tagName}> is missing required id attribute`
      });
    }
    h.parentTag === "spine" && (f += 1), h.tagName === "asset-clip" && (g += 1), h.tagName === "gap" && (b += 1), h.tagName === "marker" && (w += 1), h.tagName === "caption" && (y += 1), et(
      h.attrs.frameDuration,
      "frameDuration",
      h.path,
      !1,
      !0,
      n
    ), et(
      h.attrs.duration,
      "duration",
      h.path,
      !1,
      h.tagName === "asset-clip" || h.tagName === "gap" || h.tagName === "caption",
      n
    ), et(
      h.attrs.offset,
      "offset",
      h.path,
      !1,
      !1,
      n
    ), et(
      h.attrs.start,
      "start",
      h.path,
      !0,
      !1,
      n
    ), et(
      h.attrs.tcStart,
      "tcStart",
      h.path,
      !1,
      !1,
      n
    );
    for (const [I, x] of Object.entries(h.attrs))
      (h.insideSpine || h.insideResources) && x.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${h.path}/@${I}`,
        message: `Forbidden take-candidates attribute value "${x}" leaked into FCPXML`
      });
  }
  for (const h of r) {
    if (h.tagName === "asset-clip") {
      const I = h.attrs.ref;
      (!I || !p.has(I)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${h.path}/@ref`,
        message: `<asset-clip ref="${String(I)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (h.tagName === "sequence" || h.tagName === "asset") {
      const I = h.attrs.format;
      I && !l.has(I) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${h.path}/@format`,
        message: `<${h.tagName} format="${I}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const h = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const _ of e.tracks)
      if (_.kind !== "take-candidates")
        for (const S of _.clips)
          h.add(S.id), I.add(S.mediaRef.uri);
    const x = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set();
    for (const _ of e.tracks)
      if (_.kind === "take-candidates")
        for (const S of _.clips) {
          h.has(S.id) || x.add(S.id), I.has(S.mediaRef.uri) || C.add(S.mediaRef.uri);
          for (const R of S.takes)
            I.has(R.mediaRef.uri) || C.add(R.mediaRef.uri);
        }
      else
        for (const S of _.clips)
          for (const R of S.takes)
            (R.status !== "active" || R.id !== S.activeTakeId) && !I.has(R.mediaRef.uri) && C.add(R.mediaRef.uri);
    const M = [...C].map(
      (_) => _.startsWith("ovs://") ? _.slice(6) : _
    );
    for (const _ of r) {
      if (!_.insideSpine && !_.insideResources) continue;
      const S = _.attrs.uid ?? "", R = _.attrs.src ?? "", N = _.attrs.value ?? "";
      for (const E of x)
        (S.endsWith(`-${E}`) || N === E) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: _.path,
          message: `Unadopted take-candidate clip "${E}" leaked into FCPXML ${_.tagName}`
        });
      for (const E of M)
        E.length > 0 && R.includes(E) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${_.path}/@src`,
          message: `Unadopted candidate media "${E}" leaked into FCPXML <resources>`
        });
    }
  }
  return {
    valid: n.length === 0,
    issues: n,
    summary: {
      resourceIds: [...u],
      spineElementCount: f,
      assetClipCount: g,
      gapCount: b,
      markerCount: w,
      captionCount: y
    }
  };
}
function Oo(t) {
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
function No(t) {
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
function $o(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function Lo(t) {
  if (!t.startsWith("file://")) return null;
  let e = t.slice(7);
  if (e.startsWith("localhost/") && (e = e.slice(9)), !e.startsWith("/")) return null;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function $t(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function Do(t) {
  const e = xe(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function Lt(t) {
  const e = Math.max(0.04, t);
  return Number(e.toFixed(6)).toString();
}
function Po(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function Fo(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function Uo(t, e, n) {
  let i;
  if (e)
    i = je(e.duration);
  else {
    let a = G(0, t.settings.fps);
    for (const r of t.tracks)
      if (r.kind !== "take-candidates")
        for (const o of r.clips) {
          const s = se(
            Q(o.timelineStart, o.sourceRange.duration)
          );
          q(s, a) > 0 && (a = s);
        }
    i = a.value > 0 ? je(a) : 1;
  }
  if (n !== void 0) {
    if (!Number.isFinite(n) || n <= 0)
      throw new RangeError(
        `maxDurationSeconds must be a positive finite number, received ${String(n)}`
      );
    i = Math.min(i, n);
  }
  return Math.max(0.04, i);
}
function Bo(t, e, n) {
  const i = e.alphaMode === "straight" || e.pixelFormatOverride === "yuva444p10le" || t.videoCodec === "prores_ks" && t.pixelFormat === "bgra";
  return t.videoCodec === "prores_ks" ? i ? (t.container !== "mov" && n.push(
    `prores_ks with yuva444p10le Straight Alpha expects container "mov" (received "${t.container}").`
  ), { pixelFormat: "yuva444p10le", alphaMode: "straight" }) : (t.pixelFormat !== "yuv422p10le" && !e.pixelFormatOverride && n.push(
    `Adjusted pixel format from "${t.pixelFormat}" to "yuv422p10le" for prores_ks.`
  ), { pixelFormat: "yuv422p10le", alphaMode: "none" }) : t.videoCodec === "hevc_videotoolbox" ? i || t.pixelFormat === "bgra" ? { pixelFormat: "bgra", alphaMode: "straight" } : { pixelFormat: "yuv420p", alphaMode: "none" } : (i && n.push(
    `Codec "${t.videoCodec}" does not support Straight Alpha; falling back to opaque yuv420p.`
  ), e.pixelFormatOverride && e.pixelFormatOverride !== "yuv420p" && t.videoCodec === "h264_videotoolbox" && n.push(
    `h264_videotoolbox supports yuv420p/nv12; using yuv420p instead of "${e.pixelFormatOverride}".`
  ), { pixelFormat: "yuv420p", alphaMode: "none" });
}
function Vo(t, e) {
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
function Js(t, e = {}) {
  const n = St.parse(t), i = e.videoCodec ?? "h264_videotoolbox", a = e.container ?? (i === "prores_ks" ? "mov" : "mp4"), r = a;
  return Qn.parse({
    container: a,
    videoCodec: i,
    audioCodec: e.audioCodec ?? (i === "prores_ks" ? "pcm_s16le" : "aac"),
    width: e.width ?? n.settings.width,
    height: e.height ?? n.settings.height,
    fps: e.fps ?? n.settings.fps,
    bitrateKbps: e.bitrateKbps ?? 18e3,
    pixelFormat: e.pixelFormat ?? (i === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: e.outputFileName ?? `${n.id}-rev${n.revision}.${r}`
  });
}
function Qs(t, e, n) {
  const i = St.parse(t), a = Qn.parse(e), r = No(n.outputDir), o = Oo(a.outputFileName), s = $o(r, o), c = [];
  a.videoCodec === "prores_ks" && a.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${a.container}").`
  ), a.container === "mp4" && a.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: m } = Bo(
    a,
    n,
    c
  ), u = Uo(
    i,
    n.range,
    n.maxDurationSeconds
  ), l = Lt(u), p = Do(a.fps), f = i.settings.sampleRate, g = n.mediaPathMap ?? {}, b = n.syntheticPattern ?? "testsrc2", w = i.tracks.find((L) => L.kind === "video"), y = w ? [...w.clips].filter((L) => L.enabled).sort((L, A) => q(L.timelineStart, A.timelineStart)) : [], h = i.tracks.filter((L) => L.kind === "audio" && !L.muted).flatMap((L) => L.clips.filter((A) => A.enabled)), I = (L) => {
    if (L.mediaRef.kind === "missing") return null;
    const A = g[L.mediaRef.uri];
    if (A && A.trim().length > 0)
      return $t(A.trim());
    const $ = Lo(L.mediaRef.uri);
    return $ ? $t($) : L.mediaRef.uri.startsWith("/") ? $t(L.mediaRef.uri) : null;
  }, x = y.map((L) => ({
    clip: L,
    localPath: I(L)
  })), C = x.length > 0 && x.every((L) => L.localPath !== null), M = h.length > 0 ? I(h[0]) : null, _ = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? _.push("-y") : _.push("-n");
  const S = [];
  let R = !1, N, E;
  const k = [];
  if (C) {
    let L = 0;
    const A = [];
    let $ = G(0, i.settings.fps);
    for (const { clip: v, localPath: T } of x) {
      if (q(v.timelineStart, $) > 0) {
        const K = oe(v.timelineStart, $), Y = Lt(je(K)), ee = `vgap${A.length}`;
        k.push(
          `color=c=black:s=${a.width}x${a.height}:r=${p}:d=${Y},format=${d}[${ee}]`
        ), A.push(`[${ee}]`);
      }
      const D = je(v.sourceRange.startTime), U = Lt(
        je(v.sourceRange.duration)
      );
      D > 0 && _.push("-ss", Po(D)), _.push("-t", U, "-i", T), S.push({
        kind: "local-file",
        sourceUri: v.mediaRef.uri,
        resolvedInput: T,
        clipId: v.id
      });
      const z = `vseg${L}`;
      k.push(
        `[${L}:v]scale=${a.width}:${a.height}:force_original_aspect_ratio=decrease,pad=${a.width}:${a.height}:(ow-iw)/2:(oh-ih)/2,fps=${p},setsar=1,format=${d}[${z}]`
      ), A.push(`[${z}]`), L += 1;
      const H = se(
        Q(v.timelineStart, v.sourceRange.duration)
      );
      q(H, $) > 0 && ($ = H);
    }
    if (A.length === 1 ? N = A[0] : (k.push(
      `${A.join("")}concat=n=${A.length}:v=1:a=0[vout]`
    ), N = "[vout]"), M) {
      const v = L;
      _.push("-t", l, "-i", M), S.push({
        kind: "local-file",
        sourceUri: h[0].mediaRef.uri,
        resolvedInput: M,
        clipId: h[0].id
      }), E = `${v}:a:0`;
    } else {
      R = !0;
      const v = L, T = h.length > 0 ? `sine=frequency=440:sample_rate=${f}:duration=${l}` : `anullsrc=channel_layout=stereo:sample_rate=${f}:duration=${l}`;
      _.push("-f", "lavfi", "-i", T), S.push({
        kind: "synthetic-audio",
        sourceUri: h[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: T
      }), E = `${v}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    R = !0;
    const L = `${b}=size=${a.width}x${a.height}:rate=${p}:duration=${l}`;
    if (_.push("-f", "lavfi", "-i", L), S.push({
      kind: "synthetic-video",
      sourceUri: y[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: L
    }), M)
      _.push("-t", l, "-i", M), S.push({
        kind: "local-file",
        sourceUri: h[0].mediaRef.uri,
        resolvedInput: M,
        clipId: h[0].id
      }), E = "1:a:0";
    else {
      const A = h.length > 0 ? `sine=frequency=440:sample_rate=${f}:duration=${l}` : `anullsrc=channel_layout=stereo:sample_rate=${f}:duration=${l}`;
      _.push("-f", "lavfi", "-i", A), S.push({
        kind: "synthetic-audio",
        sourceUri: h[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: A
      }), E = "1:a:0";
    }
    m === "straight" ? (k.push(`[0:v]format=${d}[vout]`), N = "[vout]") : N = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${b}" fallback.`
    );
  }
  if (k.length > 0 && _.push("-filter_complex", k.join(";")), _.push("-map", N, "-map", E), _.push("-t", l), _.push("-r", p), a.videoCodec === "h264_videotoolbox")
    _.push(
      "-c:v",
      "h264_videotoolbox",
      "-b:v",
      `${a.bitrateKbps}k`,
      "-pix_fmt",
      d,
      "-allow_sw",
      "1"
    );
  else if (a.videoCodec === "hevc_videotoolbox")
    _.push(
      "-c:v",
      "hevc_videotoolbox",
      "-b:v",
      `${a.bitrateKbps}k`,
      "-tag:v",
      "hvc1",
      "-pix_fmt",
      d,
      "-allow_sw",
      "1"
    ), m === "straight" && _.push("-alpha_quality", "0.75");
  else if (a.videoCodec === "libx264")
    _.push(
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-b:v",
      `${a.bitrateKbps}k`,
      "-pix_fmt",
      d
    );
  else if (a.videoCodec === "prores_ks") {
    const L = n.proresProfile ?? (m === "straight" ? 4 : 3);
    _.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(L),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), m === "straight" && _.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  Vo(_, i.settings.colorSpace), a.audioCodec === "aac" ? _.push("-c:a", "aac", "-b:a", "192k", "-ar", String(f), "-ac", "2") : _.push("-c:a", "pcm_s16le", "-ar", String(f), "-ac", "2"), (a.container === "mp4" || a.container === "mov") && _.push("-movflags", "+faststart"), _.push("-shortest", s);
  const F = [
    "ffmpeg",
    ..._.map(Fo)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: _,
    outputDir: r,
    outputPath: s,
    container: a.container,
    videoCodec: a.videoCodec,
    audioCodec: a.audioCodec,
    pixelFormat: d,
    alphaMode: m,
    width: a.width,
    height: a.height,
    fps: a.fps,
    durationSeconds: u,
    usesSyntheticFallback: R,
    inputs: S,
    warnings: c,
    displayCommand: F
  };
}
class V extends Error {
  code;
  details;
  issues;
  constructor(e, n, i = {}) {
    super(n), this.name = "TimelineOperationError", this.code = e, i.details !== void 0 && (this.details = i.details), i.issues !== void 0 && (this.issues = i.issues);
  }
}
const Ci = 4;
function zo(t, e) {
  const n = xe(t), i = xe(e);
  return n.num === i.num && n.den === i.den;
}
function Yt(t, e) {
  return zo(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function Ri(t, e = {}) {
  const n = t.settings.fps, i = [];
  for (const a of t.tracks)
    if (a.kind === "audio") {
      for (const r of a.markers)
        if (r.kind === "beat" && r.beat) {
          const o = Yt(r.time, n);
          o.value >= 0 && i.push({
            marker: W(r.beat),
            timelineTime: o,
            trackId: a.id,
            clipId: null
          });
        }
      for (const r of a.clips) {
        if (!r.enabled || r.id === e.excludeClipId) continue;
        const o = Yt(r.sourceRange.duration, n);
        for (const s of r.beatMarkers) {
          if (s.time.value < 0 || q(s.time, o) > 0) continue;
          const c = _e(r.timelineStart, s.time, n);
          c.value >= 0 && i.push({
            marker: W(s),
            timelineTime: c,
            trackId: a.id,
            clipId: r.id
          });
        }
      }
    }
  return i.sort((a, r) => a.timelineTime.value !== r.timelineTime.value ? a.timelineTime.value - r.timelineTime.value : a.marker.isDownbeat !== r.marker.isDownbeat ? a.marker.isDownbeat ? -1 : 1 : a.marker.strength !== r.marker.strength ? r.marker.strength - a.marker.strength : a.marker.id.localeCompare(r.marker.id)), i;
}
function jo(t, e, n = Ci, i = {}) {
  const a = wt.safeParse(e);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid RationalTime passed to snapTimeToBeatMarkers: ${a.error.message}`
    );
  if (!Number.isFinite(n) || n < 0)
    throw new V(
      "INVALID_ARGUMENT",
      `snapTimeToBeatMarkers thresholdFrames must be a finite number >= 0 (received ${String(n)})`
    );
  const r = t.settings.fps, o = Yt(a.data, r), s = Ri(t, i);
  let c = null;
  for (const d of s) {
    const m = Math.abs(d.timelineTime.value - o.value);
    if (m > n) continue;
    if (!c) {
      c = { point: d, distance: m };
      continue;
    }
    (m < c.distance || m === c.distance && (d.marker.isDownbeat && !c.point.marker.isDownbeat || d.marker.isDownbeat === c.point.marker.isDownbeat && (d.marker.strength > c.point.marker.strength || d.marker.strength === c.point.marker.strength && (d.timelineTime.value < c.point.timelineTime.value || d.timelineTime.value === c.point.timelineTime.value && d.marker.id.localeCompare(c.point.marker.id) < 0)))) && (c = { point: d, distance: m });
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
    time: o,
    marker: null,
    trackId: null,
    clipId: null,
    distanceFrames: null
  };
}
const Ho = 1024, Go = 512, qo = 250, Ko = 1.5, Wo = 4, Zt = 32768, zn = Zt * Zt, ot = 1e-4;
function tt() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Xo(t, e, n, i) {
  let a = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, m = d < 0 ? -d : d;
    m > a && (a = m);
  }
  const r = a * 0.25, o = i ? ot * Zt : ot, s = r > o ? r : o;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function Yo(t, e) {
  if (t.length < 2)
    return 0;
  const n = [];
  for (let m = 1; m < t.length; m += 1) {
    const u = t[m - 1], p = (t[m].sampleIndex - u.sampleIndex) / e;
    p >= 0.25 && p <= 2 && n.push(p);
  }
  if (n.length === 0)
    return 0;
  n.sort((m, u) => m - u);
  const i = Math.floor(n.length / 2), a = n.length % 2 === 1 ? n[i] : (n[i - 1] + n[i]) / 2, r = a * 0.85, o = a * 1.15;
  let s = 0, c = 0;
  for (let m = 0; m < n.length; m += 1) {
    const u = n[m];
    u >= r && u <= o && (s += u, c += 1);
  }
  const d = c > 0 ? s / c : a;
  return !Number.isFinite(d) || d <= 0 ? 0 : Math.round(60 / d * 100) / 100;
}
function Zo(t, e) {
  if (e <= 1 || t.length < e)
    return 0;
  const n = new Float64Array(e), i = new Uint32Array(e);
  for (let s = 0; s < t.length; s += 1) {
    const c = s % e;
    n[c] = (n[c] ?? 0) + t[s].flux, i[c] = (i[c] ?? 0) + 1;
  }
  let a = 0, r = -1, o = -1;
  for (let s = 0; s < e; s += 1) {
    const c = i[s] ?? 0, d = c > 0 ? (n[s] ?? 0) / c : 0;
    d > r ? (o = r, r = d, a = s) : d > o && (o = d);
  }
  return o > 0 && r > o * 1.08 ? a : 0;
}
function Jo(t) {
  const e = tt();
  if (!(t.samples instanceof Float32Array) && !(t.samples instanceof Int16Array))
    throw new V(
      "INVALID_ARGUMENT",
      "detectBeatsFromPcm requires samples to be a Float32Array or Int16Array"
    );
  if (!Number.isFinite(t.sampleRateHz) || t.sampleRateHz <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm sampleRateHz must be a positive finite number (received ${String(t.sampleRateHz)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm fps must be a positive finite number (received ${String(t.fps)})`
    );
  const n = t.frameSize ?? Ho, i = t.hopSize ?? Go, a = t.minBeatIntervalMs ?? qo, r = t.thresholdMultiplier ?? Ko, o = t.beatsPerBar ?? Wo, s = t.idPrefix?.trim() || "beat";
  if (!Number.isInteger(n) || n < 64)
    throw new V(
      "INVALID_ARGUMENT",
      `frameSize must be an integer >= 64 (received ${String(n)})`
    );
  if (!Number.isInteger(i) || i < 32 || i > n)
    throw new V(
      "INVALID_ARGUMENT",
      `hopSize must be an integer in [32, frameSize] (received ${String(i)})`
    );
  if (!Number.isFinite(a) || a <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `minBeatIntervalMs must be a positive finite number (received ${String(a)})`
    );
  if (!Number.isFinite(r) || r <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `thresholdMultiplier must be a positive finite number (received ${String(r)})`
    );
  if (!Number.isInteger(o) || o < 1)
    throw new V(
      "INVALID_ARGUMENT",
      `beatsPerBar must be an integer >= 1 (received ${String(o)})`
    );
  const c = t.samples, d = c.length, m = d / t.sampleRateHz;
  if (d < n)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: m
    });
  const u = c instanceof Int16Array, l = Math.floor((d - n) / i) + 1, p = new Float64Array(l);
  let f = 0;
  if (n % i === 0) {
    const A = n / i, $ = l + A - 1, v = new Float64Array($);
    for (let U = 0; U < $; U += 1) {
      const z = U * i, H = z + i;
      let K = 0;
      for (let Y = z; Y < H; Y += 1) {
        const ee = c[Y];
        K += ee * ee;
      }
      v[U] = u ? K / zn : K;
    }
    let T = 0;
    for (let U = 0; U < A; U += 1)
      T += v[U];
    const D = 1 / n;
    for (let U = 0; U < l; U += 1) {
      U > 0 && (T += v[U + A - 1] - v[U - 1]);
      const z = Math.sqrt(T > 0 ? T * D : 0);
      p[U] = z, z > f && (f = z);
    }
  } else {
    const A = u ? 1 / (n * zn) : 1 / n;
    for (let $ = 0; $ < l; $ += 1) {
      const v = $ * i, T = v + n;
      let D = 0;
      for (let z = v; z < T; z += 1) {
        const H = c[z];
        D += H * H;
      }
      const U = Math.sqrt(D * A);
      p[$] = U, U > f && (f = U);
    }
  }
  if (f < ot)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: m
    });
  const g = new Float64Array(l), b = new Float64Array(l + 1), w = new Float64Array(l + 1);
  let y = 0;
  for (let A = 0; A < l; A += 1) {
    const $ = A === 0 ? p[0] : p[A] - p[A - 1], v = $ > 0 ? $ : 0;
    g[A] = v, v > y && (y = v), b[A + 1] = b[A] + v, w[A + 1] = w[A] + v * v;
  }
  if (y < ot)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: m
    });
  const h = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / i)
  ), I = Math.max(ot, y * 0.12), x = [];
  for (let A = 0; A < l; A += 1) {
    const $ = g[A];
    if ($ <= I || A > 0 && $ < g[A - 1] || A + 1 < l && $ < g[A + 1])
      continue;
    const v = A > h ? A - h : 0, T = A + h < l ? A + h : l - 1, D = T - v + 1, U = b[T + 1] - b[v], z = w[T + 1] - w[v], H = U / D, K = Math.max(0, z / D - H * H), Y = Math.sqrt(K), ee = Math.max(
      I,
      H * r + Y * 0.35
    );
    if ($ > ee) {
      const de = A * i, pe = Math.min(d, de + n), ft = Xo(
        c,
        de,
        pe,
        u
      );
      x.push({
        frameIndex: A,
        sampleIndex: ft,
        flux: $
      });
    }
  }
  const C = Math.max(
    1,
    Math.round(a / 1e3 * t.sampleRateHz)
  ), M = [];
  for (let A = 0; A < x.length; A += 1) {
    const $ = x[A], v = M[M.length - 1];
    if (!v) {
      M.push($);
      continue;
    }
    $.sampleIndex - v.sampleIndex < C ? $.flux > v.flux && (M[M.length - 1] = $) : M.push($);
  }
  const _ = [];
  for (const A of M) {
    const $ = A.sampleIndex / t.sampleRateHz, v = nt($, t.fps), T = _[_.length - 1];
    T && T.frameValue === v.value ? A.flux > T.peak.flux && (_[_.length - 1] = {
      peak: A,
      frameValue: v.value
    }) : _.push({ peak: A, frameValue: v.value });
  }
  const S = _.map((A) => A.peak), R = Yo(S, t.sampleRateHz), N = Zo(S, o);
  let E = 0;
  for (const A of S)
    A.flux > E && (E = A.flux);
  const k = E > 0 ? E : 1, F = _.map((A, $) => {
    const v = N === 0 ? $ : $ + (o - N), T = Math.floor(v / o), D = v % o, U = D === 0, z = Math.min(
      1,
      Math.max(0.05, Math.round(A.peak.flux / k * 1e4) / 1e4)
    );
    return Ki.parse({
      id: `${s}_${String($).padStart(4, "0")}`,
      time: { value: A.frameValue, rate: t.fps },
      strength: z,
      barIndex: T,
      beatIndex: D,
      isDownbeat: U,
      ...R > 0 ? { bpmEstimate: R } : {}
    });
  }), L = Math.max(0, tt() - e);
  return Object.freeze({
    markers: Object.freeze(F),
    estimatedBpm: R,
    elapsedMs: L,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: m
  });
}
const hn = "ovs.builtin.av-sync";
function st(t, e) {
  const n = xe(t), i = xe(e);
  return n.num === i.num && n.den === i.den;
}
function Jt(t, e) {
  return st(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function Oi(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new V(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Qt(t) {
  const e = on(t);
  if (!e.valid) {
    const n = e.issues.map((i) => `[${i.code}] ${i.path}: ${i.message}`).join("; ");
    throw new V(
      "INVALID_PROJECT_STATE",
      `AV sync edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function gn(t, e) {
  const n = t.tracks.findIndex((a) => a.id === e), i = n >= 0 ? t.tracks[n] : void 0;
  if (!i)
    throw new V(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: i, trackIndex: n };
}
function Ni(t, e) {
  if (t.locked)
    throw new V(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function en(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const i = q(e.clip.timelineStart, n.clip.timelineStart);
    return i !== 0 ? i : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function $i(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const i = `${t}_${n}`;
  return e.add(i), i;
}
function Qo(t, e) {
  const n = t.settings.fps;
  let i;
  if (e.beatMarkers !== void 0) {
    const a = e.audioTrackId ?? t.tracks.find((o) => o.kind === "audio")?.id ?? "trk_audio_external", r = e.audioClipId ?? t.tracks.find((o) => o.id === a)?.clips[0]?.id ?? "clip_audio_beats";
    i = e.beatMarkers.map((o) => ({
      marker: W(o),
      timelineTime: Jt(o.time, n),
      trackId: a,
      clipId: r
    })).filter((o) => o.timelineTime.value >= 0);
  } else
    i = Ri(t), e.audioTrackId !== void 0 && (i = i.filter((a) => a.trackId === e.audioTrackId));
  return e.downbeatsOnly && (i = i.filter((a) => a.marker.isDownbeat)), i.sort((a, r) => a.timelineTime.value !== r.timelineTime.value ? a.timelineTime.value - r.timelineTime.value : a.marker.isDownbeat !== r.marker.isDownbeat ? a.marker.isDownbeat ? -1 : 1 : a.marker.strength !== r.marker.strength ? r.marker.strength - a.marker.strength : a.marker.id.localeCompare(r.marker.id)), i;
}
function jn(t, e, n, i, a) {
  if (n > i)
    return null;
  let r = null;
  for (const o of t) {
    const s = o.timelineTime.value;
    if (s < n || s > i)
      continue;
    const c = Math.abs(s - e);
    if (c > a)
      continue;
    if (!r) {
      r = { point: o, distance: c };
      continue;
    }
    (c < r.distance || c === r.distance && (o.marker.isDownbeat && !r.point.marker.isDownbeat || o.marker.isDownbeat === r.point.marker.isDownbeat && (o.marker.strength > r.point.marker.strength || o.marker.strength === r.point.marker.strength && (s < r.point.timelineTime.value || s === r.point.timelineTime.value && o.marker.id.localeCompare(r.point.marker.id) < 0)))) && (r = { point: o, distance: c });
  }
  return r ? r.point : null;
}
function Dt(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const i = t.mediaRef.availableRange.startTime, a = se(t.mediaRef.availableRange), r = se(
    Q(e, n)
  );
  return q(e, i) >= 0 && q(r, a) <= 0;
}
function Pt(t, e) {
  const n = t.timelineStart, i = Jt(t.sourceRange.duration, e), a = _e(n, i, e);
  if (t.subtitleCues.length > 0) {
    const r = [];
    for (const o of t.subtitleCues) {
      const s = o.range.startTime, c = se(o.range), d = q(s, n) < 0 ? n : s, m = q(c, a) > 0 ? a : c, u = oe(m, d, e);
      u.value > 0 && r.push({
        ...o,
        range: Q(Jt(d, e), u)
      });
    }
    t.subtitleCues = r;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (r) => r.time.value >= 0 && q(r.time, i) <= 0
  ));
}
function ct(t, e) {
  return st(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, be(t.sourceRange.duration, e, "floor").value);
}
function tn(t, e, n, i, a) {
  const r = e.timelineStart.value, o = ct(e, i), s = r + o, c = n - r;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, m = G(c, i);
  let u = e.sourceRange.startTime, l = e.sourceRange.duration;
  const p = G(n, i);
  if (t !== null) {
    const g = t.timelineStart.value, b = ct(t, i), w = g + b;
    if (w === r) {
      const h = n - g, I = s - n;
      if (h < a || I < a)
        return !1;
      const x = t.sourceRange.startTime.rate, C = st(x, i) ? G(h, x) : be(
        G(h, i),
        x,
        "floor"
      );
      if (!Dt(
        t,
        t.sourceRange.startTime,
        C
      ))
        return !1;
      const M = st(d, i) ? G(c, d) : be(m, d, "nearest");
      if (c > 0)
        u = _e(
          e.sourceRange.startTime,
          M,
          d
        ), l = oe(
          e.sourceRange.duration,
          M,
          d
        );
      else {
        const _ = -M.value;
        e.sourceRange.startTime.value >= _ ? u = G(
          e.sourceRange.startTime.value - _,
          d
        ) : u = G(0, d), l = G(
          e.sourceRange.duration.value + _,
          d
        );
      }
      return Dt(
        e,
        u,
        l
      ) ? (t.sourceRange = Q(
        t.sourceRange.startTime,
        C
      ), e.timelineStart = p, e.sourceRange = Q(
        u,
        l
      ), Pt(t, i), Pt(e, i), !0) : !1;
    }
    if (n < w || n > s - a)
      return !1;
  } else if (n < 0 || n > s - a)
    return !1;
  const f = st(d, i) ? G(c, d) : be(m, d, "nearest");
  if (c > 0)
    u = _e(
      e.sourceRange.startTime,
      f,
      d
    ), l = oe(
      e.sourceRange.duration,
      f,
      d
    );
  else {
    const g = -f.value;
    e.sourceRange.startTime.value >= g ? u = G(
      e.sourceRange.startTime.value - g,
      d
    ) : u = G(0, d), l = G(
      e.sourceRange.duration.value + g,
      d
    );
  }
  return Dt(
    e,
    u,
    l
  ) ? (e.timelineStart = p, e.sourceRange = Q(
    u,
    l
  ), Pt(e, i), !0) : !1;
}
function es(t, e) {
  const n = t.settings.fps, { track: i } = gn(t, e.trackId), a = e.minClipDurationFrames ?? 1, r = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
  if (!Number.isInteger(a) || a < 1)
    throw new V(
      "INVALID_ARGUMENT",
      `minClipDurationFrames must be an integer >= 1 (received ${String(a)})`
    );
  if (!Number.isFinite(r) && r !== Number.POSITIVE_INFINITY)
    throw new V(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 or Infinity (received ${String(r)})`
    );
  if (r < 0)
    throw new V(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 (received ${String(r)})`
    );
  const o = Qo(t, e), s = en(W(i.clips)), c = [];
  let d = 0;
  if (s.length === 0 || o.length === 0)
    return Object.freeze({
      trackId: i.id,
      fps: n,
      cuts: Object.freeze(c),
      skippedCuts: Math.max(0, s.length - 1)
    });
  const m = s[0];
  if (m.timelineStart.value > 0) {
    const u = m.timelineStart.value + ct(m, n), l = jn(
      o,
      m.timelineStart.value,
      0,
      u - a,
      r
    );
    if (l) {
      const p = m.timelineStart.value, f = l.timelineTime.value;
      tn(null, m, f, n, a) ? c.push({
        leftClipId: null,
        rightClipId: m.id,
        originalCutFrame: p,
        snappedCutFrame: f,
        deltaFrames: f - p,
        errorFrames: 0,
        beatMarkerId: l.marker.id,
        audioTrackId: l.trackId,
        audioClipId: l.clipId ?? e.audioClipId ?? "clip_audio_beats"
      }) : d += 1;
    } else
      d += 1;
  }
  for (let u = 1; u < s.length; u += 1) {
    const l = s[u - 1], p = s[u], f = l.timelineStart.value, g = ct(l, n), b = f + g, w = p.timelineStart.value, y = ct(p, n), h = w + y, x = b === w ? f + a : b, C = h - a, M = jn(
      o,
      w,
      x,
      C,
      r
    );
    if (!M) {
      d += 1;
      continue;
    }
    const _ = M.timelineTime.value;
    if (!tn(
      l,
      p,
      _,
      n,
      a
    )) {
      d += 1;
      continue;
    }
    c.push({
      leftClipId: l.id,
      rightClipId: p.id,
      originalCutFrame: w,
      snappedCutFrame: _,
      deltaFrames: _ - w,
      errorFrames: 0,
      beatMarkerId: M.marker.id,
      audioTrackId: M.trackId,
      audioClipId: M.clipId ?? e.audioClipId ?? "clip_audio_beats"
    });
  }
  return Object.freeze({
    trackId: i.id,
    fps: n,
    cuts: Object.freeze(c),
    skippedCuts: d
  });
}
function ec(t, e) {
  const n = W(t), i = n.settings.fps, { track: a } = gn(n, e.trackId);
  Ni(a, "snap track cuts to beats");
  const r = e.minClipDurationFrames ?? 1, o = es(n, e);
  if (o.cuts.length === 0)
    return Qt(n);
  a.clips = en(a.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of a.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? hn, m = Math.max(1, Math.ceil(1e3 / i)), u = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === a.id)
  ), l = new Set(u.map((f) => f.id)), p = [];
  for (const f of o.cuts) {
    const g = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, b = s.get(f.rightClipId);
    if (!b || !tn(
      g,
      b,
      f.snappedCutFrame,
      i,
      r
    ))
      continue;
    const y = $i(
      `anchor_beat_cut_${a.id}_${b.id}_${f.snappedCutFrame}`,
      l
    ), h = G(f.snappedCutFrame, i);
    p.push(
      vt.parse({
        id: y,
        kind: "beat_cut",
        videoTrackId: a.id,
        videoClipId: b.id,
        audioTrackId: f.audioTrackId,
        audioClipId: f.audioClipId,
        videoTime: h,
        audioTime: h,
        toleranceMs: m,
        provenance: {
          tier: c,
          connectorId: d,
          measuredDriftMs: 0
        }
      })
    );
  }
  return a.clips = en(a.clips), n.avSyncAnchors = [...u, ...p], n.revision = Oi(n.revision), Qt(n);
}
function ts(t) {
  return "startTime" in t && "endTime" in t;
}
function ns(t, e, n = 1) {
  const i = t.length;
  if (i === 0) return [];
  if (e <= i * n)
    return new Array(i).fill(n);
  const a = e - i * n, r = t.reduce((m, u) => m + Math.max(1, u), 0), o = t.map((m) => Math.max(1, m) / r * a), s = o.map((m) => Math.floor(m));
  let c = a - s.reduce((m, u) => m + u, 0);
  const d = o.map((m, u) => ({ idx: u, frac: m - s[u] })).sort((m, u) => u.frac !== m.frac ? u.frac - m.frac : m.idx - u.idx);
  for (let m = 0; m < c; m += 1) {
    const u = d[m % d.length];
    s[u.idx] = s[u.idx] + 1;
  }
  return s.map((m) => n + m);
}
function is(t) {
  if (!Number.isFinite(t.audioDurationSec) || t.audioDurationSec <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration audioDurationSec must be > 0 (received ${String(t.audioDurationSec)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new V(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration fps must be > 0 (received ${String(t.fps)})`
    );
  const e = t.timelineOffsetSec ?? 0;
  if (!Number.isFinite(e) || e < 0)
    throw new V(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration timelineOffsetSec must be >= 0 (received ${String(e)})`
    );
  if (t.targetSlotDurationSec !== void 0 && (!Number.isFinite(t.targetSlotDurationSec) || t.targetSlotDurationSec <= 0))
    throw new V(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration targetSlotDurationSec must be > 0 (received ${String(t.targetSlotDurationSec)})`
    );
  const n = t.fps, i = t.toleranceMs ?? 1e3 / n;
  if (!Number.isFinite(i) || i < 0)
    throw new V(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration toleranceMs must be >= 0 (received ${String(i)})`
    );
  const a = t.wordTimings !== void 0 && t.wordTimings.length > 0, r = t.tier ?? (a ? "external_enhanced" : "builtin_baseline"), o = t.connectorId ?? (r === "external_enhanced" ? "ovs.mcp.whisperx" : hn), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", m = t.audioClipId ?? "clip_audio_dialogue", u = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((M) => M.trim()).filter((M) => M.length > 0), p = [], f = [], g = [], b = [], w = [], y = nt(e, n).value;
  let h = 0;
  if (a) {
    const M = [];
    for (const S of t.wordTimings) {
      let R, N, E, k;
      if (ts(S)) {
        const v = Et.parse(S);
        R = v.word.trim(), N = je(v.startTime), E = je(v.endTime), k = v.confidence;
      } else
        R = S.word.trim(), N = S.startSec, E = S.endSec, k = S.confidence ?? 0.96;
      if (R.length === 0)
        throw new V(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(N) || !Number.isFinite(E) || N < 0 || E < N)
        throw new V(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${R}": [${String(N)}, ${String(E)}]`
        );
      E > h && (h = E);
      const F = nt(e + N, n), L = nt(e + E, n), A = L.value < F.value ? G(F.value, n) : L, $ = Et.parse({
        word: R,
        startTime: F,
        endTime: A,
        confidence: Math.min(1, Math.max(0, k))
      });
      M.push({
        timing: $,
        rawStartRelSec: N,
        rawEndRelSec: E
      }), f.push($);
    }
    const _ = [];
    if (l.length > 0) {
      let S = 0;
      for (let R = 0; R < l.length; R += 1) {
        const N = l[R];
        if (S >= M.length) break;
        const E = R === l.length - 1, k = Math.max(
          1,
          N.split(/\s+/).filter(Boolean).length
        ), F = E ? M.length : Math.min(M.length, S + k), L = M.slice(S, F);
        L.length > 0 && _.push({ text: N, entries: L }), S = F;
      }
    } else {
      let R = [];
      for (const N of M) {
        R.push(N);
        const E = /[.!?。！？]$/.test(N.timing.word);
        (R.length >= 8 || E) && (_.push({
          text: R.map((k) => k.timing.word).join(" "),
          entries: R
        }), R = []);
      }
      R.length > 0 && _.push({
        text: R.map((N) => N.timing.word).join(" "),
        entries: R
      });
    }
    _.forEach((S, R) => {
      const N = S.entries[0], E = S.entries[S.entries.length - 1], k = N.timing.startTime.value, L = Math.max(k + 1, E.timing.endTime.value) - k, A = zt.parse({
        id: `${u}_${String(R + 1).padStart(3, "0")}`,
        range: Q(
          G(k, n),
          G(L, n)
        ),
        text: S.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(A);
      const $ = (k - y) / n, v = Math.round(Math.abs($ - N.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      g.push(
        vt.parse({
          id: `anchor_sub_${A.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: m,
          videoTime: A.range.startTime,
          audioTime: A.range.startTime,
          toleranceMs: Math.max(1, Math.ceil(i)),
          provenance: {
            tier: r,
            connectorId: o,
            measuredDriftMs: v
          }
        })
      );
    });
  } else if (l.length > 0) {
    const M = Math.max(1, Math.round(t.audioDurationSec * n)), _ = l.map(
      (N) => Math.max(1, N.replace(/\s+/g, "").length)
    ), S = ns(_, M, 1);
    let R = y;
    for (let N = 0; N < l.length; N += 1) {
      const E = l[N], k = S[N], F = G(R, n), L = zt.parse({
        id: `${u}_${String(N + 1).padStart(3, "0")}`,
        range: Q(F, G(k, n)),
        text: E,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(L);
      const A = E.split(/\s+/).filter(Boolean), $ = A.map((U) => Math.max(1, U.length)), v = $.reduce((U, z) => U + z, 0);
      let T = 0, D = R;
      for (let U = 0; U < A.length; U += 1) {
        const z = A[U], H = $[U], K = D;
        T += H;
        const Y = U === A.length - 1 ? R + k : Math.min(
          R + k,
          Math.max(
            K,
            R + Math.round(T / v * k)
          )
        );
        f.push(
          Et.parse({
            word: z,
            startTime: G(K, n),
            endTime: G(Y, n),
            confidence: 0.75
          })
        ), D = Y;
      }
      g.push(
        vt.parse({
          id: `anchor_sub_${L.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: m,
          videoTime: F,
          audioTime: F,
          toleranceMs: Math.max(1, Math.ceil(i)),
          provenance: {
            tier: r,
            connectorId: o,
            measuredDriftMs: 0
          }
        })
      ), R += k;
    }
  }
  const I = p.length > 0 ? Math.max(
    ...p.map(
      (M) => (M.range.startTime.value + M.range.duration.value - y) / n
    )
  ) : 0, x = Math.max(
    t.audioDurationSec,
    h,
    I
  );
  if (t.targetSlotDurationSec !== void 0) {
    const M = (x - t.targetSlotDurationSec) * 1e3;
    M > i && b.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(x * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${M.toFixed(1)}ms (tolerance ${i.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(x * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(M * 1e3) / 1e3,
      toleranceMs: Math.round(i * 1e3) / 1e3
    });
  } else if (a) {
    const M = (h - t.audioDurationSec) * 1e3;
    M > i && b.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(h * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${M.toFixed(1)}ms (tolerance ${i.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(h * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(M * 1e3) / 1e3,
      toleranceMs: Math.round(i * 1e3) / 1e3
    });
  }
  const C = b.length === 0;
  return Object.freeze({
    ok: C,
    ...C ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: r,
    connectorId: o,
    cues: Object.freeze(p),
    wordTimings: Object.freeze(f),
    anchors: Object.freeze(g),
    totalAlignedDurationSec: x,
    warnings: Object.freeze(w),
    errors: Object.freeze(b)
  });
}
function tc(t, e) {
  if (!e.alignment.ok) {
    const m = e.alignment.errors[0];
    throw new V(
      "DURATION_MISMATCH",
      m?.message ?? "Cannot apply aligned subtitles: alignment reported DURATION_MISMATCH",
      {
        details: {
          errorCode: e.alignment.errorCode ?? "DURATION_MISMATCH",
          errors: e.alignment.errors
        }
      }
    );
  }
  const n = W(t), { track: i } = gn(n, e.trackId);
  Ni(i, "apply aligned subtitles");
  const a = i.clips.find((m) => m.id === e.clipId);
  if (!a)
    throw new V(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const r = e.replaceExistingCues ?? !0, o = e.alignment.cues.map((m) => W(m));
  a.subtitleCues = r ? o : [...a.subtitleCues, ...o], a.subtitleCues.sort((m, u) => {
    const l = q(m.range.startTime, u.range.startTime);
    return l !== 0 ? l : m.id.localeCompare(u.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((m) => m.id)), d = e.alignment.anchors.map(
    (m) => vt.parse({
      ...W(m),
      id: $i(m.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = Oi(n.revision), Qt(n);
}
const as = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), rs = Object.freeze({
  id: hn,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: as,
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
class os {
  manifest = rs;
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
      throw new V(
        "INVALID_ARGUMENT",
        "BuiltinAvSyncConnector invocation aborted"
      );
    if (e.capability === "audio:beat-detection")
      return Jo(e.payload);
    if (e.capability === "subtitle:alignment")
      return is(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: i, audioDurationMs: a, fps: r, sampleRateHz: o, measuredAt: s } = e.payload;
      if (!Number.isFinite(r) || r <= 0)
        throw new V(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(r)}`
        );
      const c = Math.abs(i - a), d = 1e3 / r;
      return Wi.parse({
        videoDurationMs: i,
        audioDurationMs: a,
        driftMs: c,
        fps: r,
        sampleRateHz: o,
        maxAllowedDriftMs: d,
        withinOneFrame: c <= d,
        ...s ? { measuredAt: s } : {}
      });
    }
    throw new V(
      "INVALID_ARGUMENT",
      `Unsupported BuiltinAvSyncConnector capability: ${String(e.capability)}`
    );
  }
}
function nc() {
  return new os();
}
function Te(t, e) {
  const n = xe(t), i = xe(e);
  return n.num === i.num && n.den === i.den;
}
function Ne(t, e) {
  return Te(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function ss(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function Re(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new V(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ue(t) {
  const e = on(t);
  if (!e.valid) {
    const n = e.issues.map((i) => `[${i.code}] ${i.path}: ${i.message}`).join("; ");
    throw new V(
      "INVALID_PROJECT_STATE",
      `Timeline edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function Ze(t, e) {
  const n = t.tracks.findIndex((a) => a.id === e), i = n >= 0 ? t.tracks[n] : void 0;
  if (!i)
    throw new V(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: i, trackIndex: n };
}
function mt(t, e) {
  for (let n = 0; n < t.tracks.length; n++) {
    const i = t.tracks[n];
    if (!i) continue;
    const a = i.clips.findIndex((o) => o.id === e), r = a >= 0 ? i.clips[a] : void 0;
    if (r)
      return { track: i, trackIndex: n, clip: r, clipIndex: a };
  }
  throw new V(
    "CLIP_NOT_FOUND",
    `Clip "${e}" not found in project "${t.id}"`,
    { details: { clipId: e } }
  );
}
function Ce(t, e) {
  if (t.locked)
    throw new V(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function Ue(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const i = q(e.clip.timelineStart, n.clip.timelineStart);
    return i !== 0 ? i : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function bn(t, e, n, i) {
  if (ss(t))
    for (const a of t.clips) {
      if (i !== void 0 && a.id === i) continue;
      const r = Q(
        a.timelineStart,
        a.sourceRange.duration
      );
      if (Yi(r, e))
        throw new V(
          "CLIP_OVERLAP",
          `Clip "${n}" overlaps existing clip "${a.id}" on ${t.kind} track "${t.id}"`,
          {
            details: {
              trackId: t.id,
              clipId: n,
              conflictingClipId: a.id
            }
          }
        );
    }
}
function Li(t) {
  const e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  for (const o of t.tracks) {
    for (const s of o.markers) a.add(s.id);
    for (const s of o.clips) {
      e.add(s.id);
      for (const c of s.takes) n.add(c.id);
      for (const c of s.subtitleCues) i.add(c.id);
      for (const c of s.markers) a.add(c.id);
      for (const c of s.beatMarkers) r.add(c.id);
    }
  }
  return { clipIds: e, takeIds: n, cueIds: i, markerIds: a, beatIds: r };
}
function Ft(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let i = n;
  for (; e.has(`${t}_part${i}`); )
    i += 1;
  const a = `${t}_part${i}`;
  return e.add(a), a;
}
function vn(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((i) => {
    const a = Ne(i.time, n);
    return {
      ...i,
      time: G(Math.max(0, a.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((i) => ({
    ...i,
    range: Q(
      G(Math.max(0, i.range.startTime.value + e), n),
      i.range.duration
    )
  })));
}
function ic(t, e, n) {
  const i = Xi.safeParse(n);
  if (!i.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${i.error.message}`
    );
  const a = W(t), r = a.settings.fps, { track: o } = Ze(a, e);
  Ce(o, "add clip");
  const s = W(i.data);
  if (s.timelineStart.value < 0)
    throw new V(
      "NEGATIVE_TIMELINE_START",
      `Clip "${s.id}" timelineStart cannot be negative (${s.timelineStart.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.startTime.value < 0)
    throw new V(
      "SOURCE_RANGE_OUT_OF_BOUNDS",
      `Clip "${s.id}" sourceRange.startTime cannot be negative (${s.sourceRange.startTime.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.duration.value <= 0)
    throw new V(
      "NON_POSITIVE_DURATION",
      `Clip "${s.id}" duration must be positive (${s.sourceRange.duration.value})`,
      { details: { clipId: s.id } }
    );
  if (!Te(s.timelineStart.rate, r))
    throw new V(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${r})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: r } }
    );
  if (!Te(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new V(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (Li(a).clipIds.has(s.id))
    throw new V(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${a.id}"`,
      { details: { clipId: s.id } }
    );
  const d = Q(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const m = s.mediaRef.availableRange.startTime, u = se(s.mediaRef.availableRange), l = se(s.sourceRange);
    if (q(s.sourceRange.startTime, m) < 0 || q(l, u) > 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return bn(o, d, s.id), o.clips = Ue([...o.clips, s]), a.revision = Re(a.revision), ue(a);
}
function ac(t, e, n, i, a = {}) {
  const r = wt.safeParse(i);
  if (!r.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid newTimelineStart for moveClip: ${r.error.message}`
    );
  if (r.data.value < 0)
    throw new V(
      "NEGATIVE_TIMELINE_START",
      `Cannot move clip "${e}" to negative timeline start (${r.data.value})`,
      { details: { clipId: e, startValue: r.data.value } }
    );
  const o = W(t), s = o.settings.fps, { track: c, clip: d, clipIndex: m } = mt(o, e), { track: u } = Ze(o, n);
  Ce(c, "move clip from source track"), u.id !== c.id && Ce(u, "move clip to target track");
  let l = Ne(r.data, s);
  if (a.snapToBeats) {
    const b = a.snapThresholdFrames ?? Ci;
    l = jo(o, l, b, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new V(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const p = Q(l, d.sourceRange.duration);
  bn(
    u,
    p,
    d.id,
    u.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === u.id && f === 0 || (d.timelineStart = l, vn(d, f, s), c.id === u.id ? c.clips = Ue(c.clips) : (c.clips.splice(m, 1), u.clips = Ue([...u.clips, d])), o.revision = Re(o.revision)), ue(o);
}
function rc(t, e, n, i) {
  if (n !== "in" && n !== "out")
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const a = wt.safeParse(i);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${a.error.message}`
    );
  const r = W(t), o = r.settings.fps, { track: s, clip: c } = mt(r, e);
  if (Ce(s, "trim clip"), a.data.value === 0)
    return ue(r);
  const d = c.sourceRange.startTime.rate, m = Ne(a.data, o);
  let u = c.timelineStart, l = c.sourceRange.startTime, p = c.sourceRange.duration;
  if (n === "in") {
    if (u = _e(c.timelineStart, m, o), u.value < 0)
      throw new V(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${u.value})`,
        { details: { clipId: e, nextTimelineStart: u } }
      );
    const y = Te(m.rate, d) ? G(m.value, d) : be(m, d, "ceil");
    if (l = _e(
      c.sourceRange.startTime,
      y,
      d
    ), l.value < 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    p = oe(
      c.sourceRange.duration,
      y,
      d
    );
  } else {
    const y = Te(a.data.rate, d) ? G(a.data.value, d) : be(a.data, d, "floor");
    p = _e(
      c.sourceRange.duration,
      y,
      d
    );
  }
  if (u.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && p.value === c.sourceRange.duration.value)
    return ue(r);
  if (p.value <= 0)
    throw new V(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${p.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: p } }
    );
  const f = Q(l, p);
  if (c.mediaRef.availableRange) {
    const y = c.mediaRef.availableRange.startTime, h = se(c.mediaRef.availableRange), I = se(f);
    if (q(l, y) < 0 || q(I, h) > 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: f, availableRange: c.mediaRef.availableRange } }
      );
  }
  const g = Q(u, p);
  bn(s, g, c.id, c.id);
  const b = Ne(p, o), w = _e(
    u,
    b,
    o
  );
  if (c.beatMarkers.length > 0) {
    const y = [];
    for (const h of c.beatMarkers) {
      const I = n === "in" ? oe(h.time, m, o) : Ne(h.time, o);
      I.value >= 0 && q(I, b) <= 0 && y.push({
        ...h,
        time: I
      });
    }
    c.beatMarkers = y;
  }
  if (c.subtitleCues.length > 0) {
    const y = [];
    for (const h of c.subtitleCues) {
      const I = h.range.startTime, x = se(h.range), C = q(I, u) < 0 ? u : I, M = q(x, w) > 0 ? w : x, _ = oe(M, C, o);
      _.value > 0 && y.push({
        ...h,
        range: Q(Ne(C, o), _)
      });
    }
    c.subtitleCues = y;
  }
  return c.timelineStart = u, c.sourceRange = f, s.clips = Ue(s.clips), r.revision = Re(r.revision), ue(r);
}
function oc(t, e, n, i = {}) {
  const a = wt.safeParse(n);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${a.error.message}`
    );
  const r = W(t), o = r.settings.fps, { track: s, clip: c, clipIndex: d } = mt(r, e);
  Ce(s, "split clip");
  const m = c.timelineStart, u = se(
    Q(m, c.sourceRange.duration)
  );
  if (q(a.data, m) <= 0 || q(a.data, u) >= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `splitTime (${a.data.value}/${a.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: a.data, clipStart: m, origEnd: u } }
    );
  const l = Ne(a.data, o);
  if (q(l, m) <= 0 || q(l, u) >= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${o}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: m, origEnd: u } }
    );
  const p = oe(l, m, o), f = c.sourceRange.startTime.rate, g = Te(p.rate, f) ? G(p.value, f) : be(p, f, "floor"), b = Te(p.rate, f) ? G(p.value, f) : be(p, f, "ceil"), w = oe(
    c.sourceRange.duration,
    b,
    f
  );
  if (g.value <= 0 || w.value <= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${o} would produce a zero-duration segment at source rate ${f}`,
      { details: { clipId: e, leftSourceDuration: g, rightSourceDuration: w } }
    );
  const y = _e(
    c.sourceRange.startTime,
    b,
    f
  ), h = Li(r);
  let I;
  if (i.rightClipId !== void 0) {
    if (i.rightClipId.trim().length === 0)
      throw new V(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (h.clipIds.has(i.rightClipId))
      throw new V(
        "DUPLICATE_ID",
        `Requested rightClipId "${i.rightClipId}" already exists`,
        { details: { rightClipId: i.rightClipId } }
      );
    I = i.rightClipId, h.clipIds.add(I);
  } else
    I = Ft(`${c.id}_part2`, h.clipIds, 3);
  let x = null;
  const C = c.takes.map((L) => {
    const A = Ft(`${L.id}_${I}`, h.takeIds);
    return c.activeTakeId === L.id && (x = A), {
      ...W(L),
      id: A,
      clipId: I
    };
  }), M = [], _ = [];
  for (const L of c.markers)
    q(L.time, l) < 0 ? M.push(W(L)) : _.push(W(L));
  const S = [], R = [];
  for (const L of c.beatMarkers)
    q(L.time, p) < 0 ? S.push(W(L)) : R.push({
      ...W(L),
      time: oe(L.time, p, o)
    });
  const N = [], E = [];
  for (const L of c.subtitleCues) {
    const A = L.range.startTime, $ = se(L.range);
    if (q($, l) <= 0)
      N.push(W(L));
    else if (q(A, l) >= 0)
      E.push(W(L));
    else {
      const v = oe(l, A, o), T = oe($, l, o);
      if (v.value > 0 && N.push({
        ...W(L),
        range: Q(Ne(A, o), v)
      }), T.value > 0) {
        const D = Ft(`${L.id}_split`, h.cueIds);
        E.push({
          ...W(L),
          id: D,
          range: Q(l, T)
        });
      }
    }
  }
  const k = {
    ...W(c),
    sourceRange: Q(c.sourceRange.startTime, g),
    timelineStart: m,
    markers: M,
    beatMarkers: S,
    subtitleCues: N
  }, F = {
    ...W(c),
    id: I,
    name: `${c.name} (Part 2)`,
    sourceRange: Q(y, w),
    timelineStart: l,
    activeTakeId: x,
    takes: C,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: _,
    beatMarkers: R,
    subtitleCues: E
  };
  return s.clips.splice(d, 1, k, F), s.clips = Ue(s.clips), r.revision = Re(r.revision), ue(r);
}
function sc(t, e) {
  const n = W(t), i = n.settings.fps, { track: a, clip: r, clipIndex: o } = mt(n, e);
  Ce(a, "ripple-delete clip");
  const s = Ne(r.sourceRange.duration, i), c = _e(r.timelineStart, s, i);
  a.clips.splice(o, 1);
  for (const d of a.clips)
    if (q(d.timelineStart, c) >= 0) {
      const m = Math.max(
        0,
        d.timelineStart.value - s.value
      ), u = m - d.timelineStart.value;
      d.timelineStart = G(m, i), vn(d, u, i);
    }
  return a.clips = Ue(a.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = Re(n.revision), ue(n);
}
function cc(t, e) {
  const n = W(t), i = n.settings.fps, { track: a } = Ze(n, e);
  if (Ce(a, "close track gaps"), a.clips.length === 0)
    return ue(n);
  const r = Ue(a.clips);
  let o = 0, s = 0, c = 0, d = !1;
  for (const m of r) {
    const u = m.timelineStart.value, l = Te(m.sourceRange.duration.rate, i) ? m.sourceRange.duration.value : Math.max(1, be(m.sourceRange.duration, i, "ceil").value), p = u + l;
    let f;
    u >= o ? (f = s, c = u - f) : f = Math.max(0, u - c);
    const g = f - u;
    g !== 0 && (m.timelineStart = G(f, i), vn(m, g, i), d = !0), o = Math.max(o, p), s = Math.max(s, f + l);
  }
  return a.clips = Ue(r), d && (n.revision = Re(n.revision)), ue(n);
}
function dc(t, e, n) {
  const i = W(t), { track: a, clip: r } = mt(i, e);
  Ce(a, "promote take candidate");
  const o = r.takes.find((c) => c.id === n);
  if (!o)
    throw new V(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return r.activeTakeId === n && o.status === "active" && r.takes.filter((c) => c.status === "active").length === 1 && r.mediaRef.uri === o.mediaRef.uri || (r.activeTakeId = n, r.mediaRef = W(o.mediaRef), r.takes = r.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), i.revision = Re(i.revision)), ue(i);
}
function lc(t, e, n, i) {
  const a = zt.safeParse(i);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${a.error.message}`
    );
  const r = W(t), o = r.settings.fps, { track: s } = Ze(r, e);
  Ce(s, "upsert subtitle cue");
  const c = s.clips.find((u) => u.id === n);
  if (!c)
    throw new V(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const d = W(a.data);
  if (d.text.trim().length === 0)
    throw new V(
      "INVALID_ARGUMENT",
      `SubtitleCue "${d.id}" text must not be blank`
    );
  if (d.range.startTime.value < 0)
    throw new V(
      "NEGATIVE_TIMELINE_START",
      `SubtitleCue "${d.id}" startTime cannot be negative (${d.range.startTime.value})`
    );
  if (d.range.duration.value <= 0)
    throw new V(
      "NON_POSITIVE_DURATION",
      `SubtitleCue "${d.id}" duration must be positive (${d.range.duration.value})`
    );
  if (!Te(d.range.startTime.rate, o) || !Te(d.range.duration.rate, o))
    throw new V(
      "RATE_MISMATCH",
      `SubtitleCue "${d.id}" range rates must match project fps (${o})`
    );
  for (const u of r.tracks)
    for (const l of u.clips)
      if (!(l.id === c.id && u.id === s.id) && l.subtitleCues.some((p) => p.id === d.id))
        throw new V(
          "DUPLICATE_ID",
          `SubtitleCue id "${d.id}" already exists on clip "${l.id}"`,
          { details: { cueId: d.id, conflictingClipId: l.id } }
        );
  const m = c.subtitleCues.findIndex((u) => u.id === d.id);
  return m >= 0 ? c.subtitleCues.splice(m, 1, d) : c.subtitleCues.push(d), c.subtitleCues.sort((u, l) => {
    const p = q(u.range.startTime, l.range.startTime);
    return p !== 0 ? p : u.id.localeCompare(l.id);
  }), r.revision = Re(r.revision), ue(r);
}
function uc(t, e, n, i) {
  const a = W(t), { track: r } = Ze(a, e);
  Ce(r, "delete subtitle cue");
  const o = r.clips.find((c) => c.id === n);
  if (!o)
    throw new V(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const s = o.subtitleCues.findIndex((c) => c.id === i);
  if (s < 0)
    throw new V(
      "SUBTITLE_CUE_NOT_FOUND",
      `SubtitleCue "${i}" not found on clip "${n}"`,
      { details: { trackId: e, clipId: n, cueId: i } }
    );
  return o.subtitleCues.splice(s, 1), a.revision = Re(a.revision), ue(a);
}
function mc(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const i = W(t), { track: a } = Ze(i, e);
  return a[n] = !a[n], i.revision = Re(i.revision), ue(i);
}
const qe = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, Hn = {
  COPY_DST: 8,
  UNIFORM: 64
};
function Ee(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Le(t, e, n, i) {
  const a = ((i * t.size + n) * t.size + e) * 3;
  return [t.data[a] ?? 0, t.data[a + 1] ?? 0, t.data[a + 2] ?? 0];
}
function Ut(t, e, n) {
  return t + (e - t) * n;
}
function Ve(t, e, n) {
  return [Ut(t[0], e[0], n), Ut(t[1], e[1], n), Ut(t[2], e[2], n)];
}
function cs(t, e, n, i) {
  const a = t.domainMax[0] - t.domainMin[0], r = t.domainMax[1] - t.domainMin[1], o = t.domainMax[2] - t.domainMin[2], s = Ee(a > 0 ? (e - t.domainMin[0]) / a : 0), c = Ee(r > 0 ? (n - t.domainMin[1]) / r : 0), d = Ee(o > 0 ? (i - t.domainMin[2]) / o : 0), m = t.size - 1, u = s * m, l = c * m, p = d * m, f = Math.floor(u), g = Math.floor(l), b = Math.floor(p), w = Math.min(m, f + 1), y = Math.min(m, g + 1), h = Math.min(m, b + 1), I = u - f, x = l - g, C = p - b, M = Le(t, f, g, b), _ = Le(t, w, g, b), S = Le(t, f, y, b), R = Le(t, w, y, b), N = Le(t, f, g, h), E = Le(t, w, g, h), k = Le(t, f, y, h), F = Le(t, w, y, h), L = Ve(M, _, I), A = Ve(S, R, I), $ = Ve(N, E, I), v = Ve(k, F, I), T = Ve(L, A, x), D = Ve($, v, x);
  return Ve(T, D, C);
}
function ds(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let i = 0; i < e; i++) {
    const a = i * 3, r = i * 4;
    n[r] = Math.round(Ee(t.data[a] ?? 0) * 255), n[r + 1] = Math.round(Ee(t.data[a + 1] ?? 0) * 255), n[r + 2] = Math.round(Ee(t.data[a + 2] ?? 0) * 255), n[r + 3] = 255;
  }
  return n;
}
function Bt(t, e, n, i) {
  const a = [], r = Math.max(1, n - 1);
  for (let o = 0; o < n; o++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, m, u] = i(c / r, s / r, o / r);
        a.push(Ee(d), Ee(m), Ee(u));
      }
  return Zi.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: a
  });
}
function fc() {
  const t = Bt(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (i, a, r) => {
      const o = 0.2126 * i + 0.7152 * a + 0.0722 * r, s = Math.pow(1 - o, 1.5), c = Math.pow(o, 1.25), d = i - 0.1 * s + 0.14 * c, m = a + 0.03 * s + 0.03 * c, u = r + 0.14 * s - 0.12 * c;
      return [d, m, u];
    }
  ), e = Bt(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (i, a, r) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(i) * 1.04, s(a) * 1.01, s(r) * 0.93];
    }
  ), n = Bt(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (i, a, r) => {
      const o = 0.2126 * i + 0.7152 * a + 0.0722 * r, s = Ee((o - 0.5) * 1.35 + 0.5);
      return [s, s, s];
    }
  );
  return [t, e, n];
}
class Se extends Error {
  code;
  nodeIds;
  constructor(e, n, i = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = i;
  }
}
function Gn(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function ls(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: i, tint: a } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(i) || i < 0 || i > 128 || !Gn(a))
        throw new Se(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: i, spillSuppression: a } = t.params;
      if (!Gn(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(i) || i < 0 || i > 1 || !Number.isFinite(a) || a < 0 || a > 1)
        throw new Se(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new Se(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
  }
}
function us(t) {
  const e = t.nodes.map((n) => n.kind === "vfx_glow" || n.kind === "vfx_chroma_key" || n.kind === "vfx_gaussian_blur" ? {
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
function ms(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function Di(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new Se(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur") && ls(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new Se(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    a.set(f.id, []);
  for (const f of t.edges) {
    if (i.has(f.id))
      throw new Se(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (i.add(f.id), !e.has(f.fromNodeId))
      throw new Se(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new Se(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new Se(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const g = a.get(f.toNodeId);
    g && g.push(f);
  }
  const r = Ji(us(t));
  if (r.hasCycle)
    throw new Se(
      "CYCLE_DETECTED",
      `NodeGraph "${t.id}" contains a cycle involving nodes: ${r.cycleNodeIds.join(", ")}`,
      r.cycleNodeIds
    );
  const o = [], c = n.find((f) => f.enabled) ?? n[0];
  c.enabled || o.push(
    `Output node "${c.id}" is disabled; output pass will act as passthrough.`
  );
  const d = /* @__PURE__ */ new Set(), m = [c.id];
  for (d.add(c.id); m.length > 0; ) {
    const f = m.shift();
    if (f === void 0) break;
    const g = a.get(f) ?? [];
    for (const b of g)
      d.has(b.fromNodeId) || (d.add(b.fromNodeId), m.push(b.fromNodeId));
  }
  const u = {}, l = [], p = [];
  return r.topologicalOrder.forEach((f, g) => {
    u[f] = g;
    const b = e.get(f);
    if (!b) return;
    const w = a.get(f) ?? [];
    let y = null, h = null;
    const I = [];
    for (const C of w)
      I.push(C.fromNodeId), ms(C.toPort) ? h === null && (h = C.fromNodeId) : y === null ? y = C.fromNodeId : h === null && (h = C.fromNodeId);
    const x = d.has(f);
    x ? p.push(f) : o.push(
      `Node "${b.id}" (${b.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: g,
      node: b,
      shaderKey: b.kind,
      primaryInputNodeId: y,
      secondaryInputNodeId: h,
      inputNodeIds: I,
      reachable: x,
      willExecute: x && b.enabled
    });
  }), {
    graphId: t.id,
    graphName: t.name,
    topologicalOrder: r.topologicalOrder,
    topologicalIndexById: u,
    outputNodeId: c.id,
    reachableNodeIds: p,
    steps: l,
    warnings: o
  };
}
const In = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function Me(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ne(t) {
  const e = Math.round(Me(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function fs(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Pe(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function pc(t, e, n = {}) {
  const i = n.frameIndex ?? 0, r = fs(n.clipSeed ?? "default_clip") % 60 / 360, o = n.includeChromaPatch ?? !1, s = new Uint8ClampedArray(t * e * 4), c = [
    [0.85, 0.85, 0.85],
    // white
    [0.88, 0.82, 0.14],
    // yellow
    [0.16, 0.78, 0.84],
    // cyan
    [0.18, 0.76, 0.24],
    // green
    [0.82, 0.22, 0.78],
    // magenta
    [0.86, 0.2, 0.18],
    // red
    [0.16, 0.28, 0.86]
    // blue
  ], d = c.length, m = i * 7 % Math.max(1, t) / Math.max(1, t);
  for (let u = 0; u < e; u++) {
    const l = e > 1 ? u / (e - 1) : 0;
    for (let p = 0; p < t; p++) {
      const f = t > 1 ? p / (t - 1) : 0;
      let g = 0, b = 0, w = 0;
      if (l < 0.26) {
        const h = Math.min(d - 1, Math.floor(f * d)), I = c[h] ?? [0.5, 0.5, 0.5];
        g = I[0], b = I[1], w = I[2];
      } else if (l < 0.78) {
        const h = 0.5 + Math.sin(i * 0.08 + r * Math.PI * 2) * 0.08, I = 0.52, x = (f - h) * (t / Math.max(1, e)), C = l - I, M = Math.sqrt(x * x + C * C), _ = Me(1 - M * 0.95);
        if (g = 0.09 + 0.16 * _ + 0.05 * f, b = 0.12 + 0.18 * _ + 0.04 * (1 - l), w = 0.2 + 0.25 * _ + 0.08 * (1 - f), M < 0.2) {
          const S = x / 0.2, R = C / 0.2, N = Math.sqrt(Math.max(0, 1 - S * S - R * R)), E = Math.max(0, S * -0.5 + R * -0.55 + N * 0.67), k = Math.pow(1 - N, 2.2), F = Math.pow(Math.max(0, S * -0.35 + R * -0.45 + N * 0.82), 18);
          g = 0.14 + 0.55 * E + 0.22 * k + 0.7 * F, b = 0.16 + 0.46 * E + 0.36 * k + 0.72 * F, w = 0.22 + 0.42 * E + 0.52 * k + 0.78 * F;
        }
        if (f > 0.05 && f < 0.18 && l > 0.36 && l < 0.68) {
          const S = (l - 0.36) / 0.32;
          g = 0.76 - S * 0.24, b = 0.56 - S * 0.21, w = 0.44 - S * 0.18;
        }
        if (f > 0.82 && f < 0.95 && l > 0.36 && l < 0.68)
          if (o)
            g = 0.05, b = 0.78, w = 0.15;
          else {
            const S = (l - 0.36) / 0.32;
            g = 0.12 + S * 0.12, b = 0.62 - S * 0.18, w = 0.78 - S * 0.12;
          }
      } else
        g = f, b = f, w = f, Math.abs(f - m) < 0.015 && (g = 0.22, b = 0.74, w = 0.97);
      const y = (u * t + p) * 4;
      s[y] = ne(g), s[y + 1] = ne(b), s[y + 2] = ne(w), s[y + 3] = 255;
    }
  }
  return { width: t, height: e, data: s };
}
function ps(t, e, n, i) {
  const a = Math.pow(2, i.exposure);
  let r = t * a, o = e * a, s = n * a;
  const c = i.temperature / 100, d = i.tint / 100;
  r *= 1 + c * 0.25 + d * 0.08, o *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, r = Math.max(0, r * i.gain[0] + i.lift[0]), o = Math.max(0, o * i.gain[1] + i.lift[1]), s = Math.max(0, s * i.gain[2] + i.lift[2]);
  const m = 1 / Math.max(0.05, i.gamma[0]), u = 1 / Math.max(0.05, i.gamma[1]), l = 1 / Math.max(0.05, i.gamma[2]);
  if (r = Math.pow(r, m), o = Math.pow(o, u), s = Math.pow(s, l), i.shadows !== 0 || i.highlights !== 0) {
    const f = Me(0.2126 * r + 0.7152 * o + 0.0722 * s), g = (1 - f) * (1 - f), b = f * f, w = i.shadows * 0.35 * g + i.highlights * 0.35 * b;
    r += w, o += w, s += w;
  }
  r = (r - 0.5) * i.contrast + 0.5, o = (o - 0.5) * i.contrast + 0.5, s = (s - 0.5) * i.contrast + 0.5;
  const p = 0.2126 * r + 0.7152 * o + 0.0722 * s;
  return r = p + (r - p) * i.saturation, o = p + (o - p) * i.saturation, s = p + (s - p) * i.saturation, [Me(r), Me(o), Me(s)];
}
function hs(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let i = 0; i < t.data.length; i += 4) {
    const a = (t.data[i] ?? 0) / 255, r = (t.data[i + 1] ?? 0) / 255, o = (t.data[i + 2] ?? 0) / 255, [s, c, d] = ps(a, r, o, e);
    n[i] = ne(s), n[i + 1] = ne(c), n[i + 2] = ne(d), n[i + 3] = t.data[i + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function gs(t, e, n) {
  const i = Me(n);
  if (i <= 0)
    return Pe(t);
  const a = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    const o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255, [d, m, u] = cs(e, o, s, c);
    a[r] = ne(o + (d - o) * i), a[r + 1] = ne(s + (m - s) * i), a[r + 2] = ne(c + (u - c) * i), a[r + 3] = t.data[r + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: a };
}
function bs(t, e) {
  const { width: n, height: i } = t, a = new Uint8ClampedArray(t.data.length), r = n * 0.5, o = i * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), m = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, u = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = Me(e.opacity);
  for (let p = 0; p < i; p++)
    for (let f = 0; f < n; f++) {
      const g = f - r - e.translateX, b = p - o - e.translateY, w = g * c - b * d, y = g * d + b * c, h = w * m + r, I = y * u + o, x = (p * n + f) * 4;
      if (h < 0 || I < 0 || h >= n || I >= i || m === 0 || u === 0) {
        a[x] = 0, a[x + 1] = 0, a[x + 2] = 0, a[x + 3] = 0;
        continue;
      }
      const C = Math.floor(h), M = Math.floor(I), _ = Math.min(n - 1, C + 1), S = Math.min(i - 1, M + 1), R = h - C, N = I - M, E = (M * n + C) * 4, k = (M * n + _) * 4, F = (S * n + C) * 4, L = (S * n + _) * 4;
      for (let A = 0; A < 4; A++) {
        const $ = t.data[E + A] ?? 0, v = t.data[k + A] ?? 0, T = t.data[F + A] ?? 0, D = t.data[L + A] ?? 0, U = $ + (v - $) * R, z = T + (D - T) * R, H = U + (z - U) * N;
        a[x + A] = Math.round(A === 3 ? H * l : H);
      }
    }
  return { width: n, height: i, data: a };
}
function Vt(t, e, n) {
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
function vs(t, e, n, i) {
  const { width: a, height: r } = t, o = new Uint8ClampedArray(t.data.length), s = Me(i);
  for (let c = 0; c < r; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, r) * e.height));
    for (let m = 0; m < a; m++) {
      const u = Math.min(e.width - 1, Math.floor(m / Math.max(1, a) * e.width)), l = (c * a + m) * 4, p = (d * e.width + u) * 4, f = (t.data[l] ?? 0) / 255, g = (t.data[l + 1] ?? 0) / 255, b = (t.data[l + 2] ?? 0) / 255, w = (t.data[l + 3] ?? 255) / 255, y = (e.data[p] ?? 0) / 255, h = (e.data[p + 1] ?? 0) / 255, I = (e.data[p + 2] ?? 0) / 255, x = (e.data[p + 3] ?? 255) / 255 * s, C = Vt(f, y, n), M = Vt(g, h, n), _ = Vt(b, I, n);
      o[l] = ne(f + (C - f) * x), o[l + 1] = ne(g + (M - g) * x), o[l + 2] = ne(b + (_ - b) * x), o[l + 3] = ne(Math.min(1, w + x * (1 - w)));
    }
  }
  return { width: a, height: r, data: o };
}
function Is(t, e) {
  const n = Math.min(32, Math.max(1, Math.round(t))), i = Math.max(0.5, e), a = new Float32Array(n * 2 + 1);
  let r = 0;
  for (let o = -n; o <= n; o++) {
    const s = Math.exp(-(o * o) / (2 * i * i));
    a[o + n] = s, r += s;
  }
  for (let o = 0; o < a.length; o++)
    a[o] = (a[o] ?? 0) / r;
  return a;
}
function gt(t, e, n) {
  const { width: i, height: a } = t, r = new Uint8ClampedArray(t.data.length), o = e.length - 1 >> 1;
  for (let s = 0; s < a; s++)
    for (let c = 0; c < i; c++) {
      let d = 0, m = 0, u = 0, l = 0;
      for (let f = -o; f <= o; f++) {
        const g = e[f + o] ?? 0, b = n ? Math.min(i - 1, Math.max(0, c + f)) : c, y = ((n ? s : Math.min(a - 1, Math.max(0, s + f))) * i + b) * 4;
        d += (t.data[y] ?? 0) * g, m += (t.data[y + 1] ?? 0) * g, u += (t.data[y + 2] ?? 0) * g, l += (t.data[y + 3] ?? 0) * g;
      }
      const p = (s * i + c) * 4;
      r[p] = Math.round(d), r[p + 1] = Math.round(m), r[p + 2] = Math.round(u), r[p + 3] = Math.round(l);
    }
  return { width: i, height: a, data: r };
}
function nn(t, e) {
  if (e.radius <= 0)
    return Pe(t);
  const n = Is(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return gt(t, n, !0);
  if (e.direction === "vertical")
    return gt(t, n, !1);
  const i = gt(t, n, !0);
  return gt(i, n, !1);
}
function ks(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return Pe(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    const o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255, d = 0.2126 * o + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const m = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[r] = ne(o * m * e.tint[0]), n[r + 1] = ne(s * m * e.tint[1]), n[r + 2] = ne(c * m * e.tint[2]), n[r + 3] = 255;
    } else
      n[r] = 0, n[r + 1] = 0, n[r + 2] = 0, n[r + 3] = 255;
  }
  const i = nn(
    { width: t.width, height: t.height, data: n },
    {
      radius: e.radius,
      sigma: Math.max(0.75, e.radius * 0.5),
      direction: "both"
    }
  ), a = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4)
    a[r] = Math.min(255, Math.round((t.data[r] ?? 0) + (i.data[r] ?? 0) * e.intensity)), a[r + 1] = Math.min(
      255,
      Math.round((t.data[r + 1] ?? 0) + (i.data[r + 1] ?? 0) * e.intensity)
    ), a[r + 2] = Math.min(
      255,
      Math.round((t.data[r + 2] ?? 0) + (i.data[r + 2] ?? 0) * e.intensity)
    ), a[r + 3] = t.data[r + 3] ?? 255;
  return { width: t.width, height: t.height, data: a };
}
function qn(t, e, n) {
  const i = -0.168736 * t - 0.331264 * e + 0.5 * n, a = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [i, a];
}
function ys(t, e, n) {
  const i = Math.max(1e-5, e - t), a = Me((n - t) / i);
  return a * a * (3 - 2 * a);
}
function _s(t, e) {
  const [n, i] = qn(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), a = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    let o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255;
    const d = (t.data[r + 3] ?? 255) / 255, [m, u] = qn(o, s, c), l = Math.hypot(m - n, u - i), p = ys(
      e.similarity,
      e.similarity + Math.max(1e-3, e.smoothness),
      l
    );
    if (e.spillSuppression > 0) {
      const f = (1 - p) * e.spillSuppression;
      if (e.keyColor[1] >= e.keyColor[2]) {
        const g = (o + c) * 0.5;
        s > g && (s = s - (s - g) * f);
      } else {
        const g = (o + s) * 0.5;
        c > g && (c = c - (c - g) * f);
      }
    }
    a[r] = ne(o), a[r + 1] = ne(s), a[r + 2] = ne(c), a[r + 3] = ne(d * p);
  }
  return { width: t.width, height: t.height, data: a };
}
function an(t, e = In) {
  const n = Date.now(), i = Di(t.graph), a = /* @__PURE__ */ new Map();
  for (const d of t.luts ?? [])
    a.set(d.id, d);
  const r = /* @__PURE__ */ new Map(), o = [], s = [];
  for (const d of i.steps) {
    if (!d.reachable) {
      s.push(d.node.id);
      continue;
    }
    const m = d.primaryInputNodeId !== null ? r.get(d.primaryInputNodeId) ?? t.sourceFrame : t.sourceFrame;
    if (!d.willExecute) {
      r.set(d.node.id, Pe(m)), s.push(d.node.id);
      continue;
    }
    o.push(d.node.id);
    const { node: u } = d;
    switch (u.kind) {
      case "input": {
        const l = t.secondarySources?.[u.params.sourceSlot] ?? t.sourceFrame;
        r.set(d.node.id, Pe(l));
        break;
      }
      case "color_grade": {
        r.set(d.node.id, hs(m, u.params));
        break;
      }
      case "lut_3d": {
        const l = u.params.lutId !== null ? a.get(u.params.lutId) : void 0;
        l ? r.set(
          d.node.id,
          gs(m, l, u.params.intensity)
        ) : r.set(d.node.id, Pe(m));
        break;
      }
      case "transform": {
        r.set(d.node.id, bs(m, u.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? r.get(d.secondaryInputNodeId) ?? m : m;
        r.set(
          d.node.id,
          vs(m, l, u.params.mode, u.params.opacity)
        );
        break;
      }
      case "blur": {
        r.set(
          d.node.id,
          nn(m, {
            radius: u.params.radius,
            sigma: Math.max(0.5, u.params.radius * 0.5),
            direction: u.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        r.set(d.node.id, nn(m, u.params));
        break;
      }
      case "vfx_glow": {
        r.set(d.node.id, ks(m, u.params));
        break;
      }
      case "vfx_chroma_key": {
        r.set(d.node.id, _s(m, u.params));
        break;
      }
      case "output": {
        r.set(d.node.id, Pe(m));
        break;
      }
    }
  }
  return {
    frame: r.get(i.outputNodeId) ?? Pe(t.sourceFrame),
    plan: i,
    executedPassIds: o,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Ss {
  canvas = null;
  capability;
  constructor(e = In) {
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
    const n = an(e, this.capability);
    return this.blitToCanvas(n.frame), n;
  }
  blitToCanvas(e) {
    if (!this.canvas) return !1;
    const n = this.canvas.getContext("2d");
    if (!n) return !1;
    this.canvas.width !== e.width && (this.canvas.width = e.width), this.canvas.height !== e.height && (this.canvas.height = e.height);
    const i = n.createImageData(e.width, e.height);
    return i.data.set(e.data), n.putImageData(i, 0, 0), !0;
  }
  dispose() {
    this.canvas = null;
  }
}
const Je = (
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
), ws = (
  /* wgsl */
  `
${Je}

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
), Ms = (
  /* wgsl */
  `
${Je}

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
), Es = (
  /* wgsl */
  `
${Je}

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
), xs = (
  /* wgsl */
  `
${Je}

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
), As = (
  /* wgsl */
  `
${Je}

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
), Ts = (
  /* wgsl */
  `
${Je}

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
function Cs(t) {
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
function Rs(t, e) {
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
function Pi() {
  return globalThis.navigator ?? null;
}
function Os(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((a) => a?.trim()).filter((a) => !!a), i = [...new Set(n)];
  return i.length > 0 ? e ? `${i.join(" · ")} (Fallback Adapter)` : i.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function Ns(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : Pi();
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
    let i = n.info;
    if (!i && typeof n.requestAdapterInfo == "function")
      try {
        i = await n.requestAdapterInfo();
      } catch {
        i = void 0;
      }
    const a = Os(i, n.isFallbackAdapter);
    return {
      supported: !0,
      backend: "webgpu",
      adapterLabel: a,
      notice: `WebGPU hardware compositor active (${a}).`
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
function Ke(t, e, n, i) {
  const a = t.createShaderModule({ label: `${e}-wgsl`, code: n });
  return t.createRenderPipeline({
    label: `${e}-pipeline`,
    layout: "auto",
    vertex: { module: a, entryPoint: "vs_main" },
    fragment: {
      module: a,
      entryPoint: "fs_main",
      targets: [{ format: i }]
    },
    primitive: { topology: "triangle-list" }
  });
}
function $s(t) {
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
class hc {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Ss(In);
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
    const i = ++this.initEpoch;
    this.disposed = !1, this.initializing = !0, this.attachedCanvas = e ?? null, this.pendingFrame = null, this.releaseGpuResources(), this.fallbackRenderer.attachCanvas(null), this.capability = {
      supported: !1,
      backend: "uninitialized",
      adapterLabel: "Probing WebGPU Hardware…",
      notice: "Probing WebGPU adapter before selecting compositor backend."
    };
    const a = () => this.disposed || this.initEpoch !== i, r = (d) => {
      this.capability = d, this.initializing = !1, this.fallbackRenderer.setCapability(d), this.fallbackRenderer.attachCanvas(e ?? null);
      const m = this.pendingFrame;
      return this.pendingFrame = null, m && this.fallbackRenderer.renderFrame(m), this.capability;
    }, o = await Ns(n);
    if (a())
      return this.capability;
    if (!o.supported)
      return r(o);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : Pi();
    if (!e || !s?.gpu)
      return r({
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
      if (a())
        return this.capability;
      if (!d)
        throw new Error("GPUAdapter unavailable during initialization");
      const m = await d.requestDevice({ label: "ovs-webgpu-compositor" });
      if (a())
        return m.destroy?.(), this.capability;
      c = m;
      const u = e.getContext("webgpu");
      if (!u)
        throw new Error('canvas.getContext("webgpu") returned null');
      const l = s.gpu.getPreferredCanvasFormat?.() ?? "bgra8unorm";
      u.configure({
        device: m,
        format: l,
        alphaMode: "opaque"
      });
      const p = Ke(
        m,
        "ovs-color-grade",
        ws,
        l
      ), f = Ke(m, "ovs-lut-3d", Ms, l), g = Ke(
        m,
        "ovs-transform-blend",
        Es,
        l
      ), b = Ke(m, "ovs-blur", xs, l), w = Ke(m, "ovs-vfx-glow", As, l), y = Ke(
        m,
        "ovs-vfx-chroma-key",
        Ts,
        l
      ), h = m.createSampler({
        label: "ovs-linear-clamp-sampler",
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
        addressModeW: "clamp-to-edge",
        magFilter: "linear",
        minFilter: "linear"
      });
      this.gpuResources = {
        adapter: d,
        device: m,
        context: u,
        format: l,
        linearSampler: h,
        colorGradePipeline: p,
        lut3dPipeline: f,
        transformBlendPipeline: g,
        blurPipeline: b,
        vfxGlowPipeline: w,
        vfxChromaKeyPipeline: y,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = o, this.initializing = !1;
      const I = this.pendingFrame;
      return this.pendingFrame = null, I && this.renderFrame(I), this.capability;
    } catch (d) {
      if (c && (c.destroy?.(), c = null), a())
        return this.capability;
      const m = d instanceof Error ? d.message : String(d);
      return r({
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU device/context initialization failed (${m}) — using Canvas2D fallback.`
      });
    }
  }
  getOrUploadLutTexture(e, n) {
    const i = `${n.id}:${n.size}:${n.data.length}`, a = e.lutTextureCache.get(i);
    if (a) return a;
    const r = e.device.createTexture({
      label: `ovs-lut-3d-${n.id}`,
      dimension: "3d",
      size: {
        width: n.size,
        height: n.size,
        depthOrArrayLayers: n.size
      },
      format: "rgba8unorm",
      usage: qe.TEXTURE_BINDING | qe.COPY_DST
    }), o = ds(n);
    return e.device.queue.writeTexture(
      { texture: r },
      o,
      {
        bytesPerRow: n.size * 4,
        rowsPerImage: n.size
      },
      {
        width: n.size,
        height: n.size,
        depthOrArrayLayers: n.size
      }
    ), e.lutTextureCache.set(i, r), r;
  }
  createUniformBuffer(e, n, i) {
    const a = Math.max(16, Math.ceil(i.byteLength / 16) * 16), r = e.createBuffer({
      label: n,
      size: a,
      usage: Hn.UNIFORM | Hn.COPY_DST
    });
    return e.queue.writeBuffer(r, 0, i), r;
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
      return this.pendingFrame = e, an(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), i = this.gpuResources, a = Di(e.graph), r = an(e, this.capability), o = [], s = [], c = (d, m) => {
      const u = i.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: m.width, height: m.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: qe.TEXTURE_BINDING | qe.COPY_DST
      });
      return o.push(u), i.device.queue.writeTexture(
        { texture: u },
        m.data,
        { bytesPerRow: m.width * 4, rowsPerImage: m.height },
        { width: m.width, height: m.height, depthOrArrayLayers: 1 }
      ), u;
    };
    try {
      const { width: d, height: m } = e.sourceFrame, u = c("ovs-source-primary", e.sourceFrame), l = /* @__PURE__ */ new Map();
      if (l.set("primary", u), e.secondarySources)
        for (const [S, R] of Object.entries(e.secondarySources))
          l.set(S, c(`ovs-source-${S}`, R));
      let p = null;
      const f = () => (p || (p = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), p), g = /* @__PURE__ */ new Map();
      for (const S of e.luts ?? [])
        g.set(S.id, S);
      const b = (S) => {
        const R = i.device.createTexture({
          label: S,
          dimension: "2d",
          size: { width: d, height: m, depthOrArrayLayers: 1 },
          format: i.format,
          usage: qe.RENDER_ATTACHMENT | qe.TEXTURE_BINDING
        });
        return o.push(R), R;
      }, w = i.device.createCommandEncoder({ label: "ovs-frame-encoder" }), y = i.context.getCurrentTexture().createView(), h = /* @__PURE__ */ new Map(), I = a.steps.filter(
        (S) => S.willExecute && S.node.kind !== "input" && S.node.kind !== "output"
      ), x = I.length > 0 ? I[I.length - 1].node.id : null, C = (S, R) => {
        for (let N = R + 1; N < a.steps.length; N++) {
          const E = a.steps[N];
          if (!(!E || !E.reachable || E.node.kind === "output") && (E.primaryInputNodeId === S || E.secondaryInputNodeId === S))
            return !0;
        }
        return !1;
      }, M = (S, R, N) => {
        const E = this.createUniformBuffer(
          i.device,
          `ovs-u-identity-${S}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(E);
        const k = i.device.createBindGroup({
          label: `ovs-bg-identity-${S}`,
          layout: i.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: i.linearSampler },
            { binding: 1, resource: R.createView() },
            { binding: 2, resource: { buffer: E } }
          ]
        }), F = w.beginRenderPass({
          label: `ovs-pass-identity-${S}`,
          colorAttachments: [
            {
              view: N,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        F.setPipeline(i.colorGradePipeline), F.setBindGroup(0, k), F.draw(3, 1, 0, 0), F.end();
      };
      let _ = !1;
      for (let S = 0; S < a.steps.length; S++) {
        const R = a.steps[S];
        if (!R.reachable) continue;
        const N = R.primaryInputNodeId !== null ? h.get(R.primaryInputNodeId) ?? u : u, E = R.secondaryInputNodeId !== null ? h.get(R.secondaryInputNodeId) ?? N : N;
        if (!R.willExecute) {
          h.set(R.node.id, N);
          continue;
        }
        const { node: k } = R;
        if (k.kind === "input") {
          const v = l.get(k.params.sourceSlot) ?? u;
          h.set(k.id, v);
          continue;
        }
        if (k.kind === "output") {
          h.set(k.id, N);
          continue;
        }
        const F = k.id === x && !C(k.id, S), L = F ? null : b(`ovs-node-${k.id}`), A = L ? L.createView() : y;
        if (F && (_ = !0), k.kind === "blur" || k.kind === "vfx_gaussian_blur") {
          const v = k.params.radius, T = k.kind === "vfx_gaussian_blur" ? k.params.sigma : Math.max(0.5, k.params.radius * 0.5), D = (U, z, H, K, Y) => {
            const ee = this.createUniformBuffer(
              i.device,
              `ovs-u-blur-${U}`,
              new Float32Array([K, Y, v, T])
            );
            s.push(ee);
            const de = i.device.createBindGroup({
              label: `ovs-bg-blur-${U}`,
              layout: i.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: z.createView() },
                { binding: 2, resource: { buffer: ee } }
              ]
            }), pe = w.beginRenderPass({
              label: `ovs-pass-blur-${U}`,
              colorAttachments: [
                {
                  view: H,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            pe.setPipeline(i.blurPipeline), pe.setBindGroup(0, de), pe.draw(3, 1, 0, 0), pe.end();
          };
          if (k.params.direction === "both" && v > 0) {
            const U = b(`ovs-blur-h-${k.id}`);
            D(`${k.id}-h`, N, U.createView(), 1 / Math.max(1, d), 0), D(`${k.id}-v`, U, A, 0, 1 / Math.max(1, m));
          } else {
            const U = k.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), z = k.params.direction === "horizontal" ? 0 : 1 / Math.max(1, m);
            D(k.id, N, A, U, z);
          }
          L && h.set(k.id, L);
          continue;
        }
        const $ = w.beginRenderPass({
          label: `ovs-pass-${k.id}`,
          colorAttachments: [
            {
              view: A,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        if (k.kind === "color_grade") {
          const v = this.createUniformBuffer(
            i.device,
            `ovs-u-grade-${k.id}`,
            Cs(k.params)
          );
          s.push(v);
          const T = i.device.createBindGroup({
            label: `ovs-bg-grade-${k.id}`,
            layout: i.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: N.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          $.setPipeline(i.colorGradePipeline), $.setBindGroup(0, T), $.draw(3, 1, 0, 0);
        } else if (k.kind === "lut_3d") {
          const v = k.params.lutId ? g.get(k.params.lutId) : void 0;
          if (v) {
            const T = this.getOrUploadLutTexture(i, v), D = this.createUniformBuffer(
              i.device,
              `ovs-u-lut-${k.id}`,
              Rs(v, k.params.intensity)
            );
            s.push(D);
            const U = i.device.createBindGroup({
              label: `ovs-bg-lut-${k.id}`,
              layout: i.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: N.createView() },
                { binding: 2, resource: i.linearSampler },
                { binding: 3, resource: T.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: D } }
              ]
            });
            $.setPipeline(i.lut3dPipeline), $.setBindGroup(0, U), $.draw(3, 1, 0, 0);
          } else {
            const T = this.createUniformBuffer(
              i.device,
              `ovs-u-lut-passthrough-${k.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(T);
            const D = i.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${k.id}`,
              layout: i.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: N.createView() },
                { binding: 2, resource: { buffer: T } }
              ]
            });
            $.setPipeline(i.colorGradePipeline), $.setBindGroup(0, D), $.draw(3, 1, 0, 0);
          }
        } else if (k.kind === "transform") {
          const v = new Float32Array([
            k.params.translateX / Math.max(1, d),
            k.params.translateY / Math.max(1, m),
            k.params.scaleX,
            k.params.scaleY,
            k.params.rotationDeg * Math.PI / 180,
            k.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            d / Math.max(1, m)
          ]), T = this.createUniformBuffer(
            i.device,
            `ovs-u-xform-${k.id}`,
            v
          );
          s.push(T);
          const D = i.device.createBindGroup({
            label: `ovs-bg-xform-${k.id}`,
            layout: i.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: N.createView() },
              { binding: 3, resource: { buffer: T } }
            ]
          });
          $.setPipeline(i.transformBlendPipeline), $.setBindGroup(0, D), $.draw(3, 1, 0, 0);
        } else if (k.kind === "blend") {
          const v = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            k.params.opacity,
            $s(k.params.mode),
            d / Math.max(1, m)
          ]), T = this.createUniformBuffer(
            i.device,
            `ovs-u-blend-${k.id}`,
            v
          );
          s.push(T);
          const D = i.device.createBindGroup({
            label: `ovs-bg-blend-${k.id}`,
            layout: i.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: N.createView() },
              { binding: 2, resource: E.createView() },
              { binding: 3, resource: { buffer: T } }
            ]
          });
          $.setPipeline(i.transformBlendPipeline), $.setBindGroup(0, D), $.draw(3, 1, 0, 0);
        } else if (k.kind === "vfx_glow") {
          const v = this.createUniformBuffer(
            i.device,
            `ovs-u-glow-${k.id}`,
            new Float32Array([
              k.params.threshold,
              k.params.intensity,
              k.params.radius,
              1 / Math.max(1, Math.min(d, m)),
              k.params.tint[0],
              k.params.tint[1],
              k.params.tint[2],
              d / Math.max(1, m)
            ])
          );
          s.push(v);
          const T = i.device.createBindGroup({
            label: `ovs-bg-glow-${k.id}`,
            layout: i.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: N.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          $.setPipeline(i.vfxGlowPipeline), $.setBindGroup(0, T), $.draw(3, 1, 0, 0);
        } else if (k.kind === "vfx_chroma_key") {
          const v = this.createUniformBuffer(
            i.device,
            `ovs-u-chroma-${k.id}`,
            new Float32Array([
              k.params.keyColor[0],
              k.params.keyColor[1],
              k.params.keyColor[2],
              k.params.similarity,
              k.params.smoothness,
              k.params.spillSuppression,
              0,
              0
            ])
          );
          s.push(v);
          const T = i.device.createBindGroup({
            label: `ovs-bg-chroma-${k.id}`,
            layout: i.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: N.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          $.setPipeline(i.vfxChromaKeyPipeline), $.setBindGroup(0, T), $.draw(3, 1, 0, 0);
        }
        $.end(), L && h.set(k.id, L);
      }
      if (!_) {
        const S = h.get(a.outputNodeId) ?? u;
        M(a.outputNodeId, S, y);
      }
      i.device.queue.submit([w.finish()]);
      for (const S of o)
        S.destroy();
      for (const S of s)
        S.destroy();
      return {
        ...r,
        capability: this.capability,
        renderTimeMs: Math.max(0, Date.now() - n)
      };
    } catch (d) {
      for (const p of o)
        p.destroy();
      for (const p of s)
        p.destroy();
      const m = d instanceof Error ? d.message : String(d), u = this.attachedCanvas;
      this.releaseGpuResources();
      const l = {
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU render pass failed (${m}) — switched to Canvas2D fallback.`
      };
      return this.capability = l, this.fallbackRenderer.setCapability(l), this.fallbackRenderer.attachCanvas(u), this.fallbackRenderer.renderFrame(e);
    }
  }
  dispose() {
    this.initEpoch += 1, this.disposed = !0, this.initializing = !1, this.pendingFrame = null, this.attachedCanvas = null, this.releaseGpuResources(), this.fallbackRenderer.dispose();
  }
}
export {
  Fs as A,
  co as B,
  Ua as C,
  On as D,
  tc as E,
  Bs as F,
  Vs as G,
  zs as H,
  ir as I,
  Ps as J,
  mc as K,
  dc as L,
  oc as M,
  Se as N,
  ic as O,
  ac as P,
  rc as Q,
  sc as R,
  cc as S,
  V as T,
  lc as U,
  uc as V,
  hc as W,
  Qs as a,
  Js as b,
  fc as c,
  Ys as d,
  Di as e,
  Xs as f,
  pc as g,
  Us as h,
  qs as i,
  nc as j,
  at as k,
  B as l,
  Ks as m,
  pn as n,
  Ei as o,
  Ns as p,
  Hs as q,
  an as r,
  Ws as s,
  Gs as t,
  js as u,
  Zs as v,
  Jo as w,
  es as x,
  ec as y,
  is as z
};
