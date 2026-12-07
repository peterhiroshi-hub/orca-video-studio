/* Bundled offline from IcestoneTech/video-studio-core@a702b9d1bdd79868c32a81abbefc241753e982b8 (@ovs/workbench-ui) */
import { C as Xa, P as ta, O as qa, a as Ya, b as Xi, M as Tt, c as Kt, d as Et, e as qi, f as ne, v as na, G as fn, g as Yi, h as me, s as Lt, i as J, T as Ki, V as aa, A as Ka, j as Za, k as Zi, l as Ji, m as Qi, r as eo, n as Ft, F as Ja, o as pn, p as to, q as Q, t as xe, u as Te, w as no, x as He, y as Ge, z as Qa, L as ei, B as Ee, D as ti, R as hn, E as Ae, H as ao, I as sn, W as yn, S as Fn, J as io, K as oo, N as ro, Q as so, U as co, X as lo } from "./core-schema.js";
import { e as Se, c as Gt, s as B, n as W, b as ve, f as ni, r as gn, o as le, a as ce, l as Fe, d as uo, Z as $t } from "./zod-vendor.js";
import { c as mo } from "./anime-vendor.js";
Se([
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
const fo = Gt([
  B(),
  W().finite(),
  ve(),
  ni()
]), po = gn(B(), fo), ho = /* @__PURE__ */ new Set([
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
]), go = [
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
], bo = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, vo = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], qe = "[REDACTED]";
function ai(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function Mn(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function yo(t) {
  return ai(t).join("_");
}
function on(t, e) {
  const n = ai(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === yo(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (ho.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of go)
      if (i === r && o === s)
        return !0;
  }
  return bo.test(t);
}
function Ie(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const a = [...new Set(e.secretValues)].filter((i) => i.length > 0).sort((i, o) => o.length - i.length);
    for (const i of a) {
      if (n === i)
        return qe;
      if (i.length >= 3)
        n.includes(i) && (n = n.split(i).join(qe));
      else if (i.length === 2) {
        const o = new RegExp(
          `(?<![A-Za-z0-9])${Mn(i)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(o, qe);
      } else {
        const o = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${Mn(i)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(o, qe);
      }
    }
  }
  for (const a of vo)
    n = n.replace(a, qe);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const a of e.secretEnvVars) {
      if (!a)
        continue;
      const i = new RegExp(
        `(["']?${Mn(a)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(i, qe);
    }
  return n;
}
const Mo = 8;
function lt(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > Mo)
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
    r !== void 0 && (o.code = lt(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = lt(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (on(c, e) ? o[c] = qe : o[c] = lt(d, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => lt(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      on(c, e) ? o[c] = qe : o[c] = lt(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => lt(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    on(o, e) ? i[o] = qe : i[o] = lt(r, e, n + 1, a);
  return Object.freeze(i);
}
function ia(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    on(a, e) ? n[a] = qe : typeof i == "string" ? n[a] = Ie(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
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
    ), a.cause !== void 0 && (this.cause = lt(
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
function $e(t) {
  return t instanceof G;
}
function ko(t, e) {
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
const ii = "1.0.0", oi = Se([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), xo = Se([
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
]), So = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, _o = B().regex(
  So,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), ri = Gt([
  xo,
  _o
]), si = Se([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), Ma = /^[a-z0-9][a-z0-9._-]{1,63}$/, wo = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, To = /^[A-Z][A-Z0-9_]{1,127}$/, Eo = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function Ao(t) {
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
    return !i || !Ao(o) ? null : { host: i, port: o };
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
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => Eo.test(i));
}
function Co(t) {
  const e = oa(t);
  return e ? ra(e.host, !0) : !1;
}
function ci(t) {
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
function Un(t, e) {
  const n = ci(t);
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
function Bn(t) {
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
  const n = Bn(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = Bn(a);
    if (i && (i === "/" || n === i || n.startsWith(`${i}/`)))
      return !0;
  }
  return !1;
}
const Ro = B().min(1).refine(Co, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), Oo = B().min(1).refine((t) => Bn(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), No = B().regex(
  To,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), $o = le({
  networkHosts: ce(Ro).default([]),
  filesystemRoots: ce(Oo).default([]),
  requiresHostBinary: ve().default(!1),
  secretEnvVars: ce(No).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), li = le({
  id: B().regex(
    Ma,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: B().regex(wo, "Connector version must be valid SemVer"),
  displayName: B().min(1).max(120),
  description: B().max(500).optional(),
  kind: oi,
  capabilities: ce(ri).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: $o,
  fallbackStrategy: si,
  fallbackConnectorId: B().regex(
    Ma,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: ve().default(!1),
  providerId: ta.optional(),
  tier: Xa.optional(),
  headlessOnly: ve().optional()
});
function di(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: $t.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: $t.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: $t.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: $t.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: $t.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const Po = li.superRefine(di), Do = le({
  kind: Fe("stdio"),
  command: B().min(1),
  args: ce(B()),
  cwd: B().min(1).optional()
}), Lo = le({
  kind: Fe("streamable-http"),
  endpointUrl: B().url(),
  authHeaderName: B().min(1).optional(),
  authSecretEnvVar: B().min(1).optional()
}), Fo = uo("kind", [
  Do,
  Lo
]), Uo = Se([
  "passthrough",
  "ovs_standard_adapter"
]), Bo = le({
  capability: B().min(1),
  mcpToolName: B().min(1),
  inputMappingMode: Uo,
  timeoutMs: W().int().positive().optional()
}), zo = li.extend({
  kind: Fe("mcp-external"),
  headlessOnly: Fe(!0),
  tier: Fe("external_enhanced"),
  isMock: Fe(!1).default(!1),
  transport: Fo,
  toolBindings: ce(Bo).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(di);
function ui(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function It(t) {
  const e = Po.parse(t), n = Object.freeze({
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
const mi = Se([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), cn = le({
  connectorId: B().min(1).optional(),
  status: mi,
  latencyMs: W().finite().nonnegative(),
  checkedAt: B().min(1),
  diagnostics: po.default({}),
  remediationHints: ce(B().min(1)).default([])
}), Vo = le({
  total: W().int().nonnegative(),
  ready: W().int().nonnegative(),
  degraded: W().int().nonnegative(),
  unavailable: W().int().nonnegative(),
  misconfigured: W().int().nonnegative()
});
le({
  overallStatus: mi,
  checkedAt: B().min(1),
  totalDurationMs: W().finite().nonnegative(),
  counts: Vo,
  reports: gn(B(), cn),
  entries: ce(cn)
});
function jo(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function ke(t, e, n) {
  const a = cn.parse(e), i = ia(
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
const Ho = le({
  networkHosts: ce(B()),
  filesystemRoots: ce(B()),
  requiresHostBinary: ve(),
  requiredSecretEnvVars: ce(B()),
  missingSecretEnvVars: ce(B())
}), Go = le({
  id: B().min(1),
  version: B().min(1),
  displayName: B().min(1),
  kind: oi,
  tier: Xa.optional(),
  headlessOnly: ve().optional(),
  capabilities: ce(ri),
  fallbackStrategy: si,
  fallbackConnectorId: B().nullable(),
  isMock: ve(),
  sandboxSummary: Ho,
  health: cn.nullable()
}), Wo = le({
  total: W().int().nonnegative(),
  ready: W().int().nonnegative(),
  degraded: W().int().nonnegative(),
  unavailable: W().int().nonnegative(),
  misconfigured: W().int().nonnegative(),
  unchecked: W().int().nonnegative(),
  byKind: le({
    "ai-provider": W().int().nonnegative(),
    "dcc-bridge": W().int().nonnegative(),
    "webgpu-effect": W().int().nonnegative(),
    "lut-pack": W().int().nonnegative(),
    "audio-subtitle": W().int().nonnegative(),
    exporter: W().int().nonnegative(),
    "mcp-external": W().int().nonnegative().default(0)
  })
}), Xo = le({
  schemaVersion: Fe(Ya),
  coreSchemaVersion: Fe(qa),
  connectorSdkVersion: Fe(ii),
  generatedAt: B().min(1),
  generatedAtMs: W().int().nonnegative(),
  summary: Wo,
  connectors: ce(Go)
});
function ka() {
  return globalThis;
}
class qo {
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
function xa(t, e, n) {
  const a = new qo();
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
    const p = ka();
    typeof p.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = p.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (ka().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (p) => a.signal.aborted ? (p.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, g) => {
    let h = !1;
    const T = (k) => {
      h || (h = !0, s.delete(T), g(k));
    };
    s.add(T), p.then(
      (k) => {
        s.delete(T), !h && (h = !0, f(k));
      },
      (k) => {
        s.delete(T), !h && (h = !0, g(k));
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
const Yo = 5e3, Ko = 3e4;
function Zo(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Sa(t, e, n) {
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
class Jo {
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
    return ko(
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
      n = It(e.manifest);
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
    const i = Sa(
      n.timeoutMs,
      Yo,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = xa(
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
      const g = ke(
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
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || $e(d) && d.code === "TIMEOUT", l = s.isParentAborted() || $e(d) && d.code === "ABORTED", p = $e(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? Ie(d.message, c) : Ie(String(d), c), g = ke(
        e,
        {
          connectorId: e,
          status: p,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: $e(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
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
    const s = jo(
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
    const o = Sa(
      a.timeoutMs,
      Ko,
      e
    );
    this.assertCapabilities(i.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(i.manifest, a);
    const r = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(i.manifest);
      const M = await this.executeSingle(
        i,
        n,
        a,
        o,
        !1
      ), w = Math.max(0, this.now() - r), R = i.manifest.isMock, S = Object.freeze(R ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: M,
        durationMs: w,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: R,
        warnings: S
      });
    } catch (M) {
      if (s = this.normalizeInvocationError(M, i.manifest), !this.isFallbackEligibleError(s, a))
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
    } catch (M) {
      const w = this.normalizeInvocationError(
        M,
        l.manifest
      );
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${w.code})`,
        {
          connectorId: l.manifest.id,
          retryable: w.retryable,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackErrorCode: w.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ...w.remediationHints
          ],
          redactionContext: this.buildRedactionContext(l.manifest),
          cause: w
        }
      );
    }
    const p = Math.max(0, this.now() - r), f = s.code === "TIMEOUT" ? o : Math.max(1, o - p), g = await this.executeSingle(
      l,
      n,
      a,
      f,
      !0
    ), h = Math.max(0, this.now() - r), T = l.manifest.isMock || c === "mock_sandbox", k = `${s.code}: ${s.message}`, b = [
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
      fallbackReason: k,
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
        const l = m.lastHealth ? ke(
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
          tier: ui(m.manifest),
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
    ), u = Xo.parse({
      schemaVersion: Ya,
      coreSchemaVersion: qa,
      connectorSdkVersion: ii,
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
    return Zo(u);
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
        if (!Un(a, e.sandbox.networkHosts))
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
        if (this.env.allowedNetworkHosts && !Un(a, this.env.allowedNetworkHosts))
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
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = xa(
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
    if ($e(e))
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
const Qo = le({
  preferExternalEnhanced: ve().default(!0),
  silentBuiltinFallback: ve().default(!0),
  forbidMockForProductionOutput: ve().default(!0)
}), er = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), Ut = "Using built-in engine (optional external MCP upgrades available)";
function tr(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function In(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = tr(i);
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
async function kn(t, e, n = {}) {
  const a = Qo.parse({
    ...er,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (p) => p.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const p of i) {
    const f = ui(p);
    f === "external_enhanced" ? o.push(p) : f === "builtin_baseline" ? r.push(p) : s.push(p);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      o.map(
        (p) => In(t, p, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (p) => In(t, p, "builtin_baseline", n)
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
        notice: Ut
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
        notice: Ut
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
        (g) => In(t, g, "dev_mock_only", n)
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
const nr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), ar = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), ir = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ...nr,
  ...ar,
  ...ir,
  ...Xi
});
const or = "1.0.0", rr = Se([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), fi = Se([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), sr = Se([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
Se([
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
const cr = Se([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), pi = Gt([
  B(),
  W().finite(),
  ve()
]), lr = le({
  id: B().min(1),
  name: B().min(1),
  kind: cr,
  defaultValue: pi,
  required: ve().default(!1),
  min: W().finite().optional(),
  max: W().finite().optional(),
  description: B().optional()
}), hi = le({
  id: B().min(1),
  name: B().min(1),
  format: fi,
  requiredPlugins: ce(B().min(1)).default([]),
  params: ce(lr).default([]),
  sourcePath: B().min(1).optional(),
  compName: B().min(1).optional(),
  width: W().int().positive().default(1920),
  height: W().int().positive().default(1080),
  fps: W().finite().positive().default(24),
  durationSec: W().finite().positive().default(5)
}), dr = le({
  status: sr,
  platform: B().min(1),
  aerenderPath: B().min(1).nullable(),
  version: B().min(1).nullable(),
  installedPlugins: ce(B().min(1)).default([]),
  probeDurationMs: W().finite().nonnegative(),
  diagnostics: gn(
    B(),
    Gt([B(), W().finite(), ve(), ni()])
  ).default({})
}), ur = /^[A-Z][A-Z0-9_]{1,127}$/;
function mr(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const fr = le({
  endpoint: B().min(1).refine(mr, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: B().regex(
    ur,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: ce(B().min(1)).default([]),
  enabled: ve().default(!0),
  healthy: ve().optional(),
  timeoutMs: W().int().positive().max(6e5).default(3e4)
}), pr = Se([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), wt = le({
  compId: B().min(1),
  templateId: B().min(1),
  templateFormat: fi,
  executionMode: rr,
  fidelity: pr,
  isMock: ve(),
  projectPath: B().min(1).optional(),
  compName: B().min(1).optional(),
  outputUri: B().min(1),
  paramValues: gn(B(), pi).default({}),
  renderedAt: B().min(1),
  warnings: ce(B()).default([]),
  mappedParams: ce(B()).optional(),
  unmappedParams: ce(B()).optional()
});
class nt extends Error {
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
function _a(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function xn(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(_a)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = _a(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function hr(t) {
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
function wa() {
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
function gr(t) {
  const e = hi.parse(t.template), n = dr.parse(t.hostDiscovery), a = t.remoteNode ? fr.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? xn(r, n.installedPlugins) : [...r], c = o ? xn(r, a?.availablePlugins ?? []) : [...r], d = i && s.length === 0, u = o && c.length === 0;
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
    const m = i ? s : o ? c : xn(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: hr(m),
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
    remediationOptions: wa(),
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
    remediationOptions: wa(),
    warnings: Object.freeze([])
  });
}
function se(t) {
  return Object.freeze(t);
}
const br = Object.freeze([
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
function gi(t) {
  return br.find((e) => e.id === t);
}
function ye(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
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
function De(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Ta(t) {
  return 1 - (1 - De(t)) ** 3;
}
function vr(t) {
  const e = De(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Sn(t, e, n, a) {
  const i = De(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function bi(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = De(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Sn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && Sn(a, (l * t + p) * 4, i.color, o);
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
          for (let k = h; k < T; k++)
            for (let b = p; b < f; b++)
              (b - p + (k - h) + l) % 5 !== 0 && Sn(a, (k * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function yr(t, e) {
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
function Mr(t) {
  const e = gi(t.templateId);
  if (!e)
    throw new nt(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, d = r > 1 ? s / (r - 1) : 1, u = Ta(Math.min(1, d / 0.25)), m = yr(e, t.params), l = n / 1920, p = a / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const h = String(m.headline ?? ""), T = String(m.subheadline ?? ""), k = ye(String(m.primaryColor ?? "#F8FAFC")), b = ye(String(m.accentColor ?? "#38BDF8")), M = Number(m.fontSize ?? 92) * p;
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
        fontSize: M,
        color: k,
        opacity: u,
        align: "center"
      }), T.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: T,
        x: n / 2,
        y: Math.round(a * 0.62),
        fontSize: Math.max(8, M * 0.38),
        color: b,
        opacity: Ta(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const h = String(m.speakerName ?? ""), T = String(m.speakerRole ?? ""), k = ye(String(m.brandColor ?? "#A78BFA")), b = ye(String(m.textColor ?? "#EEF2FF")), M = Number(m.offsetX ?? 96) * l, w = !!(m.showAccentRail ?? !0), R = Math.round(n * 0.38 * u), S = Math.max(12, Math.round(a * 0.14)), C = Math.round(a * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x: M,
        y: C,
        width: R,
        height: S,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: u
      }), w && f.push({
        kind: "rect",
        id: "rail",
        x: M,
        y: C,
        width: Math.max(2, Math.round(12 * l)),
        height: S,
        color: k,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: h,
        x: M + Math.round(32 * l),
        y: C + Math.round(S * 0.48),
        fontSize: Math.max(8, 42 * p),
        color: b,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: T,
        x: M + Math.round(32 * l),
        y: C + Math.round(S * 0.82),
        fontSize: Math.max(6, 24 * p),
        color: k,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const h = String(m.featureTitle ?? ""), T = String(m.badgeLabel ?? ""), k = ye(String(m.accentColor ?? "#34D399")), b = Math.round(Number(m.anchorX ?? 0.62) * n), M = Math.round(Number(m.anchorY ?? 0.42) * a);
      if (!!(m.showPulse ?? !0)) {
        const C = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: b,
          cy: M,
          radius: Math.max(3, 24 * p * C),
          color: k,
          opacity: 0.35 * u
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: b,
        cy: M,
        radius: Math.max(2, 10 * p),
        color: k,
        opacity: u
      });
      const R = Math.min(n - Math.round(n * 0.3), b + Math.round(36 * l)), S = Math.max(8, M - Math.round(44 * p));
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
        color: k,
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
      const h = Number(m.metricTarget ?? 10), T = String(m.metricSuffix ?? ""), k = String(m.metricLabel ?? ""), b = ye(String(m.accentColor ?? "#FBBF24")), w = !!(m.animateCountUp ?? !0) ? Math.round(h * u) : h, R = Math.round(n * 0.32), S = Math.round(a * 0.22), C = Math.round(n * 0.08), _ = Math.round(a * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: C,
        y: _,
        width: R,
        height: S,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: u
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: C,
        y: _,
        width: Math.round(R * u),
        height: Math.max(2, Math.round(8 * p)),
        color: b,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${w}${T}`,
        x: C + Math.round(28 * l),
        y: _ + Math.round(S * 0.56),
        fontSize: Math.max(10, 64 * p),
        color: b,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: k,
        x: C + Math.round(28 * l),
        y: _ + Math.round(S * 0.84),
        fontSize: Math.max(6, 24 * p),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const h = ye(String(m.primaryColor ?? "#38BDF8")), T = ye(String(m.secondaryColor ?? "#0F172A")), k = String(m.brandMarkText ?? "ORCA"), b = Number(m.stripeWidthRatio ?? 0.18), M = !!(m.reverseDirection ?? !1), w = vr(d), R = n * (1 + b), S = M ? n - w * R : w * R - n * b, C = Math.max(4, Math.round(n * b));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(S - (M ? -C : n * 0.45)),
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
        width: C,
        height: a,
        color: h,
        opacity: 1
      }), k.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: k,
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
      const h = String(m.brandName ?? ""), T = String(m.ctaText ?? ""), k = ye(String(m.primaryColor ?? "#38BDF8")), b = ye(String(m.backgroundColor ?? "#0C0E13"));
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
        color: k,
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
      const w = Math.round(n * 0.28), R = Math.max(10, Math.round(64 * p));
      f.push({
        kind: "rect",
        id: "cta_pill",
        x: Math.round((n - w) / 2),
        y: Math.round(a * 0.66),
        width: w,
        height: R,
        color: k,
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
  const g = bi(n, a, f);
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
function ul(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps)
    t.save(), t.globalAlpha = De(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect" ? t.fillRect(n.x, n.y, n.width, n.height) : n.kind === "circle" ? (t.beginPath(), t.arc(n.cx, n.cy, n.radius, 0, Math.PI * 2), t.fill()) : n.kind === "text" && (t.font = `600 ${Math.round(n.fontSize)}px Inter, sans-serif`, t.textAlign = n.align ?? "left", t.fillText(n.text, n.x, n.y)), t.restore();
}
function Me(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function ln(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(De(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function dn(t) {
  const e = Me(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: De(n), y: a };
}
function Ea(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function vi(t, e, n) {
  const a = De(t);
  if (!e || !n) return a;
  const i = De(e.x), o = e.y, r = De(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    Ea(m, i, r) < a ? c = m : d = m;
  }
  return Ea((c + d) * 0.5, o, s);
}
function zn(t, e) {
  const n = Me(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => Me(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, d = dn(r.o), u = dn(r.i), m = r.h === 1 || r.h === !0;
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
function rn(t, e) {
  const n = Me(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => Me(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), d = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const g = Number(s[0] ?? u[0]), h = Number(s[1] ?? u[1]);
        m = [Number.isFinite(g) ? g : u[0], Number.isFinite(h) ? h : u[1]];
      }
      const l = dn(o.o), p = dn(o.i), f = o.h === 1 || o.h === !0;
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
function kt(t, e) {
  return rn(t, e).staticValue;
}
function Zt(t, e) {
  return zn(t, e).staticValue;
}
function yi(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = Me(m);
    if (!l) continue;
    const p = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (p === "gr" && Array.isArray(l.it))
      n.push(...yi(l.it, f));
    else if (p === "rc")
      a.push({
        kind: "rect",
        name: f,
        position: kt(l.p, [0, 0]),
        size: kt(l.s, [120, 80]),
        roundness: Zt(l.r, 0)
      });
    else if (p === "el")
      a.push({
        kind: "ellipse",
        name: f,
        position: kt(l.p, [0, 0]),
        size: kt(l.s, [100, 100])
      });
    else if (p === "sh") {
      const g = Me(l.ks), h = Me(g?.k), T = Array.isArray(h?.v) ? h.v : [], k = [];
      for (const b of T)
        if (Array.isArray(b) && b.length >= 2) {
          const M = Number(b[0]), w = Number(b[1]);
          Number.isFinite(M) && Number.isFinite(w) && k.push([M, w]);
        }
      k.length >= 2 && a.push({
        kind: "path",
        name: f,
        vertices: k,
        closed: !!(h?.c ?? !0)
      });
    } else if (p === "fl") {
      const g = Me(l.c);
      if (g && Array.isArray(g.k)) {
        const h = ln(g.k);
        h && (i = h);
      }
      o = De(Zt(l.o, 100) / 100);
    } else if (p === "st") {
      const g = Me(l.c);
      if (g && Array.isArray(g.k)) {
        const h = ln(g.k);
        h && (r = h);
      }
      s = Math.max(1, Zt(l.w, 2)), c = De(Zt(l.o, 100) / 100);
    } else p === "tr" && (d = kt(l.p, [0, 0]), u = kt(l.s, [100, 100]));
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
function Mi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = Me(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = Me(n.c);
          if (a && Array.isArray(a.k)) {
            const i = ln(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = Mi(n.it);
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
      throw new nt(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = Me(e);
  if (!n)
    throw new nt(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new nt(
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
    throw new nt(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = Me(n.layers[m]);
    if (!l) continue;
    const p = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${p}`, g = l.ty, h = g === 1 ? "solid" : g === 3 ? "null" : g === 4 ? "shape" : g === 5 ? "text" : "other", T = Me(l.ks) ?? {}, k = zn(T.o, 100), b = rn(T.p, [a / 2, i / 2]), M = rn(T.s, [100, 100]), w = zn(T.r, 0), R = rn(T.a, [0, 0]);
    let S, C, _, O, P, y;
    if (h === "solid")
      typeof l.sc == "string" && (_ = l.sc, u.push(f)), O = typeof l.sw == "number" ? l.sw : a, P = typeof l.sh == "number" ? l.sh : i;
    else if (h === "shape")
      y = yi(l.shapes, f), _ = Mi(l.shapes), _ && u.push(f);
    else if (h === "text") {
      const v = Me(l.t), L = Me(v?.d), N = Array.isArray(L?.k) ? L.k : [], x = Me(N[0]), A = Me(x?.s);
      A && (typeof A.t == "string" && (S = A.t, d.push(f)), typeof A.s == "number" && A.s > 0 && (C = A.s), _ = ln(A.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: p,
        name: f,
        kind: h,
        inPoint: typeof l.ip == "number" ? l.ip : r,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: k,
        position: b,
        scale: M,
        rotation: w,
        anchor: R,
        ...y && y.length > 0 ? { shapeGroups: y } : {},
        ...S !== void 0 ? { text: S } : {},
        ...C !== void 0 ? { fontSize: C } : {},
        ..._ !== void 0 ? { colorHex: _ } : {},
        ...O !== void 0 ? { solidWidth: O } : {},
        ...P !== void 0 ? { solidHeight: P } : {}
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
function Aa(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = vi(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * d;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function _n(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = vi(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * d,
        o.s[1] + (u[1] - o.s[1]) * d
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function xt(t, e, n, a, i, o, r, s, c) {
  const d = (t - i) * r, u = (e - o) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, a + d * l + u * m];
}
function kr(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], p = s >= l.inPoint && s < l.outPoint, f = De(Aa(l.opacity, s) / 100), g = _n(l.position, s), h = _n(l.scale, s), T = Aa(l.rotation, s), k = _n(l.anchor, s), b = n.textOverrides?.[l.name], M = n.colorOverrides?.[l.name], w = b ?? l.text, R = ye(M ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: p,
        opacity: f,
        position: g,
        scale: h,
        rotationDeg: T,
        anchor: k,
        ...w !== void 0 ? { text: w } : {},
        color: R
      })
    ), !p || f <= 0) continue;
    const S = g[0] * o, C = g[1] * r, _ = k[0] * o, O = k[1] * r, P = Math.max(0.05, h[0] / 100), y = Math.max(0.05, h[1] / 100), v = T * Math.PI / 180;
    if (l.kind === "solid") {
      const L = (l.solidWidth ?? t.width) * o * P, N = (l.solidHeight ?? t.height) * r * y, [x, A] = xt(0, 0, S, C, _, O, P, y, v);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: x - L / 2,
        y: A - N / 2,
        width: L,
        height: N,
        color: R,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let L = 0;
        for (const N of l.shapeGroups) {
          const x = N.offset[0] * o, A = N.offset[1] * r, I = P * Math.max(0.05, N.scale[0] / 100), E = y * Math.max(0.05, N.scale[1] / 100), $ = M ? R : ye(N.fillHex ?? N.strokeHex ?? l.colorHex ?? "#FFFFFF"), D = f * (N.fillHex ? N.fillOpacity : N.strokeOpacity);
          for (const U of N.items)
            if (L += 1, U.kind === "rect") {
              const [z, q] = xt(
                x + U.position[0] * o,
                A + U.position[1] * r,
                S,
                C,
                _,
                O,
                I,
                E,
                v
              ), F = Math.max(2, U.size[0] * o * I), X = Math.max(2, U.size[1] * r * E);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${L}`,
                x: z - F / 2,
                y: q - X / 2,
                width: F,
                height: X,
                color: $,
                opacity: D,
                cornerRadius: U.roundness * Math.min(o, r)
              });
            } else if (U.kind === "ellipse") {
              const [z, q] = xt(
                x + U.position[0] * o,
                A + U.position[1] * r,
                S,
                C,
                _,
                O,
                I,
                E,
                v
              ), F = Math.max(
                2,
                (U.size[0] * o * I + U.size[1] * r * E) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${L}`,
                cx: z,
                cy: q,
                radius: F,
                color: $,
                opacity: D
              });
            } else if (U.kind === "path" && U.vertices.length >= 2) {
              let z = 1 / 0, q = 1 / 0, F = -1 / 0, X = -1 / 0;
              for (const [Y, oe] of U.vertices) {
                const [ge, K] = xt(
                  x + Y * o,
                  A + oe * r,
                  S,
                  C,
                  _,
                  O,
                  I,
                  E,
                  v
                );
                z = Math.min(z, ge), q = Math.min(q, K), F = Math.max(F, ge), X = Math.max(X, K);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${L}`,
                x: z,
                y: q,
                width: Math.max(2, F - z),
                height: Math.max(2, X - q),
                color: $,
                opacity: D
              });
            }
        }
      } else {
        const L = Math.max(8, t.width * 0.25 * o * P), N = Math.max(8, t.height * 0.12 * r * y), [x, A] = xt(0, 0, S, C, _, O, P, y, v);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: x - L / 2,
          y: A - N / 2,
          width: L,
          height: N,
          color: R,
          opacity: f
        });
      }
    else if (l.kind === "text" && w !== void 0) {
      const [L, N] = xt(0, 0, S, C, _, O, P, y, v);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: w,
        x: L,
        y: N,
        fontSize: Math.max(8, (l.fontSize ?? 48) * r * y),
        color: R,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = bi(a, i, d);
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
const xr = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], Sr = Se(
  xr
), wn = B().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Ii = le({
  title: B().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: B().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: wn.default("#38BDF8"),
  textColor: wn.default("#F8FAFC"),
  backdropColor: wn.default("#0F172A"),
  kpiValue: W().finite().min(0).max(1e6).default(98),
  kpiSuffix: B().trim().max(24).default("%"),
  progress: W().finite().min(0).max(1).default(0.86),
  badgeLabel: B().trim().max(40).default("NEW"),
  ctaText: B().trim().max(64).default("立即体验"),
  anchorX: W().finite().min(0.08).max(0.92).default(0.58),
  anchorY: W().finite().min(0.12).max(0.88).default(0.42),
  captionWords: ce(B().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: W().finite().min(0.5).max(30).default(3),
  transparentBg: ve().default(!0)
}).strict();
function ot(t) {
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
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
    defaultParams: ot({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), _r = new Map(sa.map((t) => [t.id, t]));
function ml() {
  return sa;
}
function wr(t) {
  return _r.get(t) ?? sa[0];
}
function dt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Tn(t, e, n, a) {
  const i = dt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Tr(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = dt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Tn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && Tn(a, (l * t + p) * 4, i.color, o);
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
          for (let k = h; k < T; k++)
            for (let b = p; b < f; b++)
              (b - p + (k - h) + l) % 5 !== 0 && Tn(a, (k * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Er(t) {
  const e = Sr.parse(t.templateId), n = wr(e), a = Ii.parse({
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
  }, m = mo({ autoplay: !1 });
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
  const l = ye(a.accentColor), p = ye(a.textColor), f = ye(a.backdropColor), g = i / 480, h = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(T) {
      const k = Number.isFinite(T) ? Math.max(0, Math.min(a.durationSec, T)) : 0, b = Math.round(k * 1e3);
      m.seek(b);
      const M = dt(u.intro), w = dt(u.subIntro), R = dt(u.slideOffset), S = dt(u.barProgress), C = Math.max(0, Math.round(u.kpiCurrent)), _ = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, O = dt(u.wipeSweep), P = Math.max(0, u.wordCursor), y = dt(u.outroOpacity), v = [];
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
          const N = Math.round(i * 0.48 * M);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: M * y
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - N) / 2),
            y: Math.round(o * 0.53),
            width: N,
            height: Math.max(3, Math.round(4 * h)),
            color: l,
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + R * 22 * h),
            fontSize: Math.max(12, Math.round(28 * h)),
            color: p,
            opacity: M * y,
            align: "center"
          }), a.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * h)),
            color: l,
            opacity: w * y,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const N = Math.round(24 * g - R * 40 * g), x = Math.round(o * 0.72), A = Math.round(i * 0.56 * Math.max(0.2, M)), I = Math.round(o * 0.2);
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: N,
            y: x,
            width: A,
            height: I,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: M * y
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: N,
            y: x,
            width: Math.max(4, Math.round(6 * g)),
            height: I,
            color: l,
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "glt_name",
            text: a.title,
            x: N + Math.round(16 * g),
            y: x + Math.round(I * 0.48),
            fontSize: Math.max(10, Math.round(16 * h)),
            color: p,
            opacity: M * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            text: a.subtitle,
            x: N + Math.round(16 * g),
            y: x + Math.round(I * 0.8),
            fontSize: Math.max(8, Math.round(10 * h)),
            color: l,
            opacity: w * y,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const N = Math.round(a.anchorX * i), x = Math.round(a.anchorY * o);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: N,
            cy: x,
            radius: Math.max(5, 13 * h * _),
            color: l,
            opacity: 0.35 * M * y
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: N,
            cy: x,
            radius: Math.max(3, 5 * h),
            color: l,
            opacity: M * y
          });
          const A = Math.round(32 * g * M);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: N + Math.round(5 * g),
            y: x - Math.max(1, Math.round(1 * h)),
            width: A,
            height: Math.max(2, Math.round(2 * h)),
            color: l,
            opacity: M * y
          });
          const I = Math.min(i - Math.round(i * 0.4), N + A + Math.round(6 * g)), E = Math.max(8, x - Math.round(24 * h));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: I,
            y: E,
            width: Math.round(i * 0.38 * Math.max(0.25, M)),
            height: Math.round(48 * h),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: I + Math.round(10 * g),
            y: E + Math.round(16 * h),
            fontSize: Math.max(7, Math.round(9 * h)),
            color: l,
            opacity: M * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: I + Math.round(10 * g),
            y: E + Math.round(36 * h),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: w * y,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const N = Math.round(i * 0.08), x = Math.round(o * 0.14), A = Math.round(i * 0.44), I = Math.round(o * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: N,
            y: x,
            width: A,
            height: I,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${C}${a.kpiSuffix}`,
            x: N + Math.round(16 * g),
            y: x + Math.round(I * 0.46),
            fontSize: Math.max(14, Math.round(28 * h)),
            color: l,
            opacity: M * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: N + Math.round(16 * g),
            y: x + Math.round(I * 0.68),
            fontSize: Math.max(8, Math.round(11 * h)),
            color: p,
            opacity: w * y,
            align: "left"
          });
          const E = A - Math.round(32 * g), $ = x + Math.round(I * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: N + Math.round(16 * g),
            y: $,
            width: E,
            height: Math.max(4, Math.round(7 * h)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: M * y
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: N + Math.round(16 * g),
            y: $,
            width: Math.max(2, Math.round(E * S)),
            height: Math.max(4, Math.round(7 * h)),
            color: l,
            opacity: M * y
          });
          break;
        }
        case "social_hook_badge": {
          const N = Math.round(i * 0.64 * Math.max(0.3, M)), x = Math.round(34 * h), A = Math.round((i - N) / 2), I = Math.round(18 * h - R * 28 * h);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x: A,
            y: I,
            width: N,
            height: x,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: M * y
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: A + Math.round(6 * g),
            y: I + Math.round(6 * h),
            width: Math.round(42 * g),
            height: x - Math.round(12 * h),
            color: l,
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: A + Math.round(27 * g),
            y: I + Math.round(x * 0.66),
            fontSize: Math.max(7, Math.round(10 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: M * y,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: A + Math.round(58 * g),
            y: I + Math.round(x * 0.66),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: w * y,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const N = Math.round(i * 0.22), x = Math.round(O * (i + N) - N);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, x - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * y
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x,
            y: 0,
            width: N,
            height: o,
            color: l,
            opacity: y
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: Math.sin(O * Math.PI) * y,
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
            radius: Math.max(8, 22 * h * M),
            color: l,
            opacity: M * y
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: M * y,
            align: "center"
          });
          const N = Math.round(i * 0.36), x = Math.round(30 * h);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - N) / 2),
            y: Math.round(o * 0.64),
            width: N,
            height: x,
            color: l,
            opacity: w * y
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + x * 0.68),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: w * y,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const N = a.captionWords, x = Math.min(N.length - 1, Math.floor(P)), A = Math.round(i * 0.82), I = Math.round(42 * h), E = Math.round((i - A) / 2), $ = Math.round(o * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: E,
            y: $,
            width: A,
            height: I,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: M * y
          });
          const D = A / N.length;
          for (let U = 0; U < N.length; U++) {
            const z = U === x, q = E + D * (U + 0.5);
            z && v.push({
              kind: "rect",
              id: `bch_hi_${U}`,
              x: Math.round(E + D * U + 4 * g),
              y: $ + Math.round(5 * h),
              width: Math.max(8, Math.round(D - 8 * g)),
              height: I - Math.round(10 * h),
              color: l,
              opacity: y
            }), v.push({
              kind: "text",
              id: `bch_w_${U}`,
              text: N[U],
              x: q,
              y: $ + Math.round(I * 0.68),
              fontSize: Math.max(9, Math.round((z ? 16 : 13) * h)),
              color: z ? { r: 12, g: 14, b: 19, a: 255 } : p,
              opacity: (z ? 1 : 0.75) * y,
              align: "center"
            });
          }
          break;
        }
      }
      const L = Tr(i, o, v);
      return Object.freeze({
        templateId: e,
        engine: "animejs-v4",
        timeSec: k,
        durationSec: a.durationSec,
        progress: a.durationSec > 0 ? k / a.durationSec : 1,
        width: i,
        height: o,
        alphaMode: "straight",
        params: a,
        animState: Object.freeze({
          intro: M,
          subIntro: w,
          slideOffset: R,
          barProgress: S,
          kpiCurrent: C,
          pulseScale: _,
          wipeSweep: O,
          wordCursor: P,
          outroOpacity: y
        }),
        drawOps: Object.freeze(v),
        rgba: L
      });
    }
  };
}
function fl(t) {
  return Er({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function Jt(t) {
  return Object.freeze(Tt.parse(t));
}
const ca = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      Kt.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: Jt({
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
    paramsSchema: Tt
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      Kt.parse({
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
    defaultScene: Jt({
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
    paramsSchema: Tt
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      Kt.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: Jt({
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
    paramsSchema: Tt
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      Kt.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: Jt({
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
    paramsSchema: Tt
  })
]), Ar = new Map(
  ca.map((t) => [t.id, t])
);
function pl() {
  return ca;
}
function hl(t) {
  return Ar.get(t) ?? ca[0];
}
function bn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Cr(t) {
  const e = bn(t);
  return 1 - Math.pow(1 - e, 3);
}
function En(t, e, n, a) {
  const i = bn(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function ki(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = bn(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            En(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - i.cx, g = l + 0.5 - i.cy;
            f * f + g * g <= s && En(a, (l * t + p) * 4, i.color, o);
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
          for (let k = h; k < T; k++)
            for (let b = p; b < f; b++)
              (b - p + (k - h) + l) % 5 !== 0 && En(a, (k * t + b) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function gl(t) {
  const e = Tt.parse(t.scene), n = t.width, a = t.height, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(64, Math.min(3840, Math.round(n))) : 640, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(64, Math.min(2160, Math.round(a))) : 360, r = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), s = bn(r / e.durationSec), c = 0.35 + 0.65 * Cr(Math.min(1, s * 2.2)), d = ye(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), u = { r: 248, g: 250, b: 252, a: 255 }, m = { r: 15, g: 23, b: 42, a: 218 }, l = e.cameraOrbitDeg * (s - 0.5) * 1.4 * Math.PI / 180, p = Math.sin(l) * i * 0.08, f = 0.88 + 0.12 * Math.cos(l) * (45 / e.fov), g = [], h = e.postprocessing;
  if (h.godRays.enabled || h.bloom.enabled) {
    const C = Math.min(i, o) * (0.24 + 0.1 * c), _ = Math.min(
      0.55,
      (h.bloom.enabled ? h.bloom.intensity * 0.14 : 0) + (h.godRays.enabled ? h.godRays.exposure * 0.25 : 0)
    );
    g.push({
      id: "m3d_glow",
      kind: "circle",
      cx: i * 0.5 + p * 0.6,
      cy: o * 0.44,
      radius: C,
      color: d,
      opacity: _ * c
    });
  }
  const T = i * 0.68 * f, k = o * 0.42 * f, b = i * 0.5 - T / 2 + p, M = o * 0.5 - k / 2 + (1 - c) * o * 0.08;
  if (g.push({
    id: "m3d_shadow",
    kind: "rect",
    x: b - p * 0.22 + 8,
    y: M + 10,
    width: T,
    height: k,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: c * 0.85
  }), g.push({
    id: "m3d_card",
    kind: "rect",
    x: b,
    y: M,
    width: T,
    height: k,
    cornerRadius: 12,
    color: m,
    opacity: c * 0.92
  }), g.push({
    id: "m3d_rail",
    kind: "rect",
    x: b,
    y: M,
    width: Math.max(8, T * c),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: d,
    opacity: c
  }), e.presetId === "product_showcase_orbit_dof")
    for (let _ = 0; _ < 3; _++) {
      const O = l + _ * Math.PI * 2 / 3;
      g.push({
        id: `m3d_orbit_${_}`,
        kind: "circle",
        cx: i * 0.5 + Math.cos(O) * T * 0.44,
        cy: o * 0.5 + Math.sin(O) * k * 0.28,
        radius: Math.max(6, Math.round(o * (h.depthOfField.enabled ? 0.036 : 0.022))),
        color: d,
        opacity: c * (h.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const C = [0.42, 0.65, 0.82, 0.96], _ = T * 0.04, O = T * 0.44 / C.length, P = M + k - o * 0.04;
    for (let y = 0; y < C.length; y++) {
      const v = k * 0.34 * C[y] * c;
      g.push({
        id: `m3d_bar_${y}`,
        kind: "rect",
        x: b + T * 0.5 + y * (O + _ * 0.4),
        y: P - v,
        width: O,
        height: v,
        cornerRadius: 4,
        color: d,
        opacity: 0.88 * c
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && h.glitch.enabled) {
    const C = Math.round(Math.sin(s * Math.PI * 10) * i * 0.02 * h.glitch.intensity);
    g.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: b + C,
      y: M + k * 0.3,
      width: T * 0.86,
      height: Math.max(3, Math.round(o * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: c * 0.75
    }), g.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: b - C,
      y: M + k * 0.68,
      width: T * 0.72,
      height: Math.max(3, Math.round(o * 0.016)),
      color: { r: 34, g: 211, b: 238, a: 210 },
      opacity: c * 0.75
    });
  }
  const w = Math.max(14, Math.round(o * 0.088 * e.fontScale)), R = Math.max(10, Math.round(o * 0.042 * e.fontScale));
  if (g.push({
    id: "m3d_headline",
    kind: "text",
    text: e.headline,
    x: i * 0.5 + p,
    y: M + k * 0.48,
    fontSize: w,
    color: u,
    opacity: c,
    align: "center"
  }), e.subtitle.length > 0 && g.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: i * 0.5 + p,
    y: M + k * 0.72,
    fontSize: R,
    color: d,
    opacity: c * 0.92,
    align: "center"
  }), h.vignette.enabled && h.vignette.darkness > 0.01) {
    const C = Math.max(6, Math.round(o * 0.05 * h.vignette.darkness));
    g.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: i,
      height: C,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * h.vignette.darkness) },
      opacity: 1
    }), g.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: o - C,
      width: i,
      height: C,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * h.vignette.darkness) },
      opacity: 1
    });
  }
  const S = ki(i, o, g);
  if (h.noise.enabled && h.noise.opacity > 5e-3) {
    const C = Math.round(28 * h.noise.opacity), _ = Math.round(r * 60) * 7919 + 17;
    for (let O = 0; O < S.length; O += 4) {
      if ((S[O + 3] ?? 0) === 0) continue;
      const y = O * 2654435761 + _ >>> 24 & 255, v = Math.round((y / 255 - 0.5) * C);
      S[O] = Math.max(0, Math.min(255, (S[O] ?? 0) + v)), S[O + 1] = Math.max(0, Math.min(255, (S[O + 1] ?? 0) + v)), S[O + 2] = Math.max(0, Math.min(255, (S[O + 2] ?? 0) + v));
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
    drawOps: g,
    rgba: S
  };
}
function Qt(t) {
  return Object.freeze(Et.parse(t));
}
const la = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: Qt({
      title: "AI 智能分镜卡点",
      subtitle: "120 BPM · 节拍自动对齐",
      accentColor: "#38BDF8",
      secondaryColor: "#A78BFA",
      bpm: 120,
      beatTimesSec: [0, 0.5, 1, 1.5, 2, 2.5],
      steps: ["识别重拍", "切点吸附", "字幕同步", "一键成片"],
      durationSec: 3
    }),
    paramsSchema: Et
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: Qt({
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
    paramsSchema: Et
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: Qt({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#A78BFA",
      secondaryColor: "#38BDF8",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: Et
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: Qt({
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
    paramsSchema: Et
  })
]), Rr = new Map(la.map((t) => [t.id, t]));
function bl() {
  return la;
}
function Or(t) {
  return Rr.get(t) ?? la[0];
}
function ht(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function Nr(t, e, n) {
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
function fe(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function da(t) {
  const e = fe(t);
  return 1 - Math.pow(1 - e, 3);
}
function* gt(t, e, n, a = da) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function An(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function $r(t) {
  const { templateId: e, width: n, height: a, params: i, signals: o } = t, r = fe(o.headerReveal), s = fe(o.bodyReveal), c = fe(o.highlightProgress), d = fe(o.beatPulse), u = fe(o.railProgress), m = fe(o.kpiGrowth), l = fe(o.activeStepProgress), p = fe(o.terminalCharProgress), f = ye(i.accentColor, { r: 56, g: 189, b: 248, a: 255 }), g = ye(i.secondaryColor, {
    r: 167,
    g: 139,
    b: 250,
    a: 255
  }), h = ye(i.textColor, { r: 248, g: 250, b: 252, a: 255 }), T = { r: 15, g: 23, b: 42, a: 226 }, k = [];
  i.transparentBg || k.push({
    id: "mc_bg",
    kind: "rect",
    x: 0,
    y: 0,
    width: n,
    height: a,
    color: { r: 10, g: 14, b: 24, a: 255 },
    opacity: 1
  });
  const b = n * 0.08, M = a * 0.12, w = n - b * 2, R = a - M * 2, S = d * Math.min(n, a) * 0.012, C = (1 - r) * Math.max(8, a * 0.045);
  if (k.push({
    id: "mc_card",
    kind: "rect",
    x: b - S,
    y: M + C * 0.5 - S * 0.5,
    width: w + S * 2,
    height: R + S,
    cornerRadius: 12,
    color: T,
    opacity: Math.max(0.18, r * 0.94)
  }), k.push({
    id: "mc_rail",
    kind: "rect",
    x: b,
    y: M + C * 0.5,
    width: Math.max(8, w * fe(0.08 + u * 0.92)),
    height: Math.max(4, Math.round(a * 0.016)),
    cornerRadius: 3,
    color: f,
    opacity: Math.max(0.25, r)
  }), k.push({
    id: "mc_title",
    kind: "text",
    text: i.title,
    x: b + w * 0.05,
    y: M + R * 0.22 + C,
    fontSize: Math.max(14, Math.round(a * 0.068)),
    color: h,
    opacity: Math.max(0.2, r),
    align: "left"
  }), i.subtitle.length > 0 && k.push({
    id: "mc_subtitle",
    kind: "text",
    text: i.subtitle,
    x: b + w * 0.05,
    y: M + R * 0.33 + C * 0.8,
    fontSize: Math.max(10, Math.round(a * 0.036)),
    color: f,
    opacity: Math.max(0.2, r * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const _ = i.steps.length, O = Math.min(
      _ - 1,
      Math.floor(l * _)
    ), P = w * 0.03, y = (w * 0.9 - P * (_ - 1)) / _, v = M + R * 0.48, L = R * 0.36;
    for (let N = 0; N < _; N++) {
      const x = N === O, A = N <= O, I = b + w * 0.05 + N * (y + P), E = x ? d * 10 + c * 6 : 0, $ = A ? L * (0.72 + 0.28 * Math.max(0.2, s)) : L * 0.72;
      k.push({
        id: `mc_beat_box_${N}`,
        kind: "rect",
        x: I,
        y: v + (L - $) - E,
        width: y,
        height: $,
        cornerRadius: 8,
        color: x ? f : A ? g : { r: 30, g: 41, b: 59, a: 210 },
        opacity: A ? Math.max(0.4, 0.45 + s * 0.55) : 0.32
      }), k.push({
        id: `mc_beat_txt_${N}`,
        kind: "text",
        text: i.steps[N],
        x: I + y * 0.5,
        y: v + (L - $) + $ * 0.58 - E,
        fontSize: Math.max(10, Math.round(a * 0.038)),
        color: x ? { r: 10, g: 15, b: 28, a: 255 } : h,
        opacity: A ? 1 : 0.6,
        align: "center"
      });
    }
    k.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: b + w * 0.92,
      cy: M + R * 0.18,
      radius: Math.max(
        5,
        Math.round(a * (0.018 + d * 0.016 + c * 0.01))
      ),
      color: f,
      opacity: Math.min(1, 0.45 + d * 0.35 + c * 0.2)
    });
  } else if (e === "animated_kpi_chart") {
    const _ = i.series, O = Math.max(1, ..._.map((A) => A.value)), P = b + w * 0.06, y = w * 0.88, v = M + R * 0.84, L = R * 0.42, N = y / _.length, x = Math.max(0.08, m);
    for (let A = 0; A < _.length; A++) {
      const I = _[A], E = I.value / O, $ = A === _.length - 1, D = $ ? 1 + c * 0.08 : 1, U = Math.max(8, L * E * x * D), z = Math.max(10, N * 0.56), q = P + A * N + (N - z) * 0.5, F = Math.max(0.35, 0.45 + s * 0.5);
      i.chartStyle === "bar" ? k.push({
        id: `mc_bar_${A}`,
        kind: "rect",
        x: q,
        y: v - U,
        width: z,
        height: U,
        cornerRadius: 5,
        color: $ ? f : g,
        opacity: F
      }) : (k.push({
        id: `mc_pt_${A}`,
        kind: "circle",
        cx: q + z * 0.5,
        cy: v - U,
        radius: Math.max(
          6,
          Math.round(a * (0.022 + ($ ? c * 8e-3 : 0)))
        ),
        color: f,
        opacity: Math.min(1, F + 0.05)
      }), k.push({
        id: `mc_stem_${A}`,
        kind: "rect",
        x: q + z * 0.42,
        y: v - U,
        width: Math.max(3, z * 0.16),
        height: U,
        color: g,
        opacity: Math.max(0.25, s * 0.55)
      })), k.push({
        id: `mc_lbl_${A}`,
        kind: "text",
        text: `${I.label} ${Math.round(I.value * x)}`,
        x: q + z * 0.5,
        y: v + Math.max(12, Math.round(a * 0.045)),
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: h,
        opacity: Math.max(0.35, r * 0.92),
        align: "center"
      });
    }
  } else if (e === "workflow_step_flow") {
    const _ = i.steps.length, O = b + w * 0.06, P = w * 0.88, y = Math.max(32, P / _ * 0.72), v = _ > 1 ? (P - y * _) / (_ - 1) : 0, L = M + R * 0.5, N = R * 0.28;
    for (let x = 0; x < _; x++) {
      const A = x / Math.max(1, _), I = da(
        fe((l - A * 0.65) * 2.2)
      ), E = O + x * (y + v), $ = x === _ - 1 ? c * 6 : 0;
      x < _ - 1 && k.push({
        id: `mc_wf_edge_${x}`,
        kind: "rect",
        x: E + y,
        y: L + N * 0.45,
        width: Math.max(2, v * I),
        height: Math.max(3, Math.round(a * 0.014)),
        color: f,
        opacity: Math.max(0.2, I * Math.max(0.35, s))
      }), k.push({
        id: `mc_wf_node_${x}`,
        kind: "rect",
        x: E,
        y: L - $,
        width: y,
        height: N,
        cornerRadius: 8,
        color: I > 0.5 ? f : { r: 30, g: 41, b: 59, a: 220 },
        opacity: Math.max(0.28, I)
      }), k.push({
        id: `mc_wf_txt_${x}`,
        kind: "text",
        text: `${x + 1}. ${i.steps[x]}`,
        x: E + y * 0.5,
        y: L + N * 0.6 - $,
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: I > 0.5 ? { r: 10, g: 15, b: 28, a: 255 } : h,
        opacity: Math.max(0.35, I),
        align: "center"
      });
    }
  } else {
    const _ = b + w * 0.05, O = M + R * 0.42, P = w * 0.9, y = R * 0.48;
    k.push({
      id: "mc_term_bg",
      kind: "rect",
      x: _,
      y: O,
      width: P,
      height: y,
      cornerRadius: 8,
      color: { r: 7, g: 11, b: 20, a: 242 },
      opacity: Math.max(0.3, r)
    });
    const v = [
      { r: 248, g: 113, b: 113, a: 255 },
      { r: 251, g: 191, b: 36, a: 255 },
      { r: 52, g: 211, b: 153, a: 255 }
    ];
    for (let E = 0; E < 3; E++)
      k.push({
        id: `mc_term_dot_${E}`,
        kind: "circle",
        cx: _ + 16 + E * 14,
        cy: O + 14,
        radius: 4,
        color: v[E],
        opacity: Math.max(0.4, r)
      });
    const L = i.codeLines.reduce((E, $) => E + $.length, 0);
    let N = Math.max(
      1,
      Math.round(L * fe(0.08 + p * 0.92))
    );
    const x = Math.max(14, Math.round(y / Math.max(3, i.codeLines.length + 1)));
    let A = 0, I = 0;
    for (let E = 0; E < i.codeLines.length; E++) {
      const $ = i.codeLines[E];
      if (N <= 0) break;
      const D = $.slice(0, N);
      N -= $.length, A = E, I = D.length, k.push({
        id: `mc_term_line_${E}`,
        kind: "text",
        text: D,
        x: _ + 16,
        y: O + 34 + E * x,
        fontSize: Math.max(10, Math.round(a * 0.032)),
        color: E === 0 ? f : g,
        opacity: Math.max(0.45, 0.55 + s * 0.45),
        align: "left"
      });
    }
    k.push({
      id: "mc_term_cursor",
      kind: "rect",
      x: Math.min(_ + P - 14, _ + 18 + I * Math.max(5, Math.round(a * 0.019))),
      y: O + 24 + A * x,
      width: Math.max(5, Math.round(a * 0.016)),
      height: Math.max(10, Math.round(a * 0.034)),
      color: f,
      opacity: Math.max(0.45, 0.5 + c * 0.5)
    });
  }
  return k;
}
function Pr(t) {
  const { templateId: e, timeSec: n, frameIndex: a, width: i, height: o, engine: r, params: s, signals: c } = t, d = $r({
    templateId: e,
    width: i,
    height: o,
    params: s,
    signals: c
  }), u = ki(i, o, d);
  return {
    templateId: e,
    timeSec: n,
    frameIndex: a,
    progress: fe(c.railProgress),
    beatPulse: fe(c.beatPulse),
    width: i,
    height: o,
    alphaMode: "straight",
    engine: r,
    params: s,
    signalSnapshot: {
      headerReveal: Number(fe(c.headerReveal).toFixed(5)),
      bodyReveal: Number(fe(c.bodyReveal).toFixed(5)),
      highlightProgress: Number(fe(c.highlightProgress).toFixed(5)),
      beatPulse: Number(fe(c.beatPulse).toFixed(5)),
      railProgress: Number(fe(c.railProgress).toFixed(5)),
      kpiGrowth: Number(fe(c.kpiGrowth).toFixed(5)),
      activeStepProgress: Number(fe(c.activeStepProgress).toFixed(5)),
      terminalCharProgress: Number(fe(c.terminalCharProgress).toFixed(5))
    },
    drawOps: d,
    rgba: u
  };
}
function vl(t) {
  const e = qi.parse(t.templateId), n = Or(e), a = Et.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = An(t.width, 640, 64, 3840), o = An(t.height, 360, 64, 2160), r = An(t.fps, 30, 12, 120), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), d = Nr(s, a.bpm, a.beatTimesSec), u = ht(0), m = ht(0), l = ht(0), p = ht(0), f = ht(0), g = ht(0), h = ht(0);
  function* T() {
    yield* gt(
      a.durationSec * 0.28,
      r,
      (S) => u(S)
    ), yield* gt(
      a.durationSec * 0.44,
      r,
      (S) => m(S)
    ), yield* gt(
      a.durationSec * 0.28,
      r,
      (S) => l(S)
    );
  }
  const k = T(), b = gt(a.durationSec, r, (S) => p(S), (S) => fe(S)), M = gt(a.durationSec * 0.85, r, (S) => f(S), da), w = gt(a.durationSec, r, (S) => g(S), (S) => fe(S)), R = gt(a.durationSec * 0.95, r, (S) => h(S), (S) => fe(S));
  for (let S = 0; S <= c; S++)
    k.next(), b.next(), M.next(), w.next(), R.next();
  return Pr({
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
      railProgress: p(),
      kpiGrowth: f(),
      activeStepProgress: g(),
      terminalCharProgress: h()
    }
  });
}
function Ca(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const a = `${e}_${n}`;
  return t.add(a), a;
}
function Dr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const a of n.clips)
      for (const i of a.takes)
        e.add(i.id);
  return e;
}
function yl(t) {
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
  const r = wt.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = ne(e), d = ne(e);
  let u = null, m = null;
  for (const w of d.tracks) {
    const R = w.clips.find((S) => S.id === n);
    if (R) {
      u = w.id, m = R;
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
  const l = Dr(d), p = m.takes.map(
    (w) => w.status === "active" ? { ...w, status: "candidate" } : { ...w }
  );
  if (p.length === 0) {
    const w = Ca(
      l,
      `take_${m.id}_original`
    );
    p.push({
      id: w,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: ne(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = Ca(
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
  const k = m.metadata ?? {}, b = k.originalMediaRef ?? ne(m.mediaRef);
  if (m.takes = p, m.activeTakeId = f, m.mediaRef = h, m.metadata = {
    ...k,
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
  const M = na(d);
  return M.valid ? {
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
    message: `AE round-trip commit violated project invariants: ${M.issues.map((w) => `${w.code}@${w.path}: ${w.message}`).join("; ")}`
  };
}
const Ra = It({
  id: "dcc.adobe.after-effects",
  version: or,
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
function Lr() {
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
function Fr(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class Ml {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? Lr, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? Fr(this.remoteNodeConfig.endpoint) : null, a = Ra.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = It({
      ...Ra,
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
    )), ke(this.manifest.id, {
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
    const a = hi.parse(e.template), i = await this.discoverHostFn(), o = gr({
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
        throw new nt(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new nt(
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
      }), m = wt.parse({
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
          throw new nt(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = Ir(e.lottieDocument), g = {}, h = {};
        for (const [b, M] of Object.entries(c))
          typeof M == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(M.trim()) ? h[b] = M : g[b] = M);
        const T = kr(f, u, {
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
        const k = wt.parse({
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
          provenance: k,
          lottieFrame: T,
          isMock: !1,
          warnings: o.warnings
        });
      }
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : gi(a.id)?.id ?? "ovs_tpl_kinetic_title", l = Mr({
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
      const p = wt.parse({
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
        throw new nt(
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
      const m = wt.parse({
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
    const d = wt.parse({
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
const Ue = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), xi = le({
  width: W().int().positive(),
  height: W().int().positive()
}), Ur = Se([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Si = le({
  request: fn,
  batchId: B().min(1).optional(),
  variantId: B().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: ve().optional()
}), Vn = le({
  jobId: B().min(1),
  providerId: ta,
  modelName: B().min(1),
  assetUri: B().min(1),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1),
  mediaKind: Se(["video", "image", "generated"]),
  seed: W().int(),
  latencyMs: W().finite().nonnegative(),
  costEstimateUsd: W().finite().nonnegative(),
  resolution: xi,
  durationSeconds: W().finite().positive(),
  fps: W().finite().positive(),
  isMock: ve(),
  executionMode: Ur,
  warnings: ce(B()).default([]),
  completedAt: B().min(1)
});
function jn() {
  return globalThis;
}
class _i {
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
function ua(t) {
  const e = new _i();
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
function ma(t, e, n) {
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
function Je(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function mt(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return Je(a) % 9e5 + 1e5;
}
function Be(t, e) {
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
function Br(t) {
  return `${t.width}x${t.height}`;
}
function zr(t, e, n) {
  const a = new _i();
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
function en(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return Ie(t, a);
}
function Oa(t, e) {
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
  const i = ci(n);
  return i ? e.length > 0 && !Un(n, e) ? {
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
class Wt {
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
    this.manifest = It({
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
      return ke(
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
      return ke(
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
      return ke(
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
    const o = Oa(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid)
      return ke(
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
      return ke(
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
      return ke(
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
        return ke(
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
          return ke(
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
        const c = Math.max(0, this.nowFn() - n), d = en(
          s instanceof Error ? s.message : String(s),
          i.secretValues,
          this.descriptor.secretEnvVars
        );
        return ke(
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
    return ke(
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
    const a = Si.parse(e);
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
    const o = Oa(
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
        const g = en(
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
      if ($e(m))
        throw new G(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), p = en(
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
    }), this.mockLatencyMs > 0 && await ma(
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
    const i = mt(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = Je(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Be(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + Je(o) % 750;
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
    const a = fn.parse(e);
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
    }, s = ua(n), c = {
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
      if (c.status === "cancelled" || $e(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = en(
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
function Xt(t, e) {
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
function Ce(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function at(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const Vr = {
  connectorId: Ue.veo,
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
  fallbackConnectorId: Ue.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class jr extends Wt {
  constructor(e = {}) {
    super(Vr, e);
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
    const i = Xt(e.bodyText, this.displayName), o = at(i, ["seed"]) ?? mt("veo", n), r = Ce(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${Je(`${n.prompt}|${o}`).toString(16)}`, s = Ce(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Ce(i, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: at(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Be(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Hr = {
  connectorId: Ue.kling,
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
  fallbackConnectorId: Ue.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class Gr extends Wt {
  constructor(e = {}) {
    super(Hr, e);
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
    const i = Xt(e.bodyText, this.displayName), o = at(i, ["seed"]) ?? mt("kling", n), r = Ce(i, ["task_id", "jobId", "id"]) ?? `kling_${Je(`${n.prompt}|${o}`).toString(16)}`, s = Ce(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Ce(i, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: at(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Be(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Wr = {
  connectorId: Ue.runway,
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
  fallbackConnectorId: Ue.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class Xr extends Wt {
  constructor(e = {}) {
    super(Wr, e);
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
    const i = Xt(e.bodyText, this.displayName), o = at(i, ["seed"]) ?? mt("runway", n), r = Ce(i, ["id", "taskId", "jobId"]) ?? `runway_${Je(`${n.prompt}|${o}`).toString(16)}`, s = Ce(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Ce(i, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: at(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Be(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const qr = {
  connectorId: Ue.flux,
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
  fallbackConnectorId: Ue.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class Yr extends Wt {
  constructor(e = {}) {
    super(qr, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Be(e.aspectRatio, "flux");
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
    const i = Xt(e.bodyText, this.displayName), o = at(i, ["seed"]) ?? mt("flux", n), r = Ce(i, ["id", "jobId"]) ?? `flux_${Je(`${n.prompt}|${o}`).toString(16)}`, s = Ce(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Ce(i, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: at(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Be(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Kr = {
  connectorId: Ue.comfyui,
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
  fallbackConnectorId: Ue.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class Zr extends Wt {
  constructor(e = {}) {
    super(Kr, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Be(e.aspectRatio, "comfyui");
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
          seed: mt("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = Xt(e.bodyText, this.displayName), o = at(i, ["seed"]) ?? mt("comfyui", n), r = Ce(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${Je(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Ce(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, d = Ce(i, ["thumbnailUri", "previewUri"]);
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
      resolution: Be(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class Jr {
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
    }), this.manifest = It({
      id: Ue.mock,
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
    return this.disposed ? ke(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? ke(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : ke(this.manifest.id, {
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
    const a = Si.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await ma(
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
    const r = mt(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = Je(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + Je(s) % 420);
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
      resolution: Be(a.request.aspectRatio, "mock"),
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
    const a = fn.parse(e);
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
    }, r = ua(n), s = {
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
      if (s.status === "cancelled" || $e(d) && d.code === "ABORTED") {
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
function Qr(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new jr({ ...e, ...t.veo }),
    kling: new Gr({ ...e, ...t.kling }),
    runway: new Xr({ ...e, ...t.runway }),
    flux: new Yr({ ...e, ...t.flux }),
    comfyui: new Zr({ ...e, ...t.comfyui }),
    mock: new Jr({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function Il(t, e = {}) {
  const n = Qr(e);
  for (const a of Object.values(n))
    t.register(a);
  return n;
}
const es = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class Na {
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
const ts = /* @__PURE__ */ new Set([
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
]), ns = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function as(t) {
  if (!$e(t) || ts.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && ns.has(n));
  }
  return !1;
}
function $a(t) {
  return Math.round(t * 1e4) / 1e4;
}
const is = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class kl {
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
      ...Ue,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new Na(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...es,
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
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? is[e] ?? 2, r = new Na(o);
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
    const n = fn.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = ua(e.signal), d = c.controller;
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
          (y) => this.executeVariantSlot({
            batchId: i,
            slot: y,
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
      )).map((y, v) => {
        if (y.status === "fulfilled")
          return y.value;
        const L = l[v], N = Ie(
          y.reason instanceof Error ? y.reason.message : String(y.reason)
        );
        return {
          variant: {
            id: L.variantId,
            batchId: i,
            providerId: L.providerId,
            modelName: `${L.providerId}-unknown`,
            status: "failed",
            error: N,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: L.providerId,
          connectorId: this.connectorIdMap[L.providerId],
          isMock: L.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Be(
            n.aspectRatio,
            L.providerId
          ),
          durationSeconds: n.durationSeconds,
          fps: n.fps,
          attempts: 1,
          errorCode: "INVOCATION_FAILED",
          warnings: [],
          remediationHints: []
        };
      }), h = Math.max(0, this.nowFn() - r);
      let T = 0, k = 0, b = 0, M = 0, w = 0, R = 0;
      const S = /* @__PURE__ */ new Map();
      for (const y of g) {
        const v = S.get(y.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        v.total += 1, v.latencySum += y.variant.latencyMs ?? 0;
        const L = y.variant.costEstimateUsd ?? 0;
        v.costSum += L, R += L, y.variant.status === "succeeded" ? (T += 1, v.succeeded += 1, y.isMock ? (M += 1, v.mockCount += 1) : w += 1) : y.variant.status === "cancelled" ? (b += 1, v.cancelled += 1) : (k += 1, v.failed += 1), S.set(y.providerId, v);
      }
      const C = {};
      for (const [y, v] of S.entries())
        C[y] = Object.freeze({
          providerId: y,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: $a(v.costSum),
          mockCount: v.mockCount
        });
      const _ = os(
        T,
        k,
        b,
        d.signal.aborted
      ), O = Yi.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: g.map((y) => y.variant),
        status: _,
        createdAt: o
      }), P = Object.freeze({
        totalDurationMs: h,
        totalEstimatedCostUsd: $a(R),
        succeededCount: T,
        failedCount: k,
        cancelledCount: b,
        mockCount: M,
        liveCount: w,
        perProvider: Object.freeze(C)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: _,
        totalDurationMs: h,
        totalEstimatedCostUsd: P.totalEstimatedCostUsd,
        succeededCount: T,
        failedCount: k,
        cancelledCount: b,
        mockCount: M,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: O,
        results: Object.freeze(g),
        telemetry: P,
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
    } = e, l = a.providerId, p = this.connectorIdMap[l], f = this.resolveAdapter(l), g = f?.modelName ?? `${l}-default`, h = !!(r || f?.isMock || f?.manifest.isMock || l === "mock"), T = Be(
      i.aspectRatio,
      l
    ), k = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: a.variantId,
      providerId: l,
      modelName: g,
      timestamp: new Date(k).toISOString()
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
    const M = this.getProviderSemaphore(l);
    let w = !1, R = !1;
    try {
      await M.acquire(u, b), w = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, b), R = !0);
      const S = Math.max(1, 1 + Math.floor(d.maxRetries));
      let C = 0, _;
      for (; C < S; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            connectorId: p,
            modelName: g,
            createdAt: o,
            latencyMs: Math.max(0, this.nowFn() - k),
            resolution: T,
            request: i,
            attempts: C,
            emit: m
          });
        C += 1;
        const N = this.nowFn(), x = h ? 0 : f?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          modelName: g,
          attempt: C,
          isMock: h,
          timestamp: new Date(N).toISOString()
        });
        try {
          const A = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, I = await this.invokeSingleProvider({
            providerId: l,
            connectorId: p,
            adapter: f,
            input: A,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (U) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: l,
                progress: U.progress,
                ...U.stage ? { stage: U.stage } : {},
                ...U.message ? { message: U.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - k),
                ...x !== void 0 ? { estimatedCostUsd: x } : {},
                isMock: U.isMock ?? h,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), E = Math.max(
            I.output.latencyMs,
            this.nowFn() - k
          ), $ = I.isMock || I.output.isMock, D = {
            id: a.variantId,
            batchId: n,
            providerId: l,
            modelName: I.output.modelName,
            status: "succeeded",
            seed: I.output.seed,
            costEstimateUsd: I.output.costEstimateUsd,
            latencyMs: E,
            assetUri: I.output.assetUri,
            ...I.output.thumbnailUri ? { thumbnailUri: I.output.thumbnailUri } : {},
            createdAt: o,
            completedAt: I.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            modelName: D.modelName,
            latencyMs: E,
            costEstimateUsd: I.output.costEstimateUsd,
            seed: I.output.seed,
            isMock: $,
            fallbackUsed: I.fallbackUsed,
            assetUri: I.output.assetUri,
            attempts: C,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: D,
            providerId: l,
            connectorId: I.executedConnectorId,
            isMock: $,
            executionMode: I.output.executionMode,
            fallbackUsed: I.fallbackUsed,
            fallbackStrategyUsed: I.fallbackStrategyUsed,
            ...I.fallbackReason ? { fallbackReason: I.fallbackReason } : {},
            resolution: I.output.resolution,
            durationSeconds: I.output.durationSeconds,
            fps: I.output.fps,
            attempts: C,
            warnings: Object.freeze([
              ...I.warnings,
              ...I.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (A) {
          if (_ = A, u.aborted || $e(A) && A.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - k),
              resolution: T,
              request: i,
              attempts: C,
              emit: m
            });
          if (!(C < S && as(A)))
            break;
          const E = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, C - 1)
            )
          ), $ = Ie(
            A instanceof Error ? A.message : String(A)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            attempt: C,
            maxRetries: d.maxRetries,
            delayMs: E,
            reason: $,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await ma(E, u, b);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: p,
              modelName: g,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - k),
              resolution: T,
              request: i,
              attempts: C,
              emit: m
            });
          }
        }
      }
      const O = Math.max(0, this.nowFn() - k), P = $e(_) ? _.code : "INVOCATION_FAILED", y = Ie(
        _ instanceof Error ? _.message : String(_)
      ), v = $e(_) ? [..._.remediationHints] : [], L = {
        id: a.variantId,
        batchId: n,
        providerId: l,
        modelName: g,
        status: "failed",
        latencyMs: O,
        error: y,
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
        errorCode: P,
        error: y,
        attempts: C,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: L,
        providerId: l,
        connectorId: p,
        isMock: h,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: T,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: C,
        errorCode: P,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (S) {
      if (u.aborted || $e(S) && S.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          connectorId: p,
          modelName: g,
          isMock: h,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - k),
          resolution: T,
          request: i,
          attempts: 0,
          emit: m
        });
      throw S;
    } finally {
      R && this.globalSemaphore && this.globalSemaphore.release(), w && M.release();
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
    const m = `direct_${a}_${this.nowFn()}`, l = zr(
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
function os(t, e, n, a) {
  return a && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const wi = le({
  takeId: B().min(1),
  batchId: B().min(1),
  variantId: B().min(1),
  providerId: ta,
  modelName: B().min(1),
  label: B().min(1),
  prompt: B().min(1),
  seed: W().int().nullable(),
  latencyMs: W().finite().nonnegative().nullable(),
  costEstimateUsd: W().finite().nonnegative().nullable(),
  resolution: xi,
  durationSeconds: W().finite().positive(),
  fps: W().finite().positive(),
  isMock: ve(),
  assetUri: B().min(1).optional(),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1).optional(),
  score: W().min(0).max(1).optional(),
  createdAt: B().min(1)
});
function rs(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Be(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return wi.parse({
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
function xl(t, e, n = {}) {
  return rs(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function Sl(t) {
  const e = wi.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = me(
    J(0, e.fps),
    Lt(e.durationSeconds, e.fps)
  );
  return Ki.parse({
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
        resolution: Br(e.resolution),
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
const Ti = "builtin.local-tts", ss = "Samantha", cs = "Tingting", ls = Se([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Ei = Gt([Fe(1), Fe(2)]);
le({
  text: B().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: aa,
  outputPath: B().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: Ka.default(48e3),
  channels: Ei.default(2)
});
le({
  outputPath: B().min(1),
  sampleRateHz: Ka,
  channels: Ei,
  durationSeconds: W().finite().positive(),
  rmsDb: W().finite(),
  tier: Za,
  connectorId: B().min(1),
  synthesisBackend: ls,
  isMock: Fe(!1),
  voiceProfileId: B().min(1),
  voiceName: B().min(1),
  warnings: ce(B()).default([])
});
function ds(t) {
  return t.trim().toLowerCase().startsWith("zh") ? cs : ss;
}
function _l(t = {}) {
  const e = t.language ?? "en-US", n = ds(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = aa.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? Ti,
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
function wl(t) {
  return Object.freeze(aa.parse(t));
}
const us = -14, ms = -1, fs = 11;
le({
  input_i: W().finite(),
  input_tp: W().finite(),
  input_lra: W().finite(),
  input_thresh: W().finite(),
  target_offset: W().finite(),
  output_i: W().finite().optional(),
  output_tp: W().finite().optional(),
  output_lra: W().finite().optional(),
  output_thresh: W().finite().optional(),
  normalization_type: B().min(1).optional()
});
function Tl(t = us, e = {}) {
  const n = Zi.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? ms,
    loudnessRangeLu: e.loudnessRangeLu ?? fs,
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
const ps = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class El {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? Ti;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = It({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...ps],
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
const hs = 5, Ai = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), gs = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, bs = /^(?:javascript|vbscript):/i, vs = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function Pa() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function fa(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || bs.test(e) ? !1 : e.startsWith("data:") ? vs.test(e) : e.startsWith("/") ? e.length > 1 : gs.test(e);
}
function ys(t) {
  return Ai.has(t);
}
class Ci extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function Ms(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function tn(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function pa(t, e, n = {}, a = {}) {
  const i = Pa(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? hs, c = o ? t.map((k) => Ji.parse(k)) : t.map((k) => ({
    ...k,
    canonicalTraitTokens: k.canonicalTraitTokens ?? [],
    referenceUris: k.referenceUris ?? []
  })), d = o ? e.map((k) => Qi.parse(k)) : [...e], u = [], m = [];
  for (const k of d)
    k.enabled ? Ms(k, n) || m.push(k.id) : u.push(k.id);
  const l = eo(
    c,
    d,
    n
  ), p = [], f = [];
  for (const k of l.warnings)
    k.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...k }));
  for (const k of l.effectiveLocks) {
    const { lock: b, asset: M, assetId: w } = k;
    if (!M) {
      p.push(
        tn(
          "ASSET_REFERENCE_MISSING",
          "error",
          b.id,
          w,
          b.scope,
          `ConsistencyLock '${b.id}' references missing assetId '${w}'.`
        )
      );
      continue;
    }
    if (Ai.has(M.kind)) {
      if (M.referenceUris.filter(fa).length === 0) {
        const S = b.strength === "strict" && r ? "error" : "warning", C = tn(
          "ASSET_REFERENCE_MISSING",
          S,
          b.id,
          M.id,
          b.scope,
          `Visual asset '${M.id}' (${M.kind}) has no usable referenceUris for ${b.strength} ConsistencyLock '${b.id}'.`
        );
        S === "error" ? p.push(C) : f.push(C);
      }
      continue;
    }
    if (M.kind === "brand_palette" && (!M.brandHexColors || M.brandHexColors.length === 0)) {
      const R = b.strength === "strict" ? "error" : "warning", S = tn(
        "ASSET_REFERENCE_MISSING",
        R,
        b.id,
        M.id,
        b.scope,
        `Brand palette asset '${M.id}' has no brandHexColors defined for ${b.strength} ConsistencyLock '${b.id}'.`
      );
      R === "error" ? p.push(S) : f.push(S);
      continue;
    }
    if (M.kind === "lut_preset" && !M.lutId) {
      const R = b.strength === "strict" ? "error" : "warning", S = tn(
        "ASSET_REFERENCE_MISSING",
        R,
        b.id,
        M.id,
        b.scope,
        `LUT preset asset '${M.id}' is missing lutId for ${b.strength} ConsistencyLock '${b.id}'.`
      );
      R === "error" ? p.push(S) : f.push(S);
    }
  }
  const g = Object.freeze(
    l.effectiveLocks.map(
      (k) => Object.freeze({
        assetId: k.assetId,
        lock: Ft(k.lock),
        asset: k.asset ? Ft(k.asset) : null,
        effectiveScope: k.effectiveScope,
        overriddenLockIds: Object.freeze([...k.overriddenLockIds])
      })
    )
  ), h = Math.max(0, Pa() - i), T = Object.freeze([...p, ...f]);
  return Object.freeze({
    target: Ft(l.target),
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
const Is = Se([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), ks = le({
  code: Is,
  message: B().min(1),
  lockIds: ce(B().min(1)),
  assetIds: ce(B().min(1)).optional(),
  providerId: B().min(1).optional()
}), xs = le({
  lutId: B().min(1).optional(),
  brandHexColors: ce(B().min(1)).optional()
});
le({
  appliedLockIds: ce(B().min(1)),
  visualReferenceLockIds: ce(B().min(1)).optional(),
  canonicalTraitTokens: ce(B().min(1)),
  promptConstraintBlock: B(),
  primaryReferenceUris: ce(B().min(1)),
  seedAnchor: W().int().optional(),
  framingAnchor: Ja.optional(),
  paletteLutRef: xs.optional(),
  tier: Za,
  warnings: ce(ks)
});
const Hn = {
  project: 1,
  track: 2,
  clip: 3
}, Da = {
  guided: 1,
  strict: 2
};
function Ss(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = Hn[n.effectiveScope] - Hn[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = Da[n.lock.strength] - Da[e.lock.strength];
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
function yt(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function _s(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function ws(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function Ts(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function Ri(t, e = {}) {
  const n = ws(t) ? t : pa(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const y = Ts(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Ci(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      y
    );
  }
  const a = e.tier ?? "builtin_baseline", i = Ss(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const y of n.issues)
    l.push(
      yt({
        code: y.code,
        message: y.message,
        lockIds: [y.lockId],
        assetIds: [y.assetId]
      })
    );
  let p;
  const f = [];
  let g;
  const h = [];
  let T;
  const k = [], b = /* @__PURE__ */ new Set();
  let M = 0;
  for (const y of i) {
    const { lock: v, asset: L } = y;
    if (!L)
      continue;
    o.push(v.id);
    const N = L.referenceUris.map((I) => I.trim()).filter(fa);
    (ys(L.kind) || N.length > 0) && r.push(v.id), s.push(
      `${L.name} (${L.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const x = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), A = Hn[y.effectiveScope];
    for (const I of L.canonicalTraitTokens) {
      const E = I.trim();
      if (E.length === 0)
        continue;
      const $ = E.toLowerCase(), D = c.get($);
      D ? (x > D.score || x === D.score && A > D.scopeRank) && (D.token = E, D.score = x, D.scopeRank = A) : (c.set($, {
        token: E,
        score: x,
        scopeRank: A,
        order: M
      }), M += 1);
    }
    if (N.length > 0) {
      d.push(N[0]);
      for (let I = 1; I < N.length; I += 1)
        u.push(N[I]);
    }
    if (typeof L.seedAnchor == "number" && Number.isInteger(L.seedAnchor) && (f.push({
      lockId: v.id,
      assetId: L.id,
      value: L.seedAnchor
    }), p === void 0 && (p = L.seedAnchor)), L.framingAnchor !== void 0 && (h.push({
      lockId: v.id,
      assetId: L.id,
      value: L.framingAnchor
    }), g === void 0 && (g = L.framingAnchor)), L.lutId !== void 0 && T === void 0 && (T = L.lutId), L.brandHexColors)
      for (const I of L.brandHexColors) {
        const E = I.trim().toUpperCase();
        E.length > 0 && !b.has(E) && (b.add(E), k.push(E));
      }
  }
  const w = new Set(f.map((y) => y.value));
  w.size > 1 && p !== void 0 && l.push(
    yt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...w].join(", ")}); selected highest-priority seedAnchor ${p}.`,
      lockIds: f.map((y) => y.lockId),
      assetIds: f.map((y) => y.assetId)
    })
  );
  const R = new Set(h.map((y) => y.value));
  R.size > 1 && g !== void 0 && l.push(
    yt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...R].join(", ")}); selected highest-priority framingAnchor '${g}'.`,
      lockIds: h.map((y) => y.lockId),
      assetIds: h.map((y) => y.assetId)
    })
  );
  const S = [];
  for (const y of [...d, ...u])
    m.has(y) || (m.add(y), S.push(y));
  const C = [...c.values()].sort((y, v) => v.score !== y.score ? v.score - y.score : v.scopeRank !== y.scopeRank ? v.scopeRank - y.scopeRank : y.order - v.order).map((y) => y.token), _ = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? C.slice(0, e.maxTraitTokens) : C, O = T !== void 0 || k.length > 0 ? Object.freeze({
    ...T !== void 0 ? { lutId: T } : {},
    ...k.length > 0 ? { brandHexColors: Object.freeze(k) } : {}
  }) : void 0, P = _s({
    assetSummaries: s,
    canonicalTraitTokens: _,
    framingAnchor: g,
    paletteLutRef: O,
    seedAnchor: p
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(_),
    promptConstraintBlock: P,
    primaryReferenceUris: Object.freeze(S),
    ...p !== void 0 ? { seedAnchor: p } : {},
    ...g !== void 0 ? { framingAnchor: g } : {},
    ...O !== void 0 ? { paletteLutRef: O } : {},
    tier: a,
    warnings: Object.freeze(l)
  });
}
function Es(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(yt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    yt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, p = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && r.push(
      yt({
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
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: Ft(t.paletteLutRef) } : {},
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
    yt({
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: Ft(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(r)
  });
}
const As = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), Cs = "builtin.ovs.consistency.reference-pack", Rs = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class Os {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = It({
      id: e.id ?? Cs,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...As],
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
    const a = pa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = Ri(a, {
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
function Ns(t, e) {
  for (const n of e)
    if (Rs.test(n.mcpToolName))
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
function $s(t) {
  if (t.headlessOnly !== !0)
    throw new G(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = zo.parse(t);
    Ns(e.id, e.toolBindings);
  }
}
function Ps(t) {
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
function Oi(t) {
  return Gn(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function Ds(t, e) {
  const n = Oi(e) ? e.structuredContent : e;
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
      typeof f == "string" && fa(f) && !r.has(f.trim()) && (r.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    r.has(f) || (r.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = Ja.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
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
class Al {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Jo(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new Os(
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
    return kn(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await kn(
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
      notice: Ut
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: Ut,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = pa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Ci(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? Ps(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await kn(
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
    if ($s(r.manifest), o.tier === "builtin_baseline") {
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
        notice: o.notice ?? Ut,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = Ri(n, {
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
      if (Oi(d.output) && d.output.isError)
        throw new G(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${o.selectedConnectorId}' returned isError=true`,
          { connectorId: o.selectedConnectorId, retryable: !0 }
        );
      const u = Ds(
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
      if ($e(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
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
    const o = await this.compile(e), r = Es(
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
const Ls = /* @__PURE__ */ new Set([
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
function Ne(t) {
  return JSON.parse(JSON.stringify(t));
}
function At(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function Mt(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: At(t.startTime),
    duration: At(t.duration)
  };
}
function Fs(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (Ls.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const a = n[1], i = Number.parseInt(a.slice(0, 2), 16), o = Number.parseInt(a.slice(2, 4), 16), r = Number.parseInt(a.slice(4, 6), 16);
  return i > 210 && o > 210 && r > 210 ? "WHITE" : i < 45 && o < 45 && r < 45 ? "BLACK" : i >= 200 && o >= 160 && r < 100 ? "YELLOW" : i >= 200 && o >= 90 && o < 160 && r < 90 ? "ORANGE" : i >= 180 && o < 110 && r < 110 ? "RED" : i >= 180 && r >= 160 && o < 130 ? "MAGENTA" : r >= 160 && i >= 120 && o < 160 ? "PURPLE" : o >= 160 && r >= 160 && i < 140 ? "CYAN" : o >= 150 && i < 140 && r < 160 ? "GREEN" : r >= 160 && i < 120 ? "BLUE" : "PINK";
}
function La(t, e) {
  const n = t.availableRange ? Mt(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = Ne(t.metadata)), t.kind === "missing" ? {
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
function Ni(t) {
  const e = t.duration ?? J(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = Ne(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: Fs(t.color),
    marked_range: Mt(me(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function Us(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: Mt(
      me(t.time, J(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: Ne(t)
      }
    }
  };
}
function Bs(t, e) {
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
function zs(t) {
  return t === "audio" ? "Audio" : "Video";
}
function Vs(t, e, n, a, i) {
  const o = La(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((p) => Ne(p)) : t.takes.filter((p) => p.id === t.activeTakeId).map((p) => Ne(p));
  for (const p of s)
    r[p.id] = La(p.mediaRef, p.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = Bs(c, n), u = [];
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
      m.push(Ni(p));
    for (const p of t.beatMarkers)
      m.push(Us(p));
  }
  const l = {
    clipId: t.id,
    timelineStart: At(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((p) => ({
      ...Ne(p),
      range: Mt(p.range)
    })),
    beatMarkers: t.beatMarkers.map((p) => ({
      ...Ne(p),
      time: At(p.time)
    }))
  };
  return i && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = Ne(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = Ne(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: Mt(t.sourceRange),
    media_reference: o,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: r,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function js(t, e, n, a, i, o) {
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
      const g = xe(m.timelineStart, c);
      g.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: Mt(
          me(J(0, g.rate), g)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: At(c)
          }
        }
      });
    } else l < 0 && (p = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      Vs(m, n, a, i, p)
    );
    const f = Te(
      me(m.timelineStart, m.sourceRange.duration)
    );
    Q(f, c) > 0 && (c = f);
  }
  const d = i.includeMarkers ? t.markers.map((m) => Ni(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = Ne(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: zs(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function Cl(t, e = {}) {
  const n = pn.parse(t), a = to.parse({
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
      js(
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
    settings: Ne(n.settings),
    playhead: At(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: Ne(n.nodeGraphs),
    luts: d,
    generationBatches: a.includeTakeCandidates ? Ne(n.generationBatches) : [],
    exportManifests: Ne(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = Mt(e.range));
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
function Ve(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Wn(t, e, n) {
  if (!Ve(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function un(t, e, n, a) {
  if (!Ve(t) || t.OTIO_SCHEMA !== "TimeRange.1")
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
function Fa(t, e, n) {
  if (!Ve(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && un(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function Ua(t, e, n) {
  if (!Ve(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), un(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function Rl(t) {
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
  if (!Ve(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  if (!Ve(c) || c.OTIO_SCHEMA !== "Stack.1")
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
      if (!Ve(u) || u.OTIO_SCHEMA !== "Track.1") {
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
      const p = Ve(u.metadata) ? u.metadata.ovs : void 0;
      if (Ve(p) && p.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, g) => {
        r += 1, Ua(f, `${l}.markers[${g}]`, e);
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
        if (!Ve(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: h,
            message: `Expected Clip.2 or Gap.1 object at ${h}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, un(
            f.source_range,
            `${h}.source_range`,
            !0,
            e
          ), Fa(
            f.media_reference,
            `${h}.media_reference`,
            e
          ), Ve(f.media_references))
            for (const [T, k] of Object.entries(f.media_references))
              Fa(
                k,
                `${h}.media_references.${T}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((T, k) => {
            r += 1, Ua(T, `${h}.markers[${k}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (o += 1, un(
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
function mn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function j(t, e) {
  return `${t}="${mn(e)}"`;
}
function he(t) {
  const e = Ge(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function Hs(t) {
  const e = Ge(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function Gs(t, e, n) {
  const a = Ge(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${i}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${i}` : t === 1280 && e === 720 ? `FFVideoFormat720p${i}` : `FFVideoFormat${t}x${e}p${i}`;
}
function Ws(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function Xs(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function qs(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const a = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${a}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${a}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function Ba(t, e, n) {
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
function Bt(t, e, n) {
  const a = xe(n, e);
  return He(t, a);
}
function Cn(t, e, n, a, i, o) {
  const r = [], s = J(1, i);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = Bt(
      n,
      a,
      c.time
    ), m = [
      j("start", he(u)),
      j("duration", he(d)),
      j("value", c.name)
    ];
    c.note && m.push(j("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = Bt(
      n,
      a,
      c.time
    ), m = [
      j("start", he(u)),
      j("duration", he(s)),
      j("value", d),
      j("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Ys(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = J(0, t.range.startTime.rate), d = [
    j("lane", String(n)),
    j("name", t.id),
    j("offset", he(e)),
    j("duration", he(t.range.duration)),
    j("start", he(c)),
    j("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${d.join(" ")}>`,
    `${i}  <text><text-style ${j("ref", a)}>${mn(s)}</text-style></text>`,
    `${i}  <text-style-def ${j("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${j("fontSize", String(o))} ${j("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function Rn(t, e) {
  for (const n of t)
    if (Q(e, n.start) >= 0 && Q(e, n.end) < 0)
      return n;
  return t[0];
}
function Ks(t, e) {
  let n = J(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = Te(
          me(i.timelineStart, i.sourceRange.duration)
        );
        Q(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = Te(r.range);
          Q(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Ol(t, e = {}) {
  const n = pn.parse(t), a = no.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), i = [], o = n.settings.fps, r = new Map(
    n.nodeGraphs.map((I) => [I.id, I])
  ), s = new Map(
    n.luts.map((I) => [I.id, I])
  ), c = [], d = [], u = [];
  let m = 0, l = 0;
  for (const I of n.tracks) {
    if (I.kind === "take-candidates") {
      m += 1;
      for (const E of I.clips)
        l += Math.max(1, E.takes.length);
      continue;
    }
    for (const E of I.clips)
      for (const $ of E.takes)
        ($.status !== "active" || $.id !== E.activeTakeId) && (l += 1);
    I.kind === "video" ? c.push(I) : I.kind === "audio" ? d.push(I) : I.kind === "subtitle" && u.push(I);
  }
  let p = 2;
  const f = "r1", g = /* @__PURE__ */ new Map(), h = (I, E, $) => {
    const D = qs(
      I.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), U = `${D}|${E ? "V" : ""}${$ ? "A" : ""}`, z = g.get(U);
    if (z)
      return z.id;
    const q = `r${p++}`, F = I.mediaRef.availableRange ?? I.sourceRange, X = [
      j("id", q),
      j("name", I.name),
      j("uid", `ovs-${n.id}-${I.id}`),
      j("start", he(F.startTime)),
      j("duration", he(F.duration)),
      j("hasVideo", E ? "1" : "0"),
      j("hasAudio", $ ? "1" : "0")
    ];
    E && X.push(j("format", f)), $ && (X.push(j("audioSources", "1")), X.push(j("audioChannels", "2")), X.push(
      j("audioRate", String(n.settings.sampleRate))
    ));
    const Y = [
      `    <asset ${X.join(" ")}>`,
      `      <media-rep kind="original-media" ${j("src", D)}/>`,
      "    </asset>"
    ].join(`
`);
    return g.set(U, { id: q, xml: Y }), q;
  }, T = [
    ...c,
    ...d,
    ...u
  ], k = Ks(T, o), b = k.value > 0 ? k : J(Math.max(1, Math.round(o)), o), M = [];
  let w = 0, R = 0, S = 0, C = 0, _ = 0;
  const O = c[0];
  if (O && O.clips.length > 0) {
    const I = [...O.clips].sort(
      ($, D) => Q($.timelineStart, D.timelineStart)
    );
    let E = J(0, o);
    for (const $ of I) {
      if (Q($.timelineStart, E) > 0) {
        const z = xe($.timelineStart, E);
        z.value > 0 && (w += 1, M.push({
          kind: "gap",
          start: E,
          end: $.timelineStart,
          duration: z,
          mediaStart: J(0, o),
          attachedLines: []
        }));
      }
      const D = h($, !0, !1), U = Te(
        me($.timelineStart, $.sourceRange.duration)
      );
      R += 1, M.push({
        kind: "clip",
        start: $.timelineStart,
        end: U,
        duration: $.sourceRange.duration,
        mediaStart: $.sourceRange.startTime,
        clip: $,
        assetId: D,
        attachedLines: []
      }), Q(U, E) > 0 && (E = U);
    }
    if (Q(b, E) > 0) {
      const $ = xe(b, E);
      $.value > 0 && (w += 1, M.push({
        kind: "gap",
        start: E,
        end: b,
        duration: $,
        mediaStart: J(0, o),
        attachedLines: []
      }));
    }
  } else
    w += 1, M.push({
      kind: "gap",
      start: J(0, o),
      end: b,
      duration: b,
      mediaStart: J(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((I, E) => {
    const $ = E + 1, D = [...I.clips].sort(
      (U, z) => Q(U.timelineStart, z.timelineStart)
    );
    for (const U of D) {
      const z = h(U, !0, !1);
      R += 1;
      const q = Rn(M, U.timelineStart), F = Bt(
        q.mediaStart,
        q.start,
        U.timelineStart
      ), X = [
        j("ref", z),
        j("lane", String($)),
        j("offset", he(F)),
        j("name", U.name),
        j("start", he(U.sourceRange.startTime)),
        j("duration", he(U.sourceRange.duration)),
        j("tcFormat", "NDF")
      ];
      (!U.enabled || I.muted) && X.push(j("enabled", "0"));
      const { note: Y, metadataEntries: oe } = Ba(U, r, s), ge = Cn(
        U.markers,
        U.beatMarkers,
        U.sourceRange.startTime,
        U.timelineStart,
        o,
        "                "
      );
      C += ge.count;
      const K = [];
      if (Y && K.push(`                <note>${mn(Y)}</note>`), K.push(...ge.lines), oe.length > 0) {
        K.push("                <metadata>");
        for (const ue of oe)
          K.push(
            `                  <md ${j("key", ue.key)} ${j("value", ue.value)}/>`
          );
        K.push("                </metadata>");
      }
      K.length === 0 ? q.attachedLines.push(`              <asset-clip ${X.join(" ")}/>`) : q.attachedLines.push(
        [
          `              <asset-clip ${X.join(" ")}>`,
          ...K,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((I, E) => {
    const $ = -(E + 1), D = `music.A${E + 1}`, U = [...I.clips].sort(
      (z, q) => Q(z.timelineStart, q.timelineStart)
    );
    for (const z of U) {
      const q = h(z, !1, !0);
      S += 1;
      const F = Rn(M, z.timelineStart), X = Bt(
        F.mediaStart,
        F.start,
        z.timelineStart
      ), Y = [
        j("ref", q),
        j("lane", String($)),
        j("offset", he(X)),
        j("name", z.name),
        j("start", he(z.sourceRange.startTime)),
        j("duration", he(z.sourceRange.duration)),
        j("audioRole", D),
        j("tcFormat", "NDF")
      ];
      (!z.enabled || I.muted) && Y.push(j("enabled", "0"));
      const oe = Cn(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        o,
        "                "
      );
      C += oe.count, oe.lines.length === 0 ? F.attachedLines.push(`              <asset-clip ${Y.join(" ")}/>`) : F.attachedLines.push(
        [
          `              <asset-clip ${Y.join(" ")}>`,
          ...oe.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let I = 1;
    const E = Math.max(1, c.length);
    u.forEach(($, D) => {
      if ($.muted) {
        i.push(`Muted subtitle track "${$.id}" omitted from captions.`);
        return;
      }
      const U = E + D;
      for (const z of $.clips)
        if (z.enabled)
          for (const q of z.subtitleCues) {
            _ += 1;
            const F = Rn(M, q.range.startTime), X = Bt(
              F.mediaStart,
              F.start,
              q.range.startTime
            ), Y = `ts${I++}`;
            F.attachedLines.push(
              Ys(q, X, U, Y, "              ")
            );
          }
    });
  }
  const P = [];
  for (const I of M) {
    if (I.kind === "gap") {
      const F = [
        j("name", "Gap"),
        j("offset", he(I.start)),
        j("duration", he(I.duration)),
        j("start", he(I.mediaStart))
      ];
      I.attachedLines.length === 0 ? P.push(`            <gap ${F.join(" ")}/>`) : P.push(
        [
          `            <gap ${F.join(" ")}>`,
          ...I.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const E = I.clip, $ = [
      j("ref", I.assetId),
      j("offset", he(E.timelineStart)),
      j("name", E.name),
      j("start", he(E.sourceRange.startTime)),
      j("duration", he(E.sourceRange.duration)),
      j("tcFormat", "NDF")
    ];
    (!E.enabled || O?.muted) && $.push(j("enabled", "0"));
    const { note: D, metadataEntries: U } = Ba(E, r, s), z = Cn(
      E.markers,
      E.beatMarkers,
      E.sourceRange.startTime,
      E.timelineStart,
      o,
      "              "
    );
    C += z.count;
    const q = [];
    if (D && q.push(`              <note>${mn(D)}</note>`), q.push(...I.attachedLines), q.push(...z.lines), U.length > 0) {
      q.push("              <metadata>");
      for (const F of U)
        q.push(
          `                <md ${j("key", F.key)} ${j("value", F.value)}/>`
        );
      q.push("              </metadata>");
    }
    q.length === 0 ? P.push(`            <asset-clip ${$.join(" ")}/>`) : P.push(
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
        Gs(
          n.settings.width,
          n.settings.height,
          o
        )
      ),
      j("frameDuration", Hs(o)),
      j("width", String(n.settings.width)),
      j("height", String(n.settings.height)),
      j(
        "colorSpace",
        Ws(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...g.values()].map((I) => I.xml)
  ], L = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), N = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, x = [
    j("format", f),
    j("duration", he(b)),
    j("tcStart", he(J(0, o))),
    j("tcFormat", "NDF"),
    j("audioLayout", "stereo"),
    j("audioRate", Xs(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${j("version", a.version)}>`,
      "  <resources>",
      ...v,
      "  </resources>",
      `  <library ${j("location", N)}>`,
      `    <event ${j("name", L)}>`,
      `      <project ${j("name", n.name)}>`,
      `        <sequence ${x.join(" ")}>`,
      "          <spine>",
      ...P,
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
      subtitleCues: _,
      gapCount: w,
      markerCount: C,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: l
    },
    warnings: i
  };
}
const Zs = /^(-?\d+)(?:\/([1-9]\d*))?s$/, Js = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Qs(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function $i(t, e, n) {
  for (let a = 0; a < t.length; a++)
    if (t[a] === "&" && !Js.test(t.slice(a))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function ec(t, e, n) {
  const a = {}, i = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let o = "", r = i.exec(t);
  for (; r !== null; ) {
    const d = r[1], u = r[2];
    d in a && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), $i(u, `${e}/@${d}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), a[d] = Qs(u), o += r[0], r = i.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = o.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), a;
}
function Pt(t, e, n, a, i, o) {
  if (t === void 0) return;
  const r = Zs.exec(t);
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
function Nl(t, e) {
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
    const b = d[1], M = d[2];
    if (M !== void 0)
      M.trim().length > 0 && $i(M, `/${i.join("/")}`, n);
    else if (b !== void 0 && !(b.startsWith("<?") || b.startsWith("<!DOCTYPE") || b.startsWith("<!--")))
      if (b.startsWith("</")) {
        const w = b.slice(2, -1).trim(), R = i.pop();
        R !== w && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, R ?? ""].join("/")}`,
          message: `Mismatched closing tag </${w}>; expected </${R ?? "EOF"}>`
        });
      } else {
        const w = b.endsWith("/>"), R = b.slice(1, w ? -2 : -1).trim(), S = R.search(/\s/), C = S === -1 ? R : R.slice(0, S), _ = S === -1 ? "" : R.slice(S + 1), O = i[i.length - 1] ?? null, P = `/${[...i, C].join("/")}`, y = ec(_, P, n), v = {
          tagName: C,
          attrs: y,
          parentTag: O,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: P
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: P,
          message: "FCPXML document must have exactly one root element"
        }), r = v), o.push(v), w || i.push(C);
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
    o.some((M) => M.tagName === b) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${b}`,
      message: `Missing required FCPXML element <${b}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let f = 0, g = 0, h = 0, T = 0, k = 0;
  for (const b of o) {
    if (b.insideResources && (b.tagName === "format" || b.tagName === "asset" || b.tagName === "effect")) {
      const M = b.attrs.id;
      M ? m.has(M) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${b.path}/@id`,
        message: `Duplicate resource id "${M}" in <resources>`
      }) : (m.add(M), b.tagName === "format" && l.add(M), b.tagName === "asset" && p.add(M)) : n.push({
        code: "MALFORMED_XML",
        path: b.path,
        message: `Resource <${b.tagName}> is missing required id attribute`
      });
    }
    b.parentTag === "spine" && (f += 1), b.tagName === "asset-clip" && (g += 1), b.tagName === "gap" && (h += 1), b.tagName === "marker" && (T += 1), b.tagName === "caption" && (k += 1), Pt(
      b.attrs.frameDuration,
      "frameDuration",
      b.path,
      !1,
      !0,
      n
    ), Pt(
      b.attrs.duration,
      "duration",
      b.path,
      !1,
      b.tagName === "asset-clip" || b.tagName === "gap" || b.tagName === "caption",
      n
    ), Pt(
      b.attrs.offset,
      "offset",
      b.path,
      !1,
      !1,
      n
    ), Pt(
      b.attrs.start,
      "start",
      b.path,
      !0,
      !1,
      n
    ), Pt(
      b.attrs.tcStart,
      "tcStart",
      b.path,
      !1,
      !1,
      n
    );
    for (const [M, w] of Object.entries(b.attrs))
      (b.insideSpine || b.insideResources) && w.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${b.path}/@${M}`,
        message: `Forbidden take-candidates attribute value "${w}" leaked into FCPXML`
      });
  }
  for (const b of o) {
    if (b.tagName === "asset-clip") {
      const M = b.attrs.ref;
      (!M || !p.has(M)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${b.path}/@ref`,
        message: `<asset-clip ref="${String(M)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (b.tagName === "sequence" || b.tagName === "asset") {
      const M = b.attrs.format;
      M && !l.has(M) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${b.path}/@format`,
        message: `<${b.tagName} format="${M}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const b = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const C of e.tracks)
      if (C.kind !== "take-candidates")
        for (const _ of C.clips)
          b.add(_.id), M.add(_.mediaRef.uri);
    const w = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    for (const C of e.tracks)
      if (C.kind === "take-candidates")
        for (const _ of C.clips) {
          b.has(_.id) || w.add(_.id), M.has(_.mediaRef.uri) || R.add(_.mediaRef.uri);
          for (const O of _.takes)
            M.has(O.mediaRef.uri) || R.add(O.mediaRef.uri);
        }
      else
        for (const _ of C.clips)
          for (const O of _.takes)
            (O.status !== "active" || O.id !== _.activeTakeId) && !M.has(O.mediaRef.uri) && R.add(O.mediaRef.uri);
    const S = [...R].map(
      (C) => C.startsWith("ovs://") ? C.slice(6) : C
    );
    for (const C of o) {
      if (!C.insideSpine && !C.insideResources) continue;
      const _ = C.attrs.uid ?? "", O = C.attrs.src ?? "", P = C.attrs.value ?? "";
      for (const y of w)
        (_.endsWith(`-${y}`) || P === y) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: C.path,
          message: `Unadopted take-candidate clip "${y}" leaked into FCPXML ${C.tagName}`
        });
      for (const y of S)
        y.length > 0 && O.includes(y) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${C.path}/@src`,
          message: `Unadopted candidate media "${y}" leaked into FCPXML <resources>`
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
      captionCount: k
    }
  };
}
const tc = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    Qa.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function nc(t) {
  const n = ti(t).ffmpegXfadeName;
  if (!tc.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function ac(t) {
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
function ic(t) {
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
function oc(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function rc(t) {
  if (!t.startsWith("file://")) return null;
  let e = t.slice(7);
  if (e.startsWith("localhost/") && (e = e.slice(9)), !e.startsWith("/")) return null;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function nn(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function sc(t) {
  const e = Ge(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function cc(t) {
  const e = Ge(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function Oe(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function St(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function lc(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function dc(t, e, n) {
  let a;
  if (e)
    a = Ee(e.duration);
  else {
    let i = J(0, t.settings.fps);
    for (const o of t.tracks)
      if (o.kind !== "take-candidates")
        for (const r of o.clips) {
          const s = Te(
            me(r.timelineStart, r.sourceRange.duration)
          );
          Q(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Ee(i) : 1;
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
function uc(t, e, n) {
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
function mc(t, e) {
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
function $l(t, e = {}) {
  const n = pn.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return ei.parse({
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
function Pl(t, e, n) {
  const a = pn.parse(t), i = ei.parse(e), o = ic(n.outputDir), r = ac(i.outputFileName), s = oc(o, r), c = [];
  i.videoCodec === "prores_ks" && i.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${i.container}").`
  ), i.container === "mp4" && i.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: u } = uc(
    i,
    n,
    c
  ), m = dc(
    a,
    n.range,
    n.maxDurationSeconds
  ), l = 1 / i.fps, p = Oe(m, l), f = sc(i.fps), g = cc(i.fps), h = a.settings.sampleRate, T = n.mediaPathMap ?? {}, k = n.commercialMotionOverlayMap ?? {}, b = n.syntheticPattern ?? "testsrc2", M = a.tracks.find((F) => F.kind === "video"), w = M ? [...M.clips].filter((F) => F.enabled).sort((F, X) => Q(F.timelineStart, X.timelineStart)) : [], R = a.tracks.filter((F) => F.kind === "audio" && !F.muted).flatMap((F) => F.clips.filter((X) => X.enabled)).sort((F, X) => Q(F.timelineStart, X.timelineStart)), S = (F) => {
    if (F.mediaRef.kind === "missing") return null;
    const X = T[F.mediaRef.uri];
    if (X && X.trim().length > 0)
      return nn(X.trim());
    const Y = rc(F.mediaRef.uri);
    return Y ? nn(Y) : F.mediaRef.uri.startsWith("/") ? nn(F.mediaRef.uri) : null;
  }, C = w.map((F) => ({
    clip: F,
    localPath: S(F)
  })), _ = C.length > 0 && C.every((F) => F.localPath !== null), O = R.map((F) => ({
    clip: F,
    localPath: S(F)
  })), P = O.filter(
    (F) => F.localPath !== null
  ), y = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? y.push("-y") : y.push("-n");
  const v = [], L = [], N = [];
  let x = m, A = !1, I, E, $ = 0;
  const D = [], U = (F) => {
    const X = [];
    for (let Y = 0; Y < P.length; Y++) {
      const { clip: oe, localPath: ge } = P[Y], K = $;
      $ += 1, y.push("-i", ge), v.push({
        kind: "local-file",
        sourceUri: oe.mediaRef.uri,
        resolvedInput: ge,
        clipId: oe.id
      });
      const ue = Math.max(0, Ee(oe.sourceRange.startTime)), pe = Math.max(l, Ee(oe.sourceRange.duration)), _e = ue + pe, we = Math.max(
        0,
        Math.round(Ee(oe.timelineStart) * 1e3)
      ), tt = we > 0 ? `,adelay=${we}|${we}` : "", pt = `atrk${Y}`;
      D.push(
        `[${K}:a]atrim=start=${St(ue)}:end=${Oe(_e, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${tt}[${pt}]`
      ), X.push(`[${pt}]`);
    }
    return X.length === 1 ? D.push(
      `${X[0]}apad=whole_dur=${F},atrim=start=0:end=${F},asetpts=PTS-STARTPTS[aout]`
    ) : D.push(
      `${X.join("")}amix=inputs=${X.length}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=${F},atrim=start=0:end=${F},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (_) {
    const F = [];
    let X = J(0, a.settings.fps);
    for (const { clip: V, localPath: te } of C) {
      if (Q(V.timelineStart, X) > 0) {
        const ze = xe(V.timelineStart, X), We = Math.max(
          1,
          Math.round(Ee(ze) * i.fps)
        ), it = We / i.fps, Ot = Oe(it, l), Nt = `vgap${F.length}`;
        D.push(
          `color=c=black:s=${i.width}x${i.height}:r=${f}:d=${Ot},trim=start_frame=0:end_frame=${We},setsar=1,format=${d},settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}[${Nt}]`
        ), F.push({
          label: `[${Nt}]`,
          durationSec: it,
          frames: We
        });
      }
      const ee = Ee(V.sourceRange.startTime), Z = Math.max(
        1,
        Math.round(Ee(V.sourceRange.duration) * i.fps)
      ), ie = Z / i.fps;
      ee > 0 && y.push("-ss", St(ee)), y.push("-i", te);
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
      ), F.push({
        label: `[${ae}]`,
        durationSec: ie,
        frames: Z,
        clip: V,
        inputIndex: re,
        localPath: te
      });
      const de = Te(
        me(V.timelineStart, V.sourceRange.duration)
      );
      Q(de, X) > 0 && (X = de);
    }
    const Y = (V, te) => !V.clip || !te.clip ? null : V.clip.transitionOut ?? te.clip.transitionIn ?? null, oe = Math.max(0, F.length - 1), ge = [], K = [], ue = [];
    for (let V = 0; V < oe; V++) {
      const te = F[V], ee = F[V + 1], Z = Y(te, ee);
      if (ge.push(Z), Z && te.clip && ee.clip) {
        const ie = Z.durationSec, re = Math.min(te.durationSec, ee.durationSec) * 0.5;
        let ae = ie, de = !1;
        ae > re + 1e-9 && (ae = Math.floor(re * i.fps + 1e-9) / i.fps, de = !0), ae < l - 1e-9 && (ae = 0, de = !0), K.push(ae), ue.push(de);
      } else
        K.push(0), ue.push(!1);
    }
    for (let V = 0; V < F.length; V++) {
      const te = Math.max(1, F[V].frames), ee = Math.max(0, te - 1) / i.fps, Z = V > 0 ? K[V - 1] : 0, ie = V < oe ? K[V] : 0;
      if (Z + ie > ee + 1e-9)
        if (ee <= 0)
          V > 0 && K[V - 1] > 0 && (K[V - 1] = 0, ue[V - 1] = !0), V < oe && K[V] > 0 && (K[V] = 0, ue[V] = !0);
        else {
          const re = ee / (Z + ie);
          V > 0 && K[V - 1] > 0 && (K[V - 1] = Math.floor(K[V - 1] * re * i.fps + 1e-9) / i.fps, ue[V - 1] = !0), V < oe && K[V] > 0 && (K[V] = Math.floor(K[V] * re * i.fps + 1e-9) / i.fps, ue[V] = !0);
        }
    }
    for (let V = 0; V < oe; V++)
      K[V] > 0 && K[V] < l - 1e-9 && (K[V] = 0, ue[V] = !0);
    const pe = [];
    let _e = !1, we = F[0]?.durationSec ?? x;
    for (let V = 0; V < oe; V++) {
      const te = F[V], ee = F[V + 1], Z = ge[V], ie = K[V], re = ue[V];
      if (Z && te.clip && ee.clip && ie >= l - 1e-9) {
        _e = !0, re && c.push(
          `Clamped transition "${Z.presetId}" between "${te.clip.id}" and "${ee.clip.id}" from ${Z.durationSec.toFixed(3)}s to ${ie.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const ae = Math.max(0, we - ie);
        if (!Number.isFinite(ae) || ae < 0)
          throw new Error(
            `Invalid xfade offset (${String(ae)}) between "${te.clip.id}" and "${ee.clip.id}"`
          );
        const de = {
          fromClipId: te.clip.id,
          toClipId: ee.clip.id,
          presetId: Z.presetId,
          ffmpegXfadeName: nc(Z.presetId),
          requestedDurationSec: Z.durationSec,
          durationSec: Number(ie.toFixed(6)),
          offsetSec: Number(ae.toFixed(6)),
          clamped: re
        };
        L.push(de), pe.push(de), we = Math.max(
          l,
          we + ee.durationSec - ie
        );
      } else
        Z && te.clip && ee.clip && c.push(
          `Clamped transition "${Z.presetId}" between "${te.clip.id}" and "${ee.clip.id}" from ${Z.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), pe.push(null), we += ee.durationSec;
    }
    if (F.length === 1)
      I = F[0].label, x = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(we, n.maxDurationSeconds)) : Math.max(l, we);
    else if (!_e)
      D.push(
        `${F.map((V) => V.label).join("")}concat=n=${F.length}:v=1:a=0,settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}[vout]`
      ), I = "[vout]", x = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(we, n.maxDurationSeconds)) : Math.max(l, we);
    else {
      let V = F[0].label;
      for (let te = 0; te < pe.length; te++) {
        const ee = F[te + 1].label, ie = te === pe.length - 1 ? "[vout]" : `[vxf${te}]`, re = pe[te];
        re ? D.push(
          `${V}${ee}xfade=transition=${re.ffmpegXfadeName}:duration=${Oe(re.durationSec, l)}:offset=${St(re.offsetSec)}${ie}`
        ) : D.push(
          `${V}${ee}concat=n=2:v=1:a=0,settb=${g},setpts=N,fps=${f}:eof_action=pass,settb=${g}${ie}`
        ), V = ie;
      }
      I = "[vout]", x = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(we, n.maxDurationSeconds)) : Math.max(l, we);
    }
    const tt = Oe(
      x,
      l
    );
    if (_e && F.length > 1 && O.length === C.length && O.every((V) => V.localPath !== null)) {
      const V = [];
      let te = 0;
      for (let Z = 0; Z < F.length; Z++) {
        const ie = F[Z], re = `aseg${Z}`;
        if (ie.clip) {
          const ae = O[te];
          te += 1;
          const de = Math.max(
            0,
            Ee(ae.clip.sourceRange.startTime)
          ), ze = Math.max(
            0,
            Ee(ae.clip.sourceRange.duration)
          ), We = ie.durationSec, it = Oe(We, l), Ot = Math.min(ze, We), Nt = `,apad=whole_dur=${it},atrim=start=0:end=${it},asetpts=PTS-STARTPTS`, Wi = Math.max(
            0,
            Ee(ie.clip.sourceRange.startTime)
          );
          if (Ot <= 1e-9) {
            const vn = $;
            $ += 1;
            const Yt = `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${it}`;
            y.push("-f", "lavfi", "-i", Yt), v.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Yt
            }), D.push(
              `[${vn}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
            );
          } else if (ie.inputIndex !== void 0 && ie.localPath === ae.localPath && Math.abs(Wi - de) < 1e-6)
            D.push(
              `[${ie.inputIndex}:a]atrim=start=0:end=${Oe(Ot, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${Nt}[${re}]`
            );
          else {
            const vn = $;
            $ += 1, y.push("-i", ae.localPath), v.push({
              kind: "local-file",
              sourceUri: ae.clip.mediaRef.uri,
              resolvedInput: ae.localPath,
              clipId: ae.clip.id
            });
            const Yt = de + Ot;
            D.push(
              `[${vn}:a]atrim=start=${St(de)}:end=${Oe(Yt, l)},asetpts=PTS-STARTPTS,aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo${Nt}[${re}]`
            );
          }
        } else {
          const ae = $;
          $ += 1;
          const de = Oe(ie.durationSec, l), ze = `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${de}`;
          y.push("-f", "lavfi", "-i", ze), v.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: ze
          }), D.push(
            `[${ae}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
          );
        }
        V.push(`[${re}]`);
      }
      let ee = V[0];
      for (let Z = 0; Z < pe.length; Z++) {
        const ie = V[Z + 1], ae = Z === pe.length - 1 ? "[aout]" : `[axf${Z}]`, de = pe[Z];
        de ? D.push(
          `${ee}${ie}acrossfade=d=${Oe(de.durationSec, l)}:c1=tri:c2=tri${ae}`
        ) : D.push(
          `${ee}${ie}concat=n=2:v=0:a=1${ae}`
        ), ee = ae;
      }
      E = "[aout]";
    } else if (P.length > 0)
      E = U(tt);
    else if (_e && F.length > 1) {
      const V = [];
      for (let ee = 0; ee < F.length; ee++) {
        const Z = F[ee], ie = `aseg${ee}`;
        A = !0;
        const re = $;
        $ += 1;
        const ae = Oe(Z.durationSec, l), de = R.length > 0 && Z.clip ? `sine=frequency=${440 + ee * 110}:sample_rate=${h}:duration=${ae}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${ae}`;
        y.push("-f", "lavfi", "-i", de), v.push({
          kind: "synthetic-audio",
          sourceUri: Z.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: de
        }), D.push(
          `[${re}:a]aresample=${h},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ie}]`
        ), V.push(`[${ie}]`);
      }
      let te = V[0];
      for (let ee = 0; ee < pe.length; ee++) {
        const Z = V[ee + 1], re = ee === pe.length - 1 ? "[aout]" : `[axf${ee}]`, ae = pe[ee];
        ae ? D.push(
          `${te}${Z}acrossfade=d=${Oe(ae.durationSec, l)}:c1=tri:c2=tri${re}`
        ) : D.push(
          `${te}${Z}concat=n=2:v=0:a=1${re}`
        ), te = re;
      }
      E = "[aout]";
    } else {
      A = !0;
      const V = $;
      $ += 1;
      const te = R.length > 0 ? `sine=frequency=440:sample_rate=${h}:duration=${tt}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${tt}`;
      y.push("-f", "lavfi", "-i", te), v.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: te
      }), E = `${V}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    A = !0;
    const F = `${b}=size=${i.width}x${i.height}:rate=${f}:duration=${p}`;
    if (y.push("-f", "lavfi", "-i", F), $ += 1, v.push({
      kind: "synthetic-video",
      sourceUri: w[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: F
    }), P.length > 0)
      E = U(p);
    else {
      const X = $;
      $ += 1;
      const Y = R.length > 0 ? `sine=frequency=440:sample_rate=${h}:duration=${p}` : `anullsrc=channel_layout=stereo:sample_rate=${h}:duration=${p}`;
      y.push("-f", "lavfi", "-i", Y), v.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: Y
      }), E = `${X}:a:0`;
    }
    u === "straight" ? (D.push(`[0:v]format=${d}[vout]`), I = "[vout]") : I = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${b}" fallback.`
    );
  }
  const z = [];
  for (const F of a.tracks) {
    if (F.kind !== "video" || F.muted) continue;
    const X = F === M;
    for (const Y of F.clips) {
      if (!Y.enabled) continue;
      if (Y.motion3D) {
        z.push({
          clip: Y,
          isPrimaryTrack: X,
          templateId: `3d:${Y.motion3D.presetId}`,
          accentColorHex: Y.motion3D.accentColor
        });
        continue;
      }
      const oe = Y.metadata?.programmaticMotion;
      if (oe && typeof oe == "object" && !Array.isArray(oe)) {
        const K = oe, ue = typeof K.templateId == "string" && K.templateId.trim().length > 0 ? K.templateId.trim() : null;
        if (ue) {
          const pe = K.params && typeof K.params == "object" && !Array.isArray(K.params) ? K.params : null, _e = typeof pe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(pe.accentColor) ? pe.accentColor : "#38BDF8";
          z.push({
            clip: Y,
            isPrimaryTrack: X,
            templateId: `mc:${ue}`,
            accentColorHex: _e
          });
          continue;
        }
      }
      const ge = Y.metadata?.commercialMotion;
      if (ge && typeof ge == "object" && !Array.isArray(ge)) {
        const K = ge, ue = typeof K.templateId == "string" && K.templateId.trim().length > 0 ? K.templateId.trim() : null;
        if (!ue) continue;
        const pe = K.params && typeof K.params == "object" && !Array.isArray(K.params) ? K.params : null, _e = typeof pe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(pe.accentColor) ? pe.accentColor : "#38BDF8";
        z.push({
          clip: Y,
          isPrimaryTrack: X,
          templateId: ue,
          accentColorHex: _e
        });
      }
    }
  }
  if (z.length > 0) {
    let F = I;
    F.startsWith("[") || (D.push(`[${F}]format=${d}[vbase0]`), F = "[vbase0]");
    for (let X = 0; X < z.length; X++) {
      const { clip: Y, isPrimaryTrack: oe, templateId: ge, accentColorHex: K } = z[X], ue = Math.max(
        0,
        Math.min(
          x,
          Ee(Y.timelineStart)
        )
      ), pe = Math.max(
        l,
        Ee(Y.sourceRange.duration)
      ), _e = Math.min(x, ue + pe);
      if (_e <= ue + 1e-9)
        continue;
      const we = Math.max(l, _e - ue), tt = Oe(we, l), pt = St(ue), V = St(_e), te = ue > 1e-9 ? `,setpts=PTS-STARTPTS+${pt}/TB` : ",setpts=PTS-STARTPTS", ee = k[Y.id] ?? T[`ovs://motion/${Y.id}`] ?? (oe ? null : S(Y)), Z = ee && ee.trim().length > 0 ? nn(ee.trim()) : null, ie = `movl${X}`, re = `[vmo${X}]`;
      if (Z) {
        const ae = $;
        $ += 1;
        const de = Z.toLowerCase(), ze = /%0?\d*d\.(?:png|webp|jpg|jpeg)$/i.test(de), We = !ze && (de.endsWith(".png") || de.endsWith(".webp") || de.endsWith(".jpg") || de.endsWith(".jpeg"));
        ze ? y.push("-framerate", f, "-i", Z) : We ? y.push("-loop", "1", "-t", tt, "-i", Z) : y.push("-t", tt, "-i", Z), v.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${Y.id}`,
          resolvedInput: Z,
          clipId: Y.id
        }), D.push(
          `[${ae}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${te}[${ie}]`
        ), D.push(
          `${F}[${ie}]overlay=0:0:eof_action=pass:enable='between(t,${pt},${V})',format=${d}${re}`
        ), N.push({
          clipId: Y.id,
          templateId: ge,
          startSec: Number(ue.toFixed(6)),
          endSec: Number(_e.toFixed(6)),
          mode: "local-asset",
          overlayPath: Z
        });
      } else {
        const ae = Math.max(64, Math.round(i.width * 0.42)), de = Math.max(24, Math.round(i.height * 0.14)), ze = Math.max(0, Math.round(i.width * 0.06)), We = Math.max(0, Math.round(i.height * 0.78)), it = `0x${K.slice(1)}`;
        D.push(
          `color=c=${it}@0.88:s=${ae}x${de}:r=${f}:d=${tt},format=rgba${te}[${ie}]`
        ), D.push(
          `${F}[${ie}]overlay=x=${ze}:y=${We}:eof_action=pass:enable='between(t,${pt},${V})',format=${d}${re}`
        ), N.push({
          clipId: Y.id,
          templateId: ge,
          startSec: Number(ue.toFixed(6)),
          endSec: Number(_e.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      F = re;
    }
    I = F;
  }
  if (D.length > 0 && y.push("-filter_complex", D.join(";")), y.push("-map", I, "-map", E), y.push("-t", Oe(x, l)), y.push("-r", f), i.videoCodec === "h264_videotoolbox")
    y.push(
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
    y.push(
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
    ), u === "straight" && y.push("-alpha_quality", "0.75");
  else if (i.videoCodec === "libx264")
    y.push(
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
    const F = n.proresProfile ?? (u === "straight" ? 4 : 3);
    y.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(F),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && y.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  mc(y, a.settings.colorSpace), i.audioCodec === "aac" ? y.push("-c:a", "aac", "-b:a", "192k", "-ar", String(h), "-ac", "2") : y.push("-c:a", "pcm_s16le", "-ar", String(h), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && y.push("-movflags", "+faststart"), y.push(s);
  const q = [
    "ffmpeg",
    ...y.map(lc)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: y,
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
    durationSeconds: x,
    usesSyntheticFallback: A,
    inputs: v,
    plannedTransitions: L,
    plannedCommercialMotionOverlays: N,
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
const Pi = 4;
function fc(t, e) {
  const n = Ge(t), a = Ge(e);
  return n.num === a.num && n.den === a.den;
}
function Xn(t, e) {
  return fc(t.rate, e) ? { value: t.value, rate: e } : Ae(t, e, "nearest");
}
function Di(t, e = {}) {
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
          const c = He(o.timelineStart, s.time, n);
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
function pc(t, e, n = Pi, a = {}) {
  const i = hn.safeParse(e);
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
  const o = t.settings.fps, r = Xn(i.data, o), s = Di(t, a);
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
const hc = 1024, gc = 512, bc = 250, vc = 1.5, yc = 4, qn = 32768, za = qn * qn, zt = 1e-4;
function Dt() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Mc(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? zt * qn : zt, s = o > r ? o : r;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function Ic(t, e) {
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
function kc(t, e) {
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
function xc(t) {
  const e = Dt();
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
  const n = t.frameSize ?? hc, a = t.hopSize ?? gc, i = t.minBeatIntervalMs ?? bc, o = t.thresholdMultiplier ?? vc, r = t.beatsPerBar ?? yc, s = t.idPrefix?.trim() || "beat";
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
      elapsedMs: Math.max(0, Dt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / a) + 1, p = new Float64Array(l);
  let f = 0;
  if (n % a === 0) {
    const x = n / a, A = l + x - 1, I = new Float64Array(A);
    for (let D = 0; D < A; D += 1) {
      const U = D * a, z = U + a;
      let q = 0;
      for (let F = U; F < z; F += 1) {
        const X = c[F];
        q += X * X;
      }
      I[D] = m ? q / za : q;
    }
    let E = 0;
    for (let D = 0; D < x; D += 1)
      E += I[D];
    const $ = 1 / n;
    for (let D = 0; D < l; D += 1) {
      D > 0 && (E += I[D + x - 1] - I[D - 1]);
      const U = Math.sqrt(E > 0 ? E * $ : 0);
      p[D] = U, U > f && (f = U);
    }
  } else {
    const x = m ? 1 / (n * za) : 1 / n;
    for (let A = 0; A < l; A += 1) {
      const I = A * a, E = I + n;
      let $ = 0;
      for (let U = I; U < E; U += 1) {
        const z = c[U];
        $ += z * z;
      }
      const D = Math.sqrt($ * x);
      p[A] = D, D > f && (f = D);
    }
  }
  if (f < zt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Dt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const g = new Float64Array(l), h = new Float64Array(l + 1), T = new Float64Array(l + 1);
  let k = 0;
  for (let x = 0; x < l; x += 1) {
    const A = x === 0 ? p[0] : p[x] - p[x - 1], I = A > 0 ? A : 0;
    g[x] = I, I > k && (k = I), h[x + 1] = h[x] + I, T[x + 1] = T[x] + I * I;
  }
  if (k < zt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Dt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), M = Math.max(zt, k * 0.12), w = [];
  for (let x = 0; x < l; x += 1) {
    const A = g[x];
    if (A <= M || x > 0 && A < g[x - 1] || x + 1 < l && A < g[x + 1])
      continue;
    const I = x > b ? x - b : 0, E = x + b < l ? x + b : l - 1, $ = E - I + 1, D = h[E + 1] - h[I], U = T[E + 1] - T[I], z = D / $, q = Math.max(0, U / $ - z * z), F = Math.sqrt(q), X = Math.max(
      M,
      z * o + F * 0.35
    );
    if (A > X) {
      const Y = x * a, oe = Math.min(d, Y + n), ge = Mc(
        c,
        Y,
        oe,
        m
      );
      w.push({
        frameIndex: x,
        sampleIndex: ge,
        flux: A
      });
    }
  }
  const R = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), S = [];
  for (let x = 0; x < w.length; x += 1) {
    const A = w[x], I = S[S.length - 1];
    if (!I) {
      S.push(A);
      continue;
    }
    A.sampleIndex - I.sampleIndex < R ? A.flux > I.flux && (S[S.length - 1] = A) : S.push(A);
  }
  const C = [];
  for (const x of S) {
    const A = x.sampleIndex / t.sampleRateHz, I = Lt(A, t.fps), E = C[C.length - 1];
    E && E.frameValue === I.value ? x.flux > E.peak.flux && (C[C.length - 1] = {
      peak: x,
      frameValue: I.value
    }) : C.push({ peak: x, frameValue: I.value });
  }
  const _ = C.map((x) => x.peak), O = Ic(_, t.sampleRateHz), P = kc(_, r);
  let y = 0;
  for (const x of _)
    x.flux > y && (y = x.flux);
  const v = y > 0 ? y : 1, L = C.map((x, A) => {
    const I = P === 0 ? A : A + (r - P), E = Math.floor(I / r), $ = I % r, D = $ === 0, U = Math.min(
      1,
      Math.max(0.05, Math.round(x.peak.flux / v * 1e4) / 1e4)
    );
    return ao.parse({
      id: `${s}_${String(A).padStart(4, "0")}`,
      time: { value: x.frameValue, rate: t.fps },
      strength: U,
      barIndex: E,
      beatIndex: $,
      isDownbeat: D,
      ...O > 0 ? { bpmEstimate: O } : {}
    });
  }), N = Math.max(0, Dt() - e);
  return Object.freeze({
    markers: Object.freeze(L),
    estimatedBpm: O,
    elapsedMs: N,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const ha = "ovs.builtin.av-sync", Li = 6;
function Vt(t, e) {
  const n = Ge(t), a = Ge(e);
  return n.num === a.num && n.den === a.den;
}
function Yn(t, e) {
  return Vt(t.rate, e) ? { value: t.value, rate: e } : Ae(t, e, "nearest");
}
function Fi(t) {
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
function ga(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function Ui(t, e) {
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
function Bi(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const a = `${t}_${n}`;
  return e.add(a), a;
}
function Sc(t, e) {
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
    a = Di(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function Va(t, e, n, a, i) {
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
function On(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = Te(t.mediaRef.availableRange), o = Te(
    me(e, n)
  );
  return Q(e, a) >= 0 && Q(o, i) <= 0;
}
function Nn(t, e) {
  const n = t.timelineStart, a = Yn(t.sourceRange.duration, e), i = He(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = Te(r.range), d = Q(s, n) < 0 ? n : s, u = Q(c, i) > 0 ? i : c, m = xe(u, d, e);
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
function jt(t, e) {
  return Vt(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, Ae(t.sourceRange.duration, e, "floor").value);
}
function Jn(t, e, n, a, i) {
  const o = e.timelineStart.value, r = jt(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = J(c, a);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const p = J(n, a);
  if (t !== null) {
    const g = t.timelineStart.value, h = jt(t, a), T = g + h;
    if (T === o) {
      const b = n - g, M = s - n;
      if (b < i || M < i)
        return !1;
      const w = t.sourceRange.startTime.rate, R = Vt(w, a) ? J(b, w) : Ae(
        J(b, a),
        w,
        "floor"
      );
      if (!On(
        t,
        t.sourceRange.startTime,
        R
      ))
        return !1;
      const S = Vt(d, a) ? J(c, d) : Ae(u, d, "nearest");
      if (c > 0)
        m = He(
          e.sourceRange.startTime,
          S,
          d
        ), l = xe(
          e.sourceRange.duration,
          S,
          d
        );
      else {
        const C = -S.value;
        e.sourceRange.startTime.value >= C ? m = J(
          e.sourceRange.startTime.value - C,
          d
        ) : m = J(0, d), l = J(
          e.sourceRange.duration.value + C,
          d
        );
      }
      return On(
        e,
        m,
        l
      ) ? (t.sourceRange = me(
        t.sourceRange.startTime,
        R
      ), e.timelineStart = p, e.sourceRange = me(
        m,
        l
      ), Nn(t, a), Nn(e, a), !0) : !1;
    }
    if (n < T || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const f = Vt(d, a) ? J(c, d) : Ae(u, d, "nearest");
  if (c > 0)
    m = He(
      e.sourceRange.startTime,
      f,
      d
    ), l = xe(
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
  return On(
    e,
    m,
    l
  ) ? (e.timelineStart = p, e.sourceRange = me(
    m,
    l
  ), Nn(e, a), !0) : !1;
}
function _c(t, e) {
  const n = t.settings.fps, { track: a } = ga(t, e.trackId), i = e.minClipDurationFrames ?? Li, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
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
  const r = Sc(t, e), s = Zn(ne(a.clips)), c = [];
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
    const m = u.timelineStart.value + jt(u, n), l = Va(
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
    const l = s[m - 1], p = s[m], f = l.timelineStart.value, g = jt(l, n), h = f + g, T = p.timelineStart.value, k = jt(p, n), b = T + k, w = h === T ? f + i : h, R = b - i, S = Va(
      r,
      T,
      w,
      R,
      o
    );
    if (!S) {
      d += 1;
      continue;
    }
    const C = S.timelineTime.value;
    if (!Jn(
      l,
      p,
      C,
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
      snappedCutFrame: C,
      deltaFrames: C - T,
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
function Dl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i } = ga(n, e.trackId);
  Ui(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? Li, r = _c(n, e);
  if (r.cuts.length === 0)
    return Kn(n);
  i.clips = Zn(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of i.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? ha, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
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
    const k = Bi(
      `anchor_beat_cut_${i.id}_${h.id}_${f.snappedCutFrame}`,
      l
    ), b = J(f.snappedCutFrame, a);
    p.push(
      sn.parse({
        id: k,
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
  return i.clips = Zn(i.clips), n.avSyncAnchors = [...m, ...p], n.revision = Fi(n.revision), Kn(n);
}
function wc(t) {
  return "startTime" in t && "endTime" in t;
}
function Tc(t, e, n = 1) {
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
function Ec(t) {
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
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : ha), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((S) => S.trim()).filter((S) => S.length > 0), p = [], f = [], g = [], h = [], T = [], k = Lt(e, n).value;
  let b = 0;
  if (i) {
    const S = [];
    for (const _ of t.wordTimings) {
      let O, P, y, v;
      if (wc(_)) {
        const I = yn.parse(_);
        O = I.word.trim(), P = Ee(I.startTime), y = Ee(I.endTime), v = I.confidence;
      } else
        O = _.word.trim(), P = _.startSec, y = _.endSec, v = _.confidence ?? 0.96;
      if (O.length === 0)
        throw new H(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(P) || !Number.isFinite(y) || P < 0 || y < P)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${O}": [${String(P)}, ${String(y)}]`
        );
      y > b && (b = y);
      const L = Lt(e + P, n), N = Lt(e + y, n), x = N.value < L.value ? J(L.value, n) : N, A = yn.parse({
        word: O,
        startTime: L,
        endTime: x,
        confidence: Math.min(1, Math.max(0, v))
      });
      S.push({
        timing: A,
        rawStartRelSec: P,
        rawEndRelSec: y
      }), f.push(A);
    }
    const C = [];
    if (l.length > 0) {
      let _ = 0;
      for (let O = 0; O < l.length; O += 1) {
        const P = l[O];
        if (_ >= S.length) break;
        const y = O === l.length - 1, v = Math.max(
          1,
          P.split(/\s+/).filter(Boolean).length
        ), L = y ? S.length : Math.min(S.length, _ + v), N = S.slice(_, L);
        N.length > 0 && C.push({ text: P, entries: N }), _ = L;
      }
    } else {
      let O = [];
      for (const P of S) {
        O.push(P);
        const y = /[.!?。！？]$/.test(P.timing.word);
        (O.length >= 8 || y) && (C.push({
          text: O.map((v) => v.timing.word).join(" "),
          entries: O
        }), O = []);
      }
      O.length > 0 && C.push({
        text: O.map((P) => P.timing.word).join(" "),
        entries: O
      });
    }
    C.forEach((_, O) => {
      const P = _.entries[0], y = _.entries[_.entries.length - 1], v = P.timing.startTime.value, N = Math.max(v + 1, y.timing.endTime.value) - v, x = Fn.parse({
        id: `${m}_${String(O + 1).padStart(3, "0")}`,
        range: me(
          J(v, n),
          J(N, n)
        ),
        text: _.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(x);
      const A = (v - k) / n, I = Math.round(Math.abs(A - P.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      g.push(
        sn.parse({
          id: `anchor_sub_${x.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: x.range.startTime,
          audioTime: x.range.startTime,
          toleranceMs: Math.max(1, Math.ceil(a)),
          provenance: {
            tier: o,
            connectorId: r,
            measuredDriftMs: I
          }
        })
      );
    });
  } else if (l.length > 0) {
    const S = Math.max(1, Math.round(t.audioDurationSec * n)), C = l.map(
      (P) => Math.max(1, P.replace(/\s+/g, "").length)
    ), _ = Tc(C, S, 1);
    let O = k;
    for (let P = 0; P < l.length; P += 1) {
      const y = l[P], v = _[P], L = J(O, n), N = Fn.parse({
        id: `${m}_${String(P + 1).padStart(3, "0")}`,
        range: me(L, J(v, n)),
        text: y,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(N);
      const x = y.split(/\s+/).filter(Boolean), A = x.map((D) => Math.max(1, D.length)), I = A.reduce((D, U) => D + U, 0);
      let E = 0, $ = O;
      for (let D = 0; D < x.length; D += 1) {
        const U = x[D], z = A[D], q = $;
        E += z;
        const F = D === x.length - 1 ? O + v : Math.min(
          O + v,
          Math.max(
            q,
            O + Math.round(E / I * v)
          )
        );
        f.push(
          yn.parse({
            word: U,
            startTime: J(q, n),
            endTime: J(F, n),
            confidence: 0.75
          })
        ), $ = F;
      }
      g.push(
        sn.parse({
          id: `anchor_sub_${N.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: L,
          audioTime: L,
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
  const M = p.length > 0 ? Math.max(
    ...p.map(
      (S) => (S.range.startTime.value + S.range.duration.value - k) / n
    )
  ) : 0, w = Math.max(
    t.audioDurationSec,
    b,
    M
  );
  if (t.targetSlotDurationSec !== void 0) {
    const S = (w - t.targetSlotDurationSec) * 1e3;
    S > a && h.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(w * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${S.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(w * 1e3 * 1e3) / 1e3,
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
    totalAlignedDurationSec: w,
    warnings: Object.freeze(T),
    errors: Object.freeze(h)
  });
}
function Ll(t, e) {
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
  const n = ne(t), { track: a } = ga(n, e.trackId);
  Ui(a, "apply aligned subtitles");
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
    (u) => sn.parse({
      ...ne(u),
      id: Bi(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = Fi(n.revision), Kn(n);
}
const Ac = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), Cc = Object.freeze({
  id: ha,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: Ac,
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
class Rc {
  manifest = Cc;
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
      return xc(e.payload);
    if (e.capability === "subtitle:alignment")
      return Ec(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: a, audioDurationMs: i, fps: o, sampleRateHz: r, measuredAt: s } = e.payload;
      if (!Number.isFinite(o) || o <= 0)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(o)}`
        );
      const c = Math.abs(a - i), d = 1e3 / o;
      return io.parse({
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
function Fl() {
  return new Rc();
}
const Le = 6;
function Pe(t, e) {
  const n = Ge(t), a = Ge(e);
  return n.num === a.num && n.den === a.den;
}
function Ye(t, e) {
  return Pe(t.rate, e) ? { value: t.value, rate: e } : Ae(t, e, "nearest");
}
function Oc(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function et(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new H(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Re(t) {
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
function Ct(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function qt(t, e) {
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
function Qe(t, e) {
  if (t.locked)
    throw new H(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function ft(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = Q(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function ba(t, e, n, a) {
  if (Oc(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = me(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (ro(o, e))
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
function zi(t) {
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
function $n(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function va(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = Ye(a.time, n);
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
function Ul(t, e, n) {
  const a = oo.safeParse(n);
  if (!a.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = ne(t), o = i.settings.fps, { track: r } = Ct(i, e);
  Qe(r, "add clip");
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
  if (!Pe(s.timelineStart.rate, o))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${o})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: o } }
    );
  if (!Pe(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (zi(i).clipIds.has(s.id))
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
    const u = s.mediaRef.availableRange.startTime, m = Te(s.mediaRef.availableRange), l = Te(s.sourceRange);
    if (Q(s.sourceRange.startTime, u) < 0 || Q(l, m) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return ba(r, d, s.id), r.clips = ft([...r.clips, s]), i.revision = et(i.revision), Re(i);
}
function Bl(t, e, n, a, i = {}) {
  const o = hn.safeParse(a);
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
  const r = ne(t), s = r.settings.fps, { track: c, clip: d, clipIndex: u } = qt(r, e), { track: m } = Ct(r, n);
  if (Qe(c, "move clip from source track"), m.id !== c.id && (Qe(m, "move clip to target track"), c.kind !== m.kind))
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
  let l = Ye(o.data, s);
  if (i.snapToBeats) {
    const h = i.snapThresholdFrames ?? Pi;
    l = pc(r, l, h, {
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
  ba(
    m,
    p,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, va(d, f, s), c.id === m.id ? c.clips = ft(c.clips) : (c.clips.splice(u, 1), m.clips = ft([...m.clips, d])), r.revision = et(r.revision)), Re(r);
}
function zl(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = hn.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s, clip: c } = qt(o, e);
  if (Qe(s, "trim clip"), i.data.value === 0)
    return Re(o);
  const d = c.sourceRange.startTime.rate, u = Ye(i.data, r);
  let m = c.timelineStart, l = c.sourceRange.startTime, p = c.sourceRange.duration;
  if (n === "in") {
    if (m = He(c.timelineStart, u, r), m.value < 0)
      throw new H(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const b = Pe(u.rate, d) ? J(u.value, d) : Ae(u, d, "ceil");
    if (l = He(
      c.sourceRange.startTime,
      b,
      d
    ), l.value < 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    p = xe(
      c.sourceRange.duration,
      b,
      d
    );
  } else {
    const b = Pe(i.data.rate, d) ? J(i.data.value, d) : Ae(i.data, d, "floor");
    p = He(
      c.sourceRange.duration,
      b,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && p.value === c.sourceRange.duration.value)
    return Re(o);
  if (p.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${p.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: p } }
    );
  const f = Pe(p.rate, r) ? p : Ae(p, r, "floor");
  if (f.value < Le)
    throw new H(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${Le} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: Le,
          resultingFrames: f.value
        }
      }
    );
  const g = me(l, p);
  if (c.mediaRef.availableRange) {
    const b = c.mediaRef.availableRange.startTime, M = Te(c.mediaRef.availableRange), w = Te(g);
    if (Q(l, b) < 0 || Q(w, M) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: g, availableRange: c.mediaRef.availableRange } }
      );
  }
  const h = me(m, p);
  ba(s, h, c.id, c.id);
  const T = Ye(p, r), k = He(
    m,
    T,
    r
  );
  if (c.beatMarkers.length > 0) {
    const b = [];
    for (const M of c.beatMarkers) {
      const w = n === "in" ? xe(M.time, u, r) : Ye(M.time, r);
      w.value >= 0 && Q(w, T) <= 0 && b.push({
        ...M,
        time: w
      });
    }
    c.beatMarkers = b;
  }
  if (c.subtitleCues.length > 0) {
    const b = [];
    for (const M of c.subtitleCues) {
      const w = M.range.startTime, R = Te(M.range), S = Q(w, m) < 0 ? m : w, C = Q(R, k) > 0 ? k : R, _ = xe(C, S, r);
      _.value > 0 && b.push({
        ...M,
        range: me(Ye(S, r), _)
      });
    }
    c.subtitleCues = b;
  }
  return c.timelineStart = m, c.sourceRange = g, s.clips = ft(s.clips), o.revision = et(o.revision), Re(o);
}
function Vl(t, e, n, a = {}) {
  const i = hn.safeParse(n);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s, clip: c, clipIndex: d } = qt(o, e);
  Qe(s, "split clip");
  const u = c.timelineStart, m = Te(
    me(u, c.sourceRange.duration)
  );
  if (Q(i.data, u) <= 0 || Q(i.data, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const l = Ye(i.data, r);
  if (Q(l, u) <= 0 || Q(l, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const p = xe(l, u, r), f = Ye(m, r), g = xe(f, l, r);
  if (p.value < Le || g.value < Le)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${Le} 帧，切分后左右片段均需至少保留 ${Le} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: Le,
          leftFrames: p.value,
          rightFrames: g.value
        }
      }
    );
  const h = c.sourceRange.startTime.rate, T = Pe(p.rate, h) ? J(p.value, h) : Ae(p, h, "floor"), k = Pe(p.rate, h) ? J(p.value, h) : Ae(p, h, "ceil"), b = xe(
    c.sourceRange.duration,
    k,
    h
  );
  if (T.value <= 0 || b.value <= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${r} would produce a zero-duration segment at source rate ${h}`,
      { details: { clipId: e, leftSourceDuration: T, rightSourceDuration: b } }
    );
  const M = Pe(T.rate, r) ? T.value : Ae(T, r, "floor").value, w = Pe(b.rate, r) ? b.value : Ae(b, r, "floor").value;
  if (M < Le || w < Le)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${Le} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: Le,
          leftResultTimelineFrames: M,
          rightResultTimelineFrames: w
        }
      }
    );
  const R = He(
    c.sourceRange.startTime,
    k,
    h
  ), S = zi(o);
  let C;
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
    C = a.rightClipId, S.clipIds.add(C);
  } else
    C = $n(`${c.id}_part2`, S.clipIds, 3);
  let _ = null;
  const O = c.takes.map((E) => {
    const $ = $n(`${E.id}_${C}`, S.takeIds);
    return c.activeTakeId === E.id && (_ = $), {
      ...ne(E),
      id: $,
      clipId: C
    };
  }), P = [], y = [];
  for (const E of c.markers)
    Q(E.time, l) < 0 ? P.push(ne(E)) : y.push(ne(E));
  const v = [], L = [];
  for (const E of c.beatMarkers)
    Q(E.time, p) < 0 ? v.push(ne(E)) : L.push({
      ...ne(E),
      time: xe(E.time, p, r)
    });
  const N = [], x = [];
  for (const E of c.subtitleCues) {
    const $ = E.range.startTime, D = Te(E.range);
    if (Q(D, l) <= 0)
      N.push(ne(E));
    else if (Q($, l) >= 0)
      x.push(ne(E));
    else {
      const U = xe(l, $, r), z = xe(D, l, r);
      if (U.value > 0 && N.push({
        ...ne(E),
        range: me(Ye($, r), U)
      }), z.value > 0) {
        const q = $n(`${E.id}_split`, S.cueIds);
        x.push({
          ...ne(E),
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
    markers: P,
    beatMarkers: v,
    subtitleCues: N
  }, I = {
    ...ne(c),
    id: C,
    name: `${c.name} (Part 2)`,
    sourceRange: me(R, b),
    timelineStart: l,
    activeTakeId: _,
    takes: O,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: y,
    beatMarkers: L,
    subtitleCues: x
  };
  return s.clips.splice(d, 1, A, I), s.clips = ft(s.clips), o.revision = et(o.revision), Re(o);
}
function jl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = qt(n, e);
  Qe(i, "ripple-delete clip");
  const s = Ye(o.sourceRange.duration, a), c = He(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const d of i.clips)
    if (Q(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = J(u, a), va(d, m, a);
    }
  return i.clips = ft(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = et(n.revision), Re(n);
}
function Hl(t, e) {
  const n = ne(t), a = n.settings.fps, { track: i } = Ct(n, e);
  if (Qe(i, "close track gaps"), i.clips.length === 0)
    return Re(n);
  const o = ft(i.clips);
  let r = 0, s = 0, c = 0, d = !1;
  for (const u of o) {
    const m = u.timelineStart.value, l = Pe(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, Ae(u.sourceRange.duration, a, "ceil").value), p = m + l;
    let f;
    m >= r ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const g = f - m;
    g !== 0 && (u.timelineStart = J(f, a), va(u, g, a), d = !0), r = Math.max(r, p), s = Math.max(s, f + l);
  }
  return i.clips = ft(o), d && (n.revision = et(n.revision)), Re(n);
}
function Gl(t, e, n) {
  const a = ne(t), { track: i, clip: o } = qt(a, e);
  Qe(i, "promote take candidate");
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
  })), a.revision = et(a.revision)), Re(a);
}
function Wl(t, e, n, a) {
  const i = Fn.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = ne(t), r = o.settings.fps, { track: s } = Ct(o, e);
  Qe(s, "upsert subtitle cue");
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
  if (!Pe(d.range.startTime.rate, r) || !Pe(d.range.duration.rate, r))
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
  }), o.revision = et(o.revision), Re(o);
}
function Xl(t, e, n, a) {
  const i = ne(t), { track: o } = Ct(i, e);
  Qe(o, "delete subtitle cue");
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
  return r.subtitleCues.splice(s, 1), i.revision = et(i.revision), Re(i);
}
function ql(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = ne(t), { track: i } = Ct(a, e);
  return i[n] = !i[n], a.revision = et(a.revision), Re(a);
}
const _t = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, ja = {
  COPY_DST: 8,
  UNIFORM: 64
};
function Ze(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function rt(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function Pn(t, e, n) {
  return t + (e - t) * n;
}
function bt(t, e, n) {
  return [Pn(t[0], e[0], n), Pn(t[1], e[1], n), Pn(t[2], e[2], n)];
}
function Nc(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = Ze(i > 0 ? (e - t.domainMin[0]) / i : 0), c = Ze(o > 0 ? (n - t.domainMin[1]) / o : 0), d = Ze(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, l = c * u, p = d * u, f = Math.floor(m), g = Math.floor(l), h = Math.floor(p), T = Math.min(u, f + 1), k = Math.min(u, g + 1), b = Math.min(u, h + 1), M = m - f, w = l - g, R = p - h, S = rt(t, f, g, h), C = rt(t, T, g, h), _ = rt(t, f, k, h), O = rt(t, T, k, h), P = rt(t, f, g, b), y = rt(t, T, g, b), v = rt(t, f, k, b), L = rt(t, T, k, b), N = bt(S, C, M), x = bt(_, O, M), A = bt(P, y, M), I = bt(v, L, M), E = bt(N, x, w), $ = bt(A, I, w);
  return bt(E, $, R);
}
function $c(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(Ze(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(Ze(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(Ze(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function Dn(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = a(c / o, s / o, r / o);
        i.push(Ze(d), Ze(u), Ze(m));
      }
  return so.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
function Yl() {
  const t = Dn(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = Math.pow(1 - r, 1.5), c = Math.pow(r, 1.25), d = a - 0.1 * s + 0.14 * c, u = i + 0.03 * s + 0.03 * c, m = o + 0.14 * s - 0.12 * c;
      return [d, u, m];
    }
  ), e = Dn(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (a, i, o) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(a) * 1.04, s(i) * 1.01, s(o) * 0.93];
    }
  ), n = Dn(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = Ze((r - 0.5) * 1.35 + 0.5);
      return [s, s, s];
    }
  );
  return [t, e, n];
}
const Pc = (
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
), Vi = (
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
${Pc}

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
    Qa.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${Vi}`
    ])
  )
);
function Ht(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function st(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function ct(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = Ht((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function ji(t, e = "easeInOut") {
  const n = Ht(t);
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
function Xe(t, e, n) {
  const a = t.width, i = t.height, o = Ht(e) * (a - 1), r = Ht(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), d = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, l = r - c, p = (c * a + s) * 4, f = (c * a + d) * 4, g = (u * a + s) * 4, h = (u * a + d) * 4, T = t.data, k = (b) => {
    const M = (T[p + b] ?? 0) * (1 - m) + (T[f + b] ?? 0) * m, w = (T[g + b] ?? 0) * (1 - m) + (T[h + b] ?? 0) * m;
    return M * (1 - l) + w * l;
  };
  return [k(0), k(1), k(2), k(3)];
}
function Dc(t, e, n) {
  const a = t.width, i = t.height, o = Ht(n.progress), r = ji(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const g = new Uint8ClampedArray(a * i * 4);
    for (let h = 0; h < i; h++) {
      const T = i > 1 ? h / (i - 1) : 0;
      for (let k = 0; k < a; k++) {
        const b = a > 1 ? k / (a - 1) : 0, M = (h * a + k) * 4, [w, R, S, C] = Xe(e, b, T);
        g[M] = st(w), g[M + 1] = st(R), g[M + 2] = st(S), g[M + 3] = st(C);
      }
    }
    return { width: a, height: i, data: g };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = a / Math.max(1, i), p = Math.hypot(0.5 * l, 0.5), f = e.width === a && e.height === i;
  for (let g = 0; g < i; g++) {
    const h = i > 1 ? g / (i - 1) : 0;
    for (let T = 0; T < a; T++) {
      const k = a > 1 ? T / (a - 1) : 0, b = (g * a + T) * 4, M = t.data[b] ?? 0, w = t.data[b + 1] ?? 0, R = t.data[b + 2] ?? 0, S = t.data[b + 3] ?? 255;
      let C, _, O, P;
      f ? (C = e.data[b] ?? 0, _ = e.data[b + 1] ?? 0, O = e.data[b + 2] ?? 0, P = e.data[b + 3] ?? 255) : [C, _, O, P] = Xe(e, k, h);
      let y = M, v = w, L = R, N = S;
      switch (n.presetId) {
        case "fade": {
          y = M + (C - M) * r, v = w + (_ - w) * r, L = R + (O - R) * r, N = S + (P - S) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const x = r * 2;
            y = M * (1 - x), v = w * (1 - x), L = R * (1 - x), N = S + (255 - S) * x;
          } else {
            const x = (r - 0.5) * 2;
            y = C * x, v = _ * x, L = O * x, N = 255 + (P - 255) * x;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const x = r * 2;
            y = M + (255 - M) * x, v = w + (255 - w) * x, L = R + (255 - R) * x, N = S + (255 - S) * x;
          } else {
            const x = (r - 0.5) * 2;
            y = 255 + (C - 255) * x, v = 255 + (_ - 255) * x, L = 255 + (O - 255) * x, N = 255 + (P - 255) * x;
          }
          break;
        }
        case "wipeleft": {
          const x = 1 - r, A = ct(x - c * 0.15, x + c * 0.15, k);
          y = M + (C - M) * A, v = w + (_ - w) * A, L = R + (O - R) * A, N = S + (P - S) * A;
          break;
        }
        case "wiperight": {
          const x = 1 - ct(r - c * 0.15, r + c * 0.15, k);
          y = M + (C - M) * x, v = w + (_ - w) * x, L = R + (O - R) * x, N = S + (P - S) * x;
          break;
        }
        case "wipeup": {
          const x = 1 - r, A = ct(x - c * 0.15, x + c * 0.15, h);
          y = M + (C - M) * A, v = w + (_ - w) * A, L = R + (O - R) * A, N = S + (P - S) * A;
          break;
        }
        case "wipedown": {
          const x = 1 - ct(r - c * 0.15, r + c * 0.15, h);
          y = M + (C - M) * x, v = w + (_ - w) * x, L = R + (O - R) * x, N = S + (P - S) * x;
          break;
        }
        case "slideleft": {
          const x = k + r;
          [y, v, L, N] = x <= 1 ? Xe(t, x, h) : Xe(e, x - 1, h);
          break;
        }
        case "slideright": {
          const x = k - r;
          [y, v, L, N] = x >= 0 ? Xe(t, x, h) : Xe(e, x + 1, h);
          break;
        }
        case "circleopen": {
          const x = Math.hypot((k - 0.5) * l, h - 0.5), A = r * (p + c), I = 1 - ct(A - c, A, x);
          y = M + (C - M) * I, v = w + (_ - w) * I, L = R + (O - R) * I, N = S + (P - S) * I;
          break;
        }
        case "circleclose": {
          const x = Math.hypot((k - 0.5) * l, h - 0.5), A = (1 - r) * (p + c), I = ct(A - c, A, x);
          y = M + (C - M) * I, v = w + (_ - w) * I, L = R + (O - R) * I, N = S + (P - S) * I;
          break;
        }
        case "pixelize": {
          const x = Math.min(r, 1 - r), A = Math.ceil(x * 20) / 20, I = Math.max(1, Math.floor(u * (1 - A * 0.85))), E = Math.max(1, Math.floor(m * (1 - A * 0.85))), $ = (Math.floor(k * I) + 0.5) / I, D = (Math.floor(h * E) + 0.5) / E, U = Xe(t, $, D), z = Xe(e, $, D);
          y = U[0] + (z[0] - U[0]) * r, v = U[1] + (z[1] - U[1]) * r, L = U[2] + (z[2] - U[2]) * r, N = U[3] + (z[3] - U[3]) * r;
          break;
        }
        case "radial": {
          const A = (Math.atan2(h - 0.5, k - 0.5) + Math.PI) / (2 * Math.PI), I = 1 - ct(r - c * 0.2, r + c * 0.2, A);
          y = M + (C - M) * I, v = w + (_ - w) * I, L = R + (O - R) * I, N = S + (P - S) * I;
          break;
        }
        case "crosszoom": {
          const x = ct(0.15, 0.85, r), A = Math.sin(r * Math.PI) * d, I = 0.5 + (k - 0.5) / (1 + A * 1.4), E = 0.5 + (h - 0.5) / (1 + A * 1.4), $ = 0.5 + (k - 0.5) * (1 + (1 - r) * d * 0.6), D = 0.5 + (h - 0.5) * (1 + (1 - r) * d * 0.6), U = Xe(t, I, E), z = Xe(e, $, D);
          y = U[0] + (z[0] - U[0]) * x, v = U[1] + (z[1] - U[1]) * x, L = U[2] + (z[2] - U[2]) * x, N = U[3] + (z[3] - U[3]) * x;
          break;
        }
      }
      s[b] = st(y), s[b + 1] = st(v), s[b + 2] = st(L), s[b + 3] = st(N);
    }
  }
  return { width: a, height: i, data: s };
}
class je extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function Ha(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function Lc(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !Ha(i))
        throw new je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!Ha(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!lo.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function Fc(t) {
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
function Uc(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function Hi(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new je(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && Lc(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new je(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    i.set(f.id, []);
  for (const f of t.edges) {
    if (a.has(f.id))
      throw new je(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (a.add(f.id), !e.has(f.fromNodeId))
      throw new je(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new je(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new je(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const g = i.get(f.toNodeId);
    g && g.push(f);
  }
  const o = co(Fc(t));
  if (o.hasCycle)
    throw new je(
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
    let k = null, b = null;
    const M = [];
    for (const R of T)
      M.push(R.fromNodeId), Uc(R.toPort) ? b === null && (b = R.fromNodeId) : k === null ? k = R.fromNodeId : b === null && (b = R.fromNodeId);
    const w = d.has(f);
    w ? p.push(f) : r.push(
      `Node "${h.id}" (${h.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: g,
      node: h,
      shaderKey: h.kind,
      primaryInputNodeId: k,
      secondaryInputNodeId: b,
      inputNodeIds: M,
      reachable: w,
      willExecute: w && h.enabled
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
const ya = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function Ke(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function be(t) {
  const e = Math.round(Ke(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function Bc(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Ga(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function ut(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function Kl(t, e, n = {}) {
  const a = n.frameIndex ?? 0, o = Bc(n.clipSeed ?? "default_clip") % 60 / 360, r = n.includeChromaPatch ?? !1, s = new Uint8ClampedArray(t * e * 4), c = [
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
        const b = Math.min(d - 1, Math.floor(f * d)), M = c[b] ?? [0.5, 0.5, 0.5];
        g = M[0], h = M[1], T = M[2];
      } else if (l < 0.78) {
        const b = 0.5 + Math.sin(a * 0.08 + o * Math.PI * 2) * 0.08, M = 0.52, w = (f - b) * (t / Math.max(1, e)), R = l - M, S = Math.sqrt(w * w + R * R), C = Ke(1 - S * 0.95);
        if (g = 0.09 + 0.16 * C + 0.05 * f, h = 0.12 + 0.18 * C + 0.04 * (1 - l), T = 0.2 + 0.25 * C + 0.08 * (1 - f), S < 0.2) {
          const _ = w / 0.2, O = R / 0.2, P = Math.sqrt(Math.max(0, 1 - _ * _ - O * O)), y = Math.max(0, _ * -0.5 + O * -0.55 + P * 0.67), v = Math.pow(1 - P, 2.2), L = Math.pow(Math.max(0, _ * -0.35 + O * -0.45 + P * 0.82), 18);
          g = 0.14 + 0.55 * y + 0.22 * v + 0.7 * L, h = 0.16 + 0.46 * y + 0.36 * v + 0.72 * L, T = 0.22 + 0.42 * y + 0.52 * v + 0.78 * L;
        }
        if (f > 0.05 && f < 0.18 && l > 0.36 && l < 0.68) {
          const _ = (l - 0.36) / 0.32;
          g = 0.76 - _ * 0.24, h = 0.56 - _ * 0.21, T = 0.44 - _ * 0.18;
        }
        if (f > 0.82 && f < 0.95 && l > 0.36 && l < 0.68)
          if (r)
            g = 0.05, h = 0.78, T = 0.15;
          else {
            const _ = (l - 0.36) / 0.32;
            g = 0.12 + _ * 0.12, h = 0.62 - _ * 0.18, T = 0.78 - _ * 0.12;
          }
      } else
        g = f, h = f, T = f, Math.abs(f - u) < 0.015 && (g = 0.22, h = 0.74, T = 0.97);
      const k = (m * t + p) * 4;
      s[k] = be(g), s[k + 1] = be(h), s[k + 2] = be(T), s[k + 3] = 255;
    }
  }
  return { width: t, height: e, data: s };
}
function zc(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, d = a.tint / 100;
  o *= 1 + c * 0.25 + d * 0.08, r *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), l = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, l), a.shadows !== 0 || a.highlights !== 0) {
    const f = Ke(0.2126 * o + 0.7152 * r + 0.0722 * s), g = (1 - f) * (1 - f), h = f * f, T = a.shadows * 0.35 * g + a.highlights * 0.35 * h;
    o += T, r += T, s += T;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const p = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = p + (o - p) * a.saturation, r = p + (r - p) * a.saturation, s = p + (s - p) * a.saturation, [Ke(o), Ke(r), Ke(s)];
}
function Vc(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, d] = zc(i, o, r, e);
    n[a] = be(s), n[a + 1] = be(c), n[a + 2] = be(d), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function jc(t, e, n) {
  const a = Ke(n);
  if (a <= 0)
    return ut(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [d, u, m] = Nc(e, r, s, c);
    i[o] = be(r + (d - r) * a), i[o + 1] = be(s + (u - s) * a), i[o + 2] = be(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function Hc(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = Ke(e.opacity);
  for (let p = 0; p < a; p++)
    for (let f = 0; f < n; f++) {
      const g = f - o - e.translateX, h = p - r - e.translateY, T = g * c - h * d, k = g * d + h * c, b = T * u + o, M = k * m + r, w = (p * n + f) * 4;
      if (b < 0 || M < 0 || b >= n || M >= a || u === 0 || m === 0) {
        i[w] = 0, i[w + 1] = 0, i[w + 2] = 0, i[w + 3] = 0;
        continue;
      }
      const R = Math.floor(b), S = Math.floor(M), C = Math.min(n - 1, R + 1), _ = Math.min(a - 1, S + 1), O = b - R, P = M - S, y = (S * n + R) * 4, v = (S * n + C) * 4, L = (_ * n + R) * 4, N = (_ * n + C) * 4;
      for (let x = 0; x < 4; x++) {
        const A = t.data[y + x] ?? 0, I = t.data[v + x] ?? 0, E = t.data[L + x] ?? 0, $ = t.data[N + x] ?? 0, D = A + (I - A) * O, U = E + ($ - E) * O, z = D + (U - D) * P;
        i[w + x] = Math.round(x === 3 ? z * l : z);
      }
    }
  return { width: n, height: a, data: i };
}
function Ln(t, e, n) {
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
function Gc(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = Ke(a);
  for (let c = 0; c < o; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), l = (c * i + u) * 4, p = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, g = (t.data[l + 1] ?? 0) / 255, h = (t.data[l + 2] ?? 0) / 255, T = (t.data[l + 3] ?? 255) / 255, k = (e.data[p] ?? 0) / 255, b = (e.data[p + 1] ?? 0) / 255, M = (e.data[p + 2] ?? 0) / 255, w = (e.data[p + 3] ?? 255) / 255 * s, R = Ln(f, k, n), S = Ln(g, b, n), C = Ln(h, M, n);
      r[l] = be(f + (R - f) * w), r[l + 1] = be(g + (S - g) * w), r[l + 2] = be(h + (C - h) * w), r[l + 3] = be(Math.min(1, T + w * (1 - T)));
    }
  }
  return { width: i, height: o, data: r };
}
function Wc(t, e) {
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
function an(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -r; f <= r; f++) {
        const g = e[f + r] ?? 0, h = n ? Math.min(a - 1, Math.max(0, c + f)) : c, k = ((n ? s : Math.min(i - 1, Math.max(0, s + f))) * a + h) * 4;
        d += (t.data[k] ?? 0) * g, u += (t.data[k + 1] ?? 0) * g, m += (t.data[k + 2] ?? 0) * g, l += (t.data[k + 3] ?? 0) * g;
      }
      const p = (s * a + c) * 4;
      o[p] = Math.round(d), o[p + 1] = Math.round(u), o[p + 2] = Math.round(m), o[p + 3] = Math.round(l);
    }
  return { width: a, height: i, data: o };
}
function Qn(t, e) {
  if (e.radius <= 0)
    return ut(t);
  const n = Wc(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return an(t, n, !0);
  if (e.direction === "vertical")
    return an(t, n, !1);
  const a = an(t, n, !0);
  return an(a, n, !1);
}
function Xc(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return ut(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, d = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = be(r * u * e.tint[0]), n[o + 1] = be(s * u * e.tint[1]), n[o + 2] = be(c * u * e.tint[2]), n[o + 3] = 255;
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
function Wa(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function qc(t, e, n) {
  const a = Math.max(1e-5, e - t), i = Ke((n - t) / a);
  return i * i * (3 - 2 * i);
}
function Yc(t, e) {
  const [n, a] = Wa(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const d = (t.data[o + 3] ?? 255) / 255, [u, m] = Wa(r, s, c), l = Math.hypot(u - n, m - a), p = qc(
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
    i[o] = be(r), i[o + 1] = be(s), i[o + 2] = be(c), i[o + 3] = be(d * p);
  }
  return { width: t.width, height: t.height, data: i };
}
function ea(t, e = ya) {
  const n = Date.now(), a = Hi(t.graph), i = /* @__PURE__ */ new Map();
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
      o.set(d.node.id, ut(u)), s.push(d.node.id);
      continue;
    }
    r.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(d.node.id, ut(l));
        break;
      }
      case "color_grade": {
        o.set(d.node.id, Vc(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        l ? o.set(
          d.node.id,
          jc(u, l, m.params.intensity)
        ) : o.set(d.node.id, ut(u));
        break;
      }
      case "transform": {
        o.set(d.node.id, Hc(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? u : u;
        o.set(
          d.node.id,
          Gc(u, l, m.params.mode, m.params.opacity)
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
        o.set(d.node.id, Xc(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(d.node.id, Yc(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? Ga(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? Ga(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          d.node.id,
          Dc(u, l, m.params)
        );
        break;
      }
      case "output": {
        o.set(d.node.id, ut(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? ut(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Kc {
  canvas = null;
  capability;
  constructor(e = ya) {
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
const Rt = (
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
), Zc = (
  /* wgsl */
  `
${Rt}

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
), Jc = (
  /* wgsl */
  `
${Rt}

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
), Qc = (
  /* wgsl */
  `
${Rt}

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
), el = (
  /* wgsl */
  `
${Rt}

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
), tl = (
  /* wgsl */
  `
${Rt}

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
), nl = (
  /* wgsl */
  `
${Rt}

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
function al(t) {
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
function il(t, e) {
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
function Gi() {
  return globalThis.navigator ?? null;
}
function ol(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function rl(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : Gi();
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
    const i = ol(a, n.isFallbackAdapter);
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
function vt(t, e, n, a) {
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
function sl(t) {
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
class Zl {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Kc(ya);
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
    }, r = await rl(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : Gi();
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
      const p = vt(
        u,
        "ovs-color-grade",
        Zc,
        l
      ), f = vt(u, "ovs-lut-3d", Jc, l), g = vt(
        u,
        "ovs-transform-blend",
        Qc,
        l
      ), h = vt(u, "ovs-blur", el, l), T = vt(u, "ovs-vfx-glow", tl, l), k = vt(
        u,
        "ovs-vfx-chroma-key",
        nl,
        l
      ), b = vt(
        u,
        "ovs-vfx-transition",
        Vi,
        l
      ), M = u.createSampler({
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
        linearSampler: M,
        colorGradePipeline: p,
        lut3dPipeline: f,
        transformBlendPipeline: g,
        blurPipeline: h,
        vfxGlowPipeline: T,
        vfxChromaKeyPipeline: k,
        vfxTransitionPipeline: b,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = r, this.initializing = !1;
      const w = this.pendingFrame;
      return this.pendingFrame = null, w && this.renderFrame(w), this.capability;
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
      usage: _t.TEXTURE_BINDING | _t.COPY_DST
    }), r = $c(n);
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
      usage: ja.UNIFORM | ja.COPY_DST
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
    const n = Date.now(), a = this.gpuResources, i = Hi(e.graph), o = ea(e, this.capability), r = [], s = [], c = (d, u) => {
      const m = a.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: _t.TEXTURE_BINDING | _t.COPY_DST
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
        for (const [_, O] of Object.entries(e.secondarySources))
          l.set(_, c(`ovs-source-${_}`, O));
      let p = null;
      const f = () => (p || (p = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), p), g = /* @__PURE__ */ new Map();
      for (const _ of e.luts ?? [])
        g.set(_.id, _);
      const h = (_) => {
        const O = a.device.createTexture({
          label: _,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: _t.RENDER_ATTACHMENT | _t.TEXTURE_BINDING
        });
        return r.push(O), O;
      }, T = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), k = a.context.getCurrentTexture().createView(), b = /* @__PURE__ */ new Map(), M = i.steps.filter(
        (_) => _.willExecute && _.node.kind !== "input" && _.node.kind !== "output"
      ), w = M.length > 0 ? M[M.length - 1].node.id : null, R = (_, O) => {
        for (let P = O + 1; P < i.steps.length; P++) {
          const y = i.steps[P];
          if (!(!y || !y.reachable || y.node.kind === "output") && (y.primaryInputNodeId === _ || y.secondaryInputNodeId === _))
            return !0;
        }
        return !1;
      }, S = (_, O, P) => {
        const y = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${_}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(y);
        const v = a.device.createBindGroup({
          label: `ovs-bg-identity-${_}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: O.createView() },
            { binding: 2, resource: { buffer: y } }
          ]
        }), L = T.beginRenderPass({
          label: `ovs-pass-identity-${_}`,
          colorAttachments: [
            {
              view: P,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        L.setPipeline(a.colorGradePipeline), L.setBindGroup(0, v), L.draw(3, 1, 0, 0), L.end();
      };
      let C = !1;
      for (let _ = 0; _ < i.steps.length; _++) {
        const O = i.steps[_];
        if (!O.reachable) continue;
        const P = O.primaryInputNodeId !== null ? b.get(O.primaryInputNodeId) ?? m : m, y = O.secondaryInputNodeId !== null ? b.get(O.secondaryInputNodeId) ?? P : P;
        if (!O.willExecute) {
          b.set(O.node.id, P);
          continue;
        }
        const { node: v } = O;
        if (v.kind === "input") {
          const I = l.get(v.params.sourceSlot) ?? m;
          b.set(v.id, I);
          continue;
        }
        if (v.kind === "output") {
          b.set(v.id, P);
          continue;
        }
        const L = v.id === w && !R(v.id, _), N = L ? null : h(`ovs-node-${v.id}`), x = N ? N.createView() : k;
        if (L && (C = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const I = v.params.radius, E = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), $ = (D, U, z, q, F) => {
            const X = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${D}`,
              new Float32Array([q, F, I, E])
            );
            s.push(X);
            const Y = a.device.createBindGroup({
              label: `ovs-bg-blur-${D}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: U.createView() },
                { binding: 2, resource: { buffer: X } }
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
          if (v.params.direction === "both" && I > 0) {
            const D = h(`ovs-blur-h-${v.id}`);
            $(`${v.id}-h`, P, D.createView(), 1 / Math.max(1, d), 0), $(`${v.id}-v`, D, x, 0, 1 / Math.max(1, u));
          } else {
            const D = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), U = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            $(v.id, P, x, D, U);
          }
          N && b.set(v.id, N);
          continue;
        }
        const A = T.beginRenderPass({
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
          const I = this.createUniformBuffer(
            a.device,
            `ovs-u-grade-${v.id}`,
            al(v.params)
          );
          s.push(I);
          const E = a.device.createBindGroup({
            label: `ovs-bg-grade-${v.id}`,
            layout: a.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: I } }
            ]
          });
          A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, E), A.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const I = v.params.lutId ? g.get(v.params.lutId) : void 0;
          if (I) {
            const E = this.getOrUploadLutTexture(a, I), $ = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${v.id}`,
              il(I, v.params.intensity)
            );
            s.push($);
            const D = a.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: P.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: E.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: $ } }
              ]
            });
            A.setPipeline(a.lut3dPipeline), A.setBindGroup(0, D), A.draw(3, 1, 0, 0);
          } else {
            const E = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(E);
            const $ = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: P.createView() },
                { binding: 2, resource: { buffer: E } }
              ]
            });
            A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
          }
        } else if (v.kind === "transform") {
          const I = new Float32Array([
            v.params.translateX / Math.max(1, d),
            v.params.translateY / Math.max(1, u),
            v.params.scaleX,
            v.params.scaleY,
            v.params.rotationDeg * Math.PI / 180,
            v.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            d / Math.max(1, u)
          ]), E = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${v.id}`,
            I
          );
          s.push(E);
          const $ = a.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: P.createView() },
              { binding: 3, resource: { buffer: E } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const I = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            sl(v.params.mode),
            d / Math.max(1, u)
          ]), E = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${v.id}`,
            I
          );
          s.push(E);
          const $ = a.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: y.createView() },
              { binding: 3, resource: { buffer: E } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, $), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_glow") {
          const I = this.createUniformBuffer(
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
          s.push(I);
          const E = a.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: I } }
            ]
          });
          A.setPipeline(a.vfxGlowPipeline), A.setBindGroup(0, E), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_chroma_key") {
          const I = this.createUniformBuffer(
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
          s.push(I);
          const E = a.device.createBindGroup({
            label: `ovs-bg-chroma-${v.id}`,
            layout: a.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: I } }
            ]
          });
          A.setPipeline(a.vfxChromaKeyPipeline), A.setBindGroup(0, E), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const I = ti(v.params.presetId), E = ji(
            v.params.progress,
            v.params.easing ?? "linear"
          ), $ = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${v.id}`,
            new Float32Array([
              E,
              I.wgslIndex,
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
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: y.createView() },
              { binding: 3, resource: { buffer: $ } }
            ]
          });
          A.setPipeline(a.vfxTransitionPipeline), A.setBindGroup(0, D), A.draw(3, 1, 0, 0);
        }
        A.end(), N && b.set(v.id, N);
      }
      if (!C) {
        const _ = b.get(i.outputNodeId) ?? m;
        S(i.outputNodeId, _, k);
      }
      a.device.queue.submit([T.finish()]);
      for (const _ of r)
        _.destroy();
      for (const _ of s)
        _.destroy();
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
  Gl as $,
  Ml as A,
  Os as B,
  Sr as C,
  Ra as D,
  G as E,
  Al as F,
  pa as G,
  Ri as H,
  wl as I,
  Tl as J,
  _l as K,
  xc as L,
  ca as M,
  je as N,
  _c as O,
  la as P,
  Dl as Q,
  Ec as R,
  Ll as S,
  kl as T,
  xl as U,
  Sl as V,
  Zl as W,
  gr as X,
  yl as Y,
  H as Z,
  ql as _,
  Ga as a,
  Vl as a0,
  Ul as a1,
  Bl as a2,
  zl as a3,
  jl as a4,
  Hl as a5,
  Wl as a6,
  Xl as a7,
  xr as a8,
  ml as a9,
  pl as aa,
  bl as ab,
  wr as b,
  Yl as c,
  Ii as d,
  Hi as e,
  gl as f,
  Kl as g,
  ul as h,
  vl as i,
  fl as j,
  hl as k,
  Or as l,
  sa as m,
  Pl as n,
  $l as o,
  rl as p,
  Ol as q,
  ea as r,
  Rl as s,
  Cl as t,
  Jo as u,
  Nl as v,
  Il as w,
  El as x,
  Fl as y,
  Ut as z
};
