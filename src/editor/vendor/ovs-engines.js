/* Bundled offline from IcestoneTech/video-studio-core@8b69f1434fee599eeee6e6a0728f4eb5d6abd3bb (@ovs/workbench-ui) */
import { C as ci, P as ua, O as li, a as di, b as lo, M as Nt, c as an, d as $t, e as uo, f as Pt, g as mo, h as se, v as ma, G as xn, i as fo, j as he, s as Ht, k as ne, T as ho, H as po, l as go, m as bo, F as vo, V as fa, A as ui, n as mi, o as yo, p as Mo, q as xo, r as ko, t as Gt, u as fi, w as kn, x as Io, y as ae, z as we, B as Ee, D as _o, E as Ke, I as Ye, J as hi, L as pi, K as Re, N as gi, R as In, Q as Oe, S as So, U as hn, W as wn, X as Xn, Y as wo, Z as To, _ as Eo, $ as Ao, a0 as Co, a1 as Ro } from "./core-schema.js";
import { e as Te, f as Jt, s as B, n as q, b as ye, g as bi, r as _n, o as de, a as ce, l as je, d as Oo, Z as zt, u as vi } from "./zod-vendor.js";
import { c as No } from "./anime-vendor.js";
Te([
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
const $o = Jt([
  B(),
  q().finite(),
  ye(),
  bi()
]), Po = _n(B(), $o), Lo = /* @__PURE__ */ new Set([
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
]), Fo = [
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
], Do = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, Uo = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], Je = "[REDACTED]";
function yi(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function Tn(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Bo(t) {
  return yi(t).join("_");
}
function mn(t, e) {
  const n = yi(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === Bo(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (Lo.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of Fo)
      if (i === r && o === s)
        return !0;
  }
  return Do.test(t);
}
function Ie(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const a = [...new Set(e.secretValues)].filter((i) => i.length > 0).sort((i, o) => o.length - i.length);
    for (const i of a) {
      if (n === i)
        return Je;
      if (i.length >= 3)
        n.includes(i) && (n = n.split(i).join(Je));
      else if (i.length === 2) {
        const o = new RegExp(
          `(?<![A-Za-z0-9])${Tn(i)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(o, Je);
      } else {
        const o = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${Tn(i)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(o, Je);
      }
    }
  }
  for (const a of Uo)
    n = n.replace(a, Je);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const a of e.secretEnvVars) {
      if (!a)
        continue;
      const i = new RegExp(
        `(["']?${Tn(a)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(i, Je);
    }
  return n;
}
const zo = 8;
function pt(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > zo)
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
    r !== void 0 && (o.code = pt(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = pt(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (mn(c, e) ? o[c] = Je : o[c] = pt(d, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => pt(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      mn(c, e) ? o[c] = Je : o[c] = pt(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => pt(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    mn(o, e) ? i[o] = Je : i[o] = pt(r, e, n + 1, a);
  return Object.freeze(i);
}
function ha(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    mn(a, e) ? n[a] = Je : typeof i == "string" ? n[a] = Ie(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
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
    super(Ie(n, a.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = a.connectorId, this.retryable = a.retryable ?? Vo(e), this.details = ha(
      a.details,
      a.redactionContext
    ), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map(
        (i) => Ie(i, a.redactionContext)
      )
    ), a.cause !== void 0 && (this.cause = pt(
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
function Vo(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function Le(t) {
  return t instanceof W;
}
function jo(t, e) {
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
const Mi = "1.0.0", xi = Te([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), Ho = Te([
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
]), Go = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, Wo = B().regex(
  Go,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), ki = Jt([
  Ho,
  Wo
]), Ii = Te([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), Ra = /^[a-z0-9][a-z0-9._-]{1,63}$/, Xo = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, qo = /^[A-Z][A-Z0-9_]{1,127}$/, Ko = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function Yo(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function pa(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), a = e.lastIndexOf(":");
  if (n !== a)
    return null;
  if (n !== -1) {
    const i = e.slice(0, n).toLowerCase(), o = e.slice(n + 1);
    return !i || !Yo(o) ? null : { host: i, port: o };
  }
  return { host: e.toLowerCase() };
}
function ga(t, e) {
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
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => Ko.test(i));
}
function Zo(t) {
  const e = pa(t);
  return e ? ga(e.host, !0) : !1;
}
function _i(t) {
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
  const i = pa(n);
  return !i || !ga(i.host, !1) ? null : i;
}
function qn(t, e) {
  const n = _i(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = pa(a);
    if (!(!i || !ga(i.host, !0)) && (i.port ?? void 0) === (n.port ?? void 0)) {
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
function Oa(t, e) {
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
const Jo = B().min(1).refine(Zo, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), Qo = B().min(1).refine((t) => Kn(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), er = B().regex(
  qo,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), tr = de({
  networkHosts: ce(Jo).default([]),
  filesystemRoots: ce(Qo).default([]),
  requiresHostBinary: ye().default(!1),
  secretEnvVars: ce(er).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), Si = de({
  id: B().regex(
    Ra,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: B().regex(Xo, "Connector version must be valid SemVer"),
  displayName: B().min(1).max(120),
  description: B().max(500).optional(),
  kind: xi,
  capabilities: ce(ki).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: tr,
  fallbackStrategy: Ii,
  fallbackConnectorId: B().regex(
    Ra,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: ye().default(!1),
  providerId: ua.optional(),
  tier: ci.optional(),
  headlessOnly: ye().optional()
});
function wi(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: zt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: zt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: zt.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: zt.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: zt.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const nr = Si.superRefine(wi), ar = de({
  kind: je("stdio"),
  command: B().min(1),
  args: ce(B()),
  cwd: B().min(1).optional()
}), ir = de({
  kind: je("streamable-http"),
  endpointUrl: B().url(),
  authHeaderName: B().min(1).optional(),
  authSecretEnvVar: B().min(1).optional()
}), or = Oo("kind", [
  ar,
  ir
]), rr = Te([
  "passthrough",
  "ovs_standard_adapter"
]), sr = de({
  capability: B().min(1),
  mcpToolName: B().min(1),
  inputMappingMode: rr,
  timeoutMs: q().int().positive().optional()
}), cr = Si.extend({
  kind: je("mcp-external"),
  headlessOnly: je(!0),
  tier: je("external_enhanced"),
  isMock: je(!1).default(!1),
  transport: or,
  toolBindings: ce(sr).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(wi);
function Ti(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function lt(t) {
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
const lr = "manim_python_renderer", Ei = "ovs_builtin_math_explainer";
lt(
  {
    id: Ei,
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
lt({
  id: lr,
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
  fallbackConnectorId: Ei,
  isMock: !1,
  tier: "external_enhanced"
});
const Ai = Te([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), pn = de({
  connectorId: B().min(1).optional(),
  status: Ai,
  latencyMs: q().finite().nonnegative(),
  checkedAt: B().min(1),
  diagnostics: Po.default({}),
  remediationHints: ce(B().min(1)).default([])
}), dr = de({
  total: q().int().nonnegative(),
  ready: q().int().nonnegative(),
  degraded: q().int().nonnegative(),
  unavailable: q().int().nonnegative(),
  misconfigured: q().int().nonnegative()
});
de({
  overallStatus: Ai,
  checkedAt: B().min(1),
  totalDurationMs: q().finite().nonnegative(),
  counts: dr,
  reports: _n(B(), pn),
  entries: ce(pn)
});
function ur(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function Se(t, e, n) {
  const a = pn.parse(e), i = ha(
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
const mr = de({
  networkHosts: ce(B()),
  filesystemRoots: ce(B()),
  requiresHostBinary: ye(),
  requiredSecretEnvVars: ce(B()),
  missingSecretEnvVars: ce(B())
}), fr = de({
  id: B().min(1),
  version: B().min(1),
  displayName: B().min(1),
  kind: xi,
  tier: ci.optional(),
  headlessOnly: ye().optional(),
  capabilities: ce(ki),
  fallbackStrategy: Ii,
  fallbackConnectorId: B().nullable(),
  isMock: ye(),
  sandboxSummary: mr,
  health: pn.nullable()
}), hr = de({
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
}), pr = de({
  schemaVersion: je(di),
  coreSchemaVersion: je(li),
  connectorSdkVersion: je(Mi),
  generatedAt: B().min(1),
  generatedAtMs: q().int().nonnegative(),
  summary: hr,
  connectors: ce(fr)
});
function Na() {
  return globalThis;
}
class gr {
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
function $a(t, e, n) {
  const a = new gr();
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
    const h = Na();
    typeof h.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = h.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (Na().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (h) => a.signal.aborted ? (h.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, b) => {
    let p = !1;
    const S = (I) => {
      p || (p = !0, s.delete(S), b(I));
    };
    s.add(S), h.then(
      (I) => {
        s.delete(S), !p && (p = !0, f(I));
      },
      (I) => {
        s.delete(S), !p && (p = !0, b(I));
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
const br = 5e3, vr = 3e4;
function yr(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Pa(t, e, n) {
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
class Mr {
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
    return jo(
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
      n = lt(e.manifest);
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
    const i = Pa(
      n.timeoutMs,
      br,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = $a(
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
        hasSecretEnv: (p) => a.manifest.sandbox.secretEnvVars.includes(p) ? this.hasEnvVar(p) : !1,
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
      const b = Se(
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
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || Le(d) && d.code === "TIMEOUT", l = s.isParentAborted() || Le(d) && d.code === "ABORTED", h = Le(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? Ie(d.message, c) : Ie(String(d), c), b = Se(
        e,
        {
          connectorId: e,
          status: h,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: Le(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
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
    const s = ur(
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
    const o = Pa(
      a.timeoutMs,
      vr,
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
      ), A = Math.max(0, this.now() - r), N = i.manifest.isMock, _ = Object.freeze(N ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: x,
        durationMs: A,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: N,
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
      const A = this.normalizeInvocationError(
        x,
        l.manifest
      );
      throw new W(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${A.code})`,
        {
          connectorId: l.manifest.id,
          retryable: A.retryable,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackErrorCode: A.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ...A.remediationHints
          ],
          redactionContext: this.buildRedactionContext(l.manifest),
          cause: A
        }
      );
    }
    const h = Math.max(0, this.now() - r), f = s.code === "TIMEOUT" ? o : Math.max(1, o - h), b = await this.executeSingle(
      l,
      n,
      a,
      f,
      !0
    ), p = Math.max(0, this.now() - r), S = l.manifest.isMock || c === "mock_sandbox", I = `${s.code}: ${s.message}`, g = [
      `Routed '${i.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return S && g.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: i.manifest.id,
      output: b,
      durationMs: p,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: I,
      isMock: S,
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
        const l = m.lastHealth ? Se(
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
          tier: Ti(m.manifest),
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
    ), u = pr.parse({
      schemaVersion: di,
      coreSchemaVersion: li,
      connectorSdkVersion: Mi,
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
    return yr(u);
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
        if (!qn(a, e.sandbox.networkHosts))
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
        if (this.env.allowedNetworkHosts && !qn(a, this.env.allowedNetworkHosts))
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
        if (!Oa(a, e.sandbox.filesystemRoots))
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
        if (this.env.allowedFilesystemRoots && !Oa(a, this.env.allowedFilesystemRoots))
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
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = $a(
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
    if (Le(e))
      return new W(e.code, e.message, {
        connectorId: e.connectorId ?? a,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: i,
        cause: e.cause ?? e
      });
    const o = e instanceof Error ? Ie(e.message, i) : Ie(String(e), i);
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
const xr = de({
  preferExternalEnhanced: ye().default(!0),
  silentBuiltinFallback: ye().default(!0),
  forbidMockForProductionOutput: ye().default(!0)
}), kr = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), Wt = "Using built-in engine (optional external MCP upgrades available)", La = "Built-in offline motion engine active ($0.00); optional local Manim upgrade available for formula/architecture animations.";
function Ir(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function En(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = Ir(i);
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
async function An(t, e, n = {}) {
  const a = xr.parse({
    ...kr,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (h) => h.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const h of i) {
    const f = Ti(h);
    f === "external_enhanced" ? o.push(h) : f === "builtin_baseline" ? r.push(h) : s.push(h);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      o.map(
        (h) => En(t, h, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (h) => En(t, h, "builtin_baseline", n)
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
      ).join("; ")}]; silently fell back to built-in baseline` : void 0, p = e === "dcc:math-animation" ? La : Wt;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !0,
        ...b !== void 0 ? { fallbackReason: b } : {},
        notice: p
      });
    }
  } else {
    const h = l[0];
    if (h) {
      const b = e === "dcc:math-animation" ? La : Wt;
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
        (b) => En(t, b, "dev_mock_only", n)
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
const _r = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), Sr = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), wr = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ..._r,
  ...Sr,
  ...wr,
  ...lo
});
const Tr = "1.0.0", Er = Te([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), Ci = Te([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), Ar = Te([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
Te([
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
const Cr = Te([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), Ri = Jt([
  B(),
  q().finite(),
  ye()
]), Rr = de({
  id: B().min(1),
  name: B().min(1),
  kind: Cr,
  defaultValue: Ri,
  required: ye().default(!1),
  min: q().finite().optional(),
  max: q().finite().optional(),
  description: B().optional()
}), Oi = de({
  id: B().min(1),
  name: B().min(1),
  format: Ci,
  requiredPlugins: ce(B().min(1)).default([]),
  params: ce(Rr).default([]),
  sourcePath: B().min(1).optional(),
  compName: B().min(1).optional(),
  width: q().int().positive().default(1920),
  height: q().int().positive().default(1080),
  fps: q().finite().positive().default(24),
  durationSec: q().finite().positive().default(5)
}), Or = de({
  status: Ar,
  platform: B().min(1),
  aerenderPath: B().min(1).nullable(),
  version: B().min(1).nullable(),
  installedPlugins: ce(B().min(1)).default([]),
  probeDurationMs: q().finite().nonnegative(),
  diagnostics: _n(
    B(),
    Jt([B(), q().finite(), ye(), bi()])
  ).default({})
}), Nr = /^[A-Z][A-Z0-9_]{1,127}$/;
function $r(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const Pr = de({
  endpoint: B().min(1).refine($r, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: B().regex(
    Nr,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: ce(B().min(1)).default([]),
  enabled: ye().default(!0),
  healthy: ye().optional(),
  timeoutMs: q().int().positive().max(6e5).default(3e4)
}), Lr = Te([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), Ot = de({
  compId: B().min(1),
  templateId: B().min(1),
  templateFormat: Ci,
  executionMode: Er,
  fidelity: Lr,
  isMock: ye(),
  projectPath: B().min(1).optional(),
  compName: B().min(1).optional(),
  outputUri: B().min(1),
  paramValues: _n(B(), Ri).default({}),
  renderedAt: B().min(1),
  warnings: ce(B()).default([]),
  mappedParams: ce(B()).optional(),
  unmappedParams: ce(B()).optional()
});
class st extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(Ie(n)), this.name = "AeBridgeError", this.code = e, this.retryable = a.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = ha(a.details), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map((i) => Ie(i))
    ), a.cause !== void 0 && (this.cause = a.cause);
  }
}
function Fa(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Cn(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(Fa)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = Fa(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function Fr(t) {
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
function Da() {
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
function Dr(t) {
  const e = Oi.parse(t.template), n = Or.parse(t.hostDiscovery), a = t.remoteNode ? Pr.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? Cn(r, n.installedPlugins) : [...r], c = o ? Cn(r, a?.availablePlugins ?? []) : [...r], d = i && s.length === 0, u = o && c.length === 0;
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
    const m = i ? s : o ? c : Cn(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: Fr(m),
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
    remediationOptions: Da(),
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
    remediationOptions: Da(),
    warnings: Object.freeze([])
  });
}
function ue(t) {
  return Object.freeze(t);
}
const Ur = Object.freeze([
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
      ue({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      ue({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      ue({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F8FAFC",
        required: !1
      }),
      ue({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      ue({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      ue({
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
      ue({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      ue({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      ue({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#A78BFA",
        required: !1
      }),
      ue({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#EEF2FF",
        required: !1
      }),
      ue({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      ue({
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
      ue({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      ue({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      ue({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#34D399",
        required: !1
      }),
      ue({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      ue({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      ue({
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
      ue({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      ue({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      ue({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      ue({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#FBBF24",
        required: !1
      }),
      ue({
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
      ue({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !0
      }),
      ue({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#0F172A",
        required: !1
      }),
      ue({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      ue({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      ue({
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
      ue({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      ue({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      ue({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      ue({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#0C0E13",
        required: !1
      }),
      ue({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      ue({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function Ni(t) {
  return Ur.find((e) => e.id === t);
}
function Me(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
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
function Ua(t) {
  return 1 - (1 - ze(t)) ** 3;
}
function Br(t) {
  const e = ze(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Rn(t, e, n, a) {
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
function $i(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = ze(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Rn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && Rn(a, (l * t + h) * 4, i.color, o);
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
          const h = Math.max(0, Math.floor(u + m * s)), f = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), b = l % 3, p = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = p; I < S; I++)
            for (let g = h; g < f; g++)
              (g - h + (I - p) + l) % 5 !== 0 && Rn(a, (I * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function zr(t, e) {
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
function Vr(t) {
  const e = Ni(t.templateId);
  if (!e)
    throw new st(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, d = r > 1 ? s / (r - 1) : 1, u = Ua(Math.min(1, d / 0.25)), m = zr(e, t.params), l = n / 1920, h = a / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const p = String(m.headline ?? ""), S = String(m.subheadline ?? ""), I = Me(String(m.primaryColor ?? "#F8FAFC")), g = Me(String(m.accentColor ?? "#38BDF8")), x = Number(m.fontSize ?? 92) * h;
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
      const N = Math.round(n * 0.42 * u);
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round((n - N) / 2),
        y: Math.round(a * 0.52),
        width: N,
        height: Math.max(2, Math.round(10 * h)),
        color: g,
        opacity: u
      }), f.push({
        kind: "text",
        id: "headline",
        text: p,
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
        color: g,
        opacity: Ua(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const p = String(m.speakerName ?? ""), S = String(m.speakerRole ?? ""), I = Me(String(m.brandColor ?? "#A78BFA")), g = Me(String(m.textColor ?? "#EEF2FF")), x = Number(m.offsetX ?? 96) * l, A = !!(m.showAccentRail ?? !0), N = Math.round(n * 0.38 * u), _ = Math.max(12, Math.round(a * 0.14)), C = Math.round(a * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x,
        y: C,
        width: N,
        height: _,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: u
      }), A && f.push({
        kind: "rect",
        id: "rail",
        x,
        y: C,
        width: Math.max(2, Math.round(12 * l)),
        height: _,
        color: I,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: p,
        x: x + Math.round(32 * l),
        y: C + Math.round(_ * 0.48),
        fontSize: Math.max(8, 42 * h),
        color: g,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: S,
        x: x + Math.round(32 * l),
        y: C + Math.round(_ * 0.82),
        fontSize: Math.max(6, 24 * h),
        color: I,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const p = String(m.featureTitle ?? ""), S = String(m.badgeLabel ?? ""), I = Me(String(m.accentColor ?? "#34D399")), g = Math.round(Number(m.anchorX ?? 0.62) * n), x = Math.round(Number(m.anchorY ?? 0.42) * a);
      if (!!(m.showPulse ?? !0)) {
        const C = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: g,
          cy: x,
          radius: Math.max(3, 24 * h * C),
          color: I,
          opacity: 0.35 * u
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: g,
        cy: x,
        radius: Math.max(2, 10 * h),
        color: I,
        opacity: u
      });
      const N = Math.min(n - Math.round(n * 0.3), g + Math.round(36 * l)), _ = Math.max(8, x - Math.round(44 * h));
      f.push({
        kind: "rect",
        id: "callout_box",
        x: N,
        y: _,
        width: Math.max(20, Math.round(n * 0.28 * u)),
        height: Math.max(12, Math.round(88 * h)),
        color: { r: 15, g: 23, b: 42, a: 235 },
        opacity: u
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: S,
        x: N + Math.round(18 * l),
        y: _ + Math.round(32 * h),
        fontSize: Math.max(6, 20 * h),
        color: I,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: p,
        x: N + Math.round(18 * l),
        y: _ + Math.round(68 * h),
        fontSize: Math.max(7, 26 * h),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const p = Number(m.metricTarget ?? 10), S = String(m.metricSuffix ?? ""), I = String(m.metricLabel ?? ""), g = Me(String(m.accentColor ?? "#FBBF24")), A = !!(m.animateCountUp ?? !0) ? Math.round(p * u) : p, N = Math.round(n * 0.32), _ = Math.round(a * 0.22), C = Math.round(n * 0.08), w = Math.round(a * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: C,
        y: w,
        width: N,
        height: _,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: u
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: C,
        y: w,
        width: Math.round(N * u),
        height: Math.max(2, Math.round(8 * h)),
        color: g,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${A}${S}`,
        x: C + Math.round(28 * l),
        y: w + Math.round(_ * 0.56),
        fontSize: Math.max(10, 64 * h),
        color: g,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: I,
        x: C + Math.round(28 * l),
        y: w + Math.round(_ * 0.84),
        fontSize: Math.max(6, 24 * h),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const p = Me(String(m.primaryColor ?? "#38BDF8")), S = Me(String(m.secondaryColor ?? "#0F172A")), I = String(m.brandMarkText ?? "ORCA"), g = Number(m.stripeWidthRatio ?? 0.18), x = !!(m.reverseDirection ?? !1), A = Br(d), N = n * (1 + g), _ = x ? n - A * N : A * N - n * g, C = Math.max(4, Math.round(n * g));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(_ - (x ? -C : n * 0.45)),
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
        width: C,
        height: a,
        color: p,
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
      const p = String(m.brandName ?? ""), S = String(m.ctaText ?? ""), I = Me(String(m.primaryColor ?? "#38BDF8")), g = Me(String(m.backgroundColor ?? "#0C0E13"));
      !!(m.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: g,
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
        text: p,
        x: n / 2,
        y: a * 0.56,
        fontSize: Math.max(10, 68 * h),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "center"
      });
      const A = Math.round(n * 0.28), N = Math.max(10, Math.round(64 * h));
      f.push({
        kind: "rect",
        id: "cta_pill",
        x: Math.round((n - A) / 2),
        y: Math.round(a * 0.66),
        width: A,
        height: N,
        color: I,
        opacity: u
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: S,
        x: n / 2,
        y: Math.round(a * 0.66 + N * 0.7),
        fontSize: Math.max(6, 26 * h),
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: u,
        align: "center"
      });
      break;
    }
  }
  const b = $i(n, a, f);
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
function zl(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps)
    t.save(), t.globalAlpha = ze(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect" ? t.fillRect(n.x, n.y, n.width, n.height) : n.kind === "circle" ? (t.beginPath(), t.arc(n.cx, n.cy, n.radius, 0, Math.PI * 2), t.fill()) : n.kind === "text" && (t.font = `600 ${Math.round(n.fontSize)}px Inter, sans-serif`, t.textAlign = n.align ?? "left", t.fillText(n.text, n.x, n.y)), t.restore();
}
function ke(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function gn(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(ze(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function bn(t) {
  const e = ke(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: ze(n), y: a };
}
function Ba(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function Pi(t, e, n) {
  const a = ze(t);
  if (!e || !n) return a;
  const i = ze(e.x), o = e.y, r = ze(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    Ba(m, i, r) < a ? c = m : d = m;
  }
  return Ba((c + d) * 0.5, o, s);
}
function Yn(t, e) {
  const n = ke(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => ke(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, d = bn(r.o), u = bn(r.i), m = r.h === 1 || r.h === !0;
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
function fn(t, e) {
  const n = ke(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => ke(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), d = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const b = Number(s[0] ?? u[0]), p = Number(s[1] ?? u[1]);
        m = [Number.isFinite(b) ? b : u[0], Number.isFinite(p) ? p : u[1]];
      }
      const l = bn(o.o), h = bn(o.i), f = o.h === 1 || o.h === !0;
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
function Et(t, e) {
  return fn(t, e).staticValue;
}
function on(t, e) {
  return Yn(t, e).staticValue;
}
function Li(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = ke(m);
    if (!l) continue;
    const h = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (h === "gr" && Array.isArray(l.it))
      n.push(...Li(l.it, f));
    else if (h === "rc")
      a.push({
        kind: "rect",
        name: f,
        position: Et(l.p, [0, 0]),
        size: Et(l.s, [120, 80]),
        roundness: on(l.r, 0)
      });
    else if (h === "el")
      a.push({
        kind: "ellipse",
        name: f,
        position: Et(l.p, [0, 0]),
        size: Et(l.s, [100, 100])
      });
    else if (h === "sh") {
      const b = ke(l.ks), p = ke(b?.k), S = Array.isArray(p?.v) ? p.v : [], I = [];
      for (const g of S)
        if (Array.isArray(g) && g.length >= 2) {
          const x = Number(g[0]), A = Number(g[1]);
          Number.isFinite(x) && Number.isFinite(A) && I.push([x, A]);
        }
      I.length >= 2 && a.push({
        kind: "path",
        name: f,
        vertices: I,
        closed: !!(p?.c ?? !0)
      });
    } else if (h === "fl") {
      const b = ke(l.c);
      if (b && Array.isArray(b.k)) {
        const p = gn(b.k);
        p && (i = p);
      }
      o = ze(on(l.o, 100) / 100);
    } else if (h === "st") {
      const b = ke(l.c);
      if (b && Array.isArray(b.k)) {
        const p = gn(b.k);
        p && (r = p);
      }
      s = Math.max(1, on(l.w, 2)), c = ze(on(l.o, 100) / 100);
    } else h === "tr" && (d = Et(l.p, [0, 0]), u = Et(l.s, [100, 100]));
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
function Fi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = ke(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = ke(n.c);
          if (a && Array.isArray(a.k)) {
            const i = gn(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = Fi(n.it);
          if (a) return a;
        }
      }
    }
}
function jr(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new st(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = ke(e);
  if (!n)
    throw new st(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new st(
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
    throw new st(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = ke(n.layers[m]);
    if (!l) continue;
    const h = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${h}`, b = l.ty, p = b === 1 ? "solid" : b === 3 ? "null" : b === 4 ? "shape" : b === 5 ? "text" : "other", S = ke(l.ks) ?? {}, I = Yn(S.o, 100), g = fn(S.p, [a / 2, i / 2]), x = fn(S.s, [100, 100]), A = Yn(S.r, 0), N = fn(S.a, [0, 0]);
    let _, C, w, O, F, y;
    if (p === "solid")
      typeof l.sc == "string" && (w = l.sc, u.push(f)), O = typeof l.sw == "number" ? l.sw : a, F = typeof l.sh == "number" ? l.sh : i;
    else if (p === "shape")
      y = Li(l.shapes, f), w = Fi(l.shapes), w && u.push(f);
    else if (p === "text") {
      const v = ke(l.t), L = ke(v?.d), $ = Array.isArray(L?.k) ? L.k : [], k = ke($[0]), E = ke(k?.s);
      E && (typeof E.t == "string" && (_ = E.t, d.push(f)), typeof E.s == "number" && E.s > 0 && (C = E.s), w = gn(E.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: h,
        name: f,
        kind: p,
        inPoint: typeof l.ip == "number" ? l.ip : r,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: I,
        position: g,
        scale: x,
        rotation: A,
        anchor: N,
        ...y && y.length > 0 ? { shapeGroups: y } : {},
        ..._ !== void 0 ? { text: _ } : {},
        ...C !== void 0 ? { fontSize: C } : {},
        ...w !== void 0 ? { colorHex: w } : {},
        ...O !== void 0 ? { solidWidth: O } : {},
        ...F !== void 0 ? { solidHeight: F } : {}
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
function za(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Pi(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * d;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function On(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Pi(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * d,
        o.s[1] + (u[1] - o.s[1]) * d
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function At(t, e, n, a, i, o, r, s, c) {
  const d = (t - i) * r, u = (e - o) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, a + d * l + u * m];
}
function Hr(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], h = s >= l.inPoint && s < l.outPoint, f = ze(za(l.opacity, s) / 100), b = On(l.position, s), p = On(l.scale, s), S = za(l.rotation, s), I = On(l.anchor, s), g = n.textOverrides?.[l.name], x = n.colorOverrides?.[l.name], A = g ?? l.text, N = Me(x ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: h,
        opacity: f,
        position: b,
        scale: p,
        rotationDeg: S,
        anchor: I,
        ...A !== void 0 ? { text: A } : {},
        color: N
      })
    ), !h || f <= 0) continue;
    const _ = b[0] * o, C = b[1] * r, w = I[0] * o, O = I[1] * r, F = Math.max(0.05, p[0] / 100), y = Math.max(0.05, p[1] / 100), v = S * Math.PI / 180;
    if (l.kind === "solid") {
      const L = (l.solidWidth ?? t.width) * o * F, $ = (l.solidHeight ?? t.height) * r * y, [k, E] = At(0, 0, _, C, w, O, F, y, v);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: k - L / 2,
        y: E - $ / 2,
        width: L,
        height: $,
        color: N,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let L = 0;
        for (const $ of l.shapeGroups) {
          const k = $.offset[0] * o, E = $.offset[1] * r, M = F * Math.max(0.05, $.scale[0] / 100), T = y * Math.max(0.05, $.scale[1] / 100), R = x ? N : Me($.fillHex ?? $.strokeHex ?? l.colorHex ?? "#FFFFFF"), P = f * ($.fillHex ? $.fillOpacity : $.strokeOpacity);
          for (const D of $.items)
            if (L += 1, D.kind === "rect") {
              const [z, X] = At(
                k + D.position[0] * o,
                E + D.position[1] * r,
                _,
                C,
                w,
                O,
                M,
                T,
                v
              ), U = Math.max(2, D.size[0] * o * M), j = Math.max(2, D.size[1] * r * T);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${L}`,
                x: z - U / 2,
                y: X - j / 2,
                width: U,
                height: j,
                color: R,
                opacity: P,
                cornerRadius: D.roundness * Math.min(o, r)
              });
            } else if (D.kind === "ellipse") {
              const [z, X] = At(
                k + D.position[0] * o,
                E + D.position[1] * r,
                _,
                C,
                w,
                O,
                M,
                T,
                v
              ), U = Math.max(
                2,
                (D.size[0] * o * M + D.size[1] * r * T) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${L}`,
                cx: z,
                cy: X,
                radius: U,
                color: R,
                opacity: P
              });
            } else if (D.kind === "path" && D.vertices.length >= 2) {
              let z = 1 / 0, X = 1 / 0, U = -1 / 0, j = -1 / 0;
              for (const [K, Q] of D.vertices) {
                const [le, Y] = At(
                  k + K * o,
                  E + Q * r,
                  _,
                  C,
                  w,
                  O,
                  M,
                  T,
                  v
                );
                z = Math.min(z, le), X = Math.min(X, Y), U = Math.max(U, le), j = Math.max(j, Y);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${L}`,
                x: z,
                y: X,
                width: Math.max(2, U - z),
                height: Math.max(2, j - X),
                color: R,
                opacity: P
              });
            }
        }
      } else {
        const L = Math.max(8, t.width * 0.25 * o * F), $ = Math.max(8, t.height * 0.12 * r * y), [k, E] = At(0, 0, _, C, w, O, F, y, v);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: k - L / 2,
          y: E - $ / 2,
          width: L,
          height: $,
          color: N,
          opacity: f
        });
      }
    else if (l.kind === "text" && A !== void 0) {
      const [L, $] = At(0, 0, _, C, w, O, F, y, v);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: A,
        x: L,
        y: $,
        fontSize: Math.max(8, (l.fontSize ?? 48) * r * y),
        color: N,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = $i(a, i, d);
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
const Gr = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], Wr = Te(
  Gr
), Nn = B().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Di = de({
  title: B().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: B().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: Nn.default("#38BDF8"),
  textColor: Nn.default("#F8FAFC"),
  backdropColor: Nn.default("#0F172A"),
  kpiValue: q().finite().min(0).max(1e6).default(98),
  kpiSuffix: B().trim().max(24).default("%"),
  progress: q().finite().min(0).max(1).default(0.86),
  badgeLabel: B().trim().max(40).default("NEW"),
  ctaText: B().trim().max(64).default("立即体验"),
  anchorX: q().finite().min(0.08).max(0.92).default(0.58),
  anchorY: q().finite().min(0.12).max(0.88).default(0.42),
  captionWords: ce(B().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: q().finite().min(0.5).max(30).default(3),
  transparentBg: ye().default(!0)
}).strict();
function ut(t) {
  return Object.freeze(Di.parse(t));
}
const ba = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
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
    defaultParams: ut({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), Xr = new Map(ba.map((t) => [t.id, t]));
function Vl() {
  return ba;
}
function qr(t) {
  return Xr.get(t) ?? ba[0];
}
function gt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function $n(t, e, n, a) {
  const i = gt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Kr(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = gt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            $n(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && $n(a, (l * t + h) * 4, i.color, o);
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
          ), b = l % 3, p = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = p; I < S; I++)
            for (let g = h; g < f; g++)
              (g - h + (I - p) + l) % 5 !== 0 && $n(a, (I * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Yr(t) {
  const e = Wr.parse(t.templateId), n = qr(e), a = Di.parse({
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
  }, m = No({ autoplay: !1 });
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
  const l = Me(a.accentColor), h = Me(a.textColor), f = Me(a.backdropColor), b = i / 480, p = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(S) {
      const I = Number.isFinite(S) ? Math.max(0, Math.min(a.durationSec, S)) : 0, g = Math.round(I * 1e3);
      m.seek(g);
      const x = gt(u.intro), A = gt(u.subIntro), N = gt(u.slideOffset), _ = gt(u.barProgress), C = Math.max(0, Math.round(u.kpiCurrent)), w = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, O = gt(u.wipeSweep), F = Math.max(0, u.wordCursor), y = gt(u.outroOpacity), v = [];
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
          const $ = Math.round(i * 0.48 * x);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: x * y
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - $) / 2),
            y: Math.round(o * 0.53),
            width: $,
            height: Math.max(3, Math.round(4 * p)),
            color: l,
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + N * 22 * p),
            fontSize: Math.max(12, Math.round(28 * p)),
            color: h,
            opacity: x * y,
            align: "center"
          }), a.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * p)),
            color: l,
            opacity: A * y,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const $ = Math.round(24 * b - N * 40 * b), k = Math.round(o * 0.72), E = Math.round(i * 0.56 * Math.max(0.2, x)), M = Math.round(o * 0.2);
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: $,
            y: k,
            width: E,
            height: M,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: x * y
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: $,
            y: k,
            width: Math.max(4, Math.round(6 * b)),
            height: M,
            color: l,
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "glt_name",
            text: a.title,
            x: $ + Math.round(16 * b),
            y: k + Math.round(M * 0.48),
            fontSize: Math.max(10, Math.round(16 * p)),
            color: h,
            opacity: x * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            text: a.subtitle,
            x: $ + Math.round(16 * b),
            y: k + Math.round(M * 0.8),
            fontSize: Math.max(8, Math.round(10 * p)),
            color: l,
            opacity: A * y,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const $ = Math.round(a.anchorX * i), k = Math.round(a.anchorY * o);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: $,
            cy: k,
            radius: Math.max(5, 13 * p * w),
            color: l,
            opacity: 0.35 * x * y
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: $,
            cy: k,
            radius: Math.max(3, 5 * p),
            color: l,
            opacity: x * y
          });
          const E = Math.round(32 * b * x);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: $ + Math.round(5 * b),
            y: k - Math.max(1, Math.round(1 * p)),
            width: E,
            height: Math.max(2, Math.round(2 * p)),
            color: l,
            opacity: x * y
          });
          const M = Math.min(i - Math.round(i * 0.4), $ + E + Math.round(6 * b)), T = Math.max(8, k - Math.round(24 * p));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: M,
            y: T,
            width: Math.round(i * 0.38 * Math.max(0.25, x)),
            height: Math.round(48 * p),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: M + Math.round(10 * b),
            y: T + Math.round(16 * p),
            fontSize: Math.max(7, Math.round(9 * p)),
            color: l,
            opacity: x * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: M + Math.round(10 * b),
            y: T + Math.round(36 * p),
            fontSize: Math.max(9, Math.round(13 * p)),
            color: h,
            opacity: A * y,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const $ = Math.round(i * 0.08), k = Math.round(o * 0.14), E = Math.round(i * 0.44), M = Math.round(o * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: $,
            y: k,
            width: E,
            height: M,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${C}${a.kpiSuffix}`,
            x: $ + Math.round(16 * b),
            y: k + Math.round(M * 0.46),
            fontSize: Math.max(14, Math.round(28 * p)),
            color: l,
            opacity: x * y,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: $ + Math.round(16 * b),
            y: k + Math.round(M * 0.68),
            fontSize: Math.max(8, Math.round(11 * p)),
            color: h,
            opacity: A * y,
            align: "left"
          });
          const T = E - Math.round(32 * b), R = k + Math.round(M * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: $ + Math.round(16 * b),
            y: R,
            width: T,
            height: Math.max(4, Math.round(7 * p)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: x * y
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: $ + Math.round(16 * b),
            y: R,
            width: Math.max(2, Math.round(T * _)),
            height: Math.max(4, Math.round(7 * p)),
            color: l,
            opacity: x * y
          });
          break;
        }
        case "social_hook_badge": {
          const $ = Math.round(i * 0.64 * Math.max(0.3, x)), k = Math.round(34 * p), E = Math.round((i - $) / 2), M = Math.round(18 * p - N * 28 * p);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x: E,
            y: M,
            width: $,
            height: k,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: x * y
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: E + Math.round(6 * b),
            y: M + Math.round(6 * p),
            width: Math.round(42 * b),
            height: k - Math.round(12 * p),
            color: l,
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: E + Math.round(27 * b),
            y: M + Math.round(k * 0.66),
            fontSize: Math.max(7, Math.round(10 * p)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: x * y,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: E + Math.round(58 * b),
            y: M + Math.round(k * 0.66),
            fontSize: Math.max(9, Math.round(13 * p)),
            color: h,
            opacity: A * y,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const $ = Math.round(i * 0.22), k = Math.round(O * (i + $) - $);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, k - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * y
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x: k,
            y: 0,
            width: $,
            height: o,
            color: l,
            opacity: y
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * p)),
            color: h,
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
            radius: Math.max(8, 22 * p * x),
            color: l,
            opacity: x * y
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * p)),
            color: h,
            opacity: x * y,
            align: "center"
          });
          const $ = Math.round(i * 0.36), k = Math.round(30 * p);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - $) / 2),
            y: Math.round(o * 0.64),
            width: $,
            height: k,
            color: l,
            opacity: A * y
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + k * 0.68),
            fontSize: Math.max(9, Math.round(13 * p)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: A * y,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const $ = a.captionWords, k = Math.min($.length - 1, Math.floor(F)), E = Math.round(i * 0.82), M = Math.round(42 * p), T = Math.round((i - E) / 2), R = Math.round(o * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: T,
            y: R,
            width: E,
            height: M,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: x * y
          });
          const P = E / $.length;
          for (let D = 0; D < $.length; D++) {
            const z = D === k, X = T + P * (D + 0.5);
            z && v.push({
              kind: "rect",
              id: `bch_hi_${D}`,
              x: Math.round(T + P * D + 4 * b),
              y: R + Math.round(5 * p),
              width: Math.max(8, Math.round(P - 8 * b)),
              height: M - Math.round(10 * p),
              color: l,
              opacity: y
            }), v.push({
              kind: "text",
              id: `bch_w_${D}`,
              text: $[D],
              x: X,
              y: R + Math.round(M * 0.68),
              fontSize: Math.max(9, Math.round((z ? 16 : 13) * p)),
              color: z ? { r: 12, g: 14, b: 19, a: 255 } : h,
              opacity: (z ? 1 : 0.75) * y,
              align: "center"
            });
          }
          break;
        }
      }
      const L = Kr(i, o, v);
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
          subIntro: A,
          slideOffset: N,
          barProgress: _,
          kpiCurrent: C,
          pulseScale: w,
          wipeSweep: O,
          wordCursor: F,
          outroOpacity: y
        }),
        drawOps: Object.freeze(v),
        rgba: L
      });
    }
  };
}
function jl(t) {
  return Yr({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function rn(t) {
  return Object.freeze(Nt.parse(t));
}
const va = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      an.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: rn({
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
    paramsSchema: Nt
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      an.parse({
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
    defaultScene: rn({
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
    paramsSchema: Nt
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      an.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: rn({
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
    paramsSchema: Nt
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      an.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: rn({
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
    paramsSchema: Nt
  })
]), Zr = new Map(
  va.map((t) => [t.id, t])
);
function Hl() {
  return va;
}
function Gl(t) {
  return Zr.get(t) ?? va[0];
}
function Sn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Jr(t) {
  const e = Sn(t);
  return 1 - Math.pow(1 - e, 3);
}
function Pn(t, e, n, a) {
  const i = Sn(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function ya(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = Sn(i.opacity);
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
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), b = l % 3, p = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = p; I < S; I++)
            for (let g = h; g < f; g++)
              (g - h + (I - p) + l) % 5 !== 0 && Pn(a, (I * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Wl(t) {
  const e = Nt.parse(t.scene), n = t.width, a = t.height, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(64, Math.min(3840, Math.round(n))) : 640, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(64, Math.min(2160, Math.round(a))) : 360, r = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), s = Sn(r / e.durationSec), c = 0.35 + 0.65 * Jr(Math.min(1, s * 2.2)), d = Me(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), u = { r: 248, g: 250, b: 252, a: 255 }, m = { r: 15, g: 23, b: 42, a: 218 }, l = e.cameraOrbitDeg * (s - 0.5) * 1.4 * Math.PI / 180, h = Math.sin(l) * i * 0.08, f = 0.88 + 0.12 * Math.cos(l) * (45 / e.fov), b = [], p = e.postprocessing;
  if (p.godRays.enabled || p.bloom.enabled) {
    const C = Math.min(i, o) * (0.24 + 0.1 * c), w = Math.min(
      0.55,
      (p.bloom.enabled ? p.bloom.intensity * 0.14 : 0) + (p.godRays.enabled ? p.godRays.exposure * 0.25 : 0)
    );
    b.push({
      id: "m3d_glow",
      kind: "circle",
      cx: i * 0.5 + h * 0.6,
      cy: o * 0.44,
      radius: C,
      color: d,
      opacity: w * c
    });
  }
  const S = i * 0.68 * f, I = o * 0.42 * f, g = i * 0.5 - S / 2 + h, x = o * 0.5 - I / 2 + (1 - c) * o * 0.08;
  if (b.push({
    id: "m3d_shadow",
    kind: "rect",
    x: g - h * 0.22 + 8,
    y: x + 10,
    width: S,
    height: I,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: c * 0.85
  }), b.push({
    id: "m3d_card",
    kind: "rect",
    x: g,
    y: x,
    width: S,
    height: I,
    cornerRadius: 12,
    color: m,
    opacity: c * 0.92
  }), b.push({
    id: "m3d_rail",
    kind: "rect",
    x: g,
    y: x,
    width: Math.max(8, S * c),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: d,
    opacity: c
  }), e.presetId === "product_showcase_orbit_dof")
    for (let w = 0; w < 3; w++) {
      const O = l + w * Math.PI * 2 / 3;
      b.push({
        id: `m3d_orbit_${w}`,
        kind: "circle",
        cx: i * 0.5 + Math.cos(O) * S * 0.44,
        cy: o * 0.5 + Math.sin(O) * I * 0.28,
        radius: Math.max(6, Math.round(o * (p.depthOfField.enabled ? 0.036 : 0.022))),
        color: d,
        opacity: c * (p.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const C = [0.42, 0.65, 0.82, 0.96], w = S * 0.04, O = S * 0.44 / C.length, F = x + I - o * 0.04;
    for (let y = 0; y < C.length; y++) {
      const v = I * 0.34 * C[y] * c;
      b.push({
        id: `m3d_bar_${y}`,
        kind: "rect",
        x: g + S * 0.5 + y * (O + w * 0.4),
        y: F - v,
        width: O,
        height: v,
        cornerRadius: 4,
        color: d,
        opacity: 0.88 * c
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && p.glitch.enabled) {
    const C = Math.round(Math.sin(s * Math.PI * 10) * i * 0.02 * p.glitch.intensity);
    b.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: g + C,
      y: x + I * 0.3,
      width: S * 0.86,
      height: Math.max(3, Math.round(o * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: c * 0.75
    }), b.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: g - C,
      y: x + I * 0.68,
      width: S * 0.72,
      height: Math.max(3, Math.round(o * 0.016)),
      color: { r: 34, g: 211, b: 238, a: 210 },
      opacity: c * 0.75
    });
  }
  const A = Math.max(14, Math.round(o * 0.088 * e.fontScale)), N = Math.max(10, Math.round(o * 0.042 * e.fontScale));
  if (b.push({
    id: "m3d_headline",
    kind: "text",
    text: e.headline,
    x: i * 0.5 + h,
    y: x + I * 0.48,
    fontSize: A,
    color: u,
    opacity: c,
    align: "center"
  }), e.subtitle.length > 0 && b.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: i * 0.5 + h,
    y: x + I * 0.72,
    fontSize: N,
    color: d,
    opacity: c * 0.92,
    align: "center"
  }), p.vignette.enabled && p.vignette.darkness > 0.01) {
    const C = Math.max(6, Math.round(o * 0.05 * p.vignette.darkness));
    b.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: i,
      height: C,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * p.vignette.darkness) },
      opacity: 1
    }), b.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: o - C,
      width: i,
      height: C,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * p.vignette.darkness) },
      opacity: 1
    });
  }
  const _ = ya(i, o, b);
  if (p.noise.enabled && p.noise.opacity > 5e-3) {
    const C = Math.round(28 * p.noise.opacity), w = Math.round(r * 60) * 7919 + 17;
    for (let O = 0; O < _.length; O += 4) {
      if ((_[O + 3] ?? 0) === 0) continue;
      const y = O * 2654435761 + w >>> 24 & 255, v = Math.round((y / 255 - 0.5) * C);
      _[O] = Math.max(0, Math.min(255, (_[O] ?? 0) + v)), _[O + 1] = Math.max(0, Math.min(255, (_[O + 1] ?? 0) + v)), _[O + 2] = Math.max(0, Math.min(255, (_[O + 2] ?? 0) + v));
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
function sn(t) {
  return Object.freeze($t.parse(t));
}
const Ma = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: sn({
      title: "AI 智能分镜卡点",
      subtitle: "120 BPM · 节拍自动对齐",
      accentColor: "#38BDF8",
      secondaryColor: "#A78BFA",
      bpm: 120,
      beatTimesSec: [0, 0.5, 1, 1.5, 2, 2.5],
      steps: ["识别重拍", "切点吸附", "字幕同步", "一键成片"],
      durationSec: 3
    }),
    paramsSchema: $t
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: sn({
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
    paramsSchema: $t
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: sn({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#A78BFA",
      secondaryColor: "#38BDF8",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: $t
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: sn({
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
    paramsSchema: $t
  })
]), Qr = new Map(Ma.map((t) => [t.id, t]));
function Xl() {
  return Ma;
}
function es(t) {
  return Qr.get(t) ?? Ma[0];
}
function xt(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function ts(t, e, n) {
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
function pe(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function xa(t) {
  const e = pe(t);
  return 1 - Math.pow(1 - e, 3);
}
function* kt(t, e, n, a = xa) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function Ln(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function ns(t) {
  const { templateId: e, width: n, height: a, params: i, signals: o } = t, r = pe(o.headerReveal), s = pe(o.bodyReveal), c = pe(o.highlightProgress), d = pe(o.beatPulse), u = pe(o.railProgress), m = pe(o.kpiGrowth), l = pe(o.activeStepProgress), h = pe(o.terminalCharProgress), f = Me(i.accentColor, { r: 56, g: 189, b: 248, a: 255 }), b = Me(i.secondaryColor, {
    r: 167,
    g: 139,
    b: 250,
    a: 255
  }), p = Me(i.textColor, { r: 248, g: 250, b: 252, a: 255 }), S = { r: 15, g: 23, b: 42, a: 226 }, I = [];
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
  const g = n * 0.08, x = a * 0.12, A = n - g * 2, N = a - x * 2, _ = d * Math.min(n, a) * 0.012, C = (1 - r) * Math.max(8, a * 0.045);
  if (I.push({
    id: "mc_card",
    kind: "rect",
    x: g - _,
    y: x + C * 0.5 - _ * 0.5,
    width: A + _ * 2,
    height: N + _,
    cornerRadius: 12,
    color: S,
    opacity: Math.max(0.18, r * 0.94)
  }), I.push({
    id: "mc_rail",
    kind: "rect",
    x: g,
    y: x + C * 0.5,
    width: Math.max(8, A * pe(0.08 + u * 0.92)),
    height: Math.max(4, Math.round(a * 0.016)),
    cornerRadius: 3,
    color: f,
    opacity: Math.max(0.25, r)
  }), I.push({
    id: "mc_title",
    kind: "text",
    text: i.title,
    x: g + A * 0.05,
    y: x + N * 0.22 + C,
    fontSize: Math.max(14, Math.round(a * 0.068)),
    color: p,
    opacity: Math.max(0.2, r),
    align: "left"
  }), i.subtitle.length > 0 && I.push({
    id: "mc_subtitle",
    kind: "text",
    text: i.subtitle,
    x: g + A * 0.05,
    y: x + N * 0.33 + C * 0.8,
    fontSize: Math.max(10, Math.round(a * 0.036)),
    color: f,
    opacity: Math.max(0.2, r * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const w = i.steps.length, O = Math.min(
      w - 1,
      Math.floor(l * w)
    ), F = A * 0.03, y = (A * 0.9 - F * (w - 1)) / w, v = x + N * 0.48, L = N * 0.36;
    for (let $ = 0; $ < w; $++) {
      const k = $ === O, E = $ <= O, M = g + A * 0.05 + $ * (y + F), T = k ? d * 10 + c * 6 : 0, R = E ? L * (0.72 + 0.28 * Math.max(0.2, s)) : L * 0.72;
      I.push({
        id: `mc_beat_box_${$}`,
        kind: "rect",
        x: M,
        y: v + (L - R) - T,
        width: y,
        height: R,
        cornerRadius: 8,
        color: k ? f : E ? b : { r: 30, g: 41, b: 59, a: 210 },
        opacity: E ? Math.max(0.4, 0.45 + s * 0.55) : 0.32
      }), I.push({
        id: `mc_beat_txt_${$}`,
        kind: "text",
        text: i.steps[$],
        x: M + y * 0.5,
        y: v + (L - R) + R * 0.58 - T,
        fontSize: Math.max(10, Math.round(a * 0.038)),
        color: k ? { r: 10, g: 15, b: 28, a: 255 } : p,
        opacity: E ? 1 : 0.6,
        align: "center"
      });
    }
    I.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: g + A * 0.92,
      cy: x + N * 0.18,
      radius: Math.max(
        5,
        Math.round(a * (0.018 + d * 0.016 + c * 0.01))
      ),
      color: f,
      opacity: Math.min(1, 0.45 + d * 0.35 + c * 0.2)
    });
  } else if (e === "animated_kpi_chart") {
    const w = i.series, O = Math.max(1, ...w.map((E) => E.value)), F = g + A * 0.06, y = A * 0.88, v = x + N * 0.84, L = N * 0.42, $ = y / w.length, k = Math.max(0.08, m);
    for (let E = 0; E < w.length; E++) {
      const M = w[E], T = M.value / O, R = E === w.length - 1, P = R ? 1 + c * 0.08 : 1, D = Math.max(8, L * T * k * P), z = Math.max(10, $ * 0.56), X = F + E * $ + ($ - z) * 0.5, U = Math.max(0.35, 0.45 + s * 0.5);
      i.chartStyle === "bar" ? I.push({
        id: `mc_bar_${E}`,
        kind: "rect",
        x: X,
        y: v - D,
        width: z,
        height: D,
        cornerRadius: 5,
        color: R ? f : b,
        opacity: U
      }) : (I.push({
        id: `mc_pt_${E}`,
        kind: "circle",
        cx: X + z * 0.5,
        cy: v - D,
        radius: Math.max(
          6,
          Math.round(a * (0.022 + (R ? c * 8e-3 : 0)))
        ),
        color: f,
        opacity: Math.min(1, U + 0.05)
      }), I.push({
        id: `mc_stem_${E}`,
        kind: "rect",
        x: X + z * 0.42,
        y: v - D,
        width: Math.max(3, z * 0.16),
        height: D,
        color: b,
        opacity: Math.max(0.25, s * 0.55)
      })), I.push({
        id: `mc_lbl_${E}`,
        kind: "text",
        text: `${M.label} ${Math.round(M.value * k)}`,
        x: X + z * 0.5,
        y: v + Math.max(12, Math.round(a * 0.045)),
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: p,
        opacity: Math.max(0.35, r * 0.92),
        align: "center"
      });
    }
  } else if (e === "workflow_step_flow") {
    const w = i.steps.length, O = g + A * 0.06, F = A * 0.88, y = Math.max(32, F / w * 0.72), v = w > 1 ? (F - y * w) / (w - 1) : 0, L = x + N * 0.5, $ = N * 0.28;
    for (let k = 0; k < w; k++) {
      const E = k / Math.max(1, w), M = xa(
        pe((l - E * 0.65) * 2.2)
      ), T = O + k * (y + v), R = k === w - 1 ? c * 6 : 0;
      k < w - 1 && I.push({
        id: `mc_wf_edge_${k}`,
        kind: "rect",
        x: T + y,
        y: L + $ * 0.45,
        width: Math.max(2, v * M),
        height: Math.max(3, Math.round(a * 0.014)),
        color: f,
        opacity: Math.max(0.2, M * Math.max(0.35, s))
      }), I.push({
        id: `mc_wf_node_${k}`,
        kind: "rect",
        x: T,
        y: L - R,
        width: y,
        height: $,
        cornerRadius: 8,
        color: M > 0.5 ? f : { r: 30, g: 41, b: 59, a: 220 },
        opacity: Math.max(0.28, M)
      }), I.push({
        id: `mc_wf_txt_${k}`,
        kind: "text",
        text: `${k + 1}. ${i.steps[k]}`,
        x: T + y * 0.5,
        y: L + $ * 0.6 - R,
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: M > 0.5 ? { r: 10, g: 15, b: 28, a: 255 } : p,
        opacity: Math.max(0.35, M),
        align: "center"
      });
    }
  } else {
    const w = g + A * 0.05, O = x + N * 0.42, F = A * 0.9, y = N * 0.48;
    I.push({
      id: "mc_term_bg",
      kind: "rect",
      x: w,
      y: O,
      width: F,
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
    for (let T = 0; T < 3; T++)
      I.push({
        id: `mc_term_dot_${T}`,
        kind: "circle",
        cx: w + 16 + T * 14,
        cy: O + 14,
        radius: 4,
        color: v[T],
        opacity: Math.max(0.4, r)
      });
    const L = i.codeLines.reduce((T, R) => T + R.length, 0);
    let $ = Math.max(
      1,
      Math.round(L * pe(0.08 + h * 0.92))
    );
    const k = Math.max(14, Math.round(y / Math.max(3, i.codeLines.length + 1)));
    let E = 0, M = 0;
    for (let T = 0; T < i.codeLines.length; T++) {
      const R = i.codeLines[T];
      if ($ <= 0) break;
      const P = R.slice(0, $);
      $ -= R.length, E = T, M = P.length, I.push({
        id: `mc_term_line_${T}`,
        kind: "text",
        text: P,
        x: w + 16,
        y: O + 34 + T * k,
        fontSize: Math.max(10, Math.round(a * 0.032)),
        color: T === 0 ? f : b,
        opacity: Math.max(0.45, 0.55 + s * 0.45),
        align: "left"
      });
    }
    I.push({
      id: "mc_term_cursor",
      kind: "rect",
      x: Math.min(w + F - 14, w + 18 + M * Math.max(5, Math.round(a * 0.019))),
      y: O + 24 + E * k,
      width: Math.max(5, Math.round(a * 0.016)),
      height: Math.max(10, Math.round(a * 0.034)),
      color: f,
      opacity: Math.max(0.45, 0.5 + c * 0.5)
    });
  }
  return I;
}
function as(t) {
  const { templateId: e, timeSec: n, frameIndex: a, width: i, height: o, engine: r, params: s, signals: c } = t, d = ns({
    templateId: e,
    width: i,
    height: o,
    params: s,
    signals: c
  }), u = ya(i, o, d);
  return {
    templateId: e,
    timeSec: n,
    frameIndex: a,
    progress: pe(c.railProgress),
    beatPulse: pe(c.beatPulse),
    width: i,
    height: o,
    alphaMode: "straight",
    engine: r,
    params: s,
    signalSnapshot: {
      headerReveal: Number(pe(c.headerReveal).toFixed(5)),
      bodyReveal: Number(pe(c.bodyReveal).toFixed(5)),
      highlightProgress: Number(pe(c.highlightProgress).toFixed(5)),
      beatPulse: Number(pe(c.beatPulse).toFixed(5)),
      railProgress: Number(pe(c.railProgress).toFixed(5)),
      kpiGrowth: Number(pe(c.kpiGrowth).toFixed(5)),
      activeStepProgress: Number(pe(c.activeStepProgress).toFixed(5)),
      terminalCharProgress: Number(pe(c.terminalCharProgress).toFixed(5))
    },
    drawOps: d,
    rgba: u
  };
}
function ql(t) {
  const e = uo.parse(t.templateId), n = es(e), a = $t.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Ln(t.width, 640, 64, 3840), o = Ln(t.height, 360, 64, 2160), r = Ln(t.fps, 30, 12, 120), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), d = ts(s, a.bpm, a.beatTimesSec), u = xt(0), m = xt(0), l = xt(0), h = xt(0), f = xt(0), b = xt(0), p = xt(0);
  function* S() {
    yield* kt(
      a.durationSec * 0.28,
      r,
      (_) => u(_)
    ), yield* kt(
      a.durationSec * 0.44,
      r,
      (_) => m(_)
    ), yield* kt(
      a.durationSec * 0.28,
      r,
      (_) => l(_)
    );
  }
  const I = S(), g = kt(a.durationSec, r, (_) => h(_), (_) => pe(_)), x = kt(a.durationSec * 0.85, r, (_) => f(_), xa), A = kt(a.durationSec, r, (_) => b(_), (_) => pe(_)), N = kt(a.durationSec * 0.95, r, (_) => p(_), (_) => pe(_));
  for (let _ = 0; _ <= c; _++)
    I.next(), g.next(), x.next(), A.next(), N.next();
  return as({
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
      terminalCharProgress: p()
    }
  });
}
function cn(t) {
  return Object.freeze(Pt.parse(t));
}
const is = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: cn({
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
    sceneSchema: Pt
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: cn({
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
    sceneSchema: Pt
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: cn({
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
    sceneSchema: Pt
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: cn({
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
    sceneSchema: Pt
  })
]), os = new Map(
  is.map((t) => [t.id, t])
);
function Kl(t) {
  const e = mo.parse(t), n = os.get(e);
  if (!n)
    throw new Error(`Unknown math explainer template: ${String(t)}`);
  return n;
}
function Lt(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Fn(t) {
  const e = Lt(t);
  return 1 - Math.pow(1 - e, 3);
}
function Ce(t, e) {
  return { r: t.r, g: t.g, b: t.b, a: Math.round(Lt(e) * 255) };
}
function Va(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function Yl(t) {
  const e = Pt.parse(t.scene), n = Va(t.width, 640, 64, 3840), a = Va(t.height, 360, 64, 2160), i = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), o = Lt(e.durationSec > 0 ? i / e.durationSec : 0), r = Me(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), s = { r: 10, g: 15, b: 28, a: 255 }, c = { r: 18, g: 26, b: 44, a: 235 }, d = { r: 248, g: 250, b: 252, a: 255 }, u = { r: 148, g: 163, b: 184, a: 235 }, m = { r: 52, g: 211, b: 153, a: 255 }, l = Math.round(n * 0.06), h = Math.round(a * 0.07), f = n - l * 2, b = a - h * 2, p = Fn(Lt(o / 0.22)), S = [];
  let I = 0;
  const g = (y) => `${y}_${++I}`, x = Math.max(2, Math.round(n * 3e-3));
  S.push({
    kind: "rect",
    id: g("card_border"),
    x: l - x,
    y: h - x,
    width: f + x * 2,
    height: b + x * 2,
    cornerRadius: Math.round(Math.min(n, a) * 0.035),
    color: Ce(r, 0.55),
    opacity: Math.max(0.25, p)
  }), S.push({
    kind: "rect",
    id: g("card_bg"),
    x: l,
    y: h,
    width: f,
    height: b,
    cornerRadius: Math.round(Math.min(n, a) * 0.03),
    color: Ce(s, 0.88),
    opacity: Math.max(0.25, p)
  }), S.push({
    kind: "rect",
    id: g("progress_rail"),
    x: l + Math.round(f * 0.03),
    y: h + Math.round(b * 0.035),
    width: Math.max(8, Math.round(f * 0.94 * Math.max(0.08, o))),
    height: Math.max(3, Math.round(a * 0.012)),
    cornerRadius: 3,
    color: r,
    opacity: 0.96
  });
  const A = Math.max(14, Math.round(a * 0.062)), N = Math.max(10, Math.round(a * 0.03));
  S.push({
    kind: "text",
    id: g("title"),
    x: l + Math.round(f * 0.04),
    y: h + Math.round(b * 0.14),
    text: e.title,
    fontSize: A,
    color: d,
    align: "left",
    opacity: Math.max(0.35, p)
  }), e.subtitle.trim().length > 0 && S.push({
    kind: "text",
    id: g("subtitle"),
    x: l + Math.round(f * 0.04),
    y: h + Math.round(b * 0.22),
    text: e.subtitle,
    fontSize: N,
    color: u,
    align: "left",
    opacity: Math.max(0.3, p)
  });
  const _ = l + Math.round(f * 0.04), C = h + Math.round(b * 0.29), w = Math.round(f * 0.92), O = Math.round(b * 0.62);
  if (e.templateId === "formula_derivation") {
    const y = e.equations.slice(0, 5), v = Math.max(1, y.length), L = Math.floor((O - (v - 1) * 10) / v), $ = Math.min(v - 1, Math.floor(o * v));
    for (let k = 0; k < v; k++) {
      const E = k / v, M = Fn(Lt((o - E * 0.72) / 0.28)), T = k === $, R = C + k * (L + 10), P = Math.round((1 - M) * 28);
      T && S.push({
        kind: "rect",
        id: g("eq_glow"),
        x: _ + P - 2,
        y: R - 2,
        width: w + 4,
        height: L + 4,
        cornerRadius: 11,
        color: r,
        opacity: 0.72 * Math.max(0.15, M)
      }), S.push({
        kind: "rect",
        id: g("eq_row"),
        x: _ + P,
        y: R,
        width: w,
        height: L,
        cornerRadius: 10,
        color: T ? Ce(r, 0.28) : c,
        opacity: Math.max(0.15, M)
      }), S.push({
        kind: "rect",
        id: g("eq_pill"),
        x: _ + P + 12,
        y: R + Math.round(L * 0.24),
        width: Math.max(44, Math.round(w * 0.09)),
        height: Math.max(20, Math.round(L * 0.52)),
        cornerRadius: 6,
        color: T ? r : Ce(r, 0.35),
        opacity: Math.max(0.18, M)
      }), S.push({
        kind: "text",
        id: g("eq_step_num"),
        x: _ + P + 20,
        y: R + Math.round(L * 0.6),
        text: `S${k + 1}`,
        fontSize: Math.max(11, Math.round(L * 0.34)),
        color: T ? s : d,
        align: "left",
        opacity: Math.max(0.18, M)
      }), S.push({
        kind: "text",
        id: g("eq_expr"),
        x: _ + P + Math.max(66, Math.round(w * 0.13)),
        y: R + Math.round(L * 0.62),
        text: y[k],
        fontSize: Math.max(13, Math.round(L * 0.4)),
        color: d,
        align: "left",
        opacity: Math.max(0.18, M)
      });
      const D = e.steps[k];
      D && S.push({
        kind: "text",
        id: g("eq_note"),
        x: _ + P + w - 14,
        y: R + Math.round(L * 0.6),
        text: D,
        fontSize: Math.max(10, Math.round(L * 0.28)),
        color: T ? r : u,
        align: "right",
        opacity: Math.max(0.18, M)
      });
    }
  } else if (e.templateId === "vector_coordinate_transform") {
    const y = _ + Math.round(w * 0.5), v = C + Math.round(O * 0.54), L = Math.min(w, O) * 0.19, $ = Fn(o), k = e.matrixValues[0]?.[0] ?? 2, E = e.matrixValues[0]?.[1] ?? 0.5, M = e.matrixValues[1]?.[0] ?? 0, T = e.matrixValues[1]?.[1] ?? 1.5, R = 1 + (k - 1) * $, P = 0 + E * $, D = 0 + M * $, z = 1 + (T - 1) * $;
    S.push({
      kind: "rect",
      id: g("vec_box"),
      x: _,
      y: C,
      width: w,
      height: O,
      cornerRadius: 10,
      color: c,
      opacity: 0.92
    });
    for (let j = -3; j <= 3; j++) {
      const K = y + Math.round(j * L);
      K > _ + 6 && K < _ + w - 6 && S.push({
        kind: "rect",
        id: g("grid_v"),
        x: K,
        y: C + 8,
        width: j === 0 ? 2 : 1,
        height: O - 16,
        color: j === 0 ? Ce(u, 0.7) : Ce(u, 0.24),
        opacity: 1
      });
      const Q = v - Math.round(j * L * 0.72);
      Q > C + 8 && Q < C + O - 8 && S.push({
        kind: "rect",
        id: g("grid_h"),
        x: _ + 8,
        y: Q,
        width: w - 16,
        height: j === 0 ? 2 : 1,
        color: j === 0 ? Ce(u, 0.7) : Ce(u, 0.24),
        opacity: 1
      });
    }
    const X = (j, K, Q, le) => {
      const Y = Math.max(_ + 18, Math.min(_ + w - 18, y + j * L)), ie = Math.max(C + 18, Math.min(C + O - 18, v - K * L * 0.72)), me = 10;
      for (let ge = 1; ge <= me; ge++) {
        const be = ge / me, Ae = y + (Y - y) * be, Fe = v + (ie - v) * be;
        S.push({
          kind: "rect",
          id: g("vec_seg"),
          x: Math.round(Ae - 4),
          y: Math.round(Fe - 4),
          width: 8,
          height: 8,
          cornerRadius: 4,
          color: Q,
          opacity: 0.92
        });
      }
      S.push({
        kind: "rect",
        id: g("vec_tip_rim"),
        x: Math.round(Y - 9),
        y: Math.round(ie - 9),
        width: 18,
        height: 18,
        cornerRadius: 9,
        color: d,
        opacity: 0.95
      }), S.push({
        kind: "rect",
        id: g("vec_tip"),
        x: Math.round(Y - 7),
        y: Math.round(ie - 7),
        width: 14,
        height: 14,
        cornerRadius: 7,
        color: Q,
        opacity: 1
      }), S.push({
        kind: "text",
        id: g("vec_lbl"),
        x: Math.round(Y + 12),
        y: Math.round(ie + 4),
        text: le,
        fontSize: Math.max(12, Math.round(a * 0.036)),
        color: Q,
        align: "left",
        opacity: 1
      });
    };
    X(R, D, r, `i'(${R.toFixed(1)}, ${D.toFixed(1)})`), X(P, z, m, `j'(${P.toFixed(1)}, ${z.toFixed(1)})`);
    const U = R * z - P * D;
    S.push({
      kind: "text",
      id: g("vec_det"),
      x: _ + 14,
      y: C + 26,
      text: `det(A) = ${U.toFixed(2)}  |  t=${i.toFixed(2)}s`,
      fontSize: Math.max(12, Math.round(a * 0.034)),
      color: d,
      align: "left",
      opacity: 1
    });
  } else if (e.templateId === "architecture_data_flow") {
    const y = e.nodes.length > 0 ? e.nodes.slice(0, 6) : [
      { id: "n1", label: "输入" },
      { id: "n2", label: "处理" },
      { id: "n3", label: "输出" }
    ], v = y.length, L = Math.max(14, Math.round(w * 0.04)), $ = Math.floor((w - L * (v - 1)) / v), k = Math.round(O * 0.44), E = C + Math.round((O - k) * 0.45), M = o * Math.max(1, v - 1);
    for (let R = 0; R < v; R++) {
      const P = _ + R * ($ + L), D = M >= R - 0.35, z = Math.abs(M - R) < 0.55;
      if (R < v - 1) {
        const X = P + $, U = E + Math.round(k * 0.5) - 2;
        if (S.push({
          kind: "rect",
          id: g("arch_edge"),
          x: X,
          y: U,
          width: L,
          height: 4,
          cornerRadius: 2,
          color: M >= R ? Ce(r, 0.85) : Ce(u, 0.35),
          opacity: 1
        }), M >= R && M <= R + 1) {
          const j = Lt(M - R);
          S.push({
            kind: "rect",
            id: g("arch_pkt"),
            x: Math.round(X + j * Math.max(4, L - 10)),
            y: U - 5,
            width: 14,
            height: 14,
            cornerRadius: 7,
            color: m,
            opacity: 1
          });
        }
      }
      z && S.push({
        kind: "rect",
        id: g("arch_node_rim"),
        x: P - 3,
        y: E - 3,
        width: $ + 6,
        height: k + 6,
        cornerRadius: 14,
        color: r,
        opacity: 0.85
      }), S.push({
        kind: "rect",
        id: g("arch_node"),
        x: P,
        y: E,
        width: $,
        height: k,
        cornerRadius: 12,
        color: z ? Ce(r, 0.82) : c,
        opacity: 0.96
      }), S.push({
        kind: "text",
        id: g("arch_lbl"),
        x: P + Math.round($ * 0.5),
        y: E + Math.round(k * 0.54),
        text: y[R].label,
        fontSize: Math.max(12, Math.round(a * 0.038)),
        color: D ? d : u,
        align: "center",
        opacity: 1
      });
    }
    const T = e.edges.slice(0, 4).map((R) => `${R.from}->${R.to}${R.label ? `(${R.label})` : ""}`).join("   ·   ");
    T && S.push({
      kind: "text",
      id: g("arch_legend"),
      x: _ + Math.round(w * 0.5),
      y: C + O - 8,
      text: T,
      fontSize: Math.max(10, Math.round(a * 0.028)),
      color: r,
      align: "center",
      opacity: 0.92
    });
  } else {
    const y = e.matrixValues.slice(0, 5), v = Math.max(1, y.length), L = Math.max(1, Math.min(5, y[0]?.length ?? 1)), $ = v * L, k = Math.min($ - 1, Math.floor(o * $)), E = Math.round(w * 0.64), M = Math.round(O * 0.84), T = 8, R = Math.floor((E - T * (L - 1)) / L), P = Math.floor((M - T * (v - 1)) / v), D = _ + 12, z = C + Math.round((O - M) * 0.5);
    S.push({
      kind: "rect",
      id: g("mat_bracket_l"),
      x: D - 10,
      y: z - 4,
      width: 4,
      height: M + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    }), S.push({
      kind: "rect",
      id: g("mat_bracket_r"),
      x: D + E + 6,
      y: z - 4,
      width: 4,
      height: M + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    });
    for (let le = 0; le < v; le++) {
      const Y = y[le] ?? [];
      for (let ie = 0; ie < L; ie++) {
        const me = le * L + ie, ge = Y[ie] ?? 0, be = me === k, Ae = me <= k, Fe = D + ie * (R + T), V = z + le * (P + T);
        be && S.push({
          kind: "rect",
          id: g("mat_cell_rim"),
          x: Fe - 2,
          y: V - 2,
          width: R + 4,
          height: P + 4,
          cornerRadius: 9,
          color: r,
          opacity: 0.9
        }), S.push({
          kind: "rect",
          id: g("mat_cell"),
          x: Fe,
          y: V,
          width: R,
          height: P,
          cornerRadius: 8,
          color: be ? Ce(r, 0.36) : Ae ? c : Ce(c, 0.65),
          opacity: 1
        }), S.push({
          kind: "text",
          id: g("mat_val"),
          x: Fe + Math.round(R * 0.5),
          y: V + Math.round(P * 0.62),
          text: Number.isInteger(ge) ? String(ge) : ge.toFixed(2),
          fontSize: Math.max(12, Math.round(P * 0.42)),
          color: be ? d : Ae ? r : u,
          align: "center",
          opacity: 1
        });
      }
    }
    const X = D + E + 24, U = Math.max(80, _ + w - X), j = e.steps.slice(0, 4), K = Math.min(
      Math.max(0, j.length - 1),
      Math.floor(o * Math.max(1, j.length))
    ), Q = Math.max(26, Math.round(M / Math.max(1, j.length)) - 8);
    for (let le = 0; le < j.length; le++) {
      const Y = z + le * Math.round(M / Math.max(1, j.length)), ie = le === K;
      S.push({
        kind: "rect",
        id: g("mat_step"),
        x: X,
        y: Y,
        width: U,
        height: Q,
        cornerRadius: 8,
        color: ie ? Ce(r, 0.3) : Ce(c, 0.8),
        opacity: 1
      }), S.push({
        kind: "text",
        id: g("mat_step_lbl"),
        x: X + 10,
        y: Y + Math.round(Q * 0.62),
        text: `${le + 1}. ${j[le]}`,
        fontSize: Math.max(11, Math.round(a * 0.032)),
        color: ie ? d : u,
        align: "left",
        opacity: 1
      });
    }
  }
  const F = ya(n, a, S);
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
    rgba: F
  };
}
function ja(t, e) {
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
function Zl(t) {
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
  const r = Ot.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = se(e), d = se(e);
  let u = null, m = null;
  for (const A of d.tracks) {
    const N = A.clips.find((_) => _.id === n);
    if (N) {
      u = A.id, m = N;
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
    (A) => A.status === "active" ? { ...A, status: "candidate" } : { ...A }
  );
  if (h.length === 0) {
    const A = ja(
      l,
      `take_${m.id}_original`
    );
    h.push({
      id: A,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: se(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = ja(
    l,
    t.renderTakeId ?? `take_ae_${r.compId}`
  ), b = t.renderTakeLabel ?? `AE Bridge (${r.executionMode}${r.isMock ? " · MOCK" : ""})`, p = {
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
    mediaRef: se(p),
    createdAt: r.renderedAt
  };
  h.push(S);
  const I = m.metadata ?? {}, g = I.originalMediaRef ?? se(m.mediaRef);
  if (m.takes = h, m.activeTakeId = f, m.mediaRef = p, m.metadata = {
    ...I,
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
        proposedTakeId: f,
        proposedClip: se(m),
        provenance: r
      }
    };
  if (!Number.isSafeInteger(d.revision + 1) || d.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${d.revision} cannot be safely incremented.`
    );
  d.revision = e.revision + 1, d.updatedAt = s;
  const x = ma(d);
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
    message: `AE round-trip commit violated project invariants: ${x.issues.map((A) => `${A.code}@${A.path}: ${A.message}`).join("; ")}`
  };
}
const Ha = lt({
  id: "dcc.adobe.after-effects",
  version: Tr,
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
class Jl {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? ss, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? cs(this.remoteNodeConfig.endpoint) : null, a = Ha.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = lt({
      ...Ha,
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
    )), Se(this.manifest.id, {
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
    const a = Oi.parse(e.template), i = await this.discoverHostFn(), o = Dr({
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
        throw new st(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new st(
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
      }), m = Ot.parse({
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
          throw new st(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = jr(e.lottieDocument), b = {}, p = {};
        for (const [g, x] of Object.entries(c))
          typeof x == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(x.trim()) ? p[g] = x : b[g] = x);
        const S = Hr(f, u, {
          textOverrides: b,
          colorOverrides: p,
          width: e.width,
          height: e.height
        });
        n.onProgress?.({
          progress: 1,
          stage: "native_motion_webgpu",
          message: "Lottie frame evaluation complete",
          isMock: !1
        });
        const I = Ot.parse({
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
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : Ni(a.id)?.id ?? "ovs_tpl_kinetic_title", l = Vr({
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
      const h = Ot.parse({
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
        throw new st(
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
      const m = Ot.parse({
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
    const d = Ot.parse({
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
const He = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), Ui = de({
  width: q().int().positive(),
  height: q().int().positive()
}), ls = Te([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Bi = de({
  request: xn,
  batchId: B().min(1).optional(),
  variantId: B().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: ye().optional()
}), Zn = de({
  jobId: B().min(1),
  providerId: ua,
  modelName: B().min(1),
  assetUri: B().min(1),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1),
  mediaKind: Te(["video", "image", "generated"]),
  seed: q().int(),
  latencyMs: q().finite().nonnegative(),
  costEstimateUsd: q().finite().nonnegative(),
  resolution: Ui,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: ye(),
  executionMode: ls,
  warnings: ce(B()).default([]),
  completedAt: B().min(1)
});
function Jn() {
  return globalThis;
}
class zi {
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
function ka(t) {
  const e = new zi();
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
function Ia(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const a = Math.max(0, Math.floor(t));
  if (a === 0)
    return Promise.resolve();
  const i = Jn(), o = i.setTimeout;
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
function nt(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function vt(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return nt(a) % 9e5 + 1e5;
}
function Ge(t, e) {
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
  const a = new zi();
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
    const h = Jn().setTimeout;
    typeof h == "function" && Number.isFinite(e) && e > 0 && (r = h(d, e));
  }
  const u = () => {
    r !== void 0 && (Jn().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, m = (l) => a.signal.aborted ? (l.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((h, f) => {
    let b = !1;
    s = (p) => {
      b || (b = !0, f(p));
    }, l.then(
      (p) => {
        b || (b = !0, h(p));
      },
      (p) => {
        b || (b = !0, f(p));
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
function ln(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return Ie(t, a);
}
function Ga(t, e) {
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
  const i = _i(n);
  return i ? e.length > 0 && !qn(n, e) ? {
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
class Qt {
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
    this.manifest = lt({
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
      return Se(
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
      return Se(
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
      return Se(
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
    const o = Ga(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid)
      return Se(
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
      return Se(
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
      return Se(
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
        return Se(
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
          return Se(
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
        const c = Math.max(0, this.nowFn() - n), d = ln(
          s instanceof Error ? s.message : String(s),
          i.secretValues,
          this.descriptor.secretEnvVars
        );
        return Se(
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
    return Se(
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
    const a = Bi.parse(e);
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
    const o = Ga(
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
        const b = ln(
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
      const f = Zn.parse(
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
      if (Le(m))
        throw new W(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), h = ln(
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
    }), this.mockLatencyMs > 0 && await Ia(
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
    const i = vt(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = nt(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Ge(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + nt(o) % 750;
    return Zn.parse({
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
    const a = xn.parse(e);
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
    }, s = ka(n), c = {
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
      if (c.status === "cancelled" || Le(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = ln(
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
function en(t, e) {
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
function Ne(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function ct(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const ms = {
  connectorId: He.veo,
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
  fallbackConnectorId: He.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class fs extends Qt {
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
    const i = en(e.bodyText, this.displayName), o = ct(i, ["seed"]) ?? vt("veo", n), r = Ne(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${nt(`${n.prompt}|${o}`).toString(16)}`, s = Ne(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Ne(i, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: ct(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ge(n.aspectRatio, "veo"),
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
  connectorId: He.kling,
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
  fallbackConnectorId: He.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class ps extends Qt {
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
    const i = en(e.bodyText, this.displayName), o = ct(i, ["seed"]) ?? vt("kling", n), r = Ne(i, ["task_id", "jobId", "id"]) ?? `kling_${nt(`${n.prompt}|${o}`).toString(16)}`, s = Ne(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Ne(i, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: ct(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ge(n.aspectRatio, "kling"),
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
  connectorId: He.runway,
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
  fallbackConnectorId: He.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class bs extends Qt {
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
    const i = en(e.bodyText, this.displayName), o = ct(i, ["seed"]) ?? vt("runway", n), r = Ne(i, ["id", "taskId", "jobId"]) ?? `runway_${nt(`${n.prompt}|${o}`).toString(16)}`, s = Ne(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Ne(i, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: ct(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ge(n.aspectRatio, "runway"),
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
  connectorId: He.flux,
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
  fallbackConnectorId: He.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class ys extends Qt {
  constructor(e = {}) {
    super(vs, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ge(e.aspectRatio, "flux");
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
    const i = en(e.bodyText, this.displayName), o = ct(i, ["seed"]) ?? vt("flux", n), r = Ne(i, ["id", "jobId"]) ?? `flux_${nt(`${n.prompt}|${o}`).toString(16)}`, s = Ne(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Ne(i, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: ct(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ge(n.aspectRatio, "flux"),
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
  connectorId: He.comfyui,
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
  fallbackConnectorId: He.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class xs extends Qt {
  constructor(e = {}) {
    super(Ms, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ge(e.aspectRatio, "comfyui");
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
          seed: vt("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = en(e.bodyText, this.displayName), o = ct(i, ["seed"]) ?? vt("comfyui", n), r = Ne(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${nt(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Ne(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, d = Ne(i, ["thumbnailUri", "previewUri"]);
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
      resolution: Ge(n.aspectRatio, "comfyui"),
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
    }), this.manifest = lt({
      id: He.mock,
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
    return this.disposed ? Se(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? Se(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : Se(this.manifest.id, {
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
    const a = Bi.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await Ia(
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
    const r = vt(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = nt(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + nt(s) % 420);
    return Zn.parse({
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
      resolution: Ge(a.request.aspectRatio, "mock"),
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
    const a = xn.parse(e);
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
    }, r = ka(n), s = {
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
      if (s.status === "cancelled" || Le(d) && d.code === "ABORTED") {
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
function Ql(t, e = {}) {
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
class Wa {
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
  if (!Le(t) || Ss.has(t.code) || !t.retryable)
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
function Xa(t) {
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
class ed {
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
      ...He,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new Wa(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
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
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? Es[e] ?? 2, r = new Wa(o);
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
    const n = xn.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = ka(e.signal), d = c.controller;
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
        const p = (h.get(f) ?? 0) + 1;
        h.set(f, p);
        const S = String(p).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${i}_${f}_${S}`,
          slotIndex: p - 1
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
        const L = l[v], $ = Ie(
          y.reason instanceof Error ? y.reason.message : String(y.reason)
        );
        return {
          variant: {
            id: L.variantId,
            batchId: i,
            providerId: L.providerId,
            modelName: `${L.providerId}-unknown`,
            status: "failed",
            error: $,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: L.providerId,
          connectorId: this.connectorIdMap[L.providerId],
          isMock: L.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Ge(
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
      }), p = Math.max(0, this.nowFn() - r);
      let S = 0, I = 0, g = 0, x = 0, A = 0, N = 0;
      const _ = /* @__PURE__ */ new Map();
      for (const y of b) {
        const v = _.get(y.providerId) ?? {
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
        v.costSum += L, N += L, y.variant.status === "succeeded" ? (S += 1, v.succeeded += 1, y.isMock ? (x += 1, v.mockCount += 1) : A += 1) : y.variant.status === "cancelled" ? (g += 1, v.cancelled += 1) : (I += 1, v.failed += 1), _.set(y.providerId, v);
      }
      const C = {};
      for (const [y, v] of _.entries())
        C[y] = Object.freeze({
          providerId: y,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: Xa(v.costSum),
          mockCount: v.mockCount
        });
      const w = As(
        S,
        I,
        g,
        d.signal.aborted
      ), O = fo.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: b.map((y) => y.variant),
        status: w,
        createdAt: o
      }), F = Object.freeze({
        totalDurationMs: p,
        totalEstimatedCostUsd: Xa(N),
        succeededCount: S,
        failedCount: I,
        cancelledCount: g,
        mockCount: x,
        liveCount: A,
        perProvider: Object.freeze(C)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: w,
        totalDurationMs: p,
        totalEstimatedCostUsd: F.totalEstimatedCostUsd,
        succeededCount: S,
        failedCount: I,
        cancelledCount: g,
        mockCount: x,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: O,
        results: Object.freeze(b),
        telemetry: F,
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
    } = e, l = a.providerId, h = this.connectorIdMap[l], f = this.resolveAdapter(l), b = f?.modelName ?? `${l}-default`, p = !!(r || f?.isMock || f?.manifest.isMock || l === "mock"), S = Ge(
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
    const g = () => new W(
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
        isMock: p,
        createdAt: o,
        latencyMs: 0,
        resolution: S,
        request: i,
        attempts: 0,
        emit: m
      });
    const x = this.getProviderSemaphore(l);
    let A = !1, N = !1;
    try {
      await x.acquire(u, g), A = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, g), N = !0);
      const _ = Math.max(1, 1 + Math.floor(d.maxRetries));
      let C = 0, w;
      for (; C < _; ) {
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
            attempts: C,
            emit: m
          });
        C += 1;
        const $ = this.nowFn(), k = p ? 0 : f?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          modelName: b,
          attempt: C,
          isMock: p,
          timestamp: new Date($).toISOString()
        });
        try {
          const E = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, M = await this.invokeSingleProvider({
            providerId: l,
            connectorId: h,
            adapter: f,
            input: E,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (D) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: l,
                progress: D.progress,
                ...D.stage ? { stage: D.stage } : {},
                ...D.message ? { message: D.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - I),
                ...k !== void 0 ? { estimatedCostUsd: k } : {},
                isMock: D.isMock ?? p,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), T = Math.max(
            M.output.latencyMs,
            this.nowFn() - I
          ), R = M.isMock || M.output.isMock, P = {
            id: a.variantId,
            batchId: n,
            providerId: l,
            modelName: M.output.modelName,
            status: "succeeded",
            seed: M.output.seed,
            costEstimateUsd: M.output.costEstimateUsd,
            latencyMs: T,
            assetUri: M.output.assetUri,
            ...M.output.thumbnailUri ? { thumbnailUri: M.output.thumbnailUri } : {},
            createdAt: o,
            completedAt: M.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            modelName: P.modelName,
            latencyMs: T,
            costEstimateUsd: M.output.costEstimateUsd,
            seed: M.output.seed,
            isMock: R,
            fallbackUsed: M.fallbackUsed,
            assetUri: M.output.assetUri,
            attempts: C,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: P,
            providerId: l,
            connectorId: M.executedConnectorId,
            isMock: R,
            executionMode: M.output.executionMode,
            fallbackUsed: M.fallbackUsed,
            fallbackStrategyUsed: M.fallbackStrategyUsed,
            ...M.fallbackReason ? { fallbackReason: M.fallbackReason } : {},
            resolution: M.output.resolution,
            durationSeconds: M.output.durationSeconds,
            fps: M.output.fps,
            attempts: C,
            warnings: Object.freeze([
              ...M.warnings,
              ...M.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (E) {
          if (w = E, u.aborted || Le(E) && E.code === "ABORTED")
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
              attempts: C,
              emit: m
            });
          if (!(C < _ && Ts(E)))
            break;
          const T = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, C - 1)
            )
          ), R = Ie(
            E instanceof Error ? E.message : String(E)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            attempt: C,
            maxRetries: d.maxRetries,
            delayMs: T,
            reason: R,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await Ia(T, u, g);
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
              attempts: C,
              emit: m
            });
          }
        }
      }
      const O = Math.max(0, this.nowFn() - I), F = Le(w) ? w.code : "INVOCATION_FAILED", y = Ie(
        w instanceof Error ? w.message : String(w)
      ), v = Le(w) ? [...w.remediationHints] : [], L = {
        id: a.variantId,
        batchId: n,
        providerId: l,
        modelName: b,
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
        modelName: b,
        latencyMs: O,
        errorCode: F,
        error: y,
        attempts: C,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: L,
        providerId: l,
        connectorId: h,
        isMock: p,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: S,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: C,
        errorCode: F,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (_) {
      if (u.aborted || Le(_) && _.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          connectorId: h,
          modelName: b,
          isMock: p,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - I),
          resolution: S,
          request: i,
          attempts: 0,
          emit: m
        });
      throw _;
    } finally {
      N && this.globalSemaphore && this.globalSemaphore.release(), A && x.release();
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
const Vi = de({
  takeId: B().min(1),
  batchId: B().min(1),
  variantId: B().min(1),
  providerId: ua,
  modelName: B().min(1),
  label: B().min(1),
  prompt: B().min(1),
  seed: q().int().nullable(),
  latencyMs: q().finite().nonnegative().nullable(),
  costEstimateUsd: q().finite().nonnegative().nullable(),
  resolution: Ui,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: ye(),
  assetUri: B().min(1).optional(),
  thumbnailUri: B().min(1).optional(),
  mimeType: B().min(1).optional(),
  score: q().min(0).max(1).optional(),
  createdAt: B().min(1)
});
function Cs(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Ge(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return Vi.parse({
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
function td(t, e, n = {}) {
  return Cs(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function nd(t) {
  const e = Vi.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = he(
    ne(0, e.fps),
    Ht(e.durationSeconds, e.fps)
  );
  return ho.parse({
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
class rt extends Error {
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
    throw new rt(
      `SSRF_HOST_BLOCKED: empty ${e} URL`,
      String(t ?? "")
    );
  if (/[\u0000-\u0020\u007f-\u009f\s]/.test(t))
    throw new rt(
      `SSRF_HOST_BLOCKED: ${e} URL contains whitespace or control characters`,
      t
    );
  const n = $s().URL;
  if (typeof n != "function")
    throw new rt(
      `SSRF_HOST_BLOCKED: URL parser unavailable for ${e}`,
      t
    );
  let a;
  try {
    a = new n(t);
  } catch {
    throw new rt(
      `SSRF_HOST_BLOCKED: malformed ${e} URL`,
      t
    );
  }
  if (a.protocol !== "https:")
    throw new rt(
      `SSRF_HOST_BLOCKED: ${e} URL must use strict https: protocol (received "${a.protocol}")`,
      t
    );
  if (a.username.length > 0 || a.password.length > 0)
    throw new rt(
      `SSRF_HOST_BLOCKED: ${e} URL must not embed credentials`,
      t
    );
  if (a.port !== "" && a.port !== "443")
    throw new rt(
      `SSRF_HOST_BLOCKED: ${e} URL must use default HTTPS port 443 (received port "${a.port}")`,
      t
    );
  if (Ns(a.hostname))
    throw new rt(
      `SSRF_HOST_BLOCKED: IP literal or loopback/private host "${a.hostname}" is strictly forbidden`,
      t
    );
  return a;
}
function Ls(t) {
  const n = Ps(t, "fal media reference").hostname.replace(/\.$/, "").split(".");
  if (!/^https:\/\/[^/?#@\\]+(?=[/?#]|$)/i.test(t) || t.includes("\\") || n.length < 2 || n.some((a) => !Os.test(a)))
    throw new rt("SSRF_HOST_BLOCKED: invalid fal media reference URL", t);
  return t;
}
const St = B().transform(Ls), Qn = de({
  prompt: B().refine((t) => t.trim().length > 0, "must not be blank"),
  resolution: po.optional(),
  audio: ye().optional(),
  enable_safety_checker: ye().optional()
}), ji = q().finite().transform(go).optional(), qa = Qn.extend({
  duration: ji,
  aspect_ratio: bo.optional()
}), Dn = {
  reference_image_urls: ce(St).max(50).optional(),
  reference_video_urls: ce(St).max(10).optional(),
  reference_audio_urls: ce(St).max(10).optional()
};
qa.extend({
  start_image_url: St.optional(),
  end_image_url: St.optional()
}), qa.extend(Dn), Qn.extend({
  ...Dn,
  video_url: St
}), Qn.extend({
  video_url: St,
  reference_video_urls: Dn.reference_video_urls,
  duration: ji
});
de({
  endpoint_id: B(),
  kind: B().nullish(),
  metadata: de({
    display_name: B(),
    category: vo,
    description: B().nullish(),
    status: B().nullish(),
    tags: ce(B()).nullish(),
    thumbnail_url: B().nullish(),
    model_url: B().nullish(),
    license_type: B().nullish(),
    kind: B().nullish()
  })
});
de({
  models: ce(vi()),
  next_cursor: B().min(1).max(2048).nullish(),
  has_more: ye().optional()
});
de({
  endpoint_id: B(),
  unit_price: q().finite().nonnegative().nullish(),
  unit: B().nullish(),
  currency: B()
});
de({ prices: ce(vi()) });
const Hi = "builtin.local-tts", Fs = "Samantha", Ds = "Tingting", Us = Te([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Gi = Jt([je(1), je(2)]);
de({
  text: B().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: fa,
  outputPath: B().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: ui.default(48e3),
  channels: Gi.default(2)
});
de({
  outputPath: B().min(1),
  sampleRateHz: ui,
  channels: Gi,
  durationSeconds: q().finite().positive(),
  rmsDb: q().finite(),
  tier: mi,
  connectorId: B().min(1),
  synthesisBackend: Us,
  isMock: je(!1),
  voiceProfileId: B().min(1),
  voiceName: B().min(1),
  warnings: ce(B()).default([])
});
function Bs(t) {
  return t.trim().toLowerCase().startsWith("zh") ? Ds : Fs;
}
function ad(t = {}) {
  const e = t.language ?? "en-US", n = Bs(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = fa.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? Hi,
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
function id(t) {
  return Object.freeze(fa.parse(t));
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
  normalization_type: B().min(1).optional()
});
function od(t = zs, e = {}) {
  const n = yo.parse({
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
class rd {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? Hi;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = lt({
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
const Gs = 5, Wi = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), Ws = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, Xs = /^(?:javascript|vbscript):/i, qs = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function Ka() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function _a(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || Xs.test(e) ? !1 : e.startsWith("data:") ? qs.test(e) : e.startsWith("/") ? e.length > 1 : Ws.test(e);
}
function Ks(t) {
  return Wi.has(t);
}
class Xi extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function Ys(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function dn(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function Sa(t, e, n = {}, a = {}) {
  const i = Ka(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? Gs, c = o ? t.map((I) => Mo.parse(I)) : t.map((I) => ({
    ...I,
    canonicalTraitTokens: I.canonicalTraitTokens ?? [],
    referenceUris: I.referenceUris ?? []
  })), d = o ? e.map((I) => xo.parse(I)) : [...e], u = [], m = [];
  for (const I of d)
    I.enabled ? Ys(I, n) || m.push(I.id) : u.push(I.id);
  const l = ko(
    c,
    d,
    n
  ), h = [], f = [];
  for (const I of l.warnings)
    I.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...I }));
  for (const I of l.effectiveLocks) {
    const { lock: g, asset: x, assetId: A } = I;
    if (!x) {
      h.push(
        dn(
          "ASSET_REFERENCE_MISSING",
          "error",
          g.id,
          A,
          g.scope,
          `ConsistencyLock '${g.id}' references missing assetId '${A}'.`
        )
      );
      continue;
    }
    if (Wi.has(x.kind)) {
      if (x.referenceUris.filter(_a).length === 0) {
        const _ = g.strength === "strict" && r ? "error" : "warning", C = dn(
          "ASSET_REFERENCE_MISSING",
          _,
          g.id,
          x.id,
          g.scope,
          `Visual asset '${x.id}' (${x.kind}) has no usable referenceUris for ${g.strength} ConsistencyLock '${g.id}'.`
        );
        _ === "error" ? h.push(C) : f.push(C);
      }
      continue;
    }
    if (x.kind === "brand_palette" && (!x.brandHexColors || x.brandHexColors.length === 0)) {
      const N = g.strength === "strict" ? "error" : "warning", _ = dn(
        "ASSET_REFERENCE_MISSING",
        N,
        g.id,
        x.id,
        g.scope,
        `Brand palette asset '${x.id}' has no brandHexColors defined for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      N === "error" ? h.push(_) : f.push(_);
      continue;
    }
    if (x.kind === "lut_preset" && !x.lutId) {
      const N = g.strength === "strict" ? "error" : "warning", _ = dn(
        "ASSET_REFERENCE_MISSING",
        N,
        g.id,
        x.id,
        g.scope,
        `LUT preset asset '${x.id}' is missing lutId for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      N === "error" ? h.push(_) : f.push(_);
    }
  }
  const b = Object.freeze(
    l.effectiveLocks.map(
      (I) => Object.freeze({
        assetId: I.assetId,
        lock: Gt(I.lock),
        asset: I.asset ? Gt(I.asset) : null,
        effectiveScope: I.effectiveScope,
        overriddenLockIds: Object.freeze([...I.overriddenLockIds])
      })
    )
  ), p = Math.max(0, Ka() - i), S = Object.freeze([...h, ...f]);
  return Object.freeze({
    target: Gt(l.target),
    effectiveLocks: b,
    valid: h.length === 0,
    errors: Object.freeze(h),
    warnings: Object.freeze(f),
    issues: S,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: p,
    budgetMs: s,
    withinLatencyBudget: p <= s
  });
}
const Zs = Te([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), Js = de({
  code: Zs,
  message: B().min(1),
  lockIds: ce(B().min(1)),
  assetIds: ce(B().min(1)).optional(),
  providerId: B().min(1).optional()
}), Qs = de({
  lutId: B().min(1).optional(),
  brandHexColors: ce(B().min(1)).optional()
});
de({
  appliedLockIds: ce(B().min(1)),
  visualReferenceLockIds: ce(B().min(1)).optional(),
  canonicalTraitTokens: ce(B().min(1)),
  promptConstraintBlock: B(),
  primaryReferenceUris: ce(B().min(1)),
  seedAnchor: q().int().optional(),
  framingAnchor: fi.optional(),
  paletteLutRef: Qs.optional(),
  tier: mi,
  warnings: ce(Js)
});
const ea = {
  project: 1,
  track: 2,
  clip: 3
}, Ya = {
  guided: 1,
  strict: 2
};
function ec(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = ea[n.effectiveScope] - ea[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = Ya[n.lock.strength] - Ya[e.lock.strength];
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
function wt(t) {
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
function qi(t, e = {}) {
  const n = nc(t) ? t : Sa(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const y = ac(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Xi(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      y
    );
  }
  const a = e.tier ?? "builtin_baseline", i = ec(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const y of n.issues)
    l.push(
      wt({
        code: y.code,
        message: y.message,
        lockIds: [y.lockId],
        assetIds: [y.assetId]
      })
    );
  let h;
  const f = [];
  let b;
  const p = [];
  let S;
  const I = [], g = /* @__PURE__ */ new Set();
  let x = 0;
  for (const y of i) {
    const { lock: v, asset: L } = y;
    if (!L)
      continue;
    o.push(v.id);
    const $ = L.referenceUris.map((M) => M.trim()).filter(_a);
    (Ks(L.kind) || $.length > 0) && r.push(v.id), s.push(
      `${L.name} (${L.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const k = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), E = ea[y.effectiveScope];
    for (const M of L.canonicalTraitTokens) {
      const T = M.trim();
      if (T.length === 0)
        continue;
      const R = T.toLowerCase(), P = c.get(R);
      P ? (k > P.score || k === P.score && E > P.scopeRank) && (P.token = T, P.score = k, P.scopeRank = E) : (c.set(R, {
        token: T,
        score: k,
        scopeRank: E,
        order: x
      }), x += 1);
    }
    if ($.length > 0) {
      d.push($[0]);
      for (let M = 1; M < $.length; M += 1)
        u.push($[M]);
    }
    if (typeof L.seedAnchor == "number" && Number.isInteger(L.seedAnchor) && (f.push({
      lockId: v.id,
      assetId: L.id,
      value: L.seedAnchor
    }), h === void 0 && (h = L.seedAnchor)), L.framingAnchor !== void 0 && (p.push({
      lockId: v.id,
      assetId: L.id,
      value: L.framingAnchor
    }), b === void 0 && (b = L.framingAnchor)), L.lutId !== void 0 && S === void 0 && (S = L.lutId), L.brandHexColors)
      for (const M of L.brandHexColors) {
        const T = M.trim().toUpperCase();
        T.length > 0 && !g.has(T) && (g.add(T), I.push(T));
      }
  }
  const A = new Set(f.map((y) => y.value));
  A.size > 1 && h !== void 0 && l.push(
    wt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...A].join(", ")}); selected highest-priority seedAnchor ${h}.`,
      lockIds: f.map((y) => y.lockId),
      assetIds: f.map((y) => y.assetId)
    })
  );
  const N = new Set(p.map((y) => y.value));
  N.size > 1 && b !== void 0 && l.push(
    wt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...N].join(", ")}); selected highest-priority framingAnchor '${b}'.`,
      lockIds: p.map((y) => y.lockId),
      assetIds: p.map((y) => y.assetId)
    })
  );
  const _ = [];
  for (const y of [...d, ...u])
    m.has(y) || (m.add(y), _.push(y));
  const C = [...c.values()].sort((y, v) => v.score !== y.score ? v.score - y.score : v.scopeRank !== y.scopeRank ? v.scopeRank - y.scopeRank : y.order - v.order).map((y) => y.token), w = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? C.slice(0, e.maxTraitTokens) : C, O = S !== void 0 || I.length > 0 ? Object.freeze({
    ...S !== void 0 ? { lutId: S } : {},
    ...I.length > 0 ? { brandHexColors: Object.freeze(I) } : {}
  }) : void 0, F = tc({
    assetSummaries: s,
    canonicalTraitTokens: w,
    framingAnchor: b,
    paletteLutRef: O,
    seedAnchor: h
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(w),
    promptConstraintBlock: F,
    primaryReferenceUris: Object.freeze(_),
    ...h !== void 0 ? { seedAnchor: h } : {},
    ...b !== void 0 ? { framingAnchor: b } : {},
    ...O !== void 0 ? { paletteLutRef: O } : {},
    tier: a,
    warnings: Object.freeze(l)
  });
}
function ic(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(wt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    wt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, h = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && r.push(
      wt({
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
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: Gt(t.paletteLutRef) } : {},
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
    wt({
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: Gt(t.paletteLutRef) } : {},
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
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = lt({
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
    const a = Sa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = qi(a, {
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
    const e = cr.parse(t);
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
function ta(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ki(t) {
  return ta(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function mc(t, e) {
  const n = Ki(e) ? e.structuredContent : e;
  if (!ta(n))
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
      typeof f == "string" && _a(f) && !r.has(f.trim()) && (r.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    r.has(f) || (r.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = fi.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
  let h = t.paletteLutRef;
  if (ta(n.paletteLutRef)) {
    const f = n.paletteLutRef, b = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, p = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (S) => typeof S == "string" && S.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (b !== void 0 || p && p.length > 0) && (h = Object.freeze({
      ...b !== void 0 ? { lutId: b } : {},
      ...p && p.length > 0 ? { brandHexColors: Object.freeze([...p]) } : {}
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
class sd {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Mr(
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
    return An(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await An(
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
      notice: Wt
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: Wt,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = Sa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Xi(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? uc(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await An(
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
        notice: o.notice ?? Wt,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = qi(n, {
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
      if (Ki(d.output) && d.output.isError)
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
      if (Le(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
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
function Pe(t) {
  return JSON.parse(JSON.stringify(t));
}
function Ft(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function Tt(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: Ft(t.startTime),
    duration: Ft(t.duration)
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
function Za(t, e) {
  const n = t.availableRange ? Tt(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = Pe(t.metadata)), t.kind === "missing" ? {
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
function Yi(t) {
  const e = t.duration ?? ne(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = Pe(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: hc(t.color),
    marked_range: Tt(he(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function pc(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: Tt(
      he(t.time, ne(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: Pe(t)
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
  const o = Za(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((h) => Pe(h)) : t.takes.filter((h) => h.id === t.activeTakeId).map((h) => Pe(h));
  for (const h of s)
    r[h.id] = Za(h.mediaRef, h.label);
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
      m.push(Yi(h));
    for (const h of t.beatMarkers)
      m.push(pc(h));
  }
  const l = {
    clipId: t.id,
    timelineStart: Ft(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((h) => ({
      ...Pe(h),
      range: Tt(h.range)
    })),
    beatMarkers: t.beatMarkers.map((h) => ({
      ...Pe(h),
      time: Ft(h.time)
    }))
  };
  return i && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = Pe(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = Pe(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: Tt(t.sourceRange),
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
    const h = ae(m.clip.timelineStart, l.clip.timelineStart);
    return h !== 0 ? h : m.index - l.index;
  });
  const s = [];
  let c = ne(0, e);
  for (const { clip: m } of r) {
    const l = ae(m.timelineStart, c);
    let h = !1;
    if (l > 0) {
      const b = we(m.timelineStart, c);
      b.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: Tt(
          he(ne(0, b.rate), b)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: Ft(c)
          }
        }
      });
    } else l < 0 && (h = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      vc(m, n, a, i, h)
    );
    const f = Ee(
      he(m.timelineStart, m.sourceRange.duration)
    );
    ae(f, c) > 0 && (c = f);
  }
  const d = i.includeMarkers ? t.markers.map((m) => Yi(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = Pe(t.metadata)), {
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
function cd(t, e = {}) {
  const n = kn.parse(t), a = Io.parse({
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
    settings: Pe(n.settings),
    playhead: Ft(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: Pe(n.nodeGraphs),
    luts: d,
    generationBatches: a.includeTakeCandidates ? Pe(n.generationBatches) : [],
    exportManifests: Pe(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = Tt(e.range));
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
function Xe(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function na(t, e, n) {
  if (!Xe(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function vn(t, e, n, a) {
  if (!Xe(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return a.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const i = na(
    t.start_time,
    `${e}.start_time`,
    a
  ), o = na(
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
function Ja(t, e, n) {
  if (!Xe(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && vn(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function Qa(t, e, n) {
  if (!Xe(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), vn(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function ld(t) {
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
  if (!Xe(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  }), n.global_start_time !== null && n.global_start_time !== void 0 && na(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!Xe(c) || c.OTIO_SCHEMA !== "Stack.1")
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
      if (!Xe(u) || u.OTIO_SCHEMA !== "Track.1") {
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
      const h = Xe(u.metadata) ? u.metadata.ovs : void 0;
      if (Xe(h) && h.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, b) => {
        r += 1, Qa(f, `${l}.markers[${b}]`, e);
      }), !Array.isArray(u.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${l}.children`,
          message: `Track.1 children must be an array at ${l}`
        });
        return;
      }
      u.children.forEach((f, b) => {
        const p = `${l}.children[${b}]`;
        if (!Xe(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: p,
            message: `Expected Clip.2 or Gap.1 object at ${p}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, vn(
            f.source_range,
            `${p}.source_range`,
            !0,
            e
          ), Ja(
            f.media_reference,
            `${p}.media_reference`,
            e
          ), Xe(f.media_references))
            for (const [S, I] of Object.entries(f.media_references))
              Ja(
                I,
                `${p}.media_references.${S}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((S, I) => {
            r += 1, Qa(S, `${p}.markers[${I}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (o += 1, vn(
          f.source_range,
          `${p}.source_range`,
          !1,
          e
        )) : e.push({
          code: "INVALID_SCHEMA",
          path: `${p}.OTIO_SCHEMA`,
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
function yn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function H(t, e) {
  return `${t}="${yn(e)}"`;
}
function ve(t) {
  const e = Ye(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function Mc(t) {
  const e = Ye(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function xc(t, e, n) {
  const a = Ye(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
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
function ei(t, e, n) {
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
function Xt(t, e, n) {
  const a = we(n, e);
  return Ke(t, a);
}
function Un(t, e, n, a, i, o) {
  const r = [], s = ne(1, i);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = Xt(
      n,
      a,
      c.time
    ), m = [
      H("start", ve(u)),
      H("duration", ve(d)),
      H("value", c.name)
    ];
    c.note && m.push(H("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = Xt(
      n,
      a,
      c.time
    ), m = [
      H("start", ve(u)),
      H("duration", ve(s)),
      H("value", d),
      H("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Sc(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = ne(0, t.range.startTime.rate), d = [
    H("lane", String(n)),
    H("name", t.id),
    H("offset", ve(e)),
    H("duration", ve(t.range.duration)),
    H("start", ve(c)),
    H("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${d.join(" ")}>`,
    `${i}  <text><text-style ${H("ref", a)}>${yn(s)}</text-style></text>`,
    `${i}  <text-style-def ${H("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${H("fontSize", String(o))} ${H("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function Bn(t, e) {
  for (const n of t)
    if (ae(e, n.start) >= 0 && ae(e, n.end) < 0)
      return n;
  return t[0];
}
function wc(t, e) {
  let n = ne(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = Ee(
          he(i.timelineStart, i.sourceRange.duration)
        );
        ae(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = Ee(r.range);
          ae(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function dd(t, e = {}) {
  const n = kn.parse(t), a = _o.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), i = [], o = n.settings.fps, r = new Map(
    n.nodeGraphs.map((M) => [M.id, M])
  ), s = new Map(
    n.luts.map((M) => [M.id, M])
  ), c = [], d = [], u = [];
  let m = 0, l = 0;
  for (const M of n.tracks) {
    if (M.kind === "take-candidates") {
      m += 1;
      for (const T of M.clips)
        l += Math.max(1, T.takes.length);
      continue;
    }
    for (const T of M.clips)
      for (const R of T.takes)
        (R.status !== "active" || R.id !== T.activeTakeId) && (l += 1);
    M.kind === "video" ? c.push(M) : M.kind === "audio" ? d.push(M) : M.kind === "subtitle" && u.push(M);
  }
  let h = 2;
  const f = "r1", b = /* @__PURE__ */ new Map(), p = (M, T, R) => {
    const P = _c(
      M.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), D = `${P}|${T ? "V" : ""}${R ? "A" : ""}`, z = b.get(D);
    if (z)
      return z.id;
    const X = `r${h++}`, U = M.mediaRef.availableRange ?? M.sourceRange, j = [
      H("id", X),
      H("name", M.name),
      H("uid", `ovs-${n.id}-${M.id}`),
      H("start", ve(U.startTime)),
      H("duration", ve(U.duration)),
      H("hasVideo", T ? "1" : "0"),
      H("hasAudio", R ? "1" : "0")
    ];
    T && j.push(H("format", f)), R && (j.push(H("audioSources", "1")), j.push(H("audioChannels", "2")), j.push(
      H("audioRate", String(n.settings.sampleRate))
    ));
    const K = [
      `    <asset ${j.join(" ")}>`,
      `      <media-rep kind="original-media" ${H("src", P)}/>`,
      "    </asset>"
    ].join(`
`);
    return b.set(D, { id: X, xml: K }), X;
  }, S = [
    ...c,
    ...d,
    ...u
  ], I = wc(S, o), g = I.value > 0 ? I : ne(Math.max(1, Math.round(o)), o), x = [];
  let A = 0, N = 0, _ = 0, C = 0, w = 0;
  const O = c[0];
  if (O && O.clips.length > 0) {
    const M = [...O.clips].sort(
      (R, P) => ae(R.timelineStart, P.timelineStart)
    );
    let T = ne(0, o);
    for (const R of M) {
      if (ae(R.timelineStart, T) > 0) {
        const z = we(R.timelineStart, T);
        z.value > 0 && (A += 1, x.push({
          kind: "gap",
          start: T,
          end: R.timelineStart,
          duration: z,
          mediaStart: ne(0, o),
          attachedLines: []
        }));
      }
      const P = p(R, !0, !1), D = Ee(
        he(R.timelineStart, R.sourceRange.duration)
      );
      N += 1, x.push({
        kind: "clip",
        start: R.timelineStart,
        end: D,
        duration: R.sourceRange.duration,
        mediaStart: R.sourceRange.startTime,
        clip: R,
        assetId: P,
        attachedLines: []
      }), ae(D, T) > 0 && (T = D);
    }
    if (ae(g, T) > 0) {
      const R = we(g, T);
      R.value > 0 && (A += 1, x.push({
        kind: "gap",
        start: T,
        end: g,
        duration: R,
        mediaStart: ne(0, o),
        attachedLines: []
      }));
    }
  } else
    A += 1, x.push({
      kind: "gap",
      start: ne(0, o),
      end: g,
      duration: g,
      mediaStart: ne(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((M, T) => {
    const R = T + 1, P = [...M.clips].sort(
      (D, z) => ae(D.timelineStart, z.timelineStart)
    );
    for (const D of P) {
      const z = p(D, !0, !1);
      N += 1;
      const X = Bn(x, D.timelineStart), U = Xt(
        X.mediaStart,
        X.start,
        D.timelineStart
      ), j = [
        H("ref", z),
        H("lane", String(R)),
        H("offset", ve(U)),
        H("name", D.name),
        H("start", ve(D.sourceRange.startTime)),
        H("duration", ve(D.sourceRange.duration)),
        H("tcFormat", "NDF")
      ];
      (!D.enabled || M.muted) && j.push(H("enabled", "0"));
      const { note: K, metadataEntries: Q } = ei(D, r, s), le = Un(
        D.markers,
        D.beatMarkers,
        D.sourceRange.startTime,
        D.timelineStart,
        o,
        "                "
      );
      C += le.count;
      const Y = [];
      if (K && Y.push(`                <note>${yn(K)}</note>`), Y.push(...le.lines), Q.length > 0) {
        Y.push("                <metadata>");
        for (const ie of Q)
          Y.push(
            `                  <md ${H("key", ie.key)} ${H("value", ie.value)}/>`
          );
        Y.push("                </metadata>");
      }
      Y.length === 0 ? X.attachedLines.push(`              <asset-clip ${j.join(" ")}/>`) : X.attachedLines.push(
        [
          `              <asset-clip ${j.join(" ")}>`,
          ...Y,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((M, T) => {
    const R = -(T + 1), P = `music.A${T + 1}`, D = [...M.clips].sort(
      (z, X) => ae(z.timelineStart, X.timelineStart)
    );
    for (const z of D) {
      const X = p(z, !1, !0);
      _ += 1;
      const U = Bn(x, z.timelineStart), j = Xt(
        U.mediaStart,
        U.start,
        z.timelineStart
      ), K = [
        H("ref", X),
        H("lane", String(R)),
        H("offset", ve(j)),
        H("name", z.name),
        H("start", ve(z.sourceRange.startTime)),
        H("duration", ve(z.sourceRange.duration)),
        H("audioRole", P),
        H("tcFormat", "NDF")
      ];
      (!z.enabled || M.muted) && K.push(H("enabled", "0"));
      const Q = Un(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        o,
        "                "
      );
      C += Q.count, Q.lines.length === 0 ? U.attachedLines.push(`              <asset-clip ${K.join(" ")}/>`) : U.attachedLines.push(
        [
          `              <asset-clip ${K.join(" ")}>`,
          ...Q.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let M = 1;
    const T = Math.max(1, c.length);
    u.forEach((R, P) => {
      if (R.muted) {
        i.push(`Muted subtitle track "${R.id}" omitted from captions.`);
        return;
      }
      const D = T + P;
      for (const z of R.clips)
        if (z.enabled)
          for (const X of z.subtitleCues) {
            w += 1;
            const U = Bn(x, X.range.startTime), j = Xt(
              U.mediaStart,
              U.start,
              X.range.startTime
            ), K = `ts${M++}`;
            U.attachedLines.push(
              Sc(X, j, D, K, "              ")
            );
          }
    });
  }
  const F = [];
  for (const M of x) {
    if (M.kind === "gap") {
      const U = [
        H("name", "Gap"),
        H("offset", ve(M.start)),
        H("duration", ve(M.duration)),
        H("start", ve(M.mediaStart))
      ];
      M.attachedLines.length === 0 ? F.push(`            <gap ${U.join(" ")}/>`) : F.push(
        [
          `            <gap ${U.join(" ")}>`,
          ...M.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const T = M.clip, R = [
      H("ref", M.assetId),
      H("offset", ve(T.timelineStart)),
      H("name", T.name),
      H("start", ve(T.sourceRange.startTime)),
      H("duration", ve(T.sourceRange.duration)),
      H("tcFormat", "NDF")
    ];
    (!T.enabled || O?.muted) && R.push(H("enabled", "0"));
    const { note: P, metadataEntries: D } = ei(T, r, s), z = Un(
      T.markers,
      T.beatMarkers,
      T.sourceRange.startTime,
      T.timelineStart,
      o,
      "              "
    );
    C += z.count;
    const X = [];
    if (P && X.push(`              <note>${yn(P)}</note>`), X.push(...M.attachedLines), X.push(...z.lines), D.length > 0) {
      X.push("              <metadata>");
      for (const U of D)
        X.push(
          `                <md ${H("key", U.key)} ${H("value", U.value)}/>`
        );
      X.push("              </metadata>");
    }
    X.length === 0 ? F.push(`            <asset-clip ${R.join(" ")}/>`) : F.push(
      [
        `            <asset-clip ${R.join(" ")}>`,
        ...X,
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
    ...[...b.values()].map((M) => M.xml)
  ], L = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), $ = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, k = [
    H("format", f),
    H("duration", ve(g)),
    H("tcStart", ve(ne(0, o))),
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
      `  <library ${H("location", $)}>`,
      `    <event ${H("name", L)}>`,
      `      <project ${H("name", n.name)}>`,
      `        <sequence ${k.join(" ")}>`,
      "          <spine>",
      ...F,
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
      committedVideoClips: N,
      committedAudioClips: _,
      subtitleCues: w,
      gapCount: A,
      markerCount: C,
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
function Zi(t, e, n) {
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
    }), Zi(u, `${e}/@${d}`, n), u.includes("<") && n.push({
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
function Vt(t, e, n, a, i, o) {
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
function ud(t, e) {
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
    const g = d[1], x = d[2];
    if (x !== void 0)
      x.trim().length > 0 && Zi(x, `/${i.join("/")}`, n);
    else if (g !== void 0 && !(g.startsWith("<?") || g.startsWith("<!DOCTYPE") || g.startsWith("<!--")))
      if (g.startsWith("</")) {
        const A = g.slice(2, -1).trim(), N = i.pop();
        N !== A && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, N ?? ""].join("/")}`,
          message: `Mismatched closing tag </${A}>; expected </${N ?? "EOF"}>`
        });
      } else {
        const A = g.endsWith("/>"), N = g.slice(1, A ? -2 : -1).trim(), _ = N.search(/\s/), C = _ === -1 ? N : N.slice(0, _), w = _ === -1 ? "" : N.slice(_ + 1), O = i[i.length - 1] ?? null, F = `/${[...i, C].join("/")}`, y = Cc(w, F, n), v = {
          tagName: C,
          attrs: y,
          parentTag: O,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: F
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: F,
          message: "FCPXML document must have exactly one root element"
        }), r = v), o.push(v), A || i.push(C);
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
  for (const g of u)
    o.some((x) => x.tagName === g) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${g}`,
      message: `Missing required FCPXML element <${g}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let f = 0, b = 0, p = 0, S = 0, I = 0;
  for (const g of o) {
    if (g.insideResources && (g.tagName === "format" || g.tagName === "asset" || g.tagName === "effect")) {
      const x = g.attrs.id;
      x ? m.has(x) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${g.path}/@id`,
        message: `Duplicate resource id "${x}" in <resources>`
      }) : (m.add(x), g.tagName === "format" && l.add(x), g.tagName === "asset" && h.add(x)) : n.push({
        code: "MALFORMED_XML",
        path: g.path,
        message: `Resource <${g.tagName}> is missing required id attribute`
      });
    }
    g.parentTag === "spine" && (f += 1), g.tagName === "asset-clip" && (b += 1), g.tagName === "gap" && (p += 1), g.tagName === "marker" && (S += 1), g.tagName === "caption" && (I += 1), Vt(
      g.attrs.frameDuration,
      "frameDuration",
      g.path,
      !1,
      !0,
      n
    ), Vt(
      g.attrs.duration,
      "duration",
      g.path,
      !1,
      g.tagName === "asset-clip" || g.tagName === "gap" || g.tagName === "caption",
      n
    ), Vt(
      g.attrs.offset,
      "offset",
      g.path,
      !1,
      !1,
      n
    ), Vt(
      g.attrs.start,
      "start",
      g.path,
      !0,
      !1,
      n
    ), Vt(
      g.attrs.tcStart,
      "tcStart",
      g.path,
      !1,
      !1,
      n
    );
    for (const [x, A] of Object.entries(g.attrs))
      (g.insideSpine || g.insideResources) && A.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${g.path}/@${x}`,
        message: `Forbidden take-candidates attribute value "${A}" leaked into FCPXML`
      });
  }
  for (const g of o) {
    if (g.tagName === "asset-clip") {
      const x = g.attrs.ref;
      (!x || !h.has(x)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@ref`,
        message: `<asset-clip ref="${String(x)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (g.tagName === "sequence" || g.tagName === "asset") {
      const x = g.attrs.format;
      x && !l.has(x) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@format`,
        message: `<${g.tagName} format="${x}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const g = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set();
    for (const C of e.tracks)
      if (C.kind !== "take-candidates")
        for (const w of C.clips)
          g.add(w.id), x.add(w.mediaRef.uri);
    const A = /* @__PURE__ */ new Set(), N = /* @__PURE__ */ new Set();
    for (const C of e.tracks)
      if (C.kind === "take-candidates")
        for (const w of C.clips) {
          g.has(w.id) || A.add(w.id), x.has(w.mediaRef.uri) || N.add(w.mediaRef.uri);
          for (const O of w.takes)
            x.has(O.mediaRef.uri) || N.add(O.mediaRef.uri);
        }
      else
        for (const w of C.clips)
          for (const O of w.takes)
            (O.status !== "active" || O.id !== w.activeTakeId) && !x.has(O.mediaRef.uri) && N.add(O.mediaRef.uri);
    const _ = [...N].map(
      (C) => C.startsWith("ovs://") ? C.slice(6) : C
    );
    for (const C of o) {
      if (!C.insideSpine && !C.insideResources) continue;
      const w = C.attrs.uid ?? "", O = C.attrs.src ?? "", F = C.attrs.value ?? "";
      for (const y of A)
        (w.endsWith(`-${y}`) || F === y) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: C.path,
          message: `Unadopted take-candidate clip "${y}" leaked into FCPXML ${C.tagName}`
        });
      for (const y of _)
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
      assetClipCount: b,
      gapCount: p,
      markerCount: S,
      captionCount: I
    }
  };
}
const Rc = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    hi.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function Oc(t) {
  const n = gi(t).ffmpegXfadeName;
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
function Lc(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function Fc(t) {
  if (t.startsWith("/")) return Mn(t);
  if (!/^file:/i.test(t)) return null;
  const e = /^file:\/\/(?:localhost)?(\/[^?#]*)$/i.exec(t)?.[1];
  if (!e || e.startsWith("//") || /%2f|%5c/i.test(e))
    throw new Error("Invalid or non-local file URL");
  try {
    return Mn(decodeURIComponent(e));
  } catch {
    throw new Error("Malformed local media file URL");
  }
}
function Mn(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function ti(t) {
  const e = Ye(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function Dc(t) {
  const e = Ye(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function _e(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function Ct(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function Uc(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function Bc(t, e, n) {
  let a;
  if (e)
    a = Re(e.duration);
  else {
    let i = ne(0, t.settings.fps);
    for (const o of t.tracks)
      if (o.kind !== "take-candidates")
        for (const r of o.clips) {
          const s = Ee(
            he(r.timelineStart, r.sourceRange.duration)
          );
          ae(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Re(i) : 1;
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
function md(t, e = {}) {
  const n = kn.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return pi.parse({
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
function fd(t, e, n) {
  const a = kn.parse(t), i = pi.parse(e), o = Pc(n.outputDir), r = $c(i.outputFileName), s = Lc(o, r), c = [];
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
  ), l = 1 / i.fps, h = _e(m, l), f = ti(i.fps), b = Dc(i.fps), p = a.settings.sampleRate, S = n.mediaPathMap ?? {}, I = n.commercialMotionOverlayMap ?? {}, g = n.syntheticPattern ?? "testsrc2", x = a.tracks.find((U) => U.kind === "video"), A = x ? [...x.clips].filter((U) => U.enabled).sort((U, j) => ae(U.timelineStart, j.timelineStart)) : [], N = a.tracks.filter((U) => U.kind === "audio" && !U.muted).flatMap((U) => U.clips.filter((j) => j.enabled)).sort((U, j) => ae(U.timelineStart, j.timelineStart)), _ = (U) => {
    if (U.mediaRef.kind === "missing") return null;
    const j = S[U.mediaRef.uri];
    return j && j.trim().length > 0 ? Mn(j.trim()) : Fc(U.mediaRef.uri);
  }, C = A.map((U) => ({
    clip: U,
    localPath: _(U)
  })), w = C.some((U) => U.localPath !== null), O = N.map((U) => ({
    clip: U,
    localPath: _(U)
  })), F = O.filter(
    (U) => U.localPath !== null
  ), y = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? y.push("-y") : y.push("-n");
  const v = [], L = [], $ = [];
  let k = m, E = !1, M, T, R = 0;
  const P = [], D = (U) => {
    const j = [];
    for (let K = 0; K < F.length; K++) {
      const { clip: Q, localPath: le } = F[K], Y = R;
      R += 1, y.push("-i", le), v.push({
        kind: "local-file",
        sourceUri: Q.mediaRef.uri,
        resolvedInput: le,
        clipId: Q.id
      });
      const ie = Math.max(0, Re(Q.sourceRange.startTime)), me = Math.max(l, Re(Q.sourceRange.duration)), ge = ie + me, be = Math.max(
        0,
        Math.round(Re(Q.timelineStart) * 1e3)
      ), Ae = be > 0 ? `,adelay=${be}|${be}` : "", Fe = `atrk${K}`;
      P.push(
        `[${Y}:a]atrim=start=${Ct(ie)}:end=${_e(ge, l)},asetpts=PTS-STARTPTS,aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo${Ae}[${Fe}]`
      ), j.push(`[${Fe}]`);
    }
    return j.length === 1 ? P.push(
      `${j[0]}apad=whole_dur=${U},atrim=start=0:end=${U},asetpts=PTS-STARTPTS[aout]`
    ) : P.push(
      `${j.join("")}amix=inputs=${j.length}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=${U},atrim=start=0:end=${U},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (w) {
    const U = [];
    let j = ne(0, a.settings.fps);
    for (const { clip: V, localPath: ee } of C) {
      if (ae(V.timelineStart, j) > 0) {
        const We = we(V.timelineStart, j), dt = Math.max(
          1,
          Math.round(Re(We) * i.fps)
        ), nn = dt / i.fps, Bt = _e(nn, l), Mt = `vgap${U.length}`;
        P.push(
          `color=c=black:s=${i.width}x${i.height}:r=${f}:d=${Bt},trim=start_frame=0:end_frame=${dt},setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${Mt}]`
        ), U.push({
          label: `[${Mt}]`,
          durationSec: nn,
          frames: dt
        });
      }
      const Z = Re(V.sourceRange.startTime), J = Math.max(
        1,
        Math.round(Re(V.sourceRange.duration) * i.fps)
      ), te = J / i.fps, re = V.mediaRef.kind === "image";
      ee && !re && Z > 0 && y.push("-ss", Ct(Z));
      const oe = _e(te, l), fe = ee ?? `${g}=size=${i.width}x${i.height}:rate=${f}:duration=${oe}`;
      ee ? re && y.push("-loop", "1", "-framerate", f, "-t", oe) : (y.push("-f", "lavfi"), E = !0), y.push("-i", fe);
      const De = R;
      R += 1, v.push({
        kind: ee ? "local-file" : "synthetic-video",
        sourceUri: V.mediaRef.uri,
        resolvedInput: fe,
        clipId: V.id
      });
      const ot = `vseg${De}`;
      P.push(
        `[${De}:v]fps=${f}:eof_action=pass,trim=start_frame=0:end_frame=${J},scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${ot}]`
      ), U.push({
        label: `[${ot}]`,
        durationSec: te,
        frames: J,
        clip: V,
        inputIndex: De,
        localPath: ee ?? void 0
      });
      const Ue = Ee(
        he(V.timelineStart, V.sourceRange.duration)
      );
      ae(Ue, j) > 0 && (j = Ue);
    }
    const K = (V, ee) => !V.clip || !ee.clip ? null : V.clip.transitionOut ?? ee.clip.transitionIn ?? null, Q = Math.max(0, U.length - 1), le = [], Y = [], ie = [];
    for (let V = 0; V < Q; V++) {
      const ee = U[V], Z = U[V + 1], J = K(ee, Z);
      if (le.push(J), J && ee.clip && Z.clip) {
        const te = J.durationSec, re = Math.min(ee.durationSec, Z.durationSec) * 0.5;
        let oe = te, fe = !1;
        oe > re + 1e-9 && (oe = Math.floor(re * i.fps + 1e-9) / i.fps, fe = !0), oe < l - 1e-9 && (oe = 0, fe = !0), Y.push(oe), ie.push(fe);
      } else
        Y.push(0), ie.push(!1);
    }
    for (let V = 0; V < U.length; V++) {
      const ee = Math.max(1, U[V].frames), Z = Math.max(0, ee - 1) / i.fps, J = V > 0 ? Y[V - 1] : 0, te = V < Q ? Y[V] : 0;
      if (J + te > Z + 1e-9)
        if (Z <= 0)
          V > 0 && Y[V - 1] > 0 && (Y[V - 1] = 0, ie[V - 1] = !0), V < Q && Y[V] > 0 && (Y[V] = 0, ie[V] = !0);
        else {
          const re = Z / (J + te);
          V > 0 && Y[V - 1] > 0 && (Y[V - 1] = Math.floor(Y[V - 1] * re * i.fps + 1e-9) / i.fps, ie[V - 1] = !0), V < Q && Y[V] > 0 && (Y[V] = Math.floor(Y[V] * re * i.fps + 1e-9) / i.fps, ie[V] = !0);
        }
    }
    for (let V = 0; V < Q; V++)
      Y[V] > 0 && Y[V] < l - 1e-9 && (Y[V] = 0, ie[V] = !0);
    const me = [];
    let ge = !1, be = U[0]?.durationSec ?? k;
    for (let V = 0; V < Q; V++) {
      const ee = U[V], Z = U[V + 1], J = le[V], te = Y[V], re = ie[V];
      if (J && ee.clip && Z.clip && te >= l - 1e-9) {
        ge = !0, re && c.push(
          `Clamped transition "${J.presetId}" between "${ee.clip.id}" and "${Z.clip.id}" from ${J.durationSec.toFixed(3)}s to ${te.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const oe = Math.max(0, be - te);
        if (!Number.isFinite(oe) || oe < 0)
          throw new Error(
            `Invalid xfade offset (${String(oe)}) between "${ee.clip.id}" and "${Z.clip.id}"`
          );
        const fe = {
          fromClipId: ee.clip.id,
          toClipId: Z.clip.id,
          presetId: J.presetId,
          ffmpegXfadeName: Oc(J.presetId),
          requestedDurationSec: J.durationSec,
          durationSec: Number(te.toFixed(6)),
          offsetSec: Number(oe.toFixed(6)),
          clamped: re
        };
        L.push(fe), me.push(fe), be = Math.max(
          l,
          be + Z.durationSec - te
        );
      } else
        J && ee.clip && Z.clip && c.push(
          `Clamped transition "${J.presetId}" between "${ee.clip.id}" and "${Z.clip.id}" from ${J.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), me.push(null), be += Z.durationSec;
    }
    if (U.length === 1)
      M = U[0].label, k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(be, n.maxDurationSeconds)) : Math.max(l, be);
    else if (!ge)
      P.push(
        `${U.map((V) => V.label).join("")}concat=n=${U.length}:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[vout]`
      ), M = "[vout]", k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(be, n.maxDurationSeconds)) : Math.max(l, be);
    else {
      let V = U[0].label;
      for (let ee = 0; ee < me.length; ee++) {
        const Z = U[ee + 1].label, te = ee === me.length - 1 ? "[vout]" : `[vxf${ee}]`, re = me[ee];
        re ? P.push(
          `${V}${Z}xfade=transition=${re.ffmpegXfadeName}:duration=${_e(re.durationSec, l)}:offset=${Ct(re.offsetSec)}${te}`
        ) : P.push(
          `${V}${Z}concat=n=2:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}${te}`
        ), V = te;
      }
      M = "[vout]", k = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(be, n.maxDurationSeconds)) : Math.max(l, be);
    }
    const Ae = _e(
      k,
      l
    );
    if (ge && U.length > 1 && O.length === C.length && O.every((V) => V.localPath !== null)) {
      const V = [];
      let ee = 0;
      for (let J = 0; J < U.length; J++) {
        const te = U[J], re = `aseg${J}`;
        if (te.clip) {
          const oe = O[ee];
          ee += 1;
          const fe = Math.max(
            0,
            Re(oe.clip.sourceRange.startTime)
          ), De = Math.max(
            0,
            Re(oe.clip.sourceRange.duration)
          ), ot = te.durationSec, Ue = _e(ot, l), We = Math.min(De, ot), dt = `,apad=whole_dur=${Ue},atrim=start=0:end=${Ue},asetpts=PTS-STARTPTS`, nn = Math.max(
            0,
            Re(te.clip.sourceRange.startTime)
          );
          if (We <= 1e-9) {
            const Bt = R;
            R += 1;
            const Mt = `anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${Ue}`;
            y.push("-f", "lavfi", "-i", Mt), v.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Mt
            }), P.push(
              `[${Bt}:a]aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
            );
          } else if (te.inputIndex !== void 0 && te.localPath === oe.localPath && Math.abs(nn - fe) < 1e-6)
            P.push(
              `[${te.inputIndex}:a]atrim=start=0:end=${_e(We, l)},asetpts=PTS-STARTPTS,aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo${dt}[${re}]`
            );
          else {
            const Bt = R;
            R += 1, y.push("-i", oe.localPath), v.push({
              kind: "local-file",
              sourceUri: oe.clip.mediaRef.uri,
              resolvedInput: oe.localPath,
              clipId: oe.clip.id
            });
            const Mt = fe + We;
            P.push(
              `[${Bt}:a]atrim=start=${Ct(fe)}:end=${_e(Mt, l)},asetpts=PTS-STARTPTS,aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo${dt}[${re}]`
            );
          }
        } else {
          const oe = R;
          R += 1;
          const fe = _e(te.durationSec, l), De = `anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${fe}`;
          y.push("-f", "lavfi", "-i", De), v.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: De
          }), P.push(
            `[${oe}:a]aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
          );
        }
        V.push(`[${re}]`);
      }
      let Z = V[0];
      for (let J = 0; J < me.length; J++) {
        const te = V[J + 1], oe = J === me.length - 1 ? "[aout]" : `[axf${J}]`, fe = me[J];
        fe ? P.push(
          `${Z}${te}acrossfade=d=${_e(fe.durationSec, l)}:c1=tri:c2=tri${oe}`
        ) : P.push(
          `${Z}${te}concat=n=2:v=0:a=1${oe}`
        ), Z = oe;
      }
      T = "[aout]";
    } else if (n.embeddedAudioPaths?.size) {
      const V = U.map((Z, J) => {
        const te = _e(Z.durationSec, l), re = `[embedded${J}]`, oe = `aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS`;
        return Z.localPath && n.embeddedAudioPaths.has(Z.localPath) ? P.push(
          `[${Z.inputIndex}:a]atrim=duration=${te},${oe},apad=whole_dur=${te},atrim=duration=${te}${re}`
        ) : P.push(`anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${te},${oe}${re}`), re;
      });
      let ee = V[0];
      for (let Z = 0; Z < me.length; Z++) {
        const J = `[embedded_join${Z}]`, te = me[Z], re = te ? `acrossfade=d=${_e(te.durationSec, l)}:c1=tri:c2=tri` : "concat=n=2:v=0:a=1";
        P.push(`${ee}${V[Z + 1]}${re}${J}`), ee = J;
      }
      if (F.length) {
        const Z = D(Ae);
        P.push(`${ee}${Z}amix=inputs=2:duration=longest:normalize=0[audio_mix]`), T = "[audio_mix]";
      } else
        T = ee;
    } else if (F.length > 0)
      T = D(Ae);
    else if (ge && U.length > 1) {
      const V = [];
      for (let Z = 0; Z < U.length; Z++) {
        const J = U[Z], te = `aseg${Z}`;
        E = !0;
        const re = R;
        R += 1;
        const oe = _e(J.durationSec, l), fe = N.length > 0 && J.clip ? `sine=frequency=${440 + Z * 110}:sample_rate=${p}:duration=${oe}` : `anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${oe}`;
        y.push("-f", "lavfi", "-i", fe), v.push({
          kind: "synthetic-audio",
          sourceUri: J.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: fe
        }), P.push(
          `[${re}:a]aresample=${p},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${te}]`
        ), V.push(`[${te}]`);
      }
      let ee = V[0];
      for (let Z = 0; Z < me.length; Z++) {
        const J = V[Z + 1], re = Z === me.length - 1 ? "[aout]" : `[axf${Z}]`, oe = me[Z];
        oe ? P.push(
          `${ee}${J}acrossfade=d=${_e(oe.durationSec, l)}:c1=tri:c2=tri${re}`
        ) : P.push(
          `${ee}${J}concat=n=2:v=0:a=1${re}`
        ), ee = re;
      }
      T = "[aout]";
    } else {
      E = !0;
      const V = R;
      R += 1;
      const ee = N.length > 0 ? `sine=frequency=440:sample_rate=${p}:duration=${Ae}` : `anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${Ae}`;
      y.push("-f", "lavfi", "-i", ee), v.push({
        kind: "synthetic-audio",
        sourceUri: N[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: ee
      }), T = `${V}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    E = !0;
    const U = `${g}=size=${i.width}x${i.height}:rate=${f}:duration=${h}`;
    if (y.push("-f", "lavfi", "-i", U), R += 1, v.push({
      kind: "synthetic-video",
      sourceUri: A[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: U
    }), F.length > 0)
      T = D(h);
    else {
      const j = R;
      R += 1;
      const K = N.length > 0 ? `sine=frequency=440:sample_rate=${p}:duration=${h}` : `anullsrc=channel_layout=stereo:sample_rate=${p}:duration=${h}`;
      y.push("-f", "lavfi", "-i", K), v.push({
        kind: "synthetic-audio",
        sourceUri: N[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: K
      }), T = `${j}:a:0`;
    }
    u === "straight" ? (P.push(`[0:v]format=${d}[vout]`), M = "[vout]") : M = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${g}" fallback.`
    );
  }
  const z = [];
  for (const U of a.tracks) {
    if (U.kind !== "video" || U.muted) continue;
    const j = U === x;
    for (const K of U.clips) {
      if (!K.enabled) continue;
      if (K.mathExplainer) {
        z.push({
          clip: K,
          isPrimaryTrack: j,
          templateId: `math:${K.mathExplainer.templateId}`,
          accentColorHex: K.mathExplainer.accentColor
        });
        continue;
      }
      if (K.motion3D) {
        z.push({
          clip: K,
          isPrimaryTrack: j,
          templateId: `3d:${K.motion3D.presetId}`,
          accentColorHex: K.motion3D.accentColor
        });
        continue;
      }
      const Q = K.metadata?.programmaticMotion;
      if (Q && typeof Q == "object" && !Array.isArray(Q)) {
        const Y = Q, ie = typeof Y.templateId == "string" && Y.templateId.trim().length > 0 ? Y.templateId.trim() : null;
        if (ie) {
          const me = Y.params && typeof Y.params == "object" && !Array.isArray(Y.params) ? Y.params : null, ge = typeof me?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(me.accentColor) ? me.accentColor : "#38BDF8";
          z.push({
            clip: K,
            isPrimaryTrack: j,
            templateId: `mc:${ie}`,
            accentColorHex: ge
          });
          continue;
        }
      }
      const le = K.metadata?.commercialMotion;
      if (le && typeof le == "object" && !Array.isArray(le)) {
        const Y = le, ie = typeof Y.templateId == "string" && Y.templateId.trim().length > 0 ? Y.templateId.trim() : null;
        if (!ie) continue;
        const me = Y.params && typeof Y.params == "object" && !Array.isArray(Y.params) ? Y.params : null, ge = typeof me?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(me.accentColor) ? me.accentColor : "#38BDF8";
        z.push({
          clip: K,
          isPrimaryTrack: j,
          templateId: ie,
          accentColorHex: ge
        });
      }
    }
  }
  if (z.length > 0) {
    let U = M;
    U.startsWith("[") || (P.push(`[${U}]format=${d}[vbase0]`), U = "[vbase0]");
    for (let j = 0; j < z.length; j++) {
      const { clip: K, isPrimaryTrack: Q, templateId: le, accentColorHex: Y } = z[j], ie = Math.max(
        0,
        Math.min(
          k,
          Re(K.timelineStart)
        )
      ), me = Math.max(
        l,
        Re(K.sourceRange.duration)
      ), ge = Math.min(k, ie + me);
      if (ge <= ie + 1e-9)
        continue;
      const be = Math.max(l, ge - ie), Ae = _e(be, l), Fe = Ct(ie), V = Ct(ge), ee = ie > 1e-9 ? `,setpts=PTS-STARTPTS+${Fe}/TB` : ",setpts=PTS-STARTPTS", Z = I[K.id] ?? S[`ovs://motion/${K.id}`] ?? (Q ? null : _(K)), J = Z && Z.trim().length > 0 ? Mn(Z.trim()) : null, te = `movl${j}`, re = `[vmo${j}]`;
      if (J) {
        const oe = R;
        R += 1;
        const fe = J.toLowerCase(), De = /%0?\d*d\.(?:png|webp|jpg|jpeg)$/i.test(fe), ot = !De && (fe.endsWith(".png") || fe.endsWith(".webp") || fe.endsWith(".jpg") || fe.endsWith(".jpeg"));
        let Ue;
        if (De) {
          const We = n.commercialMotionOverlayFpsMap?.[K.id], dt = Nc(J);
          Ue = typeof We == "number" && Number.isFinite(We) && We >= 1 && We <= 120 ? We : dt ?? i.fps, y.push(
            "-framerate",
            ti(Ue),
            "-i",
            J
          );
        } else ot ? y.push("-loop", "1", "-t", Ae, "-i", J) : y.push("-t", Ae, "-i", J);
        v.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${K.id}`,
          resolvedInput: J,
          clipId: K.id
        }), P.push(
          `[${oe}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${ee}[${te}]`
        ), P.push(
          `${U}[${te}]overlay=0:0:eof_action=pass:enable='between(t,${Fe},${V})',format=${d}${re}`
        ), $.push({
          clipId: K.id,
          templateId: le,
          startSec: Number(ie.toFixed(6)),
          endSec: Number(ge.toFixed(6)),
          mode: "local-asset",
          overlayPath: J,
          ...Ue !== void 0 ? { overlayFps: Ue } : {}
        });
      } else {
        const oe = Math.max(64, Math.round(i.width * 0.42)), fe = Math.max(24, Math.round(i.height * 0.14)), De = Math.max(0, Math.round(i.width * 0.06)), ot = Math.max(0, Math.round(i.height * 0.78)), Ue = `0x${Y.slice(1)}`;
        P.push(
          `color=c=${Ue}@0.88:s=${oe}x${fe}:r=${f}:d=${Ae},format=rgba${ee}[${te}]`
        ), P.push(
          `${U}[${te}]overlay=x=${De}:y=${ot}:eof_action=pass:enable='between(t,${Fe},${V})',format=${d}${re}`
        ), $.push({
          clipId: K.id,
          templateId: le,
          startSec: Number(ie.toFixed(6)),
          endSec: Number(ge.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      U = re;
    }
    M = U;
  }
  if (P.length > 0 && y.push("-filter_complex", P.join(";")), y.push("-map", M, "-map", T), y.push("-t", _e(k, l)), y.push("-r", f), i.videoCodec === "h264_videotoolbox")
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
    const U = n.proresProfile ?? (u === "straight" ? 4 : 3);
    y.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(U),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && y.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  Vc(y, a.settings.colorSpace), i.audioCodec === "aac" ? y.push("-c:a", "aac", "-b:a", "192k", "-ar", String(p), "-ac", "2") : y.push("-c:a", "pcm_s16le", "-ar", String(p), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && y.push("-movflags", "+faststart"), y.push(s);
  const X = [
    "ffmpeg",
    ...y.map(Uc)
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
    durationSeconds: k,
    usesSyntheticFallback: E,
    inputs: v,
    plannedTransitions: L,
    plannedCommercialMotionOverlays: $,
    warnings: c,
    displayCommand: X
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
const Ji = 4;
function jc(t, e) {
  const n = Ye(t), a = Ye(e);
  return n.num === a.num && n.den === a.den;
}
function aa(t, e) {
  return jc(t.rate, e) ? { value: t.value, rate: e } : Oe(t, e, "nearest");
}
function Qi(t, e = {}) {
  const n = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const r = aa(o.time, n);
          r.value >= 0 && a.push({
            marker: se(o.beat),
            timelineTime: r,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled || o.id === e.excludeClipId) continue;
        const r = aa(o.sourceRange.duration, n);
        for (const s of o.beatMarkers) {
          if (s.time.value < 0 || ae(s.time, r) > 0) continue;
          const c = Ke(o.timelineStart, s.time, n);
          c.value >= 0 && a.push({
            marker: se(s),
            timelineTime: c,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function Hc(t, e, n = Ji, a = {}) {
  const i = In.safeParse(e);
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
  const o = t.settings.fps, r = aa(i.data, o), s = Qi(t, a);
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
const Gc = 1024, Wc = 512, Xc = 250, qc = 1.5, Kc = 4, ia = 32768, ni = ia * ia, qt = 1e-4;
function jt() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Yc(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? qt * ia : qt, s = o > r ? o : r;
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
  const e = jt();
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
  const n = t.frameSize ?? Gc, a = t.hopSize ?? Wc, i = t.minBeatIntervalMs ?? Xc, o = t.thresholdMultiplier ?? qc, r = t.beatsPerBar ?? Kc, s = t.idPrefix?.trim() || "beat";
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
      elapsedMs: Math.max(0, jt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / a) + 1, h = new Float64Array(l);
  let f = 0;
  if (n % a === 0) {
    const k = n / a, E = l + k - 1, M = new Float64Array(E);
    for (let P = 0; P < E; P += 1) {
      const D = P * a, z = D + a;
      let X = 0;
      for (let U = D; U < z; U += 1) {
        const j = c[U];
        X += j * j;
      }
      M[P] = m ? X / ni : X;
    }
    let T = 0;
    for (let P = 0; P < k; P += 1)
      T += M[P];
    const R = 1 / n;
    for (let P = 0; P < l; P += 1) {
      P > 0 && (T += M[P + k - 1] - M[P - 1]);
      const D = Math.sqrt(T > 0 ? T * R : 0);
      h[P] = D, D > f && (f = D);
    }
  } else {
    const k = m ? 1 / (n * ni) : 1 / n;
    for (let E = 0; E < l; E += 1) {
      const M = E * a, T = M + n;
      let R = 0;
      for (let D = M; D < T; D += 1) {
        const z = c[D];
        R += z * z;
      }
      const P = Math.sqrt(R * k);
      h[E] = P, P > f && (f = P);
    }
  }
  if (f < qt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, jt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = new Float64Array(l), p = new Float64Array(l + 1), S = new Float64Array(l + 1);
  let I = 0;
  for (let k = 0; k < l; k += 1) {
    const E = k === 0 ? h[0] : h[k] - h[k - 1], M = E > 0 ? E : 0;
    b[k] = M, M > I && (I = M), p[k + 1] = p[k] + M, S[k + 1] = S[k] + M * M;
  }
  if (I < qt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, jt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const g = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), x = Math.max(qt, I * 0.12), A = [];
  for (let k = 0; k < l; k += 1) {
    const E = b[k];
    if (E <= x || k > 0 && E < b[k - 1] || k + 1 < l && E < b[k + 1])
      continue;
    const M = k > g ? k - g : 0, T = k + g < l ? k + g : l - 1, R = T - M + 1, P = p[T + 1] - p[M], D = S[T + 1] - S[M], z = P / R, X = Math.max(0, D / R - z * z), U = Math.sqrt(X), j = Math.max(
      x,
      z * o + U * 0.35
    );
    if (E > j) {
      const K = k * a, Q = Math.min(d, K + n), le = Yc(
        c,
        K,
        Q,
        m
      );
      A.push({
        frameIndex: k,
        sampleIndex: le,
        flux: E
      });
    }
  }
  const N = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), _ = [];
  for (let k = 0; k < A.length; k += 1) {
    const E = A[k], M = _[_.length - 1];
    if (!M) {
      _.push(E);
      continue;
    }
    E.sampleIndex - M.sampleIndex < N ? E.flux > M.flux && (_[_.length - 1] = E) : _.push(E);
  }
  const C = [];
  for (const k of _) {
    const E = k.sampleIndex / t.sampleRateHz, M = Ht(E, t.fps), T = C[C.length - 1];
    T && T.frameValue === M.value ? k.flux > T.peak.flux && (C[C.length - 1] = {
      peak: k,
      frameValue: M.value
    }) : C.push({ peak: k, frameValue: M.value });
  }
  const w = C.map((k) => k.peak), O = Zc(w, t.sampleRateHz), F = Jc(w, r);
  let y = 0;
  for (const k of w)
    k.flux > y && (y = k.flux);
  const v = y > 0 ? y : 1, L = C.map((k, E) => {
    const M = F === 0 ? E : E + (r - F), T = Math.floor(M / r), R = M % r, P = R === 0, D = Math.min(
      1,
      Math.max(0.05, Math.round(k.peak.flux / v * 1e4) / 1e4)
    );
    return So.parse({
      id: `${s}_${String(E).padStart(4, "0")}`,
      time: { value: k.frameValue, rate: t.fps },
      strength: D,
      barIndex: T,
      beatIndex: R,
      isDownbeat: P,
      ...O > 0 ? { bpmEstimate: O } : {}
    });
  }), $ = Math.max(0, jt() - e);
  return Object.freeze({
    markers: Object.freeze(L),
    estimatedBpm: O,
    elapsedMs: $,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const wa = "ovs.builtin.av-sync", eo = 6;
function Kt(t, e) {
  const n = Ye(t), a = Ye(e);
  return n.num === a.num && n.den === a.den;
}
function oa(t, e) {
  return Kt(t.rate, e) ? { value: t.value, rate: e } : Oe(t, e, "nearest");
}
function to(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ra(t) {
  const e = ma(t);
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
function Ta(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function no(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function sa(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = ae(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function ao(t, e) {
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
      marker: se(r),
      timelineTime: oa(r.time, n),
      trackId: i,
      clipId: o
    })).filter((r) => r.timelineTime.value >= 0);
  } else
    a = Qi(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function ai(t, e, n, a, i) {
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
function zn(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = Ee(t.mediaRef.availableRange), o = Ee(
    he(e, n)
  );
  return ae(e, a) >= 0 && ae(o, i) <= 0;
}
function Vn(t, e) {
  const n = t.timelineStart, a = oa(t.sourceRange.duration, e), i = Ke(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = Ee(r.range), d = ae(s, n) < 0 ? n : s, u = ae(c, i) > 0 ? i : c, m = we(u, d, e);
      m.value > 0 && o.push({
        ...r,
        range: he(oa(d, e), m)
      });
    }
    t.subtitleCues = o;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (o) => o.time.value >= 0 && ae(o.time, a) <= 0
  ));
}
function Yt(t, e) {
  return Kt(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, Oe(t.sourceRange.duration, e, "floor").value);
}
function ca(t, e, n, a, i) {
  const o = e.timelineStart.value, r = Yt(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = ne(c, a);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const h = ne(n, a);
  if (t !== null) {
    const b = t.timelineStart.value, p = Yt(t, a), S = b + p;
    if (S === o) {
      const g = n - b, x = s - n;
      if (g < i || x < i)
        return !1;
      const A = t.sourceRange.startTime.rate, N = Kt(A, a) ? ne(g, A) : Oe(
        ne(g, a),
        A,
        "floor"
      );
      if (!zn(
        t,
        t.sourceRange.startTime,
        N
      ))
        return !1;
      const _ = Kt(d, a) ? ne(c, d) : Oe(u, d, "nearest");
      if (c > 0)
        m = Ke(
          e.sourceRange.startTime,
          _,
          d
        ), l = we(
          e.sourceRange.duration,
          _,
          d
        );
      else {
        const C = -_.value;
        e.sourceRange.startTime.value >= C ? m = ne(
          e.sourceRange.startTime.value - C,
          d
        ) : m = ne(0, d), l = ne(
          e.sourceRange.duration.value + C,
          d
        );
      }
      return zn(
        e,
        m,
        l
      ) ? (t.sourceRange = he(
        t.sourceRange.startTime,
        N
      ), e.timelineStart = h, e.sourceRange = he(
        m,
        l
      ), Vn(t, a), Vn(e, a), !0) : !1;
    }
    if (n < S || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const f = Kt(d, a) ? ne(c, d) : Oe(u, d, "nearest");
  if (c > 0)
    m = Ke(
      e.sourceRange.startTime,
      f,
      d
    ), l = we(
      e.sourceRange.duration,
      f,
      d
    );
  else {
    const b = -f.value;
    e.sourceRange.startTime.value >= b ? m = ne(
      e.sourceRange.startTime.value - b,
      d
    ) : m = ne(0, d), l = ne(
      e.sourceRange.duration.value + b,
      d
    );
  }
  return zn(
    e,
    m,
    l
  ) ? (e.timelineStart = h, e.sourceRange = he(
    m,
    l
  ), Vn(e, a), !0) : !1;
}
function tl(t, e) {
  const n = t.settings.fps, { track: a } = Ta(t, e.trackId), i = e.minClipDurationFrames ?? eo, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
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
  const r = el(t, e), s = sa(se(a.clips)), c = [];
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
    const m = u.timelineStart.value + Yt(u, n), l = ai(
      r,
      u.timelineStart.value,
      0,
      m - i,
      o
    );
    if (l) {
      const h = u.timelineStart.value, f = l.timelineTime.value;
      ca(null, u, f, n, i) ? c.push({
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
    const l = s[m - 1], h = s[m], f = l.timelineStart.value, b = Yt(l, n), p = f + b, S = h.timelineStart.value, I = Yt(h, n), g = S + I, A = p === S ? f + i : p, N = g - i, _ = ai(
      r,
      S,
      A,
      N,
      o
    );
    if (!_) {
      d += 1;
      continue;
    }
    const C = _.timelineTime.value;
    if (!ca(
      l,
      h,
      C,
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
      snappedCutFrame: C,
      deltaFrames: C - S,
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
function hd(t, e) {
  const n = se(t), a = n.settings.fps, { track: i } = Ta(n, e.trackId);
  no(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? eo, r = tl(n, e);
  if (r.cuts.length === 0)
    return ra(n);
  i.clips = sa(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of i.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? wa, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === i.id)
  ), l = new Set(m.map((f) => f.id)), h = [];
  for (const f of r.cuts) {
    const b = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, p = s.get(f.rightClipId);
    if (!p || !ca(
      b,
      p,
      f.snappedCutFrame,
      a,
      o
    ))
      continue;
    const I = ao(
      `anchor_beat_cut_${i.id}_${p.id}_${f.snappedCutFrame}`,
      l
    ), g = ne(f.snappedCutFrame, a);
    h.push(
      hn.parse({
        id: I,
        kind: "beat_cut",
        videoTrackId: i.id,
        videoClipId: p.id,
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
  return i.clips = sa(i.clips), n.avSyncAnchors = [...m, ...h], n.revision = to(n.revision), ra(n);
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
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : wa), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((_) => _.trim()).filter((_) => _.length > 0), h = [], f = [], b = [], p = [], S = [], I = Ht(e, n).value;
  let g = 0;
  if (i) {
    const _ = [];
    for (const w of t.wordTimings) {
      let O, F, y, v;
      if (nl(w)) {
        const M = wn.parse(w);
        O = M.word.trim(), F = Re(M.startTime), y = Re(M.endTime), v = M.confidence;
      } else
        O = w.word.trim(), F = w.startSec, y = w.endSec, v = w.confidence ?? 0.96;
      if (O.length === 0)
        throw new G(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(F) || !Number.isFinite(y) || F < 0 || y < F)
        throw new G(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${O}": [${String(F)}, ${String(y)}]`
        );
      y > g && (g = y);
      const L = Ht(e + F, n), $ = Ht(e + y, n), k = $.value < L.value ? ne(L.value, n) : $, E = wn.parse({
        word: O,
        startTime: L,
        endTime: k,
        confidence: Math.min(1, Math.max(0, v))
      });
      _.push({
        timing: E,
        rawStartRelSec: F,
        rawEndRelSec: y
      }), f.push(E);
    }
    const C = [];
    if (l.length > 0) {
      let w = 0;
      for (let O = 0; O < l.length; O += 1) {
        const F = l[O];
        if (w >= _.length) break;
        const y = O === l.length - 1, v = Math.max(
          1,
          F.split(/\s+/).filter(Boolean).length
        ), L = y ? _.length : Math.min(_.length, w + v), $ = _.slice(w, L);
        $.length > 0 && C.push({ text: F, entries: $ }), w = L;
      }
    } else {
      let O = [];
      for (const F of _) {
        O.push(F);
        const y = /[.!?。！？]$/.test(F.timing.word);
        (O.length >= 8 || y) && (C.push({
          text: O.map((v) => v.timing.word).join(" "),
          entries: O
        }), O = []);
      }
      O.length > 0 && C.push({
        text: O.map((F) => F.timing.word).join(" "),
        entries: O
      });
    }
    C.forEach((w, O) => {
      const F = w.entries[0], y = w.entries[w.entries.length - 1], v = F.timing.startTime.value, $ = Math.max(v + 1, y.timing.endTime.value) - v, k = Xn.parse({
        id: `${m}_${String(O + 1).padStart(3, "0")}`,
        range: he(
          ne(v, n),
          ne($, n)
        ),
        text: w.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push(k);
      const E = (v - I) / n, M = Math.round(Math.abs(E - F.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      b.push(
        hn.parse({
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
            measuredDriftMs: M
          }
        })
      );
    });
  } else if (l.length > 0) {
    const _ = Math.max(1, Math.round(t.audioDurationSec * n)), C = l.map(
      (F) => Math.max(1, F.replace(/\s+/g, "").length)
    ), w = al(C, _, 1);
    let O = I;
    for (let F = 0; F < l.length; F += 1) {
      const y = l[F], v = w[F], L = ne(O, n), $ = Xn.parse({
        id: `${m}_${String(F + 1).padStart(3, "0")}`,
        range: he(L, ne(v, n)),
        text: y,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push($);
      const k = y.split(/\s+/).filter(Boolean), E = k.map((P) => Math.max(1, P.length)), M = E.reduce((P, D) => P + D, 0);
      let T = 0, R = O;
      for (let P = 0; P < k.length; P += 1) {
        const D = k[P], z = E[P], X = R;
        T += z;
        const U = P === k.length - 1 ? O + v : Math.min(
          O + v,
          Math.max(
            X,
            O + Math.round(T / M * v)
          )
        );
        f.push(
          wn.parse({
            word: D,
            startTime: ne(X, n),
            endTime: ne(U, n),
            confidence: 0.75
          })
        ), R = U;
      }
      b.push(
        hn.parse({
          id: `anchor_sub_${$.id}`,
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
  const x = h.length > 0 ? Math.max(
    ...h.map(
      (_) => (_.range.startTime.value + _.range.duration.value - I) / n
    )
  ) : 0, A = Math.max(
    t.audioDurationSec,
    g,
    x
  );
  if (t.targetSlotDurationSec !== void 0) {
    const _ = (A - t.targetSlotDurationSec) * 1e3;
    _ > a && p.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(A * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${_.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(A * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(_ * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  } else if (i) {
    const _ = (g - t.audioDurationSec) * 1e3;
    _ > a && p.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(g * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${_.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(g * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(_ * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  }
  const N = p.length === 0;
  return Object.freeze({
    ok: N,
    ...N ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: o,
    connectorId: r,
    cues: Object.freeze(h),
    wordTimings: Object.freeze(f),
    anchors: Object.freeze(b),
    totalAlignedDurationSec: A,
    warnings: Object.freeze(S),
    errors: Object.freeze(p)
  });
}
function pd(t, e) {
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
  const n = se(t), { track: a } = Ta(n, e.trackId);
  no(a, "apply aligned subtitles");
  const i = a.clips.find((u) => u.id === e.clipId);
  if (!i)
    throw new G(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const o = e.replaceExistingCues ?? !0, r = e.alignment.cues.map((u) => se(u));
  i.subtitleCues = o ? r : [...i.subtitleCues, ...r], i.subtitleCues.sort((u, m) => {
    const l = ae(u.range.startTime, m.range.startTime);
    return l !== 0 ? l : u.id.localeCompare(m.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((u) => u.id)), d = e.alignment.anchors.map(
    (u) => hn.parse({
      ...se(u),
      id: ao(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = to(n.revision), ra(n);
}
const ol = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), rl = Object.freeze({
  id: wa,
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
      return wo.parse({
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
function gd() {
  return new sl();
}
const Ve = 6;
function Be(t, e) {
  const n = Ye(t), a = Ye(e);
  return n.num === a.num && n.den === a.den;
}
function Qe(t, e) {
  return Be(t.rate, e) ? { value: t.value, rate: e } : Oe(t, e, "nearest");
}
function cl(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function it(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function $e(t) {
  const e = ma(t);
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
function Dt(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function tn(t, e) {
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
function at(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function yt(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = ae(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Ea(t, e, n, a) {
  if (cl(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = he(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (Eo(o, e))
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
function io(t) {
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
function jn(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function Aa(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = Qe(a.time, n);
    return {
      ...a,
      time: ne(Math.max(0, i.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((a) => ({
    ...a,
    range: he(
      ne(Math.max(0, a.range.startTime.value + e), n),
      a.range.duration
    )
  })));
}
function bd(t, e, n) {
  const a = To.safeParse(n);
  if (!a.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = se(t), o = i.settings.fps, { track: r } = Dt(i, e);
  at(r, "add clip");
  const s = se(a.data);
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
  if (io(i).clipIds.has(s.id))
    throw new G(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${i.id}"`,
      { details: { clipId: s.id } }
    );
  const d = he(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = Ee(s.mediaRef.availableRange), l = Ee(s.sourceRange);
    if (ae(s.sourceRange.startTime, u) < 0 || ae(l, m) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return Ea(r, d, s.id), r.clips = yt([...r.clips, s]), i.revision = it(i.revision), $e(i);
}
function vd(t, e, n, a, i = {}) {
  const o = In.safeParse(a);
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
  const r = se(t), s = r.settings.fps, { track: c, clip: d, clipIndex: u } = tn(r, e), { track: m } = Dt(r, n);
  if (at(c, "move clip from source track"), m.id !== c.id && (at(m, "move clip to target track"), c.kind !== m.kind))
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
  let l = Qe(o.data, s);
  if (i.snapToBeats) {
    const p = i.snapThresholdFrames ?? Ji;
    l = Hc(r, l, p, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const h = he(l, d.sourceRange.duration);
  Ea(
    m,
    h,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, Aa(d, f, s), c.id === m.id ? c.clips = yt(c.clips) : (c.clips.splice(u, 1), m.clips = yt([...m.clips, d])), r.revision = it(r.revision)), $e(r);
}
function yd(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = In.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = se(t), r = o.settings.fps, { track: s, clip: c } = tn(o, e);
  if (at(s, "trim clip"), i.data.value === 0)
    return $e(o);
  const d = c.sourceRange.startTime.rate, u = Qe(i.data, r);
  let m = c.timelineStart, l = c.sourceRange.startTime, h = c.sourceRange.duration;
  if (n === "in") {
    if (m = Ke(c.timelineStart, u, r), m.value < 0)
      throw new G(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const g = Be(u.rate, d) ? ne(u.value, d) : Oe(u, d, "ceil");
    if (l = Ke(
      c.sourceRange.startTime,
      g,
      d
    ), l.value < 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    h = we(
      c.sourceRange.duration,
      g,
      d
    );
  } else {
    const g = Be(i.data.rate, d) ? ne(i.data.value, d) : Oe(i.data, d, "floor");
    h = Ke(
      c.sourceRange.duration,
      g,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && h.value === c.sourceRange.duration.value)
    return $e(o);
  if (h.value <= 0)
    throw new G(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${h.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: h } }
    );
  const f = Be(h.rate, r) ? h : Oe(h, r, "floor");
  if (f.value < Ve)
    throw new G(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${Ve} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: Ve,
          resultingFrames: f.value
        }
      }
    );
  const b = he(l, h);
  if (c.mediaRef.availableRange) {
    const g = c.mediaRef.availableRange.startTime, x = Ee(c.mediaRef.availableRange), A = Ee(b);
    if (ae(l, g) < 0 || ae(A, x) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: b, availableRange: c.mediaRef.availableRange } }
      );
  }
  const p = he(m, h);
  Ea(s, p, c.id, c.id);
  const S = Qe(h, r), I = Ke(
    m,
    S,
    r
  );
  if (c.beatMarkers.length > 0) {
    const g = [];
    for (const x of c.beatMarkers) {
      const A = n === "in" ? we(x.time, u, r) : Qe(x.time, r);
      A.value >= 0 && ae(A, S) <= 0 && g.push({
        ...x,
        time: A
      });
    }
    c.beatMarkers = g;
  }
  if (c.subtitleCues.length > 0) {
    const g = [];
    for (const x of c.subtitleCues) {
      const A = x.range.startTime, N = Ee(x.range), _ = ae(A, m) < 0 ? m : A, C = ae(N, I) > 0 ? I : N, w = we(C, _, r);
      w.value > 0 && g.push({
        ...x,
        range: he(Qe(_, r), w)
      });
    }
    c.subtitleCues = g;
  }
  return c.timelineStart = m, c.sourceRange = b, s.clips = yt(s.clips), o.revision = it(o.revision), $e(o);
}
function Md(t, e, n, a = {}) {
  const i = In.safeParse(n);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = se(t), r = o.settings.fps, { track: s, clip: c, clipIndex: d } = tn(o, e);
  at(s, "split clip");
  const u = c.timelineStart, m = Ee(
    he(u, c.sourceRange.duration)
  );
  if (ae(i.data, u) <= 0 || ae(i.data, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const l = Qe(i.data, r);
  if (ae(l, u) <= 0 || ae(l, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const h = we(l, u, r), f = Qe(m, r), b = we(f, l, r);
  if (h.value < Ve || b.value < Ve)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${Ve} 帧，切分后左右片段均需至少保留 ${Ve} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: Ve,
          leftFrames: h.value,
          rightFrames: b.value
        }
      }
    );
  const p = c.sourceRange.startTime.rate, S = Be(h.rate, p) ? ne(h.value, p) : Oe(h, p, "floor"), I = Be(h.rate, p) ? ne(h.value, p) : Oe(h, p, "ceil"), g = we(
    c.sourceRange.duration,
    I,
    p
  );
  if (S.value <= 0 || g.value <= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${r} would produce a zero-duration segment at source rate ${p}`,
      { details: { clipId: e, leftSourceDuration: S, rightSourceDuration: g } }
    );
  const x = Be(S.rate, r) ? S.value : Oe(S, r, "floor").value, A = Be(g.rate, r) ? g.value : Oe(g, r, "floor").value;
  if (x < Ve || A < Ve)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${Ve} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: Ve,
          leftResultTimelineFrames: x,
          rightResultTimelineFrames: A
        }
      }
    );
  const N = Ke(
    c.sourceRange.startTime,
    I,
    p
  ), _ = io(o);
  let C;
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
    C = a.rightClipId, _.clipIds.add(C);
  } else
    C = jn(`${c.id}_part2`, _.clipIds, 3);
  let w = null;
  const O = c.takes.map((T) => {
    const R = jn(`${T.id}_${C}`, _.takeIds);
    return c.activeTakeId === T.id && (w = R), {
      ...se(T),
      id: R,
      clipId: C
    };
  }), F = [], y = [];
  for (const T of c.markers)
    ae(T.time, l) < 0 ? F.push(se(T)) : y.push(se(T));
  const v = [], L = [];
  for (const T of c.beatMarkers)
    ae(T.time, h) < 0 ? v.push(se(T)) : L.push({
      ...se(T),
      time: we(T.time, h, r)
    });
  const $ = [], k = [];
  for (const T of c.subtitleCues) {
    const R = T.range.startTime, P = Ee(T.range);
    if (ae(P, l) <= 0)
      $.push(se(T));
    else if (ae(R, l) >= 0)
      k.push(se(T));
    else {
      const D = we(l, R, r), z = we(P, l, r);
      if (D.value > 0 && $.push({
        ...se(T),
        range: he(Qe(R, r), D)
      }), z.value > 0) {
        const X = jn(`${T.id}_split`, _.cueIds);
        k.push({
          ...se(T),
          id: X,
          range: he(l, z)
        });
      }
    }
  }
  const E = {
    ...se(c),
    sourceRange: he(c.sourceRange.startTime, S),
    timelineStart: u,
    markers: F,
    beatMarkers: v,
    subtitleCues: $
  }, M = {
    ...se(c),
    id: C,
    name: `${c.name} (Part 2)`,
    sourceRange: he(N, g),
    timelineStart: l,
    activeTakeId: w,
    takes: O,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: y,
    beatMarkers: L,
    subtitleCues: k
  };
  return s.clips.splice(d, 1, E, M), s.clips = yt(s.clips), o.revision = it(o.revision), $e(o);
}
function xd(t, e) {
  const n = se(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = tn(n, e);
  at(i, "ripple-delete clip");
  const s = Qe(o.sourceRange.duration, a), c = Ke(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const d of i.clips)
    if (ae(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = ne(u, a), Aa(d, m, a);
    }
  return i.clips = yt(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = it(n.revision), $e(n);
}
function kd(t, e) {
  const n = se(t), a = n.settings.fps, { track: i } = Dt(n, e);
  if (at(i, "close track gaps"), i.clips.length === 0)
    return $e(n);
  const o = yt(i.clips);
  let r = 0, s = 0, c = 0, d = !1;
  for (const u of o) {
    const m = u.timelineStart.value, l = Be(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, Oe(u.sourceRange.duration, a, "ceil").value), h = m + l;
    let f;
    m >= r ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const b = f - m;
    b !== 0 && (u.timelineStart = ne(f, a), Aa(u, b, a), d = !0), r = Math.max(r, h), s = Math.max(s, f + l);
  }
  return i.clips = yt(o), d && (n.revision = it(n.revision)), $e(n);
}
function Id(t, e, n) {
  const a = se(t), { track: i, clip: o } = tn(a, e);
  at(i, "promote take candidate");
  const r = o.takes.find((c) => c.id === n);
  if (!r)
    throw new G(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return o.activeTakeId === n && r.status === "active" && o.takes.filter((c) => c.status === "active").length === 1 && o.mediaRef.uri === r.mediaRef.uri || (o.activeTakeId = n, o.mediaRef = se(r.mediaRef), o.takes = o.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), a.revision = it(a.revision)), $e(a);
}
function _d(t, e, n, a) {
  const i = Xn.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = se(t), r = o.settings.fps, { track: s } = Dt(o, e);
  at(s, "upsert subtitle cue");
  const c = s.clips.find((m) => m.id === n);
  if (!c)
    throw new G(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const d = se(i.data);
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
    const h = ae(m.range.startTime, l.range.startTime);
    return h !== 0 ? h : m.id.localeCompare(l.id);
  }), o.revision = it(o.revision), $e(o);
}
function Sd(t, e, n, a) {
  const i = se(t), { track: o } = Dt(i, e);
  at(o, "delete subtitle cue");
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
  return r.subtitleCues.splice(s, 1), i.revision = it(i.revision), $e(i);
}
function wd(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = se(t), { track: i } = Dt(a, e);
  return i[n] = !i[n], a.revision = it(a.revision), $e(a);
}
const Rt = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, ii = {
  COPY_DST: 8,
  UNIFORM: 64
};
function tt(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function mt(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function Hn(t, e, n) {
  return t + (e - t) * n;
}
function It(t, e, n) {
  return [Hn(t[0], e[0], n), Hn(t[1], e[1], n), Hn(t[2], e[2], n)];
}
function ll(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = tt(i > 0 ? (e - t.domainMin[0]) / i : 0), c = tt(o > 0 ? (n - t.domainMin[1]) / o : 0), d = tt(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, l = c * u, h = d * u, f = Math.floor(m), b = Math.floor(l), p = Math.floor(h), S = Math.min(u, f + 1), I = Math.min(u, b + 1), g = Math.min(u, p + 1), x = m - f, A = l - b, N = h - p, _ = mt(t, f, b, p), C = mt(t, S, b, p), w = mt(t, f, I, p), O = mt(t, S, I, p), F = mt(t, f, b, g), y = mt(t, S, b, g), v = mt(t, f, I, g), L = mt(t, S, I, g), $ = It(_, C, x), k = It(w, O, x), E = It(F, y, x), M = It(v, L, x), T = It($, k, A), R = It(E, M, A);
  return It(T, R, N);
}
function dl(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(tt(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(tt(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(tt(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function Gn(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = a(c / o, s / o, r / o);
        i.push(tt(d), tt(u), tt(m));
      }
  return Ao.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
function Td() {
  const t = Gn(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = Math.pow(1 - r, 1.5), c = Math.pow(r, 1.25), d = a - 0.1 * s + 0.14 * c, u = i + 0.03 * s + 0.03 * c, m = o + 0.14 * s - 0.12 * c;
      return [d, u, m];
    }
  ), e = Gn(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (a, i, o) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(a) * 1.04, s(i) * 1.01, s(o) * 0.93];
    }
  ), n = Gn(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = tt((r - 0.5) * 1.35 + 0.5);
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
), oo = (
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
    hi.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${oo}`
    ])
  )
);
function Zt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ft(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function ht(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = Zt((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function ro(t, e = "easeInOut") {
  const n = Zt(t);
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
function Ze(t, e, n) {
  const a = t.width, i = t.height, o = Zt(e) * (a - 1), r = Zt(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), d = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, l = r - c, h = (c * a + s) * 4, f = (c * a + d) * 4, b = (u * a + s) * 4, p = (u * a + d) * 4, S = t.data, I = (g) => {
    const x = (S[h + g] ?? 0) * (1 - m) + (S[f + g] ?? 0) * m, A = (S[b + g] ?? 0) * (1 - m) + (S[p + g] ?? 0) * m;
    return x * (1 - l) + A * l;
  };
  return [I(0), I(1), I(2), I(3)];
}
function ml(t, e, n) {
  const a = t.width, i = t.height, o = Zt(n.progress), r = ro(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const b = new Uint8ClampedArray(a * i * 4);
    for (let p = 0; p < i; p++) {
      const S = i > 1 ? p / (i - 1) : 0;
      for (let I = 0; I < a; I++) {
        const g = a > 1 ? I / (a - 1) : 0, x = (p * a + I) * 4, [A, N, _, C] = Ze(e, g, S);
        b[x] = ft(A), b[x + 1] = ft(N), b[x + 2] = ft(_), b[x + 3] = ft(C);
      }
    }
    return { width: a, height: i, data: b };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = a / Math.max(1, i), h = Math.hypot(0.5 * l, 0.5), f = e.width === a && e.height === i;
  for (let b = 0; b < i; b++) {
    const p = i > 1 ? b / (i - 1) : 0;
    for (let S = 0; S < a; S++) {
      const I = a > 1 ? S / (a - 1) : 0, g = (b * a + S) * 4, x = t.data[g] ?? 0, A = t.data[g + 1] ?? 0, N = t.data[g + 2] ?? 0, _ = t.data[g + 3] ?? 255;
      let C, w, O, F;
      f ? (C = e.data[g] ?? 0, w = e.data[g + 1] ?? 0, O = e.data[g + 2] ?? 0, F = e.data[g + 3] ?? 255) : [C, w, O, F] = Ze(e, I, p);
      let y = x, v = A, L = N, $ = _;
      switch (n.presetId) {
        case "fade": {
          y = x + (C - x) * r, v = A + (w - A) * r, L = N + (O - N) * r, $ = _ + (F - _) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const k = r * 2;
            y = x * (1 - k), v = A * (1 - k), L = N * (1 - k), $ = _ + (255 - _) * k;
          } else {
            const k = (r - 0.5) * 2;
            y = C * k, v = w * k, L = O * k, $ = 255 + (F - 255) * k;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const k = r * 2;
            y = x + (255 - x) * k, v = A + (255 - A) * k, L = N + (255 - N) * k, $ = _ + (255 - _) * k;
          } else {
            const k = (r - 0.5) * 2;
            y = 255 + (C - 255) * k, v = 255 + (w - 255) * k, L = 255 + (O - 255) * k, $ = 255 + (F - 255) * k;
          }
          break;
        }
        case "wipeleft": {
          const k = 1 - r, E = ht(k - c * 0.15, k + c * 0.15, I);
          y = x + (C - x) * E, v = A + (w - A) * E, L = N + (O - N) * E, $ = _ + (F - _) * E;
          break;
        }
        case "wiperight": {
          const k = 1 - ht(r - c * 0.15, r + c * 0.15, I);
          y = x + (C - x) * k, v = A + (w - A) * k, L = N + (O - N) * k, $ = _ + (F - _) * k;
          break;
        }
        case "wipeup": {
          const k = 1 - r, E = ht(k - c * 0.15, k + c * 0.15, p);
          y = x + (C - x) * E, v = A + (w - A) * E, L = N + (O - N) * E, $ = _ + (F - _) * E;
          break;
        }
        case "wipedown": {
          const k = 1 - ht(r - c * 0.15, r + c * 0.15, p);
          y = x + (C - x) * k, v = A + (w - A) * k, L = N + (O - N) * k, $ = _ + (F - _) * k;
          break;
        }
        case "slideleft": {
          const k = I + r;
          [y, v, L, $] = k <= 1 ? Ze(t, k, p) : Ze(e, k - 1, p);
          break;
        }
        case "slideright": {
          const k = I - r;
          [y, v, L, $] = k >= 0 ? Ze(t, k, p) : Ze(e, k + 1, p);
          break;
        }
        case "circleopen": {
          const k = Math.hypot((I - 0.5) * l, p - 0.5), E = r * (h + c), M = 1 - ht(E - c, E, k);
          y = x + (C - x) * M, v = A + (w - A) * M, L = N + (O - N) * M, $ = _ + (F - _) * M;
          break;
        }
        case "circleclose": {
          const k = Math.hypot((I - 0.5) * l, p - 0.5), E = (1 - r) * (h + c), M = ht(E - c, E, k);
          y = x + (C - x) * M, v = A + (w - A) * M, L = N + (O - N) * M, $ = _ + (F - _) * M;
          break;
        }
        case "pixelize": {
          const k = Math.min(r, 1 - r), E = Math.ceil(k * 20) / 20, M = Math.max(1, Math.floor(u * (1 - E * 0.85))), T = Math.max(1, Math.floor(m * (1 - E * 0.85))), R = (Math.floor(I * M) + 0.5) / M, P = (Math.floor(p * T) + 0.5) / T, D = Ze(t, R, P), z = Ze(e, R, P);
          y = D[0] + (z[0] - D[0]) * r, v = D[1] + (z[1] - D[1]) * r, L = D[2] + (z[2] - D[2]) * r, $ = D[3] + (z[3] - D[3]) * r;
          break;
        }
        case "radial": {
          const E = (Math.atan2(p - 0.5, I - 0.5) + Math.PI) / (2 * Math.PI), M = 1 - ht(r - c * 0.2, r + c * 0.2, E);
          y = x + (C - x) * M, v = A + (w - A) * M, L = N + (O - N) * M, $ = _ + (F - _) * M;
          break;
        }
        case "crosszoom": {
          const k = ht(0.15, 0.85, r), E = Math.sin(r * Math.PI) * d, M = 0.5 + (I - 0.5) / (1 + E * 1.4), T = 0.5 + (p - 0.5) / (1 + E * 1.4), R = 0.5 + (I - 0.5) * (1 + (1 - r) * d * 0.6), P = 0.5 + (p - 0.5) * (1 + (1 - r) * d * 0.6), D = Ze(t, M, T), z = Ze(e, R, P);
          y = D[0] + (z[0] - D[0]) * k, v = D[1] + (z[1] - D[1]) * k, L = D[2] + (z[2] - D[2]) * k, $ = D[3] + (z[3] - D[3]) * k;
          break;
        }
      }
      s[g] = ft(y), s[g + 1] = ft(v), s[g + 2] = ft(L), s[g + 3] = ft($);
    }
  }
  return { width: a, height: i, data: s };
}
class qe extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function oi(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function fl(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !oi(i))
        throw new qe(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!oi(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new qe(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new qe(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!Ro.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new qe(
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
function so(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new qe(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && fl(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new qe(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    i.set(f.id, []);
  for (const f of t.edges) {
    if (a.has(f.id))
      throw new qe(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (a.add(f.id), !e.has(f.fromNodeId))
      throw new qe(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new qe(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new qe(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const b = i.get(f.toNodeId);
    b && b.push(f);
  }
  const o = Co(hl(t));
  if (o.hasCycle)
    throw new qe(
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
    for (const p of b)
      d.has(p.fromNodeId) || (d.add(p.fromNodeId), u.push(p.fromNodeId));
  }
  const m = {}, l = [], h = [];
  return o.topologicalOrder.forEach((f, b) => {
    m[f] = b;
    const p = e.get(f);
    if (!p) return;
    const S = i.get(f) ?? [];
    let I = null, g = null;
    const x = [];
    for (const N of S)
      x.push(N.fromNodeId), pl(N.toPort) ? g === null && (g = N.fromNodeId) : I === null ? I = N.fromNodeId : g === null && (g = N.fromNodeId);
    const A = d.has(f);
    A ? h.push(f) : r.push(
      `Node "${p.id}" (${p.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: b,
      node: p,
      shaderKey: p.kind,
      primaryInputNodeId: I,
      secondaryInputNodeId: g,
      inputNodeIds: x,
      reachable: A,
      willExecute: A && p.enabled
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
const Ca = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function et(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function xe(t) {
  const e = Math.round(et(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function gl(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function ri(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function bt(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function Ed(t, e, n = {}) {
  const a = n.frameIndex ?? 0, o = gl(n.clipSeed ?? "default_clip") % 60 / 360, r = n.includeChromaPatch ?? !1, s = new Uint8ClampedArray(t * e * 4), c = [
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
    for (let h = 0; h < t; h++) {
      const f = t > 1 ? h / (t - 1) : 0;
      let b = 0, p = 0, S = 0;
      if (l < 0.26) {
        const g = Math.min(d - 1, Math.floor(f * d)), x = c[g] ?? [0.5, 0.5, 0.5];
        b = x[0], p = x[1], S = x[2];
      } else if (l < 0.78) {
        const g = 0.5 + Math.sin(a * 0.08 + o * Math.PI * 2) * 0.08, x = 0.52, A = (f - g) * (t / Math.max(1, e)), N = l - x, _ = Math.sqrt(A * A + N * N), C = et(1 - _ * 0.95);
        if (b = 0.09 + 0.16 * C + 0.05 * f, p = 0.12 + 0.18 * C + 0.04 * (1 - l), S = 0.2 + 0.25 * C + 0.08 * (1 - f), _ < 0.2) {
          const w = A / 0.2, O = N / 0.2, F = Math.sqrt(Math.max(0, 1 - w * w - O * O)), y = Math.max(0, w * -0.5 + O * -0.55 + F * 0.67), v = Math.pow(1 - F, 2.2), L = Math.pow(Math.max(0, w * -0.35 + O * -0.45 + F * 0.82), 18);
          b = 0.14 + 0.55 * y + 0.22 * v + 0.7 * L, p = 0.16 + 0.46 * y + 0.36 * v + 0.72 * L, S = 0.22 + 0.42 * y + 0.52 * v + 0.78 * L;
        }
        if (f > 0.05 && f < 0.18 && l > 0.36 && l < 0.68) {
          const w = (l - 0.36) / 0.32;
          b = 0.76 - w * 0.24, p = 0.56 - w * 0.21, S = 0.44 - w * 0.18;
        }
        if (f > 0.82 && f < 0.95 && l > 0.36 && l < 0.68)
          if (r)
            b = 0.05, p = 0.78, S = 0.15;
          else {
            const w = (l - 0.36) / 0.32;
            b = 0.12 + w * 0.12, p = 0.62 - w * 0.18, S = 0.78 - w * 0.12;
          }
      } else
        b = f, p = f, S = f, Math.abs(f - u) < 0.015 && (b = 0.22, p = 0.74, S = 0.97);
      const I = (m * t + h) * 4;
      s[I] = xe(b), s[I + 1] = xe(p), s[I + 2] = xe(S), s[I + 3] = 255;
    }
  }
  return { width: t, height: e, data: s };
}
function bl(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, d = a.tint / 100;
  o *= 1 + c * 0.25 + d * 0.08, r *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), l = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, l), a.shadows !== 0 || a.highlights !== 0) {
    const f = et(0.2126 * o + 0.7152 * r + 0.0722 * s), b = (1 - f) * (1 - f), p = f * f, S = a.shadows * 0.35 * b + a.highlights * 0.35 * p;
    o += S, r += S, s += S;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const h = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = h + (o - h) * a.saturation, r = h + (r - h) * a.saturation, s = h + (s - h) * a.saturation, [et(o), et(r), et(s)];
}
function vl(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, d] = bl(i, o, r, e);
    n[a] = xe(s), n[a + 1] = xe(c), n[a + 2] = xe(d), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function yl(t, e, n) {
  const a = et(n);
  if (a <= 0)
    return bt(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [d, u, m] = ll(e, r, s, c);
    i[o] = xe(r + (d - r) * a), i[o + 1] = xe(s + (u - s) * a), i[o + 2] = xe(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function Ml(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = et(e.opacity);
  for (let h = 0; h < a; h++)
    for (let f = 0; f < n; f++) {
      const b = f - o - e.translateX, p = h - r - e.translateY, S = b * c - p * d, I = b * d + p * c, g = S * u + o, x = I * m + r, A = (h * n + f) * 4;
      if (g < 0 || x < 0 || g >= n || x >= a || u === 0 || m === 0) {
        i[A] = 0, i[A + 1] = 0, i[A + 2] = 0, i[A + 3] = 0;
        continue;
      }
      const N = Math.floor(g), _ = Math.floor(x), C = Math.min(n - 1, N + 1), w = Math.min(a - 1, _ + 1), O = g - N, F = x - _, y = (_ * n + N) * 4, v = (_ * n + C) * 4, L = (w * n + N) * 4, $ = (w * n + C) * 4;
      for (let k = 0; k < 4; k++) {
        const E = t.data[y + k] ?? 0, M = t.data[v + k] ?? 0, T = t.data[L + k] ?? 0, R = t.data[$ + k] ?? 0, P = E + (M - E) * O, D = T + (R - T) * O, z = P + (D - P) * F;
        i[A + k] = Math.round(k === 3 ? z * l : z);
      }
    }
  return { width: n, height: a, data: i };
}
function Wn(t, e, n) {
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
function xl(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = et(a);
  for (let c = 0; c < o; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), l = (c * i + u) * 4, h = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, b = (t.data[l + 1] ?? 0) / 255, p = (t.data[l + 2] ?? 0) / 255, S = (t.data[l + 3] ?? 255) / 255, I = (e.data[h] ?? 0) / 255, g = (e.data[h + 1] ?? 0) / 255, x = (e.data[h + 2] ?? 0) / 255, A = (e.data[h + 3] ?? 255) / 255 * s, N = Wn(f, I, n), _ = Wn(b, g, n), C = Wn(p, x, n);
      r[l] = xe(f + (N - f) * A), r[l + 1] = xe(b + (_ - b) * A), r[l + 2] = xe(p + (C - p) * A), r[l + 3] = xe(Math.min(1, S + A * (1 - S)));
    }
  }
  return { width: i, height: o, data: r };
}
function kl(t, e) {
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
function un(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -r; f <= r; f++) {
        const b = e[f + r] ?? 0, p = n ? Math.min(a - 1, Math.max(0, c + f)) : c, I = ((n ? s : Math.min(i - 1, Math.max(0, s + f))) * a + p) * 4;
        d += (t.data[I] ?? 0) * b, u += (t.data[I + 1] ?? 0) * b, m += (t.data[I + 2] ?? 0) * b, l += (t.data[I + 3] ?? 0) * b;
      }
      const h = (s * a + c) * 4;
      o[h] = Math.round(d), o[h + 1] = Math.round(u), o[h + 2] = Math.round(m), o[h + 3] = Math.round(l);
    }
  return { width: a, height: i, data: o };
}
function la(t, e) {
  if (e.radius <= 0)
    return bt(t);
  const n = kl(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return un(t, n, !0);
  if (e.direction === "vertical")
    return un(t, n, !1);
  const a = un(t, n, !0);
  return un(a, n, !1);
}
function Il(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return bt(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, d = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = xe(r * u * e.tint[0]), n[o + 1] = xe(s * u * e.tint[1]), n[o + 2] = xe(c * u * e.tint[2]), n[o + 3] = 255;
    } else
      n[o] = 0, n[o + 1] = 0, n[o + 2] = 0, n[o + 3] = 255;
  }
  const a = la(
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
function si(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function _l(t, e, n) {
  const a = Math.max(1e-5, e - t), i = et((n - t) / a);
  return i * i * (3 - 2 * i);
}
function Sl(t, e) {
  const [n, a] = si(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const d = (t.data[o + 3] ?? 255) / 255, [u, m] = si(r, s, c), l = Math.hypot(u - n, m - a), h = _l(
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
    i[o] = xe(r), i[o + 1] = xe(s), i[o + 2] = xe(c), i[o + 3] = xe(d * h);
  }
  return { width: t.width, height: t.height, data: i };
}
function da(t, e = Ca) {
  const n = Date.now(), a = so(t.graph), i = /* @__PURE__ */ new Map();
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
      o.set(d.node.id, bt(u)), s.push(d.node.id);
      continue;
    }
    r.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(d.node.id, bt(l));
        break;
      }
      case "color_grade": {
        o.set(d.node.id, vl(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        l ? o.set(
          d.node.id,
          yl(u, l, m.params.intensity)
        ) : o.set(d.node.id, bt(u));
        break;
      }
      case "transform": {
        o.set(d.node.id, Ml(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? u : u;
        o.set(
          d.node.id,
          xl(u, l, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        o.set(
          d.node.id,
          la(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        o.set(d.node.id, la(u, m.params));
        break;
      }
      case "vfx_glow": {
        o.set(d.node.id, Il(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(d.node.id, Sl(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? ri(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? ri(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          d.node.id,
          ml(u, l, m.params)
        );
        break;
      }
      case "output": {
        o.set(d.node.id, bt(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? bt(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class wl {
  canvas = null;
  capability;
  constructor(e = Ca) {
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
    const n = da(e, this.capability);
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
const Ut = (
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
), Tl = (
  /* wgsl */
  `
${Ut}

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
), El = (
  /* wgsl */
  `
${Ut}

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
), Al = (
  /* wgsl */
  `
${Ut}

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
), Cl = (
  /* wgsl */
  `
${Ut}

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
), Rl = (
  /* wgsl */
  `
${Ut}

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
), Ol = (
  /* wgsl */
  `
${Ut}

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
function Nl(t) {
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
function $l(t, e) {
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
function co() {
  return globalThis.navigator ?? null;
}
function Pl(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function Ll(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : co();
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
    const i = Pl(a, n.isFallbackAdapter);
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
function _t(t, e, n, a) {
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
class Ad {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new wl(Ca);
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
    }, r = await Ll(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : co();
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
      const h = _t(
        u,
        "ovs-color-grade",
        Tl,
        l
      ), f = _t(u, "ovs-lut-3d", El, l), b = _t(
        u,
        "ovs-transform-blend",
        Al,
        l
      ), p = _t(u, "ovs-blur", Cl, l), S = _t(u, "ovs-vfx-glow", Rl, l), I = _t(
        u,
        "ovs-vfx-chroma-key",
        Ol,
        l
      ), g = _t(
        u,
        "ovs-vfx-transition",
        oo,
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
        blurPipeline: p,
        vfxGlowPipeline: S,
        vfxChromaKeyPipeline: I,
        vfxTransitionPipeline: g,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = r, this.initializing = !1;
      const A = this.pendingFrame;
      return this.pendingFrame = null, A && this.renderFrame(A), this.capability;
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
      usage: Rt.TEXTURE_BINDING | Rt.COPY_DST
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
      usage: ii.UNIFORM | ii.COPY_DST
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
      return this.pendingFrame = e, da(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), a = this.gpuResources, i = so(e.graph), o = da(e, this.capability), r = [], s = [], c = (d, u) => {
      const m = a.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: Rt.TEXTURE_BINDING | Rt.COPY_DST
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
        for (const [w, O] of Object.entries(e.secondarySources))
          l.set(w, c(`ovs-source-${w}`, O));
      let h = null;
      const f = () => (h || (h = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), h), b = /* @__PURE__ */ new Map();
      for (const w of e.luts ?? [])
        b.set(w.id, w);
      const p = (w) => {
        const O = a.device.createTexture({
          label: w,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: Rt.RENDER_ATTACHMENT | Rt.TEXTURE_BINDING
        });
        return r.push(O), O;
      }, S = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), I = a.context.getCurrentTexture().createView(), g = /* @__PURE__ */ new Map(), x = i.steps.filter(
        (w) => w.willExecute && w.node.kind !== "input" && w.node.kind !== "output"
      ), A = x.length > 0 ? x[x.length - 1].node.id : null, N = (w, O) => {
        for (let F = O + 1; F < i.steps.length; F++) {
          const y = i.steps[F];
          if (!(!y || !y.reachable || y.node.kind === "output") && (y.primaryInputNodeId === w || y.secondaryInputNodeId === w))
            return !0;
        }
        return !1;
      }, _ = (w, O, F) => {
        const y = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${w}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(y);
        const v = a.device.createBindGroup({
          label: `ovs-bg-identity-${w}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: O.createView() },
            { binding: 2, resource: { buffer: y } }
          ]
        }), L = S.beginRenderPass({
          label: `ovs-pass-identity-${w}`,
          colorAttachments: [
            {
              view: F,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        L.setPipeline(a.colorGradePipeline), L.setBindGroup(0, v), L.draw(3, 1, 0, 0), L.end();
      };
      let C = !1;
      for (let w = 0; w < i.steps.length; w++) {
        const O = i.steps[w];
        if (!O.reachable) continue;
        const F = O.primaryInputNodeId !== null ? g.get(O.primaryInputNodeId) ?? m : m, y = O.secondaryInputNodeId !== null ? g.get(O.secondaryInputNodeId) ?? F : F;
        if (!O.willExecute) {
          g.set(O.node.id, F);
          continue;
        }
        const { node: v } = O;
        if (v.kind === "input") {
          const M = l.get(v.params.sourceSlot) ?? m;
          g.set(v.id, M);
          continue;
        }
        if (v.kind === "output") {
          g.set(v.id, F);
          continue;
        }
        const L = v.id === A && !N(v.id, w), $ = L ? null : p(`ovs-node-${v.id}`), k = $ ? $.createView() : I;
        if (L && (C = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const M = v.params.radius, T = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), R = (P, D, z, X, U) => {
            const j = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${P}`,
              new Float32Array([X, U, M, T])
            );
            s.push(j);
            const K = a.device.createBindGroup({
              label: `ovs-bg-blur-${P}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: D.createView() },
                { binding: 2, resource: { buffer: j } }
              ]
            }), Q = S.beginRenderPass({
              label: `ovs-pass-blur-${P}`,
              colorAttachments: [
                {
                  view: z,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            Q.setPipeline(a.blurPipeline), Q.setBindGroup(0, K), Q.draw(3, 1, 0, 0), Q.end();
          };
          if (v.params.direction === "both" && M > 0) {
            const P = p(`ovs-blur-h-${v.id}`);
            R(`${v.id}-h`, F, P.createView(), 1 / Math.max(1, d), 0), R(`${v.id}-v`, P, k, 0, 1 / Math.max(1, u));
          } else {
            const P = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), D = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            R(v.id, F, k, P, D);
          }
          $ && g.set(v.id, $);
          continue;
        }
        const E = S.beginRenderPass({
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
          const M = this.createUniformBuffer(
            a.device,
            `ovs-u-grade-${v.id}`,
            Nl(v.params)
          );
          s.push(M);
          const T = a.device.createBindGroup({
            label: `ovs-bg-grade-${v.id}`,
            layout: a.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: F.createView() },
              { binding: 2, resource: { buffer: M } }
            ]
          });
          E.setPipeline(a.colorGradePipeline), E.setBindGroup(0, T), E.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const M = v.params.lutId ? b.get(v.params.lutId) : void 0;
          if (M) {
            const T = this.getOrUploadLutTexture(a, M), R = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${v.id}`,
              $l(M, v.params.intensity)
            );
            s.push(R);
            const P = a.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: F.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: T.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: R } }
              ]
            });
            E.setPipeline(a.lut3dPipeline), E.setBindGroup(0, P), E.draw(3, 1, 0, 0);
          } else {
            const T = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(T);
            const R = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: F.createView() },
                { binding: 2, resource: { buffer: T } }
              ]
            });
            E.setPipeline(a.colorGradePipeline), E.setBindGroup(0, R), E.draw(3, 1, 0, 0);
          }
        } else if (v.kind === "transform") {
          const M = new Float32Array([
            v.params.translateX / Math.max(1, d),
            v.params.translateY / Math.max(1, u),
            v.params.scaleX,
            v.params.scaleY,
            v.params.rotationDeg * Math.PI / 180,
            v.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            d / Math.max(1, u)
          ]), T = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${v.id}`,
            M
          );
          s.push(T);
          const R = a.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: F.createView() },
              { binding: 3, resource: { buffer: T } }
            ]
          });
          E.setPipeline(a.transformBlendPipeline), E.setBindGroup(0, R), E.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const M = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            Fl(v.params.mode),
            d / Math.max(1, u)
          ]), T = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${v.id}`,
            M
          );
          s.push(T);
          const R = a.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: F.createView() },
              { binding: 2, resource: y.createView() },
              { binding: 3, resource: { buffer: T } }
            ]
          });
          E.setPipeline(a.transformBlendPipeline), E.setBindGroup(0, R), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_glow") {
          const M = this.createUniformBuffer(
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
          s.push(M);
          const T = a.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: F.createView() },
              { binding: 2, resource: { buffer: M } }
            ]
          });
          E.setPipeline(a.vfxGlowPipeline), E.setBindGroup(0, T), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_chroma_key") {
          const M = this.createUniformBuffer(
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
          s.push(M);
          const T = a.device.createBindGroup({
            label: `ovs-bg-chroma-${v.id}`,
            layout: a.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: F.createView() },
              { binding: 2, resource: { buffer: M } }
            ]
          });
          E.setPipeline(a.vfxChromaKeyPipeline), E.setBindGroup(0, T), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const M = gi(v.params.presetId), T = ro(
            v.params.progress,
            v.params.easing ?? "linear"
          ), R = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${v.id}`,
            new Float32Array([
              T,
              M.wgslIndex,
              v.params.smoothness ?? 0.25,
              v.params.strength ?? 0.4,
              v.params.squaresX ?? 16,
              v.params.squaresY ?? 10,
              d / Math.max(1, u),
              0
            ])
          );
          s.push(R);
          const P = a.device.createBindGroup({
            label: `ovs-bg-transition-${v.id}`,
            layout: a.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: F.createView() },
              { binding: 2, resource: y.createView() },
              { binding: 3, resource: { buffer: R } }
            ]
          });
          E.setPipeline(a.vfxTransitionPipeline), E.setBindGroup(0, P), E.draw(3, 1, 0, 0);
        }
        E.end(), $ && g.set(v.id, $);
      }
      if (!C) {
        const w = g.get(i.outputNodeId) ?? m;
        _(i.outputNodeId, w, I);
      }
      a.device.queue.submit([S.finish()]);
      for (const w of r)
        w.destroy();
      for (const w of s)
        w.destroy();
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
  td as $,
  Jl as A,
  cc as B,
  Wr as C,
  Ha as D,
  rd as E,
  gd as F,
  Wt as G,
  W as H,
  bd as I,
  Id as J,
  sd as K,
  Sa as L,
  va as M,
  qe as N,
  qi as O,
  Ma as P,
  id as Q,
  od as R,
  ad as S,
  G as T,
  Qc as U,
  tl as V,
  Ad as W,
  hd as X,
  il as Y,
  pd as Z,
  ed as _,
  ri as a,
  nd as a0,
  Dr as a1,
  Zl as a2,
  wd as a3,
  Md as a4,
  vd as a5,
  yd as a6,
  xd as a7,
  kd as a8,
  _d as a9,
  Sd as aa,
  Gr as ab,
  Vl as ac,
  Hl as ad,
  Xl as ae,
  qr as b,
  Td as c,
  Di as d,
  so as e,
  Yl as f,
  Ed as g,
  zl as h,
  Wl as i,
  ql as j,
  jl as k,
  Gl as l,
  Kl as m,
  es as n,
  ba as o,
  Ll as p,
  is as q,
  da as r,
  fd as s,
  md as t,
  dd as u,
  ud as v,
  ld as w,
  cd as x,
  Mr as y,
  Ql as z
};
