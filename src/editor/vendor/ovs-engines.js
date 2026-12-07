/* Bundled offline from IcestoneTech/video-studio-core@7b33f008d177f33fba2f215423d2f6c47690a8b9 (@ovs/workbench-ui) */
import { C as Wa, P as ta, O as Xa, a as qa, b as Wi, M as _t, c as qt, d as wt, e as Xi, f as ne, v as na, G as un, g as qi, h as me, s as Pt, i as J, T as Yi, V as aa, A as Ya, j as Ka, k as Ki, l as Zi, m as Ji, r as Qi, n as Dt, F as Za, o as mn, p as eo, q as Q, t as ke, u as we, w as to, x as Ve, y as je, z as Ja, L as Qa, B as Te, D as ei, R as fn, E as Ee, H as no, I as on, W as bn, S as Ln, J as ao, K as io, N as oo, Q as ro, U as so, X as co } from "./core-schema.js";
import { e as xe, c as jt, s as B, n as X, b as be, f as ti, r as pn, o as le, a as ce, l as Le, d as lo, Z as Ot } from "./zod-vendor.js";
import { c as uo } from "./anime-vendor.js";
xe([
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
const mo = jt([
  B(),
  X().finite(),
  be(),
  ti()
]), fo = pn(B(), mo), po = /* @__PURE__ */ new Set([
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
]), ho = [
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
], go = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, bo = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], Ge = "[REDACTED]";
function ni(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function vn(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function vo(t) {
  return ni(t).join("_");
}
function nn(t, e) {
  const n = ni(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === vo(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (po.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of ho)
      if (i === r && o === s)
        return !0;
  }
  return go.test(t);
}
function Ie(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const a = [...new Set(e.secretValues)].filter((i) => i.length > 0).sort((i, o) => o.length - i.length);
    for (const i of a) {
      if (n === i)
        return Ge;
      if (i.length >= 3)
        n.includes(i) && (n = n.split(i).join(Ge));
      else if (i.length === 2) {
        const o = new RegExp(
          `(?<![A-Za-z0-9])${vn(i)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(o, Ge);
      } else {
        const o = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${vn(i)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(o, Ge);
      }
    }
  }
  for (const a of bo)
    n = n.replace(a, Ge);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const a of e.secretEnvVars) {
      if (!a)
        continue;
      const i = new RegExp(
        `(["']?${vn(a)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(i, Ge);
    }
  return n;
}
const yo = 8;
function ct(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > yo)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return Ie(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return Ie(String(t), e);
  if (a.has(t))
    return "[CIRCULAR]";
  if (a.add(t), t instanceof Error) {
    const o = {
      name: Ie(t.name || "Error", e),
      message: Ie(t.message || "", e)
    }, r = t.code;
    r !== void 0 && (o.code = ct(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = ct(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (nn(c, e) ? o[c] = Ge : o[c] = ct(d, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => ct(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      nn(c, e) ? o[c] = Ge : o[c] = ct(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => ct(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    nn(o, e) ? i[o] = Ge : i[o] = ct(r, e, n + 1, a);
  return Object.freeze(i);
}
function ia(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    nn(a, e) ? n[a] = Ge : typeof i == "string" ? n[a] = Ie(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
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
    super(Ie(n, a.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = a.connectorId, this.retryable = a.retryable ?? Io(e), this.details = ia(
      a.details,
      a.redactionContext
    ), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map(
        (i) => Ie(i, a.redactionContext)
      )
    ), a.cause !== void 0 && (this.cause = ct(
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
function Io(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function Ne(t) {
  return t instanceof G;
}
function Mo(t, e) {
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
const ai = "1.0.0", ii = xe([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), ko = xe([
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
]), xo = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, So = B().regex(
  xo,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), oi = jt([
  ko,
  So
]), ri = xe([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), ya = /^[a-z0-9][a-z0-9._-]{1,63}$/, _o = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, wo = /^[A-Z][A-Z0-9_]{1,127}$/, To = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function Eo(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function oa(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), a = e.lastIndexOf(":");
  if (n !== a)
    return null;
  if (n !== -1) {
    const i = e.slice(0, n).toLowerCase(), o = e.slice(n + 1);
    return !i || !Eo(o) ? null : { host: i, port: o };
  }
  return { host: e.toLowerCase() };
}
function ra(t, e) {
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
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => To.test(i));
}
function Ao(t) {
  const e = oa(t);
  return e ? ra(e.host, !0) : !1;
}
function si(t) {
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
  const i = oa(n);
  return !i || !ra(i.host, !1) ? null : i;
}
function Fn(t, e) {
  const n = si(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = oa(a);
    if (!(!i || !ra(i.host, !0)) && (i.port ?? void 0) === (n.port ?? void 0)) {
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
function Un(t) {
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
function Ia(t, e) {
  const n = Un(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = Un(a);
    if (i && (i === "/" || n === i || n.startsWith(`${i}/`)))
      return !0;
  }
  return !1;
}
const Co = B().min(1).refine(Ao, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), Ro = B().min(1).refine((t) => Un(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), Oo = B().regex(
  wo,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), No = le({
  networkHosts: ce(Co).default([]),
  filesystemRoots: ce(Ro).default([]),
  requiresHostBinary: be().default(!1),
  secretEnvVars: ce(Oo).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), ci = le({
  id: B().regex(
    ya,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: B().regex(_o, "Connector version must be valid SemVer"),
  displayName: B().min(1).max(120),
  description: B().max(500).optional(),
  kind: ii,
  capabilities: ce(oi).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: No,
  fallbackStrategy: ri,
  fallbackConnectorId: B().regex(
    ya,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: be().default(!1),
  providerId: ta.optional(),
  tier: Wa.optional(),
  headlessOnly: be().optional()
});
function li(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: Ot.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: Ot.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: Ot.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: Ot.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: Ot.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const $o = ci.superRefine(li), Po = le({
  kind: Le("stdio"),
  command: B().min(1),
  args: ce(B()),
  cwd: B().min(1).optional()
}), Do = le({
  kind: Le("streamable-http"),
  endpointUrl: B().url(),
  authHeaderName: B().min(1).optional(),
  authSecretEnvVar: B().min(1).optional()
}), Lo = lo("kind", [
  Po,
  Do
]), Fo = xe([
  "passthrough",
  "ovs_standard_adapter"
]), Uo = le({
  capability: B().min(1),
  mcpToolName: B().min(1),
  inputMappingMode: Fo,
  timeoutMs: X().int().positive().optional()
}), Bo = ci.extend({
  kind: Le("mcp-external"),
  headlessOnly: Le(!0),
  tier: Le("external_enhanced"),
  isMock: Le(!1).default(!1),
  transport: Lo,
  toolBindings: ce(Uo).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(li);
function di(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function vt(t) {
  const e = $o.parse(t), n = Object.freeze({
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
const ui = xe([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), rn = le({
  connectorId: B().min(1).optional(),
  status: ui,
  latencyMs: X().finite().nonnegative(),
  checkedAt: B().min(1),
  diagnostics: fo.default({}),
  remediationHints: ce(B().min(1)).default([])
}), zo = le({
  total: X().int().nonnegative(),
  ready: X().int().nonnegative(),
  degraded: X().int().nonnegative(),
  unavailable: X().int().nonnegative(),
  misconfigured: X().int().nonnegative()
});
le({
  overallStatus: ui,
  checkedAt: B().min(1),
  totalDurationMs: X().finite().nonnegative(),
  counts: zo,
  reports: pn(B(), rn),
  entries: ce(rn)
});
function Vo(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function Me(t, e, n) {
  const a = rn.parse(e), i = ia(
    a.diagnostics,
    n
  ), o = Object.freeze(
    a.remediationHints.map(
      (r) => Ie(r, n)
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
const jo = le({
  networkHosts: ce(B()),
  filesystemRoots: ce(B()),
  requiresHostBinary: be(),
  requiredSecretEnvVars: ce(B()),
  missingSecretEnvVars: ce(B())
}), Ho = le({
  id: B().min(1),
  version: B().min(1),
  displayName: B().min(1),
  kind: ii,
  tier: Wa.optional(),
  headlessOnly: be().optional(),
  capabilities: ce(oi),
  fallbackStrategy: ri,
  fallbackConnectorId: B().nullable(),
  isMock: be(),
  sandboxSummary: jo,
  health: rn.nullable()
}), Go = le({
  total: X().int().nonnegative(),
  ready: X().int().nonnegative(),
  degraded: X().int().nonnegative(),
  unavailable: X().int().nonnegative(),
  misconfigured: X().int().nonnegative(),
  unchecked: X().int().nonnegative(),
  byKind: le({
    "ai-provider": X().int().nonnegative(),
    "dcc-bridge": X().int().nonnegative(),
    "webgpu-effect": X().int().nonnegative(),
    "lut-pack": X().int().nonnegative(),
    "audio-subtitle": X().int().nonnegative(),
    exporter: X().int().nonnegative(),
    "mcp-external": X().int().nonnegative().default(0)
  })
}), Wo = le({
  schemaVersion: Le(qa),
  coreSchemaVersion: Le(Xa),
  connectorSdkVersion: Le(ai),
  generatedAt: B().min(1),
  generatedAtMs: X().int().nonnegative(),
  summary: Go,
  connectors: ce(Ho)
});
function Ma() {
  return globalThis;
}
class Xo {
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
function ka(t, e, n) {
  const a = new Xo();
  let i = !1, o = !1, r;
  const s = /* @__PURE__ */ new Set(), c = (p) => {
    const f = [...s];
    s.clear();
    for (const g of f)
      g(p);
  }, d = () => {
    if (a.signal.aborted)
      return;
    o = !0;
    const p = n("aborted");
    a.abort(p), c(p);
  }, u = () => {
    if (a.signal.aborted)
      return;
    i = !0;
    const p = n("timeout");
    a.abort(p), c(p);
  };
  if (t?.aborted)
    d();
  else {
    t?.addEventListener?.("abort", d, { once: !0 });
    const p = Ma();
    typeof p.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = p.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (Ma().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (p) => a.signal.aborted ? (p.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, g) => {
    let h = !1;
    const T = (x) => {
      h || (h = !0, s.delete(T), g(x));
    };
    s.add(T), p.then(
      (x) => {
        s.delete(T), !h && (h = !0, f(x));
      },
      (x) => {
        s.delete(T), !h && (h = !0, g(x));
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
const qo = 5e3, Yo = 3e4;
function Ko(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function xa(t, e, n) {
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
class Zo {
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
    return Mo(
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
      n = vt(e.manifest);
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
    const i = xa(
      n.timeoutMs,
      qo,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = ka(
      n.signal,
      i,
      (d) => new G(
        d === "aborted" ? "ABORTED" : "TIMEOUT",
        d === "aborted" ? `Health check for '${e}' was aborted by caller` : `Health check for '${e}' timed out after ${i}ms`,
        { connectorId: e }
      )
    ), c = this.buildRedactionContext(a.manifest);
    try {
      const d = {
        signal: s.signal,
        timeoutMs: i,
        hasSecretEnv: (h) => a.manifest.sandbox.secretEnvVars.includes(h) ? this.hasEnvVar(h) : !1,
        isHostBinaryAvailable: () => s.raceAbort(this.checkHostBinaryAvailable(a.manifest))
      }, u = await s.raceAbort(
        a.connector.healthCheck(d)
      ), m = Math.max(0, this.now() - o);
      let l = u.status;
      const p = [...u.remediationHints ?? []], f = {
        ...u.diagnostics ?? {}
      };
      r.length > 0 && l === "ready" && (l = "misconfigured", f.missingSecretCount = r.length, p.push(
        `Configure required environment variable(s): ${r.join(", ")}`
      )), a.manifest.sandbox.requiresHostBinary && l === "ready" && !await s.raceAbort(
        this.checkHostBinaryAvailable(a.manifest)
      ) && (l = "unavailable", f.hostBinaryAvailable = !1, p.push(
        `Install or start the required host application for '${a.manifest.displayName}'.`
      ));
      const g = Me(
        e,
        {
          ...u,
          connectorId: e,
          status: l,
          latencyMs: Number.isFinite(u.latencyMs) && u.latencyMs >= 0 ? u.latencyMs : m,
          checkedAt: u.checkedAt || new Date(this.now()).toISOString(),
          diagnostics: f,
          remediationHints: p
        },
        c
      );
      return this.entries.get(e) === a && (a.lastHealth = g), g;
    } catch (d) {
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || Ne(d) && d.code === "TIMEOUT", l = s.isParentAborted() || Ne(d) && d.code === "ABORTED", p = Ne(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? Ie(d.message, c) : Ie(String(d), c), g = Me(
        e,
        {
          connectorId: e,
          status: p,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: Ne(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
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
      return this.entries.get(e) === a && (a.lastHealth = g), g;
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
    const s = Vo(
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
    const o = xa(
      a.timeoutMs,
      Yo,
      e
    );
    this.assertCapabilities(i.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(i.manifest, a);
    const r = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(i.manifest);
      const I = await this.executeSingle(
        i,
        n,
        a,
        o,
        !1
      ), _ = Math.max(0, this.now() - r), R = i.manifest.isMock, S = Object.freeze(R ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: I,
        durationMs: _,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: R,
        warnings: S
      });
    } catch (I) {
      if (s = this.normalizeInvocationError(I, i.manifest), !this.isFallbackEligibleError(s, a))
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
    const l = this.resolveFallbackEntry(
      i.manifest,
      c,
      a,
      m
    );
    if (!l)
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
    if (l.manifest.isMock && (!m || c !== "mock_sandbox"))
      throw new G(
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
    } catch (I) {
      const _ = this.normalizeInvocationError(
        I,
        l.manifest
      );
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${_.code})`,
        {
          connectorId: l.manifest.id,
          retryable: _.retryable,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackErrorCode: _.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ..._.remediationHints
          ],
          redactionContext: this.buildRedactionContext(l.manifest),
          cause: _
        }
      );
    }
    const p = Math.max(0, this.now() - r), f = s.code === "TIMEOUT" ? o : Math.max(1, o - p), g = await this.executeSingle(
      l,
      n,
      a,
      f,
      !0
    ), h = Math.max(0, this.now() - r), T = l.manifest.isMock || c === "mock_sandbox", x = `${s.code}: ${s.message}`, b = [
      `Routed '${i.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return T && b.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: i.manifest.id,
      output: g,
      durationMs: h,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: x,
      isMock: T,
      warnings: Object.freeze(b)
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
        const l = m.lastHealth ? Me(
          m.manifest.id,
          m.lastHealth,
          this.buildRedactionContext(m.manifest)
        ) : null;
        l ? l.status === "ready" ? i += 1 : l.status === "degraded" ? o += 1 : l.status === "unavailable" ? r += 1 : s += 1 : c += 1;
        const p = this.getMissingSecretEnvVars(
          m.manifest
        );
        return {
          id: m.manifest.id,
          version: m.manifest.version,
          displayName: m.manifest.displayName,
          kind: m.manifest.kind,
          tier: di(m.manifest),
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
            missingSecretEnvVars: p
          },
          health: l
        };
      }
    ), u = Wo.parse({
      schemaVersion: qa,
      coreSchemaVersion: Xa,
      connectorSdkVersion: ai,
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
    return Ko(u);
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
        if (!Fn(a, e.sandbox.networkHosts))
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
        if (this.env.allowedNetworkHosts && !Fn(a, this.env.allowedNetworkHosts))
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
        if (!Ia(a, e.sandbox.filesystemRoots))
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
        if (this.env.allowedFilesystemRoots && !Ia(a, this.env.allowedFilesystemRoots))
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
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = ka(
      a.signal,
      i,
      (l) => new G(
        l === "aborted" ? "ABORTED" : "TIMEOUT",
        l === "aborted" ? `Invocation '${s}' on '${r}' was aborted by caller` : `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: l === "timeout",
          details: { requestId: s, timeoutMs: i }
        }
      )
    ), u = a.onProgress ? (l) => {
      const p = Number.isFinite(l.progress) ? Math.min(1, Math.max(0, l.progress)) : 0;
      a.onProgress?.({
        ...l,
        progress: p,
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
          throw new G(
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
          throw new G(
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
      const p = this.buildRedactionContext(e.manifest);
      throw d.isParentAborted() ? new G(
        "ABORTED",
        `Invocation '${s}' on '${r}' was aborted by caller`,
        { connectorId: r, retryable: !1, redactionContext: p, cause: l }
      ) : d.isTimedOut() ? new G(
        "TIMEOUT",
        `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: !0,
          details: { timeoutMs: i },
          redactionContext: p,
          cause: l
        }
      ) : this.normalizeInvocationError(l, e.manifest);
    } finally {
      d.dispose();
    }
  }
  normalizeInvocationError(e, n) {
    const a = n.id, i = this.buildRedactionContext(n);
    if (Ne(e))
      return new G(e.code, e.message, {
        connectorId: e.connectorId ?? a,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: i,
        cause: e.cause ?? e
      });
    const o = e instanceof Error ? Ie(e.message, i) : Ie(String(e), i);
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
const Jo = le({
  preferExternalEnhanced: be().default(!0),
  silentBuiltinFallback: be().default(!0),
  forbidMockForProductionOutput: be().default(!0)
}), Qo = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), Lt = "Using built-in engine (optional external MCP upgrades available)";
function er(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function yn(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = er(i);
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
async function In(t, e, n = {}) {
  const a = Jo.parse({
    ...Qo,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (p) => p.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const p of i) {
    const f = di(p);
    f === "external_enhanced" ? o.push(p) : f === "builtin_baseline" ? r.push(p) : s.push(p);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      o.map(
        (p) => yn(t, p, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (p) => yn(t, p, "builtin_baseline", n)
      )
    )
  ]), u = c.filter((p) => p.healthy), m = c.filter((p) => !p.healthy), l = d.filter((p) => p.healthy);
  if (a.preferExternalEnhanced) {
    const p = u[0];
    if (p)
      return Object.freeze({
        capability: e,
        selectedConnectorId: p.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: l.length > 0
      });
    const f = l[0];
    if (f) {
      if (m.length > 0 && !a.silentBuiltinFallback) {
        const h = m.map((T) => `${T.manifest.id} (${T.statusLabel})`).join(", ");
        throw new G(
          "CONNECTOR_UNAVAILABLE",
          `External enhanced connector(s) unavailable for '${e}' [${h}] and silentBuiltinFallback is disabled`,
          {
            retryable: !0,
            details: {
              capability: e,
              failedExternalCount: m.length
            }
          }
        );
      }
      const g = m.length > 0 ? `External connector(s) unavailable [${m.map(
        (h) => h.failureDetail ? `${h.manifest.id}: ${h.statusLabel} (${h.failureDetail})` : `${h.manifest.id}: ${h.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        ...g !== void 0 ? { fallbackReason: g } : {},
        notice: Lt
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
        notice: Lt
      });
    const f = u[0];
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: !1
      });
  }
  if (s.length > 0) {
    if (a.forbidMockForProductionOutput)
      throw new G(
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
        (g) => yn(t, g, "dev_mock_only", n)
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
const tr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), nr = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), ar = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ...tr,
  ...nr,
  ...ar,
  ...Wi
});
const ir = "1.0.0", or = xe([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), mi = xe([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), rr = xe([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
xe([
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
const sr = xe([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), fi = jt([
  B(),
  X().finite(),
  be()
]), cr = le({
  id: B().min(1),
  name: B().min(1),
  kind: sr,
  defaultValue: fi,
  required: be().default(!1),
  min: X().finite().optional(),
  max: X().finite().optional(),
  description: B().optional()
}), pi = le({
  id: B().min(1),
  name: B().min(1),
  format: mi,
  requiredPlugins: ce(B().min(1)).default([]),
  params: ce(cr).default([]),
  sourcePath: B().min(1).optional(),
  compName: B().min(1).optional(),
  width: X().int().positive().default(1920),
  height: X().int().positive().default(1080),
  fps: X().finite().positive().default(24),
  durationSec: X().finite().positive().default(5)
}), lr = le({
  status: rr,
  platform: B().min(1),
  aerenderPath: B().min(1).nullable(),
  version: B().min(1).nullable(),
  installedPlugins: ce(B().min(1)).default([]),
  probeDurationMs: X().finite().nonnegative(),
  diagnostics: pn(
    B(),
    jt([B(), X().finite(), be(), ti()])
  ).default({})
}), dr = /^[A-Z][A-Z0-9_]{1,127}$/;
function ur(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const mr = le({
  endpoint: B().min(1).refine(ur, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: B().regex(
    dr,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: ce(B().min(1)).default([]),
  enabled: be().default(!0),
  healthy: be().optional(),
  timeoutMs: X().int().positive().max(6e5).default(3e4)
}), fr = xe([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), xt = le({
  compId: B().min(1),
  templateId: B().min(1),
  templateFormat: mi,
  executionMode: or,
  fidelity: fr,
  isMock: be(),
  projectPath: B().min(1).optional(),
  compName: B().min(1).optional(),
  outputUri: B().min(1),
  paramValues: pn(B(), fi).default({}),
  renderedAt: B().min(1),
  warnings: ce(B()).default([]),
  mappedParams: ce(B()).optional(),
  unmappedParams: ce(B()).optional()
});
class et extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(Ie(n)), this.name = "AeBridgeError", this.code = e, this.retryable = a.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = ia(a.details), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map((i) => Ie(i))
    ), a.cause !== void 0 && (this.cause = a.cause);
  }
}
function Sa(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Mn(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(Sa)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = Sa(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function pr(t) {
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
function _a() {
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
function hr(t) {
  const e = pi.parse(t.template), n = lr.parse(t.hostDiscovery), a = t.remoteNode ? mr.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? Mn(r, n.installedPlugins) : [...r], c = o ? Mn(r, a?.availablePlugins ?? []) : [...r], d = i && s.length === 0, u = o && c.length === 0;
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
    const m = i ? s : o ? c : Mn(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: pr(m),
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
    remediationOptions: _a(),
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
    remediationOptions: _a(),
    warnings: Object.freeze([])
  });
}
function se(t) {
  return Object.freeze(t);
}
const gr = Object.freeze([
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
      se({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      se({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      se({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F8FAFC",
        required: !1
      }),
      se({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      se({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      se({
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
      se({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      se({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      se({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#A78BFA",
        required: !1
      }),
      se({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#EEF2FF",
        required: !1
      }),
      se({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      se({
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
      se({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      se({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      se({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#34D399",
        required: !1
      }),
      se({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      se({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      se({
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
      se({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      se({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      se({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      se({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#FBBF24",
        required: !1
      }),
      se({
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
      se({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !0
      }),
      se({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#0F172A",
        required: !1
      }),
      se({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      se({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      se({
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
      se({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      se({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      se({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      se({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#0C0E13",
        required: !1
      }),
      se({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      se({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function hi(t) {
  return gr.find((e) => e.id === t);
}
function ve(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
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
function Pe(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function wa(t) {
  return 1 - (1 - Pe(t)) ** 3;
}
function br(t) {
  const e = Pe(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function kn(t, e, n, a) {
  const i = Pe(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function gi(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = Pe(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            kn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && kn(a, (l * t + p) * 4, i.color, o);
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
          const p = Math.max(0, Math.floor(u + m * s)), f = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), g = l % 3, h = Math.max(0, Math.floor(i.y - c + g)), T = Math.min(e, Math.ceil(i.y));
          for (let x = h; x < T; x++)
            for (let b = p; b < f; b++)
              (b - p + (x - h) + l) % 5 !== 0 && kn(a, (x * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function vr(t, e) {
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
function yr(t) {
  const e = hi(t.templateId);
  if (!e)
    throw new et(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, d = r > 1 ? s / (r - 1) : 1, u = wa(Math.min(1, d / 0.25)), m = vr(e, t.params), l = n / 1920, p = a / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const h = String(m.headline ?? ""), T = String(m.subheadline ?? ""), x = ve(String(m.primaryColor ?? "#F8FAFC")), b = ve(String(m.accentColor ?? "#38BDF8")), I = Number(m.fontSize ?? 92) * p;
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
      const R = Math.round(n * 0.42 * u);
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round((n - R) / 2),
        y: Math.round(a * 0.52),
        width: R,
        height: Math.max(2, Math.round(10 * p)),
        color: b,
        opacity: u
      }), f.push({
        kind: "text",
        id: "headline",
        text: h,
        x: n / 2,
        y: Math.round(a * 0.48 + (1 - u) * 40 * p),
        fontSize: I,
        color: x,
        opacity: u,
        align: "center"
      }), T.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: T,
        x: n / 2,
        y: Math.round(a * 0.62),
        fontSize: Math.max(8, I * 0.38),
        color: b,
        opacity: wa(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const h = String(m.speakerName ?? ""), T = String(m.speakerRole ?? ""), x = ve(String(m.brandColor ?? "#A78BFA")), b = ve(String(m.textColor ?? "#EEF2FF")), I = Number(m.offsetX ?? 96) * l, _ = !!(m.showAccentRail ?? !0), R = Math.round(n * 0.38 * u), S = Math.max(12, Math.round(a * 0.14)), w = Math.round(a * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x: I,
        y: w,
        width: R,
        height: S,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: u
      }), _ && f.push({
        kind: "rect",
        id: "rail",
        x: I,
        y: w,
        width: Math.max(2, Math.round(12 * l)),
        height: S,
        color: x,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: h,
        x: I + Math.round(32 * l),
        y: w + Math.round(S * 0.48),
        fontSize: Math.max(8, 42 * p),
        color: b,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: T,
        x: I + Math.round(32 * l),
        y: w + Math.round(S * 0.82),
        fontSize: Math.max(6, 24 * p),
        color: x,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const h = String(m.featureTitle ?? ""), T = String(m.badgeLabel ?? ""), x = ve(String(m.accentColor ?? "#34D399")), b = Math.round(Number(m.anchorX ?? 0.62) * n), I = Math.round(Number(m.anchorY ?? 0.42) * a);
      if (!!(m.showPulse ?? !0)) {
        const w = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: b,
          cy: I,
          radius: Math.max(3, 24 * p * w),
          color: x,
          opacity: 0.35 * u
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: b,
        cy: I,
        radius: Math.max(2, 10 * p),
        color: x,
        opacity: u
      });
      const R = Math.min(n - Math.round(n * 0.3), b + Math.round(36 * l)), S = Math.max(8, I - Math.round(44 * p));
      f.push({
        kind: "rect",
        id: "callout_box",
        x: R,
        y: S,
        width: Math.max(20, Math.round(n * 0.28 * u)),
        height: Math.max(12, Math.round(88 * p)),
        color: { r: 15, g: 23, b: 42, a: 235 },
        opacity: u
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: T,
        x: R + Math.round(18 * l),
        y: S + Math.round(32 * p),
        fontSize: Math.max(6, 20 * p),
        color: x,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: h,
        x: R + Math.round(18 * l),
        y: S + Math.round(68 * p),
        fontSize: Math.max(7, 26 * p),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const h = Number(m.metricTarget ?? 10), T = String(m.metricSuffix ?? ""), x = String(m.metricLabel ?? ""), b = ve(String(m.accentColor ?? "#FBBF24")), _ = !!(m.animateCountUp ?? !0) ? Math.round(h * u) : h, R = Math.round(n * 0.32), S = Math.round(a * 0.22), w = Math.round(n * 0.08), E = Math.round(a * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: w,
        y: E,
        width: R,
        height: S,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: u
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: w,
        y: E,
        width: Math.round(R * u),
        height: Math.max(2, Math.round(8 * p)),
        color: b,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${_}${T}`,
        x: w + Math.round(28 * l),
        y: E + Math.round(S * 0.56),
        fontSize: Math.max(10, 64 * p),
        color: b,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: x,
        x: w + Math.round(28 * l),
        y: E + Math.round(S * 0.84),
        fontSize: Math.max(6, 24 * p),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const h = ve(String(m.primaryColor ?? "#38BDF8")), T = ve(String(m.secondaryColor ?? "#0F172A")), x = String(m.brandMarkText ?? "ORCA"), b = Number(m.stripeWidthRatio ?? 0.18), I = !!(m.reverseDirection ?? !1), _ = br(d), R = n * (1 + b), S = I ? n - _ * R : _ * R - n * b, w = Math.max(4, Math.round(n * b));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(S - (I ? -w : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: a,
        color: T,
        opacity: 0.95
      }), f.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(S),
        y: 0,
        width: w,
        height: a,
        color: h,
        opacity: 1
      }), x.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: x,
        x: n / 2,
        y: a * 0.54,
        fontSize: Math.max(10, 72 * p),
        color: { r: 255, g: 255, b: 255, a: 255 },
        opacity: 1 - Math.abs(d - 0.5) * 4,
        align: "center"
      });
      break;
    }
    case "ovs_tpl_logo_endcard": {
      const h = String(m.brandName ?? ""), T = String(m.ctaText ?? ""), x = ve(String(m.primaryColor ?? "#38BDF8")), b = ve(String(m.backgroundColor ?? "#0C0E13"));
      !!(m.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: b,
        opacity: 1
      }), f.push({
        kind: "circle",
        id: "logo_emblem",
        cx: n / 2,
        cy: a * 0.36,
        radius: Math.max(6, 56 * p * u),
        color: x,
        opacity: u
      }), f.push({
        kind: "text",
        id: "brand_wordmark",
        text: h,
        x: n / 2,
        y: a * 0.56,
        fontSize: Math.max(10, 68 * p),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "center"
      });
      const _ = Math.round(n * 0.28), R = Math.max(10, Math.round(64 * p));
      f.push({
        kind: "rect",
        id: "cta_pill",
        x: Math.round((n - _) / 2),
        y: Math.round(a * 0.66),
        width: _,
        height: R,
        color: x,
        opacity: u
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: T,
        x: n / 2,
        y: Math.round(a * 0.66 + R * 0.7),
        fontSize: Math.max(6, 26 * p),
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: u,
        align: "center"
      });
      break;
    }
  }
  const g = gi(n, a, f);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: r,
    timeSec: c,
    progress: d,
    width: n,
    height: a,
    alphaMode: "straight",
    rgba: g,
    drawOps: Object.freeze(f),
    resolvedParams: Object.freeze(m)
  });
}
function cl(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps)
    t.save(), t.globalAlpha = Pe(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect" ? t.fillRect(n.x, n.y, n.width, n.height) : n.kind === "circle" ? (t.beginPath(), t.arc(n.cx, n.cy, n.radius, 0, Math.PI * 2), t.fill()) : n.kind === "text" && (t.font = `600 ${Math.round(n.fontSize)}px Inter, sans-serif`, t.textAlign = n.align ?? "left", t.fillText(n.text, n.x, n.y)), t.restore();
}
function ye(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function sn(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(Pe(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function cn(t) {
  const e = ye(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: Pe(n), y: a };
}
function Ta(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function bi(t, e, n) {
  const a = Pe(t);
  if (!e || !n) return a;
  const i = Pe(e.x), o = e.y, r = Pe(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    Ta(m, i, r) < a ? c = m : d = m;
  }
  return Ta((c + d) * 0.5, o, s);
}
function Bn(t, e) {
  const n = ye(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => ye(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, d = cn(r.o), u = cn(r.i), m = r.h === 1 || r.h === !0;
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
function an(t, e) {
  const n = ye(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => ye(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), d = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const g = Number(s[0] ?? u[0]), h = Number(s[1] ?? u[1]);
        m = [Number.isFinite(g) ? g : u[0], Number.isFinite(h) ? h : u[1]];
      }
      const l = cn(o.o), p = cn(o.i), f = o.h === 1 || o.h === !0;
      return {
        t: Number(o.t),
        s: u,
        ...m ? { e: m } : {},
        ...f ? { h: !0 } : {},
        ...l ? { o: l } : {},
        ...p ? { i: p } : {}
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
function yt(t, e) {
  return an(t, e).staticValue;
}
function Yt(t, e) {
  return Bn(t, e).staticValue;
}
function vi(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = ye(m);
    if (!l) continue;
    const p = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (p === "gr" && Array.isArray(l.it))
      n.push(...vi(l.it, f));
    else if (p === "rc")
      a.push({
        kind: "rect",
        name: f,
        position: yt(l.p, [0, 0]),
        size: yt(l.s, [120, 80]),
        roundness: Yt(l.r, 0)
      });
    else if (p === "el")
      a.push({
        kind: "ellipse",
        name: f,
        position: yt(l.p, [0, 0]),
        size: yt(l.s, [100, 100])
      });
    else if (p === "sh") {
      const g = ye(l.ks), h = ye(g?.k), T = Array.isArray(h?.v) ? h.v : [], x = [];
      for (const b of T)
        if (Array.isArray(b) && b.length >= 2) {
          const I = Number(b[0]), _ = Number(b[1]);
          Number.isFinite(I) && Number.isFinite(_) && x.push([I, _]);
        }
      x.length >= 2 && a.push({
        kind: "path",
        name: f,
        vertices: x,
        closed: !!(h?.c ?? !0)
      });
    } else if (p === "fl") {
      const g = ye(l.c);
      if (g && Array.isArray(g.k)) {
        const h = sn(g.k);
        h && (i = h);
      }
      o = Pe(Yt(l.o, 100) / 100);
    } else if (p === "st") {
      const g = ye(l.c);
      if (g && Array.isArray(g.k)) {
        const h = sn(g.k);
        h && (r = h);
      }
      s = Math.max(1, Yt(l.w, 2)), c = Pe(Yt(l.o, 100) / 100);
    } else p === "tr" && (d = yt(l.p, [0, 0]), u = yt(l.s, [100, 100]));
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
function yi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = ye(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = ye(n.c);
          if (a && Array.isArray(a.k)) {
            const i = sn(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = yi(n.it);
          if (a) return a;
        }
      }
    }
}
function Ir(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new et(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = ye(e);
  if (!n)
    throw new et(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new et(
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
    throw new et(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = ye(n.layers[m]);
    if (!l) continue;
    const p = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${p}`, g = l.ty, h = g === 1 ? "solid" : g === 3 ? "null" : g === 4 ? "shape" : g === 5 ? "text" : "other", T = ye(l.ks) ?? {}, x = Bn(T.o, 100), b = an(T.p, [a / 2, i / 2]), I = an(T.s, [100, 100]), _ = Bn(T.r, 0), R = an(T.a, [0, 0]);
    let S, w, E, O, L, M;
    if (h === "solid")
      typeof l.sc == "string" && (E = l.sc, u.push(f)), O = typeof l.sw == "number" ? l.sw : a, L = typeof l.sh == "number" ? l.sh : i;
    else if (h === "shape")
      M = vi(l.shapes, f), E = yi(l.shapes), E && u.push(f);
    else if (h === "text") {
      const v = ye(l.t), P = ye(v?.d), F = Array.isArray(P?.k) ? P.k : [], k = ye(F[0]), A = ye(k?.s);
      A && (typeof A.t == "string" && (S = A.t, d.push(f)), typeof A.s == "number" && A.s > 0 && (w = A.s), E = sn(A.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: p,
        name: f,
        kind: h,
        inPoint: typeof l.ip == "number" ? l.ip : r,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: x,
        position: b,
        scale: I,
        rotation: _,
        anchor: R,
        ...M && M.length > 0 ? { shapeGroups: M } : {},
        ...S !== void 0 ? { text: S } : {},
        ...w !== void 0 ? { fontSize: w } : {},
        ...E !== void 0 ? { colorHex: E } : {},
        ...O !== void 0 ? { solidWidth: O } : {},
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
    editableTextLayers: Object.freeze([...new Set(d)]),
    editableColorLayers: Object.freeze([...new Set(u)])
  });
}
function Ea(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = bi(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * d;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function xn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = bi(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * d,
        o.s[1] + (u[1] - o.s[1]) * d
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function It(t, e, n, a, i, o, r, s, c) {
  const d = (t - i) * r, u = (e - o) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, a + d * l + u * m];
}
function Mr(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], p = s >= l.inPoint && s < l.outPoint, f = Pe(Ea(l.opacity, s) / 100), g = xn(l.position, s), h = xn(l.scale, s), T = Ea(l.rotation, s), x = xn(l.anchor, s), b = n.textOverrides?.[l.name], I = n.colorOverrides?.[l.name], _ = b ?? l.text, R = ve(I ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: p,
        opacity: f,
        position: g,
        scale: h,
        rotationDeg: T,
        anchor: x,
        ..._ !== void 0 ? { text: _ } : {},
        color: R
      })
    ), !p || f <= 0) continue;
    const S = g[0] * o, w = g[1] * r, E = x[0] * o, O = x[1] * r, L = Math.max(0.05, h[0] / 100), M = Math.max(0.05, h[1] / 100), v = T * Math.PI / 180;
    if (l.kind === "solid") {
      const P = (l.solidWidth ?? t.width) * o * L, F = (l.solidHeight ?? t.height) * r * M, [k, A] = It(0, 0, S, w, E, O, L, M, v);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: k - P / 2,
        y: A - F / 2,
        width: P,
        height: F,
        color: R,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let P = 0;
        for (const F of l.shapeGroups) {
          const k = F.offset[0] * o, A = F.offset[1] * r, y = L * Math.max(0.05, F.scale[0] / 100), C = M * Math.max(0.05, F.scale[1] / 100), $ = I ? R : ve(F.fillHex ?? F.strokeHex ?? l.colorHex ?? "#FFFFFF"), D = f * (F.fillHex ? F.fillOpacity : F.strokeOpacity);
          for (const N of F.items)
            if (P += 1, N.kind === "rect") {
              const [z, q] = It(
                k + N.position[0] * o,
                A + N.position[1] * r,
                S,
                w,
                E,
                O,
                y,
                C,
                v
              ), U = Math.max(2, N.size[0] * o * y), W = Math.max(2, N.size[1] * r * C);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${P}`,
                x: z - U / 2,
                y: q - W / 2,
                width: U,
                height: W,
                color: $,
                opacity: D,
                cornerRadius: N.roundness * Math.min(o, r)
              });
            } else if (N.kind === "ellipse") {
              const [z, q] = It(
                k + N.position[0] * o,
                A + N.position[1] * r,
                S,
                w,
                E,
                O,
                y,
                C,
                v
              ), U = Math.max(
                2,
                (N.size[0] * o * y + N.size[1] * r * C) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${P}`,
                cx: z,
                cy: q,
                radius: U,
                color: $,
                opacity: D
              });
            } else if (N.kind === "path" && N.vertices.length >= 2) {
              let z = 1 / 0, q = 1 / 0, U = -1 / 0, W = -1 / 0;
              for (const [Y, oe] of N.vertices) {
                const [he, K] = It(
                  k + Y * o,
                  A + oe * r,
                  S,
                  w,
                  E,
                  O,
                  y,
                  C,
                  v
                );
                z = Math.min(z, he), q = Math.min(q, K), U = Math.max(U, he), W = Math.max(W, K);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${P}`,
                x: z,
                y: q,
                width: Math.max(2, U - z),
                height: Math.max(2, W - q),
                color: $,
                opacity: D
              });
            }
        }
      } else {
        const P = Math.max(8, t.width * 0.25 * o * L), F = Math.max(8, t.height * 0.12 * r * M), [k, A] = It(0, 0, S, w, E, O, L, M, v);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: k - P / 2,
          y: A - F / 2,
          width: P,
          height: F,
          color: R,
          opacity: f
        });
      }
    else if (l.kind === "text" && _ !== void 0) {
      const [P, F] = It(0, 0, S, w, E, O, L, M, v);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: _,
        x: P,
        y: F,
        fontSize: Math.max(8, (l.fontSize ?? 48) * r * M),
        color: R,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = gi(a, i, d);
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
const kr = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], xr = xe(
  kr
), Sn = B().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Ii = le({
  title: B().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: B().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: Sn.default("#38BDF8"),
  textColor: Sn.default("#F8FAFC"),
  backdropColor: Sn.default("#0F172A"),
  kpiValue: X().finite().min(0).max(1e6).default(98),
  kpiSuffix: B().trim().max(24).default("%"),
  progress: X().finite().min(0).max(1).default(0.86),
  badgeLabel: B().trim().max(40).default("NEW"),
  ctaText: B().trim().max(64).default("立即体验"),
  anchorX: X().finite().min(0.08).max(0.92).default(0.58),
  anchorY: X().finite().min(0.12).max(0.88).default(0.42),
  captionWords: ce(B().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: X().finite().min(0.5).max(30).default(3),
  transparentBg: be().default(!0)
}).strict();
function it(t) {
  return Object.freeze(Ii.parse(t));
}
const sa = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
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
    defaultParams: it({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), Sr = new Map(sa.map((t) => [t.id, t]));
function ll() {
  return sa;
}
function _r(t) {
  return Sr.get(t) ?? sa[0];
}
function lt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function _n(t, e, n, a) {
  const i = lt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function wr(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = lt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            _n(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && _n(a, (l * t + p) * 4, i.color, o);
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
          const p = Math.max(0, Math.floor(u + m * s)), f = Math.min(
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), g = l % 3, h = Math.max(0, Math.floor(i.y - c + g)), T = Math.min(e, Math.ceil(i.y));
          for (let x = h; x < T; x++)
            for (let b = p; b < f; b++)
              (b - p + (x - h) + l) % 5 !== 0 && _n(a, (x * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Tr(t) {
  const e = xr.parse(t.templateId), n = _r(e), a = Ii.parse({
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
  }, m = uo({ autoplay: !1 });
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
  const l = ve(a.accentColor), p = ve(a.textColor), f = ve(a.backdropColor), g = i / 480, h = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(T) {
      const x = Number.isFinite(T) ? Math.max(0, Math.min(a.durationSec, T)) : 0, b = Math.round(x * 1e3);
      m.seek(b);
      const I = lt(u.intro), _ = lt(u.subIntro), R = lt(u.slideOffset), S = lt(u.barProgress), w = Math.max(0, Math.round(u.kpiCurrent)), E = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, O = lt(u.wipeSweep), L = Math.max(0, u.wordCursor), M = lt(u.outroOpacity), v = [];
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
          const F = Math.round(i * 0.48 * I);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: I * M
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - F) / 2),
            y: Math.round(o * 0.53),
            width: F,
            height: Math.max(3, Math.round(4 * h)),
            color: l,
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + R * 22 * h),
            fontSize: Math.max(12, Math.round(28 * h)),
            color: p,
            opacity: I * M,
            align: "center"
          }), a.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * h)),
            color: l,
            opacity: _ * M,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const F = Math.round(24 * g - R * 40 * g), k = Math.round(o * 0.72), A = Math.round(i * 0.56 * Math.max(0.2, I)), y = Math.round(o * 0.2);
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: F,
            y: k,
            width: A,
            height: y,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: I * M
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: F,
            y: k,
            width: Math.max(4, Math.round(6 * g)),
            height: y,
            color: l,
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "glt_name",
            text: a.title,
            x: F + Math.round(16 * g),
            y: k + Math.round(y * 0.48),
            fontSize: Math.max(10, Math.round(16 * h)),
            color: p,
            opacity: I * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            text: a.subtitle,
            x: F + Math.round(16 * g),
            y: k + Math.round(y * 0.8),
            fontSize: Math.max(8, Math.round(10 * h)),
            color: l,
            opacity: _ * M,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const F = Math.round(a.anchorX * i), k = Math.round(a.anchorY * o);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: F,
            cy: k,
            radius: Math.max(5, 13 * h * E),
            color: l,
            opacity: 0.35 * I * M
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: F,
            cy: k,
            radius: Math.max(3, 5 * h),
            color: l,
            opacity: I * M
          });
          const A = Math.round(32 * g * I);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: F + Math.round(5 * g),
            y: k - Math.max(1, Math.round(1 * h)),
            width: A,
            height: Math.max(2, Math.round(2 * h)),
            color: l,
            opacity: I * M
          });
          const y = Math.min(i - Math.round(i * 0.4), F + A + Math.round(6 * g)), C = Math.max(8, k - Math.round(24 * h));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: y,
            y: C,
            width: Math.round(i * 0.38 * Math.max(0.25, I)),
            height: Math.round(48 * h),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: y + Math.round(10 * g),
            y: C + Math.round(16 * h),
            fontSize: Math.max(7, Math.round(9 * h)),
            color: l,
            opacity: I * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: y + Math.round(10 * g),
            y: C + Math.round(36 * h),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: _ * M,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const F = Math.round(i * 0.08), k = Math.round(o * 0.14), A = Math.round(i * 0.44), y = Math.round(o * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: F,
            y: k,
            width: A,
            height: y,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${w}${a.kpiSuffix}`,
            x: F + Math.round(16 * g),
            y: k + Math.round(y * 0.46),
            fontSize: Math.max(14, Math.round(28 * h)),
            color: l,
            opacity: I * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: F + Math.round(16 * g),
            y: k + Math.round(y * 0.68),
            fontSize: Math.max(8, Math.round(11 * h)),
            color: p,
            opacity: _ * M,
            align: "left"
          });
          const C = A - Math.round(32 * g), $ = k + Math.round(y * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: F + Math.round(16 * g),
            y: $,
            width: C,
            height: Math.max(4, Math.round(7 * h)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: I * M
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: F + Math.round(16 * g),
            y: $,
            width: Math.max(2, Math.round(C * S)),
            height: Math.max(4, Math.round(7 * h)),
            color: l,
            opacity: I * M
          });
          break;
        }
        case "social_hook_badge": {
          const F = Math.round(i * 0.64 * Math.max(0.3, I)), k = Math.round(34 * h), A = Math.round((i - F) / 2), y = Math.round(18 * h - R * 28 * h);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x: A,
            y,
            width: F,
            height: k,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: I * M
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: A + Math.round(6 * g),
            y: y + Math.round(6 * h),
            width: Math.round(42 * g),
            height: k - Math.round(12 * h),
            color: l,
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: A + Math.round(27 * g),
            y: y + Math.round(k * 0.66),
            fontSize: Math.max(7, Math.round(10 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: I * M,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: A + Math.round(58 * g),
            y: y + Math.round(k * 0.66),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: _ * M,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const F = Math.round(i * 0.22), k = Math.round(O * (i + F) - F);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, k - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * M
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x: k,
            y: 0,
            width: F,
            height: o,
            color: l,
            opacity: M
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: Math.sin(O * Math.PI) * M,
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
            radius: Math.max(8, 22 * h * I),
            color: l,
            opacity: I * M
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: I * M,
            align: "center"
          });
          const F = Math.round(i * 0.36), k = Math.round(30 * h);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - F) / 2),
            y: Math.round(o * 0.64),
            width: F,
            height: k,
            color: l,
            opacity: _ * M
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + k * 0.68),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: _ * M,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const F = a.captionWords, k = Math.min(F.length - 1, Math.floor(L)), A = Math.round(i * 0.82), y = Math.round(42 * h), C = Math.round((i - A) / 2), $ = Math.round(o * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: C,
            y: $,
            width: A,
            height: y,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: I * M
          });
          const D = A / F.length;
          for (let N = 0; N < F.length; N++) {
            const z = N === k, q = C + D * (N + 0.5);
            z && v.push({
              kind: "rect",
              id: `bch_hi_${N}`,
              x: Math.round(C + D * N + 4 * g),
              y: $ + Math.round(5 * h),
              width: Math.max(8, Math.round(D - 8 * g)),
              height: y - Math.round(10 * h),
              color: l,
              opacity: M
            }), v.push({
              kind: "text",
              id: `bch_w_${N}`,
              text: F[N],
              x: q,
              y: $ + Math.round(y * 0.68),
              fontSize: Math.max(9, Math.round((z ? 16 : 13) * h)),
              color: z ? { r: 12, g: 14, b: 19, a: 255 } : p,
              opacity: (z ? 1 : 0.75) * M,
              align: "center"
            });
          }
          break;
        }
      }
      const P = wr(i, o, v);
      return Object.freeze({
        templateId: e,
        engine: "animejs-v4",
        timeSec: x,
        durationSec: a.durationSec,
        progress: a.durationSec > 0 ? x / a.durationSec : 1,
        width: i,
        height: o,
        alphaMode: "straight",
        params: a,
        animState: Object.freeze({
          intro: I,
          subIntro: _,
          slideOffset: R,
          barProgress: S,
          kpiCurrent: w,
          pulseScale: E,
          wipeSweep: O,
          wordCursor: L,
          outroOpacity: M
        }),
        drawOps: Object.freeze(v),
        rgba: P
      });
    }
  };
}
function dl(t) {
  return Tr({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function Kt(t) {
  return Object.freeze(_t.parse(t));
}
const ca = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      qt.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: Kt({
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
    paramsSchema: _t
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      qt.parse({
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
    defaultScene: Kt({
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
    paramsSchema: _t
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      qt.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: Kt({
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
    paramsSchema: _t
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      qt.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: Kt({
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
    paramsSchema: _t
  })
]), Er = new Map(
  ca.map((t) => [t.id, t])
);
function ul() {
  return ca;
}
function ml(t) {
  return Er.get(t) ?? ca[0];
}
function hn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Ar(t) {
  const e = hn(t);
  return 1 - Math.pow(1 - e, 3);
}
function wn(t, e, n, a) {
  const i = hn(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Mi(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = hn(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            wn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && wn(a, (l * t + p) * 4, i.color, o);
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
          const p = Math.max(0, Math.floor(u + m * s)), f = Math.min(
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), g = l % 3, h = Math.max(0, Math.floor(i.y - c + g)), T = Math.min(e, Math.ceil(i.y));
          for (let x = h; x < T; x++)
            for (let b = p; b < f; b++)
              (b - p + (x - h) + l) % 5 !== 0 && wn(a, (x * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function fl(t) {
  const e = _t.parse(t.scene), n = Math.max(64, Math.min(3840, Math.round(t.width))), a = Math.max(64, Math.min(2160, Math.round(t.height))), i = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), o = hn(i / e.durationSec), r = 0.35 + 0.65 * Ar(Math.min(1, o * 2.2)), s = ve(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), c = { r: 248, g: 250, b: 252, a: 255 }, d = { r: 15, g: 23, b: 42, a: 218 }, u = e.cameraOrbitDeg * (o - 0.5) * 1.4 * Math.PI / 180, m = Math.sin(u) * n * 0.08, l = 0.88 + 0.12 * Math.cos(u) * (45 / e.fov), p = [], f = e.postprocessing;
  if (f.godRays.enabled || f.bloom.enabled) {
    const R = Math.min(n, a) * (0.24 + 0.1 * r), S = Math.min(
      0.55,
      (f.bloom.enabled ? f.bloom.intensity * 0.14 : 0) + (f.godRays.enabled ? f.godRays.exposure * 0.25 : 0)
    );
    p.push({
      id: "m3d_glow",
      kind: "circle",
      cx: n * 0.5 + m * 0.6,
      cy: a * 0.44,
      radius: R,
      color: s,
      opacity: S * r
    });
  }
  const g = n * 0.68 * l, h = a * 0.42 * l, T = n * 0.5 - g / 2 + m, x = a * 0.5 - h / 2 + (1 - r) * a * 0.08;
  if (p.push({
    id: "m3d_shadow",
    kind: "rect",
    x: T - m * 0.22 + 8,
    y: x + 10,
    width: g,
    height: h,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: r * 0.85
  }), p.push({
    id: "m3d_card",
    kind: "rect",
    x: T,
    y: x,
    width: g,
    height: h,
    cornerRadius: 12,
    color: d,
    opacity: r * 0.92
  }), p.push({
    id: "m3d_rail",
    kind: "rect",
    x: T,
    y: x,
    width: Math.max(8, g * r),
    height: Math.max(4, Math.round(a * 0.016)),
    cornerRadius: 3,
    color: s,
    opacity: r
  }), e.presetId === "product_showcase_orbit_dof")
    for (let S = 0; S < 3; S++) {
      const w = u + S * Math.PI * 2 / 3;
      p.push({
        id: `m3d_orbit_${S}`,
        kind: "circle",
        cx: n * 0.5 + Math.cos(w) * g * 0.44,
        cy: a * 0.5 + Math.sin(w) * h * 0.28,
        radius: Math.max(6, Math.round(a * (f.depthOfField.enabled ? 0.036 : 0.022))),
        color: s,
        opacity: r * (f.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const R = [0.42, 0.65, 0.82, 0.96], S = g * 0.04, w = g * 0.44 / R.length, E = x + h - a * 0.04;
    for (let O = 0; O < R.length; O++) {
      const L = h * 0.34 * R[O] * r;
      p.push({
        id: `m3d_bar_${O}`,
        kind: "rect",
        x: T + g * 0.5 + O * (w + S * 0.4),
        y: E - L,
        width: w,
        height: L,
        cornerRadius: 4,
        color: s,
        opacity: 0.88 * r
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && f.glitch.enabled) {
    const R = Math.round(Math.sin(o * Math.PI * 10) * n * 0.02 * f.glitch.intensity);
    p.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: T + R,
      y: x + h * 0.3,
      width: g * 0.86,
      height: Math.max(3, Math.round(a * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: r * 0.75
    }), p.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: T - R,
      y: x + h * 0.68,
      width: g * 0.72,
      height: Math.max(3, Math.round(a * 0.016)),
      color: { r: 34, g: 211, b: 238, a: 210 },
      opacity: r * 0.75
    });
  }
  const b = Math.max(14, Math.round(a * 0.088 * e.fontScale)), I = Math.max(10, Math.round(a * 0.042 * e.fontScale));
  if (p.push({
    id: "m3d_headline",
    kind: "text",
    text: e.headline,
    x: n * 0.5 + m,
    y: x + h * 0.48,
    fontSize: b,
    color: c,
    opacity: r,
    align: "center"
  }), e.subtitle.length > 0 && p.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: n * 0.5 + m,
    y: x + h * 0.72,
    fontSize: I,
    color: s,
    opacity: r * 0.92,
    align: "center"
  }), f.vignette.enabled && f.vignette.darkness > 0.01) {
    const R = Math.max(6, Math.round(a * 0.05 * f.vignette.darkness));
    p.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: n,
      height: R,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * f.vignette.darkness) },
      opacity: 1
    }), p.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: a - R,
      width: n,
      height: R,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * f.vignette.darkness) },
      opacity: 1
    });
  }
  const _ = Mi(n, a, p);
  if (f.noise.enabled && f.noise.opacity > 5e-3) {
    const R = Math.round(28 * f.noise.opacity), S = Math.round(i * 60) * 7919 + 17;
    for (let w = 0; w < _.length; w += 4) {
      if ((_[w + 3] ?? 0) === 0) continue;
      const O = w * 2654435761 + S >>> 24 & 255, L = Math.round((O / 255 - 0.5) * R);
      _[w] = Math.max(0, Math.min(255, (_[w] ?? 0) + L)), _[w + 1] = Math.max(0, Math.min(255, (_[w + 1] ?? 0) + L)), _[w + 2] = Math.max(0, Math.min(255, (_[w + 2] ?? 0) + L));
    }
  }
  return {
    presetId: e.presetId,
    scene: e,
    timeSec: i,
    progress: o,
    width: n,
    height: a,
    alphaMode: "straight",
    engine: "ae-bridge-3d-fallback",
    drawOps: p,
    rgba: _
  };
}
function Zt(t) {
  return Object.freeze(wt.parse(t));
}
const la = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: Zt({
      title: "AI 智能分镜卡点",
      subtitle: "120 BPM · 节拍自动对齐",
      accentColor: "#38BDF8",
      secondaryColor: "#A78BFA",
      bpm: 120,
      beatTimesSec: [0, 0.5, 1, 1.5, 2, 2.5],
      steps: ["识别重拍", "切点吸附", "字幕同步", "一键成片"],
      durationSec: 3
    }),
    paramsSchema: wt
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: Zt({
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
    paramsSchema: wt
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: Zt({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#A78BFA",
      secondaryColor: "#38BDF8",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: wt
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: Zt({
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
    paramsSchema: wt
  })
]), Cr = new Map(la.map((t) => [t.id, t]));
function pl() {
  return la;
}
function Rr(t) {
  return Cr.get(t) ?? la[0];
}
function Tn(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function Or(t, e, n) {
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
function St(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function zn(t) {
  const e = St(t);
  return 1 - Math.pow(1 - e, 3);
}
function* En(t, e, n, a = zn) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function hl(t) {
  const e = Xi.parse(t.templateId), n = Rr(e), a = wt.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Math.max(64, Math.min(3840, Math.round(t.width))), o = Math.max(64, Math.min(2160, Math.round(t.height))), r = Math.max(12, Math.min(120, Math.round(t.fps ?? 30))), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), d = St(s / a.durationSec), u = Or(s, a.bpm, a.beatTimesSec), m = Tn(0), l = Tn(0), p = Tn(0);
  function* f() {
    yield* En(
      a.durationSec * 0.28,
      r,
      (P) => m(P)
    ), yield* En(
      a.durationSec * 0.44,
      r,
      (P) => l(P)
    ), yield* En(
      a.durationSec * 0.28,
      r,
      (P) => p(P)
    );
  }
  const g = f();
  for (let P = 0; P <= c && !g.next().done; P++)
    ;
  const h = m(), T = l(), x = p(), b = ve(a.accentColor, { r: 56, g: 189, b: 248, a: 255 }), I = ve(a.secondaryColor, {
    r: 167,
    g: 139,
    b: 250,
    a: 255
  }), _ = ve(a.textColor, { r: 248, g: 250, b: 252, a: 255 }), R = { r: 15, g: 23, b: 42, a: 226 }, S = [];
  a.transparentBg || S.push({
    id: "mc_bg",
    kind: "rect",
    x: 0,
    y: 0,
    width: i,
    height: o,
    color: { r: 10, g: 14, b: 24, a: 255 },
    opacity: 1
  });
  const w = i * 0.08, E = o * 0.12, O = i - w * 2, L = o - E * 2, M = u * Math.min(i, o) * 0.012;
  if (S.push({
    id: "mc_card",
    kind: "rect",
    x: w - M,
    y: E - M * 0.5,
    width: O + M * 2,
    height: L + M,
    cornerRadius: 12,
    color: R,
    opacity: Math.max(0.15, h * 0.94)
  }), S.push({
    id: "mc_rail",
    kind: "rect",
    x: w,
    y: E,
    width: Math.max(8, O * St(0.15 + d * 0.85)),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: b,
    opacity: Math.max(0.25, h)
  }), S.push({
    id: "mc_title",
    kind: "text",
    text: a.title,
    x: w + O * 0.05,
    y: E + L * 0.22,
    fontSize: Math.max(14, Math.round(o * 0.068)),
    color: _,
    opacity: Math.max(0.2, h),
    align: "left"
  }), a.subtitle.length > 0 && S.push({
    id: "mc_subtitle",
    kind: "text",
    text: a.subtitle,
    x: w + O * 0.05,
    y: E + L * 0.33,
    fontSize: Math.max(10, Math.round(o * 0.036)),
    color: b,
    opacity: Math.max(0.2, h * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const P = a.steps.length, F = Math.min(
      P - 1,
      Math.floor(d * P)
    ), k = O * 0.03, A = (O * 0.9 - k * (P - 1)) / P, y = E + L * 0.48, C = L * 0.36;
    for (let $ = 0; $ < P; $++) {
      const D = $ === F, N = $ <= F, z = w + O * 0.05 + $ * (A + k);
      S.push({
        id: `mc_beat_box_${$}`,
        kind: "rect",
        x: z,
        y: y - (D ? u * 10 : 0),
        width: A,
        height: C,
        cornerRadius: 8,
        color: D ? b : N ? I : { r: 30, g: 41, b: 59, a: 210 },
        opacity: N ? Math.max(0.35, T) : 0.35
      }), S.push({
        id: `mc_beat_txt_${$}`,
        kind: "text",
        text: a.steps[$],
        x: z + A * 0.5,
        y: y + C * 0.58 - (D ? u * 10 : 0),
        fontSize: Math.max(10, Math.round(o * 0.038)),
        color: D ? { r: 10, g: 15, b: 28, a: 255 } : _,
        opacity: N ? 1 : 0.6,
        align: "center"
      });
    }
    S.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: w + O * 0.92,
      cy: E + L * 0.18,
      radius: Math.max(5, Math.round(o * (0.02 + u * 0.018))),
      color: b,
      opacity: 0.5 + u * 0.5
    });
  } else if (e === "animated_kpi_chart") {
    const P = a.series, F = Math.max(1, ...P.map((N) => N.value)), k = w + O * 0.06, A = O * 0.88, y = E + L * 0.84, C = L * 0.42, $ = A / P.length, D = Math.max(0.12, zn(St(d * 1.35)));
    for (let N = 0; N < P.length; N++) {
      const z = P[N], q = z.value / F, U = Math.max(8, C * q * D), W = Math.max(10, $ * 0.56), Y = k + N * $ + ($ - W) * 0.5;
      a.chartStyle === "bar" ? S.push({
        id: `mc_bar_${N}`,
        kind: "rect",
        x: Y,
        y: y - U,
        width: W,
        height: U,
        cornerRadius: 5,
        color: N === P.length - 1 ? b : I,
        opacity: 0.92
      }) : (S.push({
        id: `mc_pt_${N}`,
        kind: "circle",
        cx: Y + W * 0.5,
        cy: y - U,
        radius: Math.max(6, Math.round(o * 0.025)),
        color: b,
        opacity: 0.95
      }), S.push({
        id: `mc_stem_${N}`,
        kind: "rect",
        x: Y + W * 0.42,
        y: y - U,
        width: Math.max(3, W * 0.16),
        height: U,
        color: I,
        opacity: 0.5
      })), S.push({
        id: `mc_lbl_${N}`,
        kind: "text",
        text: `${z.label} ${Math.round(z.value * D)}`,
        x: Y + W * 0.5,
        y: y + Math.max(12, Math.round(o * 0.045)),
        fontSize: Math.max(9, Math.round(o * 0.032)),
        color: _,
        opacity: 0.9,
        align: "center"
      });
    }
  } else if (e === "workflow_step_flow") {
    const P = a.steps.length, F = w + O * 0.06, k = O * 0.88, A = Math.max(32, k / P * 0.72), y = P > 1 ? (k - A * P) / (P - 1) : 0, C = E + L * 0.5, $ = L * 0.28;
    for (let D = 0; D < P; D++) {
      const N = D / Math.max(1, P), z = zn(St((d - N * 0.65) * 2.2)), q = F + D * (A + y);
      D < P - 1 && S.push({
        id: `mc_wf_edge_${D}`,
        kind: "rect",
        x: q + A,
        y: C + $ * 0.45,
        width: Math.max(2, y * z),
        height: Math.max(3, Math.round(o * 0.014)),
        color: b,
        opacity: Math.max(0.2, z)
      }), S.push({
        id: `mc_wf_node_${D}`,
        kind: "rect",
        x: q,
        y: C,
        width: A,
        height: $,
        cornerRadius: 8,
        color: z > 0.5 ? b : { r: 30, g: 41, b: 59, a: 220 },
        opacity: Math.max(0.28, z)
      }), S.push({
        id: `mc_wf_txt_${D}`,
        kind: "text",
        text: `${D + 1}. ${a.steps[D]}`,
        x: q + A * 0.5,
        y: C + $ * 0.6,
        fontSize: Math.max(9, Math.round(o * 0.032)),
        color: z > 0.5 ? { r: 10, g: 15, b: 28, a: 255 } : _,
        opacity: Math.max(0.35, z),
        align: "center"
      });
    }
  } else {
    const P = w + O * 0.05, F = E + L * 0.42, k = O * 0.9, A = L * 0.48;
    S.push({
      id: "mc_term_bg",
      kind: "rect",
      x: P,
      y: F,
      width: k,
      height: A,
      cornerRadius: 8,
      color: { r: 7, g: 11, b: 20, a: 242 },
      opacity: Math.max(0.3, h)
    });
    const y = [
      { r: 248, g: 113, b: 113, a: 255 },
      { r: 251, g: 191, b: 36, a: 255 },
      { r: 52, g: 211, b: 153, a: 255 }
    ];
    for (let N = 0; N < 3; N++)
      S.push({
        id: `mc_term_dot_${N}`,
        kind: "circle",
        cx: P + 16 + N * 14,
        cy: F + 14,
        radius: 4,
        color: y[N],
        opacity: 0.95
      });
    const C = a.codeLines.reduce((N, z) => N + z.length, 0);
    let $ = Math.max(
      1,
      Math.round(C * St(0.15 + d * 0.95))
    );
    const D = Math.max(14, Math.round(A / Math.max(3, a.codeLines.length + 1)));
    for (let N = 0; N < a.codeLines.length; N++) {
      const z = a.codeLines[N];
      if ($ <= 0) break;
      const q = z.slice(0, $);
      $ -= z.length, S.push({
        id: `mc_term_line_${N}`,
        kind: "text",
        text: q,
        x: P + 16,
        y: F + 34 + N * D,
        fontSize: Math.max(10, Math.round(o * 0.032)),
        color: N === 0 ? b : I,
        opacity: 0.96,
        align: "left"
      });
    }
  }
  const v = Mi(i, o, S);
  return {
    templateId: e,
    timeSec: s,
    frameIndex: c,
    progress: d,
    beatPulse: u,
    width: i,
    height: o,
    alphaMode: "straight",
    engine: "ae-bridge-generator-fallback",
    params: a,
    signalSnapshot: {
      headerReveal: Number(h.toFixed(5)),
      bodyReveal: Number(T.toFixed(5)),
      highlightProgress: Number(x.toFixed(5)),
      beatPulse: u
    },
    drawOps: S,
    rgba: v
  };
}
function Aa(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const a = `${e}_${n}`;
  return t.add(a), a;
}
function Nr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const a of n.clips)
      for (const i of a.takes)
        e.add(i.id);
  return e;
}
function gl(t) {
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
  const r = xt.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = ne(e), d = ne(e);
  let u = null, m = null;
  for (const _ of d.tracks) {
    const R = _.clips.find((S) => S.id === n);
    if (R) {
      u = _.id, m = R;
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
  const l = Nr(d), p = m.takes.map(
    (_) => _.status === "active" ? { ..._, status: "candidate" } : { ..._ }
  );
  if (p.length === 0) {
    const _ = Aa(
      l,
      `take_${m.id}_original`
    );
    p.push({
      id: _,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: ne(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = Aa(
    l,
    t.renderTakeId ?? `take_ae_${r.compId}`
  ), g = t.renderTakeLabel ?? `AE Bridge (${r.executionMode}${r.isMock ? " · MOCK" : ""})`, h = {
    uri: r.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: r
    }
  }, T = {
    id: f,
    clipId: m.id,
    providerId: r.isMock ? "mock" : "comfyui",
    label: g,
    status: "active",
    mediaRef: ne(h),
    createdAt: r.renderedAt
  };
  p.push(T);
  const x = m.metadata ?? {}, b = x.originalMediaRef ?? ne(m.mediaRef);
  if (m.takes = p, m.activeTakeId = f, m.mediaRef = h, m.metadata = {
    ...x,
    originalMediaRef: b,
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
        proposedClip: ne(m),
        provenance: r
      }
    };
  if (!Number.isSafeInteger(d.revision + 1) || d.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${d.revision} cannot be safely incremented.`
    );
  d.revision = e.revision + 1, d.updatedAt = s;
  const I = na(d);
  return I.valid ? {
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
    message: `AE round-trip commit violated project invariants: ${I.issues.map((_) => `${_.code}@${_.path}: ${_.message}`).join("; ")}`
  };
}
const Ca = vt({
  id: "dcc.adobe.after-effects",
  version: ir,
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
function $r() {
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
function Pr(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class bl {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? $r, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? Pr(this.remoteNodeConfig.endpoint) : null, a = Ca.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = vt({
      ...Ca,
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
    )), Me(this.manifest.id, {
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
    const a = pi.parse(e.template), i = await this.discoverHostFn(), o = hr({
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
        throw new et(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new et(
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
        onProgress: (l, p) => {
          n.onProgress?.({
            progress: l,
            stage: "local_aerender",
            message: p,
            isMock: this.localRunner?.isMock
          });
        }
      }), m = xt.parse({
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
          throw new et(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = Ir(e.lottieDocument), g = {}, h = {};
        for (const [b, I] of Object.entries(c))
          typeof I == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(I.trim()) ? h[b] = I : g[b] = I);
        const T = Mr(f, u, {
          textOverrides: g,
          colorOverrides: h,
          width: e.width,
          height: e.height
        });
        n.onProgress?.({
          progress: 1,
          stage: "native_motion_webgpu",
          message: "Lottie frame evaluation complete",
          isMock: !1
        });
        const x = xt.parse({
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
          provenance: x,
          lottieFrame: T,
          isMock: !1,
          warnings: o.warnings
        });
      }
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : hi(a.id)?.id ?? "ovs_tpl_kinetic_title", l = yr({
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
      const p = xt.parse({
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
        provenance: p,
        nativeFrame: l,
        isMock: !1,
        warnings: o.warnings
      });
    }
    if (o.selectedMode === "remote_ae_node") {
      if (!this.remoteTransport)
        throw new et(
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
      const m = xt.parse({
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
    const d = xt.parse({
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
const Fe = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), ki = le({
  width: X().int().positive(),
  height: X().int().positive()
}), Dr = xe([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), xi = le({
  request: un,
  batchId: B().min(1).optional(),
  variantId: B().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: be().optional()
}), Vn = le({
  jobId: B().min(1),
  providerId: ta,
  modelName: B().min(1),
  assetUri: B().min(1),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1),
  mediaKind: xe(["video", "image", "generated"]),
  seed: X().int(),
  latencyMs: X().finite().nonnegative(),
  costEstimateUsd: X().finite().nonnegative(),
  resolution: ki,
  durationSeconds: X().finite().positive(),
  fps: X().finite().positive(),
  isMock: be(),
  executionMode: Dr,
  warnings: ce(B()).default([]),
  completedAt: B().min(1)
});
function jn() {
  return globalThis;
}
class Si {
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
function da(t) {
  const e = new Si();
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
function ua(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const a = Math.max(0, Math.floor(t));
  if (a === 0)
    return Promise.resolve();
  const i = jn(), o = i.setTimeout;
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
function Ye(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function ut(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return Ye(a) % 9e5 + 1e5;
}
function Ue(t, e) {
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
function Lr(t) {
  return `${t.width}x${t.height}`;
}
function Fr(t, e, n) {
  const a = new Si();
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
    const p = jn().setTimeout;
    typeof p == "function" && Number.isFinite(e) && e > 0 && (r = p(d, e));
  }
  const u = () => {
    r !== void 0 && (jn().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, m = (l) => a.signal.aborted ? (l.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((p, f) => {
    let g = !1;
    s = (h) => {
      g || (g = !0, f(h));
    }, l.then(
      (h) => {
        g || (g = !0, p(h));
      },
      (h) => {
        g || (g = !0, f(h));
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
function Jt(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return Ie(t, a);
}
function Ra(t, e) {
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
  const i = si(n);
  return i ? e.length > 0 && !Fn(n, e) ? {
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
class Ht {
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
    this.manifest = vt({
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
      return Me(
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
      return Me(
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
      return Me(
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
    const o = Ra(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid)
      return Me(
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
      return Me(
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
      return Me(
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
        return Me(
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
          return Me(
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
        const c = Math.max(0, this.nowFn() - n), d = Jt(
          s instanceof Error ? s.message : String(s),
          i.secretValues,
          this.descriptor.secretEnvVars
        );
        return Me(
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
    return Me(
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
    const a = xi.parse(e);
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
    const o = Ra(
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
      const l = this.readDeclaredSecret(m, n);
      l ? r[m] = l : s.push(m);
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
    const c = Object.values(r), d = this.buildRedactionContext(c);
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
        throw new G(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      const p = Math.max(0, this.nowFn() - u);
      if (!l.ok) {
        const g = Jt(
          l.bodyText,
          c,
          this.descriptor.secretEnvVars
        ).slice(0, 240);
        throw l.status === 401 || l.status === 403 ? new G(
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
        ) : l.status === 429 || l.status >= 500 ? new G(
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
        ) : new G(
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
      const f = Vn.parse(
        this.parseLiveHttpResponse(l, a.request, p)
      );
      return n.onProgress?.({
        progress: 1,
        stage: "completed",
        message: `${this.displayName} generation complete`,
        isMock: f.isMock
      }), f;
    } catch (m) {
      if (n.signal.aborted)
        throw new G(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      if (Ne(m))
        throw new G(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), p = Jt(
        l,
        c,
        this.descriptor.secretEnvVars
      );
      throw new G(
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
    }), this.mockLatencyMs > 0 && await ua(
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
    const i = ut(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = Ye(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Ue(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + Ye(o) % 750;
    return Vn.parse({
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
    const a = un.parse(e);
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
    }, s = da(n), c = {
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
    return c.promise = this.invoke({ request: a }, d).then((u) => {
      c.status !== "cancelled" && (c.output = u, c.status = "succeeded", c.progress = 1);
    }).catch((u) => {
      if (c.status === "cancelled" || Ne(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = Jt(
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
function Gt(t, e) {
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
function Ae(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function tt(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const Ur = {
  connectorId: Fe.veo,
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
  fallbackConnectorId: Fe.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class Br extends Ht {
  constructor(e = {}) {
    super(Ur, e);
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
    const i = Gt(e.bodyText, this.displayName), o = tt(i, ["seed"]) ?? ut("veo", n), r = Ae(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${Ye(`${n.prompt}|${o}`).toString(16)}`, s = Ae(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Ae(i, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: tt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ue(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const zr = {
  connectorId: Fe.kling,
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
  fallbackConnectorId: Fe.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class Vr extends Ht {
  constructor(e = {}) {
    super(zr, e);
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
    const i = Gt(e.bodyText, this.displayName), o = tt(i, ["seed"]) ?? ut("kling", n), r = Ae(i, ["task_id", "jobId", "id"]) ?? `kling_${Ye(`${n.prompt}|${o}`).toString(16)}`, s = Ae(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Ae(i, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: tt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ue(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const jr = {
  connectorId: Fe.runway,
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
  fallbackConnectorId: Fe.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class Hr extends Ht {
  constructor(e = {}) {
    super(jr, e);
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
    const i = Gt(e.bodyText, this.displayName), o = tt(i, ["seed"]) ?? ut("runway", n), r = Ae(i, ["id", "taskId", "jobId"]) ?? `runway_${Ye(`${n.prompt}|${o}`).toString(16)}`, s = Ae(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Ae(i, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: tt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ue(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Gr = {
  connectorId: Fe.flux,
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
  fallbackConnectorId: Fe.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class Wr extends Ht {
  constructor(e = {}) {
    super(Gr, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ue(e.aspectRatio, "flux");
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
    const i = Gt(e.bodyText, this.displayName), o = tt(i, ["seed"]) ?? ut("flux", n), r = Ae(i, ["id", "jobId"]) ?? `flux_${Ye(`${n.prompt}|${o}`).toString(16)}`, s = Ae(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Ae(i, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: tt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ue(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Xr = {
  connectorId: Fe.comfyui,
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
  fallbackConnectorId: Fe.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class qr extends Ht {
  constructor(e = {}) {
    super(Xr, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ue(e.aspectRatio, "comfyui");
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
          seed: ut("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = Gt(e.bodyText, this.displayName), o = tt(i, ["seed"]) ?? ut("comfyui", n), r = Ae(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${Ye(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Ae(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, d = Ae(i, ["thumbnailUri", "previewUri"]);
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
      resolution: Ue(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class Yr {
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
    }), this.manifest = vt({
      id: Fe.mock,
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
    return this.disposed ? Me(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? Me(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : Me(this.manifest.id, {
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
    const a = xi.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await ua(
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
    const r = ut(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = Ye(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + Ye(s) % 420);
    return Vn.parse({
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
      resolution: Ue(a.request.aspectRatio, "mock"),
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
    const a = un.parse(e);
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
    }, r = da(n), s = {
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
      if (s.status === "cancelled" || Ne(d) && d.code === "ABORTED") {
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
function Kr(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new Br({ ...e, ...t.veo }),
    kling: new Vr({ ...e, ...t.kling }),
    runway: new Hr({ ...e, ...t.runway }),
    flux: new Wr({ ...e, ...t.flux }),
    comfyui: new qr({ ...e, ...t.comfyui }),
    mock: new Yr({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function vl(t, e = {}) {
  const n = Kr(e);
  for (const a of Object.values(n))
    t.register(a);
  return n;
}
const Zr = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class Oa {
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
const Jr = /* @__PURE__ */ new Set([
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
]), Qr = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function es(t) {
  if (!Ne(t) || Jr.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && Qr.has(n));
  }
  return !1;
}
function Na(t) {
  return Math.round(t * 1e4) / 1e4;
}
const ts = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class yl {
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
      ...Fe,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new Oa(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...Zr,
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
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? ts[e] ?? 2, r = new Oa(o);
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
    const n = un.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = da(e.signal), d = c.controller;
    this.activeBatches.set(i, d);
    const u = [], m = (f) => {
      u.push(f);
      try {
        e.onEvent?.(f);
      } catch {
      }
    }, l = [], p = /* @__PURE__ */ new Map();
    for (const f of e.providers)
      for (let g = 0; g < a; g += 1) {
        const h = (p.get(f) ?? 0) + 1;
        p.set(f, h);
        const T = String(h).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${i}_${f}_${T}`,
          slotIndex: h - 1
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
      const g = (await Promise.allSettled(
        l.map(
          (M) => this.executeVariantSlot({
            batchId: i,
            slot: M,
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
      )).map((M, v) => {
        if (M.status === "fulfilled")
          return M.value;
        const P = l[v], F = Ie(
          M.reason instanceof Error ? M.reason.message : String(M.reason)
        );
        return {
          variant: {
            id: P.variantId,
            batchId: i,
            providerId: P.providerId,
            modelName: `${P.providerId}-unknown`,
            status: "failed",
            error: F,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: P.providerId,
          connectorId: this.connectorIdMap[P.providerId],
          isMock: P.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Ue(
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
      }), h = Math.max(0, this.nowFn() - r);
      let T = 0, x = 0, b = 0, I = 0, _ = 0, R = 0;
      const S = /* @__PURE__ */ new Map();
      for (const M of g) {
        const v = S.get(M.providerId) ?? {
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
        v.costSum += P, R += P, M.variant.status === "succeeded" ? (T += 1, v.succeeded += 1, M.isMock ? (I += 1, v.mockCount += 1) : _ += 1) : M.variant.status === "cancelled" ? (b += 1, v.cancelled += 1) : (x += 1, v.failed += 1), S.set(M.providerId, v);
      }
      const w = {};
      for (const [M, v] of S.entries())
        w[M] = Object.freeze({
          providerId: M,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: Na(v.costSum),
          mockCount: v.mockCount
        });
      const E = ns(
        T,
        x,
        b,
        d.signal.aborted
      ), O = qi.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: g.map((M) => M.variant),
        status: E,
        createdAt: o
      }), L = Object.freeze({
        totalDurationMs: h,
        totalEstimatedCostUsd: Na(R),
        succeededCount: T,
        failedCount: x,
        cancelledCount: b,
        mockCount: I,
        liveCount: _,
        perProvider: Object.freeze(w)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: E,
        totalDurationMs: h,
        totalEstimatedCostUsd: L.totalEstimatedCostUsd,
        succeededCount: T,
        failedCount: x,
        cancelledCount: b,
        mockCount: I,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: O,
        results: Object.freeze(g),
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
      retryPolicy: d,
      signal: u,
      emit: m
    } = e, l = a.providerId, p = this.connectorIdMap[l], f = this.resolveAdapter(l), g = f?.modelName ?? `${l}-default`, h = !!(r || f?.isMock || f?.manifest.isMock || l === "mock"), T = Ue(
      i.aspectRatio,
      l
    ), x = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: a.variantId,
      providerId: l,
      modelName: g,
      timestamp: new Date(x).toISOString()
    });
    const b = () => new G(
      "ABORTED",
      `Variant '${a.variantId}' (${l}) was cancelled`,
      { connectorId: p, retryable: !1 }
    );
    if (u.aborted)
      return this.buildCancelledRecord({
        batchId: n,
        variantId: a.variantId,
        providerId: l,
        connectorId: p,
        modelName: g,
        isMock: h,
        createdAt: o,
        latencyMs: 0,
        resolution: T,
        request: i,
        attempts: 0,
        emit: m
      });
    const I = this.getProviderSemaphore(l);
    let _ = !1, R = !1;
    try {
      await I.acquire(u, b), _ = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, b), R = !0);
      const S = Math.max(1, 1 + Math.floor(d.maxRetries));
      let w = 0, E;
      for (; w < S; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            connectorId: p,
            modelName: g,
            createdAt: o,
            latencyMs: Math.max(0, this.nowFn() - x),
            resolution: T,
            request: i,
            attempts: w,
            emit: m
          });
        w += 1;
        const F = this.nowFn(), k = h ? 0 : f?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          modelName: g,
          attempt: w,
          isMock: h,
          timestamp: new Date(F).toISOString()
        });
        try {
          const A = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, y = await this.invokeSingleProvider({
            providerId: l,
            connectorId: p,
            adapter: f,
            input: A,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (N) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: l,
                progress: N.progress,
                ...N.stage ? { stage: N.stage } : {},
                ...N.message ? { message: N.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - x),
                ...k !== void 0 ? { estimatedCostUsd: k } : {},
                isMock: N.isMock ?? h,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), C = Math.max(
            y.output.latencyMs,
            this.nowFn() - x
          ), $ = y.isMock || y.output.isMock, D = {
            id: a.variantId,
            batchId: n,
            providerId: l,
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
            providerId: l,
            modelName: D.modelName,
            latencyMs: C,
            costEstimateUsd: y.output.costEstimateUsd,
            seed: y.output.seed,
            isMock: $,
            fallbackUsed: y.fallbackUsed,
            assetUri: y.output.assetUri,
            attempts: w,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: D,
            providerId: l,
            connectorId: y.executedConnectorId,
            isMock: $,
            executionMode: y.output.executionMode,
            fallbackUsed: y.fallbackUsed,
            fallbackStrategyUsed: y.fallbackStrategyUsed,
            ...y.fallbackReason ? { fallbackReason: y.fallbackReason } : {},
            resolution: y.output.resolution,
            durationSeconds: y.output.durationSeconds,
            fps: y.output.fps,
            attempts: w,
            warnings: Object.freeze([
              ...y.warnings,
              ...y.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (A) {
          if (E = A, u.aborted || Ne(A) && A.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - x),
              resolution: T,
              request: i,
              attempts: w,
              emit: m
            });
          if (!(w < S && es(A)))
            break;
          const C = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, w - 1)
            )
          ), $ = Ie(
            A instanceof Error ? A.message : String(A)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            attempt: w,
            maxRetries: d.maxRetries,
            delayMs: C,
            reason: $,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await ua(C, u, b);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - x),
              resolution: T,
              request: i,
              attempts: w,
              emit: m
            });
          }
        }
      }
      const O = Math.max(0, this.nowFn() - x), L = Ne(E) ? E.code : "INVOCATION_FAILED", M = Ie(
        E instanceof Error ? E.message : String(E)
      ), v = Ne(E) ? [...E.remediationHints] : [], P = {
        id: a.variantId,
        batchId: n,
        providerId: l,
        modelName: g,
        status: "failed",
        latencyMs: O,
        error: M,
        createdAt: o,
        completedAt: new Date(this.nowFn()).toISOString()
      };
      return m({
        type: "variant_failed",
        batchId: n,
        variantId: a.variantId,
        providerId: l,
        modelName: g,
        latencyMs: O,
        errorCode: L,
        error: M,
        attempts: w,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: P,
        providerId: l,
        connectorId: p,
        isMock: h,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: T,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: w,
        errorCode: L,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (S) {
      if (u.aborted || Ne(S) && S.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          connectorId: p,
          modelName: g,
          isMock: h,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - x),
          resolution: T,
          request: i,
          attempts: 0,
          emit: m
        });
      throw S;
    } finally {
      R && this.globalSemaphore && this.globalSemaphore.release(), _ && I.release();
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
    const m = `direct_${a}_${this.nowFn()}`, l = Fr(
      c,
      s,
      (f) => new G(
        f === "aborted" ? "ABORTED" : "TIMEOUT",
        f === "aborted" ? `Direct invocation '${m}' on '${a}' was aborted by caller` : `Direct invocation '${m}' on '${a}' timed out after ${s}ms`,
        {
          connectorId: a,
          retryable: f === "timeout",
          details: { requestId: m, timeoutMs: s }
        }
      )
    ), p = {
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
        () => i.invoke(o, p)
      ), g = await l.raceAbort(f);
      return {
        output: g,
        executedConnectorId: i.manifest.id,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: i.isMock || i.manifest.isMock || g.isMock,
        warnings: []
      };
    } catch (f) {
      throw l.isParentAborted() ? new G(
        "ABORTED",
        `Direct invocation '${m}' on '${a}' was aborted by caller`,
        { connectorId: a, retryable: !1, cause: f }
      ) : l.isTimedOut() ? new G(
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
function ns(t, e, n, a) {
  return a && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const _i = le({
  takeId: B().min(1),
  batchId: B().min(1),
  variantId: B().min(1),
  providerId: ta,
  modelName: B().min(1),
  label: B().min(1),
  prompt: B().min(1),
  seed: X().int().nullable(),
  latencyMs: X().finite().nonnegative().nullable(),
  costEstimateUsd: X().finite().nonnegative().nullable(),
  resolution: ki,
  durationSeconds: X().finite().positive(),
  fps: X().finite().positive(),
  isMock: be(),
  assetUri: B().min(1).optional(),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1).optional(),
  score: X().min(0).max(1).optional(),
  createdAt: B().min(1)
});
function as(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Ue(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return _i.parse({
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
function Il(t, e, n = {}) {
  return as(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function Ml(t) {
  const e = _i.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = me(
    J(0, e.fps),
    Pt(e.durationSeconds, e.fps)
  );
  return Yi.parse({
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
        resolution: Lr(e.resolution),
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
const wi = "builtin.local-tts", is = "Samantha", os = "Tingting", rs = xe([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Ti = jt([Le(1), Le(2)]);
le({
  text: B().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: aa,
  outputPath: B().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: Ya.default(48e3),
  channels: Ti.default(2)
});
le({
  outputPath: B().min(1),
  sampleRateHz: Ya,
  channels: Ti,
  durationSeconds: X().finite().positive(),
  rmsDb: X().finite(),
  tier: Ka,
  connectorId: B().min(1),
  synthesisBackend: rs,
  isMock: Le(!1),
  voiceProfileId: B().min(1),
  voiceName: B().min(1),
  warnings: ce(B()).default([])
});
function ss(t) {
  return t.trim().toLowerCase().startsWith("zh") ? os : is;
}
function kl(t = {}) {
  const e = t.language ?? "en-US", n = ss(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = aa.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? wi,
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
function xl(t) {
  return Object.freeze(aa.parse(t));
}
const cs = -14, ls = -1, ds = 11;
le({
  input_i: X().finite(),
  input_tp: X().finite(),
  input_lra: X().finite(),
  input_thresh: X().finite(),
  target_offset: X().finite(),
  output_i: X().finite().optional(),
  output_tp: X().finite().optional(),
  output_lra: X().finite().optional(),
  output_thresh: X().finite().optional(),
  normalization_type: B().min(1).optional()
});
function Sl(t = cs, e = {}) {
  const n = Ki.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? ls,
    loudnessRangeLu: e.loudnessRangeLu ?? ds,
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
const us = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class _l {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? wi;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = vt({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...us],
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
const ms = 5, Ei = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), fs = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, ps = /^(?:javascript|vbscript):/i, hs = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function $a() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function ma(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || ps.test(e) ? !1 : e.startsWith("data:") ? hs.test(e) : e.startsWith("/") ? e.length > 1 : fs.test(e);
}
function gs(t) {
  return Ei.has(t);
}
class Ai extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function bs(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function Qt(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function fa(t, e, n = {}, a = {}) {
  const i = $a(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? ms, c = o ? t.map((x) => Zi.parse(x)) : t.map((x) => ({
    ...x,
    canonicalTraitTokens: x.canonicalTraitTokens ?? [],
    referenceUris: x.referenceUris ?? []
  })), d = o ? e.map((x) => Ji.parse(x)) : [...e], u = [], m = [];
  for (const x of d)
    x.enabled ? bs(x, n) || m.push(x.id) : u.push(x.id);
  const l = Qi(
    c,
    d,
    n
  ), p = [], f = [];
  for (const x of l.warnings)
    x.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...x }));
  for (const x of l.effectiveLocks) {
    const { lock: b, asset: I, assetId: _ } = x;
    if (!I) {
      p.push(
        Qt(
          "ASSET_REFERENCE_MISSING",
          "error",
          b.id,
          _,
          b.scope,
          `ConsistencyLock '${b.id}' references missing assetId '${_}'.`
        )
      );
      continue;
    }
    if (Ei.has(I.kind)) {
      if (I.referenceUris.filter(ma).length === 0) {
        const S = b.strength === "strict" && r ? "error" : "warning", w = Qt(
          "ASSET_REFERENCE_MISSING",
          S,
          b.id,
          I.id,
          b.scope,
          `Visual asset '${I.id}' (${I.kind}) has no usable referenceUris for ${b.strength} ConsistencyLock '${b.id}'.`
        );
        S === "error" ? p.push(w) : f.push(w);
      }
      continue;
    }
    if (I.kind === "brand_palette" && (!I.brandHexColors || I.brandHexColors.length === 0)) {
      const R = b.strength === "strict" ? "error" : "warning", S = Qt(
        "ASSET_REFERENCE_MISSING",
        R,
        b.id,
        I.id,
        b.scope,
        `Brand palette asset '${I.id}' has no brandHexColors defined for ${b.strength} ConsistencyLock '${b.id}'.`
      );
      R === "error" ? p.push(S) : f.push(S);
      continue;
    }
    if (I.kind === "lut_preset" && !I.lutId) {
      const R = b.strength === "strict" ? "error" : "warning", S = Qt(
        "ASSET_REFERENCE_MISSING",
        R,
        b.id,
        I.id,
        b.scope,
        `LUT preset asset '${I.id}' is missing lutId for ${b.strength} ConsistencyLock '${b.id}'.`
      );
      R === "error" ? p.push(S) : f.push(S);
    }
  }
  const g = Object.freeze(
    l.effectiveLocks.map(
      (x) => Object.freeze({
        assetId: x.assetId,
        lock: Dt(x.lock),
        asset: x.asset ? Dt(x.asset) : null,
        effectiveScope: x.effectiveScope,
        overriddenLockIds: Object.freeze([...x.overriddenLockIds])
      })
    )
  ), h = Math.max(0, $a() - i), T = Object.freeze([...p, ...f]);
  return Object.freeze({
    target: Dt(l.target),
    effectiveLocks: g,
    valid: p.length === 0,
    errors: Object.freeze(p),
    warnings: Object.freeze(f),
    issues: T,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: h,
    budgetMs: s,
    withinLatencyBudget: h <= s
  });
}
const vs = xe([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), ys = le({
  code: vs,
  message: B().min(1),
  lockIds: ce(B().min(1)),
  assetIds: ce(B().min(1)).optional(),
  providerId: B().min(1).optional()
}), Is = le({
  lutId: B().min(1).optional(),
  brandHexColors: ce(B().min(1)).optional()
});
le({
  appliedLockIds: ce(B().min(1)),
  visualReferenceLockIds: ce(B().min(1)).optional(),
  canonicalTraitTokens: ce(B().min(1)),
  promptConstraintBlock: B(),
  primaryReferenceUris: ce(B().min(1)),
  seedAnchor: X().int().optional(),
  framingAnchor: Za.optional(),
  paletteLutRef: Is.optional(),
  tier: Ka,
  warnings: ce(ys)
});
const Hn = {
  project: 1,
  track: 2,
  clip: 3
}, Pa = {
  guided: 1,
  strict: 2
};
function Ms(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = Hn[n.effectiveScope] - Hn[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = Pa[n.lock.strength] - Pa[e.lock.strength];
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
function gt(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function ks(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function xs(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function Ss(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function Ci(t, e = {}) {
  const n = xs(t) ? t : fa(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const M = Ss(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Ai(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      M
    );
  }
  const a = e.tier ?? "builtin_baseline", i = Ms(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const M of n.issues)
    l.push(
      gt({
        code: M.code,
        message: M.message,
        lockIds: [M.lockId],
        assetIds: [M.assetId]
      })
    );
  let p;
  const f = [];
  let g;
  const h = [];
  let T;
  const x = [], b = /* @__PURE__ */ new Set();
  let I = 0;
  for (const M of i) {
    const { lock: v, asset: P } = M;
    if (!P)
      continue;
    o.push(v.id);
    const F = P.referenceUris.map((y) => y.trim()).filter(ma);
    (gs(P.kind) || F.length > 0) && r.push(v.id), s.push(
      `${P.name} (${P.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const k = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), A = Hn[M.effectiveScope];
    for (const y of P.canonicalTraitTokens) {
      const C = y.trim();
      if (C.length === 0)
        continue;
      const $ = C.toLowerCase(), D = c.get($);
      D ? (k > D.score || k === D.score && A > D.scopeRank) && (D.token = C, D.score = k, D.scopeRank = A) : (c.set($, {
        token: C,
        score: k,
        scopeRank: A,
        order: I
      }), I += 1);
    }
    if (F.length > 0) {
      d.push(F[0]);
      for (let y = 1; y < F.length; y += 1)
        u.push(F[y]);
    }
    if (typeof P.seedAnchor == "number" && Number.isInteger(P.seedAnchor) && (f.push({
      lockId: v.id,
      assetId: P.id,
      value: P.seedAnchor
    }), p === void 0 && (p = P.seedAnchor)), P.framingAnchor !== void 0 && (h.push({
      lockId: v.id,
      assetId: P.id,
      value: P.framingAnchor
    }), g === void 0 && (g = P.framingAnchor)), P.lutId !== void 0 && T === void 0 && (T = P.lutId), P.brandHexColors)
      for (const y of P.brandHexColors) {
        const C = y.trim().toUpperCase();
        C.length > 0 && !b.has(C) && (b.add(C), x.push(C));
      }
  }
  const _ = new Set(f.map((M) => M.value));
  _.size > 1 && p !== void 0 && l.push(
    gt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[..._].join(", ")}); selected highest-priority seedAnchor ${p}.`,
      lockIds: f.map((M) => M.lockId),
      assetIds: f.map((M) => M.assetId)
    })
  );
  const R = new Set(h.map((M) => M.value));
  R.size > 1 && g !== void 0 && l.push(
    gt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...R].join(", ")}); selected highest-priority framingAnchor '${g}'.`,
      lockIds: h.map((M) => M.lockId),
      assetIds: h.map((M) => M.assetId)
    })
  );
  const S = [];
  for (const M of [...d, ...u])
    m.has(M) || (m.add(M), S.push(M));
  const w = [...c.values()].sort((M, v) => v.score !== M.score ? v.score - M.score : v.scopeRank !== M.scopeRank ? v.scopeRank - M.scopeRank : M.order - v.order).map((M) => M.token), E = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? w.slice(0, e.maxTraitTokens) : w, O = T !== void 0 || x.length > 0 ? Object.freeze({
    ...T !== void 0 ? { lutId: T } : {},
    ...x.length > 0 ? { brandHexColors: Object.freeze(x) } : {}
  }) : void 0, L = ks({
    assetSummaries: s,
    canonicalTraitTokens: E,
    framingAnchor: g,
    paletteLutRef: O,
    seedAnchor: p
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(E),
    promptConstraintBlock: L,
    primaryReferenceUris: Object.freeze(S),
    ...p !== void 0 ? { seedAnchor: p } : {},
    ...g !== void 0 ? { framingAnchor: g } : {},
    ...O !== void 0 ? { paletteLutRef: O } : {},
    tier: a,
    warnings: Object.freeze(l)
  });
}
function _s(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(gt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    gt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, p = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && r.push(
      gt({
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
      referenceImageUris: Object.freeze(p),
      ...p[0] !== void 0 ? { referenceImageUri: p[0] } : {},
      ...c !== void 0 ? { seed: c } : {},
      ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: Dt(t.paletteLutRef) } : {},
      appliedLockIds: Object.freeze([...t.appliedLockIds]),
      ignoredLockIds: Object.freeze([]),
      referenceImagesApplied: p.length > 0,
      tier: t.tier,
      warnings: Object.freeze(r)
    });
  }
  const d = t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? [...t.visualReferenceLockIds] : t.primaryReferenceUris.length > 0 ? [...t.appliedLockIds] : [], u = new Set(d), m = t.appliedLockIds.filter(
    (l) => !u.has(l)
  );
  return (d.length > 0 || t.primaryReferenceUris.length > 0) && r.push(
    gt({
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: Dt(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(r)
  });
}
const ws = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), Ts = "builtin.ovs.consistency.reference-pack", Es = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class As {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = vt({
      id: e.id ?? Ts,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...ws],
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
    const a = fa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = Ci(a, {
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
function Cs(t, e) {
  for (const n of e)
    if (Es.test(n.mcpToolName))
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
function Rs(t) {
  if (t.headlessOnly !== !0)
    throw new G(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = Bo.parse(t);
    Cs(e.id, e.toolBindings);
  }
}
function Os(t) {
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
function Gn(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ri(t) {
  return Gn(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function Ns(t, e) {
  const n = Ri(e) ? e.structuredContent : e;
  if (!Gn(n))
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
        const g = f.trim();
        g.length > 0 && !a.has(g.toLowerCase()) && (a.add(g.toLowerCase()), i.push(g));
      }
  }
  const r = /* @__PURE__ */ new Set(), s = [], c = n.enhancedReferenceUris ?? n.primaryReferenceUris;
  if (Array.isArray(c))
    for (const f of c)
      typeof f == "string" && ma(f) && !r.has(f.trim()) && (r.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    r.has(f) || (r.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = Za.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
  let p = t.paletteLutRef;
  if (Gn(n.paletteLutRef)) {
    const f = n.paletteLutRef, g = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, h = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (T) => typeof T == "string" && T.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (g !== void 0 || h && h.length > 0) && (p = Object.freeze({
      ...g !== void 0 ? { lutId: g } : {},
      ...h && h.length > 0 ? { brandHexColors: Object.freeze([...h]) } : {}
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
    ...p !== void 0 ? { paletteLutRef: p } : {},
    tier: "external_enhanced",
    warnings: t.warnings
  });
}
class wl {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Zo(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new As(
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
    return In(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await In(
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
      notice: Lt
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: Lt,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = fa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Ai(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? Os(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await In(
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
    if (Rs(r.manifest), o.tier === "builtin_baseline") {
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
        notice: o.notice ?? Lt,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = Ci(n, {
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
      if (Ri(d.output) && d.output.isError)
        throw new G(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${o.selectedConnectorId}' returned isError=true`,
          { connectorId: o.selectedConnectorId, retryable: !0 }
        );
      const u = Ns(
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
      if (Ne(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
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
    const o = await this.compile(e), r = _s(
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
const $s = /* @__PURE__ */ new Set([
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
function Oe(t) {
  return JSON.parse(JSON.stringify(t));
}
function Tt(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function bt(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: Tt(t.startTime),
    duration: Tt(t.duration)
  };
}
function Ps(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if ($s.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const a = n[1], i = Number.parseInt(a.slice(0, 2), 16), o = Number.parseInt(a.slice(2, 4), 16), r = Number.parseInt(a.slice(4, 6), 16);
  return i > 210 && o > 210 && r > 210 ? "WHITE" : i < 45 && o < 45 && r < 45 ? "BLACK" : i >= 200 && o >= 160 && r < 100 ? "YELLOW" : i >= 200 && o >= 90 && o < 160 && r < 90 ? "ORANGE" : i >= 180 && o < 110 && r < 110 ? "RED" : i >= 180 && r >= 160 && o < 130 ? "MAGENTA" : r >= 160 && i >= 120 && o < 160 ? "PURPLE" : o >= 160 && r >= 160 && i < 140 ? "CYAN" : o >= 150 && i < 140 && r < 160 ? "GREEN" : r >= 160 && i < 120 ? "BLUE" : "PINK";
}
function Da(t, e) {
  const n = t.availableRange ? bt(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = Oe(t.metadata)), t.kind === "missing" ? {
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
function Oi(t) {
  const e = t.duration ?? J(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = Oe(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: Ps(t.color),
    marked_range: bt(me(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function Ds(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: bt(
      me(t.time, J(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: Oe(t)
      }
    }
  };
}
function Ls(t, e) {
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
function Fs(t) {
  return t === "audio" ? "Audio" : "Video";
}
function Us(t, e, n, a, i) {
  const o = Da(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((p) => Oe(p)) : t.takes.filter((p) => p.id === t.activeTakeId).map((p) => Oe(p));
  for (const p of s)
    r[p.id] = Da(p.mediaRef, p.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = Ls(c, n), u = [];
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
    for (const p of t.markers)
      m.push(Oi(p));
    for (const p of t.beatMarkers)
      m.push(Ds(p));
  }
  const l = {
    clipId: t.id,
    timelineStart: Tt(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((p) => ({
      ...Oe(p),
      range: bt(p.range)
    })),
    beatMarkers: t.beatMarkers.map((p) => ({
      ...Oe(p),
      time: Tt(p.time)
    }))
  };
  return i && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = Oe(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = Oe(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: bt(t.sourceRange),
    media_reference: o,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: r,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function Bs(t, e, n, a, i, o) {
  const r = t.clips.map((m, l) => ({ clip: m, index: l }));
  r.sort((m, l) => {
    const p = Q(m.clip.timelineStart, l.clip.timelineStart);
    return p !== 0 ? p : m.index - l.index;
  });
  const s = [];
  let c = J(0, e);
  for (const { clip: m } of r) {
    const l = Q(m.timelineStart, c);
    let p = !1;
    if (l > 0) {
      const g = ke(m.timelineStart, c);
      g.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: bt(
          me(J(0, g.rate), g)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: Tt(c)
          }
        }
      });
    } else l < 0 && (p = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      Us(m, n, a, i, p)
    );
    const f = we(
      me(m.timelineStart, m.sourceRange.duration)
    );
    Q(f, c) > 0 && (c = f);
  }
  const d = i.includeMarkers ? t.markers.map((m) => Oi(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = Oe(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: Fs(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function Tl(t, e = {}) {
  const n = mn.parse(t), a = eo.parse({
    schemaVersion: e.schemaVersion,
    includeTakeCandidates: e.includeTakeCandidates,
    includeMarkers: e.includeMarkers,
    prettyPrint: e.prettyPrint
  }), i = e.embedLutData ?? !0, o = [], r = new Map(
    n.nodeGraphs.map((p) => [p.id, p])
  ), s = new Map(
    n.luts.map((p) => [p.id, p])
  ), c = [];
  for (const p of n.tracks)
    p.kind === "take-candidates" && !a.includeTakeCandidates || c.push(
      Bs(
        p,
        n.settings.fps,
        r,
        s,
        a,
        o
      )
    );
  const d = n.luts.map((p) => ({
    id: p.id,
    title: p.title,
    size: p.size,
    domainMin: [...p.domainMin],
    domainMax: [...p.domainMax],
    sidecarFile: `luts/${p.id}.cube`,
    ...i ? { data: [...p.data] } : {}
  })), u = {
    schemaVersion: n.schemaVersion,
    otioExportVersion: a.schemaVersion,
    projectId: n.id,
    projectRevision: n.revision,
    settings: Oe(n.settings),
    playhead: Tt(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: Oe(n.nodeGraphs),
    luts: d,
    generationBatches: a.includeTakeCandidates ? Oe(n.generationBatches) : [],
    exportManifests: Oe(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = bt(e.range));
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
function Be(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Wn(t, e, n) {
  if (!Be(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function ln(t, e, n, a) {
  if (!Be(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return a.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const i = Wn(
    t.start_time,
    `${e}.start_time`,
    a
  ), o = Wn(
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
function La(t, e, n) {
  if (!Be(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && ln(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function Fa(t, e, n) {
  if (!Be(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), ln(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function El(t) {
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
  if (!Be(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  }), n.global_start_time !== null && n.global_start_time !== void 0 && Wn(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!Be(c) || c.OTIO_SCHEMA !== "Stack.1")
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
      if (!Be(u) || u.OTIO_SCHEMA !== "Track.1") {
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
      const p = Be(u.metadata) ? u.metadata.ovs : void 0;
      if (Be(p) && p.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, g) => {
        r += 1, Fa(f, `${l}.markers[${g}]`, e);
      }), !Array.isArray(u.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${l}.children`,
          message: `Track.1 children must be an array at ${l}`
        });
        return;
      }
      u.children.forEach((f, g) => {
        const h = `${l}.children[${g}]`;
        if (!Be(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: h,
            message: `Expected Clip.2 or Gap.1 object at ${h}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, ln(
            f.source_range,
            `${h}.source_range`,
            !0,
            e
          ), La(
            f.media_reference,
            `${h}.media_reference`,
            e
          ), Be(f.media_references))
            for (const [T, x] of Object.entries(f.media_references))
              La(
                x,
                `${h}.media_references.${T}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((T, x) => {
            r += 1, Fa(T, `${h}.markers[${x}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (o += 1, ln(
          f.source_range,
          `${h}.source_range`,
          !1,
          e
        )) : e.push({
          code: "INVALID_SCHEMA",
          path: `${h}.OTIO_SCHEMA`,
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
function dn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function j(t, e) {
  return `${t}="${dn(e)}"`;
}
function pe(t) {
  const e = je(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function zs(t) {
  const e = je(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function Vs(t, e, n) {
  const a = je(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${i}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${i}` : t === 1280 && e === 720 ? `FFVideoFormat720p${i}` : `FFVideoFormat${t}x${e}p${i}`;
}
function js(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function Hs(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function Gs(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const a = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${a}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${a}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function Ua(t, e, n) {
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
function Ft(t, e, n) {
  const a = ke(n, e);
  return Ve(t, a);
}
function An(t, e, n, a, i, o) {
  const r = [], s = J(1, i);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = Ft(
      n,
      a,
      c.time
    ), m = [
      j("start", pe(u)),
      j("duration", pe(d)),
      j("value", c.name)
    ];
    c.note && m.push(j("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = Ft(
      n,
      a,
      c.time
    ), m = [
      j("start", pe(u)),
      j("duration", pe(s)),
      j("value", d),
      j("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Ws(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = J(0, t.range.startTime.rate), d = [
    j("lane", String(n)),
    j("name", t.id),
    j("offset", pe(e)),
    j("duration", pe(t.range.duration)),
    j("start", pe(c)),
    j("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${d.join(" ")}>`,
    `${i}  <text><text-style ${j("ref", a)}>${dn(s)}</text-style></text>`,
    `${i}  <text-style-def ${j("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${j("fontSize", String(o))} ${j("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function Cn(t, e) {
  for (const n of t)
    if (Q(e, n.start) >= 0 && Q(e, n.end) < 0)
      return n;
  return t[0];
}
function Xs(t, e) {
  let n = J(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = we(
          me(i.timelineStart, i.sourceRange.duration)
        );
        Q(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = we(r.range);
          Q(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Al(t, e = {}) {
  const n = mn.parse(t), a = to.parse({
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
      for (const C of y.clips)
        l += Math.max(1, C.takes.length);
      continue;
    }
    for (const C of y.clips)
      for (const $ of C.takes)
        ($.status !== "active" || $.id !== C.activeTakeId) && (l += 1);
    y.kind === "video" ? c.push(y) : y.kind === "audio" ? d.push(y) : y.kind === "subtitle" && u.push(y);
  }
  let p = 2;
  const f = "r1", g = /* @__PURE__ */ new Map(), h = (y, C, $) => {
    const D = Gs(
      y.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), N = `${D}|${C ? "V" : ""}${$ ? "A" : ""}`, z = g.get(N);
    if (z)
      return z.id;
    const q = `r${p++}`, U = y.mediaRef.availableRange ?? y.sourceRange, W = [
      j("id", q),
      j("name", y.name),
      j("uid", `ovs-${n.id}-${y.id}`),
      j("start", pe(U.startTime)),
      j("duration", pe(U.duration)),
      j("hasVideo", C ? "1" : "0"),
      j("hasAudio", $ ? "1" : "0")
    ];
    C && W.push(j("format", f)), $ && (W.push(j("audioSources", "1")), W.push(j("audioChannels", "2")), W.push(
      j("audioRate", String(n.settings.sampleRate))
    ));
    const Y = [
      `    <asset ${W.join(" ")}>`,
      `      <media-rep kind="original-media" ${j("src", D)}/>`,
      "    </asset>"
    ].join(`
`);
    return g.set(N, { id: q, xml: Y }), q;
  }, T = [
    ...c,
    ...d,
    ...u
  ], x = Xs(T, o), b = x.value > 0 ? x : J(Math.max(1, Math.round(o)), o), I = [];
  let _ = 0, R = 0, S = 0, w = 0, E = 0;
  const O = c[0];
  if (O && O.clips.length > 0) {
    const y = [...O.clips].sort(
      ($, D) => Q($.timelineStart, D.timelineStart)
    );
    let C = J(0, o);
    for (const $ of y) {
      if (Q($.timelineStart, C) > 0) {
        const z = ke($.timelineStart, C);
        z.value > 0 && (_ += 1, I.push({
          kind: "gap",
          start: C,
          end: $.timelineStart,
          duration: z,
          mediaStart: J(0, o),
          attachedLines: []
        }));
      }
      const D = h($, !0, !1), N = we(
        me($.timelineStart, $.sourceRange.duration)
      );
      R += 1, I.push({
        kind: "clip",
        start: $.timelineStart,
        end: N,
        duration: $.sourceRange.duration,
        mediaStart: $.sourceRange.startTime,
        clip: $,
        assetId: D,
        attachedLines: []
      }), Q(N, C) > 0 && (C = N);
    }
    if (Q(b, C) > 0) {
      const $ = ke(b, C);
      $.value > 0 && (_ += 1, I.push({
        kind: "gap",
        start: C,
        end: b,
        duration: $,
        mediaStart: J(0, o),
        attachedLines: []
      }));
    }
  } else
    _ += 1, I.push({
      kind: "gap",
      start: J(0, o),
      end: b,
      duration: b,
      mediaStart: J(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((y, C) => {
    const $ = C + 1, D = [...y.clips].sort(
      (N, z) => Q(N.timelineStart, z.timelineStart)
    );
    for (const N of D) {
      const z = h(N, !0, !1);
      R += 1;
      const q = Cn(I, N.timelineStart), U = Ft(
        q.mediaStart,
        q.start,
        N.timelineStart
      ), W = [
        j("ref", z),
        j("lane", String($)),
        j("offset", pe(U)),
        j("name", N.name),
        j("start", pe(N.sourceRange.startTime)),
        j("duration", pe(N.sourceRange.duration)),
        j("tcFormat", "NDF")
      ];
      (!N.enabled || y.muted) && W.push(j("enabled", "0"));
      const { note: Y, metadataEntries: oe } = Ua(N, r, s), he = An(
        N.markers,
        N.beatMarkers,
        N.sourceRange.startTime,
        N.timelineStart,
        o,
        "                "
      );
      w += he.count;
      const K = [];
      if (Y && K.push(`                <note>${dn(Y)}</note>`), K.push(...he.lines), oe.length > 0) {
        K.push("                <metadata>");
        for (const de of oe)
          K.push(
            `                  <md ${j("key", de.key)} ${j("value", de.value)}/>`
          );
        K.push("                </metadata>");
      }
      K.length === 0 ? q.attachedLines.push(`              <asset-clip ${W.join(" ")}/>`) : q.attachedLines.push(
        [
          `              <asset-clip ${W.join(" ")}>`,
          ...K,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((y, C) => {
    const $ = -(C + 1), D = `music.A${C + 1}`, N = [...y.clips].sort(
      (z, q) => Q(z.timelineStart, q.timelineStart)
    );
    for (const z of N) {
      const q = h(z, !1, !0);
      S += 1;
      const U = Cn(I, z.timelineStart), W = Ft(
        U.mediaStart,
        U.start,
        z.timelineStart
      ), Y = [
        j("ref", q),
        j("lane", String($)),
        j("offset", pe(W)),
        j("name", z.name),
        j("start", pe(z.sourceRange.startTime)),
        j("duration", pe(z.sourceRange.duration)),
        j("audioRole", D),
        j("tcFormat", "NDF")
      ];
      (!z.enabled || y.muted) && Y.push(j("enabled", "0"));
      const oe = An(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        o,
        "                "
      );
      w += oe.count, oe.lines.length === 0 ? U.attachedLines.push(`              <asset-clip ${Y.join(" ")}/>`) : U.attachedLines.push(
        [
          `              <asset-clip ${Y.join(" ")}>`,
          ...oe.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let y = 1;
    const C = Math.max(1, c.length);
    u.forEach(($, D) => {
      if ($.muted) {
        i.push(`Muted subtitle track "${$.id}" omitted from captions.`);
        return;
      }
      const N = C + D;
      for (const z of $.clips)
        if (z.enabled)
          for (const q of z.subtitleCues) {
            E += 1;
            const U = Cn(I, q.range.startTime), W = Ft(
              U.mediaStart,
              U.start,
              q.range.startTime
            ), Y = `ts${y++}`;
            U.attachedLines.push(
              Ws(q, W, N, Y, "              ")
            );
          }
    });
  }
  const L = [];
  for (const y of I) {
    if (y.kind === "gap") {
      const U = [
        j("name", "Gap"),
        j("offset", pe(y.start)),
        j("duration", pe(y.duration)),
        j("start", pe(y.mediaStart))
      ];
      y.attachedLines.length === 0 ? L.push(`            <gap ${U.join(" ")}/>`) : L.push(
        [
          `            <gap ${U.join(" ")}>`,
          ...y.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const C = y.clip, $ = [
      j("ref", y.assetId),
      j("offset", pe(C.timelineStart)),
      j("name", C.name),
      j("start", pe(C.sourceRange.startTime)),
      j("duration", pe(C.sourceRange.duration)),
      j("tcFormat", "NDF")
    ];
    (!C.enabled || O?.muted) && $.push(j("enabled", "0"));
    const { note: D, metadataEntries: N } = Ua(C, r, s), z = An(
      C.markers,
      C.beatMarkers,
      C.sourceRange.startTime,
      C.timelineStart,
      o,
      "              "
    );
    w += z.count;
    const q = [];
    if (D && q.push(`              <note>${dn(D)}</note>`), q.push(...y.attachedLines), q.push(...z.lines), N.length > 0) {
      q.push("              <metadata>");
      for (const U of N)
        q.push(
          `                <md ${j("key", U.key)} ${j("value", U.value)}/>`
        );
      q.push("              </metadata>");
    }
    q.length === 0 ? L.push(`            <asset-clip ${$.join(" ")}/>`) : L.push(
      [
        `            <asset-clip ${$.join(" ")}>`,
        ...q,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const v = [
    `    <format ${[
      j("id", f),
      j(
        "name",
        Vs(
          n.settings.width,
          n.settings.height,
          o
        )
      ),
      j("frameDuration", zs(o)),
      j("width", String(n.settings.width)),
      j("height", String(n.settings.height)),
      j(
        "colorSpace",
        js(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...g.values()].map((y) => y.xml)
  ], P = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), F = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, k = [
    j("format", f),
    j("duration", pe(b)),
    j("tcStart", pe(J(0, o))),
    j("tcFormat", "NDF"),
    j("audioLayout", "stereo"),
    j("audioRate", Hs(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${j("version", a.version)}>`,
      "  <resources>",
      ...v,
      "  </resources>",
      `  <library ${j("location", F)}>`,
      `    <event ${j("name", P)}>`,
      `      <project ${j("name", n.name)}>`,
      `        <sequence ${k.join(" ")}>`,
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
      resourceCount: 1 + g.size,
      committedVideoClips: R,
      committedAudioClips: S,
      subtitleCues: E,
      gapCount: _,
      markerCount: w,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: l
    },
    warnings: i
  };
}
const qs = /^(-?\d+)(?:\/([1-9]\d*))?s$/, Ys = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Ks(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function Ni(t, e, n) {
  for (let a = 0; a < t.length; a++)
    if (t[a] === "&" && !Ys.test(t.slice(a))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function Zs(t, e, n) {
  const a = {}, i = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let o = "", r = i.exec(t);
  for (; r !== null; ) {
    const d = r[1], u = r[2];
    d in a && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), Ni(u, `${e}/@${d}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), a[d] = Ks(u), o += r[0], r = i.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = o.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), a;
}
function Nt(t, e, n, a, i, o) {
  if (t === void 0) return;
  const r = qs.exec(t);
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
function Cl(t, e) {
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
    const b = d[1], I = d[2];
    if (I !== void 0)
      I.trim().length > 0 && Ni(I, `/${i.join("/")}`, n);
    else if (b !== void 0 && !(b.startsWith("<?") || b.startsWith("<!DOCTYPE") || b.startsWith("<!--")))
      if (b.startsWith("</")) {
        const _ = b.slice(2, -1).trim(), R = i.pop();
        R !== _ && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, R ?? ""].join("/")}`,
          message: `Mismatched closing tag </${_}>; expected </${R ?? "EOF"}>`
        });
      } else {
        const _ = b.endsWith("/>"), R = b.slice(1, _ ? -2 : -1).trim(), S = R.search(/\s/), w = S === -1 ? R : R.slice(0, S), E = S === -1 ? "" : R.slice(S + 1), O = i[i.length - 1] ?? null, L = `/${[...i, w].join("/")}`, M = Zs(E, L, n), v = {
          tagName: w,
          attrs: M,
          parentTag: O,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: L
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: L,
          message: "FCPXML document must have exactly one root element"
        }), r = v), o.push(v), _ || i.push(w);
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
  for (const b of u)
    o.some((I) => I.tagName === b) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${b}`,
      message: `Missing required FCPXML element <${b}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let f = 0, g = 0, h = 0, T = 0, x = 0;
  for (const b of o) {
    if (b.insideResources && (b.tagName === "format" || b.tagName === "asset" || b.tagName === "effect")) {
      const I = b.attrs.id;
      I ? m.has(I) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${b.path}/@id`,
        message: `Duplicate resource id "${I}" in <resources>`
      }) : (m.add(I), b.tagName === "format" && l.add(I), b.tagName === "asset" && p.add(I)) : n.push({
        code: "MALFORMED_XML",
        path: b.path,
        message: `Resource <${b.tagName}> is missing required id attribute`
      });
    }
    b.parentTag === "spine" && (f += 1), b.tagName === "asset-clip" && (g += 1), b.tagName === "gap" && (h += 1), b.tagName === "marker" && (T += 1), b.tagName === "caption" && (x += 1), Nt(
      b.attrs.frameDuration,
      "frameDuration",
      b.path,
      !1,
      !0,
      n
    ), Nt(
      b.attrs.duration,
      "duration",
      b.path,
      !1,
      b.tagName === "asset-clip" || b.tagName === "gap" || b.tagName === "caption",
      n
    ), Nt(
      b.attrs.offset,
      "offset",
      b.path,
      !1,
      !1,
      n
    ), Nt(
      b.attrs.start,
      "start",
      b.path,
      !0,
      !1,
      n
    ), Nt(
      b.attrs.tcStart,
      "tcStart",
      b.path,
      !1,
      !1,
      n
    );
    for (const [I, _] of Object.entries(b.attrs))
      (b.insideSpine || b.insideResources) && _.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${b.path}/@${I}`,
        message: `Forbidden take-candidates attribute value "${_}" leaked into FCPXML`
      });
  }
  for (const b of o) {
    if (b.tagName === "asset-clip") {
      const I = b.attrs.ref;
      (!I || !p.has(I)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${b.path}/@ref`,
        message: `<asset-clip ref="${String(I)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (b.tagName === "sequence" || b.tagName === "asset") {
      const I = b.attrs.format;
      I && !l.has(I) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${b.path}/@format`,
        message: `<${b.tagName} format="${I}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const b = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const w of e.tracks)
      if (w.kind !== "take-candidates")
        for (const E of w.clips)
          b.add(E.id), I.add(E.mediaRef.uri);
    const _ = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    for (const w of e.tracks)
      if (w.kind === "take-candidates")
        for (const E of w.clips) {
          b.has(E.id) || _.add(E.id), I.has(E.mediaRef.uri) || R.add(E.mediaRef.uri);
          for (const O of E.takes)
            I.has(O.mediaRef.uri) || R.add(O.mediaRef.uri);
        }
      else
        for (const E of w.clips)
          for (const O of E.takes)
            (O.status !== "active" || O.id !== E.activeTakeId) && !I.has(O.mediaRef.uri) && R.add(O.mediaRef.uri);
    const S = [...R].map(
      (w) => w.startsWith("ovs://") ? w.slice(6) : w
    );
    for (const w of o) {
      if (!w.insideSpine && !w.insideResources) continue;
      const E = w.attrs.uid ?? "", O = w.attrs.src ?? "", L = w.attrs.value ?? "";
      for (const M of _)
        (E.endsWith(`-${M}`) || L === M) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: w.path,
          message: `Unadopted take-candidate clip "${M}" leaked into FCPXML ${w.tagName}`
        });
      for (const M of S)
        M.length > 0 && O.includes(M) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${w.path}/@src`,
          message: `Unadopted candidate media "${M}" leaked into FCPXML <resources>`
        });
    }
  }
  return {
    valid: n.length === 0,
    issues: n,
    summary: {
      resourceIds: [...m],
      spineElementCount: f,
      assetClipCount: g,
      gapCount: h,
      markerCount: T,
      captionCount: x
    }
  };
}
const Js = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    Ja.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function Qs(t) {
  const n = ei(t).ffmpegXfadeName;
  if (!Js.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function ec(t) {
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
function tc(t) {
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
function nc(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function ac(t) {
  if (!t.startsWith("file://")) return null;
  let e = t.slice(7);
  if (e.startsWith("localhost/") && (e = e.slice(9)), !e.startsWith("/")) return null;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function en(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function ic(t) {
  const e = je(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function oc(t) {
  const e = je(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function Re(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function Mt(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function rc(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function sc(t, e, n) {
  let a;
  if (e)
    a = Te(e.duration);
  else {
    let i = J(0, t.settings.fps);
    for (const o of t.tracks)
      if (o.kind !== "take-candidates")
        for (const r of o.clips) {
          const s = we(
            me(r.timelineStart, r.sourceRange.duration)
          );
          Q(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Te(i) : 1;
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
function cc(t, e, n) {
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
function lc(t, e) {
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
function Rl(t, e = {}) {
  const n = mn.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return Qa.parse({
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
function Ol(t, e, n) {
  const a = mn.parse(t), i = Qa.parse(e), o = tc(n.outputDir), r = ec(i.outputFileName), s = nc(o, r), c = [];
  i.videoCodec === "prores_ks" && i.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${i.container}").`
  ), i.container === "mp4" && i.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: u } = cc(
    i,
    n,
    c
  ), m = sc(
    a,
    n.range,
    n.maxDurationSeconds
  ), l = 1 / i.fps, p = Re(m, l), f = ic(i.fps), g = oc(i.fps), h = a.settings.sampleRate, T = n.mediaPathMap ?? {}, x = n.commercialMotionOverlayMap ?? {}, b = n.syntheticPattern ?? "testsrc2", I = a.tracks.find((U) => U.kind === "video"), _ = I ? [...I.clips].filter((U) => U.enabled).sort((U, W) => Q(U.timelineStart, W.timelineStart)) : [], R = a.tracks.filter((U) => U.kind === "audio" && !U.muted).flatMap((U) => U.clips.filter((W) => W.enabled)).sort((U, W) => Q(U.timelineStart, W.timelineStart)), S = (U) => {
    if (U.mediaRef.kind === "missing") return null;
    const W = T[U.mediaRef.uri];
    if (W && W.trim().length > 0)
      return en(W.trim());
    const Y = ac(U.mediaRef.uri);
    return Y ? en(Y) : U.mediaRef.uri.startsWith("/") ? en(U.mediaRef.uri) : null;
  }, w = _.map((U) => ({
    clip: U,
    localPath: S(U)
  })), E = w.length > 0 && w.every((U) => U.localPath !== null), O = R.map((U) => ({
    clip: U,
    localPath: S(U)
  })), L = O.filter(
    (U) => U.localPath !== null
  ), M = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? M.push("-y") : M.push("-n");
  const v = [], P = [], F = [];
  let k = m, A = !1, y, C, $ = 0;
  const D = [], N = (U) => {
    const W = [];
    for (let Y = 0; Y < L.length; Y++) {
      const { clip: oe, localPath: he } = L[Y], K = $;
      $ += 1, M.push("-i", he), v.push({
        kind: "local-file",
        sourceUri: oe.mediaRef.uri,
        resolvedInput: he,
        clipId: oe.id
      });
      const de = Math.max(0, Te(oe.sourceRange.startTime)), fe = Math.max(l, Te(oe.sourceRange.duration)), Se = de + fe, _e = Math.max(
        0,
        Math.round(Te(oe.timelineStart) * 1e3)
      ), Je = _e > 0 ? `,adelay=${_e}|${_e}` : "", ft = `atrk${Y}`;
      D.push(
        `[${K}:a]atrim=start=${Mt(de)}:end=${Re(Se, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${Je}[${ft}]`
      ), W.push(`[${ft}]`);
    }
    return W.length === 1 ? D.push(
      `${W[0]}apad=whole_dur=${U},atrim=start=0:end=${U},asetpts=PTS-STARTPTS[aout]`
    ) : D.push(
      `${W.join("")}amix=inputs=${W.length}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=${U},atrim=start=0:end=${U},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (E) {
    const U = [];
    let W = J(0, a.settings.fps);
    for (const { clip: V, localPath: te } of w) {
      if (Q(V.timelineStart, W) > 0) {
        const Qe = ke(V.timelineStart, W), nt = Math.max(
          1,
          Math.round(Te(Qe) * i.fps)
        ), at = nt / i.fps, Ct = Re(at, l), Rt = `vgap${U.length}`;
        D.push(
          `color=c=black:s=${i.width}x${i.height}:r=${f}:d=${Ct},trim=start_frame=0:end_frame=${nt},setsar=1,format=${d},settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}[${Rt}]`
        ), U.push({
          label: `[${Rt}]`,
          durationSec: at,
          frames: nt
        });
      }
      const ee = Te(V.sourceRange.startTime), Z = Math.max(
        1,
        Math.round(Te(V.sourceRange.duration) * i.fps)
      ), ie = Z / i.fps;
      ee > 0 && M.push("-ss", Mt(ee)), M.push("-i", te);
      const re = $;
      $ += 1, v.push({
        kind: "local-file",
        sourceUri: V.mediaRef.uri,
        resolvedInput: te,
        clipId: V.id
      });
      const ae = `vseg${re}`;
      D.push(
        `[${re}:v]fps=${f}:eof_action=pass,trim=start_frame=0:end_frame=${Z},scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=${d},settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}[${ae}]`
      ), U.push({
        label: `[${ae}]`,
        durationSec: ie,
        frames: Z,
        clip: V,
        inputIndex: re,
        localPath: te
      });
      const ue = we(
        me(V.timelineStart, V.sourceRange.duration)
      );
      Q(ue, W) > 0 && (W = ue);
    }
    const Y = (V, te) => !V.clip || !te.clip ? null : V.clip.transitionOut ?? te.clip.transitionIn ?? null, oe = Math.max(0, U.length - 1), he = [], K = [], de = [];
    for (let V = 0; V < oe; V++) {
      const te = U[V], ee = U[V + 1], Z = Y(te, ee);
      if (he.push(Z), Z && te.clip && ee.clip) {
        const ie = Z.durationSec, re = Math.min(te.durationSec, ee.durationSec) * 0.5;
        let ae = ie, ue = !1;
        ae > re + 1e-9 && (ae = Math.floor(re * i.fps + 1e-9) / i.fps, ue = !0), ae < l - 1e-9 && (ae = 0, ue = !0), K.push(ae), de.push(ue);
      } else
        K.push(0), de.push(!1);
    }
    for (let V = 0; V < U.length; V++) {
      const te = Math.max(1, U[V].frames), ee = Math.max(0, te - 1) / i.fps, Z = V > 0 ? K[V - 1] : 0, ie = V < oe ? K[V] : 0;
      if (Z + ie > ee + 1e-9)
        if (ee <= 0)
          V > 0 && K[V - 1] > 0 && (K[V - 1] = 0, de[V - 1] = !0), V < oe && K[V] > 0 && (K[V] = 0, de[V] = !0);
        else {
          const re = ee / (Z + ie);
          V > 0 && K[V - 1] > 0 && (K[V - 1] = Math.floor(K[V - 1] * re * i.fps + 1e-9) / i.fps, de[V - 1] = !0), V < oe && K[V] > 0 && (K[V] = Math.floor(K[V] * re * i.fps + 1e-9) / i.fps, de[V] = !0);
        }
    }
    for (let V = 0; V < oe; V++)
      K[V] > 0 && K[V] < l - 1e-9 && (K[V] = 0, de[V] = !0);
    const fe = [];
    let Se = !1, _e = U[0]?.durationSec ?? k;
    for (let V = 0; V < oe; V++) {
      const te = U[V], ee = U[V + 1], Z = he[V], ie = K[V], re = de[V];
      if (Z && te.clip && ee.clip && ie >= l - 1e-9) {
        Se = !0, re && c.push(
          `Clamped transition "${Z.presetId}" between "${te.clip.id}" and "${ee.clip.id}" from ${Z.durationSec.toFixed(3)}s to ${ie.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const ae = Math.max(0, _e - ie);
        if (!Number.isFinite(ae) || ae < 0)
          throw new Error(
            `Invalid xfade offset (${String(ae)}) between "${te.clip.id}" and "${ee.clip.id}"`
          );
        const ue = {
          fromClipId: te.clip.id,
          toClipId: ee.clip.id,
          presetId: Z.presetId,
          ffmpegXfadeName: Qs(Z.presetId),
          requestedDurationSec: Z.durationSec,
          durationSec: Number(ie.toFixed(6)),
          offsetSec: Number(ae.toFixed(6)),
          clamped: re
        };
        P.push(ue), fe.push(ue), _e = Math.max(
          l,
          _e + ee.durationSec - ie
        );
      } else
        Z && te.clip && ee.clip && c.push(
          `Clamped transition "${Z.presetId}" between "${te.clip.id}" and "${ee.clip.id}" from ${Z.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), fe.push(null), _e += ee.durationSec;
    }
    if (U.length === 1)
      y = U[0].label, k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(_e, n.maxDurationSeconds)) : Math.max(l, _e);
    else if (!Se)
      D.push(
        `${U.map((V) => V.label).join("")}concat=n=${U.length}:v=1:a=0,settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}[vout]`
      ), y = "[vout]", k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(_e, n.maxDurationSeconds)) : Math.max(l, _e);
    else {
      let V = U[0].label;
      for (let te = 0; te < fe.length; te++) {
        const ee = U[te + 1].label, ie = te === fe.length - 1 ? "[vout]" : `[vxf${te}]`, re = fe[te];
        re ? D.push(
          `${V}${ee}xfade=transition=${re.ffmpegXfadeName}:duration=${Re(re.durationSec, l)}:offset=${Mt(re.offsetSec)}${ie}`
        ) : D.push(
          `${V}${ee}concat=n=2:v=1:a=0,settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}${ie}`
        ), V = ie;
      }
      y = "[vout]", k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(_e, n.maxDurationSeconds)) : Math.max(l, _e);
    }
    const Je = Re(
      k,
      l
    );
    if (Se && U.length > 1 && O.length === w.length && O.every((V) => V.localPath !== null)) {
      const V = [];
      let te = 0;
      for (let Z = 0; Z < U.length; Z++) {
        const ie = U[Z], re = `aseg${Z}`;
        if (ie.clip) {
          const ae = O[te];
          te += 1;
          const ue = Math.max(
            0,
            Te(ae.clip.sourceRange.startTime)
          ), Qe = Math.max(
            0,
            Te(ae.clip.sourceRange.duration)
          ), nt = ie.durationSec, at = Re(nt, l), Ct = Math.min(Qe, nt), Rt = `,apad=whole_dur=${at},atrim=start=0:end=${at},asetpts=PTS-STARTPTS`, Gi = Math.max(
            0,
            Te(ie.clip.sourceRange.startTime)
          );
          if (Ct <= 1e-9) {
            const gn = $;
            $ += 1;
            const Xt = `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${at}`;
            M.push("-f", "lavfi", "-i", Xt), v.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Xt
            }), D.push(
              `[${gn}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
            );
          } else if (ie.inputIndex !== void 0 && ie.localPath === ae.localPath && Math.abs(Gi - ue) < 1e-6)
            D.push(
              `[${ie.inputIndex}:a]atrim=start=0:end=${Re(Ct, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${Rt}[${re}]`
            );
          else {
            const gn = $;
            $ += 1, M.push("-i", ae.localPath), v.push({
              kind: "local-file",
              sourceUri: ae.clip.mediaRef.uri,
              resolvedInput: ae.localPath,
              clipId: ae.clip.id
            });
            const Xt = ue + Ct;
            D.push(
              `[${gn}:a]atrim=start=${Mt(ue)}:end=${Re(Xt, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${Rt}[${re}]`
            );
          }
        } else {
          const ae = $;
          $ += 1;
          const ue = Re(ie.durationSec, l), Qe = `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${ue}`;
          M.push("-f", "lavfi", "-i", Qe), v.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: Qe
          }), D.push(
            `[${ae}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
          );
        }
        V.push(`[${re}]`);
      }
      let ee = V[0];
      for (let Z = 0; Z < fe.length; Z++) {
        const ie = V[Z + 1], ae = Z === fe.length - 1 ? "[aout]" : `[axf${Z}]`, ue = fe[Z];
        ue ? D.push(
          `${ee}${ie}acrossfade=d=${Re(ue.durationSec, l)}:c1=tri:c2=tri${ae}`
        ) : D.push(
          `${ee}${ie}concat=n=2:v=0:a=1${ae}`
        ), ee = ae;
      }
      C = "[aout]";
    } else if (L.length > 0)
      C = N(Je);
    else if (Se && U.length > 1) {
      const V = [];
      for (let ee = 0; ee < U.length; ee++) {
        const Z = U[ee], ie = `aseg${ee}`;
        A = !0;
        const re = $;
        $ += 1;
        const ae = Re(Z.durationSec, l), ue = R.length > 0 && Z.clip ? `sine=frequency=${440 + ee * 110}:sample_rate=${h}:duration=${ae}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${ae}`;
        M.push("-f", "lavfi", "-i", ue), v.push({
          kind: "synthetic-audio",
          sourceUri: Z.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: ue
        }), D.push(
          `[${re}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ie}]`
        ), V.push(`[${ie}]`);
      }
      let te = V[0];
      for (let ee = 0; ee < fe.length; ee++) {
        const Z = V[ee + 1], re = ee === fe.length - 1 ? "[aout]" : `[axf${ee}]`, ae = fe[ee];
        ae ? D.push(
          `${te}${Z}acrossfade=d=${Re(ae.durationSec, l)}:c1=tri:c2=tri${re}`
        ) : D.push(
          `${te}${Z}concat=n=2:v=0:a=1${re}`
        ), te = re;
      }
      C = "[aout]";
    } else {
      A = !0;
      const V = $;
      $ += 1;
      const te = R.length > 0 ? `sine=frequency=440:sample_rate=${h}:duration=${Je}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${Je}`;
      M.push("-f", "lavfi", "-i", te), v.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: te
      }), C = `${V}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    A = !0;
    const U = `${b}=size=${i.width}x${i.height}:rate=${f}:duration=${p}`;
    if (M.push("-f", "lavfi", "-i", U), $ += 1, v.push({
      kind: "synthetic-video",
      sourceUri: _[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: U
    }), L.length > 0)
      C = N(p);
    else {
      const W = $;
      $ += 1;
      const Y = R.length > 0 ? `sine=frequency=440:sample_rate=${h}:duration=${p}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${p}`;
      M.push("-f", "lavfi", "-i", Y), v.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: Y
      }), C = `${W}:a:0`;
    }
    u === "straight" ? (D.push(`[0:v]format=${d}[vout]`), y = "[vout]") : y = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${b}" fallback.`
    );
  }
  const z = [];
  for (const U of a.tracks) {
    if (U.kind !== "video" || U.muted) continue;
    const W = U === I;
    for (const Y of U.clips) {
      if (!Y.enabled) continue;
      if (Y.motion3D) {
        z.push({
          clip: Y,
          isPrimaryTrack: W,
          templateId: `3d:${Y.motion3D.presetId}`,
          accentColorHex: Y.motion3D.accentColor
        });
        continue;
      }
      const oe = Y.metadata?.programmaticMotion;
      if (oe && typeof oe == "object" && !Array.isArray(oe)) {
        const K = oe, de = typeof K.templateId == "string" && K.templateId.trim().length > 0 ? K.templateId.trim() : null;
        if (de) {
          const fe = K.params && typeof K.params == "object" && !Array.isArray(K.params) ? K.params : null, Se = typeof fe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(fe.accentColor) ? fe.accentColor : "#38BDF8";
          z.push({
            clip: Y,
            isPrimaryTrack: W,
            templateId: `mc:${de}`,
            accentColorHex: Se
          });
          continue;
        }
      }
      const he = Y.metadata?.commercialMotion;
      if (he && typeof he == "object" && !Array.isArray(he)) {
        const K = he, de = typeof K.templateId == "string" && K.templateId.trim().length > 0 ? K.templateId.trim() : null;
        if (!de) continue;
        const fe = K.params && typeof K.params == "object" && !Array.isArray(K.params) ? K.params : null, Se = typeof fe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(fe.accentColor) ? fe.accentColor : "#38BDF8";
        z.push({
          clip: Y,
          isPrimaryTrack: W,
          templateId: de,
          accentColorHex: Se
        });
      }
    }
  }
  if (z.length > 0) {
    let U = y;
    U.startsWith("[") || (D.push(`[${U}]format=${d}[vbase0]`), U = "[vbase0]");
    for (let W = 0; W < z.length; W++) {
      const { clip: Y, isPrimaryTrack: oe, templateId: he, accentColorHex: K } = z[W], de = Math.max(
        0,
        Math.min(
          k,
          Te(Y.timelineStart)
        )
      ), fe = Math.max(
        l,
        Te(Y.sourceRange.duration)
      ), Se = Math.min(k, de + fe);
      if (Se <= de + 1e-9)
        continue;
      const _e = Math.max(l, Se - de), Je = Re(_e, l), ft = Mt(de), V = Mt(Se), te = de > 1e-9 ? `,setpts=PTS-STARTPTS+${ft}/TB` : ",setpts=PTS-STARTPTS", ee = x[Y.id] ?? T[`ovs://motion/${Y.id}`] ?? (oe ? null : S(Y)), Z = ee && ee.trim().length > 0 ? en(ee.trim()) : null, ie = `movl${W}`, re = `[vmo${W}]`;
      if (Z) {
        const ae = $;
        $ += 1;
        const ue = Z.toLowerCase();
        ue.endsWith(".png") || ue.endsWith(".webp") || ue.endsWith(".jpg") || ue.endsWith(".jpeg") ? M.push("-loop", "1", "-t", Je, "-i", Z) : M.push("-t", Je, "-i", Z), v.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${Y.id}`,
          resolvedInput: Z,
          clipId: Y.id
        }), D.push(
          `[${ae}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${te}[${ie}]`
        ), D.push(
          `${U}[${ie}]overlay=0:0:eof_action=pass:enable='between(t,${ft},${V})',format=${d}${re}`
        ), F.push({
          clipId: Y.id,
          templateId: he,
          startSec: Number(de.toFixed(6)),
          endSec: Number(Se.toFixed(6)),
          mode: "local-asset",
          overlayPath: Z
        });
      } else {
        const ae = Math.max(64, Math.round(i.width * 0.42)), ue = Math.max(24, Math.round(i.height * 0.14)), Qe = Math.max(0, Math.round(i.width * 0.06)), nt = Math.max(0, Math.round(i.height * 0.78)), at = `0x${K.slice(1)}`;
        D.push(
          `color=c=${at}@0.88:s=${ae}x${ue}:r=${f}:d=${Je},format=rgba${te}[${ie}]`
        ), D.push(
          `${U}[${ie}]overlay=x=${Qe}:y=${nt}:eof_action=pass:enable='between(t,${ft},${V})',format=${d}${re}`
        ), F.push({
          clipId: Y.id,
          templateId: he,
          startSec: Number(de.toFixed(6)),
          endSec: Number(Se.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      U = re;
    }
    y = U;
  }
  if (D.length > 0 && M.push("-filter_complex", D.join(";")), M.push("-map", y, "-map", C), M.push("-t", Re(k, l)), M.push("-r", f), i.videoCodec === "h264_videotoolbox")
    M.push(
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
    M.push(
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
    ), u === "straight" && M.push("-alpha_quality", "0.75");
  else if (i.videoCodec === "libx264")
    M.push(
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
    const U = n.proresProfile ?? (u === "straight" ? 4 : 3);
    M.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(U),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && M.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  lc(M, a.settings.colorSpace), i.audioCodec === "aac" ? M.push("-c:a", "aac", "-b:a", "192k", "-ar", String(h), "-ac", "2") : M.push("-c:a", "pcm_s16le", "-ar", String(h), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && M.push("-movflags", "+faststart"), M.push(s);
  const q = [
    "ffmpeg",
    ...M.map(rc)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: M,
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
    durationSeconds: k,
    usesSyntheticFallback: A,
    inputs: v,
    plannedTransitions: P,
    plannedCommercialMotionOverlays: F,
    warnings: c,
    displayCommand: q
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
const $i = 4;
function dc(t, e) {
  const n = je(t), a = je(e);
  return n.num === a.num && n.den === a.den;
}
function Xn(t, e) {
  return dc(t.rate, e) ? { value: t.value, rate: e } : Ee(t, e, "nearest");
}
function Pi(t, e = {}) {
  const n = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const r = Xn(o.time, n);
          r.value >= 0 && a.push({
            marker: ne(o.beat),
            timelineTime: r,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled || o.id === e.excludeClipId) continue;
        const r = Xn(o.sourceRange.duration, n);
        for (const s of o.beatMarkers) {
          if (s.time.value < 0 || Q(s.time, r) > 0) continue;
          const c = Ve(o.timelineStart, s.time, n);
          c.value >= 0 && a.push({
            marker: ne(s),
            timelineTime: c,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function uc(t, e, n = $i, a = {}) {
  const i = fn.safeParse(e);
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
  const o = t.settings.fps, r = Xn(i.data, o), s = Pi(t, a);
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
const mc = 1024, fc = 512, pc = 250, hc = 1.5, gc = 4, qn = 32768, Ba = qn * qn, Ut = 1e-4;
function $t() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function bc(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? Ut * qn : Ut, s = o > r ? o : r;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function vc(t, e) {
  if (t.length < 2)
    return 0;
  const n = [];
  for (let u = 1; u < t.length; u += 1) {
    const m = t[u - 1], p = (t[u].sampleIndex - m.sampleIndex) / e;
    p >= 0.25 && p <= 2 && n.push(p);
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
function yc(t, e) {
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
function Ic(t) {
  const e = $t();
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
  const n = t.frameSize ?? mc, a = t.hopSize ?? fc, i = t.minBeatIntervalMs ?? pc, o = t.thresholdMultiplier ?? hc, r = t.beatsPerBar ?? gc, s = t.idPrefix?.trim() || "beat";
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
  const c = t.samples, d = c.length, u = d / t.sampleRateHz;
  if (d < n)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, $t() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / a) + 1, p = new Float64Array(l);
  let f = 0;
  if (n % a === 0) {
    const k = n / a, A = l + k - 1, y = new Float64Array(A);
    for (let D = 0; D < A; D += 1) {
      const N = D * a, z = N + a;
      let q = 0;
      for (let U = N; U < z; U += 1) {
        const W = c[U];
        q += W * W;
      }
      y[D] = m ? q / Ba : q;
    }
    let C = 0;
    for (let D = 0; D < k; D += 1)
      C += y[D];
    const $ = 1 / n;
    for (let D = 0; D < l; D += 1) {
      D > 0 && (C += y[D + k - 1] - y[D - 1]);
      const N = Math.sqrt(C > 0 ? C * $ : 0);
      p[D] = N, N > f && (f = N);
    }
  } else {
    const k = m ? 1 / (n * Ba) : 1 / n;
    for (let A = 0; A < l; A += 1) {
      const y = A * a, C = y + n;
      let $ = 0;
      for (let N = y; N < C; N += 1) {
        const z = c[N];
        $ += z * z;
      }
      const D = Math.sqrt($ * k);
      p[A] = D, D > f && (f = D);
    }
  }
  if (f < Ut)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, $t() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const g = new Float64Array(l), h = new Float64Array(l + 1), T = new Float64Array(l + 1);
  let x = 0;
  for (let k = 0; k < l; k += 1) {
    const A = k === 0 ? p[0] : p[k] - p[k - 1], y = A > 0 ? A : 0;
    g[k] = y, y > x && (x = y), h[k + 1] = h[k] + y, T[k + 1] = T[k] + y * y;
  }
  if (x < Ut)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, $t() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), I = Math.max(Ut, x * 0.12), _ = [];
  for (let k = 0; k < l; k += 1) {
    const A = g[k];
    if (A <= I || k > 0 && A < g[k - 1] || k + 1 < l && A < g[k + 1])
      continue;
    const y = k > b ? k - b : 0, C = k + b < l ? k + b : l - 1, $ = C - y + 1, D = h[C + 1] - h[y], N = T[C + 1] - T[y], z = D / $, q = Math.max(0, N / $ - z * z), U = Math.sqrt(q), W = Math.max(
      I,
      z * o + U * 0.35
    );
    if (A > W) {
      const Y = k * a, oe = Math.min(d, Y + n), he = bc(
        c,
        Y,
        oe,
        m
      );
      _.push({
        frameIndex: k,
        sampleIndex: he,
        flux: A
      });
    }
  }
  const R = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), S = [];
  for (let k = 0; k < _.length; k += 1) {
    const A = _[k], y = S[S.length - 1];
    if (!y) {
      S.push(A);
      continue;
    }
    A.sampleIndex - y.sampleIndex < R ? A.flux > y.flux && (S[S.length - 1] = A) : S.push(A);
  }
  const w = [];
  for (const k of S) {
    const A = k.sampleIndex / t.sampleRateHz, y = Pt(A, t.fps), C = w[w.length - 1];
    C && C.frameValue === y.value ? k.flux > C.peak.flux && (w[w.length - 1] = {
      peak: k,
      frameValue: y.value
    }) : w.push({ peak: k, frameValue: y.value });
  }
  const E = w.map((k) => k.peak), O = vc(E, t.sampleRateHz), L = yc(E, r);
  let M = 0;
  for (const k of E)
    k.flux > M && (M = k.flux);
  const v = M > 0 ? M : 1, P = w.map((k, A) => {
    const y = L === 0 ? A : A + (r - L), C = Math.floor(y / r), $ = y % r, D = $ === 0, N = Math.min(
      1,
      Math.max(0.05, Math.round(k.peak.flux / v * 1e4) / 1e4)
    );
    return no.parse({
      id: `${s}_${String(A).padStart(4, "0")}`,
      time: { value: k.frameValue, rate: t.fps },
      strength: N,
      barIndex: C,
      beatIndex: $,
      isDownbeat: D,
      ...O > 0 ? { bpmEstimate: O } : {}
    });
  }), F = Math.max(0, $t() - e);
  return Object.freeze({
    markers: Object.freeze(P),
    estimatedBpm: O,
    elapsedMs: F,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const pa = "ovs.builtin.av-sync", Di = 6;
function Bt(t, e) {
  const n = je(t), a = je(e);
  return n.num === a.num && n.den === a.den;
}
function Yn(t, e) {
  return Bt(t.rate, e) ? { value: t.value, rate: e } : Ee(t, e, "nearest");
}
function Li(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new H(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Kn(t) {
  const e = na(t);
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
function ha(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function Fi(t, e) {
  if (t.locked)
    throw new H(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function Zn(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = Q(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Ui(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const a = `${t}_${n}`;
  return e.add(a), a;
}
function Mc(t, e) {
  const n = t.settings.fps;
  let a;
  if (e.beatMarkers !== void 0) {
    const i = e.audioTrackId ?? t.tracks.find((r) => r.kind === "audio")?.id ?? "trk_audio_external", o = e.audioClipId ?? t.tracks.find((r) => r.id === i)?.clips[0]?.id ?? "clip_audio_beats";
    a = e.beatMarkers.map((r) => ({
      marker: ne(r),
      timelineTime: Yn(r.time, n),
      trackId: i,
      clipId: o
    })).filter((r) => r.timelineTime.value >= 0);
  } else
    a = Pi(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function za(t, e, n, a, i) {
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
function Rn(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = we(t.mediaRef.availableRange), o = we(
    me(e, n)
  );
  return Q(e, a) >= 0 && Q(o, i) <= 0;
}
function On(t, e) {
  const n = t.timelineStart, a = Yn(t.sourceRange.duration, e), i = Ve(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = we(r.range), d = Q(s, n) < 0 ? n : s, u = Q(c, i) > 0 ? i : c, m = ke(u, d, e);
      m.value > 0 && o.push({
        ...r,
        range: me(Yn(d, e), m)
      });
    }
    t.subtitleCues = o;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (o) => o.time.value >= 0 && Q(o.time, a) <= 0
  ));
}
function zt(t, e) {
  return Bt(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, Ee(t.sourceRange.duration, e, "floor").value);
}
function Jn(t, e, n, a, i) {
  const o = e.timelineStart.value, r = zt(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = J(c, a);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const p = J(n, a);
  if (t !== null) {
    const g = t.timelineStart.value, h = zt(t, a), T = g + h;
    if (T === o) {
      const b = n - g, I = s - n;
      if (b < i || I < i)
        return !1;
      const _ = t.sourceRange.startTime.rate, R = Bt(_, a) ? J(b, _) : Ee(
        J(b, a),
        _,
        "floor"
      );
      if (!Rn(
        t,
        t.sourceRange.startTime,
        R
      ))
        return !1;
      const S = Bt(d, a) ? J(c, d) : Ee(u, d, "nearest");
      if (c > 0)
        m = Ve(
          e.sourceRange.startTime,
          S,
          d
        ), l = ke(
          e.sourceRange.duration,
          S,
          d
        );
      else {
        const w = -S.value;
        e.sourceRange.startTime.value >= w ? m = J(
          e.sourceRange.startTime.value - w,
          d
        ) : m = J(0, d), l = J(
          e.sourceRange.duration.value + w,
          d
        );
      }
      return Rn(
        e,
        m,
        l
      ) ? (t.sourceRange = me(
        t.sourceRange.startTime,
        R
      ), e.timelineStart = p, e.sourceRange = me(
        m,
        l
      ), On(t, a), On(e, a), !0) : !1;
    }
    if (n < T || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const f = Bt(d, a) ? J(c, d) : Ee(u, d, "nearest");
  if (c > 0)
    m = Ve(
      e.sourceRange.startTime,
      f,
      d
    ), l = ke(
      e.sourceRange.duration,
      f,
      d
    );
  else {
    const g = -f.value;
    e.sourceRange.startTime.value >= g ? m = J(
      e.sourceRange.startTime.value - g,
      d
    ) : m = J(0, d), l = J(
      e.sourceRange.duration.value + g,
      d
    );
  }
  return Rn(
    e,
    m,
    l
  ) ? (e.timelineStart = p, e.sourceRange = me(
    m,
    l
  ), On(e, a), !0) : !1;
}
function kc(t, e) {
  const n = t.settings.fps, { track: a } = ha(t, e.trackId), i = e.minClipDurationFrames ?? Di, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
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
  const r = Mc(t, e), s = Zn(ne(a.clips)), c = [];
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
    const m = u.timelineStart.value + zt(u, n), l = za(
      r,
      u.timelineStart.value,
      0,
      m - i,
      o
    );
    if (l) {
      const p = u.timelineStart.value, f = l.timelineTime.value;
      Jn(null, u, f, n, i) ? c.push({
        leftClipId: null,
        rightClipId: u.id,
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
  for (let m = 1; m < s.length; m += 1) {
    const l = s[m - 1], p = s[m], f = l.timelineStart.value, g = zt(l, n), h = f + g, T = p.timelineStart.value, x = zt(p, n), b = T + x, _ = h === T ? f + i : h, R = b - i, S = za(
      r,
      T,
      _,
      R,
      o
    );
    if (!S) {
      d += 1;
      continue;
    }
    const w = S.timelineTime.value;
    if (!Jn(
      l,
      p,
      w,
      n,
      i
    )) {
      d += 1;
      continue;
    }
    c.push({
      leftClipId: l.id,
      rightClipId: p.id,
      originalCutFrame: T,
      snappedCutFrame: w,
      deltaFrames: w - T,
      errorFrames: 0,
      beatMarkerId: S.marker.id,
      audioTrackId: S.trackId,
      audioClipId: S.clipId ?? e.audioClipId ?? "clip_audio_beats"
    });
  }
  return Object.freeze({
    trackId: a.id,
    fps: n,
    cuts: Object.freeze(c),
    skippedCuts: d
  });
}
function Nl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i } = ha(n, e.trackId);
  Fi(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? Di, r = kc(n, e);
  if (r.cuts.length === 0)
    return Kn(n);
  i.clips = Zn(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of i.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? pa, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === i.id)
  ), l = new Set(m.map((f) => f.id)), p = [];
  for (const f of r.cuts) {
    const g = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, h = s.get(f.rightClipId);
    if (!h || !Jn(
      g,
      h,
      f.snappedCutFrame,
      a,
      o
    ))
      continue;
    const x = Ui(
      `anchor_beat_cut_${i.id}_${h.id}_${f.snappedCutFrame}`,
      l
    ), b = J(f.snappedCutFrame, a);
    p.push(
      on.parse({
        id: x,
        kind: "beat_cut",
        videoTrackId: i.id,
        videoClipId: h.id,
        audioTrackId: f.audioTrackId,
        audioClipId: f.audioClipId,
        videoTime: b,
        audioTime: b,
        toleranceMs: u,
        provenance: {
          tier: c,
          connectorId: d,
          measuredDriftMs: 0
        }
      })
    );
  }
  return i.clips = Zn(i.clips), n.avSyncAnchors = [...m, ...p], n.revision = Li(n.revision), Kn(n);
}
function xc(t) {
  return "startTime" in t && "endTime" in t;
}
function Sc(t, e, n = 1) {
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
function _c(t) {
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
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : pa), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((S) => S.trim()).filter((S) => S.length > 0), p = [], f = [], g = [], h = [], T = [], x = Pt(e, n).value;
  let b = 0;
  if (i) {
    const S = [];
    for (const E of t.wordTimings) {
      let O, L, M, v;
      if (xc(E)) {
        const y = bn.parse(E);
        O = y.word.trim(), L = Te(y.startTime), M = Te(y.endTime), v = y.confidence;
      } else
        O = E.word.trim(), L = E.startSec, M = E.endSec, v = E.confidence ?? 0.96;
      if (O.length === 0)
        throw new H(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(L) || !Number.isFinite(M) || L < 0 || M < L)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${O}": [${String(L)}, ${String(M)}]`
        );
      M > b && (b = M);
      const P = Pt(e + L, n), F = Pt(e + M, n), k = F.value < P.value ? J(P.value, n) : F, A = bn.parse({
        word: O,
        startTime: P,
        endTime: k,
        confidence: Math.min(1, Math.max(0, v))
      });
      S.push({
        timing: A,
        rawStartRelSec: L,
        rawEndRelSec: M
      }), f.push(A);
    }
    const w = [];
    if (l.length > 0) {
      let E = 0;
      for (let O = 0; O < l.length; O += 1) {
        const L = l[O];
        if (E >= S.length) break;
        const M = O === l.length - 1, v = Math.max(
          1,
          L.split(/\s+/).filter(Boolean).length
        ), P = M ? S.length : Math.min(S.length, E + v), F = S.slice(E, P);
        F.length > 0 && w.push({ text: L, entries: F }), E = P;
      }
    } else {
      let O = [];
      for (const L of S) {
        O.push(L);
        const M = /[.!?。！？]$/.test(L.timing.word);
        (O.length >= 8 || M) && (w.push({
          text: O.map((v) => v.timing.word).join(" "),
          entries: O
        }), O = []);
      }
      O.length > 0 && w.push({
        text: O.map((L) => L.timing.word).join(" "),
        entries: O
      });
    }
    w.forEach((E, O) => {
      const L = E.entries[0], M = E.entries[E.entries.length - 1], v = L.timing.startTime.value, F = Math.max(v + 1, M.timing.endTime.value) - v, k = Ln.parse({
        id: `${m}_${String(O + 1).padStart(3, "0")}`,
        range: me(
          J(v, n),
          J(F, n)
        ),
        text: E.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(k);
      const A = (v - x) / n, y = Math.round(Math.abs(A - L.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      g.push(
        on.parse({
          id: `anchor_sub_${k.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: k.range.startTime,
          audioTime: k.range.startTime,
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
    const S = Math.max(1, Math.round(t.audioDurationSec * n)), w = l.map(
      (L) => Math.max(1, L.replace(/\s+/g, "").length)
    ), E = Sc(w, S, 1);
    let O = x;
    for (let L = 0; L < l.length; L += 1) {
      const M = l[L], v = E[L], P = J(O, n), F = Ln.parse({
        id: `${m}_${String(L + 1).padStart(3, "0")}`,
        range: me(P, J(v, n)),
        text: M,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(F);
      const k = M.split(/\s+/).filter(Boolean), A = k.map((D) => Math.max(1, D.length)), y = A.reduce((D, N) => D + N, 0);
      let C = 0, $ = O;
      for (let D = 0; D < k.length; D += 1) {
        const N = k[D], z = A[D], q = $;
        C += z;
        const U = D === k.length - 1 ? O + v : Math.min(
          O + v,
          Math.max(
            q,
            O + Math.round(C / y * v)
          )
        );
        f.push(
          bn.parse({
            word: N,
            startTime: J(q, n),
            endTime: J(U, n),
            confidence: 0.75
          })
        ), $ = U;
      }
      g.push(
        on.parse({
          id: `anchor_sub_${F.id}`,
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
      ), O += v;
    }
  }
  const I = p.length > 0 ? Math.max(
    ...p.map(
      (S) => (S.range.startTime.value + S.range.duration.value - x) / n
    )
  ) : 0, _ = Math.max(
    t.audioDurationSec,
    b,
    I
  );
  if (t.targetSlotDurationSec !== void 0) {
    const S = (_ - t.targetSlotDurationSec) * 1e3;
    S > a && h.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(_ * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${S.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(_ * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(S * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  } else if (i) {
    const S = (b - t.audioDurationSec) * 1e3;
    S > a && h.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(b * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${S.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(b * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(S * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  }
  const R = h.length === 0;
  return Object.freeze({
    ok: R,
    ...R ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: o,
    connectorId: r,
    cues: Object.freeze(p),
    wordTimings: Object.freeze(f),
    anchors: Object.freeze(g),
    totalAlignedDurationSec: _,
    warnings: Object.freeze(T),
    errors: Object.freeze(h)
  });
}
function $l(t, e) {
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
  const n = ne(t), { track: a } = ha(n, e.trackId);
  Fi(a, "apply aligned subtitles");
  const i = a.clips.find((u) => u.id === e.clipId);
  if (!i)
    throw new H(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const o = e.replaceExistingCues ?? !0, r = e.alignment.cues.map((u) => ne(u));
  i.subtitleCues = o ? r : [...i.subtitleCues, ...r], i.subtitleCues.sort((u, m) => {
    const l = Q(u.range.startTime, m.range.startTime);
    return l !== 0 ? l : u.id.localeCompare(m.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((u) => u.id)), d = e.alignment.anchors.map(
    (u) => on.parse({
      ...ne(u),
      id: Ui(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = Li(n.revision), Kn(n);
}
const wc = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), Tc = Object.freeze({
  id: pa,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: wc,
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
class Ec {
  manifest = Tc;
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
      return Ic(e.payload);
    if (e.capability === "subtitle:alignment")
      return _c(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: a, audioDurationMs: i, fps: o, sampleRateHz: r, measuredAt: s } = e.payload;
      if (!Number.isFinite(o) || o <= 0)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(o)}`
        );
      const c = Math.abs(a - i), d = 1e3 / o;
      return ao.parse({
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
    throw new H(
      "INVALID_ARGUMENT",
      `Unsupported BuiltinAvSyncConnector capability: ${String(e.capability)}`
    );
  }
}
function Pl() {
  return new Ec();
}
const De = 6;
function $e(t, e) {
  const n = je(t), a = je(e);
  return n.num === a.num && n.den === a.den;
}
function We(t, e) {
  return $e(t.rate, e) ? { value: t.value, rate: e } : Ee(t, e, "nearest");
}
function Ac(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function Ze(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new H(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Ce(t) {
  const e = na(t);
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
function Et(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function Wt(t, e) {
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
function Ke(t, e) {
  if (t.locked)
    throw new H(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function mt(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = Q(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function ga(t, e, n, a) {
  if (Ac(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = me(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (oo(o, e))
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
function Bi(t) {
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
function Nn(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function ba(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = We(a.time, n);
    return {
      ...a,
      time: J(Math.max(0, i.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((a) => ({
    ...a,
    range: me(
      J(Math.max(0, a.range.startTime.value + e), n),
      a.range.duration
    )
  })));
}
function Dl(t, e, n) {
  const a = io.safeParse(n);
  if (!a.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = ne(t), o = i.settings.fps, { track: r } = Et(i, e);
  Ke(r, "add clip");
  const s = ne(a.data);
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
  if (!$e(s.timelineStart.rate, o))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${o})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: o } }
    );
  if (!$e(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (Bi(i).clipIds.has(s.id))
    throw new H(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${i.id}"`,
      { details: { clipId: s.id } }
    );
  const d = me(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = we(s.mediaRef.availableRange), l = we(s.sourceRange);
    if (Q(s.sourceRange.startTime, u) < 0 || Q(l, m) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return ga(r, d, s.id), r.clips = mt([...r.clips, s]), i.revision = Ze(i.revision), Ce(i);
}
function Ll(t, e, n, a, i = {}) {
  const o = fn.safeParse(a);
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
  const r = ne(t), s = r.settings.fps, { track: c, clip: d, clipIndex: u } = Wt(r, e), { track: m } = Et(r, n);
  if (Ke(c, "move clip from source track"), m.id !== c.id && (Ke(m, "move clip to target track"), c.kind !== m.kind))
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
  let l = We(o.data, s);
  if (i.snapToBeats) {
    const h = i.snapThresholdFrames ?? $i;
    l = uc(r, l, h, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const p = me(l, d.sourceRange.duration);
  ga(
    m,
    p,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, ba(d, f, s), c.id === m.id ? c.clips = mt(c.clips) : (c.clips.splice(u, 1), m.clips = mt([...m.clips, d])), r.revision = Ze(r.revision)), Ce(r);
}
function Fl(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = fn.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s, clip: c } = Wt(o, e);
  if (Ke(s, "trim clip"), i.data.value === 0)
    return Ce(o);
  const d = c.sourceRange.startTime.rate, u = We(i.data, r);
  let m = c.timelineStart, l = c.sourceRange.startTime, p = c.sourceRange.duration;
  if (n === "in") {
    if (m = Ve(c.timelineStart, u, r), m.value < 0)
      throw new H(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const b = $e(u.rate, d) ? J(u.value, d) : Ee(u, d, "ceil");
    if (l = Ve(
      c.sourceRange.startTime,
      b,
      d
    ), l.value < 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    p = ke(
      c.sourceRange.duration,
      b,
      d
    );
  } else {
    const b = $e(i.data.rate, d) ? J(i.data.value, d) : Ee(i.data, d, "floor");
    p = Ve(
      c.sourceRange.duration,
      b,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && p.value === c.sourceRange.duration.value)
    return Ce(o);
  if (p.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${p.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: p } }
    );
  const f = $e(p.rate, r) ? p : Ee(p, r, "floor");
  if (f.value < De)
    throw new H(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${De} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: De,
          resultingFrames: f.value
        }
      }
    );
  const g = me(l, p);
  if (c.mediaRef.availableRange) {
    const b = c.mediaRef.availableRange.startTime, I = we(c.mediaRef.availableRange), _ = we(g);
    if (Q(l, b) < 0 || Q(_, I) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: g, availableRange: c.mediaRef.availableRange } }
      );
  }
  const h = me(m, p);
  ga(s, h, c.id, c.id);
  const T = We(p, r), x = Ve(
    m,
    T,
    r
  );
  if (c.beatMarkers.length > 0) {
    const b = [];
    for (const I of c.beatMarkers) {
      const _ = n === "in" ? ke(I.time, u, r) : We(I.time, r);
      _.value >= 0 && Q(_, T) <= 0 && b.push({
        ...I,
        time: _
      });
    }
    c.beatMarkers = b;
  }
  if (c.subtitleCues.length > 0) {
    const b = [];
    for (const I of c.subtitleCues) {
      const _ = I.range.startTime, R = we(I.range), S = Q(_, m) < 0 ? m : _, w = Q(R, x) > 0 ? x : R, E = ke(w, S, r);
      E.value > 0 && b.push({
        ...I,
        range: me(We(S, r), E)
      });
    }
    c.subtitleCues = b;
  }
  return c.timelineStart = m, c.sourceRange = g, s.clips = mt(s.clips), o.revision = Ze(o.revision), Ce(o);
}
function Ul(t, e, n, a = {}) {
  const i = fn.safeParse(n);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s, clip: c, clipIndex: d } = Wt(o, e);
  Ke(s, "split clip");
  const u = c.timelineStart, m = we(
    me(u, c.sourceRange.duration)
  );
  if (Q(i.data, u) <= 0 || Q(i.data, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const l = We(i.data, r);
  if (Q(l, u) <= 0 || Q(l, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const p = ke(l, u, r), f = We(m, r), g = ke(f, l, r);
  if (p.value < De || g.value < De)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${De} 帧，切分后左右片段均需至少保留 ${De} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: De,
          leftFrames: p.value,
          rightFrames: g.value
        }
      }
    );
  const h = c.sourceRange.startTime.rate, T = $e(p.rate, h) ? J(p.value, h) : Ee(p, h, "floor"), x = $e(p.rate, h) ? J(p.value, h) : Ee(p, h, "ceil"), b = ke(
    c.sourceRange.duration,
    x,
    h
  );
  if (T.value <= 0 || b.value <= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${r} would produce a zero-duration segment at source rate ${h}`,
      { details: { clipId: e, leftSourceDuration: T, rightSourceDuration: b } }
    );
  const I = $e(T.rate, r) ? T.value : Ee(T, r, "floor").value, _ = $e(b.rate, r) ? b.value : Ee(b, r, "floor").value;
  if (I < De || _ < De)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${De} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: De,
          leftResultTimelineFrames: I,
          rightResultTimelineFrames: _
        }
      }
    );
  const R = Ve(
    c.sourceRange.startTime,
    x,
    h
  ), S = Bi(o);
  let w;
  if (a.rightClipId !== void 0) {
    if (a.rightClipId.trim().length === 0)
      throw new H(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (S.clipIds.has(a.rightClipId))
      throw new H(
        "DUPLICATE_ID",
        `Requested rightClipId "${a.rightClipId}" already exists`,
        { details: { rightClipId: a.rightClipId } }
      );
    w = a.rightClipId, S.clipIds.add(w);
  } else
    w = Nn(`${c.id}_part2`, S.clipIds, 3);
  let E = null;
  const O = c.takes.map((C) => {
    const $ = Nn(`${C.id}_${w}`, S.takeIds);
    return c.activeTakeId === C.id && (E = $), {
      ...ne(C),
      id: $,
      clipId: w
    };
  }), L = [], M = [];
  for (const C of c.markers)
    Q(C.time, l) < 0 ? L.push(ne(C)) : M.push(ne(C));
  const v = [], P = [];
  for (const C of c.beatMarkers)
    Q(C.time, p) < 0 ? v.push(ne(C)) : P.push({
      ...ne(C),
      time: ke(C.time, p, r)
    });
  const F = [], k = [];
  for (const C of c.subtitleCues) {
    const $ = C.range.startTime, D = we(C.range);
    if (Q(D, l) <= 0)
      F.push(ne(C));
    else if (Q($, l) >= 0)
      k.push(ne(C));
    else {
      const N = ke(l, $, r), z = ke(D, l, r);
      if (N.value > 0 && F.push({
        ...ne(C),
        range: me(We($, r), N)
      }), z.value > 0) {
        const q = Nn(`${C.id}_split`, S.cueIds);
        k.push({
          ...ne(C),
          id: q,
          range: me(l, z)
        });
      }
    }
  }
  const A = {
    ...ne(c),
    sourceRange: me(c.sourceRange.startTime, T),
    timelineStart: u,
    markers: L,
    beatMarkers: v,
    subtitleCues: F
  }, y = {
    ...ne(c),
    id: w,
    name: `${c.name} (Part 2)`,
    sourceRange: me(R, b),
    timelineStart: l,
    activeTakeId: E,
    takes: O,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: M,
    beatMarkers: P,
    subtitleCues: k
  };
  return s.clips.splice(d, 1, A, y), s.clips = mt(s.clips), o.revision = Ze(o.revision), Ce(o);
}
function Bl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = Wt(n, e);
  Ke(i, "ripple-delete clip");
  const s = We(o.sourceRange.duration, a), c = Ve(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const d of i.clips)
    if (Q(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = J(u, a), ba(d, m, a);
    }
  return i.clips = mt(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = Ze(n.revision), Ce(n);
}
function zl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i } = Et(n, e);
  if (Ke(i, "close track gaps"), i.clips.length === 0)
    return Ce(n);
  const o = mt(i.clips);
  let r = 0, s = 0, c = 0, d = !1;
  for (const u of o) {
    const m = u.timelineStart.value, l = $e(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, Ee(u.sourceRange.duration, a, "ceil").value), p = m + l;
    let f;
    m >= r ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const g = f - m;
    g !== 0 && (u.timelineStart = J(f, a), ba(u, g, a), d = !0), r = Math.max(r, p), s = Math.max(s, f + l);
  }
  return i.clips = mt(o), d && (n.revision = Ze(n.revision)), Ce(n);
}
function Vl(t, e, n) {
  const a = ne(t), { track: i, clip: o } = Wt(a, e);
  Ke(i, "promote take candidate");
  const r = o.takes.find((c) => c.id === n);
  if (!r)
    throw new H(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return o.activeTakeId === n && r.status === "active" && o.takes.filter((c) => c.status === "active").length === 1 && o.mediaRef.uri === r.mediaRef.uri || (o.activeTakeId = n, o.mediaRef = ne(r.mediaRef), o.takes = o.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), a.revision = Ze(a.revision)), Ce(a);
}
function jl(t, e, n, a) {
  const i = Ln.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s } = Et(o, e);
  Ke(s, "upsert subtitle cue");
  const c = s.clips.find((m) => m.id === n);
  if (!c)
    throw new H(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const d = ne(i.data);
  if (d.text.trim().length === 0)
    throw new H(
      "INVALID_ARGUMENT",
      `SubtitleCue "${d.id}" text must not be blank`
    );
  if (d.range.startTime.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `SubtitleCue "${d.id}" startTime cannot be negative (${d.range.startTime.value})`
    );
  if (d.range.duration.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `SubtitleCue "${d.id}" duration must be positive (${d.range.duration.value})`
    );
  if (!$e(d.range.startTime.rate, r) || !$e(d.range.duration.rate, r))
    throw new H(
      "RATE_MISMATCH",
      `SubtitleCue "${d.id}" range rates must match project fps (${r})`
    );
  for (const m of o.tracks)
    for (const l of m.clips)
      if (!(l.id === c.id && m.id === s.id) && l.subtitleCues.some((p) => p.id === d.id))
        throw new H(
          "DUPLICATE_ID",
          `SubtitleCue id "${d.id}" already exists on clip "${l.id}"`,
          { details: { cueId: d.id, conflictingClipId: l.id } }
        );
  const u = c.subtitleCues.findIndex((m) => m.id === d.id);
  return u >= 0 ? c.subtitleCues.splice(u, 1, d) : c.subtitleCues.push(d), c.subtitleCues.sort((m, l) => {
    const p = Q(m.range.startTime, l.range.startTime);
    return p !== 0 ? p : m.id.localeCompare(l.id);
  }), o.revision = Ze(o.revision), Ce(o);
}
function Hl(t, e, n, a) {
  const i = ne(t), { track: o } = Et(i, e);
  Ke(o, "delete subtitle cue");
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
  return r.subtitleCues.splice(s, 1), i.revision = Ze(i.revision), Ce(i);
}
function Gl(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = ne(t), { track: i } = Et(a, e);
  return i[n] = !i[n], a.revision = Ze(a.revision), Ce(a);
}
const kt = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, Va = {
  COPY_DST: 8,
  UNIFORM: 64
};
function qe(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ot(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function $n(t, e, n) {
  return t + (e - t) * n;
}
function pt(t, e, n) {
  return [$n(t[0], e[0], n), $n(t[1], e[1], n), $n(t[2], e[2], n)];
}
function Cc(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = qe(i > 0 ? (e - t.domainMin[0]) / i : 0), c = qe(o > 0 ? (n - t.domainMin[1]) / o : 0), d = qe(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, l = c * u, p = d * u, f = Math.floor(m), g = Math.floor(l), h = Math.floor(p), T = Math.min(u, f + 1), x = Math.min(u, g + 1), b = Math.min(u, h + 1), I = m - f, _ = l - g, R = p - h, S = ot(t, f, g, h), w = ot(t, T, g, h), E = ot(t, f, x, h), O = ot(t, T, x, h), L = ot(t, f, g, b), M = ot(t, T, g, b), v = ot(t, f, x, b), P = ot(t, T, x, b), F = pt(S, w, I), k = pt(E, O, I), A = pt(L, M, I), y = pt(v, P, I), C = pt(F, k, _), $ = pt(A, y, _);
  return pt(C, $, R);
}
function Rc(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(qe(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(qe(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(qe(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function Pn(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = a(c / o, s / o, r / o);
        i.push(qe(d), qe(u), qe(m));
      }
  return ro.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
function Wl() {
  const t = Pn(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = Math.pow(1 - r, 1.5), c = Math.pow(r, 1.25), d = a - 0.1 * s + 0.14 * c, u = i + 0.03 * s + 0.03 * c, m = o + 0.14 * s - 0.12 * c;
      return [d, u, m];
    }
  ), e = Pn(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (a, i, o) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(a) * 1.04, s(i) * 1.01, s(o) * 0.93];
    }
  ), n = Pn(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = qe((r - 0.5) * 1.35 + 0.5);
      return [s, s, s];
    }
  );
  return [t, e, n];
}
const Oc = (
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
), zi = (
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
${Oc}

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
    Ja.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${zi}`
    ])
  )
);
function Vt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function rt(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function st(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = Vt((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function Vi(t, e = "easeInOut") {
  const n = Vt(t);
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
function He(t, e, n) {
  const a = t.width, i = t.height, o = Vt(e) * (a - 1), r = Vt(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), d = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, l = r - c, p = (c * a + s) * 4, f = (c * a + d) * 4, g = (u * a + s) * 4, h = (u * a + d) * 4, T = t.data, x = (b) => {
    const I = (T[p + b] ?? 0) * (1 - m) + (T[f + b] ?? 0) * m, _ = (T[g + b] ?? 0) * (1 - m) + (T[h + b] ?? 0) * m;
    return I * (1 - l) + _ * l;
  };
  return [x(0), x(1), x(2), x(3)];
}
function Nc(t, e, n) {
  const a = t.width, i = t.height, o = Vt(n.progress), r = Vi(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const g = new Uint8ClampedArray(a * i * 4);
    for (let h = 0; h < i; h++) {
      const T = i > 1 ? h / (i - 1) : 0;
      for (let x = 0; x < a; x++) {
        const b = a > 1 ? x / (a - 1) : 0, I = (h * a + x) * 4, [_, R, S, w] = He(e, b, T);
        g[I] = rt(_), g[I + 1] = rt(R), g[I + 2] = rt(S), g[I + 3] = rt(w);
      }
    }
    return { width: a, height: i, data: g };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = a / Math.max(1, i), p = Math.hypot(0.5 * l, 0.5), f = e.width === a && e.height === i;
  for (let g = 0; g < i; g++) {
    const h = i > 1 ? g / (i - 1) : 0;
    for (let T = 0; T < a; T++) {
      const x = a > 1 ? T / (a - 1) : 0, b = (g * a + T) * 4, I = t.data[b] ?? 0, _ = t.data[b + 1] ?? 0, R = t.data[b + 2] ?? 0, S = t.data[b + 3] ?? 255;
      let w, E, O, L;
      f ? (w = e.data[b] ?? 0, E = e.data[b + 1] ?? 0, O = e.data[b + 2] ?? 0, L = e.data[b + 3] ?? 255) : [w, E, O, L] = He(e, x, h);
      let M = I, v = _, P = R, F = S;
      switch (n.presetId) {
        case "fade": {
          M = I + (w - I) * r, v = _ + (E - _) * r, P = R + (O - R) * r, F = S + (L - S) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const k = r * 2;
            M = I * (1 - k), v = _ * (1 - k), P = R * (1 - k), F = S + (255 - S) * k;
          } else {
            const k = (r - 0.5) * 2;
            M = w * k, v = E * k, P = O * k, F = 255 + (L - 255) * k;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const k = r * 2;
            M = I + (255 - I) * k, v = _ + (255 - _) * k, P = R + (255 - R) * k, F = S + (255 - S) * k;
          } else {
            const k = (r - 0.5) * 2;
            M = 255 + (w - 255) * k, v = 255 + (E - 255) * k, P = 255 + (O - 255) * k, F = 255 + (L - 255) * k;
          }
          break;
        }
        case "wipeleft": {
          const k = 1 - r, A = st(k - c * 0.15, k + c * 0.15, x);
          M = I + (w - I) * A, v = _ + (E - _) * A, P = R + (O - R) * A, F = S + (L - S) * A;
          break;
        }
        case "wiperight": {
          const k = 1 - st(r - c * 0.15, r + c * 0.15, x);
          M = I + (w - I) * k, v = _ + (E - _) * k, P = R + (O - R) * k, F = S + (L - S) * k;
          break;
        }
        case "wipeup": {
          const k = 1 - r, A = st(k - c * 0.15, k + c * 0.15, h);
          M = I + (w - I) * A, v = _ + (E - _) * A, P = R + (O - R) * A, F = S + (L - S) * A;
          break;
        }
        case "wipedown": {
          const k = 1 - st(r - c * 0.15, r + c * 0.15, h);
          M = I + (w - I) * k, v = _ + (E - _) * k, P = R + (O - R) * k, F = S + (L - S) * k;
          break;
        }
        case "slideleft": {
          const k = x + r;
          [M, v, P, F] = k <= 1 ? He(t, k, h) : He(e, k - 1, h);
          break;
        }
        case "slideright": {
          const k = x - r;
          [M, v, P, F] = k >= 0 ? He(t, k, h) : He(e, k + 1, h);
          break;
        }
        case "circleopen": {
          const k = Math.hypot((x - 0.5) * l, h - 0.5), A = r * (p + c), y = 1 - st(A - c, A, k);
          M = I + (w - I) * y, v = _ + (E - _) * y, P = R + (O - R) * y, F = S + (L - S) * y;
          break;
        }
        case "circleclose": {
          const k = Math.hypot((x - 0.5) * l, h - 0.5), A = (1 - r) * (p + c), y = st(A - c, A, k);
          M = I + (w - I) * y, v = _ + (E - _) * y, P = R + (O - R) * y, F = S + (L - S) * y;
          break;
        }
        case "pixelize": {
          const k = Math.min(r, 1 - r), A = Math.ceil(k * 20) / 20, y = Math.max(1, Math.floor(u * (1 - A * 0.85))), C = Math.max(1, Math.floor(m * (1 - A * 0.85))), $ = (Math.floor(x * y) + 0.5) / y, D = (Math.floor(h * C) + 0.5) / C, N = He(t, $, D), z = He(e, $, D);
          M = N[0] + (z[0] - N[0]) * r, v = N[1] + (z[1] - N[1]) * r, P = N[2] + (z[2] - N[2]) * r, F = N[3] + (z[3] - N[3]) * r;
          break;
        }
        case "radial": {
          const A = (Math.atan2(h - 0.5, x - 0.5) + Math.PI) / (2 * Math.PI), y = 1 - st(r - c * 0.2, r + c * 0.2, A);
          M = I + (w - I) * y, v = _ + (E - _) * y, P = R + (O - R) * y, F = S + (L - S) * y;
          break;
        }
        case "crosszoom": {
          const k = st(0.15, 0.85, r), A = Math.sin(r * Math.PI) * d, y = 0.5 + (x - 0.5) / (1 + A * 1.4), C = 0.5 + (h - 0.5) / (1 + A * 1.4), $ = 0.5 + (x - 0.5) * (1 + (1 - r) * d * 0.6), D = 0.5 + (h - 0.5) * (1 + (1 - r) * d * 0.6), N = He(t, y, C), z = He(e, $, D);
          M = N[0] + (z[0] - N[0]) * k, v = N[1] + (z[1] - N[1]) * k, P = N[2] + (z[2] - N[2]) * k, F = N[3] + (z[3] - N[3]) * k;
          break;
        }
      }
      s[b] = rt(M), s[b + 1] = rt(v), s[b + 2] = rt(P), s[b + 3] = rt(F);
    }
  }
  return { width: a, height: i, data: s };
}
class ze extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function ja(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function $c(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !ja(i))
        throw new ze(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!ja(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new ze(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new ze(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!co.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new ze(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function Pc(t) {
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
function Dc(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function ji(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new ze(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && $c(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new ze(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    i.set(f.id, []);
  for (const f of t.edges) {
    if (a.has(f.id))
      throw new ze(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (a.add(f.id), !e.has(f.fromNodeId))
      throw new ze(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new ze(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new ze(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const g = i.get(f.toNodeId);
    g && g.push(f);
  }
  const o = so(Pc(t));
  if (o.hasCycle)
    throw new ze(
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
    const g = i.get(f) ?? [];
    for (const h of g)
      d.has(h.fromNodeId) || (d.add(h.fromNodeId), u.push(h.fromNodeId));
  }
  const m = {}, l = [], p = [];
  return o.topologicalOrder.forEach((f, g) => {
    m[f] = g;
    const h = e.get(f);
    if (!h) return;
    const T = i.get(f) ?? [];
    let x = null, b = null;
    const I = [];
    for (const R of T)
      I.push(R.fromNodeId), Dc(R.toPort) ? b === null && (b = R.fromNodeId) : x === null ? x = R.fromNodeId : b === null && (b = R.fromNodeId);
    const _ = d.has(f);
    _ ? p.push(f) : r.push(
      `Node "${h.id}" (${h.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: g,
      node: h,
      shaderKey: h.kind,
      primaryInputNodeId: x,
      secondaryInputNodeId: b,
      inputNodeIds: I,
      reachable: _,
      willExecute: _ && h.enabled
    });
  }), {
    graphId: t.id,
    graphName: t.name,
    topologicalOrder: o.topologicalOrder,
    topologicalIndexById: m,
    outputNodeId: c.id,
    reachableNodeIds: p,
    steps: l,
    warnings: r
  };
}
const va = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function Xe(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ge(t) {
  const e = Math.round(Xe(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function Lc(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Ha(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function dt(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function Xl(t, e, n = {}) {
  const a = n.frameIndex ?? 0, o = Lc(n.clipSeed ?? "default_clip") % 60 / 360, r = n.includeChromaPatch ?? !1, s = new Uint8ClampedArray(t * e * 4), c = [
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
  ], d = c.length, u = a * 7 % Math.max(1, t) / Math.max(1, t);
  for (let m = 0; m < e; m++) {
    const l = e > 1 ? m / (e - 1) : 0;
    for (let p = 0; p < t; p++) {
      const f = t > 1 ? p / (t - 1) : 0;
      let g = 0, h = 0, T = 0;
      if (l < 0.26) {
        const b = Math.min(d - 1, Math.floor(f * d)), I = c[b] ?? [0.5, 0.5, 0.5];
        g = I[0], h = I[1], T = I[2];
      } else if (l < 0.78) {
        const b = 0.5 + Math.sin(a * 0.08 + o * Math.PI * 2) * 0.08, I = 0.52, _ = (f - b) * (t / Math.max(1, e)), R = l - I, S = Math.sqrt(_ * _ + R * R), w = Xe(1 - S * 0.95);
        if (g = 0.09 + 0.16 * w + 0.05 * f, h = 0.12 + 0.18 * w + 0.04 * (1 - l), T = 0.2 + 0.25 * w + 0.08 * (1 - f), S < 0.2) {
          const E = _ / 0.2, O = R / 0.2, L = Math.sqrt(Math.max(0, 1 - E * E - O * O)), M = Math.max(0, E * -0.5 + O * -0.55 + L * 0.67), v = Math.pow(1 - L, 2.2), P = Math.pow(Math.max(0, E * -0.35 + O * -0.45 + L * 0.82), 18);
          g = 0.14 + 0.55 * M + 0.22 * v + 0.7 * P, h = 0.16 + 0.46 * M + 0.36 * v + 0.72 * P, T = 0.22 + 0.42 * M + 0.52 * v + 0.78 * P;
        }
        if (f > 0.05 && f < 0.18 && l > 0.36 && l < 0.68) {
          const E = (l - 0.36) / 0.32;
          g = 0.76 - E * 0.24, h = 0.56 - E * 0.21, T = 0.44 - E * 0.18;
        }
        if (f > 0.82 && f < 0.95 && l > 0.36 && l < 0.68)
          if (r)
            g = 0.05, h = 0.78, T = 0.15;
          else {
            const E = (l - 0.36) / 0.32;
            g = 0.12 + E * 0.12, h = 0.62 - E * 0.18, T = 0.78 - E * 0.12;
          }
      } else
        g = f, h = f, T = f, Math.abs(f - u) < 0.015 && (g = 0.22, h = 0.74, T = 0.97);
      const x = (m * t + p) * 4;
      s[x] = ge(g), s[x + 1] = ge(h), s[x + 2] = ge(T), s[x + 3] = 255;
    }
  }
  return { width: t, height: e, data: s };
}
function Fc(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, d = a.tint / 100;
  o *= 1 + c * 0.25 + d * 0.08, r *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), l = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, l), a.shadows !== 0 || a.highlights !== 0) {
    const f = Xe(0.2126 * o + 0.7152 * r + 0.0722 * s), g = (1 - f) * (1 - f), h = f * f, T = a.shadows * 0.35 * g + a.highlights * 0.35 * h;
    o += T, r += T, s += T;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const p = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = p + (o - p) * a.saturation, r = p + (r - p) * a.saturation, s = p + (s - p) * a.saturation, [Xe(o), Xe(r), Xe(s)];
}
function Uc(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, d] = Fc(i, o, r, e);
    n[a] = ge(s), n[a + 1] = ge(c), n[a + 2] = ge(d), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function Bc(t, e, n) {
  const a = Xe(n);
  if (a <= 0)
    return dt(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [d, u, m] = Cc(e, r, s, c);
    i[o] = ge(r + (d - r) * a), i[o + 1] = ge(s + (u - s) * a), i[o + 2] = ge(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function zc(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = Xe(e.opacity);
  for (let p = 0; p < a; p++)
    for (let f = 0; f < n; f++) {
      const g = f - o - e.translateX, h = p - r - e.translateY, T = g * c - h * d, x = g * d + h * c, b = T * u + o, I = x * m + r, _ = (p * n + f) * 4;
      if (b < 0 || I < 0 || b >= n || I >= a || u === 0 || m === 0) {
        i[_] = 0, i[_ + 1] = 0, i[_ + 2] = 0, i[_ + 3] = 0;
        continue;
      }
      const R = Math.floor(b), S = Math.floor(I), w = Math.min(n - 1, R + 1), E = Math.min(a - 1, S + 1), O = b - R, L = I - S, M = (S * n + R) * 4, v = (S * n + w) * 4, P = (E * n + R) * 4, F = (E * n + w) * 4;
      for (let k = 0; k < 4; k++) {
        const A = t.data[M + k] ?? 0, y = t.data[v + k] ?? 0, C = t.data[P + k] ?? 0, $ = t.data[F + k] ?? 0, D = A + (y - A) * O, N = C + ($ - C) * O, z = D + (N - D) * L;
        i[_ + k] = Math.round(k === 3 ? z * l : z);
      }
    }
  return { width: n, height: a, data: i };
}
function Dn(t, e, n) {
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
function Vc(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = Xe(a);
  for (let c = 0; c < o; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), l = (c * i + u) * 4, p = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, g = (t.data[l + 1] ?? 0) / 255, h = (t.data[l + 2] ?? 0) / 255, T = (t.data[l + 3] ?? 255) / 255, x = (e.data[p] ?? 0) / 255, b = (e.data[p + 1] ?? 0) / 255, I = (e.data[p + 2] ?? 0) / 255, _ = (e.data[p + 3] ?? 255) / 255 * s, R = Dn(f, x, n), S = Dn(g, b, n), w = Dn(h, I, n);
      r[l] = ge(f + (R - f) * _), r[l + 1] = ge(g + (S - g) * _), r[l + 2] = ge(h + (w - h) * _), r[l + 3] = ge(Math.min(1, T + _ * (1 - T)));
    }
  }
  return { width: i, height: o, data: r };
}
function jc(t, e) {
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
function tn(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -r; f <= r; f++) {
        const g = e[f + r] ?? 0, h = n ? Math.min(a - 1, Math.max(0, c + f)) : c, x = ((n ? s : Math.min(i - 1, Math.max(0, s + f))) * a + h) * 4;
        d += (t.data[x] ?? 0) * g, u += (t.data[x + 1] ?? 0) * g, m += (t.data[x + 2] ?? 0) * g, l += (t.data[x + 3] ?? 0) * g;
      }
      const p = (s * a + c) * 4;
      o[p] = Math.round(d), o[p + 1] = Math.round(u), o[p + 2] = Math.round(m), o[p + 3] = Math.round(l);
    }
  return { width: a, height: i, data: o };
}
function Qn(t, e) {
  if (e.radius <= 0)
    return dt(t);
  const n = jc(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return tn(t, n, !0);
  if (e.direction === "vertical")
    return tn(t, n, !1);
  const a = tn(t, n, !0);
  return tn(a, n, !1);
}
function Hc(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return dt(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, d = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = ge(r * u * e.tint[0]), n[o + 1] = ge(s * u * e.tint[1]), n[o + 2] = ge(c * u * e.tint[2]), n[o + 3] = 255;
    } else
      n[o] = 0, n[o + 1] = 0, n[o + 2] = 0, n[o + 3] = 255;
  }
  const a = Qn(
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
function Ga(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function Gc(t, e, n) {
  const a = Math.max(1e-5, e - t), i = Xe((n - t) / a);
  return i * i * (3 - 2 * i);
}
function Wc(t, e) {
  const [n, a] = Ga(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const d = (t.data[o + 3] ?? 255) / 255, [u, m] = Ga(r, s, c), l = Math.hypot(u - n, m - a), p = Gc(
      e.similarity,
      e.similarity + Math.max(1e-3, e.smoothness),
      l
    );
    if (e.spillSuppression > 0) {
      const f = (1 - p) * e.spillSuppression;
      if (e.keyColor[1] >= e.keyColor[2]) {
        const g = (r + c) * 0.5;
        s > g && (s = s - (s - g) * f);
      } else {
        const g = (r + s) * 0.5;
        c > g && (c = c - (c - g) * f);
      }
    }
    i[o] = ge(r), i[o + 1] = ge(s), i[o + 2] = ge(c), i[o + 3] = ge(d * p);
  }
  return { width: t.width, height: t.height, data: i };
}
function ea(t, e = va) {
  const n = Date.now(), a = ji(t.graph), i = /* @__PURE__ */ new Map();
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
      o.set(d.node.id, dt(u)), s.push(d.node.id);
      continue;
    }
    r.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(d.node.id, dt(l));
        break;
      }
      case "color_grade": {
        o.set(d.node.id, Uc(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        l ? o.set(
          d.node.id,
          Bc(u, l, m.params.intensity)
        ) : o.set(d.node.id, dt(u));
        break;
      }
      case "transform": {
        o.set(d.node.id, zc(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? u : u;
        o.set(
          d.node.id,
          Vc(u, l, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        o.set(
          d.node.id,
          Qn(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        o.set(d.node.id, Qn(u, m.params));
        break;
      }
      case "vfx_glow": {
        o.set(d.node.id, Hc(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(d.node.id, Wc(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? Ha(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? Ha(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          d.node.id,
          Nc(u, l, m.params)
        );
        break;
      }
      case "output": {
        o.set(d.node.id, dt(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? dt(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Xc {
  canvas = null;
  capability;
  constructor(e = va) {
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
    const n = ea(e, this.capability);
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
const At = (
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
), qc = (
  /* wgsl */
  `
${At}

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
), Yc = (
  /* wgsl */
  `
${At}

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
), Kc = (
  /* wgsl */
  `
${At}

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
), Zc = (
  /* wgsl */
  `
${At}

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
), Jc = (
  /* wgsl */
  `
${At}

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
), Qc = (
  /* wgsl */
  `
${At}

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
function el(t) {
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
function tl(t, e) {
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
function Hi() {
  return globalThis.navigator ?? null;
}
function nl(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function al(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : Hi();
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
    const i = nl(a, n.isFallbackAdapter);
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
function ht(t, e, n, a) {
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
function il(t) {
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
class ql {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Xc(va);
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
    }, r = await al(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : Hi();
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
      const p = ht(
        u,
        "ovs-color-grade",
        qc,
        l
      ), f = ht(u, "ovs-lut-3d", Yc, l), g = ht(
        u,
        "ovs-transform-blend",
        Kc,
        l
      ), h = ht(u, "ovs-blur", Zc, l), T = ht(u, "ovs-vfx-glow", Jc, l), x = ht(
        u,
        "ovs-vfx-chroma-key",
        Qc,
        l
      ), b = ht(
        u,
        "ovs-vfx-transition",
        zi,
        l
      ), I = u.createSampler({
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
        linearSampler: I,
        colorGradePipeline: p,
        lut3dPipeline: f,
        transformBlendPipeline: g,
        blurPipeline: h,
        vfxGlowPipeline: T,
        vfxChromaKeyPipeline: x,
        vfxTransitionPipeline: b,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = r, this.initializing = !1;
      const _ = this.pendingFrame;
      return this.pendingFrame = null, _ && this.renderFrame(_), this.capability;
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
      usage: kt.TEXTURE_BINDING | kt.COPY_DST
    }), r = Rc(n);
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
      usage: Va.UNIFORM | Va.COPY_DST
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
      return this.pendingFrame = e, ea(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), a = this.gpuResources, i = ji(e.graph), o = ea(e, this.capability), r = [], s = [], c = (d, u) => {
      const m = a.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: kt.TEXTURE_BINDING | kt.COPY_DST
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
        for (const [E, O] of Object.entries(e.secondarySources))
          l.set(E, c(`ovs-source-${E}`, O));
      let p = null;
      const f = () => (p || (p = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), p), g = /* @__PURE__ */ new Map();
      for (const E of e.luts ?? [])
        g.set(E.id, E);
      const h = (E) => {
        const O = a.device.createTexture({
          label: E,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: kt.RENDER_ATTACHMENT | kt.TEXTURE_BINDING
        });
        return r.push(O), O;
      }, T = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), x = a.context.getCurrentTexture().createView(), b = /* @__PURE__ */ new Map(), I = i.steps.filter(
        (E) => E.willExecute && E.node.kind !== "input" && E.node.kind !== "output"
      ), _ = I.length > 0 ? I[I.length - 1].node.id : null, R = (E, O) => {
        for (let L = O + 1; L < i.steps.length; L++) {
          const M = i.steps[L];
          if (!(!M || !M.reachable || M.node.kind === "output") && (M.primaryInputNodeId === E || M.secondaryInputNodeId === E))
            return !0;
        }
        return !1;
      }, S = (E, O, L) => {
        const M = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${E}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(M);
        const v = a.device.createBindGroup({
          label: `ovs-bg-identity-${E}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: O.createView() },
            { binding: 2, resource: { buffer: M } }
          ]
        }), P = T.beginRenderPass({
          label: `ovs-pass-identity-${E}`,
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
      let w = !1;
      for (let E = 0; E < i.steps.length; E++) {
        const O = i.steps[E];
        if (!O.reachable) continue;
        const L = O.primaryInputNodeId !== null ? b.get(O.primaryInputNodeId) ?? m : m, M = O.secondaryInputNodeId !== null ? b.get(O.secondaryInputNodeId) ?? L : L;
        if (!O.willExecute) {
          b.set(O.node.id, L);
          continue;
        }
        const { node: v } = O;
        if (v.kind === "input") {
          const y = l.get(v.params.sourceSlot) ?? m;
          b.set(v.id, y);
          continue;
        }
        if (v.kind === "output") {
          b.set(v.id, L);
          continue;
        }
        const P = v.id === _ && !R(v.id, E), F = P ? null : h(`ovs-node-${v.id}`), k = F ? F.createView() : x;
        if (P && (w = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const y = v.params.radius, C = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), $ = (D, N, z, q, U) => {
            const W = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${D}`,
              new Float32Array([q, U, y, C])
            );
            s.push(W);
            const Y = a.device.createBindGroup({
              label: `ovs-bg-blur-${D}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: N.createView() },
                { binding: 2, resource: { buffer: W } }
              ]
            }), oe = T.beginRenderPass({
              label: `ovs-pass-blur-${D}`,
              colorAttachments: [
                {
                  view: z,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            oe.setPipeline(a.blurPipeline), oe.setBindGroup(0, Y), oe.draw(3, 1, 0, 0), oe.end();
          };
          if (v.params.direction === "both" && y > 0) {
            const D = h(`ovs-blur-h-${v.id}`);
            $(`${v.id}-h`, L, D.createView(), 1 / Math.max(1, d), 0), $(`${v.id}-v`, D, k, 0, 1 / Math.max(1, u));
          } else {
            const D = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), N = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            $(v.id, L, k, D, N);
          }
          F && b.set(v.id, F);
          continue;
        }
        const A = T.beginRenderPass({
          label: `ovs-pass-${v.id}`,
          colorAttachments: [
            {
              view: k,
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
            el(v.params)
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
          A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, C), A.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const y = v.params.lutId ? g.get(v.params.lutId) : void 0;
          if (y) {
            const C = this.getOrUploadLutTexture(a, y), $ = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${v.id}`,
              tl(y, v.params.intensity)
            );
            s.push($);
            const D = a.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: L.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: C.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: $ } }
              ]
            });
            A.setPipeline(a.lut3dPipeline), A.setBindGroup(0, D), A.draw(3, 1, 0, 0);
          } else {
            const C = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(C);
            const $ = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: L.createView() },
                { binding: 2, resource: { buffer: C } }
              ]
            });
            A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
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
          ]), C = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${v.id}`,
            y
          );
          s.push(C);
          const $ = a.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: L.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const y = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            il(v.params.mode),
            d / Math.max(1, u)
          ]), C = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${v.id}`,
            y
          );
          s.push(C);
          const $ = a.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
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
          const C = a.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          A.setPipeline(a.vfxGlowPipeline), A.setBindGroup(0, C), A.draw(3, 1, 0, 0);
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
          A.setPipeline(a.vfxChromaKeyPipeline), A.setBindGroup(0, C), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const y = ei(v.params.presetId), C = Vi(
            v.params.progress,
            v.params.easing ?? "linear"
          ), $ = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${v.id}`,
            new Float32Array([
              C,
              y.wgslIndex,
              v.params.smoothness ?? 0.25,
              v.params.strength ?? 0.4,
              v.params.squaresX ?? 16,
              v.params.squaresY ?? 10,
              d / Math.max(1, u),
              0
            ])
          );
          s.push($);
          const D = a.device.createBindGroup({
            label: `ovs-bg-transition-${v.id}`,
            layout: a.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: $ } }
            ]
          });
          A.setPipeline(a.vfxTransitionPipeline), A.setBindGroup(0, D), A.draw(3, 1, 0, 0);
        }
        A.end(), F && b.set(v.id, F);
      }
      if (!w) {
        const E = b.get(i.outputNodeId) ?? m;
        S(i.outputNodeId, E, x);
      }
      a.device.queue.submit([T.finish()]);
      for (const E of r)
        E.destroy();
      for (const E of s)
        E.destroy();
      return {
        ...o,
        capability: this.capability,
        renderTimeMs: Math.max(0, Date.now() - n)
      };
    } catch (d) {
      for (const p of r)
        p.destroy();
      for (const p of s)
        p.destroy();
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
  Vl as $,
  bl as A,
  As as B,
  xr as C,
  Ca as D,
  G as E,
  wl as F,
  fa as G,
  Ci as H,
  xl as I,
  Sl as J,
  kl as K,
  Ic as L,
  ca as M,
  ze as N,
  kc as O,
  la as P,
  Nl as Q,
  _c as R,
  $l as S,
  yl as T,
  Il as U,
  Ml as V,
  ql as W,
  hr as X,
  gl as Y,
  H as Z,
  Gl as _,
  Ha as a,
  Ul as a0,
  Dl as a1,
  Ll as a2,
  Fl as a3,
  Bl as a4,
  zl as a5,
  jl as a6,
  Hl as a7,
  kr as a8,
  ll as a9,
  ul as aa,
  pl as ab,
  _r as b,
  Wl as c,
  Ii as d,
  ji as e,
  fl as f,
  Xl as g,
  cl as h,
  hl as i,
  dl as j,
  ml as k,
  Rr as l,
  sa as m,
  Ol as n,
  Rl as o,
  al as p,
  Al as q,
  ea as r,
  El as s,
  Tl as t,
  Zo as u,
  Cl as v,
  vl as w,
  _l as x,
  Pl as y,
  Lt as z
};
