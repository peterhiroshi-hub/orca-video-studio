/* Bundled offline from IcestoneTech/video-studio-core@6ab745725c22bd2b112c0a763a18570152c29560 (@ovs/workbench-ui) */
import { C as bi, P as An, O as vi, a as yi, b as ga, d as Z, v as En, G as Bt, c as ba, e as ie, s as gt, f as W, T as va, V as Cn, A as ki, g as Ii, h as ya, i as ka, j as Ia, r as Ma, k as bt, F as Mi, l as Vt, m as xa, n as K, o as fe, t as he, p as _a, q as Re, u as Pe, M as xi, L as _i, w as Je, x as Si, R as jt, y as be, z as Sa, B as Lt, W as Gt, S as un, D as wa, E as Ta, H as Aa, I as Ea, J as Ca, K as Ra } from "./core-schema.js";
import { e as pe, c as _t, s as P, n as G, b as le, f as wi, r as Ht, o as te, a as ee, l as we, d as Oa, Z as ft } from "./zod-vendor.js";
import { c as Na } from "./anime-vendor.js";
pe([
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
const $a = _t([
  P(),
  G().finite(),
  le(),
  wi()
]), La = Ht(P(), $a), Da = /* @__PURE__ */ new Set([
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
]), Pa = [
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
], Fa = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, Ua = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], Ne = "[REDACTED]";
function Ti(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function qt(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function za(t) {
  return Ti(t).join("_");
}
function Nt(t, e) {
  const n = Ti(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const i = n.join("_");
    for (const a of e.secretEnvVars)
      if (t.toLowerCase() === a.toLowerCase() || i === za(a))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const i of n)
    if (Da.has(i))
      return !0;
  for (let i = 0; i < n.length - 1; i += 1) {
    const a = n[i], r = n[i + 1];
    for (const [o, s] of Pa)
      if (a === o && r === s)
        return !0;
  }
  return Fa.test(t);
}
function ue(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const i = [...new Set(e.secretValues)].filter((a) => a.length > 0).sort((a, r) => r.length - a.length);
    for (const a of i) {
      if (n === a)
        return Ne;
      if (a.length >= 3)
        n.includes(a) && (n = n.split(a).join(Ne));
      else if (a.length === 2) {
        const r = new RegExp(
          `(?<![A-Za-z0-9])${qt(a)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(r, Ne);
      } else {
        const r = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${qt(a)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(r, Ne);
      }
    }
  }
  for (const i of Ua)
    n = n.replace(i, Ne);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const i of e.secretEnvVars) {
      if (!i)
        continue;
      const a = new RegExp(
        `(["']?${qt(i)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(a, Ne);
    }
  return n;
}
const Ba = 8;
function Ke(t, e, n = 0, i = /* @__PURE__ */ new WeakSet()) {
  if (n > Ba)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return ue(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return ue(String(t), e);
  if (i.has(t))
    return "[CIRCULAR]";
  if (i.add(t), t instanceof Error) {
    const r = {
      name: ue(t.name || "Error", e),
      message: ue(t.message || "", e)
    }, o = t.code;
    o !== void 0 && (r.code = Ke(
      o,
      e,
      n + 1,
      i
    ));
    const s = t.cause;
    s !== void 0 && (r.cause = Ke(
      s,
      e,
      n + 1,
      i
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (Nt(c, e) ? r[c] = Ne : r[c] = Ke(d, e, n + 1, i));
    return Object.freeze(r);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (r) => Ke(r, e, n + 1, i)
      )
    );
  if (t instanceof Map) {
    const r = {};
    for (const [o, s] of t.entries()) {
      const c = String(o);
      Nt(c, e) ? r[c] = Ne : r[c] = Ke(s, e, n + 1, i);
    }
    return Object.freeze(r);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (r) => Ke(r, e, n + 1, i)
      )
    );
  const a = {};
  for (const [r, o] of Object.entries(t))
    Nt(r, e) ? a[r] = Ne : a[r] = Ke(o, e, n + 1, i);
  return Object.freeze(a);
}
function Rn(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [i, a] of Object.entries(t))
    Nt(i, e) ? n[i] = Ne : typeof a == "string" ? n[i] = ue(a, e) : typeof a == "number" ? n[i] = Number.isFinite(a) ? a : null : n[i] = a;
  return Object.freeze(n);
}
class j extends Error {
  code;
  connectorId;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, i = {}) {
    super(ue(n, i.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = i.connectorId, this.retryable = i.retryable ?? Va(e), this.details = Rn(
      i.details,
      i.redactionContext
    ), this.remediationHints = Object.freeze(
      (i.remediationHints ?? []).map(
        (a) => ue(a, i.redactionContext)
      )
    ), i.cause !== void 0 && (this.cause = Ke(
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
function Va(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function Ie(t) {
  return t instanceof j;
}
function ja(t, e) {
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
const Ai = "1.0.0", Ei = pe([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), Ha = pe([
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
]), Ga = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, qa = P().regex(
  Ga,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), Ci = _t([
  Ha,
  qa
]), Ri = pe([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), Hn = /^[a-z0-9][a-z0-9._-]{1,63}$/, Xa = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, Wa = /^[A-Z][A-Z0-9_]{1,127}$/, Ka = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function Ya(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function On(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), i = e.lastIndexOf(":");
  if (n !== i)
    return null;
  if (n !== -1) {
    const a = e.slice(0, n).toLowerCase(), r = e.slice(n + 1);
    return !a || !Ya(r) ? null : { host: a, port: r };
  }
  return { host: e.toLowerCase() };
}
function Nn(t, e) {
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
  return e && t.startsWith("*.") && i.length < 2 ? !1 : i.every((a) => Ka.test(a));
}
function Za(t) {
  const e = On(t);
  return e ? Nn(e.host, !0) : !1;
}
function Oi(t) {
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
  const a = On(n);
  return !a || !Nn(a.host, !1) ? null : a;
}
function mn(t, e) {
  const n = Oi(t);
  if (!n)
    return !1;
  for (const i of e) {
    const a = On(i);
    if (!(!a || !Nn(a.host, !0)) && (a.port ?? void 0) === (n.port ?? void 0)) {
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
function fn(t) {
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
function Gn(t, e) {
  const n = fn(t);
  if (!n)
    return !1;
  for (const i of e) {
    const a = fn(i);
    if (a && (a === "/" || n === a || n.startsWith(`${a}/`)))
      return !0;
  }
  return !1;
}
const Ja = P().min(1).refine(Za, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), Qa = P().min(1).refine((t) => fn(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), er = P().regex(
  Wa,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), tr = te({
  networkHosts: ee(Ja).default([]),
  filesystemRoots: ee(Qa).default([]),
  requiresHostBinary: le().default(!1),
  secretEnvVars: ee(er).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), Ni = te({
  id: P().regex(
    Hn,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: P().regex(Xa, "Connector version must be valid SemVer"),
  displayName: P().min(1).max(120),
  description: P().max(500).optional(),
  kind: Ei,
  capabilities: ee(Ci).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: tr,
  fallbackStrategy: Ri,
  fallbackConnectorId: P().regex(
    Hn,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: le().default(!1),
  providerId: An.optional(),
  tier: bi.optional(),
  headlessOnly: le().optional()
});
function $i(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: ft.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: ft.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: ft.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: ft.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: ft.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const nr = Ni.superRefine($i), ir = te({
  kind: we("stdio"),
  command: P().min(1),
  args: ee(P()),
  cwd: P().min(1).optional()
}), ar = te({
  kind: we("streamable-http"),
  endpointUrl: P().url(),
  authHeaderName: P().min(1).optional(),
  authSecretEnvVar: P().min(1).optional()
}), rr = Oa("kind", [
  ir,
  ar
]), or = pe([
  "passthrough",
  "ovs_standard_adapter"
]), sr = te({
  capability: P().min(1),
  mcpToolName: P().min(1),
  inputMappingMode: or,
  timeoutMs: G().int().positive().optional()
}), cr = Ni.extend({
  kind: we("mcp-external"),
  headlessOnly: we(!0),
  tier: we("external_enhanced"),
  isMock: we(!1).default(!1),
  transport: rr,
  toolBindings: ee(sr).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine($i);
function Li(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function rt(t) {
  const e = nr.parse(t), n = Object.freeze({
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
const Di = pe([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), Dt = te({
  connectorId: P().min(1).optional(),
  status: Di,
  latencyMs: G().finite().nonnegative(),
  checkedAt: P().min(1),
  diagnostics: La.default({}),
  remediationHints: ee(P().min(1)).default([])
}), lr = te({
  total: G().int().nonnegative(),
  ready: G().int().nonnegative(),
  degraded: G().int().nonnegative(),
  unavailable: G().int().nonnegative(),
  misconfigured: G().int().nonnegative()
});
te({
  overallStatus: Di,
  checkedAt: P().min(1),
  totalDurationMs: G().finite().nonnegative(),
  counts: lr,
  reports: Ht(P(), Dt),
  entries: ee(Dt)
});
function dr(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, i = 0;
  for (const a of t)
    a === "ready" ? e += 1 : a === "degraded" ? n += 1 : a === "misconfigured" && (i += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : i === t.length ? "misconfigured" : "unavailable";
}
function me(t, e, n) {
  const i = Dt.parse(e), a = Rn(
    i.diagnostics,
    n
  ), r = Object.freeze(
    i.remediationHints.map(
      (o) => ue(o, n)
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
const ur = te({
  networkHosts: ee(P()),
  filesystemRoots: ee(P()),
  requiresHostBinary: le(),
  requiredSecretEnvVars: ee(P()),
  missingSecretEnvVars: ee(P())
}), mr = te({
  id: P().min(1),
  version: P().min(1),
  displayName: P().min(1),
  kind: Ei,
  tier: bi.optional(),
  headlessOnly: le().optional(),
  capabilities: ee(Ci),
  fallbackStrategy: Ri,
  fallbackConnectorId: P().nullable(),
  isMock: le(),
  sandboxSummary: ur,
  health: Dt.nullable()
}), fr = te({
  total: G().int().nonnegative(),
  ready: G().int().nonnegative(),
  degraded: G().int().nonnegative(),
  unavailable: G().int().nonnegative(),
  misconfigured: G().int().nonnegative(),
  unchecked: G().int().nonnegative(),
  byKind: te({
    "ai-provider": G().int().nonnegative(),
    "dcc-bridge": G().int().nonnegative(),
    "webgpu-effect": G().int().nonnegative(),
    "lut-pack": G().int().nonnegative(),
    "audio-subtitle": G().int().nonnegative(),
    exporter: G().int().nonnegative(),
    "mcp-external": G().int().nonnegative().default(0)
  })
}), pr = te({
  schemaVersion: we(yi),
  coreSchemaVersion: we(vi),
  connectorSdkVersion: we(Ai),
  generatedAt: P().min(1),
  generatedAtMs: G().int().nonnegative(),
  summary: fr,
  connectors: ee(mr)
});
function qn() {
  return globalThis;
}
class hr {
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
function Xn(t, e, n) {
  const i = new hr();
  let a = !1, r = !1, o;
  const s = /* @__PURE__ */ new Set(), c = (p) => {
    const f = [...s];
    s.clear();
    for (const b of f)
      b(p);
  }, d = () => {
    if (i.signal.aborted)
      return;
    r = !0;
    const p = n("aborted");
    i.abort(p), c(p);
  }, u = () => {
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
    const p = qn();
    typeof p.setTimeout == "function" && Number.isFinite(e) && e > 0 && (o = p.setTimeout(u, e));
  }
  const m = () => {
    o !== void 0 && (qn().clearTimeout?.(o), o = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (p) => i.signal.aborted ? (p.catch(() => {
  }), Promise.reject(
    n(r ? "aborted" : "timeout")
  )) : new Promise((f, b) => {
    let h = !1;
    const E = (_) => {
      h || (h = !0, s.delete(E), b(_));
    };
    s.add(E), p.then(
      (_) => {
        s.delete(E), !h && (h = !0, f(_));
      },
      (_) => {
        s.delete(E), !h && (h = !0, b(_));
      }
    );
  });
  return {
    signal: i.signal,
    isTimedOut: () => a,
    isParentAborted: () => r,
    raceAbort: l,
    dispose: m
  };
}
const gr = 5e3, br = 3e4;
function vr(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Wn(t, e, n) {
  if (t === void 0)
    return e;
  if (!Number.isFinite(t) || t <= 0)
    throw new j(
      "SANDBOX_VIOLATION",
      `timeoutMs must be a positive finite number (received ${String(t)})`,
      {
        connectorId: n,
        retryable: !1
      }
    );
  return t;
}
class yr {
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
      throw new j(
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
    return ja(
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
      n = rt(e.manifest);
    } catch (i) {
      throw new j(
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
      throw new j(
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
      throw new j(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    const a = Wn(
      n.timeoutMs,
      gr,
      e
    ), r = this.now(), o = this.getMissingSecretEnvVars(i.manifest), s = Xn(
      n.signal,
      a,
      (d) => new j(
        d === "aborted" ? "ABORTED" : "TIMEOUT",
        d === "aborted" ? `Health check for '${e}' was aborted by caller` : `Health check for '${e}' timed out after ${a}ms`,
        { connectorId: e }
      )
    ), c = this.buildRedactionContext(i.manifest);
    try {
      const d = {
        signal: s.signal,
        timeoutMs: a,
        hasSecretEnv: (h) => i.manifest.sandbox.secretEnvVars.includes(h) ? this.hasEnvVar(h) : !1,
        isHostBinaryAvailable: () => s.raceAbort(this.checkHostBinaryAvailable(i.manifest))
      }, u = await s.raceAbort(
        i.connector.healthCheck(d)
      ), m = Math.max(0, this.now() - r);
      let l = u.status;
      const p = [...u.remediationHints ?? []], f = {
        ...u.diagnostics ?? {}
      };
      o.length > 0 && l === "ready" && (l = "misconfigured", f.missingSecretCount = o.length, p.push(
        `Configure required environment variable(s): ${o.join(", ")}`
      )), i.manifest.sandbox.requiresHostBinary && l === "ready" && !await s.raceAbort(
        this.checkHostBinaryAvailable(i.manifest)
      ) && (l = "unavailable", f.hostBinaryAvailable = !1, p.push(
        `Install or start the required host application for '${i.manifest.displayName}'.`
      ));
      const b = me(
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
      return this.entries.get(e) === i && (i.lastHealth = b), b;
    } catch (d) {
      const u = Math.max(0, this.now() - r), m = s.isTimedOut() || Ie(d) && d.code === "TIMEOUT", l = s.isParentAborted() || Ie(d) && d.code === "ABORTED", p = Ie(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? ue(d.message, c) : ue(String(d), c), b = me(
        e,
        {
          connectorId: e,
          status: p,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: Ie(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
            errorMessage: f
          },
          remediationHints: m ? [
            `Verify '${i.manifest.displayName}' is responsive or increase health check timeout.`
          ] : l ? ["Health check cancelled before completion."] : [
            `Inspect '${i.manifest.displayName}' host/network connectivity and configuration.`
          ]
        },
        c
      );
      return this.entries.get(e) === i && (i.lastHealth = b), b;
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
    const n = this.now(), i = [...this.entries.keys()].sort((d, u) => d.localeCompare(u)), a = await Promise.all(
      i.map((d) => this.healthCheck(d, e))
    ), r = {}, o = {
      total: a.length,
      ready: 0,
      degraded: 0,
      unavailable: 0,
      misconfigured: 0
    };
    for (const d of a) {
      const u = d.connectorId ?? "unknown";
      r[u] = d, o[d.status] += 1;
    }
    const s = dr(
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
      throw new j(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    if (i.signal?.aborted)
      throw new j(
        "ABORTED",
        `Invocation of '${e}' aborted before start`,
        { connectorId: e, retryable: !1 }
      );
    const r = Wn(
      i.timeoutMs,
      br,
      e
    );
    this.assertCapabilities(a.manifest, i.requiredCapabilities), this.assertSandboxRequestPolicy(a.manifest, i);
    const o = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(a.manifest);
      const k = await this.executeSingle(
        a,
        n,
        i,
        r,
        !1
      ), w = Math.max(0, this.now() - o), R = a.manifest.isMock, T = Object.freeze(R ? [
        `Executed mock connector '${a.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: a.manifest.id,
        requestedConnectorId: a.manifest.id,
        output: k,
        durationMs: w,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: R,
        warnings: T
      });
    } catch (k) {
      if (s = this.normalizeInvocationError(k, a.manifest), !this.isFallbackEligibleError(s, i))
        throw s;
    }
    const c = a.manifest.fallbackStrategy;
    if (!(i.allowFallback ?? !0) || c === "none")
      throw s;
    const u = this.buildRedactionContext(a.manifest), m = i.allowMockFallback ?? this.env.allowMockFallback ?? !0;
    if (c === "mock_sandbox" && !m)
      throw new j(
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
          redactionContext: u,
          cause: s
        }
      );
    const l = this.resolveFallbackEntry(
      a.manifest,
      c,
      i,
      m
    );
    if (!l)
      throw new j(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${a.manifest.id}' failed (${s.code}) and no eligible '${c}' fallback connector is registered`,
        {
          connectorId: a.manifest.id,
          retryable: !1,
          details: {
            primaryErrorCode: s.code,
            fallbackStrategy: c,
            allowMockFallback: m
          },
          remediationHints: [
            ...s.remediationHints,
            `Register an eligible '${c}' fallback connector for '${a.manifest.kind}'.`
          ],
          redactionContext: u,
          cause: s
        }
      );
    if (l.manifest.isMock && (!m || c !== "mock_sandbox"))
      throw new j(
        "FALLBACK_UNAVAILABLE",
        `Fallback connector '${l.manifest.id}' is marked isMock=true and cannot satisfy '${c}' fallback (allowMockFallback=${String(m)})`,
        {
          connectorId: l.manifest.id,
          retryable: !1,
          details: {
            primaryConnectorId: a.manifest.id,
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
    this.assertCapabilities(l.manifest, i.requiredCapabilities), this.assertSandboxRequestPolicy(l.manifest, i);
    try {
      await this.assertRuntimeAvailability(l.manifest);
    } catch (k) {
      const w = this.normalizeInvocationError(
        k,
        l.manifest
      );
      throw new j(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${a.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${w.code})`,
        {
          connectorId: l.manifest.id,
          retryable: w.retryable,
          details: {
            primaryConnectorId: a.manifest.id,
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
    const p = Math.max(0, this.now() - o), f = s.code === "TIMEOUT" ? r : Math.max(1, r - p), b = await this.executeSingle(
      l,
      n,
      i,
      f,
      !0
    ), h = Math.max(0, this.now() - o), E = l.manifest.isMock || c === "mock_sandbox", _ = `${s.code}: ${s.message}`, g = [
      `Routed '${a.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return E && g.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: a.manifest.id,
      output: b,
      durationMs: h,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: _,
      isMock: E,
      warnings: Object.freeze(g)
    });
  }
  /**
   * Exports a read-only, deep-frozen diagnostics snapshot compatible with the
   * `orca-video-studio` bridge (`ovs.bridge.v1`, OVS-8). Contains zero secrets.
   */
  getDiagnosticsSnapshot() {
    const e = this.now(), n = [...this.entries.values()].sort(
      (m, l) => m.manifest.id.localeCompare(l.manifest.id)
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
      (m) => {
        i[m.manifest.kind] += 1;
        const l = m.lastHealth ? me(
          m.manifest.id,
          m.lastHealth,
          this.buildRedactionContext(m.manifest)
        ) : null;
        l ? l.status === "ready" ? a += 1 : l.status === "degraded" ? r += 1 : l.status === "unavailable" ? o += 1 : s += 1 : c += 1;
        const p = this.getMissingSecretEnvVars(
          m.manifest
        );
        return {
          id: m.manifest.id,
          version: m.manifest.version,
          displayName: m.manifest.displayName,
          kind: m.manifest.kind,
          tier: Li(m.manifest),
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
    ), u = pr.parse({
      schemaVersion: yi,
      coreSchemaVersion: vi,
      connectorSdkVersion: Ai,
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
    return vr(u);
  }
  assertCapabilities(e, n) {
    if (!n || n.length === 0)
      return;
    const i = n.filter(
      (a) => !e.capabilities.includes(a)
    );
    if (i.length > 0)
      throw new j(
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
        if (!mn(i, e.sandbox.networkHosts))
          throw new j(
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
        if (this.env.allowedNetworkHosts && !mn(i, this.env.allowedNetworkHosts))
          throw new j(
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
        if (!Gn(i, e.sandbox.filesystemRoots))
          throw new j(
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
        if (this.env.allowedFilesystemRoots && !Gn(i, this.env.allowedFilesystemRoots))
          throw new j(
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
      throw new j(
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
      throw new j(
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
    const o = e.manifest.id, s = `req_${o}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = Xn(
      i.signal,
      a,
      (l) => new j(
        l === "aborted" ? "ABORTED" : "TIMEOUT",
        l === "aborted" ? `Invocation '${s}' on '${o}' was aborted by caller` : `Invocation '${s}' on '${o}' timed out after ${a}ms`,
        {
          connectorId: o,
          retryable: l === "timeout",
          details: { requestId: s, timeoutMs: a }
        }
      )
    ), u = i.onProgress ? (l) => {
      const p = Number.isFinite(l.progress) ? Math.min(1, Math.max(0, l.progress)) : 0;
      i.onProgress?.({
        ...l,
        progress: p,
        isMock: l.isMock ?? e.manifest.isMock
      });
    } : void 0, m = {
      requestId: s,
      signal: d.signal,
      timeoutMs: a,
      isFallbackExecution: r,
      ...u ? { onProgress: u } : {},
      getSecretEnv: (l) => {
        if (!c.has(l))
          throw new j(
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
          throw new j(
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
        () => e.connector.invoke(n, m)
      );
      return await d.raceAbort(l);
    } catch (l) {
      const p = this.buildRedactionContext(e.manifest);
      throw d.isParentAborted() ? new j(
        "ABORTED",
        `Invocation '${s}' on '${o}' was aborted by caller`,
        { connectorId: o, retryable: !1, redactionContext: p, cause: l }
      ) : d.isTimedOut() ? new j(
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
    if (Ie(e))
      return new j(e.code, e.message, {
        connectorId: e.connectorId ?? i,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: a,
        cause: e.cause ?? e
      });
    const r = e instanceof Error ? ue(e.message, a) : ue(String(e), a);
    return new j(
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
const kr = te({
  preferExternalEnhanced: le().default(!0),
  silentBuiltinFallback: le().default(!0),
  forbidMockForProductionOutput: le().default(!0)
}), Ir = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), vt = "Using built-in engine (optional external MCP upgrades available)";
function Mr(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function Xt(t, e, n, i) {
  if (i.checkHealth === !1) {
    const a = t.getLastHealth(e.id), r = Mr(a);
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
async function Wt(t, e, n = {}) {
  const i = kr.parse({
    ...Ir,
    ...n.policy ?? {}
  }), a = t.list().filter(
    (p) => p.capabilities.includes(e)
  ), r = [], o = [], s = [];
  for (const p of a) {
    const f = Li(p);
    f === "external_enhanced" ? r.push(p) : f === "builtin_baseline" ? o.push(p) : s.push(p);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      r.map(
        (p) => Xt(t, p, "external_enhanced", n)
      )
    ),
    Promise.all(
      o.map(
        (p) => Xt(t, p, "builtin_baseline", n)
      )
    )
  ]), u = c.filter((p) => p.healthy), m = c.filter((p) => !p.healthy), l = d.filter((p) => p.healthy);
  if (i.preferExternalEnhanced) {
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
      if (m.length > 0 && !i.silentBuiltinFallback) {
        const h = m.map((E) => `${E.manifest.id} (${E.statusLabel})`).join(", ");
        throw new j(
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
      const b = m.length > 0 ? `External connector(s) unavailable [${m.map(
        (h) => h.failureDetail ? `${h.manifest.id}: ${h.statusLabel} (${h.failureDetail})` : `${h.manifest.id}: ${h.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        ...b !== void 0 ? { fallbackReason: b } : {},
        notice: vt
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
        notice: vt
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
    if (i.forbidMockForProductionOutput)
      throw new j(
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
        (b) => Xt(t, b, "dev_mock_only", n)
      )
    )).find((b) => b.healthy);
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        tier: "dev_mock_only",
        upgradedFromBuiltin: !1,
        notice: "Using dev_mock_only connector (non-production mode)"
      });
  }
  throw new j(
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
const xr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), _r = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), Sr = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ...xr,
  ..._r,
  ...Sr,
  ...ga
});
const wr = "1.0.0", Tr = pe([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), Pi = pe([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), Ar = pe([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
pe([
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
const Er = pe([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), Fi = _t([
  P(),
  G().finite(),
  le()
]), Cr = te({
  id: P().min(1),
  name: P().min(1),
  kind: Er,
  defaultValue: Fi,
  required: le().default(!1),
  min: G().finite().optional(),
  max: G().finite().optional(),
  description: P().optional()
}), Ui = te({
  id: P().min(1),
  name: P().min(1),
  format: Pi,
  requiredPlugins: ee(P().min(1)).default([]),
  params: ee(Cr).default([]),
  sourcePath: P().min(1).optional(),
  compName: P().min(1).optional(),
  width: G().int().positive().default(1920),
  height: G().int().positive().default(1080),
  fps: G().finite().positive().default(24),
  durationSec: G().finite().positive().default(5)
}), Rr = te({
  status: Ar,
  platform: P().min(1),
  aerenderPath: P().min(1).nullable(),
  version: P().min(1).nullable(),
  installedPlugins: ee(P().min(1)).default([]),
  probeDurationMs: G().finite().nonnegative(),
  diagnostics: Ht(
    P(),
    _t([P(), G().finite(), le(), wi()])
  ).default({})
}), Or = /^[A-Z][A-Z0-9_]{1,127}$/;
function Nr(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const i = n[2];
  return !(!i || i.includes("@"));
}
const $r = te({
  endpoint: P().min(1).refine(Nr, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: P().regex(
    Or,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: ee(P().min(1)).default([]),
  enabled: le().default(!0),
  healthy: le().optional(),
  timeoutMs: G().int().positive().max(6e5).default(3e4)
}), Lr = pe([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), lt = te({
  compId: P().min(1),
  templateId: P().min(1),
  templateFormat: Pi,
  executionMode: Tr,
  fidelity: Lr,
  isMock: le(),
  projectPath: P().min(1).optional(),
  compName: P().min(1).optional(),
  outputUri: P().min(1),
  paramValues: Ht(P(), Fi).default({}),
  renderedAt: P().min(1),
  warnings: ee(P()).default([]),
  mappedParams: ee(P()).optional(),
  unmappedParams: ee(P()).optional()
});
class je extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, i = {}) {
    super(ue(n)), this.name = "AeBridgeError", this.code = e, this.retryable = i.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = Rn(i.details), this.remediationHints = Object.freeze(
      (i.remediationHints ?? []).map((a) => ue(a))
    ), i.cause !== void 0 && (this.cause = i.cause);
  }
}
function Kn(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Kt(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(Kn)), i = [], a = /* @__PURE__ */ new Set();
  for (const r of t) {
    const o = Kn(r);
    !o || a.has(o) || (a.add(o), n.has(o) || i.push(r.trim()));
  }
  return i;
}
function Dr(t) {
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
function Yn() {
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
function Pr(t) {
  const e = Ui.parse(t.template), n = Rr.parse(t.hostDiscovery), i = t.remoteNode ? $r.parse(t.remoteNode) : null, a = n.status === "ready" && n.aerenderPath !== null, r = !!(i && i.enabled && i.healthy !== !1), o = e.requiredPlugins, s = a ? Kt(o, n.installedPlugins) : [...o], c = r ? Kt(o, i?.availablePlugins ?? []) : [...o], d = a && s.length === 0, u = r && c.length === 0;
  if (o.length > 0) {
    if (t.preferredMode === "remote_ae_node" && u)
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
    if (u)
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
    const m = a ? s : r ? c : Kt(o, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: Dr(m),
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
    remediationOptions: Yn(),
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
    remediationOptions: Yn(),
    warnings: Object.freeze([])
  });
}
function Q(t) {
  return Object.freeze(t);
}
const Fr = Object.freeze([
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
      Q({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      Q({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      Q({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F8FAFC",
        required: !1
      }),
      Q({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      Q({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      Q({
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
      Q({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      Q({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      Q({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#A78BFA",
        required: !1
      }),
      Q({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#EEF2FF",
        required: !1
      }),
      Q({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      Q({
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
      Q({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      Q({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      Q({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#34D399",
        required: !1
      }),
      Q({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      Q({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      Q({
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
      Q({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      Q({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      Q({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      Q({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#FBBF24",
        required: !1
      }),
      Q({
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
      Q({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !0
      }),
      Q({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#0F172A",
        required: !1
      }),
      Q({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      Q({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      Q({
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
      Q({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      Q({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      Q({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      Q({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#0C0E13",
        required: !1
      }),
      Q({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      Q({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function zi(t) {
  return Fr.find((e) => e.id === t);
}
function ge(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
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
function xe(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Zn(t) {
  return 1 - (1 - xe(t)) ** 3;
}
function Ur(t) {
  const e = xe(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Yt(t, e, n, i) {
  const a = xe(n.a / 255 * i);
  if (a <= 0) return;
  const r = (t[e + 3] ?? 0) / 255, o = a + r * (1 - a);
  if (o <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * a + s * r * (1 - a)) / o), t[e + 1] = Math.round((n.g * a + c * r * (1 - a)) / o), t[e + 2] = Math.round((n.b * a + d * r * (1 - a)) / o), t[e + 3] = Math.round(o * 255);
}
function Bi(t, e, n) {
  const i = new Uint8ClampedArray(t * e * 4);
  for (const a of n) {
    const r = xe(a.opacity);
    if (!(r <= 0)) {
      if (a.kind === "rect") {
        const o = Math.max(0, Math.floor(a.x)), s = Math.max(0, Math.floor(a.y)), c = Math.min(t, Math.ceil(a.x + a.width)), d = Math.min(e, Math.ceil(a.y + a.height));
        for (let u = s; u < d; u++)
          for (let m = o; m < c; m++)
            Yt(i, (u * t + m) * 4, a.color, r);
      } else if (a.kind === "circle") {
        const o = Math.max(0, a.radius), s = o * o, c = Math.max(0, Math.floor(a.cx - o)), d = Math.max(0, Math.floor(a.cy - o)), u = Math.min(t, Math.ceil(a.cx + o)), m = Math.min(e, Math.ceil(a.cy + o));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - a.cx, b = l + 0.5 - a.cy;
            f * f + b * b <= s && Yt(i, (l * t + p) * 4, a.color, r);
          }
      } else if (a.kind === "text") {
        const o = a.text;
        if (o.length === 0) continue;
        const s = Math.max(2, Math.round(a.fontSize * 0.55)), c = Math.max(3, Math.round(a.fontSize * 0.8)), d = o.length * s;
        let u = a.x;
        a.align === "center" ? u = a.x - d / 2 : a.align === "right" && (u = a.x - d);
        for (let m = 0; m < o.length; m++) {
          const l = o.charCodeAt(m);
          if (l === 32) continue;
          const p = Math.max(0, Math.floor(u + m * s)), f = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), b = l % 3, h = Math.max(0, Math.floor(a.y - c + b)), E = Math.min(e, Math.ceil(a.y));
          for (let _ = h; _ < E; _++)
            for (let g = p; g < f; g++)
              (g - p + (_ - h) + l) % 5 !== 0 && Yt(i, (_ * t + g) * 4, a.color, r);
        }
      }
    }
  }
  return i;
}
function zr(t, e) {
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
function Br(t) {
  const e = zi(t.templateId);
  if (!e)
    throw new je(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), i = Math.max(16, Math.round(t.height ?? e.height)), a = t.fps ?? e.fps, r = t.durationSec ?? e.durationSec, o = Math.max(1, Math.round(a * r)), s = Math.max(0, Math.min(o - 1, Math.floor(t.frameIndex))), c = s / a, d = o > 1 ? s / (o - 1) : 1, u = Zn(Math.min(1, d / 0.25)), m = zr(e, t.params), l = n / 1920, p = i / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const h = String(m.headline ?? ""), E = String(m.subheadline ?? ""), _ = ge(String(m.primaryColor ?? "#F8FAFC")), g = ge(String(m.accentColor ?? "#38BDF8")), k = Number(m.fontSize ?? 92) * p;
      !!(m.transparentBg ?? !0) || f.push({
        kind: "rect",
        id: "bg",
        x: 0,
        y: 0,
        width: n,
        height: i,
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: 1
      });
      const R = Math.round(n * 0.42 * u);
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round((n - R) / 2),
        y: Math.round(i * 0.52),
        width: R,
        height: Math.max(2, Math.round(10 * p)),
        color: g,
        opacity: u
      }), f.push({
        kind: "text",
        id: "headline",
        text: h,
        x: n / 2,
        y: Math.round(i * 0.48 + (1 - u) * 40 * p),
        fontSize: k,
        color: _,
        opacity: u,
        align: "center"
      }), E.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: E,
        x: n / 2,
        y: Math.round(i * 0.62),
        fontSize: Math.max(8, k * 0.38),
        color: g,
        opacity: Zn(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const h = String(m.speakerName ?? ""), E = String(m.speakerRole ?? ""), _ = ge(String(m.brandColor ?? "#A78BFA")), g = ge(String(m.textColor ?? "#EEF2FF")), k = Number(m.offsetX ?? 96) * l, w = !!(m.showAccentRail ?? !0), R = Math.round(n * 0.38 * u), T = Math.max(12, Math.round(i * 0.14)), S = Math.round(i * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x: k,
        y: S,
        width: R,
        height: T,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: u
      }), w && f.push({
        kind: "rect",
        id: "rail",
        x: k,
        y: S,
        width: Math.max(2, Math.round(12 * l)),
        height: T,
        color: _,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: h,
        x: k + Math.round(32 * l),
        y: S + Math.round(T * 0.48),
        fontSize: Math.max(8, 42 * p),
        color: g,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: E,
        x: k + Math.round(32 * l),
        y: S + Math.round(T * 0.82),
        fontSize: Math.max(6, 24 * p),
        color: _,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const h = String(m.featureTitle ?? ""), E = String(m.badgeLabel ?? ""), _ = ge(String(m.accentColor ?? "#34D399")), g = Math.round(Number(m.anchorX ?? 0.62) * n), k = Math.round(Number(m.anchorY ?? 0.42) * i);
      if (!!(m.showPulse ?? !0)) {
        const S = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: g,
          cy: k,
          radius: Math.max(3, 24 * p * S),
          color: _,
          opacity: 0.35 * u
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: g,
        cy: k,
        radius: Math.max(2, 10 * p),
        color: _,
        opacity: u
      });
      const R = Math.min(n - Math.round(n * 0.3), g + Math.round(36 * l)), T = Math.max(8, k - Math.round(44 * p));
      f.push({
        kind: "rect",
        id: "callout_box",
        x: R,
        y: T,
        width: Math.max(20, Math.round(n * 0.28 * u)),
        height: Math.max(12, Math.round(88 * p)),
        color: { r: 15, g: 23, b: 42, a: 235 },
        opacity: u
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: E,
        x: R + Math.round(18 * l),
        y: T + Math.round(32 * p),
        fontSize: Math.max(6, 20 * p),
        color: _,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: h,
        x: R + Math.round(18 * l),
        y: T + Math.round(68 * p),
        fontSize: Math.max(7, 26 * p),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const h = Number(m.metricTarget ?? 10), E = String(m.metricSuffix ?? ""), _ = String(m.metricLabel ?? ""), g = ge(String(m.accentColor ?? "#FBBF24")), w = !!(m.animateCountUp ?? !0) ? Math.round(h * u) : h, R = Math.round(n * 0.32), T = Math.round(i * 0.22), S = Math.round(n * 0.08), A = Math.round(i * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: S,
        y: A,
        width: R,
        height: T,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: u
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: S,
        y: A,
        width: Math.round(R * u),
        height: Math.max(2, Math.round(8 * p)),
        color: g,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${w}${E}`,
        x: S + Math.round(28 * l),
        y: A + Math.round(T * 0.56),
        fontSize: Math.max(10, 64 * p),
        color: g,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: _,
        x: S + Math.round(28 * l),
        y: A + Math.round(T * 0.84),
        fontSize: Math.max(6, 24 * p),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const h = ge(String(m.primaryColor ?? "#38BDF8")), E = ge(String(m.secondaryColor ?? "#0F172A")), _ = String(m.brandMarkText ?? "ORCA"), g = Number(m.stripeWidthRatio ?? 0.18), k = !!(m.reverseDirection ?? !1), w = Ur(d), R = n * (1 + g), T = k ? n - w * R : w * R - n * g, S = Math.max(4, Math.round(n * g));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(T - (k ? -S : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: i,
        color: E,
        opacity: 0.95
      }), f.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(T),
        y: 0,
        width: S,
        height: i,
        color: h,
        opacity: 1
      }), _.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: _,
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
      const h = String(m.brandName ?? ""), E = String(m.ctaText ?? ""), _ = ge(String(m.primaryColor ?? "#38BDF8")), g = ge(String(m.backgroundColor ?? "#0C0E13"));
      !!(m.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: i,
        color: g,
        opacity: 1
      }), f.push({
        kind: "circle",
        id: "logo_emblem",
        cx: n / 2,
        cy: i * 0.36,
        radius: Math.max(6, 56 * p * u),
        color: _,
        opacity: u
      }), f.push({
        kind: "text",
        id: "brand_wordmark",
        text: h,
        x: n / 2,
        y: i * 0.56,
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
        y: Math.round(i * 0.66),
        width: w,
        height: R,
        color: _,
        opacity: u
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: E,
        x: n / 2,
        y: Math.round(i * 0.66 + R * 0.7),
        fontSize: Math.max(6, 26 * p),
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: u,
        align: "center"
      });
      break;
    }
  }
  const b = Bi(n, i, f);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: o,
    timeSec: c,
    progress: d,
    width: n,
    height: i,
    alphaMode: "straight",
    rgba: b,
    drawOps: Object.freeze(f),
    resolvedParams: Object.freeze(m)
  });
}
function Sc(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps)
    t.save(), t.globalAlpha = xe(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect" ? t.fillRect(n.x, n.y, n.width, n.height) : n.kind === "circle" ? (t.beginPath(), t.arc(n.cx, n.cy, n.radius, 0, Math.PI * 2), t.fill()) : n.kind === "text" && (t.font = `600 ${Math.round(n.fontSize)}px Inter, sans-serif`, t.textAlign = n.align ?? "left", t.fillText(n.text, n.x, n.y)), t.restore();
}
function de(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function Pt(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((r) => Number(r));
  return e.some((r) => !Number.isFinite(r)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((r) => Math.round(xe(r) * 255)) : e.map((r) => Math.max(0, Math.min(255, Math.round(r))))).map((r) => r.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function Ft(t) {
  const e = de(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), i = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(i)))
    return { x: xe(n), y: i };
}
function Jn(t, e, n) {
  const i = 1 - t;
  return 3 * i * i * t * e + 3 * i * t * t * n + t * t * t;
}
function Vi(t, e, n) {
  const i = xe(t);
  if (!e || !n) return i;
  const a = xe(e.x), r = e.y, o = xe(n.x), s = n.y;
  if (Math.abs(a - r) < 1e-6 && Math.abs(o - s) < 1e-6)
    return i;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    Jn(m, a, o) < i ? c = m : d = m;
  }
  return Jn((c + d) * 0.5, r, s);
}
function pn(t, e) {
  const n = de(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const r = n.k.map((o) => de(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const s = Array.isArray(o.s) ? Number(o.s[0]) : Number(o.s ?? e), c = o.e !== void 0 ? Array.isArray(o.e) ? Number(o.e[0]) : Number(o.e) : void 0, d = Ft(o.o), u = Ft(o.i), m = o.h === 1 || o.h === !0;
      return {
        t: Number(o.t),
        s: Number.isFinite(s) ? s : e,
        ...c !== void 0 && Number.isFinite(c) ? { e: c } : {},
        ...m ? { h: !0 } : {},
        ...d ? { o: d } : {},
        ...u ? { i: u } : {}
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
function $t(t, e) {
  const n = de(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const a = n.k.map((r) => de(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const o = Array.isArray(r.s) ? r.s : e, s = Array.isArray(r.e) ? r.e : void 0, c = Number(o[0] ?? e[0]), d = Number(o[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const b = Number(s[0] ?? u[0]), h = Number(s[1] ?? u[1]);
        m = [Number.isFinite(b) ? b : u[0], Number.isFinite(h) ? h : u[1]];
      }
      const l = Ft(r.o), p = Ft(r.i), f = r.h === 1 || r.h === !0;
      return {
        t: Number(r.t),
        s: u,
        ...m ? { e: m } : {},
        ...f ? { h: !0 } : {},
        ...l ? { o: l } : {},
        ...p ? { i: p } : {}
      };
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
function ot(t, e) {
  return $t(t, e).staticValue;
}
function At(t, e) {
  return pn(t, e).staticValue;
}
function ji(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], i = [];
  let a, r = 1, o, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = de(m);
    if (!l) continue;
    const p = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (p === "gr" && Array.isArray(l.it))
      n.push(...ji(l.it, f));
    else if (p === "rc")
      i.push({
        kind: "rect",
        name: f,
        position: ot(l.p, [0, 0]),
        size: ot(l.s, [120, 80]),
        roundness: At(l.r, 0)
      });
    else if (p === "el")
      i.push({
        kind: "ellipse",
        name: f,
        position: ot(l.p, [0, 0]),
        size: ot(l.s, [100, 100])
      });
    else if (p === "sh") {
      const b = de(l.ks), h = de(b?.k), E = Array.isArray(h?.v) ? h.v : [], _ = [];
      for (const g of E)
        if (Array.isArray(g) && g.length >= 2) {
          const k = Number(g[0]), w = Number(g[1]);
          Number.isFinite(k) && Number.isFinite(w) && _.push([k, w]);
        }
      _.length >= 2 && i.push({
        kind: "path",
        name: f,
        vertices: _,
        closed: !!(h?.c ?? !0)
      });
    } else if (p === "fl") {
      const b = de(l.c);
      if (b && Array.isArray(b.k)) {
        const h = Pt(b.k);
        h && (a = h);
      }
      r = xe(At(l.o, 100) / 100);
    } else if (p === "st") {
      const b = de(l.c);
      if (b && Array.isArray(b.k)) {
        const h = Pt(b.k);
        h && (o = h);
      }
      s = Math.max(1, At(l.w, 2)), c = xe(At(l.o, 100) / 100);
    } else p === "tr" && (d = ot(l.p, [0, 0]), u = ot(l.s, [100, 100]));
  }
  return (i.length > 0 || a || o) && n.push(
    Object.freeze({
      name: e,
      items: Object.freeze(i),
      ...a ? { fillHex: a } : {},
      fillOpacity: r,
      ...o ? { strokeHex: o } : {},
      strokeWidth: s,
      strokeOpacity: c,
      offset: d,
      scale: u
    })
  ), n;
}
function Hi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = de(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const i = de(n.c);
          if (i && Array.isArray(i.k)) {
            const a = Pt(i.k);
            if (a) return a;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const i = Hi(n.it);
          if (i) return i;
        }
      }
    }
}
function Vr(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new je(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = de(e);
  if (!n)
    throw new je(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const i = Number(n.w), a = Number(n.h), r = Number(n.fr), o = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(a) || a <= 0 || !Number.isFinite(r) || r <= 0 || !Number.isFinite(s) || s <= o)
    throw new je(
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
    throw new je(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = de(n.layers[m]);
    if (!l) continue;
    const p = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${p}`, b = l.ty, h = b === 1 ? "solid" : b === 3 ? "null" : b === 4 ? "shape" : b === 5 ? "text" : "other", E = de(l.ks) ?? {}, _ = pn(E.o, 100), g = $t(E.p, [i / 2, a / 2]), k = $t(E.s, [100, 100]), w = pn(E.r, 0), R = $t(E.a, [0, 0]);
    let T, S, A, N, $, I;
    if (h === "solid")
      typeof l.sc == "string" && (A = l.sc, u.push(f)), N = typeof l.sw == "number" ? l.sw : i, $ = typeof l.sh == "number" ? l.sh : a;
    else if (h === "shape")
      I = ji(l.shapes, f), A = Hi(l.shapes), A && u.push(f);
    else if (h === "text") {
      const v = de(l.t), L = de(v?.d), O = Array.isArray(L?.k) ? L.k : [], M = de(O[0]), x = de(M?.s);
      x && (typeof x.t == "string" && (T = x.t, d.push(f)), typeof x.s == "number" && x.s > 0 && (S = x.s), A = Pt(x.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: p,
        name: f,
        kind: h,
        inPoint: typeof l.ip == "number" ? l.ip : o,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: _,
        position: g,
        scale: k,
        rotation: w,
        anchor: R,
        ...I && I.length > 0 ? { shapeGroups: I } : {},
        ...T !== void 0 ? { text: T } : {},
        ...S !== void 0 ? { fontSize: S } : {},
        ...A !== void 0 ? { colorHex: A } : {},
        ...N !== void 0 ? { solidWidth: N } : {},
        ...$ !== void 0 ? { solidHeight: $ } : {}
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
    editableColorLayers: Object.freeze([...new Set(u)])
  });
}
function Qn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let a = 0; a < t.keyframes.length - 1; a++) {
    const r = t.keyframes[a], o = t.keyframes[a + 1];
    if (e >= r.t && e < o.t) {
      if (r.h) return r.s;
      const s = o.t - r.t, c = s > 0 ? (e - r.t) / s : 1, d = Vi(c, r.o, r.i), u = r.e ?? o.s;
      return r.s + (u - r.s) * d;
    }
  }
  const i = t.keyframes[t.keyframes.length - 1];
  return i.e ?? i.s;
}
function Zt(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let a = 0; a < t.keyframes.length - 1; a++) {
    const r = t.keyframes[a], o = t.keyframes[a + 1];
    if (e >= r.t && e < o.t) {
      if (r.h) return r.s;
      const s = o.t - r.t, c = s > 0 ? (e - r.t) / s : 1, d = Vi(c, r.o, r.i), u = r.e ?? o.s;
      return [
        r.s[0] + (u[0] - r.s[0]) * d,
        r.s[1] + (u[1] - r.s[1]) * d
      ];
    }
  }
  const i = t.keyframes[t.keyframes.length - 1];
  return i.e ?? i.s;
}
function st(t, e, n, i, a, r, o, s, c) {
  const d = (t - a) * o, u = (e - r) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, i + d * l + u * m];
}
function jr(t, e, n = {}) {
  const i = Math.max(16, Math.round(n.width ?? t.width)), a = Math.max(16, Math.round(n.height ?? t.height)), r = i / t.width, o = a / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], p = s >= l.inPoint && s < l.outPoint, f = xe(Qn(l.opacity, s) / 100), b = Zt(l.position, s), h = Zt(l.scale, s), E = Qn(l.rotation, s), _ = Zt(l.anchor, s), g = n.textOverrides?.[l.name], k = n.colorOverrides?.[l.name], w = g ?? l.text, R = ge(k ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: p,
        opacity: f,
        position: b,
        scale: h,
        rotationDeg: E,
        anchor: _,
        ...w !== void 0 ? { text: w } : {},
        color: R
      })
    ), !p || f <= 0) continue;
    const T = b[0] * r, S = b[1] * o, A = _[0] * r, N = _[1] * o, $ = Math.max(0.05, h[0] / 100), I = Math.max(0.05, h[1] / 100), v = E * Math.PI / 180;
    if (l.kind === "solid") {
      const L = (l.solidWidth ?? t.width) * r * $, O = (l.solidHeight ?? t.height) * o * I, [M, x] = st(0, 0, T, S, A, N, $, I, v);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: M - L / 2,
        y: x - O / 2,
        width: L,
        height: O,
        color: R,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let L = 0;
        for (const O of l.shapeGroups) {
          const M = O.offset[0] * r, x = O.offset[1] * o, y = $ * Math.max(0.05, O.scale[0] / 100), C = I * Math.max(0.05, O.scale[1] / 100), F = k ? R : ge(O.fillHex ?? O.strokeHex ?? l.colorHex ?? "#FFFFFF"), U = f * (O.fillHex ? O.fillOpacity : O.strokeOpacity);
          for (const D of O.items)
            if (L += 1, D.kind === "rect") {
              const [z, X] = st(
                M + D.position[0] * r,
                x + D.position[1] * o,
                T,
                S,
                A,
                N,
                y,
                C,
                v
              ), H = Math.max(2, D.size[0] * r * y), q = Math.max(2, D.size[1] * o * C);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${L}`,
                x: z - H / 2,
                y: X - q / 2,
                width: H,
                height: q,
                color: F,
                opacity: U,
                cornerRadius: D.roundness * Math.min(r, o)
              });
            } else if (D.kind === "ellipse") {
              const [z, X] = st(
                M + D.position[0] * r,
                x + D.position[1] * o,
                T,
                S,
                A,
                N,
                y,
                C,
                v
              ), H = Math.max(
                2,
                (D.size[0] * r * y + D.size[1] * o * C) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${L}`,
                cx: z,
                cy: X,
                radius: H,
                color: F,
                opacity: U
              });
            } else if (D.kind === "path" && D.vertices.length >= 2) {
              let z = 1 / 0, X = 1 / 0, H = -1 / 0, q = -1 / 0;
              for (const [J, ne] of D.vertices) {
                const [oe, Y] = st(
                  M + J * r,
                  x + ne * o,
                  T,
                  S,
                  A,
                  N,
                  y,
                  C,
                  v
                );
                z = Math.min(z, oe), X = Math.min(X, Y), H = Math.max(H, oe), q = Math.max(q, Y);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${L}`,
                x: z,
                y: X,
                width: Math.max(2, H - z),
                height: Math.max(2, q - X),
                color: F,
                opacity: U
              });
            }
        }
      } else {
        const L = Math.max(8, t.width * 0.25 * r * $), O = Math.max(8, t.height * 0.12 * o * I), [M, x] = st(0, 0, T, S, A, N, $, I, v);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: M - L / 2,
          y: x - O / 2,
          width: L,
          height: O,
          color: R,
          opacity: f
        });
      }
    else if (l.kind === "text" && w !== void 0) {
      const [L, O] = st(0, 0, T, S, A, N, $, I, v);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: w,
        x: L,
        y: O,
        fontSize: Math.max(8, (l.fontSize ?? 48) * o * I),
        color: R,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = Bi(i, a, d);
  return Object.freeze({
    name: t.name,
    frameIndex: s,
    timeSec: (s - t.inPoint) / t.frameRate,
    width: i,
    height: a,
    alphaMode: "straight",
    layers: Object.freeze(c),
    drawOps: Object.freeze(d),
    rgba: u
  });
}
const Hr = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], Gr = pe(
  Hr
), Jt = P().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Gi = te({
  title: P().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: P().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: Jt.default("#38BDF8"),
  textColor: Jt.default("#F8FAFC"),
  backdropColor: Jt.default("#0F172A"),
  kpiValue: G().finite().min(0).max(1e6).default(98),
  kpiSuffix: P().trim().max(24).default("%"),
  progress: G().finite().min(0).max(1).default(0.86),
  badgeLabel: P().trim().max(40).default("NEW"),
  ctaText: P().trim().max(64).default("立即体验"),
  anchorX: G().finite().min(0.08).max(0.92).default(0.58),
  anchorY: G().finite().min(0.12).max(0.88).default(0.42),
  captionWords: ee(P().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: G().finite().min(0.5).max(30).default(3),
  transparentBg: le().default(!0)
}).strict();
function qe(t) {
  return Object.freeze(Gi.parse(t));
}
const $n = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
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
    defaultParams: qe({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), qr = new Map($n.map((t) => [t.id, t]));
function wc() {
  return $n;
}
function Xr(t) {
  return qr.get(t) ?? $n[0];
}
function Ye(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Qt(t, e, n, i) {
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
function Wr(t, e, n) {
  const i = new Uint8ClampedArray(t * e * 4);
  for (const a of n) {
    const r = Ye(a.opacity);
    if (!(r <= 0)) {
      if (a.kind === "rect") {
        const o = Math.max(0, Math.floor(a.x)), s = Math.max(0, Math.floor(a.y)), c = Math.min(t, Math.ceil(a.x + a.width)), d = Math.min(e, Math.ceil(a.y + a.height));
        for (let u = s; u < d; u++)
          for (let m = o; m < c; m++)
            Qt(i, (u * t + m) * 4, a.color, r);
      } else if (a.kind === "circle") {
        const o = Math.max(0, a.radius), s = o * o, c = Math.max(0, Math.floor(a.cx - o)), d = Math.max(0, Math.floor(a.cy - o)), u = Math.min(t, Math.ceil(a.cx + o)), m = Math.min(e, Math.ceil(a.cy + o));
        for (let l = d; l < m; l++)
          for (let p = c; p < u; p++) {
            const f = p + 0.5 - a.cx, b = l + 0.5 - a.cy;
            f * f + b * b <= s && Qt(i, (l * t + p) * 4, a.color, r);
          }
      } else if (a.kind === "text") {
        const o = a.text;
        if (o.length === 0) continue;
        const s = Math.max(2, Math.round(a.fontSize * 0.54)), c = Math.max(3, Math.round(a.fontSize * 0.78)), d = o.length * s;
        let u = a.x;
        a.align === "center" ? u = a.x - d / 2 : a.align === "right" && (u = a.x - d);
        for (let m = 0; m < o.length; m++) {
          const l = o.charCodeAt(m);
          if (l === 32) continue;
          const p = Math.max(0, Math.floor(u + m * s)), f = Math.min(
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), b = l % 3, h = Math.max(0, Math.floor(a.y - c + b)), E = Math.min(e, Math.ceil(a.y));
          for (let _ = h; _ < E; _++)
            for (let g = p; g < f; g++)
              (g - p + (_ - h) + l) % 5 !== 0 && Qt(i, (_ * t + g) * 4, a.color, r);
        }
      }
    }
  }
  return i;
}
function Kr(t) {
  const e = Gr.parse(t.templateId), n = Xr(e), i = Gi.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), a = Math.max(32, Math.round(t.width)), r = Math.max(32, Math.round(t.height)), o = Math.max(500, Math.round(i.durationSec * 1e3)), s = Math.min(800, Math.round(o * 0.35)), c = Math.min(220, Math.round(o * 0.1)), d = Math.max(s, o - Math.min(350, Math.round(o * 0.15))), u = {
    intro: 0,
    subIntro: 0,
    slideOffset: 1,
    barProgress: 0,
    kpiCurrent: 0,
    pulseScale: 1,
    wipeSweep: 0,
    wordCursor: 0,
    outroOpacity: 1
  }, m = Na({ autoplay: !1 });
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
      barProgress: [0, i.progress],
      kpiCurrent: [0, i.kpiValue],
      duration: Math.max(400, Math.round(o * 0.55)),
      ease: "outExpo"
    },
    c
  ).add(
    u,
    {
      pulseScale: [1, 1.45, 1],
      duration: Math.max(400, Math.round(o * 0.6)),
      ease: "inOutSine"
    },
    0
  ).add(
    u,
    {
      wipeSweep: [0, 1],
      duration: o,
      ease: "inOutCubic"
    },
    0
  ).add(
    u,
    {
      wordCursor: [0, Math.max(1, i.captionWords.length)],
      duration: Math.max(400, o - 150),
      ease: "linear"
    },
    0
  ).add(
    u,
    {
      outroOpacity: [1, 0.92],
      duration: Math.max(100, o - d),
      ease: "linear"
    },
    d
  );
  const l = ge(i.accentColor), p = ge(i.textColor), f = ge(i.backdropColor), b = a / 480, h = r / 270;
  return {
    templateId: e,
    params: i,
    width: a,
    height: r,
    seek(E) {
      const _ = Number.isFinite(E) ? Math.max(0, Math.min(i.durationSec, E)) : 0, g = Math.round(_ * 1e3);
      m.seek(g);
      const k = Ye(u.intro), w = Ye(u.subIntro), R = Ye(u.slideOffset), T = Ye(u.barProgress), S = Math.max(0, Math.round(u.kpiCurrent)), A = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, N = Ye(u.wipeSweep), $ = Math.max(0, u.wordCursor), I = Ye(u.outroOpacity), v = [];
      switch (i.transparentBg || v.push({
        kind: "rect",
        id: "bg_solid",
        x: 0,
        y: 0,
        width: a,
        height: r,
        color: f,
        opacity: 1
      }), e) {
        case "kinetic_title": {
          const O = Math.round(a * 0.48 * k);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(a * 0.12),
            y: Math.round(r * 0.3),
            width: Math.round(a * 0.76),
            height: Math.round(r * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: k * I
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((a - O) / 2),
            y: Math.round(r * 0.53),
            width: O,
            height: Math.max(3, Math.round(4 * h)),
            color: l,
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: i.title,
            x: a / 2,
            y: Math.round(r * 0.48 + R * 22 * h),
            fontSize: Math.max(12, Math.round(28 * h)),
            color: p,
            opacity: k * I,
            align: "center"
          }), i.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: i.subtitle,
            x: a / 2,
            y: Math.round(r * 0.64),
            fontSize: Math.max(9, Math.round(12 * h)),
            color: l,
            opacity: w * I,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const O = Math.round(24 * b - R * 40 * b), M = Math.round(r * 0.72), x = Math.round(a * 0.56 * Math.max(0.2, k)), y = Math.round(r * 0.2);
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: O,
            y: M,
            width: x,
            height: y,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: k * I
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: O,
            y: M,
            width: Math.max(4, Math.round(6 * b)),
            height: y,
            color: l,
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "glt_name",
            text: i.title,
            x: O + Math.round(16 * b),
            y: M + Math.round(y * 0.48),
            fontSize: Math.max(10, Math.round(16 * h)),
            color: p,
            opacity: k * I,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            text: i.subtitle,
            x: O + Math.round(16 * b),
            y: M + Math.round(y * 0.8),
            fontSize: Math.max(8, Math.round(10 * h)),
            color: l,
            opacity: w * I,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const O = Math.round(i.anchorX * a), M = Math.round(i.anchorY * r);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: O,
            cy: M,
            radius: Math.max(5, 13 * h * A),
            color: l,
            opacity: 0.35 * k * I
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: O,
            cy: M,
            radius: Math.max(3, 5 * h),
            color: l,
            opacity: k * I
          });
          const x = Math.round(32 * b * k);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: O + Math.round(5 * b),
            y: M - Math.max(1, Math.round(1 * h)),
            width: x,
            height: Math.max(2, Math.round(2 * h)),
            color: l,
            opacity: k * I
          });
          const y = Math.min(a - Math.round(a * 0.4), O + x + Math.round(6 * b)), C = Math.max(8, M - Math.round(24 * h));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: y,
            y: C,
            width: Math.round(a * 0.38 * Math.max(0.25, k)),
            height: Math.round(48 * h),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: i.badgeLabel,
            x: y + Math.round(10 * b),
            y: C + Math.round(16 * h),
            fontSize: Math.max(7, Math.round(9 * h)),
            color: l,
            opacity: k * I,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: i.title,
            x: y + Math.round(10 * b),
            y: C + Math.round(36 * h),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: w * I,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const O = Math.round(a * 0.08), M = Math.round(r * 0.14), x = Math.round(a * 0.44), y = Math.round(r * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: O,
            y: M,
            width: x,
            height: y,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${S}${i.kpiSuffix}`,
            x: O + Math.round(16 * b),
            y: M + Math.round(y * 0.46),
            fontSize: Math.max(14, Math.round(28 * h)),
            color: l,
            opacity: k * I,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: i.title,
            x: O + Math.round(16 * b),
            y: M + Math.round(y * 0.68),
            fontSize: Math.max(8, Math.round(11 * h)),
            color: p,
            opacity: w * I,
            align: "left"
          });
          const C = x - Math.round(32 * b), F = M + Math.round(y * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: O + Math.round(16 * b),
            y: F,
            width: C,
            height: Math.max(4, Math.round(7 * h)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: k * I
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: O + Math.round(16 * b),
            y: F,
            width: Math.max(2, Math.round(C * T)),
            height: Math.max(4, Math.round(7 * h)),
            color: l,
            opacity: k * I
          });
          break;
        }
        case "social_hook_badge": {
          const O = Math.round(a * 0.64 * Math.max(0.3, k)), M = Math.round(34 * h), x = Math.round((a - O) / 2), y = Math.round(18 * h - R * 28 * h);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x,
            y,
            width: O,
            height: M,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: k * I
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: x + Math.round(6 * b),
            y: y + Math.round(6 * h),
            width: Math.round(42 * b),
            height: M - Math.round(12 * h),
            color: l,
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: i.badgeLabel,
            x: x + Math.round(27 * b),
            y: y + Math.round(M * 0.66),
            fontSize: Math.max(7, Math.round(10 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: k * I,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: i.title,
            x: x + Math.round(58 * b),
            y: y + Math.round(M * 0.66),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: p,
            opacity: w * I,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const O = Math.round(a * 0.22), M = Math.round(N * (a + O) - O);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, M - Math.round(a * 0.55)),
            y: 0,
            width: Math.round(a * 0.55),
            height: r,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * I
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x: M,
            y: 0,
            width: O,
            height: r,
            color: l,
            opacity: I
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: i.title,
            x: a / 2,
            y: Math.round(r * 0.5),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: Math.sin(N * Math.PI) * I,
            align: "center"
          });
          break;
        }
        case "bold_cta_endcard": {
          v.push({
            kind: "circle",
            id: "cta_emblem",
            cx: a / 2,
            cy: Math.round(r * 0.3),
            radius: Math.max(8, 22 * h * k),
            color: l,
            opacity: k * I
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: i.title,
            x: a / 2,
            y: Math.round(r * 0.53),
            fontSize: Math.max(12, Math.round(24 * h)),
            color: p,
            opacity: k * I,
            align: "center"
          });
          const O = Math.round(a * 0.36), M = Math.round(30 * h);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((a - O) / 2),
            y: Math.round(r * 0.64),
            width: O,
            height: M,
            color: l,
            opacity: w * I
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: i.ctaText,
            x: a / 2,
            y: Math.round(r * 0.64 + M * 0.68),
            fontSize: Math.max(9, Math.round(13 * h)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: w * I,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const O = i.captionWords, M = Math.min(O.length - 1, Math.floor($)), x = Math.round(a * 0.82), y = Math.round(42 * h), C = Math.round((a - x) / 2), F = Math.round(r * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: C,
            y: F,
            width: x,
            height: y,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: k * I
          });
          const U = x / O.length;
          for (let D = 0; D < O.length; D++) {
            const z = D === M, X = C + U * (D + 0.5);
            z && v.push({
              kind: "rect",
              id: `bch_hi_${D}`,
              x: Math.round(C + U * D + 4 * b),
              y: F + Math.round(5 * h),
              width: Math.max(8, Math.round(U - 8 * b)),
              height: y - Math.round(10 * h),
              color: l,
              opacity: I
            }), v.push({
              kind: "text",
              id: `bch_w_${D}`,
              text: O[D],
              x: X,
              y: F + Math.round(y * 0.68),
              fontSize: Math.max(9, Math.round((z ? 16 : 13) * h)),
              color: z ? { r: 12, g: 14, b: 19, a: 255 } : p,
              opacity: (z ? 1 : 0.75) * I,
              align: "center"
            });
          }
          break;
        }
      }
      const L = Wr(a, r, v);
      return Object.freeze({
        templateId: e,
        engine: "animejs-v4",
        timeSec: _,
        durationSec: i.durationSec,
        progress: i.durationSec > 0 ? _ / i.durationSec : 1,
        width: a,
        height: r,
        alphaMode: "straight",
        params: i,
        animState: Object.freeze({
          intro: k,
          subIntro: w,
          slideOffset: R,
          barProgress: T,
          kpiCurrent: S,
          pulseScale: A,
          wipeSweep: N,
          wordCursor: $,
          outroOpacity: I
        }),
        drawOps: Object.freeze(v),
        rgba: L
      });
    }
  };
}
function Tc(t) {
  return Kr({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function ei(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const i = `${e}_${n}`;
  return t.add(i), i;
}
function Yr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const i of n.clips)
      for (const a of i.takes)
        e.add(a.id);
  return e;
}
function Ac(t) {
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
  const o = lt.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = Z(e), d = Z(e);
  let u = null, m = null;
  for (const w of d.tracks) {
    const R = w.clips.find((T) => T.id === n);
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
  const l = Yr(d), p = m.takes.map(
    (w) => w.status === "active" ? { ...w, status: "candidate" } : { ...w }
  );
  if (p.length === 0) {
    const w = ei(
      l,
      `take_${m.id}_original`
    );
    p.push({
      id: w,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: Z(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = ei(
    l,
    t.renderTakeId ?? `take_ae_${o.compId}`
  ), b = t.renderTakeLabel ?? `AE Bridge (${o.executionMode}${o.isMock ? " · MOCK" : ""})`, h = {
    uri: o.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: o
    }
  }, E = {
    id: f,
    clipId: m.id,
    providerId: o.isMock ? "mock" : "comfyui",
    label: b,
    status: "active",
    mediaRef: Z(h),
    createdAt: o.renderedAt
  };
  p.push(E);
  const _ = m.metadata ?? {}, g = _.originalMediaRef ?? Z(m.mediaRef);
  if (m.takes = p, m.activeTakeId = f, m.mediaRef = h, m.metadata = {
    ..._,
    originalMediaRef: g,
    aeCompRef: o
  }, r === "propose_only")
    return {
      ok: !0,
      applied: !1,
      project: c,
      proposal: {
        clipId: m.id,
        trackId: u,
        expectedProjectRevision: i,
        proposedTakeId: f,
        proposedClip: Z(m),
        provenance: o
      }
    };
  if (!Number.isSafeInteger(d.revision + 1) || d.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${d.revision} cannot be safely incremented.`
    );
  d.revision = e.revision + 1, d.updatedAt = s;
  const k = En(d);
  return k.valid ? {
    ok: !0,
    applied: !0,
    project: d,
    previousProject: c,
    trackId: u,
    clipId: m.id,
    takeId: f,
    provenance: o
  } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    currentRevision: e.revision,
    message: `AE round-trip commit violated project invariants: ${k.issues.map((w) => `${w.code}@${w.path}: ${w.message}`).join("; ")}`
  };
}
const ti = rt({
  id: "dcc.adobe.after-effects",
  version: wr,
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
function Zr() {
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
function Jr(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class Ec {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? Zr, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? Jr(this.remoteNodeConfig.endpoint) : null, i = ti.sandbox, a = [
      .../* @__PURE__ */ new Set([
        ...i.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], r = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = rt({
      ...ti,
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
    )), me(this.manifest.id, {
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
      throw new j(
        "ABORTED",
        "After Effects bridge invocation was aborted before start.",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Ui.parse(e.template), a = await this.discoverHostFn(), r = Pr({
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
        throw new je(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!a.aerenderPath)
        throw new je(
          "INVALID_AE_BINARY_PATH",
          "Tier 1 local_aerender selected without a valid aerender binary path."
        );
      const u = await this.localRunner.render({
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
      }), m = lt.parse({
        compId: o,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "local_aerender",
        fidelity: u.isMock ? "mock_render" : "exact_ae_render",
        isMock: u.isMock,
        projectPath: i.sourcePath,
        compName: i.compName ?? i.name,
        outputUri: u.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...r.warnings, ...u.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: a,
        route: r,
        provenance: m,
        isMock: u.isMock,
        warnings: Object.freeze([...r.warnings, ...u.warnings])
      });
    }
    if (r.selectedMode === "native_motion_webgpu") {
      n.onProgress?.({
        progress: 0.25,
        stage: "native_motion_webgpu",
        message: `Evaluating Tier 2 motion frame for '${i.id}'`,
        isMock: !1
      });
      const u = e.previewFrameIndex ?? 12;
      if (i.format === "lottie_json") {
        if (e.lottieDocument === void 0)
          throw new je(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = Vr(e.lottieDocument), b = {}, h = {};
        for (const [g, k] of Object.entries(c))
          typeof k == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(k.trim()) ? h[g] = k : b[g] = k);
        const E = jr(f, u, {
          textOverrides: b,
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
        const _ = lt.parse({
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
          provenance: _,
          lottieFrame: E,
          isMock: !1,
          warnings: r.warnings
        });
      }
      const m = i.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : zi(i.id)?.id ?? "ovs_tpl_kinetic_title", l = Br({
        templateId: m,
        frameIndex: u,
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
      const p = lt.parse({
        compId: o,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "native_motion_webgpu",
        fidelity: r.fidelity ?? "native_motion_exact",
        isMock: !1,
        compName: m,
        outputUri: `ovs://native-motion/${encodeURIComponent(m)}/${encodeURIComponent(o)}.rgba`,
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
        throw new je(
          "REMOTE_AE_NODE_UNREACHABLE",
          "Tier 4 remote_ae_node selected, but no RemoteAeTransport was configured."
        );
      n.onProgress?.({
        progress: 0.2,
        stage: "remote_ae_node",
        message: `Submitting job '${o}' to Remote AE Node`,
        isMock: !1
      });
      const u = await this.remoteTransport.submitJob(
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
        message: `Remote AE job '${u.jobId}' ${u.status}`,
        isMock: !1
      });
      const m = lt.parse({
        compId: u.jobId,
        templateId: i.id,
        templateFormat: i.format,
        executionMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        isMock: !1,
        compName: i.compName ?? i.name,
        outputUri: u.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...r.warnings, ...u.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: a,
        route: r,
        provenance: m,
        isMock: !1,
        warnings: Object.freeze([...r.warnings, ...u.warnings])
      });
    }
    n.onProgress?.({
      progress: 1,
      stage: "ai_vfx_and_ffmpeg",
      message: "Prepared Tier 3 AI VFX + FFmpeg proxy job descriptor",
      isMock: !1
    });
    const d = lt.parse({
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
const Te = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), qi = te({
  width: G().int().positive(),
  height: G().int().positive()
}), Qr = pe([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Xi = te({
  request: Bt,
  batchId: P().min(1).optional(),
  variantId: P().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: le().optional()
}), hn = te({
  jobId: P().min(1),
  providerId: An,
  modelName: P().min(1),
  assetUri: P().min(1),
  thumbnailUri: P().min(1).optional(),
  mimeType: P().min(1),
  mediaKind: pe(["video", "image", "generated"]),
  seed: G().int(),
  latencyMs: G().finite().nonnegative(),
  costEstimateUsd: G().finite().nonnegative(),
  resolution: qi,
  durationSeconds: G().finite().positive(),
  fps: G().finite().positive(),
  isMock: le(),
  executionMode: Qr,
  warnings: ee(P()).default([]),
  completedAt: P().min(1)
});
function gn() {
  return globalThis;
}
class Wi {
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
function Ln(t) {
  const e = new Wi();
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
function Dn(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const i = Math.max(0, Math.floor(t));
  if (i === 0)
    return Promise.resolve();
  const a = gn(), r = a.setTimeout;
  return typeof r != "function" ? Promise.resolve() : new Promise((o, s) => {
    let c = !1, d;
    const u = () => {
      d !== void 0 && (a.clearTimeout?.(d), d = void 0), e?.removeEventListener?.("abort", m);
    }, m = () => {
      c || (c = !0, u(), s(n()));
    };
    e?.addEventListener?.("abort", m, { once: !0 }), d = r(() => {
      c || (c = !0, u(), o());
    }, i);
  });
}
function Fe(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Qe(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const i = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return Fe(i) % 9e5 + 1e5;
}
function Ae(t, e) {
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
function eo(t) {
  return `${t.width}x${t.height}`;
}
function to(t, e, n) {
  const i = new Wi();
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
    const p = gn().setTimeout;
    typeof p == "function" && Number.isFinite(e) && e > 0 && (o = p(d, e));
  }
  const u = () => {
    o !== void 0 && (gn().clearTimeout?.(o), o = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, m = (l) => i.signal.aborted ? (l.catch(() => {
  }), Promise.reject(
    n(r ? "aborted" : "timeout")
  )) : new Promise((p, f) => {
    let b = !1;
    s = (h) => {
      b || (b = !0, f(h));
    }, l.then(
      (h) => {
        b || (b = !0, p(h));
      },
      (h) => {
        b || (b = !0, f(h));
      }
    );
  });
  return {
    signal: i.signal,
    isTimedOut: () => a,
    isParentAborted: () => r,
    raceAbort: m,
    dispose: u
  };
}
function Et(t, e = [], n = []) {
  const i = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return ue(t, i);
}
function ni(t, e) {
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
  const a = Oi(n);
  return a ? e.length > 0 && !mn(n, e) ? {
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
class St {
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
    this.manifest = rt({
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
      return me(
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
      return me(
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
      return me(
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
    const r = ni(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!r.valid)
      return me(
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
      return me(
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
      return me(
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
        return me(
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
          const u = c.status === 401 || c.status === 403;
          return me(
            this.manifest.id,
            {
              connectorId: this.manifest.id,
              status: u ? "misconfigured" : "unavailable",
              latencyMs: d,
              checkedAt: new Date(this.nowFn()).toISOString(),
              diagnostics: {
                providerId: this.providerId,
                endpointHost: r.host ?? null,
                httpStatus: c.status
              },
              remediationHints: u ? [
                `Verify credentials for '${this.displayName}' (${this.manifest.sandbox.secretEnvVars.join(", ") || "local auth"}).`
              ] : [
                `Ensure '${this.displayName}' service at ${r.host ?? "configured host"} is reachable (HTTP ${c.status}).`
              ]
            },
            a
          );
        }
      } catch (s) {
        const c = Math.max(0, this.nowFn() - n), d = Et(
          s instanceof Error ? s.message : String(s),
          a.secretValues,
          this.descriptor.secretEnvVars
        );
        return me(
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
    return me(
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
      throw new j(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has been disposed`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new j(
        "ABORTED",
        `Generation on '${this.manifest.id}' was aborted before execution`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Xi.parse(e);
    if (i.request.durationSeconds > this.capabilities.maxDurationSeconds)
      throw new j(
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
    const r = ni(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!r.valid || !this.endpointUrl)
      throw new j(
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
    for (const m of this.manifest.sandbox.secretEnvVars) {
      const l = this.readDeclaredSecret(m, n);
      l ? o[m] = l : s.push(m);
    }
    if (s.length > 0)
      throw new j(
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
      throw new j(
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
    const u = this.nowFn();
    n.onProgress?.({
      progress: 0.1,
      stage: "submitting",
      message: `Dispatching generation request to ${this.displayName} (${this.modelName})`,
      isMock: !1
    });
    try {
      const m = this.buildLiveHttpRequest(
        i.request,
        this.endpointUrl,
        o,
        n
      ), l = await this.#e({
        ...m,
        signal: n.signal,
        timeoutMs: n.timeoutMs
      });
      if (n.signal.aborted)
        throw new j(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      const p = Math.max(0, this.nowFn() - u);
      if (!l.ok) {
        const b = Et(
          l.bodyText,
          c,
          this.descriptor.secretEnvVars
        ).slice(0, 240);
        throw l.status === 401 || l.status === 403 ? new j(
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
        ) : l.status === 429 || l.status >= 500 ? new j(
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
        ) : new j(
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
      const f = hn.parse(
        this.parseLiveHttpResponse(l, i.request, p)
      );
      return n.onProgress?.({
        progress: 1,
        stage: "completed",
        message: `${this.displayName} generation complete`,
        isMock: f.isMock
      }), f;
    } catch (m) {
      if (n.signal.aborted)
        throw new j(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      if (Ie(m))
        throw new j(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), p = Et(
        l,
        c,
        this.descriptor.secretEnvVars
      );
      throw new j(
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
    }), this.mockLatencyMs > 0 && await Dn(
      this.mockLatencyMs,
      n.signal,
      () => new j(
        "ABORTED",
        `Explicit mock generation on '${this.manifest.id}' was aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new j(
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
    const a = Qe(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), r = Fe(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${a}`
    ).toString(16).padStart(8, "0"), o = Ae(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - i), c = s > 0 ? s : 250 + Fe(r) % 750;
    return hn.parse({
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
    const i = Bt.parse(e);
    if (n?.aborted)
      throw new j(
        "ABORTED",
        `Submission to '${this.manifest.id}' aborted before start`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = `job_${this.providerId}_${++this.#a}`, r = new Date(this.nowFn()).toISOString(), o = {
      jobId: a,
      providerId: this.providerId,
      modelName: this.modelName,
      submittedAt: r
    }, s = Ln(n), c = {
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
      onProgress: (u) => {
        c.status === "running" && (c.progress = u.progress);
      },
      getSecretEnv: (u) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(u))
          throw new j(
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
    return c.promise = this.invoke({ request: i }, d).then((u) => {
      c.status !== "cancelled" && (c.output = u, c.status = "succeeded", c.progress = 1);
    }).catch((u) => {
      if (c.status === "cancelled" || Ie(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = Et(
        u instanceof Error ? u.message : String(u),
        this.collectActiveSecrets(),
        this.descriptor.secretEnvVars
      );
    }).finally(() => {
      s.dispose();
    }), o;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new j(
        "ABORTED",
        `Poll for '${e}' on '${this.manifest.id}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = this.#n.get(e);
    if (!i)
      throw new j(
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
function wt(t, e) {
  if (!t.trim())
    return {};
  try {
    const n = JSON.parse(t);
    return n && typeof n == "object" && !Array.isArray(n) ? n : {};
  } catch {
    throw new j(
      "INVOCATION_FAILED",
      `${e} returned non-JSON payload`,
      { retryable: !1 }
    );
  }
}
function ve(t, e) {
  for (const n of e) {
    const i = t[n];
    if (typeof i == "string" && i.trim().length > 0)
      return i.trim();
  }
}
function He(t, e) {
  for (const n of e) {
    const i = t[n];
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
}
const no = {
  connectorId: Te.veo,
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
  fallbackConnectorId: Te.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class io extends St {
  constructor(e = {}) {
    super(no, e);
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
    const a = wt(e.bodyText, this.displayName), r = He(a, ["seed"]) ?? Qe("veo", n), o = ve(a, ["name", "operationId", "jobId", "id"]) ?? `veo_${Fe(`${n.prompt}|${r}`).toString(16)}`, s = ve(a, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(o)}`, c = ve(a, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: He(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ae(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const ao = {
  connectorId: Te.kling,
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
  fallbackConnectorId: Te.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class ro extends St {
  constructor(e = {}) {
    super(ao, e);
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
    const a = wt(e.bodyText, this.displayName), r = He(a, ["seed"]) ?? Qe("kling", n), o = ve(a, ["task_id", "jobId", "id"]) ?? `kling_${Fe(`${n.prompt}|${r}`).toString(16)}`, s = ve(a, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(o)}`, c = ve(a, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: He(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ae(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const oo = {
  connectorId: Te.runway,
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
  fallbackConnectorId: Te.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class so extends St {
  constructor(e = {}) {
    super(oo, e);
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
    const a = wt(e.bodyText, this.displayName), r = He(a, ["seed"]) ?? Qe("runway", n), o = ve(a, ["id", "taskId", "jobId"]) ?? `runway_${Fe(`${n.prompt}|${r}`).toString(16)}`, s = ve(a, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(o)}`, c = ve(a, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: He(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ae(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const co = {
  connectorId: Te.flux,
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
  fallbackConnectorId: Te.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class lo extends St {
  constructor(e = {}) {
    super(co, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = Ae(e.aspectRatio, "flux");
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
    const a = wt(e.bodyText, this.displayName), r = He(a, ["seed"]) ?? Qe("flux", n), o = ve(a, ["id", "jobId"]) ?? `flux_${Fe(`${n.prompt}|${r}`).toString(16)}`, s = ve(a, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(o)}`, c = ve(a, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: He(a, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ae(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const uo = {
  connectorId: Te.comfyui,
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
  fallbackConnectorId: Te.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class mo extends St {
  constructor(e = {}) {
    super(uo, e);
  }
  buildLiveHttpRequest(e, n, i, a) {
    const r = n.replace(/\/+$/, ""), o = Ae(e.aspectRatio, "comfyui");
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
          seed: Qe("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, i) {
    const a = wt(e.bodyText, this.displayName), r = He(a, ["seed"]) ?? Qe("comfyui", n), o = ve(a, ["prompt_id", "jobId", "id"]) ?? `comfyui_${Fe(`${n.prompt}|${r}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = ve(a, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(o)}.mp4`, d = ve(a, ["thumbnailUri", "previewUri"]);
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
      resolution: Ae(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class fo {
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
    }), this.manifest = rt({
      id: Te.mock,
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
    return this.disposed ? me(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? me(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : me(this.manifest.id, {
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
      throw new j(
        "CONNECTOR_UNAVAILABLE",
        "MockSandboxProvider has been disposed",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new j(
        "ABORTED",
        "MockSandboxProvider invocation aborted before start",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Xi.parse(e), a = ++this.invokeCount, r = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(i, a), this.simulatedDelayMs > 0 && await Dn(
      this.simulatedDelayMs,
      n.signal,
      () => new j(
        "ABORTED",
        "MockSandboxProvider invocation aborted during simulated latency",
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new j(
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
    const o = Qe(
      "mock",
      i.request,
      i.variantId ?? ""
    ), s = Fe(
      `mock|${this.modelName}|${i.request.prompt}|${i.request.aspectRatio}|${i.request.durationSeconds}|${o}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - r), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + Fe(s) % 420);
    return hn.parse({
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
      resolution: Ae(i.request.aspectRatio, "mock"),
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
    const i = Bt.parse(e);
    if (n?.aborted)
      throw new j(
        "ABORTED",
        "MockSandboxProvider submit aborted",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = `job_mock_${++this.jobSeq}`, r = {
      jobId: a,
      providerId: "mock",
      modelName: this.modelName,
      submittedAt: new Date(this.nowFn()).toISOString()
    }, o = Ln(n), s = {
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
      if (s.status === "cancelled" || Ie(d) && d.code === "ABORTED") {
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
      throw new j(
        "ABORTED",
        `MockSandboxProvider poll for '${e}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = this.jobs.get(e);
    if (!i)
      throw new j(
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
function po(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new io({ ...e, ...t.veo }),
    kling: new ro({ ...e, ...t.kling }),
    runway: new so({ ...e, ...t.runway }),
    flux: new lo({ ...e, ...t.flux }),
    comfyui: new mo({ ...e, ...t.comfyui }),
    mock: new fo({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function Cc(t, e = {}) {
  const n = po(e);
  for (const i of Object.values(n))
    t.register(i);
  return n;
}
const ho = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class ii {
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
const go = /* @__PURE__ */ new Set([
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
]), bo = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function vo(t) {
  if (!Ie(t) || go.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && bo.has(n));
  }
  return !1;
}
function ai(t) {
  return Math.round(t * 1e4) / 1e4;
}
const yo = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class Rc {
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
      ...Te,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new ii(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...ho,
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
    const i = this.perProviderLimits[e], a = this.resolveAdapter(e), r = i ?? a?.capabilities.maxConcurrentJobs ?? yo[e] ?? 2, o = new ii(r);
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
    const n = Bt.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const i = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), a = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, r = new Date(this.nowFn()).toISOString(), o = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = Ln(e.signal), d = c.controller;
    this.activeBatches.set(a, d);
    const u = [], m = (f) => {
      u.push(f);
      try {
        e.onEvent?.(f);
      } catch {
      }
    }, l = [], p = /* @__PURE__ */ new Map();
    for (const f of e.providers)
      for (let b = 0; b < i; b += 1) {
        const h = (p.get(f) ?? 0) + 1;
        p.set(f, h);
        const E = String(h).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${a}_${f}_${E}`,
          slotIndex: h - 1
        });
      }
    m({
      type: "batch_started",
      batchId: a,
      providers: [...e.providers],
      totalVariants: l.length,
      timestamp: r
    });
    try {
      const b = (await Promise.allSettled(
        l.map(
          (I) => this.executeVariantSlot({
            batchId: a,
            slot: I,
            request: n,
            createdAt: r,
            mockMode: e.mockMode,
            allowMockFallback: e.allowMockFallback ?? !1,
            timeoutMs: e.timeoutMs ?? 3e4,
            retryPolicy: s,
            signal: d.signal,
            emit: m
          })
        )
      )).map((I, v) => {
        if (I.status === "fulfilled")
          return I.value;
        const L = l[v], O = ue(
          I.reason instanceof Error ? I.reason.message : String(I.reason)
        );
        return {
          variant: {
            id: L.variantId,
            batchId: a,
            providerId: L.providerId,
            modelName: `${L.providerId}-unknown`,
            status: "failed",
            error: O,
            createdAt: r,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: L.providerId,
          connectorId: this.connectorIdMap[L.providerId],
          isMock: L.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Ae(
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
      }), h = Math.max(0, this.nowFn() - o);
      let E = 0, _ = 0, g = 0, k = 0, w = 0, R = 0;
      const T = /* @__PURE__ */ new Map();
      for (const I of b) {
        const v = T.get(I.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        v.total += 1, v.latencySum += I.variant.latencyMs ?? 0;
        const L = I.variant.costEstimateUsd ?? 0;
        v.costSum += L, R += L, I.variant.status === "succeeded" ? (E += 1, v.succeeded += 1, I.isMock ? (k += 1, v.mockCount += 1) : w += 1) : I.variant.status === "cancelled" ? (g += 1, v.cancelled += 1) : (_ += 1, v.failed += 1), T.set(I.providerId, v);
      }
      const S = {};
      for (const [I, v] of T.entries())
        S[I] = Object.freeze({
          providerId: I,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: ai(v.costSum),
          mockCount: v.mockCount
        });
      const A = ko(
        E,
        _,
        g,
        d.signal.aborted
      ), N = ba.parse({
        id: a,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: b.map((I) => I.variant),
        status: A,
        createdAt: r
      }), $ = Object.freeze({
        totalDurationMs: h,
        totalEstimatedCostUsd: ai(R),
        succeededCount: E,
        failedCount: _,
        cancelledCount: g,
        mockCount: k,
        liveCount: w,
        perProvider: Object.freeze(S)
      });
      return m({
        type: "batch_finished",
        batchId: a,
        status: A,
        totalDurationMs: h,
        totalEstimatedCostUsd: $.totalEstimatedCostUsd,
        succeededCount: E,
        failedCount: _,
        cancelledCount: g,
        mockCount: k,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: N,
        results: Object.freeze(b),
        telemetry: $,
        events: Object.freeze(u)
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
      signal: u,
      emit: m
    } = e, l = i.providerId, p = this.connectorIdMap[l], f = this.resolveAdapter(l), b = f?.modelName ?? `${l}-default`, h = !!(o || f?.isMock || f?.manifest.isMock || l === "mock"), E = Ae(
      a.aspectRatio,
      l
    ), _ = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: i.variantId,
      providerId: l,
      modelName: b,
      timestamp: new Date(_).toISOString()
    });
    const g = () => new j(
      "ABORTED",
      `Variant '${i.variantId}' (${l}) was cancelled`,
      { connectorId: p, retryable: !1 }
    );
    if (u.aborted)
      return this.buildCancelledRecord({
        batchId: n,
        variantId: i.variantId,
        providerId: l,
        connectorId: p,
        modelName: b,
        isMock: h,
        createdAt: r,
        latencyMs: 0,
        resolution: E,
        request: a,
        attempts: 0,
        emit: m
      });
    const k = this.getProviderSemaphore(l);
    let w = !1, R = !1;
    try {
      await k.acquire(u, g), w = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, g), R = !0);
      const T = Math.max(1, 1 + Math.floor(d.maxRetries));
      let S = 0, A;
      for (; S < T; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            connectorId: p,
            modelName: b,
            createdAt: r,
            latencyMs: Math.max(0, this.nowFn() - _),
            resolution: E,
            request: a,
            attempts: S,
            emit: m
          });
        S += 1;
        const O = this.nowFn(), M = h ? 0 : f?.estimateCostUsd(a);
        m({
          type: "variant_started",
          batchId: n,
          variantId: i.variantId,
          providerId: l,
          modelName: b,
          attempt: S,
          isMock: h,
          timestamp: new Date(O).toISOString()
        });
        try {
          const x = {
            request: i.slotIndex > 0 && a.seed !== void 0 ? { ...a, seed: a.seed + i.slotIndex } : a,
            batchId: n,
            variantId: i.variantId,
            ...o !== void 0 ? { mockMode: o } : {}
          }, y = await this.invokeSingleProvider({
            providerId: l,
            connectorId: p,
            adapter: f,
            input: x,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (D) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: i.variantId,
                providerId: l,
                progress: D.progress,
                ...D.stage ? { stage: D.stage } : {},
                ...D.message ? { message: D.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - _),
                ...M !== void 0 ? { estimatedCostUsd: M } : {},
                isMock: D.isMock ?? h,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), C = Math.max(
            y.output.latencyMs,
            this.nowFn() - _
          ), F = y.isMock || y.output.isMock, U = {
            id: i.variantId,
            batchId: n,
            providerId: l,
            modelName: y.output.modelName,
            status: "succeeded",
            seed: y.output.seed,
            costEstimateUsd: y.output.costEstimateUsd,
            latencyMs: C,
            assetUri: y.output.assetUri,
            ...y.output.thumbnailUri ? { thumbnailUri: y.output.thumbnailUri } : {},
            createdAt: r,
            completedAt: y.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            modelName: U.modelName,
            latencyMs: C,
            costEstimateUsd: y.output.costEstimateUsd,
            seed: y.output.seed,
            isMock: F,
            fallbackUsed: y.fallbackUsed,
            assetUri: y.output.assetUri,
            attempts: S,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: U,
            providerId: l,
            connectorId: y.executedConnectorId,
            isMock: F,
            executionMode: y.output.executionMode,
            fallbackUsed: y.fallbackUsed,
            fallbackStrategyUsed: y.fallbackStrategyUsed,
            ...y.fallbackReason ? { fallbackReason: y.fallbackReason } : {},
            resolution: y.output.resolution,
            durationSeconds: y.output.durationSeconds,
            fps: y.output.fps,
            attempts: S,
            warnings: Object.freeze([
              ...y.warnings,
              ...y.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (x) {
          if (A = x, u.aborted || Ie(x) && x.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: i.variantId,
              providerId: l,
              connectorId: p,
              modelName: b,
              createdAt: r,
              latencyMs: Math.max(0, this.nowFn() - _),
              resolution: E,
              request: a,
              attempts: S,
              emit: m
            });
          if (!(S < T && vo(x)))
            break;
          const C = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, S - 1)
            )
          ), F = ue(
            x instanceof Error ? x.message : String(x)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: i.variantId,
            providerId: l,
            attempt: S,
            maxRetries: d.maxRetries,
            delayMs: C,
            reason: F,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await Dn(C, u, g);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: i.variantId,
              providerId: l,
              connectorId: p,
              modelName: b,
              createdAt: r,
              latencyMs: Math.max(0, this.nowFn() - _),
              resolution: E,
              request: a,
              attempts: S,
              emit: m
            });
          }
        }
      }
      const N = Math.max(0, this.nowFn() - _), $ = Ie(A) ? A.code : "INVOCATION_FAILED", I = ue(
        A instanceof Error ? A.message : String(A)
      ), v = Ie(A) ? [...A.remediationHints] : [], L = {
        id: i.variantId,
        batchId: n,
        providerId: l,
        modelName: b,
        status: "failed",
        latencyMs: N,
        error: I,
        createdAt: r,
        completedAt: new Date(this.nowFn()).toISOString()
      };
      return m({
        type: "variant_failed",
        batchId: n,
        variantId: i.variantId,
        providerId: l,
        modelName: b,
        latencyMs: N,
        errorCode: $,
        error: I,
        attempts: S,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: L,
        providerId: l,
        connectorId: p,
        isMock: h,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: E,
        durationSeconds: a.durationSeconds,
        fps: a.fps,
        attempts: S,
        errorCode: $,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (T) {
      if (u.aborted || Ie(T) && T.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: i.variantId,
          providerId: l,
          connectorId: p,
          modelName: b,
          isMock: h,
          createdAt: r,
          latencyMs: Math.max(0, this.nowFn() - _),
          resolution: E,
          request: a,
          attempts: 0,
          emit: m
        });
      throw T;
    } finally {
      R && this.globalSemaphore && this.globalSemaphore.release(), w && k.release();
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
    } = e, u = r.mockMode === !0 && !a?.isMock && !a?.manifest.isMock;
    if (this.registry && this.registry.has(i) && !u) {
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
      throw new j(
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
      throw new j(
        "SANDBOX_VIOLATION",
        `timeoutMs must be a positive finite number (received ${String(s)})`,
        { connectorId: i, retryable: !1 }
      );
    const m = `direct_${i}_${this.nowFn()}`, l = to(
      c,
      s,
      (f) => new j(
        f === "aborted" ? "ABORTED" : "TIMEOUT",
        f === "aborted" ? `Direct invocation '${m}' on '${i}' was aborted by caller` : `Direct invocation '${m}' on '${i}' timed out after ${s}ms`,
        {
          connectorId: i,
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
        () => a.invoke(r, p)
      ), b = await l.raceAbort(f);
      return {
        output: b,
        executedConnectorId: a.manifest.id,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: a.isMock || a.manifest.isMock || b.isMock,
        warnings: []
      };
    } catch (f) {
      throw l.isParentAborted() ? new j(
        "ABORTED",
        `Direct invocation '${m}' on '${i}' was aborted by caller`,
        { connectorId: i, retryable: !1, cause: f }
      ) : l.isTimedOut() ? new j(
        "TIMEOUT",
        `Direct invocation '${m}' on '${i}' timed out after ${s}ms`,
        { connectorId: i, retryable: !0, details: { requestId: m, timeoutMs: s }, cause: f }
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
function ko(t, e, n, i) {
  return i && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const Ki = te({
  takeId: P().min(1),
  batchId: P().min(1),
  variantId: P().min(1),
  providerId: An,
  modelName: P().min(1),
  label: P().min(1),
  prompt: P().min(1),
  seed: G().int().nullable(),
  latencyMs: G().finite().nonnegative().nullable(),
  costEstimateUsd: G().finite().nonnegative().nullable(),
  resolution: qi,
  durationSeconds: G().finite().positive(),
  fps: G().finite().positive(),
  isMock: le(),
  assetUri: P().min(1).optional(),
  thumbnailUri: P().min(1).optional(),
  mimeType: P().min(1).optional(),
  score: G().min(0).max(1).optional(),
  createdAt: P().min(1)
});
function Io(t, e, n = {}) {
  const i = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), a = n.resolution ?? Ae(e.aspectRatio, t.providerId), r = n.fps ?? 24;
  return Ki.parse({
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
function Oc(t, e, n = {}) {
  return Io(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function Nc(t) {
  const e = Ki.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, i = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), a = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), r = ie(
    W(0, e.fps),
    gt(e.durationSeconds, e.fps)
  );
  return va.parse({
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
        resolution: eo(e.resolution),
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
const Yi = "builtin.local-tts", Mo = "Samantha", xo = "Tingting", _o = pe([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Zi = _t([we(1), we(2)]);
te({
  text: P().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: Cn,
  outputPath: P().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: ki.default(48e3),
  channels: Zi.default(2)
});
te({
  outputPath: P().min(1),
  sampleRateHz: ki,
  channels: Zi,
  durationSeconds: G().finite().positive(),
  rmsDb: G().finite(),
  tier: Ii,
  connectorId: P().min(1),
  synthesisBackend: _o,
  isMock: we(!1),
  voiceProfileId: P().min(1),
  voiceName: P().min(1),
  warnings: ee(P()).default([])
});
function So(t) {
  return t.trim().toLowerCase().startsWith("zh") ? xo : Mo;
}
function $c(t = {}) {
  const e = t.language ?? "en-US", n = So(e), i = t.externalVoiceId ?? n, a = t.displayName ?? `Built-in Narrator (${i})`, r = Cn.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: a,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? Yi,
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
function Lc(t) {
  return Object.freeze(Cn.parse(t));
}
const wo = -14, To = -1, Ao = 11;
te({
  input_i: G().finite(),
  input_tp: G().finite(),
  input_lra: G().finite(),
  input_thresh: G().finite(),
  target_offset: G().finite(),
  output_i: G().finite().optional(),
  output_tp: G().finite().optional(),
  output_lra: G().finite().optional(),
  output_thresh: G().finite().optional(),
  normalization_type: P().min(1).optional()
});
function Dc(t = wo, e = {}) {
  const n = ya.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? To,
    loudnessRangeLu: e.loudnessRangeLu ?? Ao,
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
const Eo = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class Pc {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? Yi;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = rt({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Eo],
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
const Co = 5, Ji = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), Ro = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, Oo = /^(?:javascript|vbscript):/i, No = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function ri() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Pn(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || Oo.test(e) ? !1 : e.startsWith("data:") ? No.test(e) : e.startsWith("/") ? e.length > 1 : Ro.test(e);
}
function $o(t) {
  return Ji.has(t);
}
class Qi extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function Lo(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function Ct(t, e, n, i, a, r) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: i,
    scope: a,
    message: r
  });
}
function Fn(t, e, n = {}, i = {}) {
  const a = ri(), r = i.validateSchemas ?? !0, o = i.requireVisualReferenceUris ?? !0, s = i.budgetMs ?? Co, c = r ? t.map((_) => ka.parse(_)) : t.map((_) => ({
    ..._,
    canonicalTraitTokens: _.canonicalTraitTokens ?? [],
    referenceUris: _.referenceUris ?? []
  })), d = r ? e.map((_) => Ia.parse(_)) : [...e], u = [], m = [];
  for (const _ of d)
    _.enabled ? Lo(_, n) || m.push(_.id) : u.push(_.id);
  const l = Ma(
    c,
    d,
    n
  ), p = [], f = [];
  for (const _ of l.warnings)
    _.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ..._ }));
  for (const _ of l.effectiveLocks) {
    const { lock: g, asset: k, assetId: w } = _;
    if (!k) {
      p.push(
        Ct(
          "ASSET_REFERENCE_MISSING",
          "error",
          g.id,
          w,
          g.scope,
          `ConsistencyLock '${g.id}' references missing assetId '${w}'.`
        )
      );
      continue;
    }
    if (Ji.has(k.kind)) {
      if (k.referenceUris.filter(Pn).length === 0) {
        const T = g.strength === "strict" && o ? "error" : "warning", S = Ct(
          "ASSET_REFERENCE_MISSING",
          T,
          g.id,
          k.id,
          g.scope,
          `Visual asset '${k.id}' (${k.kind}) has no usable referenceUris for ${g.strength} ConsistencyLock '${g.id}'.`
        );
        T === "error" ? p.push(S) : f.push(S);
      }
      continue;
    }
    if (k.kind === "brand_palette" && (!k.brandHexColors || k.brandHexColors.length === 0)) {
      const R = g.strength === "strict" ? "error" : "warning", T = Ct(
        "ASSET_REFERENCE_MISSING",
        R,
        g.id,
        k.id,
        g.scope,
        `Brand palette asset '${k.id}' has no brandHexColors defined for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      R === "error" ? p.push(T) : f.push(T);
      continue;
    }
    if (k.kind === "lut_preset" && !k.lutId) {
      const R = g.strength === "strict" ? "error" : "warning", T = Ct(
        "ASSET_REFERENCE_MISSING",
        R,
        g.id,
        k.id,
        g.scope,
        `LUT preset asset '${k.id}' is missing lutId for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      R === "error" ? p.push(T) : f.push(T);
    }
  }
  const b = Object.freeze(
    l.effectiveLocks.map(
      (_) => Object.freeze({
        assetId: _.assetId,
        lock: bt(_.lock),
        asset: _.asset ? bt(_.asset) : null,
        effectiveScope: _.effectiveScope,
        overriddenLockIds: Object.freeze([..._.overriddenLockIds])
      })
    )
  ), h = Math.max(0, ri() - a), E = Object.freeze([...p, ...f]);
  return Object.freeze({
    target: bt(l.target),
    effectiveLocks: b,
    valid: p.length === 0,
    errors: Object.freeze(p),
    warnings: Object.freeze(f),
    issues: E,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: h,
    budgetMs: s,
    withinLatencyBudget: h <= s
  });
}
const Do = pe([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), Po = te({
  code: Do,
  message: P().min(1),
  lockIds: ee(P().min(1)),
  assetIds: ee(P().min(1)).optional(),
  providerId: P().min(1).optional()
}), Fo = te({
  lutId: P().min(1).optional(),
  brandHexColors: ee(P().min(1)).optional()
});
te({
  appliedLockIds: ee(P().min(1)),
  visualReferenceLockIds: ee(P().min(1)).optional(),
  canonicalTraitTokens: ee(P().min(1)),
  promptConstraintBlock: P(),
  primaryReferenceUris: ee(P().min(1)),
  seedAnchor: G().int().optional(),
  framingAnchor: Mi.optional(),
  paletteLutRef: Fo.optional(),
  tier: Ii,
  warnings: ee(Po)
});
const bn = {
  project: 1,
  track: 2,
  clip: 3
}, oi = {
  guided: 1,
  strict: 2
};
function Uo(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const i = bn[n.effectiveScope] - bn[e.effectiveScope];
      if (i !== 0)
        return i;
      const a = oi[n.lock.strength] - oi[e.lock.strength];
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
function it(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function zo(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function Bo(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function Vo(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function ea(t, e = {}) {
  const n = Bo(t) ? t : Fn(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const I = Vo(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Qi(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      I
    );
  }
  const i = e.tier ?? "builtin_baseline", a = Uo(n.effectiveLocks), r = [], o = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const I of n.issues)
    l.push(
      it({
        code: I.code,
        message: I.message,
        lockIds: [I.lockId],
        assetIds: [I.assetId]
      })
    );
  let p;
  const f = [];
  let b;
  const h = [];
  let E;
  const _ = [], g = /* @__PURE__ */ new Set();
  let k = 0;
  for (const I of a) {
    const { lock: v, asset: L } = I;
    if (!L)
      continue;
    r.push(v.id);
    const O = L.referenceUris.map((y) => y.trim()).filter(Pn);
    ($o(L.kind) || O.length > 0) && o.push(v.id), s.push(
      `${L.name} (${L.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const M = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), x = bn[I.effectiveScope];
    for (const y of L.canonicalTraitTokens) {
      const C = y.trim();
      if (C.length === 0)
        continue;
      const F = C.toLowerCase(), U = c.get(F);
      U ? (M > U.score || M === U.score && x > U.scopeRank) && (U.token = C, U.score = M, U.scopeRank = x) : (c.set(F, {
        token: C,
        score: M,
        scopeRank: x,
        order: k
      }), k += 1);
    }
    if (O.length > 0) {
      d.push(O[0]);
      for (let y = 1; y < O.length; y += 1)
        u.push(O[y]);
    }
    if (typeof L.seedAnchor == "number" && Number.isInteger(L.seedAnchor) && (f.push({
      lockId: v.id,
      assetId: L.id,
      value: L.seedAnchor
    }), p === void 0 && (p = L.seedAnchor)), L.framingAnchor !== void 0 && (h.push({
      lockId: v.id,
      assetId: L.id,
      value: L.framingAnchor
    }), b === void 0 && (b = L.framingAnchor)), L.lutId !== void 0 && E === void 0 && (E = L.lutId), L.brandHexColors)
      for (const y of L.brandHexColors) {
        const C = y.trim().toUpperCase();
        C.length > 0 && !g.has(C) && (g.add(C), _.push(C));
      }
  }
  const w = new Set(f.map((I) => I.value));
  w.size > 1 && p !== void 0 && l.push(
    it({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...w].join(", ")}); selected highest-priority seedAnchor ${p}.`,
      lockIds: f.map((I) => I.lockId),
      assetIds: f.map((I) => I.assetId)
    })
  );
  const R = new Set(h.map((I) => I.value));
  R.size > 1 && b !== void 0 && l.push(
    it({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...R].join(", ")}); selected highest-priority framingAnchor '${b}'.`,
      lockIds: h.map((I) => I.lockId),
      assetIds: h.map((I) => I.assetId)
    })
  );
  const T = [];
  for (const I of [...d, ...u])
    m.has(I) || (m.add(I), T.push(I));
  const S = [...c.values()].sort((I, v) => v.score !== I.score ? v.score - I.score : v.scopeRank !== I.scopeRank ? v.scopeRank - I.scopeRank : I.order - v.order).map((I) => I.token), A = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? S.slice(0, e.maxTraitTokens) : S, N = E !== void 0 || _.length > 0 ? Object.freeze({
    ...E !== void 0 ? { lutId: E } : {},
    ..._.length > 0 ? { brandHexColors: Object.freeze(_) } : {}
  }) : void 0, $ = zo({
    assetSummaries: s,
    canonicalTraitTokens: A,
    framingAnchor: b,
    paletteLutRef: N,
    seedAnchor: p
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(r),
    visualReferenceLockIds: Object.freeze(o),
    canonicalTraitTokens: Object.freeze(A),
    promptConstraintBlock: $,
    primaryReferenceUris: Object.freeze(T),
    ...p !== void 0 ? { seedAnchor: p } : {},
    ...b !== void 0 ? { framingAnchor: b } : {},
    ...N !== void 0 ? { paletteLutRef: N } : {},
    tier: i,
    warnings: Object.freeze(l)
  });
}
function jo(t, e, n, i = {}) {
  const a = n.trim(), r = i.promptPlacement ?? "prefix", o = t.warnings.map(it), s = t.promptConstraintBlock.length === 0 ? a : a.length === 0 ? t.promptConstraintBlock : r === "suffix" ? `${a}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${a}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, o.push(
    it({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, p = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && o.push(
      it({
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
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: bt(t.paletteLutRef) } : {},
      appliedLockIds: Object.freeze([...t.appliedLockIds]),
      ignoredLockIds: Object.freeze([]),
      referenceImagesApplied: p.length > 0,
      tier: t.tier,
      warnings: Object.freeze(o)
    });
  }
  const d = t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? [...t.visualReferenceLockIds] : t.primaryReferenceUris.length > 0 ? [...t.appliedLockIds] : [], u = new Set(d), m = t.appliedLockIds.filter(
    (l) => !u.has(l)
  );
  return (d.length > 0 || t.primaryReferenceUris.length > 0) && o.push(
    it({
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: bt(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(o)
  });
}
const Ho = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), Go = "builtin.ovs.consistency.reference-pack", qo = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class Xo {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = rt({
      id: e.id ?? Go,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Ho],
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
      throw new j(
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
      throw new j(
        "ABORTED",
        `Reference pack compilation aborted for '${this.manifest.id}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = Fn(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), a = ea(i, {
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
function Wo(t, e) {
  for (const n of e)
    if (qo.test(n.mcpToolName))
      throw new j(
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
function Ko(t) {
  if (t.headlessOnly !== !0)
    throw new j(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = cr.parse(t);
    Wo(e.id, e.toolBindings);
  }
}
function Yo(t) {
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
function vn(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ta(t) {
  return vn(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function Zo(t, e) {
  const n = ta(e) ? e.structuredContent : e;
  if (!vn(n))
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
        const b = f.trim();
        b.length > 0 && !i.has(b.toLowerCase()) && (i.add(b.toLowerCase()), a.push(b));
      }
  }
  const o = /* @__PURE__ */ new Set(), s = [], c = n.enhancedReferenceUris ?? n.primaryReferenceUris;
  if (Array.isArray(c))
    for (const f of c)
      typeof f == "string" && Pn(f) && !o.has(f.trim()) && (o.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    o.has(f) || (o.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = Mi.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
  let p = t.paletteLutRef;
  if (vn(n.paletteLutRef)) {
    const f = n.paletteLutRef, b = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, h = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (E) => typeof E == "string" && E.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (b !== void 0 || h && h.length > 0) && (p = Object.freeze({
      ...b !== void 0 ? { lutId: b } : {},
      ...h && h.length > 0 ? { brandHexColors: Object.freeze([...h]) } : {}
    }));
  }
  return Object.freeze({
    appliedLockIds: t.appliedLockIds,
    ...t.visualReferenceLockIds !== void 0 ? { visualReferenceLockIds: t.visualReferenceLockIds } : {},
    canonicalTraitTokens: Object.freeze(a),
    promptConstraintBlock: d,
    primaryReferenceUris: Object.freeze(s),
    ...u !== void 0 ? { seedAnchor: u } : {},
    ...l !== void 0 ? { framingAnchor: l } : {},
    ...p !== void 0 ? { paletteLutRef: p } : {},
    tier: "external_enhanced",
    warnings: t.warnings
  });
}
class Fc {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new yr(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new Xo(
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
    return Wt(this.registry, e, {
      policy: i,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, i, a) {
    const r = await Wt(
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
      throw new j(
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
      notice: vt
    });
    return Object.freeze({
      capability: e,
      pack: o.output,
      lockResolution: i,
      resolution: s,
      connectorId: r.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: vt,
      fallbackReason: a
    });
  }
  async compile(e) {
    const n = Fn(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Qi(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const i = e.capability ?? Yo(n), a = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, r = await Wt(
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
      throw new j(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `ConsistencyEngine refuses dev_mock_only connector '${r.selectedConnectorId}' for production consistency compilation`,
        {
          connectorId: r.selectedConnectorId,
          retryable: !1
        }
      );
    const o = this.registry.get(r.selectedConnectorId);
    if (!o)
      throw new j(
        "CONNECTOR_NOT_FOUND",
        `Resolved connector '${r.selectedConnectorId}' is no longer registered`,
        { connectorId: r.selectedConnectorId, retryable: !0 }
      );
    if (Ko(o.manifest), r.tier === "builtin_baseline") {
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
        notice: r.notice ?? vt,
        ...r.fallbackReason !== void 0 ? { fallbackReason: r.fallbackReason } : {}
      });
    }
    const s = ea(n, {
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
      if (ta(d.output) && d.output.isError)
        throw new j(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${r.selectedConnectorId}' returned isError=true`,
          { connectorId: r.selectedConnectorId, retryable: !0 }
        );
      const u = Zo(
        s,
        d.output
      );
      return Object.freeze({
        capability: i,
        pack: u,
        lockResolution: n,
        resolution: r,
        connectorId: r.selectedConnectorId,
        tier: "external_enhanced",
        upgradedFromBuiltin: r.upgradedFromBuiltin,
        externalResult: d.output
      });
    } catch (d) {
      if (Ie(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !a.silentBuiltinFallback)
        throw d;
      const u = `External connector '${r.selectedConnectorId}' failed during invocation (${d instanceof Error ? d.message : String(d)}); silently fell back to built-in baseline`;
      return this.invokeBuiltinFallback(
        i,
        e,
        n,
        u
      );
    }
  }
  async compileAndApplyToProvider(e, n, i, a) {
    const r = await this.compile(e), o = jo(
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
const Jo = /* @__PURE__ */ new Set([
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
function ke(t) {
  return JSON.parse(JSON.stringify(t));
}
function dt(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function at(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: dt(t.startTime),
    duration: dt(t.duration)
  };
}
function Qo(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (Jo.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const i = n[1], a = Number.parseInt(i.slice(0, 2), 16), r = Number.parseInt(i.slice(2, 4), 16), o = Number.parseInt(i.slice(4, 6), 16);
  return a > 210 && r > 210 && o > 210 ? "WHITE" : a < 45 && r < 45 && o < 45 ? "BLACK" : a >= 200 && r >= 160 && o < 100 ? "YELLOW" : a >= 200 && r >= 90 && r < 160 && o < 90 ? "ORANGE" : a >= 180 && r < 110 && o < 110 ? "RED" : a >= 180 && o >= 160 && r < 130 ? "MAGENTA" : o >= 160 && a >= 120 && r < 160 ? "PURPLE" : r >= 160 && o >= 160 && a < 140 ? "CYAN" : r >= 150 && a < 140 && o < 160 ? "GREEN" : o >= 160 && a < 120 ? "BLUE" : "PINK";
}
function si(t, e) {
  const n = t.availableRange ? at(t.availableRange) : null, i = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (i.mimeType = t.mimeType), t.metadata !== void 0 && (i.mediaMetadata = ke(t.metadata)), t.kind === "missing" ? {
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
function na(t) {
  const e = t.duration ?? W(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = ke(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: Qo(t.color),
    marked_range: at(ie(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function es(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: at(
      ie(t.time, W(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: ke(t)
      }
    }
  };
}
function ts(t, e) {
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
function ns(t) {
  return t === "audio" ? "Audio" : "Video";
}
function is(t, e, n, i, a) {
  const r = si(t.mediaRef, t.name), o = {
    DEFAULT_MEDIA: r
  }, s = i.includeTakeCandidates ? t.takes.map((p) => ke(p)) : t.takes.filter((p) => p.id === t.activeTakeId).map((p) => ke(p));
  for (const p of s)
    o[p.id] = si(p.mediaRef, p.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = ts(c, n), u = [];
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
  if (i.includeMarkers) {
    for (const p of t.markers)
      m.push(na(p));
    for (const p of t.beatMarkers)
      m.push(es(p));
  }
  const l = {
    clipId: t.id,
    timelineStart: dt(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((p) => ({
      ...ke(p),
      range: at(p.range)
    })),
    beatMarkers: t.beatMarkers.map((p) => ({
      ...ke(p),
      time: dt(p.time)
    }))
  };
  return a && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = ke(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = ke(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: at(t.sourceRange),
    media_reference: r,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: o,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function as(t, e, n, i, a, r) {
  const o = t.clips.map((m, l) => ({ clip: m, index: l }));
  o.sort((m, l) => {
    const p = K(m.clip.timelineStart, l.clip.timelineStart);
    return p !== 0 ? p : m.index - l.index;
  });
  const s = [];
  let c = W(0, e);
  for (const { clip: m } of o) {
    const l = K(m.timelineStart, c);
    let p = !1;
    if (l > 0) {
      const b = fe(m.timelineStart, c);
      b.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: at(
          ie(W(0, b.rate), b)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: dt(c)
          }
        }
      });
    } else l < 0 && (p = !0, r.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      is(m, n, i, a, p)
    );
    const f = he(
      ie(m.timelineStart, m.sourceRange.duration)
    );
    K(f, c) > 0 && (c = f);
  }
  const d = a.includeMarkers ? t.markers.map((m) => na(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = ke(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: ns(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function Uc(t, e = {}) {
  const n = Vt.parse(t), i = xa.parse({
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
      as(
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
  })), u = {
    schemaVersion: n.schemaVersion,
    otioExportVersion: i.schemaVersion,
    projectId: n.id,
    projectRevision: n.revision,
    settings: ke(n.settings),
    playhead: dt(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: ke(n.nodeGraphs),
    luts: d,
    generationBatches: i.includeTakeCandidates ? ke(n.generationBatches) : [],
    exportManifests: ke(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = at(e.range));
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
  }, l = i.prettyPrint ? JSON.stringify(m, null, 2) : JSON.stringify(m);
  return { document: m, json: l, warnings: r };
}
function Ee(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function yn(t, e, n) {
  if (!Ee(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function Ut(t, e, n, i) {
  if (!Ee(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return i.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const a = yn(
    t.start_time,
    `${e}.start_time`,
    i
  ), r = yn(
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
function ci(t, e, n) {
  if (!Ee(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && Ut(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function li(t, e, n) {
  if (!Ee(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), Ut(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function zc(t) {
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
  if (!Ee(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  }), n.global_start_time !== null && n.global_start_time !== void 0 && yn(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!Ee(c) || c.OTIO_SCHEMA !== "Stack.1")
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
    i = d.length, d.forEach((u, m) => {
      const l = `$.tracks.children[${m}]`;
      if (!Ee(u) || u.OTIO_SCHEMA !== "Track.1") {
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
      const p = Ee(u.metadata) ? u.metadata.ovs : void 0;
      if (Ee(p) && p.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, b) => {
        o += 1, li(f, `${l}.markers[${b}]`, e);
      }), !Array.isArray(u.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${l}.children`,
          message: `Track.1 children must be an array at ${l}`
        });
        return;
      }
      u.children.forEach((f, b) => {
        const h = `${l}.children[${b}]`;
        if (!Ee(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: h,
            message: `Expected Clip.2 or Gap.1 object at ${h}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (a += 1, Ut(
            f.source_range,
            `${h}.source_range`,
            !0,
            e
          ), ci(
            f.media_reference,
            `${h}.media_reference`,
            e
          ), Ee(f.media_references))
            for (const [E, _] of Object.entries(f.media_references))
              ci(
                _,
                `${h}.media_references.${E}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((E, _) => {
            o += 1, li(E, `${h}.markers[${_}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (r += 1, Ut(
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
      trackCount: i,
      clipCount: a,
      gapCount: r,
      markerCount: o,
      hasTakeCandidateTracks: s
    }
  };
}
function zt(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function B(t, e) {
  return `${t}="${zt(e)}"`;
}
function ae(t) {
  const e = Pe(t.rate), n = BigInt(t.value) * e.den, i = e.num;
  return `${n.toString()}/${i.toString()}s`;
}
function rs(t) {
  const e = Pe(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function os(t, e, n) {
  const i = Pe(n), a = i.den === 1n ? i.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${a}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${a}` : t === 1280 && e === 720 ? `FFVideoFormat720p${a}` : `FFVideoFormat${t}x${e}p${a}`;
}
function ss(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function cs(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function ls(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const i = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${i}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${i}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function di(t, e, n) {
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
            const s = n.get(o.params.lutId), c = s ? s.title : o.params.lutId, d = Math.round(o.params.intensity * 100), u = `luts/${o.params.lutId}.cube`;
            a.push(`LUT: ${c} (${u} @ ${d}%)`), i.push({
              key: "com.ovs.lutSidecar",
              value: `${u};intensity=${o.params.intensity.toFixed(2)}`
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
function yt(t, e, n) {
  const i = fe(n, e);
  return Re(t, i);
}
function en(t, e, n, i, a, r) {
  const o = [], s = W(1, a);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = yt(
      n,
      i,
      c.time
    ), m = [
      B("start", ae(u)),
      B("duration", ae(d)),
      B("value", c.name)
    ];
    c.note && m.push(B("note", c.note)), o.push(`${r}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = yt(
      n,
      i,
      c.time
    ), m = [
      B("start", ae(u)),
      B("duration", ae(s)),
      B("value", d),
      B("note", `strength=${c.strength.toFixed(2)}`)
    ];
    o.push(`${r}<marker ${m.join(" ")}/>`);
  }
  return { lines: o, count: o.length };
}
function ds(t, e, n, i, a) {
  const r = t.style?.fontSize ?? 24, o = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = W(0, t.range.startTime.rate), d = [
    B("lane", String(n)),
    B("name", t.id),
    B("offset", ae(e)),
    B("duration", ae(t.range.duration)),
    B("start", ae(c)),
    B("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${a}<caption ${d.join(" ")}>`,
    `${a}  <text><text-style ${B("ref", i)}>${zt(s)}</text-style></text>`,
    `${a}  <text-style-def ${B("id", i)}>`,
    `${a}    <text-style font="Helvetica" ${B("fontSize", String(r))} ${B("fontColor", o)}/>`,
    `${a}  </text-style-def>`,
    `${a}</caption>`
  ].join(`
`);
}
function tn(t, e) {
  for (const n of t)
    if (K(e, n.start) >= 0 && K(e, n.end) < 0)
      return n;
  return t[0];
}
function us(t, e) {
  let n = W(0, e);
  for (const i of t)
    if (i.kind !== "take-candidates")
      for (const a of i.clips) {
        const r = he(
          ie(a.timelineStart, a.sourceRange.duration)
        );
        K(r, n) > 0 && (n = r);
        for (const o of a.subtitleCues) {
          const s = he(o.range);
          K(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Bc(t, e = {}) {
  const n = Vt.parse(t), i = _a.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), a = [], r = n.settings.fps, o = new Map(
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
      for (const F of C.takes)
        (F.status !== "active" || F.id !== C.activeTakeId) && (l += 1);
    y.kind === "video" ? c.push(y) : y.kind === "audio" ? d.push(y) : y.kind === "subtitle" && u.push(y);
  }
  let p = 2;
  const f = "r1", b = /* @__PURE__ */ new Map(), h = (y, C, F) => {
    const U = ls(
      y.mediaRef.uri,
      i.mediaPathMode,
      e.mediaRootDir
    ), D = `${U}|${C ? "V" : ""}${F ? "A" : ""}`, z = b.get(D);
    if (z)
      return z.id;
    const X = `r${p++}`, H = y.mediaRef.availableRange ?? y.sourceRange, q = [
      B("id", X),
      B("name", y.name),
      B("uid", `ovs-${n.id}-${y.id}`),
      B("start", ae(H.startTime)),
      B("duration", ae(H.duration)),
      B("hasVideo", C ? "1" : "0"),
      B("hasAudio", F ? "1" : "0")
    ];
    C && q.push(B("format", f)), F && (q.push(B("audioSources", "1")), q.push(B("audioChannels", "2")), q.push(
      B("audioRate", String(n.settings.sampleRate))
    ));
    const J = [
      `    <asset ${q.join(" ")}>`,
      `      <media-rep kind="original-media" ${B("src", U)}/>`,
      "    </asset>"
    ].join(`
`);
    return b.set(D, { id: X, xml: J }), X;
  }, E = [
    ...c,
    ...d,
    ...u
  ], _ = us(E, r), g = _.value > 0 ? _ : W(Math.max(1, Math.round(r)), r), k = [];
  let w = 0, R = 0, T = 0, S = 0, A = 0;
  const N = c[0];
  if (N && N.clips.length > 0) {
    const y = [...N.clips].sort(
      (F, U) => K(F.timelineStart, U.timelineStart)
    );
    let C = W(0, r);
    for (const F of y) {
      if (K(F.timelineStart, C) > 0) {
        const z = fe(F.timelineStart, C);
        z.value > 0 && (w += 1, k.push({
          kind: "gap",
          start: C,
          end: F.timelineStart,
          duration: z,
          mediaStart: W(0, r),
          attachedLines: []
        }));
      }
      const U = h(F, !0, !1), D = he(
        ie(F.timelineStart, F.sourceRange.duration)
      );
      R += 1, k.push({
        kind: "clip",
        start: F.timelineStart,
        end: D,
        duration: F.sourceRange.duration,
        mediaStart: F.sourceRange.startTime,
        clip: F,
        assetId: U,
        attachedLines: []
      }), K(D, C) > 0 && (C = D);
    }
    if (K(g, C) > 0) {
      const F = fe(g, C);
      F.value > 0 && (w += 1, k.push({
        kind: "gap",
        start: C,
        end: g,
        duration: F,
        mediaStart: W(0, r),
        attachedLines: []
      }));
    }
  } else
    w += 1, k.push({
      kind: "gap",
      start: W(0, r),
      end: g,
      duration: g,
      mediaStart: W(0, r),
      attachedLines: []
    });
  if (c.slice(1).forEach((y, C) => {
    const F = C + 1, U = [...y.clips].sort(
      (D, z) => K(D.timelineStart, z.timelineStart)
    );
    for (const D of U) {
      const z = h(D, !0, !1);
      R += 1;
      const X = tn(k, D.timelineStart), H = yt(
        X.mediaStart,
        X.start,
        D.timelineStart
      ), q = [
        B("ref", z),
        B("lane", String(F)),
        B("offset", ae(H)),
        B("name", D.name),
        B("start", ae(D.sourceRange.startTime)),
        B("duration", ae(D.sourceRange.duration)),
        B("tcFormat", "NDF")
      ];
      (!D.enabled || y.muted) && q.push(B("enabled", "0"));
      const { note: J, metadataEntries: ne } = di(D, o, s), oe = en(
        D.markers,
        D.beatMarkers,
        D.sourceRange.startTime,
        D.timelineStart,
        r,
        "                "
      );
      S += oe.count;
      const Y = [];
      if (J && Y.push(`                <note>${zt(J)}</note>`), Y.push(...oe.lines), ne.length > 0) {
        Y.push("                <metadata>");
        for (const re of ne)
          Y.push(
            `                  <md ${B("key", re.key)} ${B("value", re.value)}/>`
          );
        Y.push("                </metadata>");
      }
      Y.length === 0 ? X.attachedLines.push(`              <asset-clip ${q.join(" ")}/>`) : X.attachedLines.push(
        [
          `              <asset-clip ${q.join(" ")}>`,
          ...Y,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((y, C) => {
    const F = -(C + 1), U = `music.A${C + 1}`, D = [...y.clips].sort(
      (z, X) => K(z.timelineStart, X.timelineStart)
    );
    for (const z of D) {
      const X = h(z, !1, !0);
      T += 1;
      const H = tn(k, z.timelineStart), q = yt(
        H.mediaStart,
        H.start,
        z.timelineStart
      ), J = [
        B("ref", X),
        B("lane", String(F)),
        B("offset", ae(q)),
        B("name", z.name),
        B("start", ae(z.sourceRange.startTime)),
        B("duration", ae(z.sourceRange.duration)),
        B("audioRole", U),
        B("tcFormat", "NDF")
      ];
      (!z.enabled || y.muted) && J.push(B("enabled", "0"));
      const ne = en(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        r,
        "                "
      );
      S += ne.count, ne.lines.length === 0 ? H.attachedLines.push(`              <asset-clip ${J.join(" ")}/>`) : H.attachedLines.push(
        [
          `              <asset-clip ${J.join(" ")}>`,
          ...ne.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), i.includeSubtitles) {
    let y = 1;
    const C = Math.max(1, c.length);
    u.forEach((F, U) => {
      if (F.muted) {
        a.push(`Muted subtitle track "${F.id}" omitted from captions.`);
        return;
      }
      const D = C + U;
      for (const z of F.clips)
        if (z.enabled)
          for (const X of z.subtitleCues) {
            A += 1;
            const H = tn(k, X.range.startTime), q = yt(
              H.mediaStart,
              H.start,
              X.range.startTime
            ), J = `ts${y++}`;
            H.attachedLines.push(
              ds(X, q, D, J, "              ")
            );
          }
    });
  }
  const $ = [];
  for (const y of k) {
    if (y.kind === "gap") {
      const H = [
        B("name", "Gap"),
        B("offset", ae(y.start)),
        B("duration", ae(y.duration)),
        B("start", ae(y.mediaStart))
      ];
      y.attachedLines.length === 0 ? $.push(`            <gap ${H.join(" ")}/>`) : $.push(
        [
          `            <gap ${H.join(" ")}>`,
          ...y.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const C = y.clip, F = [
      B("ref", y.assetId),
      B("offset", ae(C.timelineStart)),
      B("name", C.name),
      B("start", ae(C.sourceRange.startTime)),
      B("duration", ae(C.sourceRange.duration)),
      B("tcFormat", "NDF")
    ];
    (!C.enabled || N?.muted) && F.push(B("enabled", "0"));
    const { note: U, metadataEntries: D } = di(C, o, s), z = en(
      C.markers,
      C.beatMarkers,
      C.sourceRange.startTime,
      C.timelineStart,
      r,
      "              "
    );
    S += z.count;
    const X = [];
    if (U && X.push(`              <note>${zt(U)}</note>`), X.push(...y.attachedLines), X.push(...z.lines), D.length > 0) {
      X.push("              <metadata>");
      for (const H of D)
        X.push(
          `                <md ${B("key", H.key)} ${B("value", H.value)}/>`
        );
      X.push("              </metadata>");
    }
    X.length === 0 ? $.push(`            <asset-clip ${F.join(" ")}/>`) : $.push(
      [
        `            <asset-clip ${F.join(" ")}>`,
        ...X,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const v = [
    `    <format ${[
      B("id", f),
      B(
        "name",
        os(
          n.settings.width,
          n.settings.height,
          r
        )
      ),
      B("frameDuration", rs(r)),
      B("width", String(n.settings.width)),
      B("height", String(n.settings.height)),
      B(
        "colorSpace",
        ss(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...b.values()].map((y) => y.xml)
  ], L = e.eventName ?? (i.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), O = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, M = [
    B("format", f),
    B("duration", ae(g)),
    B("tcStart", ae(W(0, r))),
    B("tcFormat", "NDF"),
    B("audioLayout", "stereo"),
    B("audioRate", cs(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${B("version", i.version)}>`,
      "  <resources>",
      ...v,
      "  </resources>",
      `  <library ${B("location", O)}>`,
      `    <event ${B("name", L)}>`,
      `      <project ${B("name", n.name)}>`,
      `        <sequence ${M.join(" ")}>`,
      "          <spine>",
      ...$,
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
      resourceCount: 1 + b.size,
      committedVideoClips: R,
      committedAudioClips: T,
      subtitleCues: A,
      gapCount: w,
      markerCount: S,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: l
    },
    warnings: a
  };
}
const ms = /^(-?\d+)(?:\/([1-9]\d*))?s$/, fs = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function ps(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function ia(t, e, n) {
  for (let i = 0; i < t.length; i++)
    if (t[i] === "&" && !fs.test(t.slice(i))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function hs(t, e, n) {
  const i = {}, a = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let r = "", o = a.exec(t);
  for (; o !== null; ) {
    const d = o[1], u = o[2];
    d in i && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), ia(u, `${e}/@${d}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), i[d] = ps(u), r += o[0], o = a.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = r.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), i;
}
function pt(t, e, n, i, a, r) {
  if (t === void 0) return;
  const o = ms.exec(t);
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
function Vc(t, e) {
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
    const g = d[1], k = d[2];
    if (k !== void 0)
      k.trim().length > 0 && ia(k, `/${a.join("/")}`, n);
    else if (g !== void 0 && !(g.startsWith("<?") || g.startsWith("<!DOCTYPE") || g.startsWith("<!--")))
      if (g.startsWith("</")) {
        const w = g.slice(2, -1).trim(), R = a.pop();
        R !== w && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...a, R ?? ""].join("/")}`,
          message: `Mismatched closing tag </${w}>; expected </${R ?? "EOF"}>`
        });
      } else {
        const w = g.endsWith("/>"), R = g.slice(1, w ? -2 : -1).trim(), T = R.search(/\s/), S = T === -1 ? R : R.slice(0, T), A = T === -1 ? "" : R.slice(T + 1), N = a[a.length - 1] ?? null, $ = `/${[...a, S].join("/")}`, I = hs(A, $, n), v = {
          tagName: S,
          attrs: I,
          parentTag: N,
          insideResources: a.includes("resources"),
          insideSpine: a.includes("spine"),
          path: $
        };
        a.length === 0 && (o !== null && n.push({
          code: "INVALID_ROOT",
          path: $,
          message: "FCPXML document must have exactly one root element"
        }), o = v), r.push(v), w || a.push(S);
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
  const u = ["resources", "library", "event", "project", "sequence", "spine"];
  for (const g of u)
    r.some((k) => k.tagName === g) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${g}`,
      message: `Missing required FCPXML element <${g}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let f = 0, b = 0, h = 0, E = 0, _ = 0;
  for (const g of r) {
    if (g.insideResources && (g.tagName === "format" || g.tagName === "asset" || g.tagName === "effect")) {
      const k = g.attrs.id;
      k ? m.has(k) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${g.path}/@id`,
        message: `Duplicate resource id "${k}" in <resources>`
      }) : (m.add(k), g.tagName === "format" && l.add(k), g.tagName === "asset" && p.add(k)) : n.push({
        code: "MALFORMED_XML",
        path: g.path,
        message: `Resource <${g.tagName}> is missing required id attribute`
      });
    }
    g.parentTag === "spine" && (f += 1), g.tagName === "asset-clip" && (b += 1), g.tagName === "gap" && (h += 1), g.tagName === "marker" && (E += 1), g.tagName === "caption" && (_ += 1), pt(
      g.attrs.frameDuration,
      "frameDuration",
      g.path,
      !1,
      !0,
      n
    ), pt(
      g.attrs.duration,
      "duration",
      g.path,
      !1,
      g.tagName === "asset-clip" || g.tagName === "gap" || g.tagName === "caption",
      n
    ), pt(
      g.attrs.offset,
      "offset",
      g.path,
      !1,
      !1,
      n
    ), pt(
      g.attrs.start,
      "start",
      g.path,
      !0,
      !1,
      n
    ), pt(
      g.attrs.tcStart,
      "tcStart",
      g.path,
      !1,
      !1,
      n
    );
    for (const [k, w] of Object.entries(g.attrs))
      (g.insideSpine || g.insideResources) && w.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${g.path}/@${k}`,
        message: `Forbidden take-candidates attribute value "${w}" leaked into FCPXML`
      });
  }
  for (const g of r) {
    if (g.tagName === "asset-clip") {
      const k = g.attrs.ref;
      (!k || !p.has(k)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@ref`,
        message: `<asset-clip ref="${String(k)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (g.tagName === "sequence" || g.tagName === "asset") {
      const k = g.attrs.format;
      k && !l.has(k) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@format`,
        message: `<${g.tagName} format="${k}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set();
    for (const S of e.tracks)
      if (S.kind !== "take-candidates")
        for (const A of S.clips)
          g.add(A.id), k.add(A.mediaRef.uri);
    const w = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    for (const S of e.tracks)
      if (S.kind === "take-candidates")
        for (const A of S.clips) {
          g.has(A.id) || w.add(A.id), k.has(A.mediaRef.uri) || R.add(A.mediaRef.uri);
          for (const N of A.takes)
            k.has(N.mediaRef.uri) || R.add(N.mediaRef.uri);
        }
      else
        for (const A of S.clips)
          for (const N of A.takes)
            (N.status !== "active" || N.id !== A.activeTakeId) && !k.has(N.mediaRef.uri) && R.add(N.mediaRef.uri);
    const T = [...R].map(
      (S) => S.startsWith("ovs://") ? S.slice(6) : S
    );
    for (const S of r) {
      if (!S.insideSpine && !S.insideResources) continue;
      const A = S.attrs.uid ?? "", N = S.attrs.src ?? "", $ = S.attrs.value ?? "";
      for (const I of w)
        (A.endsWith(`-${I}`) || $ === I) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: S.path,
          message: `Unadopted take-candidate clip "${I}" leaked into FCPXML ${S.tagName}`
        });
      for (const I of T)
        I.length > 0 && N.includes(I) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${S.path}/@src`,
          message: `Unadopted candidate media "${I}" leaked into FCPXML <resources>`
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
      gapCount: h,
      markerCount: E,
      captionCount: _
    }
  };
}
const gs = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    xi.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function bs(t) {
  const n = Si(t).ffmpegXfadeName;
  if (!gs.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function vs(t) {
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
function ys(t) {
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
function ks(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function Is(t) {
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
function Ms(t) {
  const e = Pe(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function Be(t) {
  const e = Math.max(0.04, t);
  return Number(e.toFixed(6)).toString();
}
function an(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function xs(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function _s(t, e, n) {
  let i;
  if (e)
    i = Je(e.duration);
  else {
    let a = W(0, t.settings.fps);
    for (const r of t.tracks)
      if (r.kind !== "take-candidates")
        for (const o of r.clips) {
          const s = he(
            ie(o.timelineStart, o.sourceRange.duration)
          );
          K(s, a) > 0 && (a = s);
        }
    i = a.value > 0 ? Je(a) : 1;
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
function Ss(t, e, n) {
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
function ws(t, e) {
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
function jc(t, e = {}) {
  const n = Vt.parse(t), i = e.videoCodec ?? "h264_videotoolbox", a = e.container ?? (i === "prores_ks" ? "mov" : "mp4"), r = a;
  return _i.parse({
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
function Hc(t, e, n) {
  const i = Vt.parse(t), a = _i.parse(e), r = ys(n.outputDir), o = vs(a.outputFileName), s = ks(r, o), c = [];
  a.videoCodec === "prores_ks" && a.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${a.container}").`
  ), a.container === "mp4" && a.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: u } = Ss(
    a,
    n,
    c
  ), m = _s(
    i,
    n.range,
    n.maxDurationSeconds
  ), l = Be(m), p = Ms(a.fps), f = i.settings.sampleRate, b = n.mediaPathMap ?? {}, h = n.syntheticPattern ?? "testsrc2", E = i.tracks.find((x) => x.kind === "video"), _ = E ? [...E.clips].filter((x) => x.enabled).sort((x, y) => K(x.timelineStart, y.timelineStart)) : [], g = i.tracks.filter((x) => x.kind === "audio" && !x.muted).flatMap((x) => x.clips.filter((y) => y.enabled)), k = (x) => {
    if (x.mediaRef.kind === "missing") return null;
    const y = b[x.mediaRef.uri];
    if (y && y.trim().length > 0)
      return nn(y.trim());
    const C = Is(x.mediaRef.uri);
    return C ? nn(C) : x.mediaRef.uri.startsWith("/") ? nn(x.mediaRef.uri) : null;
  }, w = _.map((x) => ({
    clip: x,
    localPath: k(x)
  })), R = w.length > 0 && w.every((x) => x.localPath !== null), T = g.length > 0 ? k(g[0]) : null, S = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? S.push("-y") : S.push("-n");
  const A = [], N = [];
  let $ = m, I = !1, v, L;
  const O = [];
  if (R) {
    let x = 0;
    const y = [];
    let C = W(0, i.settings.fps);
    for (const { clip: H, localPath: q } of w) {
      if (K(H.timelineStart, C) > 0) {
        const Oe = fe(H.timelineStart, C), se = Math.max(0.04, Je(Oe)), _e = Be(se), Ge = `vgap${y.length}`;
        O.push(
          `color=c=black:s=${a.width}x${a.height}:r=${p}:d=${_e},setpts=PTS-STARTPTS,fps=${p},setsar=1,format=${d}[${Ge}]`
        ), y.push({ label: `[${Ge}]`, durationSec: se });
      }
      const J = Je(H.sourceRange.startTime), ne = Math.max(
        0.04,
        Je(H.sourceRange.duration)
      ), oe = Be(ne);
      J > 0 && S.push("-ss", an(J)), S.push("-t", oe, "-i", q), A.push({
        kind: "local-file",
        sourceUri: H.mediaRef.uri,
        resolvedInput: q,
        clipId: H.id
      });
      const Y = `vseg${x}`;
      O.push(
        `[${x}:v]scale=${a.width}:${a.height}:force_original_aspect_ratio=decrease,pad=${a.width}:${a.height}:(ow-iw)/2:(oh-ih)/2,setpts=PTS-STARTPTS,fps=${p},setsar=1,format=${d}[${Y}]`
      ), y.push({
        label: `[${Y}]`,
        durationSec: ne,
        clip: H,
        inputIndex: x,
        localPath: q
      }), x += 1;
      const re = he(
        ie(H.timelineStart, H.sourceRange.duration)
      );
      K(re, C) > 0 && (C = re);
    }
    const F = (H, q) => !H.clip || !q.clip ? null : H.clip.transitionOut ?? q.clip.transitionIn ?? null, U = [];
    let D = !1, z = y[0]?.durationSec ?? $;
    for (let H = 0; H < y.length - 1; H++) {
      const q = y[H], J = y[H + 1], ne = F(q, J);
      if (ne && q.clip && J.clip) {
        D = !0;
        const oe = Math.min(q.durationSec, J.durationSec) * 0.5, Y = ne.durationSec, re = Math.max(0.04, Math.min(Y, oe)), Oe = Y > oe + 1e-6;
        Oe && c.push(
          `Clamped transition "${ne.presetId}" between "${q.clip.id}" and "${J.clip.id}" from ${Y.toFixed(3)}s to ${re.toFixed(3)}s (<= 50% of shorter clip).`
        );
        const se = Math.max(0, z - re);
        if (!Number.isFinite(se) || se < 0)
          throw new Error(
            `Invalid xfade offset (${String(se)}) between "${q.clip.id}" and "${J.clip.id}"`
          );
        const _e = {
          fromClipId: q.clip.id,
          toClipId: J.clip.id,
          presetId: ne.presetId,
          ffmpegXfadeName: bs(ne.presetId),
          requestedDurationSec: Y,
          durationSec: Number(re.toFixed(6)),
          offsetSec: Number(se.toFixed(6)),
          clamped: Oe
        };
        N.push(_e), U.push(_e), z = Math.max(0.04, z + J.durationSec - re);
      } else
        U.push(null), z += J.durationSec;
    }
    if (y.length === 1)
      v = y[0].label;
    else if (!D)
      O.push(
        `${y.map((H) => H.label).join("")}concat=n=${y.length}:v=1:a=0[vout]`
      ), v = "[vout]";
    else {
      let H = y[0].label;
      for (let q = 0; q < U.length; q++) {
        const J = y[q + 1].label, oe = q === U.length - 1 ? "[vout]" : `[vxf${q}]`, Y = U[q];
        Y ? O.push(
          `${H}${J}xfade=transition=${Y.ffmpegXfadeName}:duration=${Be(Y.durationSec)}:offset=${an(Y.offsetSec)}${oe}`
        ) : O.push(
          `${H}${J}concat=n=2:v=1:a=0${oe}`
        ), H = oe;
      }
      v = "[vout]", $ = n.maxDurationSeconds !== void 0 ? Math.max(0.04, Math.min(z, n.maxDurationSeconds)) : Math.max(0.04, z);
    }
    const X = Be($);
    if (D && y.length > 1) {
      const H = g.map((Y) => ({
        clip: Y,
        localPath: k(Y)
      })), q = [], J = H.length === w.length && H.every((Y) => Y.localPath !== null);
      let ne = 0;
      for (let Y = 0; Y < y.length; Y++) {
        const re = y[Y], Oe = `aseg${Y}`;
        if (re.clip && J) {
          const se = H[ne];
          if (ne += 1, re.inputIndex !== void 0 && re.localPath === se.localPath)
            O.push(
              `[${re.inputIndex}:a]aresample=${f},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${Oe}]`
            );
          else {
            const _e = x, Ge = Je(se.clip.sourceRange.startTime), ha = Be(re.durationSec);
            Ge > 0 && S.push("-ss", an(Ge)), S.push("-t", ha, "-i", se.localPath), A.push({
              kind: "local-file",
              sourceUri: se.clip.mediaRef.uri,
              resolvedInput: se.localPath,
              clipId: se.clip.id
            }), O.push(
              `[${_e}:a]aresample=${f},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${Oe}]`
            ), x += 1;
          }
        } else {
          I = !0;
          const se = x, _e = Be(re.durationSec), Ge = g.length > 0 && re.clip ? `sine=frequency=${440 + Y * 110}:sample_rate=${f}:duration=${_e}` : `anullsrc=channel_layout=stereo:sample_rate=${f}:duration=${_e}`;
          S.push("-f", "lavfi", "-i", Ge), A.push({
            kind: "synthetic-audio",
            sourceUri: re.clip?.mediaRef.uri ?? "ovs://audio/silence",
            resolvedInput: Ge
          }), O.push(
            `[${se}:a]aresample=${f},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${Oe}]`
          ), x += 1;
        }
        q.push(`[${Oe}]`);
      }
      let oe = q[0];
      for (let Y = 0; Y < U.length; Y++) {
        const re = q[Y + 1], se = Y === U.length - 1 ? "[aout]" : `[axf${Y}]`, _e = U[Y];
        _e ? O.push(
          `${oe}${re}acrossfade=d=${Be(_e.durationSec)}:c1=tri:c2=tri${se}`
        ) : O.push(
          `${oe}${re}concat=n=2:v=0:a=1${se}`
        ), oe = se;
      }
      L = "[aout]";
    } else if (T) {
      const H = x;
      S.push("-t", X, "-i", T), A.push({
        kind: "local-file",
        sourceUri: g[0].mediaRef.uri,
        resolvedInput: T,
        clipId: g[0].id
      }), L = `${H}:a:0`;
    } else {
      I = !0;
      const H = x, q = g.length > 0 ? `sine=frequency=440:sample_rate=${f}:duration=${X}` : `anullsrc=channel_layout=stereo:sample_rate=${f}:duration=${X}`;
      S.push("-f", "lavfi", "-i", q), A.push({
        kind: "synthetic-audio",
        sourceUri: g[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: q
      }), L = `${H}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    I = !0;
    const x = `${h}=size=${a.width}x${a.height}:rate=${p}:duration=${l}`;
    if (S.push("-f", "lavfi", "-i", x), A.push({
      kind: "synthetic-video",
      sourceUri: _[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: x
    }), T)
      S.push("-t", l, "-i", T), A.push({
        kind: "local-file",
        sourceUri: g[0].mediaRef.uri,
        resolvedInput: T,
        clipId: g[0].id
      }), L = "1:a:0";
    else {
      const y = g.length > 0 ? `sine=frequency=440:sample_rate=${f}:duration=${l}` : `anullsrc=channel_layout=stereo:sample_rate=${f}:duration=${l}`;
      S.push("-f", "lavfi", "-i", y), A.push({
        kind: "synthetic-audio",
        sourceUri: g[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: y
      }), L = "1:a:0";
    }
    u === "straight" ? (O.push(`[0:v]format=${d}[vout]`), v = "[vout]") : v = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${h}" fallback.`
    );
  }
  if (O.length > 0 && S.push("-filter_complex", O.join(";")), S.push("-map", v, "-map", L), S.push("-t", Be($)), S.push("-r", p), a.videoCodec === "h264_videotoolbox")
    S.push(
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
    S.push(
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
    ), u === "straight" && S.push("-alpha_quality", "0.75");
  else if (a.videoCodec === "libx264")
    S.push(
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
    const x = n.proresProfile ?? (u === "straight" ? 4 : 3);
    S.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(x),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && S.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  ws(S, i.settings.colorSpace), a.audioCodec === "aac" ? S.push("-c:a", "aac", "-b:a", "192k", "-ar", String(f), "-ac", "2") : S.push("-c:a", "pcm_s16le", "-ar", String(f), "-ac", "2"), (a.container === "mp4" || a.container === "mov") && S.push("-movflags", "+faststart"), S.push("-shortest", s);
  const M = [
    "ffmpeg",
    ...S.map(xs)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: S,
    outputDir: r,
    outputPath: s,
    container: a.container,
    videoCodec: a.videoCodec,
    audioCodec: a.audioCodec,
    pixelFormat: d,
    alphaMode: u,
    width: a.width,
    height: a.height,
    fps: a.fps,
    durationSeconds: $,
    usesSyntheticFallback: I,
    inputs: A,
    plannedTransitions: N,
    warnings: c,
    displayCommand: M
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
const aa = 4;
function Ts(t, e) {
  const n = Pe(t), i = Pe(e);
  return n.num === i.num && n.den === i.den;
}
function kn(t, e) {
  return Ts(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function ra(t, e = {}) {
  const n = t.settings.fps, i = [];
  for (const a of t.tracks)
    if (a.kind === "audio") {
      for (const r of a.markers)
        if (r.kind === "beat" && r.beat) {
          const o = kn(r.time, n);
          o.value >= 0 && i.push({
            marker: Z(r.beat),
            timelineTime: o,
            trackId: a.id,
            clipId: null
          });
        }
      for (const r of a.clips) {
        if (!r.enabled || r.id === e.excludeClipId) continue;
        const o = kn(r.sourceRange.duration, n);
        for (const s of r.beatMarkers) {
          if (s.time.value < 0 || K(s.time, o) > 0) continue;
          const c = Re(r.timelineStart, s.time, n);
          c.value >= 0 && i.push({
            marker: Z(s),
            timelineTime: c,
            trackId: a.id,
            clipId: r.id
          });
        }
      }
    }
  return i.sort((a, r) => a.timelineTime.value !== r.timelineTime.value ? a.timelineTime.value - r.timelineTime.value : a.marker.isDownbeat !== r.marker.isDownbeat ? a.marker.isDownbeat ? -1 : 1 : a.marker.strength !== r.marker.strength ? r.marker.strength - a.marker.strength : a.marker.id.localeCompare(r.marker.id)), i;
}
function As(t, e, n = aa, i = {}) {
  const a = jt.safeParse(e);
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
  const r = t.settings.fps, o = kn(a.data, r), s = ra(t, i);
  let c = null;
  for (const d of s) {
    const u = Math.abs(d.timelineTime.value - o.value);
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
    time: o,
    marker: null,
    trackId: null,
    clipId: null,
    distanceFrames: null
  };
}
const Es = 1024, Cs = 512, Rs = 250, Os = 1.5, Ns = 4, In = 32768, ui = In * In, kt = 1e-4;
function ht() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function $s(t, e, n, i) {
  let a = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > a && (a = u);
  }
  const r = a * 0.25, o = i ? kt * In : kt, s = r > o ? r : o;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function Ls(t, e) {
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
  const i = Math.floor(n.length / 2), a = n.length % 2 === 1 ? n[i] : (n[i - 1] + n[i]) / 2, r = a * 0.85, o = a * 1.15;
  let s = 0, c = 0;
  for (let u = 0; u < n.length; u += 1) {
    const m = n[u];
    m >= r && m <= o && (s += m, c += 1);
  }
  const d = c > 0 ? s / c : a;
  return !Number.isFinite(d) || d <= 0 ? 0 : Math.round(60 / d * 100) / 100;
}
function Ds(t, e) {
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
function Ps(t) {
  const e = ht();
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
  const n = t.frameSize ?? Es, i = t.hopSize ?? Cs, a = t.minBeatIntervalMs ?? Rs, r = t.thresholdMultiplier ?? Os, o = t.beatsPerBar ?? Ns, s = t.idPrefix?.trim() || "beat";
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
  const c = t.samples, d = c.length, u = d / t.sampleRateHz;
  if (d < n)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, ht() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / i) + 1, p = new Float64Array(l);
  let f = 0;
  if (n % i === 0) {
    const M = n / i, x = l + M - 1, y = new Float64Array(x);
    for (let U = 0; U < x; U += 1) {
      const D = U * i, z = D + i;
      let X = 0;
      for (let H = D; H < z; H += 1) {
        const q = c[H];
        X += q * q;
      }
      y[U] = m ? X / ui : X;
    }
    let C = 0;
    for (let U = 0; U < M; U += 1)
      C += y[U];
    const F = 1 / n;
    for (let U = 0; U < l; U += 1) {
      U > 0 && (C += y[U + M - 1] - y[U - 1]);
      const D = Math.sqrt(C > 0 ? C * F : 0);
      p[U] = D, D > f && (f = D);
    }
  } else {
    const M = m ? 1 / (n * ui) : 1 / n;
    for (let x = 0; x < l; x += 1) {
      const y = x * i, C = y + n;
      let F = 0;
      for (let D = y; D < C; D += 1) {
        const z = c[D];
        F += z * z;
      }
      const U = Math.sqrt(F * M);
      p[x] = U, U > f && (f = U);
    }
  }
  if (f < kt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, ht() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = new Float64Array(l), h = new Float64Array(l + 1), E = new Float64Array(l + 1);
  let _ = 0;
  for (let M = 0; M < l; M += 1) {
    const x = M === 0 ? p[0] : p[M] - p[M - 1], y = x > 0 ? x : 0;
    b[M] = y, y > _ && (_ = y), h[M + 1] = h[M] + y, E[M + 1] = E[M] + y * y;
  }
  if (_ < kt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, ht() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const g = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / i)
  ), k = Math.max(kt, _ * 0.12), w = [];
  for (let M = 0; M < l; M += 1) {
    const x = b[M];
    if (x <= k || M > 0 && x < b[M - 1] || M + 1 < l && x < b[M + 1])
      continue;
    const y = M > g ? M - g : 0, C = M + g < l ? M + g : l - 1, F = C - y + 1, U = h[C + 1] - h[y], D = E[C + 1] - E[y], z = U / F, X = Math.max(0, D / F - z * z), H = Math.sqrt(X), q = Math.max(
      k,
      z * r + H * 0.35
    );
    if (x > q) {
      const J = M * i, ne = Math.min(d, J + n), oe = $s(
        c,
        J,
        ne,
        m
      );
      w.push({
        frameIndex: M,
        sampleIndex: oe,
        flux: x
      });
    }
  }
  const R = Math.max(
    1,
    Math.round(a / 1e3 * t.sampleRateHz)
  ), T = [];
  for (let M = 0; M < w.length; M += 1) {
    const x = w[M], y = T[T.length - 1];
    if (!y) {
      T.push(x);
      continue;
    }
    x.sampleIndex - y.sampleIndex < R ? x.flux > y.flux && (T[T.length - 1] = x) : T.push(x);
  }
  const S = [];
  for (const M of T) {
    const x = M.sampleIndex / t.sampleRateHz, y = gt(x, t.fps), C = S[S.length - 1];
    C && C.frameValue === y.value ? M.flux > C.peak.flux && (S[S.length - 1] = {
      peak: M,
      frameValue: y.value
    }) : S.push({ peak: M, frameValue: y.value });
  }
  const A = S.map((M) => M.peak), N = Ls(A, t.sampleRateHz), $ = Ds(A, o);
  let I = 0;
  for (const M of A)
    M.flux > I && (I = M.flux);
  const v = I > 0 ? I : 1, L = S.map((M, x) => {
    const y = $ === 0 ? x : x + (o - $), C = Math.floor(y / o), F = y % o, U = F === 0, D = Math.min(
      1,
      Math.max(0.05, Math.round(M.peak.flux / v * 1e4) / 1e4)
    );
    return Sa.parse({
      id: `${s}_${String(x).padStart(4, "0")}`,
      time: { value: M.frameValue, rate: t.fps },
      strength: D,
      barIndex: C,
      beatIndex: F,
      isDownbeat: U,
      ...N > 0 ? { bpmEstimate: N } : {}
    });
  }), O = Math.max(0, ht() - e);
  return Object.freeze({
    markers: Object.freeze(L),
    estimatedBpm: N,
    elapsedMs: O,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const Un = "ovs.builtin.av-sync", oa = 6;
function It(t, e) {
  const n = Pe(t), i = Pe(e);
  return n.num === i.num && n.den === i.den;
}
function Mn(t, e) {
  return It(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function sa(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new V(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function xn(t) {
  const e = En(t);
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
function zn(t, e) {
  const n = t.tracks.findIndex((a) => a.id === e), i = n >= 0 ? t.tracks[n] : void 0;
  if (!i)
    throw new V(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: i, trackIndex: n };
}
function ca(t, e) {
  if (t.locked)
    throw new V(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function _n(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const i = K(e.clip.timelineStart, n.clip.timelineStart);
    return i !== 0 ? i : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function la(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const i = `${t}_${n}`;
  return e.add(i), i;
}
function Fs(t, e) {
  const n = t.settings.fps;
  let i;
  if (e.beatMarkers !== void 0) {
    const a = e.audioTrackId ?? t.tracks.find((o) => o.kind === "audio")?.id ?? "trk_audio_external", r = e.audioClipId ?? t.tracks.find((o) => o.id === a)?.clips[0]?.id ?? "clip_audio_beats";
    i = e.beatMarkers.map((o) => ({
      marker: Z(o),
      timelineTime: Mn(o.time, n),
      trackId: a,
      clipId: r
    })).filter((o) => o.timelineTime.value >= 0);
  } else
    i = ra(t), e.audioTrackId !== void 0 && (i = i.filter((a) => a.trackId === e.audioTrackId));
  return e.downbeatsOnly && (i = i.filter((a) => a.marker.isDownbeat)), i.sort((a, r) => a.timelineTime.value !== r.timelineTime.value ? a.timelineTime.value - r.timelineTime.value : a.marker.isDownbeat !== r.marker.isDownbeat ? a.marker.isDownbeat ? -1 : 1 : a.marker.strength !== r.marker.strength ? r.marker.strength - a.marker.strength : a.marker.id.localeCompare(r.marker.id)), i;
}
function mi(t, e, n, i, a) {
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
function rn(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const i = t.mediaRef.availableRange.startTime, a = he(t.mediaRef.availableRange), r = he(
    ie(e, n)
  );
  return K(e, i) >= 0 && K(r, a) <= 0;
}
function on(t, e) {
  const n = t.timelineStart, i = Mn(t.sourceRange.duration, e), a = Re(n, i, e);
  if (t.subtitleCues.length > 0) {
    const r = [];
    for (const o of t.subtitleCues) {
      const s = o.range.startTime, c = he(o.range), d = K(s, n) < 0 ? n : s, u = K(c, a) > 0 ? a : c, m = fe(u, d, e);
      m.value > 0 && r.push({
        ...o,
        range: ie(Mn(d, e), m)
      });
    }
    t.subtitleCues = r;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (r) => r.time.value >= 0 && K(r.time, i) <= 0
  ));
}
function Mt(t, e) {
  return It(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, be(t.sourceRange.duration, e, "floor").value);
}
function Sn(t, e, n, i, a) {
  const r = e.timelineStart.value, o = Mt(e, i), s = r + o, c = n - r;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = W(c, i);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const p = W(n, i);
  if (t !== null) {
    const b = t.timelineStart.value, h = Mt(t, i), E = b + h;
    if (E === r) {
      const g = n - b, k = s - n;
      if (g < a || k < a)
        return !1;
      const w = t.sourceRange.startTime.rate, R = It(w, i) ? W(g, w) : be(
        W(g, i),
        w,
        "floor"
      );
      if (!rn(
        t,
        t.sourceRange.startTime,
        R
      ))
        return !1;
      const T = It(d, i) ? W(c, d) : be(u, d, "nearest");
      if (c > 0)
        m = Re(
          e.sourceRange.startTime,
          T,
          d
        ), l = fe(
          e.sourceRange.duration,
          T,
          d
        );
      else {
        const S = -T.value;
        e.sourceRange.startTime.value >= S ? m = W(
          e.sourceRange.startTime.value - S,
          d
        ) : m = W(0, d), l = W(
          e.sourceRange.duration.value + S,
          d
        );
      }
      return rn(
        e,
        m,
        l
      ) ? (t.sourceRange = ie(
        t.sourceRange.startTime,
        R
      ), e.timelineStart = p, e.sourceRange = ie(
        m,
        l
      ), on(t, i), on(e, i), !0) : !1;
    }
    if (n < E || n > s - a)
      return !1;
  } else if (n < 0 || n > s - a)
    return !1;
  const f = It(d, i) ? W(c, d) : be(u, d, "nearest");
  if (c > 0)
    m = Re(
      e.sourceRange.startTime,
      f,
      d
    ), l = fe(
      e.sourceRange.duration,
      f,
      d
    );
  else {
    const b = -f.value;
    e.sourceRange.startTime.value >= b ? m = W(
      e.sourceRange.startTime.value - b,
      d
    ) : m = W(0, d), l = W(
      e.sourceRange.duration.value + b,
      d
    );
  }
  return rn(
    e,
    m,
    l
  ) ? (e.timelineStart = p, e.sourceRange = ie(
    m,
    l
  ), on(e, i), !0) : !1;
}
function Us(t, e) {
  const n = t.settings.fps, { track: i } = zn(t, e.trackId), a = e.minClipDurationFrames ?? oa, r = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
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
  const o = Fs(t, e), s = _n(Z(i.clips)), c = [];
  let d = 0;
  if (s.length === 0 || o.length === 0)
    return Object.freeze({
      trackId: i.id,
      fps: n,
      cuts: Object.freeze(c),
      skippedCuts: Math.max(0, s.length - 1)
    });
  const u = s[0];
  if (u.timelineStart.value > 0) {
    const m = u.timelineStart.value + Mt(u, n), l = mi(
      o,
      u.timelineStart.value,
      0,
      m - a,
      r
    );
    if (l) {
      const p = u.timelineStart.value, f = l.timelineTime.value;
      Sn(null, u, f, n, a) ? c.push({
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
    const l = s[m - 1], p = s[m], f = l.timelineStart.value, b = Mt(l, n), h = f + b, E = p.timelineStart.value, _ = Mt(p, n), g = E + _, w = h === E ? f + a : h, R = g - a, T = mi(
      o,
      E,
      w,
      R,
      r
    );
    if (!T) {
      d += 1;
      continue;
    }
    const S = T.timelineTime.value;
    if (!Sn(
      l,
      p,
      S,
      n,
      a
    )) {
      d += 1;
      continue;
    }
    c.push({
      leftClipId: l.id,
      rightClipId: p.id,
      originalCutFrame: E,
      snappedCutFrame: S,
      deltaFrames: S - E,
      errorFrames: 0,
      beatMarkerId: T.marker.id,
      audioTrackId: T.trackId,
      audioClipId: T.clipId ?? e.audioClipId ?? "clip_audio_beats"
    });
  }
  return Object.freeze({
    trackId: i.id,
    fps: n,
    cuts: Object.freeze(c),
    skippedCuts: d
  });
}
function Gc(t, e) {
  const n = Z(t), i = n.settings.fps, { track: a } = zn(n, e.trackId);
  ca(a, "snap track cuts to beats");
  const r = e.minClipDurationFrames ?? oa, o = Us(n, e);
  if (o.cuts.length === 0)
    return xn(n);
  a.clips = _n(a.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of a.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? Un, u = Math.max(1, Math.ceil(1e3 / i)), m = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === a.id)
  ), l = new Set(m.map((f) => f.id)), p = [];
  for (const f of o.cuts) {
    const b = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, h = s.get(f.rightClipId);
    if (!h || !Sn(
      b,
      h,
      f.snappedCutFrame,
      i,
      r
    ))
      continue;
    const _ = la(
      `anchor_beat_cut_${a.id}_${h.id}_${f.snappedCutFrame}`,
      l
    ), g = W(f.snappedCutFrame, i);
    p.push(
      Lt.parse({
        id: _,
        kind: "beat_cut",
        videoTrackId: a.id,
        videoClipId: h.id,
        audioTrackId: f.audioTrackId,
        audioClipId: f.audioClipId,
        videoTime: g,
        audioTime: g,
        toleranceMs: u,
        provenance: {
          tier: c,
          connectorId: d,
          measuredDriftMs: 0
        }
      })
    );
  }
  return a.clips = _n(a.clips), n.avSyncAnchors = [...m, ...p], n.revision = sa(n.revision), xn(n);
}
function zs(t) {
  return "startTime" in t && "endTime" in t;
}
function Bs(t, e, n = 1) {
  const i = t.length;
  if (i === 0) return [];
  if (e <= i * n)
    return new Array(i).fill(n);
  const a = e - i * n, r = t.reduce((u, m) => u + Math.max(1, m), 0), o = t.map((u) => Math.max(1, u) / r * a), s = o.map((u) => Math.floor(u));
  let c = a - s.reduce((u, m) => u + m, 0);
  const d = o.map((u, m) => ({ idx: m, frac: u - s[m] })).sort((u, m) => m.frac !== u.frac ? m.frac - u.frac : u.idx - m.idx);
  for (let u = 0; u < c; u += 1) {
    const m = d[u % d.length];
    s[m.idx] = s[m.idx] + 1;
  }
  return s.map((u) => n + u);
}
function Vs(t) {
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
  const a = t.wordTimings !== void 0 && t.wordTimings.length > 0, r = t.tier ?? (a ? "external_enhanced" : "builtin_baseline"), o = t.connectorId ?? (r === "external_enhanced" ? "ovs.mcp.whisperx" : Un), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((T) => T.trim()).filter((T) => T.length > 0), p = [], f = [], b = [], h = [], E = [], _ = gt(e, n).value;
  let g = 0;
  if (a) {
    const T = [];
    for (const A of t.wordTimings) {
      let N, $, I, v;
      if (zs(A)) {
        const y = Gt.parse(A);
        N = y.word.trim(), $ = Je(y.startTime), I = Je(y.endTime), v = y.confidence;
      } else
        N = A.word.trim(), $ = A.startSec, I = A.endSec, v = A.confidence ?? 0.96;
      if (N.length === 0)
        throw new V(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite($) || !Number.isFinite(I) || $ < 0 || I < $)
        throw new V(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${N}": [${String($)}, ${String(I)}]`
        );
      I > g && (g = I);
      const L = gt(e + $, n), O = gt(e + I, n), M = O.value < L.value ? W(L.value, n) : O, x = Gt.parse({
        word: N,
        startTime: L,
        endTime: M,
        confidence: Math.min(1, Math.max(0, v))
      });
      T.push({
        timing: x,
        rawStartRelSec: $,
        rawEndRelSec: I
      }), f.push(x);
    }
    const S = [];
    if (l.length > 0) {
      let A = 0;
      for (let N = 0; N < l.length; N += 1) {
        const $ = l[N];
        if (A >= T.length) break;
        const I = N === l.length - 1, v = Math.max(
          1,
          $.split(/\s+/).filter(Boolean).length
        ), L = I ? T.length : Math.min(T.length, A + v), O = T.slice(A, L);
        O.length > 0 && S.push({ text: $, entries: O }), A = L;
      }
    } else {
      let N = [];
      for (const $ of T) {
        N.push($);
        const I = /[.!?。！？]$/.test($.timing.word);
        (N.length >= 8 || I) && (S.push({
          text: N.map((v) => v.timing.word).join(" "),
          entries: N
        }), N = []);
      }
      N.length > 0 && S.push({
        text: N.map(($) => $.timing.word).join(" "),
        entries: N
      });
    }
    S.forEach((A, N) => {
      const $ = A.entries[0], I = A.entries[A.entries.length - 1], v = $.timing.startTime.value, O = Math.max(v + 1, I.timing.endTime.value) - v, M = un.parse({
        id: `${m}_${String(N + 1).padStart(3, "0")}`,
        range: ie(
          W(v, n),
          W(O, n)
        ),
        text: A.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(M);
      const x = (v - _) / n, y = Math.round(Math.abs(x - $.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      b.push(
        Lt.parse({
          id: `anchor_sub_${M.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: M.range.startTime,
          audioTime: M.range.startTime,
          toleranceMs: Math.max(1, Math.ceil(i)),
          provenance: {
            tier: r,
            connectorId: o,
            measuredDriftMs: y
          }
        })
      );
    });
  } else if (l.length > 0) {
    const T = Math.max(1, Math.round(t.audioDurationSec * n)), S = l.map(
      ($) => Math.max(1, $.replace(/\s+/g, "").length)
    ), A = Bs(S, T, 1);
    let N = _;
    for (let $ = 0; $ < l.length; $ += 1) {
      const I = l[$], v = A[$], L = W(N, n), O = un.parse({
        id: `${m}_${String($ + 1).padStart(3, "0")}`,
        range: ie(L, W(v, n)),
        text: I,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      p.push(O);
      const M = I.split(/\s+/).filter(Boolean), x = M.map((U) => Math.max(1, U.length)), y = x.reduce((U, D) => U + D, 0);
      let C = 0, F = N;
      for (let U = 0; U < M.length; U += 1) {
        const D = M[U], z = x[U], X = F;
        C += z;
        const H = U === M.length - 1 ? N + v : Math.min(
          N + v,
          Math.max(
            X,
            N + Math.round(C / y * v)
          )
        );
        f.push(
          Gt.parse({
            word: D,
            startTime: W(X, n),
            endTime: W(H, n),
            confidence: 0.75
          })
        ), F = H;
      }
      b.push(
        Lt.parse({
          id: `anchor_sub_${O.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: L,
          audioTime: L,
          toleranceMs: Math.max(1, Math.ceil(i)),
          provenance: {
            tier: r,
            connectorId: o,
            measuredDriftMs: 0
          }
        })
      ), N += v;
    }
  }
  const k = p.length > 0 ? Math.max(
    ...p.map(
      (T) => (T.range.startTime.value + T.range.duration.value - _) / n
    )
  ) : 0, w = Math.max(
    t.audioDurationSec,
    g,
    k
  );
  if (t.targetSlotDurationSec !== void 0) {
    const T = (w - t.targetSlotDurationSec) * 1e3;
    T > i && h.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(w * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${T.toFixed(1)}ms (tolerance ${i.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(w * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(T * 1e3) / 1e3,
      toleranceMs: Math.round(i * 1e3) / 1e3
    });
  } else if (a) {
    const T = (g - t.audioDurationSec) * 1e3;
    T > i && h.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(g * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${T.toFixed(1)}ms (tolerance ${i.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(g * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(T * 1e3) / 1e3,
      toleranceMs: Math.round(i * 1e3) / 1e3
    });
  }
  const R = h.length === 0;
  return Object.freeze({
    ok: R,
    ...R ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: r,
    connectorId: o,
    cues: Object.freeze(p),
    wordTimings: Object.freeze(f),
    anchors: Object.freeze(b),
    totalAlignedDurationSec: w,
    warnings: Object.freeze(E),
    errors: Object.freeze(h)
  });
}
function qc(t, e) {
  if (!e.alignment.ok) {
    const u = e.alignment.errors[0];
    throw new V(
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
  const n = Z(t), { track: i } = zn(n, e.trackId);
  ca(i, "apply aligned subtitles");
  const a = i.clips.find((u) => u.id === e.clipId);
  if (!a)
    throw new V(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const r = e.replaceExistingCues ?? !0, o = e.alignment.cues.map((u) => Z(u));
  a.subtitleCues = r ? o : [...a.subtitleCues, ...o], a.subtitleCues.sort((u, m) => {
    const l = K(u.range.startTime, m.range.startTime);
    return l !== 0 ? l : u.id.localeCompare(m.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((u) => u.id)), d = e.alignment.anchors.map(
    (u) => Lt.parse({
      ...Z(u),
      id: la(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = sa(n.revision), xn(n);
}
const js = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), Hs = Object.freeze({
  id: Un,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: js,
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
class Gs {
  manifest = Hs;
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
      return Ps(e.payload);
    if (e.capability === "subtitle:alignment")
      return Vs(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: i, audioDurationMs: a, fps: r, sampleRateHz: o, measuredAt: s } = e.payload;
      if (!Number.isFinite(r) || r <= 0)
        throw new V(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(r)}`
        );
      const c = Math.abs(i - a), d = 1e3 / r;
      return wa.parse({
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
function Xc() {
  return new Gs();
}
const Se = 6;
function Me(t, e) {
  const n = Pe(t), i = Pe(e);
  return n.num === i.num && n.den === i.den;
}
function $e(t, e) {
  return Me(t.rate, e) ? { value: t.value, rate: e } : be(t, e, "nearest");
}
function qs(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function ze(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new V(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ye(t) {
  const e = En(t);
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
function ut(t, e) {
  const n = t.tracks.findIndex((a) => a.id === e), i = n >= 0 ? t.tracks[n] : void 0;
  if (!i)
    throw new V(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: i, trackIndex: n };
}
function Tt(t, e) {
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
function Ue(t, e) {
  if (t.locked)
    throw new V(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function et(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const i = K(e.clip.timelineStart, n.clip.timelineStart);
    return i !== 0 ? i : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Bn(t, e, n, i) {
  if (qs(t))
    for (const a of t.clips) {
      if (i !== void 0 && a.id === i) continue;
      const r = ie(
        a.timelineStart,
        a.sourceRange.duration
      );
      if (Aa(r, e))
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
function da(t) {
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
function sn(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let i = n;
  for (; e.has(`${t}_part${i}`); )
    i += 1;
  const a = `${t}_part${i}`;
  return e.add(a), a;
}
function Vn(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((i) => {
    const a = $e(i.time, n);
    return {
      ...i,
      time: W(Math.max(0, a.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((i) => ({
    ...i,
    range: ie(
      W(Math.max(0, i.range.startTime.value + e), n),
      i.range.duration
    )
  })));
}
function Wc(t, e, n) {
  const i = Ta.safeParse(n);
  if (!i.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${i.error.message}`
    );
  const a = Z(t), r = a.settings.fps, { track: o } = ut(a, e);
  Ue(o, "add clip");
  const s = Z(i.data);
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
  if (!Me(s.timelineStart.rate, r))
    throw new V(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${r})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: r } }
    );
  if (!Me(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new V(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (da(a).clipIds.has(s.id))
    throw new V(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${a.id}"`,
      { details: { clipId: s.id } }
    );
  const d = ie(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = he(s.mediaRef.availableRange), l = he(s.sourceRange);
    if (K(s.sourceRange.startTime, u) < 0 || K(l, m) > 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return Bn(o, d, s.id), o.clips = et([...o.clips, s]), a.revision = ze(a.revision), ye(a);
}
function Kc(t, e, n, i, a = {}) {
  const r = jt.safeParse(i);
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
  const o = Z(t), s = o.settings.fps, { track: c, clip: d, clipIndex: u } = Tt(o, e), { track: m } = ut(o, n);
  if (Ue(c, "move clip from source track"), m.id !== c.id && (Ue(m, "move clip to target track"), c.kind !== m.kind))
    throw new V(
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
  let l = $e(r.data, s);
  if (a.snapToBeats) {
    const h = a.snapThresholdFrames ?? aa;
    l = As(o, l, h, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new V(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const p = ie(l, d.sourceRange.duration);
  Bn(
    m,
    p,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, Vn(d, f, s), c.id === m.id ? c.clips = et(c.clips) : (c.clips.splice(u, 1), m.clips = et([...m.clips, d])), o.revision = ze(o.revision)), ye(o);
}
function Yc(t, e, n, i) {
  if (n !== "in" && n !== "out")
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const a = jt.safeParse(i);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${a.error.message}`
    );
  const r = Z(t), o = r.settings.fps, { track: s, clip: c } = Tt(r, e);
  if (Ue(s, "trim clip"), a.data.value === 0)
    return ye(r);
  const d = c.sourceRange.startTime.rate, u = $e(a.data, o);
  let m = c.timelineStart, l = c.sourceRange.startTime, p = c.sourceRange.duration;
  if (n === "in") {
    if (m = Re(c.timelineStart, u, o), m.value < 0)
      throw new V(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const g = Me(u.rate, d) ? W(u.value, d) : be(u, d, "ceil");
    if (l = Re(
      c.sourceRange.startTime,
      g,
      d
    ), l.value < 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    p = fe(
      c.sourceRange.duration,
      g,
      d
    );
  } else {
    const g = Me(a.data.rate, d) ? W(a.data.value, d) : be(a.data, d, "floor");
    p = Re(
      c.sourceRange.duration,
      g,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && p.value === c.sourceRange.duration.value)
    return ye(r);
  if (p.value <= 0)
    throw new V(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${p.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: p } }
    );
  const f = Me(p.rate, o) ? p : be(p, o, "floor");
  if (f.value < Se)
    throw new V(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${Se} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: Se,
          resultingFrames: f.value
        }
      }
    );
  const b = ie(l, p);
  if (c.mediaRef.availableRange) {
    const g = c.mediaRef.availableRange.startTime, k = he(c.mediaRef.availableRange), w = he(b);
    if (K(l, g) < 0 || K(w, k) > 0)
      throw new V(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: b, availableRange: c.mediaRef.availableRange } }
      );
  }
  const h = ie(m, p);
  Bn(s, h, c.id, c.id);
  const E = $e(p, o), _ = Re(
    m,
    E,
    o
  );
  if (c.beatMarkers.length > 0) {
    const g = [];
    for (const k of c.beatMarkers) {
      const w = n === "in" ? fe(k.time, u, o) : $e(k.time, o);
      w.value >= 0 && K(w, E) <= 0 && g.push({
        ...k,
        time: w
      });
    }
    c.beatMarkers = g;
  }
  if (c.subtitleCues.length > 0) {
    const g = [];
    for (const k of c.subtitleCues) {
      const w = k.range.startTime, R = he(k.range), T = K(w, m) < 0 ? m : w, S = K(R, _) > 0 ? _ : R, A = fe(S, T, o);
      A.value > 0 && g.push({
        ...k,
        range: ie($e(T, o), A)
      });
    }
    c.subtitleCues = g;
  }
  return c.timelineStart = m, c.sourceRange = b, s.clips = et(s.clips), r.revision = ze(r.revision), ye(r);
}
function Zc(t, e, n, i = {}) {
  const a = jt.safeParse(n);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${a.error.message}`
    );
  const r = Z(t), o = r.settings.fps, { track: s, clip: c, clipIndex: d } = Tt(r, e);
  Ue(s, "split clip");
  const u = c.timelineStart, m = he(
    ie(u, c.sourceRange.duration)
  );
  if (K(a.data, u) <= 0 || K(a.data, m) >= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `splitTime (${a.data.value}/${a.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: a.data, clipStart: u, origEnd: m } }
    );
  const l = $e(a.data, o);
  if (K(l, u) <= 0 || K(l, m) >= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${o}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const p = fe(l, u, o), f = $e(m, o), b = fe(f, l, o);
  if (p.value < Se || b.value < Se)
    throw new V(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${Se} 帧，切分后左右片段均需至少保留 ${Se} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: Se,
          leftFrames: p.value,
          rightFrames: b.value
        }
      }
    );
  const h = c.sourceRange.startTime.rate, E = Me(p.rate, h) ? W(p.value, h) : be(p, h, "floor"), _ = Me(p.rate, h) ? W(p.value, h) : be(p, h, "ceil"), g = fe(
    c.sourceRange.duration,
    _,
    h
  );
  if (E.value <= 0 || g.value <= 0)
    throw new V(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${o} would produce a zero-duration segment at source rate ${h}`,
      { details: { clipId: e, leftSourceDuration: E, rightSourceDuration: g } }
    );
  const k = Me(E.rate, o) ? E.value : be(E, o, "floor").value, w = Me(g.rate, o) ? g.value : be(g, o, "floor").value;
  if (k < Se || w < Se)
    throw new V(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${Se} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: Se,
          leftResultTimelineFrames: k,
          rightResultTimelineFrames: w
        }
      }
    );
  const R = Re(
    c.sourceRange.startTime,
    _,
    h
  ), T = da(r);
  let S;
  if (i.rightClipId !== void 0) {
    if (i.rightClipId.trim().length === 0)
      throw new V(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (T.clipIds.has(i.rightClipId))
      throw new V(
        "DUPLICATE_ID",
        `Requested rightClipId "${i.rightClipId}" already exists`,
        { details: { rightClipId: i.rightClipId } }
      );
    S = i.rightClipId, T.clipIds.add(S);
  } else
    S = sn(`${c.id}_part2`, T.clipIds, 3);
  let A = null;
  const N = c.takes.map((C) => {
    const F = sn(`${C.id}_${S}`, T.takeIds);
    return c.activeTakeId === C.id && (A = F), {
      ...Z(C),
      id: F,
      clipId: S
    };
  }), $ = [], I = [];
  for (const C of c.markers)
    K(C.time, l) < 0 ? $.push(Z(C)) : I.push(Z(C));
  const v = [], L = [];
  for (const C of c.beatMarkers)
    K(C.time, p) < 0 ? v.push(Z(C)) : L.push({
      ...Z(C),
      time: fe(C.time, p, o)
    });
  const O = [], M = [];
  for (const C of c.subtitleCues) {
    const F = C.range.startTime, U = he(C.range);
    if (K(U, l) <= 0)
      O.push(Z(C));
    else if (K(F, l) >= 0)
      M.push(Z(C));
    else {
      const D = fe(l, F, o), z = fe(U, l, o);
      if (D.value > 0 && O.push({
        ...Z(C),
        range: ie($e(F, o), D)
      }), z.value > 0) {
        const X = sn(`${C.id}_split`, T.cueIds);
        M.push({
          ...Z(C),
          id: X,
          range: ie(l, z)
        });
      }
    }
  }
  const x = {
    ...Z(c),
    sourceRange: ie(c.sourceRange.startTime, E),
    timelineStart: u,
    markers: $,
    beatMarkers: v,
    subtitleCues: O
  }, y = {
    ...Z(c),
    id: S,
    name: `${c.name} (Part 2)`,
    sourceRange: ie(R, g),
    timelineStart: l,
    activeTakeId: A,
    takes: N,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: I,
    beatMarkers: L,
    subtitleCues: M
  };
  return s.clips.splice(d, 1, x, y), s.clips = et(s.clips), r.revision = ze(r.revision), ye(r);
}
function Jc(t, e) {
  const n = Z(t), i = n.settings.fps, { track: a, clip: r, clipIndex: o } = Tt(n, e);
  Ue(a, "ripple-delete clip");
  const s = $e(r.sourceRange.duration, i), c = Re(r.timelineStart, s, i);
  a.clips.splice(o, 1);
  for (const d of a.clips)
    if (K(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = W(u, i), Vn(d, m, i);
    }
  return a.clips = et(a.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = ze(n.revision), ye(n);
}
function Qc(t, e) {
  const n = Z(t), i = n.settings.fps, { track: a } = ut(n, e);
  if (Ue(a, "close track gaps"), a.clips.length === 0)
    return ye(n);
  const r = et(a.clips);
  let o = 0, s = 0, c = 0, d = !1;
  for (const u of r) {
    const m = u.timelineStart.value, l = Me(u.sourceRange.duration.rate, i) ? u.sourceRange.duration.value : Math.max(1, be(u.sourceRange.duration, i, "ceil").value), p = m + l;
    let f;
    m >= o ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const b = f - m;
    b !== 0 && (u.timelineStart = W(f, i), Vn(u, b, i), d = !0), o = Math.max(o, p), s = Math.max(s, f + l);
  }
  return a.clips = et(r), d && (n.revision = ze(n.revision)), ye(n);
}
function el(t, e, n) {
  const i = Z(t), { track: a, clip: r } = Tt(i, e);
  Ue(a, "promote take candidate");
  const o = r.takes.find((c) => c.id === n);
  if (!o)
    throw new V(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return r.activeTakeId === n && o.status === "active" && r.takes.filter((c) => c.status === "active").length === 1 && r.mediaRef.uri === o.mediaRef.uri || (r.activeTakeId = n, r.mediaRef = Z(o.mediaRef), r.takes = r.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), i.revision = ze(i.revision)), ye(i);
}
function tl(t, e, n, i) {
  const a = un.safeParse(i);
  if (!a.success)
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${a.error.message}`
    );
  const r = Z(t), o = r.settings.fps, { track: s } = ut(r, e);
  Ue(s, "upsert subtitle cue");
  const c = s.clips.find((m) => m.id === n);
  if (!c)
    throw new V(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const d = Z(a.data);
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
  if (!Me(d.range.startTime.rate, o) || !Me(d.range.duration.rate, o))
    throw new V(
      "RATE_MISMATCH",
      `SubtitleCue "${d.id}" range rates must match project fps (${o})`
    );
  for (const m of r.tracks)
    for (const l of m.clips)
      if (!(l.id === c.id && m.id === s.id) && l.subtitleCues.some((p) => p.id === d.id))
        throw new V(
          "DUPLICATE_ID",
          `SubtitleCue id "${d.id}" already exists on clip "${l.id}"`,
          { details: { cueId: d.id, conflictingClipId: l.id } }
        );
  const u = c.subtitleCues.findIndex((m) => m.id === d.id);
  return u >= 0 ? c.subtitleCues.splice(u, 1, d) : c.subtitleCues.push(d), c.subtitleCues.sort((m, l) => {
    const p = K(m.range.startTime, l.range.startTime);
    return p !== 0 ? p : m.id.localeCompare(l.id);
  }), r.revision = ze(r.revision), ye(r);
}
function nl(t, e, n, i) {
  const a = Z(t), { track: r } = ut(a, e);
  Ue(r, "delete subtitle cue");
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
  return o.subtitleCues.splice(s, 1), a.revision = ze(a.revision), ye(a);
}
function il(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new V(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const i = Z(t), { track: a } = ut(i, e);
  return a[n] = !a[n], i.revision = ze(i.revision), ye(i);
}
const ct = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, fi = {
  COPY_DST: 8,
  UNIFORM: 64
};
function De(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Xe(t, e, n, i) {
  const a = ((i * t.size + n) * t.size + e) * 3;
  return [t.data[a] ?? 0, t.data[a + 1] ?? 0, t.data[a + 2] ?? 0];
}
function cn(t, e, n) {
  return t + (e - t) * n;
}
function tt(t, e, n) {
  return [cn(t[0], e[0], n), cn(t[1], e[1], n), cn(t[2], e[2], n)];
}
function Xs(t, e, n, i) {
  const a = t.domainMax[0] - t.domainMin[0], r = t.domainMax[1] - t.domainMin[1], o = t.domainMax[2] - t.domainMin[2], s = De(a > 0 ? (e - t.domainMin[0]) / a : 0), c = De(r > 0 ? (n - t.domainMin[1]) / r : 0), d = De(o > 0 ? (i - t.domainMin[2]) / o : 0), u = t.size - 1, m = s * u, l = c * u, p = d * u, f = Math.floor(m), b = Math.floor(l), h = Math.floor(p), E = Math.min(u, f + 1), _ = Math.min(u, b + 1), g = Math.min(u, h + 1), k = m - f, w = l - b, R = p - h, T = Xe(t, f, b, h), S = Xe(t, E, b, h), A = Xe(t, f, _, h), N = Xe(t, E, _, h), $ = Xe(t, f, b, g), I = Xe(t, E, b, g), v = Xe(t, f, _, g), L = Xe(t, E, _, g), O = tt(T, S, k), M = tt(A, N, k), x = tt($, I, k), y = tt(v, L, k), C = tt(O, M, w), F = tt(x, y, w);
  return tt(C, F, R);
}
function Ws(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let i = 0; i < e; i++) {
    const a = i * 3, r = i * 4;
    n[r] = Math.round(De(t.data[a] ?? 0) * 255), n[r + 1] = Math.round(De(t.data[a + 1] ?? 0) * 255), n[r + 2] = Math.round(De(t.data[a + 2] ?? 0) * 255), n[r + 3] = 255;
  }
  return n;
}
function ln(t, e, n, i) {
  const a = [], r = Math.max(1, n - 1);
  for (let o = 0; o < n; o++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = i(c / r, s / r, o / r);
        a.push(De(d), De(u), De(m));
      }
  return Ea.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: a
  });
}
function al() {
  const t = ln(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (i, a, r) => {
      const o = 0.2126 * i + 0.7152 * a + 0.0722 * r, s = Math.pow(1 - o, 1.5), c = Math.pow(o, 1.25), d = i - 0.1 * s + 0.14 * c, u = a + 0.03 * s + 0.03 * c, m = r + 0.14 * s - 0.12 * c;
      return [d, u, m];
    }
  ), e = ln(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (i, a, r) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(i) * 1.04, s(a) * 1.01, s(r) * 0.93];
    }
  ), n = ln(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (i, a, r) => {
      const o = 0.2126 * i + 0.7152 * a + 0.0722 * r, s = De((o - 0.5) * 1.35 + 0.5);
      return [s, s, s];
    }
  );
  return [t, e, n];
}
const Ks = (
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
), ua = (
  /* wgsl */
  `
// Ported from gl-transitions (MIT License) — see MIT_GL_TRANSITION_MANIFEST for per-shader attribution.
${Ks}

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
    xi.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${ua}`
    ])
  )
);
function xt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Rt(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function We(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const i = xt((n - t) / (e - t));
  return i * i * (3 - 2 * i);
}
function ma(t, e = "easeInOut") {
  const n = xt(t);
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
function Ve(t, e, n) {
  const i = t.width, a = t.height, r = xt(e) * (i - 1), o = xt(n) * (a - 1), s = Math.floor(r), c = Math.floor(o), d = Math.min(i - 1, s + 1), u = Math.min(a - 1, c + 1), m = r - s, l = o - c, p = (c * i + s) * 4, f = (c * i + d) * 4, b = (u * i + s) * 4, h = (u * i + d) * 4, E = t.data, _ = (g) => {
    const k = (E[p + g] ?? 0) * (1 - m) + (E[f + g] ?? 0) * m, w = (E[b + g] ?? 0) * (1 - m) + (E[h + g] ?? 0) * m;
    return k * (1 - l) + w * l;
  };
  return [_(0), _(1), _(2), _(3)];
}
function Ys(t, e, n) {
  const i = t.width, a = t.height, r = xt(n.progress), o = ma(r, n.easing ?? "linear");
  if (r <= 0)
    return { width: i, height: a, data: new Uint8ClampedArray(t.data) };
  if (r >= 1 && e.width === i && e.height === a)
    return { width: i, height: a, data: new Uint8ClampedArray(e.data) };
  const s = new Uint8ClampedArray(i * a * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = i / Math.max(1, a), p = Math.hypot(0.5 * l, 0.5), f = e.width === i && e.height === a;
  for (let b = 0; b < a; b++) {
    const h = a > 1 ? b / (a - 1) : 0;
    for (let E = 0; E < i; E++) {
      const _ = i > 1 ? E / (i - 1) : 0, g = (b * i + E) * 4, k = t.data[g] ?? 0, w = t.data[g + 1] ?? 0, R = t.data[g + 2] ?? 0, T = t.data[g + 3] ?? 255;
      let S, A, N, $;
      f ? (S = e.data[g] ?? 0, A = e.data[g + 1] ?? 0, N = e.data[g + 2] ?? 0, $ = e.data[g + 3] ?? 255) : [S, A, N, $] = Ve(e, _, h);
      let I = k, v = w, L = R, O = T;
      switch (n.presetId) {
        case "fade": {
          I = k + (S - k) * o, v = w + (A - w) * o, L = R + (N - R) * o, O = T + ($ - T) * o;
          break;
        }
        case "fadeblack": {
          if (o < 0.5) {
            const M = o * 2;
            I = k * (1 - M), v = w * (1 - M), L = R * (1 - M), O = T + (255 - T) * M;
          } else {
            const M = (o - 0.5) * 2;
            I = S * M, v = A * M, L = N * M, O = 255 + ($ - 255) * M;
          }
          break;
        }
        case "fadewhite": {
          if (o < 0.5) {
            const M = o * 2;
            I = k + (255 - k) * M, v = w + (255 - w) * M, L = R + (255 - R) * M, O = T + (255 - T) * M;
          } else {
            const M = (o - 0.5) * 2;
            I = 255 + (S - 255) * M, v = 255 + (A - 255) * M, L = 255 + (N - 255) * M, O = 255 + ($ - 255) * M;
          }
          break;
        }
        case "wipeleft": {
          const M = 1 - o, x = We(M - c * 0.15, M + c * 0.15, _);
          I = k + (S - k) * x, v = w + (A - w) * x, L = R + (N - R) * x, O = T + ($ - T) * x;
          break;
        }
        case "wiperight": {
          const M = 1 - We(o - c * 0.15, o + c * 0.15, _);
          I = k + (S - k) * M, v = w + (A - w) * M, L = R + (N - R) * M, O = T + ($ - T) * M;
          break;
        }
        case "wipeup": {
          const M = 1 - o, x = We(M - c * 0.15, M + c * 0.15, h);
          I = k + (S - k) * x, v = w + (A - w) * x, L = R + (N - R) * x, O = T + ($ - T) * x;
          break;
        }
        case "wipedown": {
          const M = 1 - We(o - c * 0.15, o + c * 0.15, h);
          I = k + (S - k) * M, v = w + (A - w) * M, L = R + (N - R) * M, O = T + ($ - T) * M;
          break;
        }
        case "slideleft": {
          const M = _ + o;
          [I, v, L, O] = M <= 1 ? Ve(t, M, h) : Ve(e, M - 1, h);
          break;
        }
        case "slideright": {
          const M = _ - o;
          [I, v, L, O] = M >= 0 ? Ve(t, M, h) : Ve(e, M + 1, h);
          break;
        }
        case "circleopen": {
          const M = Math.hypot((_ - 0.5) * l, h - 0.5), x = o * (p + c), y = 1 - We(x - c, x, M);
          I = k + (S - k) * y, v = w + (A - w) * y, L = R + (N - R) * y, O = T + ($ - T) * y;
          break;
        }
        case "circleclose": {
          const M = Math.hypot((_ - 0.5) * l, h - 0.5), x = (1 - o) * (p + c), y = We(x - c, x, M);
          I = k + (S - k) * y, v = w + (A - w) * y, L = R + (N - R) * y, O = T + ($ - T) * y;
          break;
        }
        case "pixelize": {
          const M = Math.min(o, 1 - o), x = Math.ceil(M * 20) / 20, y = Math.max(1, Math.floor(u * (1 - x * 0.85))), C = Math.max(1, Math.floor(m * (1 - x * 0.85))), F = (Math.floor(_ * y) + 0.5) / y, U = (Math.floor(h * C) + 0.5) / C, D = Ve(t, F, U), z = Ve(e, F, U);
          I = D[0] + (z[0] - D[0]) * o, v = D[1] + (z[1] - D[1]) * o, L = D[2] + (z[2] - D[2]) * o, O = D[3] + (z[3] - D[3]) * o;
          break;
        }
        case "radial": {
          const x = (Math.atan2(h - 0.5, _ - 0.5) + Math.PI) / (2 * Math.PI), y = 1 - We(o - c * 0.2, o + c * 0.2, x);
          I = k + (S - k) * y, v = w + (A - w) * y, L = R + (N - R) * y, O = T + ($ - T) * y;
          break;
        }
        case "crosszoom": {
          const M = We(0.15, 0.85, o), x = Math.sin(o * Math.PI) * d, y = 0.5 + (_ - 0.5) / (1 + x * 1.4), C = 0.5 + (h - 0.5) / (1 + x * 1.4), F = 0.5 + (_ - 0.5) * (1 + (1 - o) * d * 0.6), U = 0.5 + (h - 0.5) * (1 + (1 - o) * d * 0.6), D = Ve(t, y, C), z = Ve(e, F, U);
          I = D[0] + (z[0] - D[0]) * M, v = D[1] + (z[1] - D[1]) * M, L = D[2] + (z[2] - D[2]) * M, O = D[3] + (z[3] - D[3]) * M;
          break;
        }
      }
      s[g] = Rt(I), s[g + 1] = Rt(v), s[g + 2] = Rt(L), s[g + 3] = Rt(O);
    }
  }
  return { width: i, height: a, data: s };
}
class Ce extends Error {
  code;
  nodeIds;
  constructor(e, n, i = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = i;
  }
}
function pi(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function Zs(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: i, tint: a } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(i) || i < 0 || i > 128 || !pi(a))
        throw new Ce(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: i, spillSuppression: a } = t.params;
      if (!pi(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(i) || i < 0 || i > 1 || !Number.isFinite(a) || a < 0 || a > 1)
        throw new Ce(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new Ce(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: i, strength: a } = t.params;
      if (!Ra.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1) || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1))
        throw new Ce(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function Js(t) {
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
function Qs(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function fa(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new Ce(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && Zs(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new Ce(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    a.set(f.id, []);
  for (const f of t.edges) {
    if (i.has(f.id))
      throw new Ce(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (i.add(f.id), !e.has(f.fromNodeId))
      throw new Ce(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new Ce(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new Ce(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const b = a.get(f.toNodeId);
    b && b.push(f);
  }
  const r = Ca(Js(t));
  if (r.hasCycle)
    throw new Ce(
      "CYCLE_DETECTED",
      `NodeGraph "${t.id}" contains a cycle involving nodes: ${r.cycleNodeIds.join(", ")}`,
      r.cycleNodeIds
    );
  const o = [], c = n.find((f) => f.enabled) ?? n[0];
  c.enabled || o.push(
    `Output node "${c.id}" is disabled; output pass will act as passthrough.`
  );
  const d = /* @__PURE__ */ new Set(), u = [c.id];
  for (d.add(c.id); u.length > 0; ) {
    const f = u.shift();
    if (f === void 0) break;
    const b = a.get(f) ?? [];
    for (const h of b)
      d.has(h.fromNodeId) || (d.add(h.fromNodeId), u.push(h.fromNodeId));
  }
  const m = {}, l = [], p = [];
  return r.topologicalOrder.forEach((f, b) => {
    m[f] = b;
    const h = e.get(f);
    if (!h) return;
    const E = a.get(f) ?? [];
    let _ = null, g = null;
    const k = [];
    for (const R of E)
      k.push(R.fromNodeId), Qs(R.toPort) ? g === null && (g = R.fromNodeId) : _ === null ? _ = R.fromNodeId : g === null && (g = R.fromNodeId);
    const w = d.has(f);
    w ? p.push(f) : o.push(
      `Node "${h.id}" (${h.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: b,
      node: h,
      shaderKey: h.kind,
      primaryInputNodeId: _,
      secondaryInputNodeId: g,
      inputNodeIds: k,
      reachable: w,
      willExecute: w && h.enabled
    });
  }), {
    graphId: t.id,
    graphName: t.name,
    topologicalOrder: r.topologicalOrder,
    topologicalIndexById: m,
    outputNodeId: c.id,
    reachableNodeIds: p,
    steps: l,
    warnings: o
  };
}
const jn = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function Le(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ce(t) {
  const e = Math.round(Le(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function ec(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function hi(t, e, n) {
  const i = new Uint8ClampedArray(t * e * 4);
  for (let a = 0; a < i.length; a += 4)
    i[a] = n[0], i[a + 1] = n[1], i[a + 2] = n[2], i[a + 3] = n[3];
  return { width: t, height: e, data: i };
}
function Ze(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function rl(t, e, n = {}) {
  const i = n.frameIndex ?? 0, r = ec(n.clipSeed ?? "default_clip") % 60 / 360, o = n.includeChromaPatch ?? !1, s = new Uint8ClampedArray(t * e * 4), c = [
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
  ], d = c.length, u = i * 7 % Math.max(1, t) / Math.max(1, t);
  for (let m = 0; m < e; m++) {
    const l = e > 1 ? m / (e - 1) : 0;
    for (let p = 0; p < t; p++) {
      const f = t > 1 ? p / (t - 1) : 0;
      let b = 0, h = 0, E = 0;
      if (l < 0.26) {
        const g = Math.min(d - 1, Math.floor(f * d)), k = c[g] ?? [0.5, 0.5, 0.5];
        b = k[0], h = k[1], E = k[2];
      } else if (l < 0.78) {
        const g = 0.5 + Math.sin(i * 0.08 + r * Math.PI * 2) * 0.08, k = 0.52, w = (f - g) * (t / Math.max(1, e)), R = l - k, T = Math.sqrt(w * w + R * R), S = Le(1 - T * 0.95);
        if (b = 0.09 + 0.16 * S + 0.05 * f, h = 0.12 + 0.18 * S + 0.04 * (1 - l), E = 0.2 + 0.25 * S + 0.08 * (1 - f), T < 0.2) {
          const A = w / 0.2, N = R / 0.2, $ = Math.sqrt(Math.max(0, 1 - A * A - N * N)), I = Math.max(0, A * -0.5 + N * -0.55 + $ * 0.67), v = Math.pow(1 - $, 2.2), L = Math.pow(Math.max(0, A * -0.35 + N * -0.45 + $ * 0.82), 18);
          b = 0.14 + 0.55 * I + 0.22 * v + 0.7 * L, h = 0.16 + 0.46 * I + 0.36 * v + 0.72 * L, E = 0.22 + 0.42 * I + 0.52 * v + 0.78 * L;
        }
        if (f > 0.05 && f < 0.18 && l > 0.36 && l < 0.68) {
          const A = (l - 0.36) / 0.32;
          b = 0.76 - A * 0.24, h = 0.56 - A * 0.21, E = 0.44 - A * 0.18;
        }
        if (f > 0.82 && f < 0.95 && l > 0.36 && l < 0.68)
          if (o)
            b = 0.05, h = 0.78, E = 0.15;
          else {
            const A = (l - 0.36) / 0.32;
            b = 0.12 + A * 0.12, h = 0.62 - A * 0.18, E = 0.78 - A * 0.12;
          }
      } else
        b = f, h = f, E = f, Math.abs(f - u) < 0.015 && (b = 0.22, h = 0.74, E = 0.97);
      const _ = (m * t + p) * 4;
      s[_] = ce(b), s[_ + 1] = ce(h), s[_ + 2] = ce(E), s[_ + 3] = 255;
    }
  }
  return { width: t, height: e, data: s };
}
function tc(t, e, n, i) {
  const a = Math.pow(2, i.exposure);
  let r = t * a, o = e * a, s = n * a;
  const c = i.temperature / 100, d = i.tint / 100;
  r *= 1 + c * 0.25 + d * 0.08, o *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, r = Math.max(0, r * i.gain[0] + i.lift[0]), o = Math.max(0, o * i.gain[1] + i.lift[1]), s = Math.max(0, s * i.gain[2] + i.lift[2]);
  const u = 1 / Math.max(0.05, i.gamma[0]), m = 1 / Math.max(0.05, i.gamma[1]), l = 1 / Math.max(0.05, i.gamma[2]);
  if (r = Math.pow(r, u), o = Math.pow(o, m), s = Math.pow(s, l), i.shadows !== 0 || i.highlights !== 0) {
    const f = Le(0.2126 * r + 0.7152 * o + 0.0722 * s), b = (1 - f) * (1 - f), h = f * f, E = i.shadows * 0.35 * b + i.highlights * 0.35 * h;
    r += E, o += E, s += E;
  }
  r = (r - 0.5) * i.contrast + 0.5, o = (o - 0.5) * i.contrast + 0.5, s = (s - 0.5) * i.contrast + 0.5;
  const p = 0.2126 * r + 0.7152 * o + 0.0722 * s;
  return r = p + (r - p) * i.saturation, o = p + (o - p) * i.saturation, s = p + (s - p) * i.saturation, [Le(r), Le(o), Le(s)];
}
function nc(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let i = 0; i < t.data.length; i += 4) {
    const a = (t.data[i] ?? 0) / 255, r = (t.data[i + 1] ?? 0) / 255, o = (t.data[i + 2] ?? 0) / 255, [s, c, d] = tc(a, r, o, e);
    n[i] = ce(s), n[i + 1] = ce(c), n[i + 2] = ce(d), n[i + 3] = t.data[i + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function ic(t, e, n) {
  const i = Le(n);
  if (i <= 0)
    return Ze(t);
  const a = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    const o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255, [d, u, m] = Xs(e, o, s, c);
    a[r] = ce(o + (d - o) * i), a[r + 1] = ce(s + (u - s) * i), a[r + 2] = ce(c + (m - c) * i), a[r + 3] = t.data[r + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: a };
}
function ac(t, e) {
  const { width: n, height: i } = t, a = new Uint8ClampedArray(t.data.length), r = n * 0.5, o = i * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = Le(e.opacity);
  for (let p = 0; p < i; p++)
    for (let f = 0; f < n; f++) {
      const b = f - r - e.translateX, h = p - o - e.translateY, E = b * c - h * d, _ = b * d + h * c, g = E * u + r, k = _ * m + o, w = (p * n + f) * 4;
      if (g < 0 || k < 0 || g >= n || k >= i || u === 0 || m === 0) {
        a[w] = 0, a[w + 1] = 0, a[w + 2] = 0, a[w + 3] = 0;
        continue;
      }
      const R = Math.floor(g), T = Math.floor(k), S = Math.min(n - 1, R + 1), A = Math.min(i - 1, T + 1), N = g - R, $ = k - T, I = (T * n + R) * 4, v = (T * n + S) * 4, L = (A * n + R) * 4, O = (A * n + S) * 4;
      for (let M = 0; M < 4; M++) {
        const x = t.data[I + M] ?? 0, y = t.data[v + M] ?? 0, C = t.data[L + M] ?? 0, F = t.data[O + M] ?? 0, U = x + (y - x) * N, D = C + (F - C) * N, z = U + (D - U) * $;
        a[w + M] = Math.round(M === 3 ? z * l : z);
      }
    }
  return { width: n, height: i, data: a };
}
function dn(t, e, n) {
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
function rc(t, e, n, i) {
  const { width: a, height: r } = t, o = new Uint8ClampedArray(t.data.length), s = Le(i);
  for (let c = 0; c < r; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, r) * e.height));
    for (let u = 0; u < a; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, a) * e.width)), l = (c * a + u) * 4, p = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, b = (t.data[l + 1] ?? 0) / 255, h = (t.data[l + 2] ?? 0) / 255, E = (t.data[l + 3] ?? 255) / 255, _ = (e.data[p] ?? 0) / 255, g = (e.data[p + 1] ?? 0) / 255, k = (e.data[p + 2] ?? 0) / 255, w = (e.data[p + 3] ?? 255) / 255 * s, R = dn(f, _, n), T = dn(b, g, n), S = dn(h, k, n);
      o[l] = ce(f + (R - f) * w), o[l + 1] = ce(b + (T - b) * w), o[l + 2] = ce(h + (S - h) * w), o[l + 3] = ce(Math.min(1, E + w * (1 - E)));
    }
  }
  return { width: a, height: r, data: o };
}
function oc(t, e) {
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
function Ot(t, e, n) {
  const { width: i, height: a } = t, r = new Uint8ClampedArray(t.data.length), o = e.length - 1 >> 1;
  for (let s = 0; s < a; s++)
    for (let c = 0; c < i; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -o; f <= o; f++) {
        const b = e[f + o] ?? 0, h = n ? Math.min(i - 1, Math.max(0, c + f)) : c, _ = ((n ? s : Math.min(a - 1, Math.max(0, s + f))) * i + h) * 4;
        d += (t.data[_] ?? 0) * b, u += (t.data[_ + 1] ?? 0) * b, m += (t.data[_ + 2] ?? 0) * b, l += (t.data[_ + 3] ?? 0) * b;
      }
      const p = (s * i + c) * 4;
      r[p] = Math.round(d), r[p + 1] = Math.round(u), r[p + 2] = Math.round(m), r[p + 3] = Math.round(l);
    }
  return { width: i, height: a, data: r };
}
function wn(t, e) {
  if (e.radius <= 0)
    return Ze(t);
  const n = oc(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return Ot(t, n, !0);
  if (e.direction === "vertical")
    return Ot(t, n, !1);
  const i = Ot(t, n, !0);
  return Ot(i, n, !1);
}
function sc(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return Ze(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    const o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255, d = 0.2126 * o + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[r] = ce(o * u * e.tint[0]), n[r + 1] = ce(s * u * e.tint[1]), n[r + 2] = ce(c * u * e.tint[2]), n[r + 3] = 255;
    } else
      n[r] = 0, n[r + 1] = 0, n[r + 2] = 0, n[r + 3] = 255;
  }
  const i = wn(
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
function gi(t, e, n) {
  const i = -0.168736 * t - 0.331264 * e + 0.5 * n, a = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [i, a];
}
function cc(t, e, n) {
  const i = Math.max(1e-5, e - t), a = Le((n - t) / i);
  return a * a * (3 - 2 * a);
}
function lc(t, e) {
  const [n, i] = gi(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), a = new Uint8ClampedArray(t.data.length);
  for (let r = 0; r < t.data.length; r += 4) {
    let o = (t.data[r] ?? 0) / 255, s = (t.data[r + 1] ?? 0) / 255, c = (t.data[r + 2] ?? 0) / 255;
    const d = (t.data[r + 3] ?? 255) / 255, [u, m] = gi(o, s, c), l = Math.hypot(u - n, m - i), p = cc(
      e.similarity,
      e.similarity + Math.max(1e-3, e.smoothness),
      l
    );
    if (e.spillSuppression > 0) {
      const f = (1 - p) * e.spillSuppression;
      if (e.keyColor[1] >= e.keyColor[2]) {
        const b = (o + c) * 0.5;
        s > b && (s = s - (s - b) * f);
      } else {
        const b = (o + s) * 0.5;
        c > b && (c = c - (c - b) * f);
      }
    }
    a[r] = ce(o), a[r + 1] = ce(s), a[r + 2] = ce(c), a[r + 3] = ce(d * p);
  }
  return { width: t.width, height: t.height, data: a };
}
function Tn(t, e = jn) {
  const n = Date.now(), i = fa(t.graph), a = /* @__PURE__ */ new Map();
  for (const d of t.luts ?? [])
    a.set(d.id, d);
  const r = /* @__PURE__ */ new Map(), o = [], s = [];
  for (const d of i.steps) {
    if (!d.reachable) {
      s.push(d.node.id);
      continue;
    }
    const u = d.primaryInputNodeId !== null ? r.get(d.primaryInputNodeId) ?? t.sourceFrame : t.sourceFrame;
    if (!d.willExecute) {
      r.set(d.node.id, Ze(u)), s.push(d.node.id);
      continue;
    }
    o.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        r.set(d.node.id, Ze(l));
        break;
      }
      case "color_grade": {
        r.set(d.node.id, nc(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? a.get(m.params.lutId) : void 0;
        l ? r.set(
          d.node.id,
          ic(u, l, m.params.intensity)
        ) : r.set(d.node.id, Ze(u));
        break;
      }
      case "transform": {
        r.set(d.node.id, ac(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? r.get(d.secondaryInputNodeId) ?? u : u;
        r.set(
          d.node.id,
          rc(u, l, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        r.set(
          d.node.id,
          wn(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        r.set(d.node.id, wn(u, m.params));
        break;
      }
      case "vfx_glow": {
        r.set(d.node.id, sc(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        r.set(d.node.id, lc(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? r.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? hi(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? hi(u.width, u.height, [0, 0, 0, 255]);
        r.set(
          d.node.id,
          Ys(u, l, m.params)
        );
        break;
      }
      case "output": {
        r.set(d.node.id, Ze(u));
        break;
      }
    }
  }
  return {
    frame: r.get(i.outputNodeId) ?? Ze(t.sourceFrame),
    plan: i,
    executedPassIds: o,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class dc {
  canvas = null;
  capability;
  constructor(e = jn) {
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
    const n = Tn(e, this.capability);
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
const mt = (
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
), uc = (
  /* wgsl */
  `
${mt}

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
), mc = (
  /* wgsl */
  `
${mt}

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
), fc = (
  /* wgsl */
  `
${mt}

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
), pc = (
  /* wgsl */
  `
${mt}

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
), hc = (
  /* wgsl */
  `
${mt}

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
), gc = (
  /* wgsl */
  `
${mt}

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
function bc(t) {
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
function vc(t, e) {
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
function pa() {
  return globalThis.navigator ?? null;
}
function yc(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((a) => a?.trim()).filter((a) => !!a), i = [...new Set(n)];
  return i.length > 0 ? e ? `${i.join(" · ")} (Fallback Adapter)` : i.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function kc(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : pa();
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
    const a = yc(i, n.isFallbackAdapter);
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
function nt(t, e, n, i) {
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
function Ic(t) {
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
class ol {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new dc(jn);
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
      const u = this.pendingFrame;
      return this.pendingFrame = null, u && this.fallbackRenderer.renderFrame(u), this.capability;
    }, o = await kc(n);
    if (a())
      return this.capability;
    if (!o.supported)
      return r(o);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : pa();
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
      const u = await d.requestDevice({ label: "ovs-webgpu-compositor" });
      if (a())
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
      const p = nt(
        u,
        "ovs-color-grade",
        uc,
        l
      ), f = nt(u, "ovs-lut-3d", mc, l), b = nt(
        u,
        "ovs-transform-blend",
        fc,
        l
      ), h = nt(u, "ovs-blur", pc, l), E = nt(u, "ovs-vfx-glow", hc, l), _ = nt(
        u,
        "ovs-vfx-chroma-key",
        gc,
        l
      ), g = nt(
        u,
        "ovs-vfx-transition",
        ua,
        l
      ), k = u.createSampler({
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
        linearSampler: k,
        colorGradePipeline: p,
        lut3dPipeline: f,
        transformBlendPipeline: b,
        blurPipeline: h,
        vfxGlowPipeline: E,
        vfxChromaKeyPipeline: _,
        vfxTransitionPipeline: g,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = o, this.initializing = !1;
      const w = this.pendingFrame;
      return this.pendingFrame = null, w && this.renderFrame(w), this.capability;
    } catch (d) {
      if (c && (c.destroy?.(), c = null), a())
        return this.capability;
      const u = d instanceof Error ? d.message : String(d);
      return r({
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU device/context initialization failed (${u}) — using Canvas2D fallback.`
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
      usage: ct.TEXTURE_BINDING | ct.COPY_DST
    }), o = Ws(n);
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
      usage: fi.UNIFORM | fi.COPY_DST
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
      return this.pendingFrame = e, Tn(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), i = this.gpuResources, a = fa(e.graph), r = Tn(e, this.capability), o = [], s = [], c = (d, u) => {
      const m = i.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: ct.TEXTURE_BINDING | ct.COPY_DST
      });
      return o.push(m), i.device.queue.writeTexture(
        { texture: m },
        u.data,
        { bytesPerRow: u.width * 4, rowsPerImage: u.height },
        { width: u.width, height: u.height, depthOrArrayLayers: 1 }
      ), m;
    };
    try {
      const { width: d, height: u } = e.sourceFrame, m = c("ovs-source-primary", e.sourceFrame), l = /* @__PURE__ */ new Map();
      if (l.set("primary", m), e.secondarySources)
        for (const [A, N] of Object.entries(e.secondarySources))
          l.set(A, c(`ovs-source-${A}`, N));
      let p = null;
      const f = () => (p || (p = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), p), b = /* @__PURE__ */ new Map();
      for (const A of e.luts ?? [])
        b.set(A.id, A);
      const h = (A) => {
        const N = i.device.createTexture({
          label: A,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: i.format,
          usage: ct.RENDER_ATTACHMENT | ct.TEXTURE_BINDING
        });
        return o.push(N), N;
      }, E = i.device.createCommandEncoder({ label: "ovs-frame-encoder" }), _ = i.context.getCurrentTexture().createView(), g = /* @__PURE__ */ new Map(), k = a.steps.filter(
        (A) => A.willExecute && A.node.kind !== "input" && A.node.kind !== "output"
      ), w = k.length > 0 ? k[k.length - 1].node.id : null, R = (A, N) => {
        for (let $ = N + 1; $ < a.steps.length; $++) {
          const I = a.steps[$];
          if (!(!I || !I.reachable || I.node.kind === "output") && (I.primaryInputNodeId === A || I.secondaryInputNodeId === A))
            return !0;
        }
        return !1;
      }, T = (A, N, $) => {
        const I = this.createUniformBuffer(
          i.device,
          `ovs-u-identity-${A}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(I);
        const v = i.device.createBindGroup({
          label: `ovs-bg-identity-${A}`,
          layout: i.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: i.linearSampler },
            { binding: 1, resource: N.createView() },
            { binding: 2, resource: { buffer: I } }
          ]
        }), L = E.beginRenderPass({
          label: `ovs-pass-identity-${A}`,
          colorAttachments: [
            {
              view: $,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        L.setPipeline(i.colorGradePipeline), L.setBindGroup(0, v), L.draw(3, 1, 0, 0), L.end();
      };
      let S = !1;
      for (let A = 0; A < a.steps.length; A++) {
        const N = a.steps[A];
        if (!N.reachable) continue;
        const $ = N.primaryInputNodeId !== null ? g.get(N.primaryInputNodeId) ?? m : m, I = N.secondaryInputNodeId !== null ? g.get(N.secondaryInputNodeId) ?? $ : $;
        if (!N.willExecute) {
          g.set(N.node.id, $);
          continue;
        }
        const { node: v } = N;
        if (v.kind === "input") {
          const y = l.get(v.params.sourceSlot) ?? m;
          g.set(v.id, y);
          continue;
        }
        if (v.kind === "output") {
          g.set(v.id, $);
          continue;
        }
        const L = v.id === w && !R(v.id, A), O = L ? null : h(`ovs-node-${v.id}`), M = O ? O.createView() : _;
        if (L && (S = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const y = v.params.radius, C = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), F = (U, D, z, X, H) => {
            const q = this.createUniformBuffer(
              i.device,
              `ovs-u-blur-${U}`,
              new Float32Array([X, H, y, C])
            );
            s.push(q);
            const J = i.device.createBindGroup({
              label: `ovs-bg-blur-${U}`,
              layout: i.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: D.createView() },
                { binding: 2, resource: { buffer: q } }
              ]
            }), ne = E.beginRenderPass({
              label: `ovs-pass-blur-${U}`,
              colorAttachments: [
                {
                  view: z,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            ne.setPipeline(i.blurPipeline), ne.setBindGroup(0, J), ne.draw(3, 1, 0, 0), ne.end();
          };
          if (v.params.direction === "both" && y > 0) {
            const U = h(`ovs-blur-h-${v.id}`);
            F(`${v.id}-h`, $, U.createView(), 1 / Math.max(1, d), 0), F(`${v.id}-v`, U, M, 0, 1 / Math.max(1, u));
          } else {
            const U = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), D = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            F(v.id, $, M, U, D);
          }
          O && g.set(v.id, O);
          continue;
        }
        const x = E.beginRenderPass({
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
            i.device,
            `ovs-u-grade-${v.id}`,
            bc(v.params)
          );
          s.push(y);
          const C = i.device.createBindGroup({
            label: `ovs-bg-grade-${v.id}`,
            layout: i.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: $.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          x.setPipeline(i.colorGradePipeline), x.setBindGroup(0, C), x.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const y = v.params.lutId ? b.get(v.params.lutId) : void 0;
          if (y) {
            const C = this.getOrUploadLutTexture(i, y), F = this.createUniformBuffer(
              i.device,
              `ovs-u-lut-${v.id}`,
              vc(y, v.params.intensity)
            );
            s.push(F);
            const U = i.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: i.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: $.createView() },
                { binding: 2, resource: i.linearSampler },
                { binding: 3, resource: C.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: F } }
              ]
            });
            x.setPipeline(i.lut3dPipeline), x.setBindGroup(0, U), x.draw(3, 1, 0, 0);
          } else {
            const C = this.createUniformBuffer(
              i.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(C);
            const F = i.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: i.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: i.linearSampler },
                { binding: 1, resource: $.createView() },
                { binding: 2, resource: { buffer: C } }
              ]
            });
            x.setPipeline(i.colorGradePipeline), x.setBindGroup(0, F), x.draw(3, 1, 0, 0);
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
            i.device,
            `ovs-u-xform-${v.id}`,
            y
          );
          s.push(C);
          const F = i.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: i.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: $.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          x.setPipeline(i.transformBlendPipeline), x.setBindGroup(0, F), x.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const y = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            Ic(v.params.mode),
            d / Math.max(1, u)
          ]), C = this.createUniformBuffer(
            i.device,
            `ovs-u-blend-${v.id}`,
            y
          );
          s.push(C);
          const F = i.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: i.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: $.createView() },
              { binding: 2, resource: I.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          x.setPipeline(i.transformBlendPipeline), x.setBindGroup(0, F), x.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_glow") {
          const y = this.createUniformBuffer(
            i.device,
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
          const C = i.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: i.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: $.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          x.setPipeline(i.vfxGlowPipeline), x.setBindGroup(0, C), x.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_chroma_key") {
          const y = this.createUniformBuffer(
            i.device,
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
          const C = i.device.createBindGroup({
            label: `ovs-bg-chroma-${v.id}`,
            layout: i.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: $.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          x.setPipeline(i.vfxChromaKeyPipeline), x.setBindGroup(0, C), x.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const y = Si(v.params.presetId), C = ma(
            v.params.progress,
            v.params.easing ?? "linear"
          ), F = this.createUniformBuffer(
            i.device,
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
          s.push(F);
          const U = i.device.createBindGroup({
            label: `ovs-bg-transition-${v.id}`,
            layout: i.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: i.linearSampler },
              { binding: 1, resource: $.createView() },
              { binding: 2, resource: I.createView() },
              { binding: 3, resource: { buffer: F } }
            ]
          });
          x.setPipeline(i.vfxTransitionPipeline), x.setBindGroup(0, U), x.draw(3, 1, 0, 0);
        }
        x.end(), O && g.set(v.id, O);
      }
      if (!S) {
        const A = g.get(a.outputNodeId) ?? m;
        T(a.outputNodeId, A, _);
      }
      i.device.queue.submit([E.finish()]);
      for (const A of o)
        A.destroy();
      for (const A of s)
        A.destroy();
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
  Qc as $,
  Ec as A,
  Xo as B,
  Gr as C,
  ti as D,
  Lc as E,
  Dc as F,
  $c as G,
  Ps as H,
  Us as I,
  Gc as J,
  Vs as K,
  qc as L,
  Rc as M,
  Ce as N,
  Oc as O,
  Nc as P,
  Pr as Q,
  Ac as R,
  il as S,
  V as T,
  el as U,
  Zc as V,
  ol as W,
  Wc as X,
  Kc as Y,
  Yc as Z,
  Jc as _,
  hi as a,
  tl as a0,
  nl as a1,
  Hr as a2,
  wc as a3,
  Xr as b,
  al as c,
  Gi as d,
  fa as e,
  Tc as f,
  rl as g,
  Sc as h,
  $n as i,
  Hc as j,
  jc as k,
  Bc as l,
  zc as m,
  yr as n,
  Cc as o,
  kc as p,
  Pc as q,
  Tn as r,
  Uc as s,
  Xc as t,
  vt as u,
  Vc as v,
  j as w,
  Fc as x,
  Fn as y,
  ea as z
};
