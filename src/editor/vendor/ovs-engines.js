/* Bundled offline from IcestoneTech/video-studio-core@d7a44284bf36e998d3017fcd5c277ea30eea36ff (@ovs/workbench-ui) */
import { C as bi, P as ka, O as vi, a as yi, OVS_UNIVERSAL_PROVIDER_TOOL_NAMES as Mo, b as xo, M as Vt, c as fn, d as jt, e as ko, MathExplainerSceneSchema as Io, f as ce, v as Ia, G as Cn, g as _o, createTimeRange as be, s as Qt, createRationalTime as ne, T as So, H as wo, h as Eo, i as To, F as Ao, V as _a, A as Mi, j as xi, k as Co, AssetReferenceSchema as Ro, l as Oo, r as No, m as en, FramingAnchorSchema as ki, ProjectDocumentSchema as Rn, n as $o, o as oe, p as Ae, t as Pe, q as Po, u as je, w as Qe, x as Ii, L as _i, y as Do, z as na, B as Le, D as $e, E as Si, R as On, I as Lo, J as _n, W as Pn, S as aa, K as Fo, ClipSchema as Uo, N as Bo, Q as zo, U as Vo, X as jo } from "./core-schema.js";
import { e as Re, d as cn, s as F, n as q, b as xe, g as wi, r as Nn, o as de, a as le, l as qe, f as Ho, Z as Kt, u as Ei } from "./zod-vendor.js";
import { c as Go } from "./anime-vendor.js";
Re([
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
const Wo = cn([
  F(),
  q().finite(),
  xe(),
  wi()
]), Xo = Nn(F(), Wo), qo = /* @__PURE__ */ new Set([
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
]), Ko = [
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
], Yo = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, Zo = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], it = "[REDACTED]";
function Ti(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function Dn(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Jo(t) {
  return Ti(t).join("_");
}
function kn(t, e) {
  const n = Ti(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === Jo(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (qo.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of Ko)
      if (i === r && o === s)
        return !0;
  }
  return Yo.test(t);
}
function Ee(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const a = [...new Set(e.secretValues)].filter((i) => i.length > 0).sort((i, o) => o.length - i.length);
    for (const i of a) {
      if (n === i)
        return it;
      if (i.length >= 3)
        n.includes(i) && (n = n.split(i).join(it));
      else if (i.length === 2) {
        const o = new RegExp(
          `(?<![A-Za-z0-9])${Dn(i)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(o, it);
      } else {
        const o = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${Dn(i)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(o, it);
      }
    }
  }
  for (const a of Zo)
    n = n.replace(a, it);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const a of e.secretEnvVars) {
      if (!a)
        continue;
      const i = new RegExp(
        `(["']?${Dn(a)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(i, it);
    }
  return n;
}
const Qo = 8;
function xt(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > Qo)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return Ee(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return Ee(String(t), e);
  if (a.has(t))
    return "[CIRCULAR]";
  if (a.add(t), t instanceof Error) {
    const o = {
      name: Ee(t.name || "Error", e),
      message: Ee(t.message || "", e)
    }, r = t.code;
    r !== void 0 && (o.code = xt(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = xt(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (kn(c, e) ? o[c] = it : o[c] = xt(d, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => xt(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      kn(c, e) ? o[c] = it : o[c] = xt(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => xt(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    kn(o, e) ? i[o] = it : i[o] = xt(r, e, n + 1, a);
  return Object.freeze(i);
}
function Sa(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    kn(a, e) ? n[a] = it : typeof i == "string" ? n[a] = Ee(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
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
    super(Ee(n, a.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = a.connectorId, this.retryable = a.retryable ?? er(e), this.details = Sa(
      a.details,
      a.redactionContext
    ), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map(
        (i) => Ee(i, a.redactionContext)
      )
    ), a.cause !== void 0 && (this.cause = xt(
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
function er(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function ze(t) {
  return t instanceof W;
}
function tr(t, e) {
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
const Ai = "1.0.0", Ci = Re([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), nr = Re([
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
]), ar = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, ir = F().regex(
  ar,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), Ri = cn([
  nr,
  ir
]), Oi = Re([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), Va = /^[a-z0-9][a-z0-9._-]{1,63}$/, or = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, rr = /^[A-Z][A-Z0-9_]{1,127}$/, sr = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function cr(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function wa(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), a = e.lastIndexOf(":");
  if (n !== a)
    return null;
  if (n !== -1) {
    const i = e.slice(0, n).toLowerCase(), o = e.slice(n + 1);
    return !i || !cr(o) ? null : { host: i, port: o };
  }
  return { host: e.toLowerCase() };
}
function Ea(t, e) {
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
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => sr.test(i));
}
function lr(t) {
  const e = wa(t);
  return e ? Ea(e.host, !0) : !1;
}
function Ni(t) {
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
  const i = wa(n);
  return !i || !Ea(i.host, !1) ? null : i;
}
function ia(t, e) {
  const n = Ni(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = wa(a);
    if (!(!i || !Ea(i.host, !0)) && (i.port ?? void 0) === (n.port ?? void 0)) {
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
function oa(t) {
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
function ja(t, e) {
  const n = oa(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = oa(a);
    if (i && (i === "/" || n === i || n.startsWith(`${i}/`)))
      return !0;
  }
  return !1;
}
const dr = F().min(1).refine(lr, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), ur = F().min(1).refine((t) => oa(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), mr = F().regex(
  rr,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), fr = de({
  networkHosts: le(dr).default([]),
  filesystemRoots: le(ur).default([]),
  requiresHostBinary: xe().default(!1),
  secretEnvVars: le(mr).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), $i = de({
  id: F().regex(
    Va,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: F().regex(or, "Connector version must be valid SemVer"),
  displayName: F().min(1).max(120),
  description: F().max(500).optional(),
  kind: Ci,
  capabilities: le(Ri).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: fr,
  fallbackStrategy: Oi,
  fallbackConnectorId: F().regex(
    Va,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: xe().default(!1),
  providerId: ka.optional(),
  tier: bi.optional(),
  headlessOnly: xe().optional()
});
function Pi(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: Kt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: Kt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: Kt.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: Kt.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: Kt.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const hr = $i.superRefine(Pi), pr = de({
  kind: qe("stdio"),
  command: F().min(1),
  args: le(F()),
  cwd: F().min(1).optional()
}), gr = de({
  kind: qe("streamable-http"),
  endpointUrl: F().url(),
  authHeaderName: F().min(1).optional(),
  authSecretEnvVar: F().min(1).optional()
}), br = Ho("kind", [
  pr,
  gr
]), vr = Re([
  "passthrough",
  "ovs_standard_adapter"
]), yr = de({
  capability: F().min(1),
  mcpToolName: F().min(1),
  inputMappingMode: vr,
  timeoutMs: q().int().positive().optional()
}), Mr = $i.extend({
  kind: qe("mcp-external"),
  headlessOnly: qe(!0),
  tier: qe("external_enhanced"),
  isMock: qe(!1).default(!1),
  transport: br,
  toolBindings: le(yr).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(Pi);
function Di(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function ht(t) {
  const e = hr.parse(t), n = Object.freeze({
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
const xr = "manim_python_renderer", Li = "ovs_builtin_math_explainer";
ht(
  {
    id: Li,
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
ht({
  id: xr,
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
  fallbackConnectorId: Li,
  isMock: !1,
  tier: "external_enhanced"
});
const Fi = Re([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), Sn = de({
  connectorId: F().min(1).optional(),
  status: Fi,
  latencyMs: q().finite().nonnegative(),
  checkedAt: F().min(1),
  diagnostics: Xo.default({}),
  remediationHints: le(F().min(1)).default([])
}), kr = de({
  total: q().int().nonnegative(),
  ready: q().int().nonnegative(),
  degraded: q().int().nonnegative(),
  unavailable: q().int().nonnegative(),
  misconfigured: q().int().nonnegative()
});
de({
  overallStatus: Fi,
  checkedAt: F().min(1),
  totalDurationMs: q().finite().nonnegative(),
  counts: kr,
  reports: Nn(F(), Sn),
  entries: le(Sn)
});
function Ir(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function Te(t, e, n) {
  const a = Sn.parse(e), i = Sa(
    a.diagnostics,
    n
  ), o = Object.freeze(
    a.remediationHints.map(
      (r) => Ee(r, n)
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
const _r = de({
  networkHosts: le(F()),
  filesystemRoots: le(F()),
  requiresHostBinary: xe(),
  requiredSecretEnvVars: le(F()),
  missingSecretEnvVars: le(F())
}), Sr = de({
  id: F().min(1),
  version: F().min(1),
  displayName: F().min(1),
  kind: Ci,
  tier: bi.optional(),
  headlessOnly: xe().optional(),
  capabilities: le(Ri),
  fallbackStrategy: Oi,
  fallbackConnectorId: F().nullable(),
  isMock: xe(),
  sandboxSummary: _r,
  health: Sn.nullable()
}), wr = de({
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
}), Er = de({
  schemaVersion: qe(yi),
  coreSchemaVersion: qe(vi),
  connectorSdkVersion: qe(Ai),
  generatedAt: F().min(1),
  generatedAtMs: q().int().nonnegative(),
  summary: wr,
  connectors: le(Sr)
});
function Ha() {
  return globalThis;
}
class Tr {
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
function Ga(t, e, n) {
  const a = new Tr();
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
    const h = Ha();
    typeof h.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = h.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (Ha().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (h) => a.signal.aborted ? (h.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, b) => {
    let g = !1;
    const _ = (w) => {
      g || (g = !0, s.delete(_), b(w));
    };
    s.add(_), h.then(
      (w) => {
        s.delete(_), !g && (g = !0, f(w));
      },
      (w) => {
        s.delete(_), !g && (g = !0, b(w));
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
const Ar = 5e3, Cr = 3e4;
function Rr(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Wa(t, e, n) {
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
class Or {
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
    return tr(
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
      n = ht(e.manifest);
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
    const i = Wa(
      n.timeoutMs,
      Ar,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = Ga(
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
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || ze(d) && d.code === "TIMEOUT", l = s.isParentAborted() || ze(d) && d.code === "ABORTED", h = ze(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? Ee(d.message, c) : Ee(String(d), c), b = Te(
        e,
        {
          connectorId: e,
          status: h,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: ze(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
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
    const s = Ir(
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
    const o = Wa(
      a.timeoutMs,
      Cr,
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
      ), C = Math.max(0, this.now() - r), $ = i.manifest.isMock, I = Object.freeze($ ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: k,
        durationMs: C,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: $,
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
    } catch (k) {
      const C = this.normalizeInvocationError(
        k,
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
    ), g = Math.max(0, this.now() - r), _ = l.manifest.isMock || c === "mock_sandbox", w = `${s.code}: ${s.message}`, p = [
      `Routed '${i.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return _ && p.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: i.manifest.id,
      output: b,
      durationMs: g,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: w,
      isMock: _,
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
          tier: Di(m.manifest),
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
    ), u = Er.parse({
      schemaVersion: yi,
      coreSchemaVersion: vi,
      connectorSdkVersion: Ai,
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
    return Rr(u);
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
        if (!ia(a, e.sandbox.networkHosts))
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
        if (this.env.allowedNetworkHosts && !ia(a, this.env.allowedNetworkHosts))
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
        if (!ja(a, e.sandbox.filesystemRoots))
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
        if (this.env.allowedFilesystemRoots && !ja(a, this.env.allowedFilesystemRoots))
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
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = Ga(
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
    if (ze(e))
      return new W(e.code, e.message, {
        connectorId: e.connectorId ?? a,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: i,
        cause: e.cause ?? e
      });
    const o = e instanceof Error ? Ee(e.message, i) : Ee(String(e), i);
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
const Nr = de({
  preferExternalEnhanced: xe().default(!0),
  silentBuiltinFallback: xe().default(!0),
  forbidMockForProductionOutput: xe().default(!0)
}), $r = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), tn = "Using built-in engine (optional external MCP upgrades available)", Xa = "Built-in offline motion engine active ($0.00); optional local Manim upgrade available for formula/architecture animations.";
function Pr(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function Ln(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = Pr(i);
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
async function Fn(t, e, n = {}) {
  const a = Nr.parse({
    ...$r,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (h) => h.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const h of i) {
    const f = Di(h);
    f === "external_enhanced" ? o.push(h) : f === "builtin_baseline" ? r.push(h) : s.push(h);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      o.map(
        (h) => Ln(t, h, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (h) => Ln(t, h, "builtin_baseline", n)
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
        const _ = m.map((w) => `${w.manifest.id} (${w.statusLabel})`).join(", ");
        throw new W(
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
      const b = m.length > 0 ? `External connector(s) unavailable [${m.map(
        (_) => _.failureDetail ? `${_.manifest.id}: ${_.statusLabel} (${_.failureDetail})` : `${_.manifest.id}: ${_.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0, g = e === "dcc:math-animation" ? Xa : tn;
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
      const b = e === "dcc:math-animation" ? Xa : tn;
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
        (b) => Ln(t, b, "dev_mock_only", n)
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
const Dr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), Lr = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), Fr = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model",
  ...Mo
});
Object.freeze({
  ...Dr,
  ...Lr,
  ...Fr,
  ...xo
});
const Ur = "1.0.0", Br = Re([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), Ui = Re([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), zr = Re([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
Re([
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
const Vr = Re([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), Bi = cn([
  F(),
  q().finite(),
  xe()
]), jr = de({
  id: F().min(1),
  name: F().min(1),
  kind: Vr,
  defaultValue: Bi,
  required: xe().default(!1),
  min: q().finite().optional(),
  max: q().finite().optional(),
  description: F().optional()
}), zi = de({
  id: F().min(1),
  name: F().min(1),
  format: Ui,
  requiredPlugins: le(F().min(1)).default([]),
  params: le(jr).default([]),
  sourcePath: F().min(1).optional(),
  compName: F().min(1).optional(),
  width: q().int().positive().default(1920),
  height: q().int().positive().default(1080),
  fps: q().finite().positive().default(24),
  durationSec: q().finite().positive().default(5)
}), Hr = de({
  status: zr,
  platform: F().min(1),
  aerenderPath: F().min(1).nullable(),
  version: F().min(1).nullable(),
  installedPlugins: le(F().min(1)).default([]),
  probeDurationMs: q().finite().nonnegative(),
  diagnostics: Nn(
    F(),
    cn([F(), q().finite(), xe(), wi()])
  ).default({})
}), Gr = /^[A-Z][A-Z0-9_]{1,127}$/;
function Wr(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const Xr = de({
  endpoint: F().min(1).refine(Wr, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: F().regex(
    Gr,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: le(F().min(1)).default([]),
  enabled: xe().default(!0),
  healthy: xe().optional(),
  timeoutMs: q().int().positive().max(6e5).default(3e4)
}), qr = Re([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), zt = de({
  compId: F().min(1),
  templateId: F().min(1),
  templateFormat: Ui,
  executionMode: Br,
  fidelity: qr,
  isMock: xe(),
  projectPath: F().min(1).optional(),
  compName: F().min(1).optional(),
  outputUri: F().min(1),
  paramValues: Nn(F(), Bi).default({}),
  renderedAt: F().min(1),
  warnings: le(F()).default([]),
  mappedParams: le(F()).optional(),
  unmappedParams: le(F()).optional()
});
class ut extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(Ee(n)), this.name = "AeBridgeError", this.code = e, this.retryable = a.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = Sa(a.details), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map((i) => Ee(i))
    ), a.cause !== void 0 && (this.cause = a.cause);
  }
}
function qa(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Un(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(qa)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = qa(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function Kr(t) {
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
function Ka() {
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
function Yr(t) {
  const e = zi.parse(t.template), n = Hr.parse(t.hostDiscovery), a = t.remoteNode ? Xr.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? Un(r, n.installedPlugins) : [...r], c = o ? Un(r, a?.availablePlugins ?? []) : [...r], d = i && s.length === 0, u = o && c.length === 0;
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
    const m = i ? s : o ? c : Un(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: Kr(m),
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
    remediationOptions: Ka(),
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
    remediationOptions: Ka(),
    warnings: Object.freeze([])
  });
}
const Zr = Object.freeze({
  cinematicExpoOut: Object.freeze([0.16, 1, 0.3, 1]),
  whipSnapInOut: Object.freeze([0.87, 0, 0.13, 1]),
  precisionQuartOut: Object.freeze([0.25, 1, 0.5, 1]),
  anamorphicDrift: Object.freeze([0.33, 0, 0.67, 1]),
  impactOvershoot: Object.freeze([0.34, 1.42, 0.64, 1])
});
function hn(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function Jr(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * e + 6 * a * t * (n - e) + 3 * t * t * (1 - n);
}
function Qr(t, e, n, a, i) {
  if (!Number.isFinite(i) || i <= 0) return 0;
  if (i >= 1) return 1;
  let o = 0, r = 1, s = i;
  for (let c = 0; c < 8; c++) {
    const d = hn(s, t, n) - i;
    if (Math.abs(d) < 1e-7)
      return hn(s, e, a);
    d < 0 ? o = s : r = s;
    const u = Jr(s, t, n);
    if (Math.abs(u) < 1e-6) break;
    const m = s - d / u;
    if (m <= o || m >= r) break;
    s = m;
  }
  for (let c = 0; c < 24; c++) {
    s = 0.5 * (o + r);
    const d = hn(s, t, n) - i;
    if (Math.abs(d) < 1e-7) break;
    d < 0 ? o = s : r = s;
  }
  return hn(s, e, a);
}
function ln(t, e) {
  const [n, a, i, o] = Zr[t];
  return Qr(n, a, i, o, e);
}
function ue(t) {
  return Object.freeze(t);
}
const es = Object.freeze([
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
        defaultValue: "#F4F2EE",
        required: !1
      }),
      ue({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#CBD5E1",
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
        defaultValue: "#D97706",
        required: !1
      }),
      ue({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#F4F2EE",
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
        defaultValue: "#CBD5E1",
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
        defaultValue: "#D97706",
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
        defaultValue: "#C81E1E",
        required: !0
      }),
      ue({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#141416",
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
        defaultValue: "#CBD5E1",
        required: !1
      }),
      ue({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#141416",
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
function Vi(t) {
  return es.find((e) => e.id === t);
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
function Ge(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function ts(t) {
  return ln("precisionQuartOut", Ge(t));
}
function ns(t) {
  return ln("whipSnapInOut", Ge(t));
}
function Bn(t, e, n, a) {
  const i = Ge(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function ji(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = Ge(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Bn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && Bn(a, (l * t + h) * 4, i.color, o);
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
          const h = Math.max(0, Math.floor(u + m * s)), f = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = g; w < _; w++)
            for (let p = h; p < f; p++)
              (p - h + (w - g) + l) % 5 !== 0 && Bn(a, (w * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function as(t, e) {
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
function is(t) {
  const e = Vi(t.templateId);
  if (!e)
    throw new ut(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, d = r > 1 ? s / (r - 1) : 1, u = ts(Math.min(1, d / 0.25)), m = as(e, t.params), l = n / 1920, h = a / 1080, f = [], b = { r: 244, g: 242, b: 238, a: 72 }, g = { r: 244, g: 242, b: 238, a: 255 }, _ = { r: 20, g: 20, b: 22, a: 255 }, w = { r: 20, g: 20, b: 22, a: 64 };
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const k = String(m.headline ?? ""), C = String(m.subheadline ?? ""), $ = _e(String(m.primaryColor ?? "#F4F2EE"), g), I = _e(String(m.accentColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), A = Number(m.fontSize ?? 92) * h;
      !!(m.transparentBg ?? !0) || f.push({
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
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.32),
        width: R,
        height: Math.max(1, Math.round(2 * h)),
        color: I,
        opacity: u * 0.85
      }), f.push({
        kind: "text",
        id: "headline",
        text: k,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.28 + (1 - u) * 28 * h),
        fontSize: A,
        color: $,
        opacity: u,
        align: "left"
      }), C.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: C,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.37),
        fontSize: Math.max(8, A * 0.34),
        color: I,
        opacity: ln("cinematicExpoOut", Math.max(0, (d - 0.1) / 0.25)),
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const k = String(m.speakerName ?? ""), C = String(m.speakerRole ?? ""), $ = _e(String(m.brandColor ?? "#D97706"), { r: 217, g: 119, b: 6, a: 255 }), I = _e(String(m.textColor ?? "#F4F2EE"), g), A = Number(m.offsetX ?? 96) * l, S = !!(m.showAccentRail ?? !0), R = Math.round(n * 0.36 * u), P = Math.max(12, Math.round(a * 0.12)), M = Math.round(a * 0.64);
      f.push({
        kind: "rect",
        id: "plate",
        x: A,
        y: M,
        width: R,
        height: P,
        color: w,
        opacity: u * 0.4
      }), S && f.push({
        kind: "rect",
        id: "rail",
        x: A,
        y: M,
        width: Math.max(1, Math.round(2 * l)),
        height: P,
        color: $,
        opacity: u
      }), f.push({
        kind: "rect",
        id: "hairline_divider",
        x: A,
        y: M,
        width: R,
        height: 1,
        color: b,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: k,
        x: A + Math.round(20 * l),
        y: M + Math.round(P * 0.46),
        fontSize: Math.max(8, 40 * h),
        color: I,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: C,
        x: A + Math.round(20 * l),
        y: M + Math.round(P * 0.82),
        fontSize: Math.max(6, 22 * h),
        color: $,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const k = String(m.featureTitle ?? ""), C = String(m.badgeLabel ?? ""), $ = _e(String(m.accentColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), I = Math.round(Number(m.anchorX ?? 0.62) * n), A = Math.round(Number(m.anchorY ?? 0.42) * a);
      !!(m.showPulse ?? !0) && f.push({
        kind: "circle",
        id: "pulse_ring",
        cx: I,
        cy: A,
        radius: Math.max(3, 14 * h * u),
        color: b,
        opacity: 0.4 * u
      }), f.push({
        kind: "circle",
        id: "target_dot",
        cx: I,
        cy: A,
        radius: Math.max(2, 6 * h),
        color: $,
        opacity: u
      });
      const R = Math.min(n - Math.round(n * 0.3), I + Math.round(28 * l)), P = Math.max(8, A - Math.round(40 * h)), M = Math.max(20, Math.round(n * 0.28 * u));
      f.push({
        kind: "rect",
        id: "callout_vignette",
        x: R,
        y: P,
        width: M,
        height: Math.max(12, Math.round(80 * h)),
        color: w,
        opacity: u * 0.38
      }), f.push({
        kind: "rect",
        id: "callout_hairline",
        x: R,
        y: P,
        width: M,
        height: 1,
        color: b,
        opacity: u
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: C,
        x: R + Math.round(12 * l),
        y: P + Math.round(28 * h),
        fontSize: Math.max(6, 18 * h),
        color: $,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: k,
        x: R + Math.round(12 * l),
        y: P + Math.round(62 * h),
        fontSize: Math.max(7, 25 * h),
        color: g,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const k = Number(m.metricTarget ?? 10), C = String(m.metricSuffix ?? ""), $ = String(m.metricLabel ?? ""), I = _e(String(m.accentColor ?? "#D97706"), { r: 217, g: 119, b: 6, a: 255 }), S = !!(m.animateCountUp ?? !0) ? Math.round(k * u) : k, R = Math.round(n * 0.3), P = Math.round(a * 0.2), M = Math.round(n * 0.56), y = Math.round(a * 0.14);
      f.push({
        kind: "rect",
        id: "kpi_vignette",
        x: M,
        y,
        width: R,
        height: P,
        color: w,
        opacity: u * 0.38
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: M,
        y,
        width: Math.round(R * u),
        height: 1,
        color: b,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${S}${C}`,
        x: M + Math.round(12 * l),
        y: y + Math.round(P * 0.54),
        fontSize: Math.max(10, 62 * h),
        color: I,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: $,
        x: M + Math.round(12 * l),
        y: y + Math.round(P * 0.84),
        fontSize: Math.max(6, 22 * h),
        color: g,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const k = _e(String(m.primaryColor ?? "#C81E1E"), { r: 200, g: 30, b: 30, a: 255 }), C = _e(String(m.secondaryColor ?? "#141416"), _), $ = String(m.brandMarkText ?? "ORCA"), I = Number(m.stripeWidthRatio ?? 0.18), A = !!(m.reverseDirection ?? !1), S = ns(d), R = n * (1 + I), P = A ? n - S * R : S * R - n * I, M = Math.max(4, Math.round(n * I));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(P - (A ? -M : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: a,
        color: C,
        opacity: 0.96
      }), f.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(P),
        y: 0,
        width: M,
        height: a,
        color: k,
        opacity: 1
      }), $.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: $,
        x: n / 2,
        y: a * 0.54,
        fontSize: Math.max(10, 72 * h),
        color: g,
        opacity: 1 - Math.abs(d - 0.5) * 4,
        align: "center"
      });
      break;
    }
    case "ovs_tpl_logo_endcard": {
      const k = String(m.brandName ?? ""), C = String(m.ctaText ?? ""), $ = _e(String(m.primaryColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), I = _e(String(m.backgroundColor ?? "#141416"), _);
      !!(m.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: I,
        opacity: 1
      }), f.push({
        kind: "rect",
        id: "endcard_hairline",
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.42),
        width: Math.round(n * 0.36 * u),
        height: 1,
        color: b,
        opacity: u
      }), f.push({
        kind: "text",
        id: "brand_wordmark",
        text: k,
        x: Math.round(n * 0.08),
        y: a * 0.54,
        fontSize: Math.max(10, 64 * h),
        color: g,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: C,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.65),
        fontSize: Math.max(6, 26 * h),
        color: $,
        opacity: u,
        align: "left"
      });
      break;
    }
  }
  const p = ji(n, a, f);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: r,
    timeSec: c,
    progress: d,
    width: n,
    height: a,
    alphaMode: "straight",
    rgba: p,
    drawOps: Object.freeze(f),
    resolvedParams: Object.freeze(m)
  });
}
function ad(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps) {
    if (t.save(), t.globalAlpha = Ge(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect")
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
function wn(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(Ge(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function En(t) {
  const e = Se(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: Ge(n), y: a };
}
function Ya(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function Hi(t, e, n) {
  const a = Ge(t);
  if (!e || !n) return a;
  const i = Ge(e.x), o = e.y, r = Ge(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    Ya(m, i, r) < a ? c = m : d = m;
  }
  return Ya((c + d) * 0.5, o, s);
}
function ra(t, e) {
  const n = Se(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => Se(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, d = En(r.o), u = En(r.i), m = r.h === 1 || r.h === !0;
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
function In(t, e) {
  const n = Se(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => Se(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), d = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const b = Number(s[0] ?? u[0]), g = Number(s[1] ?? u[1]);
        m = [Number.isFinite(b) ? b : u[0], Number.isFinite(g) ? g : u[1]];
      }
      const l = En(o.o), h = En(o.i), f = o.h === 1 || o.h === !0;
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
function Lt(t, e) {
  return In(t, e).staticValue;
}
function pn(t, e) {
  return ra(t, e).staticValue;
}
function Gi(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = Se(m);
    if (!l) continue;
    const h = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (h === "gr" && Array.isArray(l.it))
      n.push(...Gi(l.it, f));
    else if (h === "rc")
      a.push({
        kind: "rect",
        name: f,
        position: Lt(l.p, [0, 0]),
        size: Lt(l.s, [120, 80]),
        roundness: pn(l.r, 0)
      });
    else if (h === "el")
      a.push({
        kind: "ellipse",
        name: f,
        position: Lt(l.p, [0, 0]),
        size: Lt(l.s, [100, 100])
      });
    else if (h === "sh") {
      const b = Se(l.ks), g = Se(b?.k), _ = Array.isArray(g?.v) ? g.v : [], w = [];
      for (const p of _)
        if (Array.isArray(p) && p.length >= 2) {
          const k = Number(p[0]), C = Number(p[1]);
          Number.isFinite(k) && Number.isFinite(C) && w.push([k, C]);
        }
      w.length >= 2 && a.push({
        kind: "path",
        name: f,
        vertices: w,
        closed: !!(g?.c ?? !0)
      });
    } else if (h === "fl") {
      const b = Se(l.c);
      if (b && Array.isArray(b.k)) {
        const g = wn(b.k);
        g && (i = g);
      }
      o = Ge(pn(l.o, 100) / 100);
    } else if (h === "st") {
      const b = Se(l.c);
      if (b && Array.isArray(b.k)) {
        const g = wn(b.k);
        g && (r = g);
      }
      s = Math.max(1, pn(l.w, 2)), c = Ge(pn(l.o, 100) / 100);
    } else h === "tr" && (d = Lt(l.p, [0, 0]), u = Lt(l.s, [100, 100]));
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
function Wi(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = Se(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = Se(n.c);
          if (a && Array.isArray(a.k)) {
            const i = wn(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = Wi(n.it);
          if (a) return a;
        }
      }
    }
}
function os(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new ut(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = Se(e);
  if (!n)
    throw new ut(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new ut(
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
    throw new ut(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = Se(n.layers[m]);
    if (!l) continue;
    const h = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${h}`, b = l.ty, g = b === 1 ? "solid" : b === 3 ? "null" : b === 4 ? "shape" : b === 5 ? "text" : "other", _ = Se(l.ks) ?? {}, w = ra(_.o, 100), p = In(_.p, [a / 2, i / 2]), k = In(_.s, [100, 100]), C = ra(_.r, 0), $ = In(_.a, [0, 0]);
    let I, A, S, R, P, M;
    if (g === "solid")
      typeof l.sc == "string" && (S = l.sc, u.push(f)), R = typeof l.sw == "number" ? l.sw : a, P = typeof l.sh == "number" ? l.sh : i;
    else if (g === "shape")
      M = Gi(l.shapes, f), S = Wi(l.shapes), S && u.push(f);
    else if (g === "text") {
      const y = Se(l.t), D = Se(y?.d), N = Array.isArray(D?.k) ? D.k : [], x = Se(N[0]), T = Se(x?.s);
      T && (typeof T.t == "string" && (I = T.t, d.push(f)), typeof T.s == "number" && T.s > 0 && (A = T.s), S = wn(T.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: h,
        name: f,
        kind: g,
        inPoint: typeof l.ip == "number" ? l.ip : r,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: w,
        position: p,
        scale: k,
        rotation: C,
        anchor: $,
        ...M && M.length > 0 ? { shapeGroups: M } : {},
        ...I !== void 0 ? { text: I } : {},
        ...A !== void 0 ? { fontSize: A } : {},
        ...S !== void 0 ? { colorHex: S } : {},
        ...R !== void 0 ? { solidWidth: R } : {},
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
function Za(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Hi(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * d;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function zn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Hi(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * d,
        o.s[1] + (u[1] - o.s[1]) * d
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function Ft(t, e, n, a, i, o, r, s, c) {
  const d = (t - i) * r, u = (e - o) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, a + d * l + u * m];
}
function rs(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], h = s >= l.inPoint && s < l.outPoint, f = Ge(Za(l.opacity, s) / 100), b = zn(l.position, s), g = zn(l.scale, s), _ = Za(l.rotation, s), w = zn(l.anchor, s), p = n.textOverrides?.[l.name], k = n.colorOverrides?.[l.name], C = p ?? l.text, $ = _e(k ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: h,
        opacity: f,
        position: b,
        scale: g,
        rotationDeg: _,
        anchor: w,
        ...C !== void 0 ? { text: C } : {},
        color: $
      })
    ), !h || f <= 0) continue;
    const I = b[0] * o, A = b[1] * r, S = w[0] * o, R = w[1] * r, P = Math.max(0.05, g[0] / 100), M = Math.max(0.05, g[1] / 100), y = _ * Math.PI / 180;
    if (l.kind === "solid") {
      const D = (l.solidWidth ?? t.width) * o * P, N = (l.solidHeight ?? t.height) * r * M, [x, T] = Ft(0, 0, I, A, S, R, P, M, y);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: x - D / 2,
        y: T - N / 2,
        width: D,
        height: N,
        color: $,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let D = 0;
        for (const N of l.shapeGroups) {
          const x = N.offset[0] * o, T = N.offset[1] * r, v = P * Math.max(0.05, N.scale[0] / 100), E = M * Math.max(0.05, N.scale[1] / 100), O = k ? $ : _e(N.fillHex ?? N.strokeHex ?? l.colorHex ?? "#FFFFFF"), U = f * (N.fillHex ? N.fillOpacity : N.strokeOpacity);
          for (const L of N.items)
            if (D += 1, L.kind === "rect") {
              const [z, H] = Ft(
                x + L.position[0] * o,
                T + L.position[1] * r,
                I,
                A,
                S,
                R,
                v,
                E,
                y
              ), K = Math.max(2, L.size[0] * o * v), X = Math.max(2, L.size[1] * r * E);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${D}`,
                x: z - K / 2,
                y: H - X / 2,
                width: K,
                height: X,
                color: O,
                opacity: U,
                cornerRadius: L.roundness * Math.min(o, r)
              });
            } else if (L.kind === "ellipse") {
              const [z, H] = Ft(
                x + L.position[0] * o,
                T + L.position[1] * r,
                I,
                A,
                S,
                R,
                v,
                E,
                y
              ), K = Math.max(
                2,
                (L.size[0] * o * v + L.size[1] * r * E) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${D}`,
                cx: z,
                cy: H,
                radius: K,
                color: O,
                opacity: U
              });
            } else if (L.kind === "path" && L.vertices.length >= 2) {
              let z = 1 / 0, H = 1 / 0, K = -1 / 0, X = -1 / 0;
              for (const [Y, pe] of L.vertices) {
                const [he, ke] = Ft(
                  x + Y * o,
                  T + pe * r,
                  I,
                  A,
                  S,
                  R,
                  v,
                  E,
                  y
                );
                z = Math.min(z, he), H = Math.min(H, ke), K = Math.max(K, he), X = Math.max(X, ke);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${D}`,
                x: z,
                y: H,
                width: Math.max(2, K - z),
                height: Math.max(2, X - H),
                color: O,
                opacity: U
              });
            }
        }
      } else {
        const D = Math.max(8, t.width * 0.25 * o * P), N = Math.max(8, t.height * 0.12 * r * M), [x, T] = Ft(0, 0, I, A, S, R, P, M, y);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: x - D / 2,
          y: T - N / 2,
          width: D,
          height: N,
          color: $,
          opacity: f
        });
      }
    else if (l.kind === "text" && C !== void 0) {
      const [D, N] = Ft(0, 0, I, A, S, R, P, M, y);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: C,
        x: D,
        y: N,
        fontSize: Math.max(8, (l.fontSize ?? 48) * r * M),
        color: $,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = ji(a, i, d);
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
const ss = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], cs = Re(
  ss
), Vn = F().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Xi = de({
  title: F().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: F().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: Vn.default("#38BDF8"),
  textColor: Vn.default("#F8FAFC"),
  backdropColor: Vn.default("#0F172A"),
  kpiValue: q().finite().min(0).max(1e6).default(98),
  kpiSuffix: F().trim().max(24).default("%"),
  progress: q().finite().min(0).max(1).default(0.86),
  badgeLabel: F().trim().max(40).default("NEW"),
  ctaText: F().trim().max(64).default("立即体验"),
  anchorX: q().finite().min(0.08).max(0.92).default(0.58),
  anchorY: q().finite().min(0.12).max(0.88).default(0.42),
  captionWords: le(F().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: q().finite().min(0.5).max(30).default(3),
  transparentBg: xe().default(!0)
}).strict();
function gt(t) {
  return Object.freeze(Xi.parse(t));
}
const Ta = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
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
    defaultParams: gt({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), ls = new Map(Ta.map((t) => [t.id, t]));
function id() {
  return Ta;
}
function ds(t) {
  return ls.get(t) ?? Ta[0];
}
function kt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function jn(t, e, n, a) {
  const i = kt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function us(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = kt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            jn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && jn(a, (l * t + h) * 4, i.color, o);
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
          ), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = g; w < _; w++)
            for (let p = h; p < f; p++)
              (p - h + (w - g) + l) % 5 !== 0 && jn(a, (w * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function ms(t) {
  const e = cs.parse(t.templateId), n = ds(e), a = Xi.parse({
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
  }, m = Go({ autoplay: !1 });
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
  const l = _e(a.accentColor), h = _e(a.textColor), f = _e(a.backdropColor), b = i / 480, g = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(_) {
      const w = Number.isFinite(_) ? Math.max(0, Math.min(a.durationSec, _)) : 0, p = Math.round(w * 1e3);
      m.seek(p);
      const k = kt(u.intro), C = kt(u.subIntro), $ = kt(u.slideOffset), I = kt(u.barProgress), A = Math.max(0, Math.round(u.kpiCurrent)), S = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, R = kt(u.wipeSweep), P = Math.max(0, u.wordCursor), M = kt(u.outroOpacity), y = [];
      switch (a.transparentBg || y.push({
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
          const N = Math.round(i * 0.48 * k);
          y.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: k * M
          }), y.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - N) / 2),
            y: Math.round(o * 0.53),
            width: N,
            height: Math.max(3, Math.round(4 * g)),
            color: l,
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + $ * 22 * g),
            fontSize: Math.max(12, Math.round(28 * g)),
            color: h,
            opacity: k * M,
            align: "center"
          }), a.subtitle.length > 0 && y.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * g)),
            color: l,
            opacity: C * M,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const N = Math.round(24 * b - $ * 40 * b), x = Math.ceil(o * 0.56), T = Math.round(i * 0.56 * Math.max(0.2, k)), v = Math.floor(o * 0.74) - x, E = Math.max(5, Math.round(16 * b)), O = { x: N + E, y: x, width: Math.max(0, T - 2 * E), height: v };
          y.push({
            kind: "rect",
            id: "glt_glass",
            x: N,
            y: x,
            width: T,
            height: v,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: k * M
          }), y.push({
            kind: "rect",
            id: "glt_rail",
            x: N,
            y: x,
            width: Math.max(4, Math.round(6 * b)),
            height: v,
            color: l,
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "glt_name",
            bounds: O,
            text: a.title,
            x: O.x,
            y: x + Math.round(v * 0.48),
            fontSize: Math.max(1, Math.round(16 * g)),
            color: h,
            opacity: k * M,
            align: "left"
          }), y.push({
            kind: "text",
            id: "glt_role",
            bounds: O,
            text: a.subtitle,
            x: O.x,
            y: x + Math.round(v * 0.8),
            fontSize: Math.max(1, Math.round(10 * g)),
            color: l,
            opacity: C * M,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const N = Math.round(a.anchorX * i), x = Math.round(a.anchorY * o);
          y.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: N,
            cy: x,
            radius: Math.max(5, 13 * g * S),
            color: l,
            opacity: 0.35 * k * M
          }), y.push({
            kind: "circle",
            id: "pcp_pin",
            cx: N,
            cy: x,
            radius: Math.max(3, 5 * g),
            color: l,
            opacity: k * M
          });
          const T = Math.round(32 * b * k);
          y.push({
            kind: "rect",
            id: "pcp_leader",
            x: N + Math.round(5 * b),
            y: x - Math.max(1, Math.round(1 * g)),
            width: T,
            height: Math.max(2, Math.round(2 * g)),
            color: l,
            opacity: k * M
          });
          const v = Math.min(i - Math.round(i * 0.4), N + T + Math.round(6 * b)), E = Math.max(8, x - Math.round(24 * g));
          y.push({
            kind: "rect",
            id: "pcp_card",
            x: v,
            y: E,
            width: Math.round(i * 0.38 * Math.max(0.25, k)),
            height: Math.round(48 * g),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: v + Math.round(10 * b),
            y: E + Math.round(16 * g),
            fontSize: Math.max(7, Math.round(9 * g)),
            color: l,
            opacity: k * M,
            align: "left"
          }), y.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: v + Math.round(10 * b),
            y: E + Math.round(36 * g),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: h,
            opacity: C * M,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const N = Math.round(i * 0.08), x = Math.round(o * 0.14), T = Math.round(i * 0.44), v = Math.round(o * 0.34);
          y.push({
            kind: "rect",
            id: "kpi_plate",
            x: N,
            y: x,
            width: T,
            height: v,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "kpi_number",
            text: `${A}${a.kpiSuffix}`,
            x: N + Math.round(16 * b),
            y: x + Math.round(v * 0.46),
            fontSize: Math.max(14, Math.round(28 * g)),
            color: l,
            opacity: k * M,
            align: "left"
          }), y.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: N + Math.round(16 * b),
            y: x + Math.round(v * 0.68),
            fontSize: Math.max(8, Math.round(11 * g)),
            color: h,
            opacity: C * M,
            align: "left"
          });
          const E = T - Math.round(32 * b), O = x + Math.round(v * 0.8);
          y.push({
            kind: "rect",
            id: "kpi_track",
            x: N + Math.round(16 * b),
            y: O,
            width: E,
            height: Math.max(4, Math.round(7 * g)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: k * M
          }), y.push({
            kind: "rect",
            id: "kpi_fill",
            x: N + Math.round(16 * b),
            y: O,
            width: Math.max(2, Math.round(E * I)),
            height: Math.max(4, Math.round(7 * g)),
            color: l,
            opacity: k * M
          });
          break;
        }
        case "social_hook_badge": {
          const N = Math.round(i * 0.64 * Math.max(0.3, k)), x = Math.round(34 * g), T = Math.round((i - N) / 2), v = Math.round(18 * g - $ * 28 * g);
          y.push({
            kind: "rect",
            id: "shb_pill",
            x: T,
            y: v,
            width: N,
            height: x,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: k * M
          }), y.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: T + Math.round(6 * b),
            y: v + Math.round(6 * g),
            width: Math.round(42 * b),
            height: x - Math.round(12 * g),
            color: l,
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: T + Math.round(27 * b),
            y: v + Math.round(x * 0.66),
            fontSize: Math.max(7, Math.round(10 * g)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: k * M,
            align: "center"
          }), y.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: T + Math.round(58 * b),
            y: v + Math.round(x * 0.66),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: h,
            opacity: C * M,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const N = Math.round(i * 0.22), x = Math.round(R * (i + N) - N);
          y.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, x - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * M
          }), y.push({
            kind: "rect",
            id: "gwc_lead",
            x,
            y: 0,
            width: N,
            height: o,
            color: l,
            opacity: M
          }), y.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * g)),
            color: h,
            opacity: Math.sin(R * Math.PI) * M,
            align: "center"
          });
          break;
        }
        case "bold_cta_endcard": {
          y.push({
            kind: "circle",
            id: "cta_emblem",
            cx: i / 2,
            cy: Math.round(o * 0.3),
            radius: Math.max(8, 22 * g * k),
            color: l,
            opacity: k * M
          }), y.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * g)),
            color: h,
            opacity: k * M,
            align: "center"
          });
          const N = Math.round(i * 0.36), x = Math.round(30 * g);
          y.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - N) / 2),
            y: Math.round(o * 0.64),
            width: N,
            height: x,
            color: l,
            opacity: C * M
          }), y.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + x * 0.68),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: C * M,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const N = a.captionWords, x = Math.min(N.length - 1, Math.floor(P)), T = Math.round(i * 0.82), v = Math.round(42 * g), E = Math.round((i - T) / 2), O = Math.round(o * 0.74);
          y.push({
            kind: "rect",
            id: "bch_bg",
            x: E,
            y: O,
            width: T,
            height: v,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: k * M
          });
          const U = T / N.length;
          for (let L = 0; L < N.length; L++) {
            const z = L === x, H = E + U * (L + 0.5);
            z && y.push({
              kind: "rect",
              id: `bch_hi_${L}`,
              x: Math.round(E + U * L + 4 * b),
              y: O + Math.round(5 * g),
              width: Math.max(8, Math.round(U - 8 * b)),
              height: v - Math.round(10 * g),
              color: l,
              opacity: M
            }), y.push({
              kind: "text",
              id: `bch_w_${L}`,
              text: N[L],
              x: H,
              y: O + Math.round(v * 0.68),
              fontSize: Math.max(9, Math.round((z ? 16 : 13) * g)),
              color: z ? { r: 12, g: 14, b: 19, a: 255 } : h,
              opacity: (z ? 1 : 0.75) * M,
              align: "center"
            });
          }
          break;
        }
      }
      const D = us(i, o, y);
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
          subIntro: C,
          slideOffset: $,
          barProgress: I,
          kpiCurrent: A,
          pulseScale: S,
          wipeSweep: R,
          wordCursor: P,
          outroOpacity: M
        }),
        drawOps: Object.freeze(y),
        rgba: D
      });
    }
  };
}
function od(t) {
  return ms({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function gn(t) {
  return Object.freeze(Vt.parse(t));
}
const Aa = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      fn.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: gn({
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
    paramsSchema: Vt
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      fn.parse({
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
    defaultScene: gn({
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
    paramsSchema: Vt
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      fn.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: gn({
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
    paramsSchema: Vt
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      fn.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: gn({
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
    paramsSchema: Vt
  })
]), fs = new Map(
  Aa.map((t) => [t.id, t])
);
function rd() {
  return Aa;
}
function sd(t) {
  return fs.get(t) ?? Aa[0];
}
function $n(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function hs(t) {
  const e = $n(t);
  return 1 - Math.pow(1 - e, 3);
}
function Hn(t, e, n, a) {
  const i = $n(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Ca(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = $n(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Hn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && Hn(a, (l * t + h) * 4, i.color, o);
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
          ), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = g; w < _; w++)
            for (let p = h; p < f; p++)
              (p - h + (w - g) + l) % 5 !== 0 && Hn(a, (w * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function cd(t) {
  const e = Vt.parse(t.scene), n = t.width, a = t.height, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(64, Math.min(3840, Math.round(n))) : 640, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(64, Math.min(2160, Math.round(a))) : 360, r = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), s = $n(r / e.durationSec), c = 0.35 + 0.65 * hs(Math.min(1, s * 2.2)), d = _e(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), u = { r: 248, g: 250, b: 252, a: 255 }, m = { r: 15, g: 23, b: 42, a: 218 }, l = e.cameraOrbitDeg * (s - 0.5) * 1.4 * Math.PI / 180, h = Math.sin(l) * i * 0.08, f = 0.88 + 0.12 * Math.cos(l) * (45 / e.fov), b = [], g = e.postprocessing;
  if (g.godRays.enabled || g.bloom.enabled) {
    const A = Math.min(i, o) * (0.24 + 0.1 * c), S = Math.min(
      0.55,
      (g.bloom.enabled ? g.bloom.intensity * 0.14 : 0) + (g.godRays.enabled ? g.godRays.exposure * 0.25 : 0)
    );
    b.push({
      id: "m3d_glow",
      kind: "circle",
      cx: i * 0.5 + h * 0.6,
      cy: o * 0.44,
      radius: A,
      color: d,
      opacity: S * c
    });
  }
  const _ = i * 0.68 * f, w = o * 0.42 * f, p = i * 0.5 - _ / 2 + h, k = o * 0.5 - w / 2 + (1 - c) * o * 0.08;
  if (b.push({
    id: "m3d_shadow",
    kind: "rect",
    x: p - h * 0.22 + 8,
    y: k + 10,
    width: _,
    height: w,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: c * 0.85
  }), b.push({
    id: "m3d_card",
    kind: "rect",
    x: p,
    y: k,
    width: _,
    height: w,
    cornerRadius: 12,
    color: m,
    opacity: c * 0.92
  }), b.push({
    id: "m3d_rail",
    kind: "rect",
    x: p,
    y: k,
    width: Math.max(8, _ * c),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: d,
    opacity: c
  }), e.presetId === "product_showcase_orbit_dof")
    for (let S = 0; S < 3; S++) {
      const R = l + S * Math.PI * 2 / 3;
      b.push({
        id: `m3d_orbit_${S}`,
        kind: "circle",
        cx: i * 0.5 + Math.cos(R) * _ * 0.44,
        cy: o * 0.5 + Math.sin(R) * w * 0.28,
        radius: Math.max(6, Math.round(o * (g.depthOfField.enabled ? 0.036 : 0.022))),
        color: d,
        opacity: c * (g.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const A = [0.42, 0.65, 0.82, 0.96], S = _ * 0.04, R = _ * 0.44 / A.length, P = k + w - o * 0.04;
    for (let M = 0; M < A.length; M++) {
      const y = w * 0.34 * A[M] * c;
      b.push({
        id: `m3d_bar_${M}`,
        kind: "rect",
        x: p + _ * 0.5 + M * (R + S * 0.4),
        y: P - y,
        width: R,
        height: y,
        cornerRadius: 4,
        color: d,
        opacity: 0.88 * c
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && g.glitch.enabled) {
    const A = Math.round(Math.sin(s * Math.PI * 10) * i * 0.02 * g.glitch.intensity);
    b.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: p + A,
      y: k + w * 0.3,
      width: _ * 0.86,
      height: Math.max(3, Math.round(o * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: c * 0.75
    }), b.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: p - A,
      y: k + w * 0.68,
      width: _ * 0.72,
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
    y: k + w * 0.48,
    fontSize: C,
    color: u,
    opacity: c,
    align: "center"
  }), e.subtitle.length > 0 && b.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: i * 0.5 + h,
    y: k + w * 0.72,
    fontSize: $,
    color: d,
    opacity: c * 0.92,
    align: "center"
  }), g.vignette.enabled && g.vignette.darkness > 0.01) {
    const A = Math.max(6, Math.round(o * 0.05 * g.vignette.darkness));
    b.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: i,
      height: A,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * g.vignette.darkness) },
      opacity: 1
    }), b.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: o - A,
      width: i,
      height: A,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * g.vignette.darkness) },
      opacity: 1
    });
  }
  const I = Ca(i, o, b);
  if (g.noise.enabled && g.noise.opacity > 5e-3) {
    const A = Math.round(28 * g.noise.opacity), S = Math.round(r * 60) * 7919 + 17;
    for (let R = 0; R < I.length; R += 4) {
      if ((I[R + 3] ?? 0) === 0) continue;
      const M = R * 2654435761 + S >>> 24 & 255, y = Math.round((M / 255 - 0.5) * A);
      I[R] = Math.max(0, Math.min(255, (I[R] ?? 0) + y)), I[R + 1] = Math.max(0, Math.min(255, (I[R + 1] ?? 0) + y)), I[R + 2] = Math.max(0, Math.min(255, (I[R + 2] ?? 0) + y));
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
    rgba: I
  };
}
function bn(t) {
  return Object.freeze(jt.parse(t));
}
const Ra = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: bn({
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
    paramsSchema: jt
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: bn({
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
    paramsSchema: jt
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: bn({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#C81E1E",
      secondaryColor: "#CBD5E1",
      textColor: "#F4F2EE",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: jt
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: bn({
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
    paramsSchema: jt
  })
]), ps = new Map(Ra.map((t) => [t.id, t]));
function ld() {
  return Ra;
}
function gs(t) {
  return ps.get(t) ?? Ra[0];
}
function Tt(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function bs(t, e, n) {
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
function ye(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function qi(t) {
  return ln("precisionQuartOut", ye(t));
}
function vs(t) {
  return ln("cinematicExpoOut", ye(t));
}
function* At(t, e, n, a = qi) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function Gn(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function ys(t) {
  const { templateId: e, width: n, height: a, params: i, signals: o } = t, r = ye(o.headerReveal), s = ye(o.bodyReveal), c = ye(o.highlightProgress), d = ye(o.beatPulse), u = ye(o.railProgress), m = ye(o.kpiGrowth), l = ye(o.activeStepProgress), h = ye(o.terminalCharProgress), f = _e(i.accentColor, { r: 217, g: 119, b: 6, a: 255 }), b = _e(i.secondaryColor, {
    r: 203,
    g: 213,
    b: 225,
    a: 255
  }), g = _e(i.textColor, { r: 244, g: 242, b: 238, a: 255 }), _ = { r: 244, g: 242, b: 238, a: 72 }, w = { r: 20, g: 20, b: 22, a: 64 }, p = [];
  i.transparentBg || p.push({
    id: "mc_bg",
    kind: "rect",
    x: 0,
    y: 0,
    width: n,
    height: a,
    color: { r: 20, g: 20, b: 22, a: 255 },
    opacity: 1
  });
  const k = n * 0.08, C = a * 0.12, $ = n - k * 2, I = a - C * 2, A = (1 - r) * Math.max(6, a * 0.032);
  if (p.push({
    id: "mc_vignette",
    kind: "rect",
    x: k,
    y: C + A * 0.3,
    width: $,
    height: I,
    color: w,
    opacity: r * 0.28
  }), p.push({
    id: "mc_hairline_rule",
    kind: "rect",
    x: k,
    y: C + A * 0.3,
    width: Math.max(8, $ * ye(0.08 + u * 0.92)),
    height: 1,
    color: _,
    opacity: Math.max(0.28, r)
  }), p.push({
    id: "mc_accent_tick",
    kind: "rect",
    x: k,
    y: C + A * 0.3,
    width: Math.max(6, $ * 0.12 * ye(r)),
    height: 1,
    color: f,
    opacity: Math.max(0.35, r)
  }), p.push({
    id: "mc_title",
    kind: "text",
    text: i.title,
    x: k,
    y: C + I * 0.2 + A,
    fontSize: Math.max(14, Math.round(a * 0.07)),
    color: g,
    opacity: Math.max(0.2, r),
    align: "left"
  }), i.subtitle.length > 0 && p.push({
    id: "mc_subtitle",
    kind: "text",
    text: i.subtitle,
    x: k,
    y: C + I * 0.31 + A * 0.8,
    fontSize: Math.max(10, Math.round(a * 0.032)),
    color: f,
    opacity: Math.max(0.2, r * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const S = i.steps.length, R = Math.min(
      S - 1,
      Math.floor(l * S)
    ), P = $ * 0.035, M = ($ - P * (S - 1)) / S, y = C + I * 0.5, D = I * 0.34;
    for (let N = 0; N < S; N++) {
      const x = N === R, T = N <= R, v = k + N * (M + P), E = x ? d * 4 + c * 3 : 0;
      p.push({
        id: `mc_beat_rule_${N}`,
        kind: "rect",
        x: v,
        y: y - E,
        width: M * (T ? Math.max(0.2, s) : 0.6),
        height: x ? 2 : 1,
        color: x ? f : _,
        opacity: T ? Math.max(0.45, 0.5 + s * 0.5) : 0.28
      }), p.push({
        id: `mc_beat_txt_${N}`,
        kind: "text",
        text: i.steps[N],
        x: v,
        y: y + D * 0.42 - E,
        fontSize: Math.max(10, Math.round(a * 0.036)),
        color: x ? f : g,
        opacity: T ? 1 : 0.48,
        align: "left"
      });
    }
    p.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: k + $ - 6,
      cy: C + I * 0.16,
      radius: Math.max(3, Math.round(a * (0.01 + d * 8e-3))),
      color: f,
      opacity: Math.min(1, 0.45 + d * 0.35 + c * 0.2)
    });
  } else if (e === "animated_kpi_chart") {
    const S = i.series, R = Math.max(1, ...S.map((T) => T.value)), P = k, M = $, y = C + I * 0.84, D = I * 0.42, N = M / S.length, x = Math.max(0.08, m);
    p.push({
      id: "mc_kpi_baseline",
      kind: "rect",
      x: P,
      y,
      width: M * Math.max(0.15, r),
      height: 1,
      color: _,
      opacity: 0.7
    });
    for (let T = 0; T < S.length; T++) {
      const v = S[T], E = v.value / R, O = T === S.length - 1, U = O ? 1 + c * 0.05 : 1, L = Math.max(8, D * E * x * U), z = Math.max(8, N * 0.44), H = P + T * N, K = Math.max(0.35, 0.45 + s * 0.5);
      i.chartStyle === "bar" ? p.push({
        id: `mc_bar_${T}`,
        kind: "rect",
        x: H,
        y: y - L,
        width: z,
        height: L,
        color: O ? b : f,
        opacity: K
      }) : (p.push({
        id: `mc_pt_${T}`,
        kind: "circle",
        cx: H + z * 0.5,
        cy: y - L,
        radius: Math.max(4, Math.round(a * 0.016)),
        color: O ? b : f,
        opacity: Math.min(1, K + 0.05)
      }), p.push({
        id: `mc_stem_${T}`,
        kind: "rect",
        x: H + z * 0.48,
        y: y - L,
        width: 1,
        height: L,
        color: _,
        opacity: Math.max(0.28, s * 0.65)
      })), p.push({
        id: `mc_lbl_${T}`,
        kind: "text",
        text: `${v.label} ${Math.round(v.value * x)}`,
        x: H,
        y: y + Math.max(12, Math.round(a * 0.045)),
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: g,
        opacity: Math.max(0.35, r * 0.92),
        align: "left"
      });
    }
  } else if (e === "workflow_step_flow") {
    const S = i.steps.length, R = k, P = $, M = Math.max(32, P / S * 0.74), y = S > 1 ? (P - M * S) / (S - 1) : 0, D = C + I * 0.52, N = I * 0.24;
    for (let x = 0; x < S; x++) {
      const T = x / Math.max(1, S), v = qi(
        ye((l - T * 0.65) * 2.2)
      ), E = R + x * (M + y), O = x === S - 1 ? c * 3 : 0;
      x < S - 1 && p.push({
        id: `mc_wf_edge_${x}`,
        kind: "rect",
        x: E + M,
        y: D + N * 0.5,
        width: Math.max(2, y * v),
        height: 1,
        color: _,
        opacity: Math.max(0.28, v * Math.max(0.35, s))
      }), p.push({
        id: `mc_wf_rule_${x}`,
        kind: "rect",
        x: E,
        y: D - O,
        width: M * Math.max(0.15, v),
        height: v > 0.5 ? 2 : 1,
        color: v > 0.5 ? f : _,
        opacity: Math.max(0.32, v)
      }), p.push({
        id: `mc_wf_txt_${x}`,
        kind: "text",
        text: `${String(x + 1).padStart(2, "0")} ${i.steps[x]}`,
        x: E,
        y: D + N * 0.58 - O,
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: v > 0.5 ? g : b,
        opacity: Math.max(0.35, v),
        align: "left"
      });
    }
  } else {
    const S = k, R = C + I * 0.42, P = $, M = I * 0.46;
    p.push({
      id: "mc_term_bg",
      kind: "rect",
      x: S,
      y: R,
      width: P,
      height: M,
      color: { r: 20, g: 20, b: 22, a: 150 },
      opacity: Math.max(0.25, r * 0.85)
    }), p.push({
      id: "mc_term_hairline",
      kind: "rect",
      x: S,
      y: R,
      width: P * Math.max(0.1, r),
      height: 1,
      color: _,
      opacity: Math.max(0.3, r)
    });
    const y = i.codeLines.reduce((v, E) => v + E.length, 0);
    let D = Math.max(
      1,
      Math.round(y * ye(0.08 + h * 0.92))
    );
    const N = Math.max(14, Math.round(M / Math.max(3, i.codeLines.length + 1)));
    let x = 0, T = 0;
    for (let v = 0; v < i.codeLines.length; v++) {
      const E = i.codeLines[v];
      if (D <= 0) break;
      const O = E.slice(0, D);
      D -= E.length, x = v, T = O.length, p.push({
        id: `mc_term_line_${v}`,
        kind: "text",
        text: O,
        x: S + 12,
        y: R + 26 + v * N,
        fontSize: Math.max(10, Math.round(a * 0.032)),
        color: v === 0 ? f : g,
        opacity: Math.max(0.45, 0.55 + s * 0.45),
        align: "left"
      });
    }
    p.push({
      id: "mc_term_cursor",
      kind: "rect",
      x: Math.min(S + P - 12, S + 14 + T * Math.max(5, Math.round(a * 0.019))),
      y: R + 16 + x * N,
      width: Math.max(2, Math.round(a * 8e-3)),
      height: Math.max(10, Math.round(a * 0.032)),
      color: f,
      opacity: Math.max(0.45, 0.5 + c * 0.5)
    });
  }
  return p;
}
function Ms(t) {
  const { templateId: e, timeSec: n, frameIndex: a, width: i, height: o, engine: r, params: s, signals: c } = t, d = ys({
    templateId: e,
    width: i,
    height: o,
    params: s,
    signals: c
  }), u = Ca(i, o, d);
  return {
    templateId: e,
    timeSec: n,
    frameIndex: a,
    progress: ye(c.railProgress),
    beatPulse: ye(c.beatPulse),
    width: i,
    height: o,
    alphaMode: "straight",
    engine: r,
    params: s,
    signalSnapshot: {
      headerReveal: Number(ye(c.headerReveal).toFixed(5)),
      bodyReveal: Number(ye(c.bodyReveal).toFixed(5)),
      highlightProgress: Number(ye(c.highlightProgress).toFixed(5)),
      beatPulse: Number(ye(c.beatPulse).toFixed(5)),
      railProgress: Number(ye(c.railProgress).toFixed(5)),
      kpiGrowth: Number(ye(c.kpiGrowth).toFixed(5)),
      activeStepProgress: Number(ye(c.activeStepProgress).toFixed(5)),
      terminalCharProgress: Number(ye(c.terminalCharProgress).toFixed(5))
    },
    drawOps: d,
    rgba: u
  };
}
function dd(t) {
  const e = ko.parse(t.templateId), n = gs(e), a = jt.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Gn(t.width, 640, 64, 3840), o = Gn(t.height, 360, 64, 2160), r = Gn(t.fps, 30, 12, 120), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), d = bs(s, a.bpm, a.beatTimesSec), u = Tt(0), m = Tt(0), l = Tt(0), h = Tt(0), f = Tt(0), b = Tt(0), g = Tt(0);
  function* _() {
    yield* At(
      a.durationSec * 0.28,
      r,
      (I) => u(I)
    ), yield* At(
      a.durationSec * 0.44,
      r,
      (I) => m(I)
    ), yield* At(
      a.durationSec * 0.28,
      r,
      (I) => l(I)
    );
  }
  const w = _(), p = At(a.durationSec, r, (I) => h(I), (I) => ye(I)), k = At(a.durationSec * 0.85, r, (I) => f(I), vs), C = At(a.durationSec, r, (I) => b(I), (I) => ye(I)), $ = At(a.durationSec * 0.95, r, (I) => g(I), (I) => ye(I));
  for (let I = 0; I <= c; I++)
    w.next(), p.next(), k.next(), C.next(), $.next();
  return Ms({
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
function Ht(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Wn(t) {
  const e = Ht(t);
  return 1 - Math.pow(1 - e, 3);
}
function De(t, e) {
  return { r: t.r, g: t.g, b: t.b, a: Math.round(Ht(e) * 255) };
}
function Ja(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function ud(t) {
  const e = Io.parse(t.scene), n = Ja(t.width, 640, 64, 3840), a = Ja(t.height, 360, 64, 2160), i = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), o = Ht(e.durationSec > 0 ? i / e.durationSec : 0), r = _e(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), s = { r: 10, g: 15, b: 28, a: 255 }, c = { r: 18, g: 26, b: 44, a: 235 }, d = { r: 248, g: 250, b: 252, a: 255 }, u = { r: 148, g: 163, b: 184, a: 235 }, m = { r: 52, g: 211, b: 153, a: 255 }, l = Math.round(n * 0.06), h = Math.round(a * 0.07), f = n - l * 2, b = a - h * 2, g = Wn(Ht(o / 0.22)), _ = [];
  let w = 0;
  const p = (M) => `${M}_${++w}`, k = Math.max(2, Math.round(n * 3e-3));
  _.push({
    kind: "rect",
    id: p("card_border"),
    x: l - k,
    y: h - k,
    width: f + k * 2,
    height: b + k * 2,
    cornerRadius: Math.round(Math.min(n, a) * 0.035),
    color: De(r, 0.55),
    opacity: Math.max(0.25, g)
  }), _.push({
    kind: "rect",
    id: p("card_bg"),
    x: l,
    y: h,
    width: f,
    height: b,
    cornerRadius: Math.round(Math.min(n, a) * 0.03),
    color: De(s, 0.88),
    opacity: Math.max(0.25, g)
  }), _.push({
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
  _.push({
    kind: "text",
    id: p("title"),
    x: l + Math.round(f * 0.04),
    y: h + Math.round(b * 0.14),
    text: e.title,
    fontSize: C,
    color: d,
    align: "left",
    opacity: Math.max(0.35, g)
  }), e.subtitle.trim().length > 0 && _.push({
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
  const I = l + Math.round(f * 0.04), A = h + Math.round(b * 0.29), S = Math.round(f * 0.92), R = Math.round(b * 0.62);
  if (e.templateId === "formula_derivation") {
    const M = e.equations.slice(0, 5), y = Math.max(1, M.length), D = Math.floor((R - (y - 1) * 10) / y), N = Math.min(y - 1, Math.floor(o * y));
    for (let x = 0; x < y; x++) {
      const T = x / y, v = Wn(Ht((o - T * 0.72) / 0.28)), E = x === N, O = A + x * (D + 10), U = Math.round((1 - v) * 28);
      E && _.push({
        kind: "rect",
        id: p("eq_glow"),
        x: I + U - 2,
        y: O - 2,
        width: S + 4,
        height: D + 4,
        cornerRadius: 11,
        color: r,
        opacity: 0.72 * Math.max(0.15, v)
      }), _.push({
        kind: "rect",
        id: p("eq_row"),
        x: I + U,
        y: O,
        width: S,
        height: D,
        cornerRadius: 10,
        color: E ? De(r, 0.28) : c,
        opacity: Math.max(0.15, v)
      }), _.push({
        kind: "rect",
        id: p("eq_pill"),
        x: I + U + 12,
        y: O + Math.round(D * 0.24),
        width: Math.max(44, Math.round(S * 0.09)),
        height: Math.max(20, Math.round(D * 0.52)),
        cornerRadius: 6,
        color: E ? r : De(r, 0.35),
        opacity: Math.max(0.18, v)
      }), _.push({
        kind: "text",
        id: p("eq_step_num"),
        x: I + U + 20,
        y: O + Math.round(D * 0.6),
        text: `S${x + 1}`,
        fontSize: Math.max(11, Math.round(D * 0.34)),
        color: E ? s : d,
        align: "left",
        opacity: Math.max(0.18, v)
      }), _.push({
        kind: "text",
        id: p("eq_expr"),
        x: I + U + Math.max(66, Math.round(S * 0.13)),
        y: O + Math.round(D * 0.62),
        text: M[x],
        fontSize: Math.max(13, Math.round(D * 0.4)),
        color: d,
        align: "left",
        opacity: Math.max(0.18, v)
      });
      const L = e.steps[x];
      L && _.push({
        kind: "text",
        id: p("eq_note"),
        x: I + U + S - 14,
        y: O + Math.round(D * 0.6),
        text: L,
        fontSize: Math.max(10, Math.round(D * 0.28)),
        color: E ? r : u,
        align: "right",
        opacity: Math.max(0.18, v)
      });
    }
  } else if (e.templateId === "vector_coordinate_transform") {
    const M = I + Math.round(S * 0.5), y = A + Math.round(R * 0.54), D = Math.min(S, R) * 0.19, N = Wn(o), x = e.matrixValues[0]?.[0] ?? 2, T = e.matrixValues[0]?.[1] ?? 0.5, v = e.matrixValues[1]?.[0] ?? 0, E = e.matrixValues[1]?.[1] ?? 1.5, O = 1 + (x - 1) * N, U = 0 + T * N, L = 0 + v * N, z = 1 + (E - 1) * N;
    _.push({
      kind: "rect",
      id: p("vec_box"),
      x: I,
      y: A,
      width: S,
      height: R,
      cornerRadius: 10,
      color: c,
      opacity: 0.92
    });
    for (let X = -3; X <= 3; X++) {
      const Y = M + Math.round(X * D);
      Y > I + 6 && Y < I + S - 6 && _.push({
        kind: "rect",
        id: p("grid_v"),
        x: Y,
        y: A + 8,
        width: X === 0 ? 2 : 1,
        height: R - 16,
        color: X === 0 ? De(u, 0.7) : De(u, 0.24),
        opacity: 1
      });
      const pe = y - Math.round(X * D * 0.72);
      pe > A + 8 && pe < A + R - 8 && _.push({
        kind: "rect",
        id: p("grid_h"),
        x: I + 8,
        y: pe,
        width: S - 16,
        height: X === 0 ? 2 : 1,
        color: X === 0 ? De(u, 0.7) : De(u, 0.24),
        opacity: 1
      });
    }
    const H = (X, Y, pe, he) => {
      const ke = Math.max(I + 18, Math.min(I + S - 18, M + X * D)), B = Math.max(A + 18, Math.min(A + R - 18, y - Y * D * 0.72)), ee = 10;
      for (let J = 1; J <= ee; J++) {
        const me = J / ee, Ie = M + (ke - M) * me, te = y + (B - y) * me;
        _.push({
          kind: "rect",
          id: p("vec_seg"),
          x: Math.round(Ie - 4),
          y: Math.round(te - 4),
          width: 8,
          height: 8,
          cornerRadius: 4,
          color: pe,
          opacity: 0.92
        });
      }
      _.push({
        kind: "rect",
        id: p("vec_tip_rim"),
        x: Math.round(ke - 9),
        y: Math.round(B - 9),
        width: 18,
        height: 18,
        cornerRadius: 9,
        color: d,
        opacity: 0.95
      }), _.push({
        kind: "rect",
        id: p("vec_tip"),
        x: Math.round(ke - 7),
        y: Math.round(B - 7),
        width: 14,
        height: 14,
        cornerRadius: 7,
        color: pe,
        opacity: 1
      }), _.push({
        kind: "text",
        id: p("vec_lbl"),
        x: Math.round(ke + 12),
        y: Math.round(B + 4),
        text: he,
        fontSize: Math.max(12, Math.round(a * 0.036)),
        color: pe,
        align: "left",
        opacity: 1
      });
    };
    H(O, L, r, `i'(${O.toFixed(1)}, ${L.toFixed(1)})`), H(U, z, m, `j'(${U.toFixed(1)}, ${z.toFixed(1)})`);
    const K = O * z - U * L;
    _.push({
      kind: "text",
      id: p("vec_det"),
      x: I + 14,
      y: A + 26,
      text: `det(A) = ${K.toFixed(2)}  |  t=${i.toFixed(2)}s`,
      fontSize: Math.max(12, Math.round(a * 0.034)),
      color: d,
      align: "left",
      opacity: 1
    });
  } else if (e.templateId === "architecture_data_flow") {
    const M = e.nodes.length > 0 ? e.nodes.slice(0, 6) : [
      { id: "n1", label: "输入" },
      { id: "n2", label: "处理" },
      { id: "n3", label: "输出" }
    ], y = M.length, D = Math.max(14, Math.round(S * 0.04)), N = Math.floor((S - D * (y - 1)) / y), x = Math.round(R * 0.44), T = A + Math.round((R - x) * 0.45), v = o * Math.max(1, y - 1);
    for (let O = 0; O < y; O++) {
      const U = I + O * (N + D), L = v >= O - 0.35, z = Math.abs(v - O) < 0.55;
      if (O < y - 1) {
        const H = U + N, K = T + Math.round(x * 0.5) - 2;
        if (_.push({
          kind: "rect",
          id: p("arch_edge"),
          x: H,
          y: K,
          width: D,
          height: 4,
          cornerRadius: 2,
          color: v >= O ? De(r, 0.85) : De(u, 0.35),
          opacity: 1
        }), v >= O && v <= O + 1) {
          const X = Ht(v - O);
          _.push({
            kind: "rect",
            id: p("arch_pkt"),
            x: Math.round(H + X * Math.max(4, D - 10)),
            y: K - 5,
            width: 14,
            height: 14,
            cornerRadius: 7,
            color: m,
            opacity: 1
          });
        }
      }
      z && _.push({
        kind: "rect",
        id: p("arch_node_rim"),
        x: U - 3,
        y: T - 3,
        width: N + 6,
        height: x + 6,
        cornerRadius: 14,
        color: r,
        opacity: 0.85
      }), _.push({
        kind: "rect",
        id: p("arch_node"),
        x: U,
        y: T,
        width: N,
        height: x,
        cornerRadius: 12,
        color: z ? De(r, 0.82) : c,
        opacity: 0.96
      }), _.push({
        kind: "text",
        id: p("arch_lbl"),
        x: U + Math.round(N * 0.5),
        y: T + Math.round(x * 0.54),
        text: M[O].label,
        fontSize: Math.max(12, Math.round(a * 0.038)),
        color: L ? d : u,
        align: "center",
        opacity: 1
      });
    }
    const E = e.edges.slice(0, 4).map((O) => `${O.from}->${O.to}${O.label ? `(${O.label})` : ""}`).join("   ·   ");
    E && _.push({
      kind: "text",
      id: p("arch_legend"),
      x: I + Math.round(S * 0.5),
      y: A + R - 8,
      text: E,
      fontSize: Math.max(10, Math.round(a * 0.028)),
      color: r,
      align: "center",
      opacity: 0.92
    });
  } else {
    const M = e.matrixValues.slice(0, 5), y = Math.max(1, M.length), D = Math.max(1, Math.min(5, M[0]?.length ?? 1)), N = y * D, x = Math.min(N - 1, Math.floor(o * N)), T = Math.round(S * 0.64), v = Math.round(R * 0.84), E = 8, O = Math.floor((T - E * (D - 1)) / D), U = Math.floor((v - E * (y - 1)) / y), L = I + 12, z = A + Math.round((R - v) * 0.5);
    _.push({
      kind: "rect",
      id: p("mat_bracket_l"),
      x: L - 10,
      y: z - 4,
      width: 4,
      height: v + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    }), _.push({
      kind: "rect",
      id: p("mat_bracket_r"),
      x: L + T + 6,
      y: z - 4,
      width: 4,
      height: v + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    });
    for (let he = 0; he < y; he++) {
      const ke = M[he] ?? [];
      for (let B = 0; B < D; B++) {
        const ee = he * D + B, J = ke[B] ?? 0, me = ee === x, Ie = ee <= x, te = L + B * (O + E), fe = z + he * (U + E);
        me && _.push({
          kind: "rect",
          id: p("mat_cell_rim"),
          x: te - 2,
          y: fe - 2,
          width: O + 4,
          height: U + 4,
          cornerRadius: 9,
          color: r,
          opacity: 0.9
        }), _.push({
          kind: "rect",
          id: p("mat_cell"),
          x: te,
          y: fe,
          width: O,
          height: U,
          cornerRadius: 8,
          color: me ? De(r, 0.36) : Ie ? c : De(c, 0.65),
          opacity: 1
        }), _.push({
          kind: "text",
          id: p("mat_val"),
          x: te + Math.round(O * 0.5),
          y: fe + Math.round(U * 0.62),
          text: Number.isInteger(J) ? String(J) : J.toFixed(2),
          fontSize: Math.max(12, Math.round(U * 0.42)),
          color: me ? d : Ie ? r : u,
          align: "center",
          opacity: 1
        });
      }
    }
    const H = L + T + 24, K = Math.max(80, I + S - H), X = e.steps.slice(0, 4), Y = Math.min(
      Math.max(0, X.length - 1),
      Math.floor(o * Math.max(1, X.length))
    ), pe = Math.max(26, Math.round(v / Math.max(1, X.length)) - 8);
    for (let he = 0; he < X.length; he++) {
      const ke = z + he * Math.round(v / Math.max(1, X.length)), B = he === Y;
      _.push({
        kind: "rect",
        id: p("mat_step"),
        x: H,
        y: ke,
        width: K,
        height: pe,
        cornerRadius: 8,
        color: B ? De(r, 0.3) : De(c, 0.8),
        opacity: 1
      }), _.push({
        kind: "text",
        id: p("mat_step_lbl"),
        x: H + 10,
        y: ke + Math.round(pe * 0.62),
        text: `${he + 1}. ${X[he]}`,
        fontSize: Math.max(11, Math.round(a * 0.032)),
        color: B ? d : u,
        align: "left",
        opacity: 1
      });
    }
  }
  const P = Ca(n, a, _);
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
    rgba: P
  };
}
function Qa(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const a = `${e}_${n}`;
  return t.add(a), a;
}
function xs(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const a of n.clips)
      for (const i of a.takes)
        e.add(i.id);
  return e;
}
function md(t) {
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
  const r = zt.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = ce(e), d = ce(e);
  let u = null, m = null;
  for (const C of d.tracks) {
    const $ = C.clips.find((I) => I.id === n);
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
  const l = xs(d), h = m.takes.map(
    (C) => C.status === "active" ? { ...C, status: "candidate" } : { ...C }
  );
  if (h.length === 0) {
    const C = Qa(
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
  const f = Qa(
    l,
    t.renderTakeId ?? `take_ae_${r.compId}`
  ), b = t.renderTakeLabel ?? `AE Bridge (${r.executionMode}${r.isMock ? " · MOCK" : ""})`, g = {
    uri: r.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: r
    }
  }, _ = {
    id: f,
    clipId: m.id,
    providerId: r.isMock ? "mock" : "comfyui",
    label: b,
    status: "active",
    mediaRef: ce(g),
    createdAt: r.renderedAt
  };
  h.push(_);
  const w = m.metadata ?? {}, p = w.originalMediaRef ?? ce(m.mediaRef);
  if (m.takes = h, m.activeTakeId = f, m.mediaRef = g, m.metadata = {
    ...w,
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
  const k = Ia(d);
  return k.valid ? {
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
    message: `AE round-trip commit violated project invariants: ${k.issues.map((C) => `${C.code}@${C.path}: ${C.message}`).join("; ")}`
  };
}
const ei = ht({
  id: "dcc.adobe.after-effects",
  version: Ur,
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
function ks() {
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
function Is(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class fd {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? ks, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? Is(this.remoteNodeConfig.endpoint) : null, a = ei.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = ht({
      ...ei,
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
    const a = zi.parse(e.template), i = await this.discoverHostFn(), o = Yr({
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
        throw new ut(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new ut(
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
      }), m = zt.parse({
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
          throw new ut(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = os(e.lottieDocument), b = {}, g = {};
        for (const [p, k] of Object.entries(c))
          typeof k == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(k.trim()) ? g[p] = k : b[p] = k);
        const _ = rs(f, u, {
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
        const w = zt.parse({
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
          provenance: w,
          lottieFrame: _,
          isMock: !1,
          warnings: o.warnings
        });
      }
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : Vi(a.id)?.id ?? "ovs_tpl_kinetic_title", l = is({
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
      const h = zt.parse({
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
        throw new ut(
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
      const m = zt.parse({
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
    const d = zt.parse({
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
const Ke = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), Ki = de({
  width: q().int().positive(),
  height: q().int().positive()
}), _s = Re([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Yi = de({
  request: Cn,
  batchId: F().min(1).optional(),
  variantId: F().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: xe().optional()
}), sa = de({
  jobId: F().min(1),
  providerId: ka,
  modelName: F().min(1),
  assetUri: F().min(1),
  thumbnailUri: F().min(1).optional(),
  mimeType: F().min(1),
  mediaKind: Re(["video", "image", "generated"]),
  seed: q().int(),
  latencyMs: q().finite().nonnegative(),
  costEstimateUsd: q().finite().nonnegative(),
  resolution: Ki,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: xe(),
  executionMode: _s,
  warnings: le(F()).default([]),
  completedAt: F().min(1)
});
function ca() {
  return globalThis;
}
class Zi {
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
function Oa(t) {
  const e = new Zi();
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
function Na(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const a = Math.max(0, Math.floor(t));
  if (a === 0)
    return Promise.resolve();
  const i = ca(), o = i.setTimeout;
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
function st(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function _t(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return st(a) % 9e5 + 1e5;
}
function Ye(t, e) {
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
function Ss(t) {
  return `${t.width}x${t.height}`;
}
function ws(t, e, n) {
  const a = new Zi();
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
    const h = ca().setTimeout;
    typeof h == "function" && Number.isFinite(e) && e > 0 && (r = h(d, e));
  }
  const u = () => {
    r !== void 0 && (ca().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", c), s = void 0;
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
function vn(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return Ee(t, a);
}
function ti(t, e) {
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
  const i = Ni(n);
  return i ? e.length > 0 && !ia(n, e) ? {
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
class dn {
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
    this.manifest = ht({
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
    const o = ti(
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
        const c = Math.max(0, this.nowFn() - n), d = vn(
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
    const a = Yi.parse(e);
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
    const o = ti(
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
        const b = vn(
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
      const f = sa.parse(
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
      if (ze(m))
        throw new W(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), h = vn(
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
    }), this.mockLatencyMs > 0 && await Na(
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
    const i = _t(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = st(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Ye(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + st(o) % 750;
    return sa.parse({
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
    const a = Cn.parse(e);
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
    }, s = Oa(n), c = {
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
      if (c.status === "cancelled" || ze(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = vn(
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
function un(t, e) {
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
function Fe(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function ft(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const Es = {
  connectorId: Ke.veo,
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
  fallbackConnectorId: Ke.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class Ts extends dn {
  constructor(e = {}) {
    super(Es, e);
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
    const i = un(e.bodyText, this.displayName), o = ft(i, ["seed"]) ?? _t("veo", n), r = Fe(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${st(`${n.prompt}|${o}`).toString(16)}`, s = Fe(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Fe(i, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: ft(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ye(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const As = {
  connectorId: Ke.kling,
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
  fallbackConnectorId: Ke.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class Cs extends dn {
  constructor(e = {}) {
    super(As, e);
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
    const i = un(e.bodyText, this.displayName), o = ft(i, ["seed"]) ?? _t("kling", n), r = Fe(i, ["task_id", "jobId", "id"]) ?? `kling_${st(`${n.prompt}|${o}`).toString(16)}`, s = Fe(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Fe(i, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: ft(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ye(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Rs = {
  connectorId: Ke.runway,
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
  fallbackConnectorId: Ke.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class Os extends dn {
  constructor(e = {}) {
    super(Rs, e);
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
    const i = un(e.bodyText, this.displayName), o = ft(i, ["seed"]) ?? _t("runway", n), r = Fe(i, ["id", "taskId", "jobId"]) ?? `runway_${st(`${n.prompt}|${o}`).toString(16)}`, s = Fe(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Fe(i, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: ft(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ye(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Ns = {
  connectorId: Ke.flux,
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
  fallbackConnectorId: Ke.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class $s extends dn {
  constructor(e = {}) {
    super(Ns, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ye(e.aspectRatio, "flux");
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
    const i = un(e.bodyText, this.displayName), o = ft(i, ["seed"]) ?? _t("flux", n), r = Fe(i, ["id", "jobId"]) ?? `flux_${st(`${n.prompt}|${o}`).toString(16)}`, s = Fe(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Fe(i, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: ft(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Ye(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Ps = {
  connectorId: Ke.comfyui,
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
  fallbackConnectorId: Ke.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class Ds extends dn {
  constructor(e = {}) {
    super(Ps, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Ye(e.aspectRatio, "comfyui");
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
          seed: _t("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = un(e.bodyText, this.displayName), o = ft(i, ["seed"]) ?? _t("comfyui", n), r = Fe(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${st(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Fe(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, d = Fe(i, ["thumbnailUri", "previewUri"]);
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
      resolution: Ye(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class Ls {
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
    }), this.manifest = ht({
      id: Ke.mock,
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
    const a = Yi.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await Na(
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
    const r = _t(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = st(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + st(s) % 420);
    return sa.parse({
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
      resolution: Ye(a.request.aspectRatio, "mock"),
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
    const a = Cn.parse(e);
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
    }, r = Oa(n), s = {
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
      if (s.status === "cancelled" || ze(d) && d.code === "ABORTED") {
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
function Fs(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new Ts({ ...e, ...t.veo }),
    kling: new Cs({ ...e, ...t.kling }),
    runway: new Os({ ...e, ...t.runway }),
    flux: new $s({ ...e, ...t.flux }),
    comfyui: new Ds({ ...e, ...t.comfyui }),
    mock: new Ls({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function hd(t, e = {}) {
  const n = Fs(e);
  for (const a of Object.values(n))
    t.register(a);
  return n;
}
const Us = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class ni {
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
const Bs = /* @__PURE__ */ new Set([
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
]), zs = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function Vs(t) {
  if (!ze(t) || Bs.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && zs.has(n));
  }
  return !1;
}
function ai(t) {
  return Math.round(t * 1e4) / 1e4;
}
const js = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class pd {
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
      ...Ke,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new ni(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...Us,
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
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? js[e] ?? 2, r = new ni(o);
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
    const n = Cn.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = Oa(e.signal), d = c.controller;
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
        const _ = String(g).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${i}_${f}_${_}`,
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
      )).map((M, y) => {
        if (M.status === "fulfilled")
          return M.value;
        const D = l[y], N = Ee(
          M.reason instanceof Error ? M.reason.message : String(M.reason)
        );
        return {
          variant: {
            id: D.variantId,
            batchId: i,
            providerId: D.providerId,
            modelName: `${D.providerId}-unknown`,
            status: "failed",
            error: N,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: D.providerId,
          connectorId: this.connectorIdMap[D.providerId],
          isMock: D.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Ye(
            n.aspectRatio,
            D.providerId
          ),
          durationSeconds: n.durationSeconds,
          fps: n.fps,
          attempts: 1,
          errorCode: "INVOCATION_FAILED",
          warnings: [],
          remediationHints: []
        };
      }), g = Math.max(0, this.nowFn() - r);
      let _ = 0, w = 0, p = 0, k = 0, C = 0, $ = 0;
      const I = /* @__PURE__ */ new Map();
      for (const M of b) {
        const y = I.get(M.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        y.total += 1, y.latencySum += M.variant.latencyMs ?? 0;
        const D = M.variant.costEstimateUsd ?? 0;
        y.costSum += D, $ += D, M.variant.status === "succeeded" ? (_ += 1, y.succeeded += 1, M.isMock ? (k += 1, y.mockCount += 1) : C += 1) : M.variant.status === "cancelled" ? (p += 1, y.cancelled += 1) : (w += 1, y.failed += 1), I.set(M.providerId, y);
      }
      const A = {};
      for (const [M, y] of I.entries())
        A[M] = Object.freeze({
          providerId: M,
          total: y.total,
          succeeded: y.succeeded,
          failed: y.failed,
          cancelled: y.cancelled,
          avgLatencyMs: y.total > 0 ? Math.round(y.latencySum / y.total) : 0,
          estimatedCostUsd: ai(y.costSum),
          mockCount: y.mockCount
        });
      const S = Hs(
        _,
        w,
        p,
        d.signal.aborted
      ), R = _o.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: b.map((M) => M.variant),
        status: S,
        createdAt: o
      }), P = Object.freeze({
        totalDurationMs: g,
        totalEstimatedCostUsd: ai($),
        succeededCount: _,
        failedCount: w,
        cancelledCount: p,
        mockCount: k,
        liveCount: C,
        perProvider: Object.freeze(A)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: S,
        totalDurationMs: g,
        totalEstimatedCostUsd: P.totalEstimatedCostUsd,
        succeededCount: _,
        failedCount: w,
        cancelledCount: p,
        mockCount: k,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: R,
        results: Object.freeze(b),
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
    } = e, l = a.providerId, h = this.connectorIdMap[l], f = this.resolveAdapter(l), b = f?.modelName ?? `${l}-default`, g = !!(r || f?.isMock || f?.manifest.isMock || l === "mock"), _ = Ye(
      i.aspectRatio,
      l
    ), w = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: a.variantId,
      providerId: l,
      modelName: b,
      timestamp: new Date(w).toISOString()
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
        resolution: _,
        request: i,
        attempts: 0,
        emit: m
      });
    const k = this.getProviderSemaphore(l);
    let C = !1, $ = !1;
    try {
      await k.acquire(u, p), C = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, p), $ = !0);
      const I = Math.max(1, 1 + Math.floor(d.maxRetries));
      let A = 0, S;
      for (; A < I; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            connectorId: h,
            modelName: b,
            createdAt: o,
            latencyMs: Math.max(0, this.nowFn() - w),
            resolution: _,
            request: i,
            attempts: A,
            emit: m
          });
        A += 1;
        const N = this.nowFn(), x = g ? 0 : f?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          modelName: b,
          attempt: A,
          isMock: g,
          timestamp: new Date(N).toISOString()
        });
        try {
          const T = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, v = await this.invokeSingleProvider({
            providerId: l,
            connectorId: h,
            adapter: f,
            input: T,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (L) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: l,
                progress: L.progress,
                ...L.stage ? { stage: L.stage } : {},
                ...L.message ? { message: L.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - w),
                ...x !== void 0 ? { estimatedCostUsd: x } : {},
                isMock: L.isMock ?? g,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), E = Math.max(
            v.output.latencyMs,
            this.nowFn() - w
          ), O = v.isMock || v.output.isMock, U = {
            id: a.variantId,
            batchId: n,
            providerId: l,
            modelName: v.output.modelName,
            status: "succeeded",
            seed: v.output.seed,
            costEstimateUsd: v.output.costEstimateUsd,
            latencyMs: E,
            assetUri: v.output.assetUri,
            ...v.output.thumbnailUri ? { thumbnailUri: v.output.thumbnailUri } : {},
            createdAt: o,
            completedAt: v.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            modelName: U.modelName,
            latencyMs: E,
            costEstimateUsd: v.output.costEstimateUsd,
            seed: v.output.seed,
            isMock: O,
            fallbackUsed: v.fallbackUsed,
            assetUri: v.output.assetUri,
            attempts: A,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: U,
            providerId: l,
            connectorId: v.executedConnectorId,
            isMock: O,
            executionMode: v.output.executionMode,
            fallbackUsed: v.fallbackUsed,
            fallbackStrategyUsed: v.fallbackStrategyUsed,
            ...v.fallbackReason ? { fallbackReason: v.fallbackReason } : {},
            resolution: v.output.resolution,
            durationSeconds: v.output.durationSeconds,
            fps: v.output.fps,
            attempts: A,
            warnings: Object.freeze([
              ...v.warnings,
              ...v.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (T) {
          if (S = T, u.aborted || ze(T) && T.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: h,
              modelName: b,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - w),
              resolution: _,
              request: i,
              attempts: A,
              emit: m
            });
          if (!(A < I && Vs(T)))
            break;
          const E = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, A - 1)
            )
          ), O = Ee(
            T instanceof Error ? T.message : String(T)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            attempt: A,
            maxRetries: d.maxRetries,
            delayMs: E,
            reason: O,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await Na(E, u, p);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: h,
              modelName: b,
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
      const R = Math.max(0, this.nowFn() - w), P = ze(S) ? S.code : "INVOCATION_FAILED", M = Ee(
        S instanceof Error ? S.message : String(S)
      ), y = ze(S) ? [...S.remediationHints] : [], D = {
        id: a.variantId,
        batchId: n,
        providerId: l,
        modelName: b,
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
        providerId: l,
        modelName: b,
        latencyMs: R,
        errorCode: P,
        error: M,
        attempts: A,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: D,
        providerId: l,
        connectorId: h,
        isMock: g,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: _,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: A,
        errorCode: P,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(y)
      });
    } catch (I) {
      if (u.aborted || ze(I) && I.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          connectorId: h,
          modelName: b,
          isMock: g,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - w),
          resolution: _,
          request: i,
          attempts: 0,
          emit: m
        });
      throw I;
    } finally {
      $ && this.globalSemaphore && this.globalSemaphore.release(), C && k.release();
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
    const m = `direct_${a}_${this.nowFn()}`, l = ws(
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
function Hs(t, e, n, a) {
  return a && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const Ji = de({
  takeId: F().min(1),
  batchId: F().min(1),
  variantId: F().min(1),
  providerId: ka,
  modelName: F().min(1),
  label: F().min(1),
  prompt: F().min(1),
  seed: q().int().nullable(),
  latencyMs: q().finite().nonnegative().nullable(),
  costEstimateUsd: q().finite().nonnegative().nullable(),
  resolution: Ki,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: xe(),
  assetUri: F().min(1).optional(),
  thumbnailUri: F().min(1).optional(),
  mimeType: F().min(1).optional(),
  score: q().min(0).max(1).optional(),
  createdAt: F().min(1)
});
function Gs(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Ye(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return Ji.parse({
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
function gd(t, e, n = {}) {
  return Gs(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function bd(t) {
  const e = Ji.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = be(
    ne(0, e.fps),
    Qt(e.durationSeconds, e.fps)
  );
  return So.parse({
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
        resolution: Ss(e.resolution),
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
class dt extends Error {
  code = "SSRF_HOST_BLOCKED";
  status = 403;
  statusCode = 403;
  blockedUrl;
  constructor(e, n) {
    super(e), this.name = "FalSsrfBlockedError", this.blockedUrl = n;
  }
}
const Ws = /^\d{1,3}(?:\.\d{1,3}){3}$/, Xs = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
function qs(t) {
  const e = t.toLowerCase().replace(/\.$/, "");
  return !!(e.startsWith("[") || e.includes(":") || Ws.test(e) || /^0x[0-9a-f]+$/i.test(e) || /^\d+$/.test(e) || e === "localhost" || e.endsWith(".localhost") || e.endsWith(".local"));
}
function Ks() {
  return globalThis;
}
function Ys(t, e) {
  if (typeof t != "string" || t.trim().length === 0)
    throw new dt(
      `SSRF_HOST_BLOCKED: empty ${e} URL`,
      String(t ?? "")
    );
  if (/[\u0000-\u0020\u007f-\u009f\s]/.test(t))
    throw new dt(
      `SSRF_HOST_BLOCKED: ${e} URL contains whitespace or control characters`,
      t
    );
  const n = Ks().URL;
  if (typeof n != "function")
    throw new dt(
      `SSRF_HOST_BLOCKED: URL parser unavailable for ${e}`,
      t
    );
  let a;
  try {
    a = new n(t);
  } catch {
    throw new dt(
      `SSRF_HOST_BLOCKED: malformed ${e} URL`,
      t
    );
  }
  if (a.protocol !== "https:")
    throw new dt(
      `SSRF_HOST_BLOCKED: ${e} URL must use strict https: protocol (received "${a.protocol}")`,
      t
    );
  if (a.username.length > 0 || a.password.length > 0)
    throw new dt(
      `SSRF_HOST_BLOCKED: ${e} URL must not embed credentials`,
      t
    );
  if (a.port !== "" && a.port !== "443")
    throw new dt(
      `SSRF_HOST_BLOCKED: ${e} URL must use default HTTPS port 443 (received port "${a.port}")`,
      t
    );
  if (qs(a.hostname))
    throw new dt(
      `SSRF_HOST_BLOCKED: IP literal or loopback/private host "${a.hostname}" is strictly forbidden`,
      t
    );
  return a;
}
function Zs(t) {
  const n = Ys(t, "fal media reference").hostname.replace(/\.$/, "").split(".");
  if (!/^https:\/\/[^/?#@\\]+(?=[/?#]|$)/i.test(t) || t.includes("\\") || n.length < 2 || n.some((a) => !Xs.test(a)))
    throw new dt("SSRF_HOST_BLOCKED: invalid fal media reference URL", t);
  return t;
}
const Ot = F().transform(Zs), la = de({
  prompt: F().refine((t) => t.trim().length > 0, "must not be blank"),
  resolution: wo.optional(),
  audio: xe().optional(),
  enable_safety_checker: xe().optional()
}), Qi = q().finite().transform(Eo).optional(), ii = la.extend({
  duration: Qi,
  aspect_ratio: To.optional()
}), Xn = {
  reference_image_urls: le(Ot).max(50).optional(),
  reference_video_urls: le(Ot).max(10).optional(),
  reference_audio_urls: le(Ot).max(10).optional()
};
ii.extend({
  start_image_url: Ot.optional(),
  end_image_url: Ot.optional()
}), ii.extend(Xn), la.extend({
  ...Xn,
  video_url: Ot
}), la.extend({
  video_url: Ot,
  reference_video_urls: Xn.reference_video_urls,
  duration: Qi
});
de({
  endpoint_id: F(),
  kind: F().nullish(),
  metadata: de({
    display_name: F(),
    category: Ao,
    description: F().nullish(),
    status: F().nullish(),
    tags: le(F()).nullish(),
    thumbnail_url: F().nullish(),
    model_url: F().nullish(),
    license_type: F().nullish(),
    kind: F().nullish()
  })
});
de({
  models: le(Ei()),
  next_cursor: F().min(1).max(2048).nullish(),
  has_more: xe().optional()
});
de({
  endpoint_id: F(),
  unit_price: q().finite().nonnegative().nullish(),
  unit: F().nullish(),
  currency: F()
});
de({ prices: le(Ei()) });
const eo = "builtin.local-tts", Js = "Samantha", Qs = "Tingting", ec = Re([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), to = cn([qe(1), qe(2)]);
de({
  text: F().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: _a,
  outputPath: F().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: Mi.default(48e3),
  channels: to.default(2)
});
de({
  outputPath: F().min(1),
  sampleRateHz: Mi,
  channels: to,
  durationSeconds: q().finite().positive(),
  rmsDb: q().finite(),
  tier: xi,
  connectorId: F().min(1),
  synthesisBackend: ec,
  isMock: qe(!1),
  voiceProfileId: F().min(1),
  voiceName: F().min(1),
  warnings: le(F()).default([])
});
function tc(t) {
  return t.trim().toLowerCase().startsWith("zh") ? Qs : Js;
}
function vd(t = {}) {
  const e = t.language ?? "en-US", n = tc(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = _a.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? eo,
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
function yd(t) {
  return Object.freeze(_a.parse(t));
}
const nc = -14, ac = -1, ic = 11;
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
  normalization_type: F().min(1).optional()
});
function Md(t = nc, e = {}) {
  const n = Co.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? ac,
    loudnessRangeLu: e.loudnessRangeLu ?? ic,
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
const oc = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class xd {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? eo;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = ht({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...oc],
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
const rc = 5, no = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), sc = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, cc = /^(?:javascript|vbscript):/i, lc = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function oi() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function $a(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || cc.test(e) ? !1 : e.startsWith("data:") ? lc.test(e) : e.startsWith("/") ? e.length > 1 : sc.test(e);
}
function dc(t) {
  return no.has(t);
}
class ao extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function uc(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function yn(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function Pa(t, e, n = {}, a = {}) {
  const i = oi(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? rc, c = o ? t.map((w) => Ro.parse(w)) : t.map((w) => ({
    ...w,
    canonicalTraitTokens: w.canonicalTraitTokens ?? [],
    referenceUris: w.referenceUris ?? []
  })), d = o ? e.map((w) => Oo.parse(w)) : [...e], u = [], m = [];
  for (const w of d)
    w.enabled ? uc(w, n) || m.push(w.id) : u.push(w.id);
  const l = No(
    c,
    d,
    n
  ), h = [], f = [];
  for (const w of l.warnings)
    w.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...w }));
  for (const w of l.effectiveLocks) {
    const { lock: p, asset: k, assetId: C } = w;
    if (!k) {
      h.push(
        yn(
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
    if (no.has(k.kind)) {
      if (k.referenceUris.filter($a).length === 0) {
        const I = p.strength === "strict" && r ? "error" : "warning", A = yn(
          "ASSET_REFERENCE_MISSING",
          I,
          p.id,
          k.id,
          p.scope,
          `Visual asset '${k.id}' (${k.kind}) has no usable referenceUris for ${p.strength} ConsistencyLock '${p.id}'.`
        );
        I === "error" ? h.push(A) : f.push(A);
      }
      continue;
    }
    if (k.kind === "brand_palette" && (!k.brandHexColors || k.brandHexColors.length === 0)) {
      const $ = p.strength === "strict" ? "error" : "warning", I = yn(
        "ASSET_REFERENCE_MISSING",
        $,
        p.id,
        k.id,
        p.scope,
        `Brand palette asset '${k.id}' has no brandHexColors defined for ${p.strength} ConsistencyLock '${p.id}'.`
      );
      $ === "error" ? h.push(I) : f.push(I);
      continue;
    }
    if (k.kind === "lut_preset" && !k.lutId) {
      const $ = p.strength === "strict" ? "error" : "warning", I = yn(
        "ASSET_REFERENCE_MISSING",
        $,
        p.id,
        k.id,
        p.scope,
        `LUT preset asset '${k.id}' is missing lutId for ${p.strength} ConsistencyLock '${p.id}'.`
      );
      $ === "error" ? h.push(I) : f.push(I);
    }
  }
  const b = Object.freeze(
    l.effectiveLocks.map(
      (w) => Object.freeze({
        assetId: w.assetId,
        lock: en(w.lock),
        asset: w.asset ? en(w.asset) : null,
        effectiveScope: w.effectiveScope,
        overriddenLockIds: Object.freeze([...w.overriddenLockIds])
      })
    )
  ), g = Math.max(0, oi() - i), _ = Object.freeze([...h, ...f]);
  return Object.freeze({
    target: en(l.target),
    effectiveLocks: b,
    valid: h.length === 0,
    errors: Object.freeze(h),
    warnings: Object.freeze(f),
    issues: _,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: g,
    budgetMs: s,
    withinLatencyBudget: g <= s
  });
}
const mc = Re([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), fc = de({
  code: mc,
  message: F().min(1),
  lockIds: le(F().min(1)),
  assetIds: le(F().min(1)).optional(),
  providerId: F().min(1).optional()
}), hc = de({
  lutId: F().min(1).optional(),
  brandHexColors: le(F().min(1)).optional()
});
de({
  appliedLockIds: le(F().min(1)),
  visualReferenceLockIds: le(F().min(1)).optional(),
  canonicalTraitTokens: le(F().min(1)),
  promptConstraintBlock: F(),
  primaryReferenceUris: le(F().min(1)),
  seedAnchor: q().int().optional(),
  framingAnchor: ki.optional(),
  paletteLutRef: hc.optional(),
  tier: xi,
  warnings: le(fc)
});
const da = {
  project: 1,
  track: 2,
  clip: 3
}, ri = {
  guided: 1,
  strict: 2
};
function pc(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = da[n.effectiveScope] - da[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = ri[n.lock.strength] - ri[e.lock.strength];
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
function Nt(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function gc(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function bc(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function vc(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function io(t, e = {}) {
  const n = bc(t) ? t : Pa(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const M = vc(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new ao(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((y) => y.message).join("; ")}`,
      M
    );
  }
  const a = e.tier ?? "builtin_baseline", i = pc(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const M of n.issues)
    l.push(
      Nt({
        code: M.code,
        message: M.message,
        lockIds: [M.lockId],
        assetIds: [M.assetId]
      })
    );
  let h;
  const f = [];
  let b;
  const g = [];
  let _;
  const w = [], p = /* @__PURE__ */ new Set();
  let k = 0;
  for (const M of i) {
    const { lock: y, asset: D } = M;
    if (!D)
      continue;
    o.push(y.id);
    const N = D.referenceUris.map((v) => v.trim()).filter($a);
    (dc(D.kind) || N.length > 0) && r.push(y.id), s.push(
      `${D.name} (${D.kind}, ${y.strength}, w=${y.weight.toFixed(2)})`
    );
    const x = (y.strength === "strict" ? 2 : 1) * Math.max(0, y.weight), T = da[M.effectiveScope];
    for (const v of D.canonicalTraitTokens) {
      const E = v.trim();
      if (E.length === 0)
        continue;
      const O = E.toLowerCase(), U = c.get(O);
      U ? (x > U.score || x === U.score && T > U.scopeRank) && (U.token = E, U.score = x, U.scopeRank = T) : (c.set(O, {
        token: E,
        score: x,
        scopeRank: T,
        order: k
      }), k += 1);
    }
    if (N.length > 0) {
      d.push(N[0]);
      for (let v = 1; v < N.length; v += 1)
        u.push(N[v]);
    }
    if (typeof D.seedAnchor == "number" && Number.isInteger(D.seedAnchor) && (f.push({
      lockId: y.id,
      assetId: D.id,
      value: D.seedAnchor
    }), h === void 0 && (h = D.seedAnchor)), D.framingAnchor !== void 0 && (g.push({
      lockId: y.id,
      assetId: D.id,
      value: D.framingAnchor
    }), b === void 0 && (b = D.framingAnchor)), D.lutId !== void 0 && _ === void 0 && (_ = D.lutId), D.brandHexColors)
      for (const v of D.brandHexColors) {
        const E = v.trim().toUpperCase();
        E.length > 0 && !p.has(E) && (p.add(E), w.push(E));
      }
  }
  const C = new Set(f.map((M) => M.value));
  C.size > 1 && h !== void 0 && l.push(
    Nt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...C].join(", ")}); selected highest-priority seedAnchor ${h}.`,
      lockIds: f.map((M) => M.lockId),
      assetIds: f.map((M) => M.assetId)
    })
  );
  const $ = new Set(g.map((M) => M.value));
  $.size > 1 && b !== void 0 && l.push(
    Nt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...$].join(", ")}); selected highest-priority framingAnchor '${b}'.`,
      lockIds: g.map((M) => M.lockId),
      assetIds: g.map((M) => M.assetId)
    })
  );
  const I = [];
  for (const M of [...d, ...u])
    m.has(M) || (m.add(M), I.push(M));
  const A = [...c.values()].sort((M, y) => y.score !== M.score ? y.score - M.score : y.scopeRank !== M.scopeRank ? y.scopeRank - M.scopeRank : M.order - y.order).map((M) => M.token), S = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? A.slice(0, e.maxTraitTokens) : A, R = _ !== void 0 || w.length > 0 ? Object.freeze({
    ..._ !== void 0 ? { lutId: _ } : {},
    ...w.length > 0 ? { brandHexColors: Object.freeze(w) } : {}
  }) : void 0, P = gc({
    assetSummaries: s,
    canonicalTraitTokens: S,
    framingAnchor: b,
    paletteLutRef: R,
    seedAnchor: h
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(S),
    promptConstraintBlock: P,
    primaryReferenceUris: Object.freeze(I),
    ...h !== void 0 ? { seedAnchor: h } : {},
    ...b !== void 0 ? { framingAnchor: b } : {},
    ...R !== void 0 ? { paletteLutRef: R } : {},
    tier: a,
    warnings: Object.freeze(l)
  });
}
function yc(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(Nt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    Nt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, h = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && r.push(
      Nt({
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
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: en(t.paletteLutRef) } : {},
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
    Nt({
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: en(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(r)
  });
}
const Mc = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), xc = "builtin.ovs.consistency.reference-pack", kc = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class Ic {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = ht({
      id: e.id ?? xc,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Mc],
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
    const a = Pa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = io(a, {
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
function _c(t, e) {
  for (const n of e)
    if (kc.test(n.mcpToolName))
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
function Sc(t) {
  if (t.headlessOnly !== !0)
    throw new W(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = Mr.parse(t);
    _c(e.id, e.toolBindings);
  }
}
function wc(t) {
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
function ua(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function oo(t) {
  return ua(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function Ec(t, e) {
  const n = oo(e) ? e.structuredContent : e;
  if (!ua(n))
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
      typeof f == "string" && $a(f) && !r.has(f.trim()) && (r.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    r.has(f) || (r.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = ki.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
  let h = t.paletteLutRef;
  if (ua(n.paletteLutRef)) {
    const f = n.paletteLutRef, b = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, g = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (_) => typeof _ == "string" && _.trim().length > 0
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
class kd {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Or(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new Ic(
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
    return Fn(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await Fn(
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
      notice: tn
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: tn,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = Pa(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new ao(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? wc(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await Fn(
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
    if (Sc(r.manifest), o.tier === "builtin_baseline") {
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
        notice: o.notice ?? tn,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = io(n, {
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
      if (oo(d.output) && d.output.isError)
        throw new W(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${o.selectedConnectorId}' returned isError=true`,
          { connectorId: o.selectedConnectorId, retryable: !0 }
        );
      const u = Ec(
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
      if (ze(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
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
    const o = await this.compile(e), r = yc(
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
const Tc = /* @__PURE__ */ new Set([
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
function Be(t) {
  return JSON.parse(JSON.stringify(t));
}
function Wt(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function $t(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: Wt(t.startTime),
    duration: Wt(t.duration)
  };
}
function Ac(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (Tc.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const a = n[1], i = Number.parseInt(a.slice(0, 2), 16), o = Number.parseInt(a.slice(2, 4), 16), r = Number.parseInt(a.slice(4, 6), 16);
  return i > 210 && o > 210 && r > 210 ? "WHITE" : i < 45 && o < 45 && r < 45 ? "BLACK" : i >= 200 && o >= 160 && r < 100 ? "YELLOW" : i >= 200 && o >= 90 && o < 160 && r < 90 ? "ORANGE" : i >= 180 && o < 110 && r < 110 ? "RED" : i >= 180 && r >= 160 && o < 130 ? "MAGENTA" : r >= 160 && i >= 120 && o < 160 ? "PURPLE" : o >= 160 && r >= 160 && i < 140 ? "CYAN" : o >= 150 && i < 140 && r < 160 ? "GREEN" : r >= 160 && i < 120 ? "BLUE" : "PINK";
}
function si(t, e) {
  const n = t.availableRange ? $t(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = Be(t.metadata)), t.kind === "missing" ? {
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
function ro(t) {
  const e = t.duration ?? ne(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = Be(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: Ac(t.color),
    marked_range: $t(be(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function Cc(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: $t(
      be(t.time, ne(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: Be(t)
      }
    }
  };
}
function Rc(t, e) {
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
function Oc(t) {
  return t === "audio" ? "Audio" : "Video";
}
function Nc(t, e, n, a, i) {
  const o = si(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((h) => Be(h)) : t.takes.filter((h) => h.id === t.activeTakeId).map((h) => Be(h));
  for (const h of s)
    r[h.id] = si(h.mediaRef, h.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = Rc(c, n), u = [];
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
      m.push(ro(h));
    for (const h of t.beatMarkers)
      m.push(Cc(h));
  }
  const l = {
    clipId: t.id,
    timelineStart: Wt(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((h) => ({
      ...Be(h),
      range: $t(h.range)
    })),
    beatMarkers: t.beatMarkers.map((h) => ({
      ...Be(h),
      time: Wt(h.time)
    }))
  };
  return i && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = Be(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = Be(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: $t(t.sourceRange),
    media_reference: o,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: r,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function $c(t, e, n, a, i, o) {
  const r = t.clips.map((m, l) => ({ clip: m, index: l }));
  r.sort((m, l) => {
    const h = oe(m.clip.timelineStart, l.clip.timelineStart);
    return h !== 0 ? h : m.index - l.index;
  });
  const s = [];
  let c = ne(0, e);
  for (const { clip: m } of r) {
    const l = oe(m.timelineStart, c);
    let h = !1;
    if (l > 0) {
      const b = Ae(m.timelineStart, c);
      b.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: $t(
          be(ne(0, b.rate), b)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: Wt(c)
          }
        }
      });
    } else l < 0 && (h = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      Nc(m, n, a, i, h)
    );
    const f = Pe(
      be(m.timelineStart, m.sourceRange.duration)
    );
    oe(f, c) > 0 && (c = f);
  }
  const d = i.includeMarkers ? t.markers.map((m) => ro(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = Be(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: Oc(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function Id(t, e = {}) {
  const n = Rn.parse(t), a = $o.parse({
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
      $c(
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
    settings: Be(n.settings),
    playhead: Wt(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: Be(n.nodeGraphs),
    luts: d,
    generationBatches: a.includeTakeCandidates ? Be(n.generationBatches) : [],
    exportManifests: Be(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = $t(e.range));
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
function Ze(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ma(t, e, n) {
  if (!Ze(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function Tn(t, e, n, a) {
  if (!Ze(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return a.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const i = ma(
    t.start_time,
    `${e}.start_time`,
    a
  ), o = ma(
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
function ci(t, e, n) {
  if (!Ze(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && Tn(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function li(t, e, n) {
  if (!Ze(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), Tn(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function _d(t) {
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
  if (!Ze(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  }), n.global_start_time !== null && n.global_start_time !== void 0 && ma(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!Ze(c) || c.OTIO_SCHEMA !== "Stack.1")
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
      if (!Ze(u) || u.OTIO_SCHEMA !== "Track.1") {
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
      const h = Ze(u.metadata) ? u.metadata.ovs : void 0;
      if (Ze(h) && h.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, b) => {
        r += 1, li(f, `${l}.markers[${b}]`, e);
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
        if (!Ze(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: g,
            message: `Expected Clip.2 or Gap.1 object at ${g}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, Tn(
            f.source_range,
            `${g}.source_range`,
            !0,
            e
          ), ci(
            f.media_reference,
            `${g}.media_reference`,
            e
          ), Ze(f.media_references))
            for (const [_, w] of Object.entries(f.media_references))
              ci(
                w,
                `${g}.media_references.${_}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((_, w) => {
            r += 1, li(_, `${g}.markers[${w}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (o += 1, Tn(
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
function An(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function j(t, e) {
  return `${t}="${An(e)}"`;
}
function Me(t) {
  const e = Qe(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function Pc(t) {
  const e = Qe(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function Dc(t, e, n) {
  const a = Qe(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${i}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${i}` : t === 1280 && e === 720 ? `FFVideoFormat720p${i}` : `FFVideoFormat${t}x${e}p${i}`;
}
function Lc(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function Fc(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function Uc(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const a = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${a}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${a}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function di(t, e, n) {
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
function nn(t, e, n) {
  const a = Ae(n, e);
  return je(t, a);
}
function qn(t, e, n, a, i, o) {
  const r = [], s = ne(1, i);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = nn(
      n,
      a,
      c.time
    ), m = [
      j("start", Me(u)),
      j("duration", Me(d)),
      j("value", c.name)
    ];
    c.note && m.push(j("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = nn(
      n,
      a,
      c.time
    ), m = [
      j("start", Me(u)),
      j("duration", Me(s)),
      j("value", d),
      j("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Bc(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = ne(0, t.range.startTime.rate), d = [
    j("lane", String(n)),
    j("name", t.id),
    j("offset", Me(e)),
    j("duration", Me(t.range.duration)),
    j("start", Me(c)),
    j("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${d.join(" ")}>`,
    `${i}  <text><text-style ${j("ref", a)}>${An(s)}</text-style></text>`,
    `${i}  <text-style-def ${j("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${j("fontSize", String(o))} ${j("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function Kn(t, e) {
  for (const n of t)
    if (oe(e, n.start) >= 0 && oe(e, n.end) < 0)
      return n;
  return t[0];
}
function zc(t, e) {
  let n = ne(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = Pe(
          be(i.timelineStart, i.sourceRange.duration)
        );
        oe(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = Pe(r.range);
          oe(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Sd(t, e = {}) {
  const n = Rn.parse(t), a = Po.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), i = [], o = n.settings.fps, r = new Map(
    n.nodeGraphs.map((v) => [v.id, v])
  ), s = new Map(
    n.luts.map((v) => [v.id, v])
  ), c = [], d = [], u = [];
  let m = 0, l = 0;
  for (const v of n.tracks) {
    if (v.kind === "take-candidates") {
      m += 1;
      for (const E of v.clips)
        l += Math.max(1, E.takes.length);
      continue;
    }
    for (const E of v.clips)
      for (const O of E.takes)
        (O.status !== "active" || O.id !== E.activeTakeId) && (l += 1);
    v.kind === "video" ? c.push(v) : v.kind === "audio" ? d.push(v) : v.kind === "subtitle" && u.push(v);
  }
  let h = 2;
  const f = "r1", b = /* @__PURE__ */ new Map(), g = (v, E, O) => {
    const U = Uc(
      v.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), L = `${U}|${E ? "V" : ""}${O ? "A" : ""}`, z = b.get(L);
    if (z)
      return z.id;
    const H = `r${h++}`, K = v.mediaRef.availableRange ?? v.sourceRange, X = [
      j("id", H),
      j("name", v.name),
      j("uid", `ovs-${n.id}-${v.id}`),
      j("start", Me(K.startTime)),
      j("duration", Me(K.duration)),
      j("hasVideo", E ? "1" : "0"),
      j("hasAudio", O ? "1" : "0")
    ];
    E && X.push(j("format", f)), O && (X.push(j("audioSources", "1")), X.push(j("audioChannels", "2")), X.push(
      j("audioRate", String(n.settings.sampleRate))
    ));
    const Y = [
      `    <asset ${X.join(" ")}>`,
      `      <media-rep kind="original-media" ${j("src", U)}/>`,
      "    </asset>"
    ].join(`
`);
    return b.set(L, { id: H, xml: Y }), H;
  }, _ = [
    ...c,
    ...d,
    ...u
  ], w = zc(_, o), p = w.value > 0 ? w : ne(Math.max(1, Math.round(o)), o), k = [];
  let C = 0, $ = 0, I = 0, A = 0, S = 0;
  const R = c[0];
  if (R && R.clips.length > 0) {
    const v = [...R.clips].sort(
      (O, U) => oe(O.timelineStart, U.timelineStart)
    );
    let E = ne(0, o);
    for (const O of v) {
      if (oe(O.timelineStart, E) > 0) {
        const z = Ae(O.timelineStart, E);
        z.value > 0 && (C += 1, k.push({
          kind: "gap",
          start: E,
          end: O.timelineStart,
          duration: z,
          mediaStart: ne(0, o),
          attachedLines: []
        }));
      }
      const U = g(O, !0, !1), L = Pe(
        be(O.timelineStart, O.sourceRange.duration)
      );
      $ += 1, k.push({
        kind: "clip",
        start: O.timelineStart,
        end: L,
        duration: O.sourceRange.duration,
        mediaStart: O.sourceRange.startTime,
        clip: O,
        assetId: U,
        attachedLines: []
      }), oe(L, E) > 0 && (E = L);
    }
    if (oe(p, E) > 0) {
      const O = Ae(p, E);
      O.value > 0 && (C += 1, k.push({
        kind: "gap",
        start: E,
        end: p,
        duration: O,
        mediaStart: ne(0, o),
        attachedLines: []
      }));
    }
  } else
    C += 1, k.push({
      kind: "gap",
      start: ne(0, o),
      end: p,
      duration: p,
      mediaStart: ne(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((v, E) => {
    const O = E + 1, U = [...v.clips].sort(
      (L, z) => oe(L.timelineStart, z.timelineStart)
    );
    for (const L of U) {
      const z = g(L, !0, !1);
      $ += 1;
      const H = Kn(k, L.timelineStart), K = nn(
        H.mediaStart,
        H.start,
        L.timelineStart
      ), X = [
        j("ref", z),
        j("lane", String(O)),
        j("offset", Me(K)),
        j("name", L.name),
        j("start", Me(L.sourceRange.startTime)),
        j("duration", Me(L.sourceRange.duration)),
        j("tcFormat", "NDF")
      ];
      (!L.enabled || v.muted) && X.push(j("enabled", "0"));
      const { note: Y, metadataEntries: pe } = di(L, r, s), he = qn(
        L.markers,
        L.beatMarkers,
        L.sourceRange.startTime,
        L.timelineStart,
        o,
        "                "
      );
      A += he.count;
      const ke = [];
      if (Y && ke.push(`                <note>${An(Y)}</note>`), ke.push(...he.lines), pe.length > 0) {
        ke.push("                <metadata>");
        for (const B of pe)
          ke.push(
            `                  <md ${j("key", B.key)} ${j("value", B.value)}/>`
          );
        ke.push("                </metadata>");
      }
      ke.length === 0 ? H.attachedLines.push(`              <asset-clip ${X.join(" ")}/>`) : H.attachedLines.push(
        [
          `              <asset-clip ${X.join(" ")}>`,
          ...ke,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((v, E) => {
    const O = -(E + 1), U = `music.A${E + 1}`, L = [...v.clips].sort(
      (z, H) => oe(z.timelineStart, H.timelineStart)
    );
    for (const z of L) {
      const H = g(z, !1, !0);
      I += 1;
      const K = Kn(k, z.timelineStart), X = nn(
        K.mediaStart,
        K.start,
        z.timelineStart
      ), Y = [
        j("ref", H),
        j("lane", String(O)),
        j("offset", Me(X)),
        j("name", z.name),
        j("start", Me(z.sourceRange.startTime)),
        j("duration", Me(z.sourceRange.duration)),
        j("audioRole", U),
        j("tcFormat", "NDF")
      ];
      (!z.enabled || v.muted) && Y.push(j("enabled", "0"));
      const pe = qn(
        z.markers,
        z.beatMarkers,
        z.sourceRange.startTime,
        z.timelineStart,
        o,
        "                "
      );
      A += pe.count, pe.lines.length === 0 ? K.attachedLines.push(`              <asset-clip ${Y.join(" ")}/>`) : K.attachedLines.push(
        [
          `              <asset-clip ${Y.join(" ")}>`,
          ...pe.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let v = 1;
    const E = Math.max(1, c.length);
    u.forEach((O, U) => {
      if (O.muted) {
        i.push(`Muted subtitle track "${O.id}" omitted from captions.`);
        return;
      }
      const L = E + U;
      for (const z of O.clips)
        if (z.enabled)
          for (const H of z.subtitleCues) {
            S += 1;
            const K = Kn(k, H.range.startTime), X = nn(
              K.mediaStart,
              K.start,
              H.range.startTime
            ), Y = `ts${v++}`;
            K.attachedLines.push(
              Bc(H, X, L, Y, "              ")
            );
          }
    });
  }
  const P = [];
  for (const v of k) {
    if (v.kind === "gap") {
      const K = [
        j("name", "Gap"),
        j("offset", Me(v.start)),
        j("duration", Me(v.duration)),
        j("start", Me(v.mediaStart))
      ];
      v.attachedLines.length === 0 ? P.push(`            <gap ${K.join(" ")}/>`) : P.push(
        [
          `            <gap ${K.join(" ")}>`,
          ...v.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const E = v.clip, O = [
      j("ref", v.assetId),
      j("offset", Me(E.timelineStart)),
      j("name", E.name),
      j("start", Me(E.sourceRange.startTime)),
      j("duration", Me(E.sourceRange.duration)),
      j("tcFormat", "NDF")
    ];
    (!E.enabled || R?.muted) && O.push(j("enabled", "0"));
    const { note: U, metadataEntries: L } = di(E, r, s), z = qn(
      E.markers,
      E.beatMarkers,
      E.sourceRange.startTime,
      E.timelineStart,
      o,
      "              "
    );
    A += z.count;
    const H = [];
    if (U && H.push(`              <note>${An(U)}</note>`), H.push(...v.attachedLines), H.push(...z.lines), L.length > 0) {
      H.push("              <metadata>");
      for (const K of L)
        H.push(
          `                <md ${j("key", K.key)} ${j("value", K.value)}/>`
        );
      H.push("              </metadata>");
    }
    H.length === 0 ? P.push(`            <asset-clip ${O.join(" ")}/>`) : P.push(
      [
        `            <asset-clip ${O.join(" ")}>`,
        ...H,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const y = [
    `    <format ${[
      j("id", f),
      j(
        "name",
        Dc(
          n.settings.width,
          n.settings.height,
          o
        )
      ),
      j("frameDuration", Pc(o)),
      j("width", String(n.settings.width)),
      j("height", String(n.settings.height)),
      j(
        "colorSpace",
        Lc(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...b.values()].map((v) => v.xml)
  ], D = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), N = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, x = [
    j("format", f),
    j("duration", Me(p)),
    j("tcStart", Me(ne(0, o))),
    j("tcFormat", "NDF"),
    j("audioLayout", "stereo"),
    j("audioRate", Fc(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${j("version", a.version)}>`,
      "  <resources>",
      ...y,
      "  </resources>",
      `  <library ${j("location", N)}>`,
      `    <event ${j("name", D)}>`,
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
      resourceCount: 1 + b.size,
      committedVideoClips: $,
      committedAudioClips: I,
      subtitleCues: S,
      gapCount: C,
      markerCount: A,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: l
    },
    warnings: i
  };
}
const Vc = /^(-?\d+)(?:\/([1-9]\d*))?s$/, jc = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Hc(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function so(t, e, n) {
  for (let a = 0; a < t.length; a++)
    if (t[a] === "&" && !jc.test(t.slice(a))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function Gc(t, e, n) {
  const a = {}, i = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let o = "", r = i.exec(t);
  for (; r !== null; ) {
    const d = r[1], u = r[2];
    d in a && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), so(u, `${e}/@${d}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), a[d] = Hc(u), o += r[0], r = i.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = o.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), a;
}
function Yt(t, e, n, a, i, o) {
  if (t === void 0) return;
  const r = Vc.exec(t);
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
function wd(t, e) {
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
    const p = d[1], k = d[2];
    if (k !== void 0)
      k.trim().length > 0 && so(k, `/${i.join("/")}`, n);
    else if (p !== void 0 && !(p.startsWith("<?") || p.startsWith("<!DOCTYPE") || p.startsWith("<!--")))
      if (p.startsWith("</")) {
        const C = p.slice(2, -1).trim(), $ = i.pop();
        $ !== C && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, $ ?? ""].join("/")}`,
          message: `Mismatched closing tag </${C}>; expected </${$ ?? "EOF"}>`
        });
      } else {
        const C = p.endsWith("/>"), $ = p.slice(1, C ? -2 : -1).trim(), I = $.search(/\s/), A = I === -1 ? $ : $.slice(0, I), S = I === -1 ? "" : $.slice(I + 1), R = i[i.length - 1] ?? null, P = `/${[...i, A].join("/")}`, M = Gc(S, P, n), y = {
          tagName: A,
          attrs: M,
          parentTag: R,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: P
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: P,
          message: "FCPXML document must have exactly one root element"
        }), r = y), o.push(y), C || i.push(A);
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
    o.some((k) => k.tagName === p) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${p}`,
      message: `Missing required FCPXML element <${p}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let f = 0, b = 0, g = 0, _ = 0, w = 0;
  for (const p of o) {
    if (p.insideResources && (p.tagName === "format" || p.tagName === "asset" || p.tagName === "effect")) {
      const k = p.attrs.id;
      k ? m.has(k) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${p.path}/@id`,
        message: `Duplicate resource id "${k}" in <resources>`
      }) : (m.add(k), p.tagName === "format" && l.add(k), p.tagName === "asset" && h.add(k)) : n.push({
        code: "MALFORMED_XML",
        path: p.path,
        message: `Resource <${p.tagName}> is missing required id attribute`
      });
    }
    p.parentTag === "spine" && (f += 1), p.tagName === "asset-clip" && (b += 1), p.tagName === "gap" && (g += 1), p.tagName === "marker" && (_ += 1), p.tagName === "caption" && (w += 1), Yt(
      p.attrs.frameDuration,
      "frameDuration",
      p.path,
      !1,
      !0,
      n
    ), Yt(
      p.attrs.duration,
      "duration",
      p.path,
      !1,
      p.tagName === "asset-clip" || p.tagName === "gap" || p.tagName === "caption",
      n
    ), Yt(
      p.attrs.offset,
      "offset",
      p.path,
      !1,
      !1,
      n
    ), Yt(
      p.attrs.start,
      "start",
      p.path,
      !0,
      !1,
      n
    ), Yt(
      p.attrs.tcStart,
      "tcStart",
      p.path,
      !1,
      !1,
      n
    );
    for (const [k, C] of Object.entries(p.attrs))
      (p.insideSpine || p.insideResources) && C.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${p.path}/@${k}`,
        message: `Forbidden take-candidates attribute value "${C}" leaked into FCPXML`
      });
  }
  for (const p of o) {
    if (p.tagName === "asset-clip") {
      const k = p.attrs.ref;
      (!k || !h.has(k)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${p.path}/@ref`,
        message: `<asset-clip ref="${String(k)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (p.tagName === "sequence" || p.tagName === "asset") {
      const k = p.attrs.format;
      k && !l.has(k) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${p.path}/@format`,
        message: `<${p.tagName} format="${k}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const p = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set();
    for (const A of e.tracks)
      if (A.kind !== "take-candidates")
        for (const S of A.clips)
          p.add(S.id), k.add(S.mediaRef.uri);
    const C = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Set();
    for (const A of e.tracks)
      if (A.kind === "take-candidates")
        for (const S of A.clips) {
          p.has(S.id) || C.add(S.id), k.has(S.mediaRef.uri) || $.add(S.mediaRef.uri);
          for (const R of S.takes)
            k.has(R.mediaRef.uri) || $.add(R.mediaRef.uri);
        }
      else
        for (const S of A.clips)
          for (const R of S.takes)
            (R.status !== "active" || R.id !== S.activeTakeId) && !k.has(R.mediaRef.uri) && $.add(R.mediaRef.uri);
    const I = [...$].map(
      (A) => A.startsWith("ovs://") ? A.slice(6) : A
    );
    for (const A of o) {
      if (!A.insideSpine && !A.insideResources) continue;
      const S = A.attrs.uid ?? "", R = A.attrs.src ?? "", P = A.attrs.value ?? "";
      for (const M of C)
        (S.endsWith(`-${M}`) || P === M) && n.push({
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
      spineElementCount: f,
      assetClipCount: b,
      gapCount: g,
      markerCount: _,
      captionCount: w
    }
  };
}
const Wc = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    Ii.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function Xc(t) {
  const n = Si(t).ffmpegXfadeName;
  if (!Wc.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function qc(t) {
  const e = t.match(/(?:^|[/\\_-])fps(\d+(?:\.\d+)?)(?:[/\\]|$)/i);
  if (!e || !e[1]) return null;
  const n = Number(e[1]);
  return !Number.isFinite(n) || n < 1 || n > 120 ? null : n;
}
function Kc(t) {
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
function Yc(t) {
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
function Zc(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function Jc(t) {
  if (t.startsWith("/")) return Gt(t);
  if (!/^file:/i.test(t)) return null;
  const e = /^file:\/\/(?:localhost)?(\/[^?#]*)$/i.exec(t)?.[1];
  if (!e || e.startsWith("//") || /%2f|%5c/i.test(e))
    throw new Error("Invalid or non-local file URL");
  try {
    return Gt(decodeURIComponent(e));
  } catch {
    throw new Error("Malformed local media file URL");
  }
}
function Gt(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function ui(t) {
  const e = Qe(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function Qc(t) {
  const e = Qe(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function we(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function Ut(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function el(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function tl(t, e) {
  const n = t.map((o) => ({
    clip: o,
    start: $e(o.timelineStart, e).value,
    end: je(o.timelineStart, o.sourceRange.duration, e).value
  })).reverse(), a = [...new Set(n.flatMap((o) => [o.start, o.end]))].sort((o, r) => o - r), i = [];
  for (const [o, r] of a.entries()) {
    const s = n.find((d) => d.start <= r && r < d.end);
    if (!s) continue;
    const c = i.at(-1);
    c?.layer === s && c.end === r ? c.end = a[o + 1] : i.push({ layer: s, start: r, end: a[o + 1] });
  }
  return i.map(({ layer: o, start: r, end: s }) => ({
    ...o.clip,
    timelineStart: ne(r, e),
    sourceRange: be(
      je(o.clip.sourceRange.startTime, ne(r - o.start, e)),
      ne(s - r, e)
    ),
    transitionIn: r === o.start ? o.clip.transitionIn : void 0,
    transitionOut: s === o.end ? o.clip.transitionOut : void 0
  }));
}
function nl(t, e, n) {
  let a;
  if (e)
    a = Le(e.duration);
  else {
    let i = ne(0, t.settings.fps);
    for (const o of t.tracks)
      if (!(o.kind === "take-candidates" || !na(o)))
        for (const r of o.clips) {
          if (!r.enabled) continue;
          const s = Pe(
            be(r.timelineStart, r.sourceRange.duration)
          );
          oe(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Le(i) : 1;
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
function al(t, e, n) {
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
function il(t, e) {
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
function Ed(t, e = {}) {
  const n = Rn.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return _i.parse({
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
function Td(t, e, n) {
  const a = Rn.parse(t), i = _i.parse(e), o = Yc(n.outputDir), r = Kc(i.outputFileName), s = Zc(o, r), c = [];
  i.videoCodec === "prores_ks" && i.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${i.container}").`
  ), i.container === "mp4" && i.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: u } = al(
    i,
    n,
    c
  ), m = nl(
    a,
    n.range,
    n.maxDurationSeconds
  ), l = 1 / i.fps, h = we(m, l), f = ui(i.fps), b = Qc(i.fps), g = a.settings.sampleRate, _ = n.mediaPathMap ?? {}, w = n.commercialMotionOverlayMap ?? {}, p = n.syntheticPattern ?? "testsrc2", k = n.allowSyntheticFallback === !1, C = !k && !n.useSilentAudioFallback, $ = Do(a.tracks), [I] = $.videoTracks, A = $.video, S = (k ? $.audio : a.tracks.filter((B) => B.kind === "audio" && na(B)).flatMap((B) => B.clips.filter((ee) => ee.enabled))).sort((B, ee) => oe(B.timelineStart, ee.timelineStart)), R = (B) => {
    if (B.mediaRef.kind === "missing") return null;
    const ee = Object.hasOwn(_, B.mediaRef.uri) ? _[B.mediaRef.uri] : void 0;
    return ee && ee.trim().length > 0 ? Gt(ee.trim()) : k ? null : Jc(B.mediaRef.uri);
  }, P = (B) => {
    const ee = R(B), J = n.storyboardFrameMap?.[B.id], me = !ee && typeof J == "string" && J.trim() !== "";
    return { clip: B, still: me, localPath: me ? Gt(J) : ee };
  }, M = A.filter((B) => !P(B).localPath);
  if (n.allowStoryboardDraft || M.push(...S.filter((B) => !R(B))), k && (M.length || !A.length)) {
    const B = M.map((ee) => ee.name);
    throw Object.assign(new Error(`UNBOUND_MEDIA_CLIPS: ${B.join(", ")}`), {
      code: "UNBOUND_MEDIA_CLIPS",
      unboundClipNames: B,
      unboundClipIds: M.map((ee) => ee.id)
    });
  }
  const D = ($.videoTracks.length > 1 ? tl(A, i.fps) : A.sort((B, ee) => oe(B.timelineStart, ee.timelineStart))).map(P), N = D.some((B) => B.localPath !== null), x = S.map((B) => ({
    clip: B,
    localPath: R(B)
  })), T = x.filter(
    (B) => B.localPath !== null
  ), v = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? v.push("-y") : v.push("-n");
  const E = [], O = [], U = [];
  let L = m, z = !1, H, K, X = 0;
  const Y = [], pe = (B) => {
    const ee = [];
    for (let J = 0; J < T.length; J++) {
      const { clip: me, localPath: Ie } = T[J], te = X;
      X += 1, v.push("-i", Ie), E.push({
        kind: "local-file",
        sourceUri: me.mediaRef.uri,
        resolvedInput: Ie,
        clipId: me.id
      });
      const fe = Math.max(0, Le(me.sourceRange.startTime)), ve = Math.max(l, Le(me.sourceRange.duration)), Oe = fe + ve, Ne = Math.max(
        0,
        Math.round(Le(me.timelineStart) * 1e3)
      ), et = Ne > 0 ? `,adelay=${Ne}|${Ne}` : "", wt = `atrk${J}`;
      Y.push(
        `[${te}:a]atrim=start=${Ut(fe)}:end=${we(Oe, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${et}[${wt}]`
      ), ee.push(`[${wt}]`);
    }
    return ee.length === 1 ? Y.push(
      `${ee[0]}apad=whole_dur=${B},atrim=start=0:end=${B},asetpts=PTS-STARTPTS[aout]`
    ) : Y.push(
      `${ee.join("")}amix=inputs=${ee.length}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=${B},atrim=start=0:end=${B},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (N) {
    const B = [];
    let ee = ne(0, a.settings.fps);
    for (const { clip: V, localPath: ae, still: Z } of D) {
      if (oe(V.timelineStart, ee) > 0) {
        const nt = Ae(V.timelineStart, ee), Et = Math.max(
          1,
          Math.round(Le(nt) * i.fps)
        ), Pt = Et / i.fps, Dt = we(Pt, l), za = `vgap${B.length}`;
        Y.push(
          `color=c=black:s=${i.width}x${i.height}:r=${f}:d=${Dt},trim=start_frame=0:end_frame=${Et},setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${za}]`
        ), B.push({
          label: `[${za}]`,
          durationSec: Pt,
          frames: Et
        });
      }
      const Q = Le(V.sourceRange.startTime), ie = Math.max(
        1,
        Math.round(Le(V.sourceRange.duration) * i.fps)
      ), se = ie / i.fps, re = Z || V.mediaRef.kind === "image";
      ae && !re && Q > 0 && v.push("-ss", Ut(Q));
      const ge = we(se, l), We = ae ?? `${p}=size=${i.width}x${i.height}:rate=${f}:duration=${ge}`;
      ae ? re && v.push("-loop", "1", "-framerate", f, "-t", ge) : (v.push("-f", "lavfi"), z = !0), v.push("-i", We);
      const tt = X;
      X += 1, E.push({
        kind: ae ? "local-file" : "synthetic-video",
        sourceUri: V.mediaRef.uri,
        resolvedInput: We,
        clipId: V.id
      });
      const Ve = `vseg${tt}`;
      Y.push(
        `[${tt}:v]fps=${f}:eof_action=pass,trim=start_frame=0:end_frame=${ie},scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${Ve}]`
      ), B.push({
        label: `[${Ve}]`,
        durationSec: se,
        frames: ie,
        clip: V,
        inputIndex: tt,
        localPath: ae ?? void 0
      });
      const pt = Pe(
        be(V.timelineStart, V.sourceRange.duration)
      );
      oe(pt, ee) > 0 && (ee = pt);
    }
    const J = (V, ae) => !V.clip || !ae.clip ? null : V.clip.transitionOut ?? ae.clip.transitionIn ?? null, me = Math.max(0, B.length - 1), Ie = [], te = [], fe = [];
    for (let V = 0; V < me; V++) {
      const ae = B[V], Z = B[V + 1], Q = J(ae, Z);
      if (Ie.push(Q), Q && ae.clip && Z.clip) {
        const ie = Q.durationSec, se = Math.min(ae.durationSec, Z.durationSec) * 0.5;
        let re = ie, ge = !1;
        re > se + 1e-9 && (re = Math.floor(se * i.fps + 1e-9) / i.fps, ge = !0), re < l - 1e-9 && (re = 0, ge = !0), te.push(re), fe.push(ge);
      } else
        te.push(0), fe.push(!1);
    }
    for (let V = 0; V < B.length; V++) {
      const ae = Math.max(1, B[V].frames), Z = Math.max(0, ae - 1) / i.fps, Q = V > 0 ? te[V - 1] : 0, ie = V < me ? te[V] : 0;
      if (Q + ie > Z + 1e-9)
        if (Z <= 0)
          V > 0 && te[V - 1] > 0 && (te[V - 1] = 0, fe[V - 1] = !0), V < me && te[V] > 0 && (te[V] = 0, fe[V] = !0);
        else {
          const se = Z / (Q + ie);
          V > 0 && te[V - 1] > 0 && (te[V - 1] = Math.floor(te[V - 1] * se * i.fps + 1e-9) / i.fps, fe[V - 1] = !0), V < me && te[V] > 0 && (te[V] = Math.floor(te[V] * se * i.fps + 1e-9) / i.fps, fe[V] = !0);
        }
    }
    for (let V = 0; V < me; V++)
      te[V] > 0 && te[V] < l - 1e-9 && (te[V] = 0, fe[V] = !0);
    const ve = [];
    let Oe = !1, Ne = B[0]?.durationSec ?? L;
    for (let V = 0; V < me; V++) {
      const ae = B[V], Z = B[V + 1], Q = Ie[V], ie = te[V], se = fe[V];
      if (Q && ae.clip && Z.clip && ie >= l - 1e-9) {
        Oe = !0, se && c.push(
          `Clamped transition "${Q.presetId}" between "${ae.clip.id}" and "${Z.clip.id}" from ${Q.durationSec.toFixed(3)}s to ${ie.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const re = Math.max(0, Ne - ie);
        if (!Number.isFinite(re) || re < 0)
          throw new Error(
            `Invalid xfade offset (${String(re)}) between "${ae.clip.id}" and "${Z.clip.id}"`
          );
        const ge = {
          fromClipId: ae.clip.id,
          toClipId: Z.clip.id,
          presetId: Q.presetId,
          ffmpegXfadeName: Xc(Q.presetId),
          requestedDurationSec: Q.durationSec,
          durationSec: Number(ie.toFixed(6)),
          offsetSec: Number(re.toFixed(6)),
          clamped: se
        };
        O.push(ge), ve.push(ge), Ne = Math.max(
          l,
          Ne + Z.durationSec - ie
        );
      } else
        Q && ae.clip && Z.clip && c.push(
          `Clamped transition "${Q.presetId}" between "${ae.clip.id}" and "${Z.clip.id}" from ${Q.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), ve.push(null), Ne += Z.durationSec;
    }
    if (B.length === 1)
      H = B[0].label, L = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(Ne, n.maxDurationSeconds)) : Math.max(l, Ne);
    else if (!Oe)
      Y.push(
        `${B.map((V) => V.label).join("")}concat=n=${B.length}:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[vout]`
      ), H = "[vout]", L = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(Ne, n.maxDurationSeconds)) : Math.max(l, Ne);
    else {
      let V = B[0].label;
      for (let ae = 0; ae < ve.length; ae++) {
        const Z = B[ae + 1].label, ie = ae === ve.length - 1 ? "[vout]" : `[vxf${ae}]`, se = ve[ae];
        se ? Y.push(
          `${V}${Z}xfade=transition=${se.ffmpegXfadeName}:duration=${we(se.durationSec, l)}:offset=${Ut(se.offsetSec)}${ie}`
        ) : Y.push(
          `${V}${Z}concat=n=2:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}${ie}`
        ), V = ie;
      }
      H = "[vout]", L = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(Ne, n.maxDurationSeconds)) : Math.max(l, Ne);
    }
    const et = we(
      L,
      l
    );
    if (Oe && B.length > 1 && x.length === D.length && x.every((V) => V.localPath !== null)) {
      const V = [];
      let ae = 0;
      for (let Q = 0; Q < B.length; Q++) {
        const ie = B[Q], se = `aseg${Q}`;
        if (ie.clip) {
          const re = x[ae];
          ae += 1;
          const ge = Math.max(
            0,
            Le(re.clip.sourceRange.startTime)
          ), We = Math.max(
            0,
            Le(re.clip.sourceRange.duration)
          ), tt = ie.durationSec, Ve = we(tt, l), pt = Math.min(We, tt), nt = `,apad=whole_dur=${Ve},atrim=start=0:end=${Ve},asetpts=PTS-STARTPTS`, Et = Math.max(
            0,
            Le(ie.clip.sourceRange.startTime)
          );
          if (pt <= 1e-9) {
            const Pt = X;
            X += 1;
            const Dt = `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${Ve}`;
            v.push("-f", "lavfi", "-i", Dt), E.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Dt
            }), Y.push(
              `[${Pt}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${se}]`
            );
          } else if (ie.inputIndex !== void 0 && ie.localPath === re.localPath && Math.abs(Et - ge) < 1e-6)
            Y.push(
              `[${ie.inputIndex}:a]atrim=start=0:end=${we(pt, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${nt}[${se}]`
            );
          else {
            const Pt = X;
            X += 1, v.push("-i", re.localPath), E.push({
              kind: "local-file",
              sourceUri: re.clip.mediaRef.uri,
              resolvedInput: re.localPath,
              clipId: re.clip.id
            });
            const Dt = ge + pt;
            Y.push(
              `[${Pt}:a]atrim=start=${Ut(ge)}:end=${we(Dt, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${nt}[${se}]`
            );
          }
        } else {
          const re = X;
          X += 1;
          const ge = we(ie.durationSec, l), We = `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${ge}`;
          v.push("-f", "lavfi", "-i", We), E.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: We
          }), Y.push(
            `[${re}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${se}]`
          );
        }
        V.push(`[${se}]`);
      }
      let Z = V[0];
      for (let Q = 0; Q < ve.length; Q++) {
        const ie = V[Q + 1], re = Q === ve.length - 1 ? "[aout]" : `[axf${Q}]`, ge = ve[Q];
        ge ? Y.push(
          `${Z}${ie}acrossfade=d=${we(ge.durationSec, l)}:c1=tri:c2=tri${re}`
        ) : Y.push(
          `${Z}${ie}concat=n=2:v=0:a=1${re}`
        ), Z = re;
      }
      K = "[aout]";
    } else if (n.embeddedAudioPaths?.size) {
      const V = B.map((Z, Q) => {
        const ie = we(Z.durationSec, l), se = `[embedded${Q}]`, re = `aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS`;
        return Z.localPath && n.embeddedAudioPaths.has(Z.localPath) ? Y.push(
          `[${Z.inputIndex}:a]atrim=duration=${ie},${re},apad=whole_dur=${ie},atrim=duration=${ie}${se}`
        ) : Y.push(`anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${ie},${re}${se}`), se;
      });
      let ae = V[0];
      for (let Z = 0; Z < ve.length; Z++) {
        const Q = `[embedded_join${Z}]`, ie = ve[Z], se = ie ? `acrossfade=d=${we(ie.durationSec, l)}:c1=tri:c2=tri` : "concat=n=2:v=0:a=1";
        Y.push(`${ae}${V[Z + 1]}${se}${Q}`), ae = Q;
      }
      if (T.length) {
        const Z = pe(et);
        Y.push(`${ae}${Z}amix=inputs=2:duration=longest:normalize=0[audio_mix]`), K = "[audio_mix]";
      } else
        K = ae;
    } else if (T.length > 0)
      K = pe(et);
    else if (Oe && B.length > 1) {
      const V = [];
      for (let Z = 0; Z < B.length; Z++) {
        const Q = B[Z], ie = `aseg${Z}`;
        z = !0;
        const se = X;
        X += 1;
        const re = we(Q.durationSec, l), ge = C && S.length > 0 && Q.clip ? `sine=frequency=${440 + Z * 110}:sample_rate=${g}:duration=${re}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${re}`;
        v.push("-f", "lavfi", "-i", ge), E.push({
          kind: "synthetic-audio",
          sourceUri: Q.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: ge
        }), Y.push(
          `[${se}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ie}]`
        ), V.push(`[${ie}]`);
      }
      let ae = V[0];
      for (let Z = 0; Z < ve.length; Z++) {
        const Q = V[Z + 1], se = Z === ve.length - 1 ? "[aout]" : `[axf${Z}]`, re = ve[Z];
        re ? Y.push(
          `${ae}${Q}acrossfade=d=${we(re.durationSec, l)}:c1=tri:c2=tri${se}`
        ) : Y.push(
          `${ae}${Q}concat=n=2:v=0:a=1${se}`
        ), ae = se;
      }
      K = "[aout]";
    } else {
      z = !0;
      const V = X;
      X += 1;
      const ae = C && S.length > 0 ? `sine=frequency=440:sample_rate=${g}:duration=${et}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${et}`;
      v.push("-f", "lavfi", "-i", ae), E.push({
        kind: "synthetic-audio",
        sourceUri: S[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: ae
      }), K = `${V}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    z = !0;
    const B = `${p}=size=${i.width}x${i.height}:rate=${f}:duration=${h}`;
    if (v.push("-f", "lavfi", "-i", B), X += 1, E.push({
      kind: "synthetic-video",
      sourceUri: A[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: B
    }), T.length > 0)
      K = pe(h);
    else {
      const ee = X;
      X += 1;
      const J = C && S.length > 0 ? `sine=frequency=440:sample_rate=${g}:duration=${h}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${h}`;
      v.push("-f", "lavfi", "-i", J), E.push({
        kind: "synthetic-audio",
        sourceUri: S[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: J
      }), K = `${ee}:a:0`;
    }
    u === "straight" ? (Y.push(`[0:v]format=${d}[vout]`), H = "[vout]") : H = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${p}" fallback.`
    );
  }
  const he = [];
  for (const B of a.tracks) {
    if (B.kind !== "video" || !na(B)) continue;
    const ee = B === I;
    for (const J of B.clips) {
      if (!J.enabled) continue;
      if (J.mathExplainer) {
        he.push({
          clip: J,
          isPrimaryTrack: ee,
          templateId: `math:${J.mathExplainer.templateId}`,
          accentColorHex: J.mathExplainer.accentColor
        });
        continue;
      }
      if (J.motion3D) {
        he.push({
          clip: J,
          isPrimaryTrack: ee,
          templateId: `3d:${J.motion3D.presetId}`,
          accentColorHex: J.motion3D.accentColor
        });
        continue;
      }
      const me = J.metadata?.programmaticMotion;
      if (me && typeof me == "object" && !Array.isArray(me)) {
        const te = me, fe = typeof te.templateId == "string" && te.templateId.trim().length > 0 ? te.templateId.trim() : null;
        if (fe) {
          const ve = te.params && typeof te.params == "object" && !Array.isArray(te.params) ? te.params : null, Oe = typeof ve?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(ve.accentColor) ? ve.accentColor : "#38BDF8";
          he.push({
            clip: J,
            isPrimaryTrack: ee,
            templateId: `mc:${fe}`,
            accentColorHex: Oe
          });
          continue;
        }
      }
      const Ie = J.metadata?.commercialMotion;
      if (Ie && typeof Ie == "object" && !Array.isArray(Ie)) {
        const te = Ie, fe = typeof te.templateId == "string" && te.templateId.trim().length > 0 ? te.templateId.trim() : null;
        if (!fe) continue;
        const ve = te.params && typeof te.params == "object" && !Array.isArray(te.params) ? te.params : null, Oe = typeof ve?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(ve.accentColor) ? ve.accentColor : "#38BDF8";
        he.push({
          clip: J,
          isPrimaryTrack: ee,
          templateId: fe,
          accentColorHex: Oe
        });
        continue;
      }
      !ee && (J.metadata?.transparentAlpha === !0 || J.metadata?.alphaHudOverlay && typeof J.metadata.alphaHudOverlay == "object") && he.push({
        clip: J,
        isPrimaryTrack: ee,
        templateId: "alpha_hud",
        accentColorHex: "#38BDF8"
      });
    }
  }
  if (he.length > 0) {
    let B = H;
    B.startsWith("[") || (Y.push(`[${B}]format=${d}[vbase0]`), B = "[vbase0]");
    for (let ee = 0; ee < he.length; ee++) {
      const { clip: J, isPrimaryTrack: me, templateId: Ie, accentColorHex: te } = he[ee], fe = Math.max(
        0,
        Math.min(
          L,
          Le(J.timelineStart)
        )
      ), ve = Math.max(
        l,
        Le(J.sourceRange.duration)
      ), Oe = Math.min(L, fe + ve);
      if (Oe <= fe + 1e-9)
        continue;
      const Ne = Math.max(l, Oe - fe), et = we(Ne, l), wt = Ut(fe), V = Ut(Oe), ae = fe > 1e-9 ? `,setpts=PTS-STARTPTS+${wt}/TB` : ",setpts=PTS-STARTPTS", Z = w[J.id] ?? _[`ovs://motion/${J.id}`] ?? (me ? null : R(J)), Q = Z && Z.trim().length > 0 ? Gt(Z.trim()) : null, ie = `movl${ee}`, se = `[vmo${ee}]`;
      if (Q) {
        const re = X;
        X += 1;
        const ge = Q.toLowerCase(), We = /%0?\d*d\.(?:png|webp|jpg|jpeg)$/i.test(ge), tt = !We && (ge.endsWith(".png") || ge.endsWith(".webp") || ge.endsWith(".jpg") || ge.endsWith(".jpeg"));
        let Ve;
        if (We) {
          const nt = n.commercialMotionOverlayFpsMap?.[J.id], Et = qc(Q);
          Ve = typeof nt == "number" && Number.isFinite(nt) && nt >= 1 && nt <= 120 ? nt : Et ?? i.fps, v.push(
            "-framerate",
            ui(Ve),
            "-i",
            Q
          );
        } else tt ? v.push("-loop", "1", "-t", et, "-i", Q) : (ge.endsWith(".webm") && v.push("-c:v", "libvpx-vp9"), v.push("-t", et, "-i", Q));
        E.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${J.id}`,
          resolvedInput: Q,
          clipId: J.id
        });
        const pt = Ie === "alpha_hud" || d !== "yuv420p" ? "format=auto:alpha=straight:" : "";
        Y.push(
          `[${re}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${ae}[${ie}]`
        ), Y.push(
          `${B}[${ie}]overlay=0:0:${pt}eof_action=pass:enable='between(t,${wt},${V})',format=${d}${se}`
        ), U.push({
          clipId: J.id,
          templateId: Ie,
          startSec: Number(fe.toFixed(6)),
          endSec: Number(Oe.toFixed(6)),
          mode: "local-asset",
          overlayPath: Q,
          ...Ve !== void 0 ? { overlayFps: Ve } : {}
        });
      } else {
        const re = Math.max(64, Math.round(i.width * 0.42)), ge = Math.max(1, Math.round(i.height * 0.14)), We = Math.max(0, Math.round(i.width * 0.06)), tt = Math.round(i.height * 0.56), Ve = `0x${te.slice(1)}`;
        Y.push(
          `color=c=${Ve}@0.88:s=${re}x${ge}:r=${f}:d=${et},format=rgba${ae}[${ie}]`
        ), Y.push(
          `${B}[${ie}]overlay=x=${We}:y=${tt}:eof_action=pass:enable='between(t,${wt},${V})',format=${d}${se}`
        ), U.push({
          clipId: J.id,
          templateId: Ie,
          startSec: Number(fe.toFixed(6)),
          endSec: Number(Oe.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      B = se;
    }
    H = B;
  }
  for (const B of n.subtitleOverlayCues ?? []) {
    if (!(B.endSec > B.startSec)) continue;
    const ee = Math.max(0, B.startSec), J = Math.min(L, B.endSec);
    if (!(J > ee)) continue;
    const me = Math.ceil(ee * i.fps - 1e-7), Ie = Math.ceil(J * i.fps - 1e-7);
    if (Ie <= me) continue;
    const te = X++, fe = Gt(B.pngPath);
    v.push("-loop", "1", "-framerate", f, "-t", we(J - ee, l), "-i", fe), E.push({ kind: "local-file", resolvedInput: fe, sourceUri: `ovs://subtitle/${te}` });
    const ve = H.startsWith("[") ? H : `[${H}]`;
    Y.push(
      `[${te}:v]scale=${i.width}:${i.height},format=rgba,settb=${b},setpts=N+${me}[sub${te}]`,
      `${ve}[sub${te}]overlay=0:0:eof_action=pass:format=auto:alpha=straight:enable='between(n,${me},${Ie - 1})',format=${d}[caption${te}]`
    ), H = `[caption${te}]`;
  }
  if (Y.length > 0 && v.push("-filter_complex", Y.join(";")), v.push("-map", H, "-map", K), v.push("-t", we(L, l)), v.push("-r", f), i.videoCodec === "h264_videotoolbox")
    v.push(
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
    v.push(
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
    ), u === "straight" && v.push("-alpha_quality", "0.75");
  else if (i.videoCodec === "libx264")
    v.push(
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
    const B = n.proresProfile ?? (u === "straight" ? 4 : 3);
    v.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(B),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && v.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  il(v, a.settings.colorSpace), i.audioCodec === "aac" ? v.push("-c:a", "aac", "-b:a", "192k", "-ar", String(g), "-ac", "2") : v.push("-c:a", "pcm_s16le", "-ar", String(g), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && v.push("-movflags", "+faststart"), v.push(s);
  const ke = [
    "ffmpeg",
    ...v.map(el)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: v,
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
    durationSeconds: L,
    usesSyntheticFallback: z,
    inputs: E,
    plannedTransitions: O,
    plannedCommercialMotionOverlays: U,
    warnings: c,
    displayCommand: ke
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
const co = 4;
function ol(t, e) {
  const n = Qe(t), a = Qe(e);
  return n.num === a.num && n.den === a.den;
}
function fa(t, e) {
  return ol(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function lo(t, e = {}) {
  const n = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const r = fa(o.time, n);
          r.value >= 0 && a.push({
            marker: ce(o.beat),
            timelineTime: r,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled || o.id === e.excludeClipId) continue;
        const r = fa(o.sourceRange.duration, n);
        for (const s of o.beatMarkers) {
          if (s.time.value < 0 || oe(s.time, r) > 0) continue;
          const c = je(o.timelineStart, s.time, n);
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
function rl(t, e, n = co, a = {}) {
  const i = On.safeParse(e);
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
  const o = t.settings.fps, r = fa(i.data, o), s = lo(t, a);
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
const sl = 1024, cl = 512, ll = 250, dl = 1.5, ul = 4, ha = 32768, mi = ha * ha, an = 1e-4;
function Zt() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function ml(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? an * ha : an, s = o > r ? o : r;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function fl(t, e) {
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
function hl(t, e) {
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
function pl(t) {
  const e = Zt();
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
  const n = t.frameSize ?? sl, a = t.hopSize ?? cl, i = t.minBeatIntervalMs ?? ll, o = t.thresholdMultiplier ?? dl, r = t.beatsPerBar ?? ul, s = t.idPrefix?.trim() || "beat";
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
      elapsedMs: Math.max(0, Zt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / a) + 1, h = new Float64Array(l);
  let f = 0;
  if (n % a === 0) {
    const x = n / a, T = l + x - 1, v = new Float64Array(T);
    for (let U = 0; U < T; U += 1) {
      const L = U * a, z = L + a;
      let H = 0;
      for (let K = L; K < z; K += 1) {
        const X = c[K];
        H += X * X;
      }
      v[U] = m ? H / mi : H;
    }
    let E = 0;
    for (let U = 0; U < x; U += 1)
      E += v[U];
    const O = 1 / n;
    for (let U = 0; U < l; U += 1) {
      U > 0 && (E += v[U + x - 1] - v[U - 1]);
      const L = Math.sqrt(E > 0 ? E * O : 0);
      h[U] = L, L > f && (f = L);
    }
  } else {
    const x = m ? 1 / (n * mi) : 1 / n;
    for (let T = 0; T < l; T += 1) {
      const v = T * a, E = v + n;
      let O = 0;
      for (let L = v; L < E; L += 1) {
        const z = c[L];
        O += z * z;
      }
      const U = Math.sqrt(O * x);
      h[T] = U, U > f && (f = U);
    }
  }
  if (f < an)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Zt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = new Float64Array(l), g = new Float64Array(l + 1), _ = new Float64Array(l + 1);
  let w = 0;
  for (let x = 0; x < l; x += 1) {
    const T = x === 0 ? h[0] : h[x] - h[x - 1], v = T > 0 ? T : 0;
    b[x] = v, v > w && (w = v), g[x + 1] = g[x] + v, _[x + 1] = _[x] + v * v;
  }
  if (w < an)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Zt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const p = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), k = Math.max(an, w * 0.12), C = [];
  for (let x = 0; x < l; x += 1) {
    const T = b[x];
    if (T <= k || x > 0 && T < b[x - 1] || x + 1 < l && T < b[x + 1])
      continue;
    const v = x > p ? x - p : 0, E = x + p < l ? x + p : l - 1, O = E - v + 1, U = g[E + 1] - g[v], L = _[E + 1] - _[v], z = U / O, H = Math.max(0, L / O - z * z), K = Math.sqrt(H), X = Math.max(
      k,
      z * o + K * 0.35
    );
    if (T > X) {
      const Y = x * a, pe = Math.min(d, Y + n), he = ml(
        c,
        Y,
        pe,
        m
      );
      C.push({
        frameIndex: x,
        sampleIndex: he,
        flux: T
      });
    }
  }
  const $ = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), I = [];
  for (let x = 0; x < C.length; x += 1) {
    const T = C[x], v = I[I.length - 1];
    if (!v) {
      I.push(T);
      continue;
    }
    T.sampleIndex - v.sampleIndex < $ ? T.flux > v.flux && (I[I.length - 1] = T) : I.push(T);
  }
  const A = [];
  for (const x of I) {
    const T = x.sampleIndex / t.sampleRateHz, v = Qt(T, t.fps), E = A[A.length - 1];
    E && E.frameValue === v.value ? x.flux > E.peak.flux && (A[A.length - 1] = {
      peak: x,
      frameValue: v.value
    }) : A.push({ peak: x, frameValue: v.value });
  }
  const S = A.map((x) => x.peak), R = fl(S, t.sampleRateHz), P = hl(S, r);
  let M = 0;
  for (const x of S)
    x.flux > M && (M = x.flux);
  const y = M > 0 ? M : 1, D = A.map((x, T) => {
    const v = P === 0 ? T : T + (r - P), E = Math.floor(v / r), O = v % r, U = O === 0, L = Math.min(
      1,
      Math.max(0.05, Math.round(x.peak.flux / y * 1e4) / 1e4)
    );
    return Lo.parse({
      id: `${s}_${String(T).padStart(4, "0")}`,
      time: { value: x.frameValue, rate: t.fps },
      strength: L,
      barIndex: E,
      beatIndex: O,
      isDownbeat: U,
      ...R > 0 ? { bpmEstimate: R } : {}
    });
  }), N = Math.max(0, Zt() - e);
  return Object.freeze({
    markers: Object.freeze(D),
    estimatedBpm: R,
    elapsedMs: N,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const Da = "ovs.builtin.av-sync", uo = 6;
function on(t, e) {
  const n = Qe(t), a = Qe(e);
  return n.num === a.num && n.den === a.den;
}
function pa(t, e) {
  return on(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function mo(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ga(t) {
  const e = Ia(t);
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
function La(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function fo(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function ba(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function ho(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const a = `${t}_${n}`;
  return e.add(a), a;
}
function gl(t, e) {
  const n = t.settings.fps;
  let a;
  if (e.beatMarkers !== void 0) {
    const i = e.audioTrackId ?? t.tracks.find((r) => r.kind === "audio")?.id ?? "trk_audio_external", o = e.audioClipId ?? t.tracks.find((r) => r.id === i)?.clips[0]?.id ?? "clip_audio_beats";
    a = e.beatMarkers.map((r) => ({
      marker: ce(r),
      timelineTime: pa(r.time, n),
      trackId: i,
      clipId: o
    })).filter((r) => r.timelineTime.value >= 0);
  } else
    a = lo(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function fi(t, e, n, a, i) {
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
function Yn(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = Pe(t.mediaRef.availableRange), o = Pe(
    be(e, n)
  );
  return oe(e, a) >= 0 && oe(o, i) <= 0;
}
function Zn(t, e) {
  const n = t.timelineStart, a = pa(t.sourceRange.duration, e), i = je(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = Pe(r.range), d = oe(s, n) < 0 ? n : s, u = oe(c, i) > 0 ? i : c, m = Ae(u, d, e);
      m.value > 0 && o.push({
        ...r,
        range: be(pa(d, e), m)
      });
    }
    t.subtitleCues = o;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (o) => o.time.value >= 0 && oe(o.time, a) <= 0
  ));
}
function rn(t, e) {
  return on(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, $e(t.sourceRange.duration, e, "floor").value);
}
function va(t, e, n, a, i) {
  const o = e.timelineStart.value, r = rn(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = ne(c, a);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const h = ne(n, a);
  if (t !== null) {
    const b = t.timelineStart.value, g = rn(t, a), _ = b + g;
    if (_ === o) {
      const p = n - b, k = s - n;
      if (p < i || k < i)
        return !1;
      const C = t.sourceRange.startTime.rate, $ = on(C, a) ? ne(p, C) : $e(
        ne(p, a),
        C,
        "floor"
      );
      if (!Yn(
        t,
        t.sourceRange.startTime,
        $
      ))
        return !1;
      const I = on(d, a) ? ne(c, d) : $e(u, d, "nearest");
      if (c > 0)
        m = je(
          e.sourceRange.startTime,
          I,
          d
        ), l = Ae(
          e.sourceRange.duration,
          I,
          d
        );
      else {
        const A = -I.value;
        e.sourceRange.startTime.value >= A ? m = ne(
          e.sourceRange.startTime.value - A,
          d
        ) : m = ne(0, d), l = ne(
          e.sourceRange.duration.value + A,
          d
        );
      }
      return Yn(
        e,
        m,
        l
      ) ? (t.sourceRange = be(
        t.sourceRange.startTime,
        $
      ), e.timelineStart = h, e.sourceRange = be(
        m,
        l
      ), Zn(t, a), Zn(e, a), !0) : !1;
    }
    if (n < _ || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const f = on(d, a) ? ne(c, d) : $e(u, d, "nearest");
  if (c > 0)
    m = je(
      e.sourceRange.startTime,
      f,
      d
    ), l = Ae(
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
  return Yn(
    e,
    m,
    l
  ) ? (e.timelineStart = h, e.sourceRange = be(
    m,
    l
  ), Zn(e, a), !0) : !1;
}
function bl(t, e) {
  const n = t.settings.fps, { track: a } = La(t, e.trackId), i = e.minClipDurationFrames ?? uo, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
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
  const r = gl(t, e), s = ba(ce(a.clips)), c = [];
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
    const m = u.timelineStart.value + rn(u, n), l = fi(
      r,
      u.timelineStart.value,
      0,
      m - i,
      o
    );
    if (l) {
      const h = u.timelineStart.value, f = l.timelineTime.value;
      va(null, u, f, n, i) ? c.push({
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
    const l = s[m - 1], h = s[m], f = l.timelineStart.value, b = rn(l, n), g = f + b, _ = h.timelineStart.value, w = rn(h, n), p = _ + w, C = g === _ ? f + i : g, $ = p - i, I = fi(
      r,
      _,
      C,
      $,
      o
    );
    if (!I) {
      d += 1;
      continue;
    }
    const A = I.timelineTime.value;
    if (!va(
      l,
      h,
      A,
      n,
      i
    )) {
      d += 1;
      continue;
    }
    c.push({
      leftClipId: l.id,
      rightClipId: h.id,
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
    skippedCuts: d
  });
}
function Ad(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i } = La(n, e.trackId);
  fo(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? uo, r = bl(n, e);
  if (r.cuts.length === 0)
    return ga(n);
  i.clips = ba(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of i.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? Da, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === i.id)
  ), l = new Set(m.map((f) => f.id)), h = [];
  for (const f of r.cuts) {
    const b = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, g = s.get(f.rightClipId);
    if (!g || !va(
      b,
      g,
      f.snappedCutFrame,
      a,
      o
    ))
      continue;
    const w = ho(
      `anchor_beat_cut_${i.id}_${g.id}_${f.snappedCutFrame}`,
      l
    ), p = ne(f.snappedCutFrame, a);
    h.push(
      _n.parse({
        id: w,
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
  return i.clips = ba(i.clips), n.avSyncAnchors = [...m, ...h], n.revision = mo(n.revision), ga(n);
}
function vl(t) {
  return "startTime" in t && "endTime" in t;
}
function yl(t, e, n = 1) {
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
function Ml(t) {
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
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : Da), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((I) => I.trim()).filter((I) => I.length > 0), h = [], f = [], b = [], g = [], _ = [], w = Qt(e, n).value;
  let p = 0;
  if (i) {
    const I = [];
    for (const S of t.wordTimings) {
      let R, P, M, y;
      if (vl(S)) {
        const v = Pn.parse(S);
        R = v.word.trim(), P = Le(v.startTime), M = Le(v.endTime), y = v.confidence;
      } else
        R = S.word.trim(), P = S.startSec, M = S.endSec, y = S.confidence ?? 0.96;
      if (R.length === 0)
        throw new G(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(P) || !Number.isFinite(M) || P < 0 || M < P)
        throw new G(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${R}": [${String(P)}, ${String(M)}]`
        );
      M > p && (p = M);
      const D = Qt(e + P, n), N = Qt(e + M, n), x = N.value < D.value ? ne(D.value, n) : N, T = Pn.parse({
        word: R,
        startTime: D,
        endTime: x,
        confidence: Math.min(1, Math.max(0, y))
      });
      I.push({
        timing: T,
        rawStartRelSec: P,
        rawEndRelSec: M
      }), f.push(T);
    }
    const A = [];
    if (l.length > 0) {
      let S = 0;
      for (let R = 0; R < l.length; R += 1) {
        const P = l[R];
        if (S >= I.length) break;
        const M = R === l.length - 1, y = Math.max(
          1,
          P.split(/\s+/).filter(Boolean).length
        ), D = M ? I.length : Math.min(I.length, S + y), N = I.slice(S, D);
        N.length > 0 && A.push({ text: P, entries: N }), S = D;
      }
    } else {
      let R = [];
      for (const P of I) {
        R.push(P);
        const M = /[.!?。！？]$/.test(P.timing.word);
        (R.length >= 8 || M) && (A.push({
          text: R.map((y) => y.timing.word).join(" "),
          entries: R
        }), R = []);
      }
      R.length > 0 && A.push({
        text: R.map((P) => P.timing.word).join(" "),
        entries: R
      });
    }
    A.forEach((S, R) => {
      const P = S.entries[0], M = S.entries[S.entries.length - 1], y = P.timing.startTime.value, N = Math.max(y + 1, M.timing.endTime.value) - y, x = aa.parse({
        id: `${m}_${String(R + 1).padStart(3, "0")}`,
        range: be(
          ne(y, n),
          ne(N, n)
        ),
        text: S.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push(x);
      const T = (y - w) / n, v = Math.round(Math.abs(T - P.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      b.push(
        _n.parse({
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
            measuredDriftMs: v
          }
        })
      );
    });
  } else if (l.length > 0) {
    const I = Math.max(1, Math.round(t.audioDurationSec * n)), A = l.map(
      (P) => Math.max(1, P.replace(/\s+/g, "").length)
    ), S = yl(A, I, 1);
    let R = w;
    for (let P = 0; P < l.length; P += 1) {
      const M = l[P], y = S[P], D = ne(R, n), N = aa.parse({
        id: `${m}_${String(P + 1).padStart(3, "0")}`,
        range: be(D, ne(y, n)),
        text: M,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push(N);
      const x = M.split(/\s+/).filter(Boolean), T = x.map((U) => Math.max(1, U.length)), v = T.reduce((U, L) => U + L, 0);
      let E = 0, O = R;
      for (let U = 0; U < x.length; U += 1) {
        const L = x[U], z = T[U], H = O;
        E += z;
        const K = U === x.length - 1 ? R + y : Math.min(
          R + y,
          Math.max(
            H,
            R + Math.round(E / v * y)
          )
        );
        f.push(
          Pn.parse({
            word: L,
            startTime: ne(H, n),
            endTime: ne(K, n),
            confidence: 0.75
          })
        ), O = K;
      }
      b.push(
        _n.parse({
          id: `anchor_sub_${N.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: D,
          audioTime: D,
          toleranceMs: Math.max(1, Math.ceil(a)),
          provenance: {
            tier: o,
            connectorId: r,
            measuredDriftMs: 0
          }
        })
      ), R += y;
    }
  }
  const k = h.length > 0 ? Math.max(
    ...h.map(
      (I) => (I.range.startTime.value + I.range.duration.value - w) / n
    )
  ) : 0, C = Math.max(
    t.audioDurationSec,
    p,
    k
  );
  if (t.targetSlotDurationSec !== void 0) {
    const I = (C - t.targetSlotDurationSec) * 1e3;
    I > a && g.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(C * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${I.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(C * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(I * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  } else if (i) {
    const I = (p - t.audioDurationSec) * 1e3;
    I > a && g.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(p * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${I.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(p * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(I * 1e3) / 1e3,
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
    warnings: Object.freeze(_),
    errors: Object.freeze(g)
  });
}
function Cd(t, e) {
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
  const n = ce(t), { track: a } = La(n, e.trackId);
  fo(a, "apply aligned subtitles");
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
    (u) => _n.parse({
      ...ce(u),
      id: ho(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = mo(n.revision), ga(n);
}
const xl = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), kl = Object.freeze({
  id: Da,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: xl,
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
class Il {
  manifest = kl;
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
      return pl(e.payload);
    if (e.capability === "subtitle:alignment")
      return Ml(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: a, audioDurationMs: i, fps: o, sampleRateHz: r, measuredAt: s } = e.payload;
      if (!Number.isFinite(o) || o <= 0)
        throw new G(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(o)}`
        );
      const c = Math.abs(a - i), d = 1e3 / o;
      return Fo.parse({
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
function Rd() {
  return new Il();
}
const Xe = 6;
function He(t, e) {
  const n = Qe(t), a = Qe(e);
  return n.num === a.num && n.den === a.den;
}
function ot(t, e) {
  return He(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function _l(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function lt(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Ue(t) {
  const e = Ia(t);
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
function Xt(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function mn(t, e) {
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
function ct(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function St(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Fa(t, e, n, a) {
  if (_l(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = be(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (Bo(o, e))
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
function po(t) {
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
function Jn(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function Ua(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = ot(a.time, n);
    return {
      ...a,
      time: ne(Math.max(0, i.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((a) => ({
    ...a,
    range: be(
      ne(Math.max(0, a.range.startTime.value + e), n),
      a.range.duration
    )
  })));
}
function Od(t, e, n) {
  const a = Uo.safeParse(n);
  if (!a.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = ce(t), o = i.settings.fps, { track: r } = Xt(i, e);
  ct(r, "add clip");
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
  if (!He(s.timelineStart.rate, o))
    throw new G(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${o})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: o } }
    );
  if (!He(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new G(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (po(i).clipIds.has(s.id))
    throw new G(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${i.id}"`,
      { details: { clipId: s.id } }
    );
  const d = be(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = Pe(s.mediaRef.availableRange), l = Pe(s.sourceRange);
    if (oe(s.sourceRange.startTime, u) < 0 || oe(l, m) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return Fa(r, d, s.id), r.clips = St([...r.clips, s]), i.revision = lt(i.revision), Ue(i);
}
function Nd(t, e, n, a, i = {}) {
  const o = On.safeParse(a);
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
  const r = ce(t), s = r.settings.fps, { track: c, clip: d, clipIndex: u } = mn(r, e), { track: m } = Xt(r, n);
  if (ct(c, "move clip from source track"), m.id !== c.id && (ct(m, "move clip to target track"), c.kind !== m.kind))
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
  let l = ot(o.data, s);
  if (i.snapToBeats) {
    const g = i.snapThresholdFrames ?? co;
    l = rl(r, l, g, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const h = be(l, d.sourceRange.duration);
  Fa(
    m,
    h,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, Ua(d, f, s), c.id === m.id ? c.clips = St(c.clips) : (c.clips.splice(u, 1), m.clips = St([...m.clips, d])), r.revision = lt(r.revision)), Ue(r);
}
function $d(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = On.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s, clip: c } = mn(o, e);
  if (ct(s, "trim clip"), i.data.value === 0)
    return Ue(o);
  const d = c.sourceRange.startTime.rate, u = ot(i.data, r);
  let m = c.timelineStart, l = c.sourceRange.startTime, h = c.sourceRange.duration;
  if (n === "in") {
    if (m = je(c.timelineStart, u, r), m.value < 0)
      throw new G(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const p = He(u.rate, d) ? ne(u.value, d) : $e(u, d, "ceil");
    if (l = je(
      c.sourceRange.startTime,
      p,
      d
    ), l.value < 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    h = Ae(
      c.sourceRange.duration,
      p,
      d
    );
  } else {
    const p = He(i.data.rate, d) ? ne(i.data.value, d) : $e(i.data, d, "floor");
    h = je(
      c.sourceRange.duration,
      p,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && h.value === c.sourceRange.duration.value)
    return Ue(o);
  if (h.value <= 0)
    throw new G(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${h.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: h } }
    );
  const f = He(h.rate, r) ? h : $e(h, r, "floor");
  if (f.value < Xe)
    throw new G(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${Xe} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: Xe,
          resultingFrames: f.value
        }
      }
    );
  const b = be(l, h);
  if (c.mediaRef.availableRange) {
    const p = c.mediaRef.availableRange.startTime, k = Pe(c.mediaRef.availableRange), C = Pe(b);
    if (oe(l, p) < 0 || oe(C, k) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: b, availableRange: c.mediaRef.availableRange } }
      );
  }
  const g = be(m, h);
  Fa(s, g, c.id, c.id);
  const _ = ot(h, r), w = je(
    m,
    _,
    r
  );
  if (c.beatMarkers.length > 0) {
    const p = [];
    for (const k of c.beatMarkers) {
      const C = n === "in" ? Ae(k.time, u, r) : ot(k.time, r);
      C.value >= 0 && oe(C, _) <= 0 && p.push({
        ...k,
        time: C
      });
    }
    c.beatMarkers = p;
  }
  if (c.subtitleCues.length > 0) {
    const p = [];
    for (const k of c.subtitleCues) {
      const C = k.range.startTime, $ = Pe(k.range), I = oe(C, m) < 0 ? m : C, A = oe($, w) > 0 ? w : $, S = Ae(A, I, r);
      S.value > 0 && p.push({
        ...k,
        range: be(ot(I, r), S)
      });
    }
    c.subtitleCues = p;
  }
  return c.timelineStart = m, c.sourceRange = b, s.clips = St(s.clips), o.revision = lt(o.revision), Ue(o);
}
function Pd(t, e, n, a = {}) {
  const i = On.safeParse(n);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s, clip: c, clipIndex: d } = mn(o, e);
  ct(s, "split clip");
  const u = c.timelineStart, m = Pe(
    be(u, c.sourceRange.duration)
  );
  if (oe(i.data, u) <= 0 || oe(i.data, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const l = ot(i.data, r);
  if (oe(l, u) <= 0 || oe(l, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const h = Ae(l, u, r), f = ot(m, r), b = Ae(f, l, r);
  if (h.value < Xe || b.value < Xe)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${Xe} 帧，切分后左右片段均需至少保留 ${Xe} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: Xe,
          leftFrames: h.value,
          rightFrames: b.value
        }
      }
    );
  const g = c.sourceRange.startTime.rate, _ = He(h.rate, g) ? ne(h.value, g) : $e(h, g, "floor"), w = He(h.rate, g) ? ne(h.value, g) : $e(h, g, "ceil"), p = Ae(
    c.sourceRange.duration,
    w,
    g
  );
  if (_.value <= 0 || p.value <= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${r} would produce a zero-duration segment at source rate ${g}`,
      { details: { clipId: e, leftSourceDuration: _, rightSourceDuration: p } }
    );
  const k = He(_.rate, r) ? _.value : $e(_, r, "floor").value, C = He(p.rate, r) ? p.value : $e(p, r, "floor").value;
  if (k < Xe || C < Xe)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${Xe} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: Xe,
          leftResultTimelineFrames: k,
          rightResultTimelineFrames: C
        }
      }
    );
  const $ = je(
    c.sourceRange.startTime,
    w,
    g
  ), I = po(o);
  let A;
  if (a.rightClipId !== void 0) {
    if (a.rightClipId.trim().length === 0)
      throw new G(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (I.clipIds.has(a.rightClipId))
      throw new G(
        "DUPLICATE_ID",
        `Requested rightClipId "${a.rightClipId}" already exists`,
        { details: { rightClipId: a.rightClipId } }
      );
    A = a.rightClipId, I.clipIds.add(A);
  } else
    A = Jn(`${c.id}_part2`, I.clipIds, 3);
  let S = null;
  const R = c.takes.map((E) => {
    const O = Jn(`${E.id}_${A}`, I.takeIds);
    return c.activeTakeId === E.id && (S = O), {
      ...ce(E),
      id: O,
      clipId: A
    };
  }), P = [], M = [];
  for (const E of c.markers)
    oe(E.time, l) < 0 ? P.push(ce(E)) : M.push(ce(E));
  const y = [], D = [];
  for (const E of c.beatMarkers)
    oe(E.time, h) < 0 ? y.push(ce(E)) : D.push({
      ...ce(E),
      time: Ae(E.time, h, r)
    });
  const N = [], x = [];
  for (const E of c.subtitleCues) {
    const O = E.range.startTime, U = Pe(E.range);
    if (oe(U, l) <= 0)
      N.push(ce(E));
    else if (oe(O, l) >= 0)
      x.push(ce(E));
    else {
      const L = Ae(l, O, r), z = Ae(U, l, r);
      if (L.value > 0 && N.push({
        ...ce(E),
        range: be(ot(O, r), L)
      }), z.value > 0) {
        const H = Jn(`${E.id}_split`, I.cueIds);
        x.push({
          ...ce(E),
          id: H,
          range: be(l, z)
        });
      }
    }
  }
  const T = {
    ...ce(c),
    sourceRange: be(c.sourceRange.startTime, _),
    timelineStart: u,
    markers: P,
    beatMarkers: y,
    subtitleCues: N
  }, v = {
    ...ce(c),
    id: A,
    name: `${c.name} (Part 2)`,
    sourceRange: be($, p),
    timelineStart: l,
    activeTakeId: S,
    takes: R,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: M,
    beatMarkers: D,
    subtitleCues: x
  };
  return s.clips.splice(d, 1, T, v), s.clips = St(s.clips), o.revision = lt(o.revision), Ue(o);
}
function Dd(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = mn(n, e);
  ct(i, "ripple-delete clip");
  const s = ot(o.sourceRange.duration, a), c = je(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const d of i.clips)
    if (oe(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = ne(u, a), Ua(d, m, a);
    }
  return i.clips = St(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = lt(n.revision), Ue(n);
}
function Ld(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i } = Xt(n, e);
  if (ct(i, "close track gaps"), i.clips.length === 0)
    return Ue(n);
  const o = St(i.clips);
  let r = 0, s = 0, c = 0, d = !1;
  for (const u of o) {
    const m = u.timelineStart.value, l = He(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, $e(u.sourceRange.duration, a, "ceil").value), h = m + l;
    let f;
    m >= r ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const b = f - m;
    b !== 0 && (u.timelineStart = ne(f, a), Ua(u, b, a), d = !0), r = Math.max(r, h), s = Math.max(s, f + l);
  }
  return i.clips = St(o), d && (n.revision = lt(n.revision)), Ue(n);
}
function Fd(t, e, n) {
  const a = ce(t), { track: i, clip: o } = mn(a, e);
  ct(i, "promote take candidate");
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
  })), a.revision = lt(a.revision)), Ue(a);
}
function Ud(t, e, n, a) {
  const i = aa.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s } = Xt(o, e);
  ct(s, "upsert subtitle cue");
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
  if (!He(d.range.startTime.rate, r) || !He(d.range.duration.rate, r))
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
  }), o.revision = lt(o.revision), Ue(o);
}
function Bd(t, e, n, a) {
  const i = ce(t), { track: o } = Xt(i, e);
  ct(o, "delete subtitle cue");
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
  return r.subtitleCues.splice(s, 1), i.revision = lt(i.revision), Ue(i);
}
function zd(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = ce(t), { track: i } = Xt(a, e);
  return i[n] = !i[n], a.revision = lt(a.revision), Ue(a);
}
const Bt = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, hi = {
  COPY_DST: 8,
  UNIFORM: 64
};
function rt(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function bt(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function Qn(t, e, n) {
  return t + (e - t) * n;
}
function Ct(t, e, n) {
  return [Qn(t[0], e[0], n), Qn(t[1], e[1], n), Qn(t[2], e[2], n)];
}
function Sl(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = rt(i > 0 ? (e - t.domainMin[0]) / i : 0), c = rt(o > 0 ? (n - t.domainMin[1]) / o : 0), d = rt(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, l = c * u, h = d * u, f = Math.floor(m), b = Math.floor(l), g = Math.floor(h), _ = Math.min(u, f + 1), w = Math.min(u, b + 1), p = Math.min(u, g + 1), k = m - f, C = l - b, $ = h - g, I = bt(t, f, b, g), A = bt(t, _, b, g), S = bt(t, f, w, g), R = bt(t, _, w, g), P = bt(t, f, b, p), M = bt(t, _, b, p), y = bt(t, f, w, p), D = bt(t, _, w, p), N = Ct(I, A, k), x = Ct(S, R, k), T = Ct(P, M, k), v = Ct(y, D, k), E = Ct(N, x, C), O = Ct(T, v, C);
  return Ct(E, O, $);
}
function wl(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(rt(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(rt(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(rt(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function vt(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = a(c / o, s / o, r / o);
        i.push(rt(d), rt(u), rt(m));
      }
  return zo.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
const Jt = (t, e, n) => 0.2126 * t + 0.7152 * e + 0.0722 * n, Mn = (t, e, n) => t < 0.5 ? 0.5 * Math.pow(2 * t, e) : 1 - 0.5 * Math.pow(2 * (1 - t), n);
function ea(t, e, n, a, i) {
  const o = Math.max(t, e, n), r = Math.min(t, e, n), s = o - r;
  if (s <= 1e-6) return 0;
  let c = (o === t ? (e - n) / s % 6 : o === e ? (n - t) / s + 2 : (t - e) / s + 4) * 60;
  c < 0 && (c += 360);
  const d = Math.abs((c - a + 540) % 360 - 180);
  return (d >= i ? 0 : 1 - d / i) * (s / o);
}
function El() {
  const t = vt(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (c, d, u) => {
      const m = 0.2126 * c + 0.7152 * d + 0.0722 * u, l = Math.pow(1 - m, 1.5), h = Math.pow(m, 1.25), f = c - 0.1 * l + 0.14 * h, b = d + 0.03 * l + 0.03 * h, g = u + 0.14 * l - 0.12 * h;
      return [f, b, g];
    }
  ), e = vt(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (c, d, u) => {
      const l = (h) => 0.055 + h * 0.865;
      return [l(c) * 1.04, l(d) * 1.01, l(u) * 0.93];
    }
  ), n = vt(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (c, d, u) => {
      const m = 0.2126 * c + 0.7152 * d + 0.0722 * u, l = rt((m - 0.5) * 1.35 + 0.5);
      return [l, l, l];
    }
  ), a = vt("lut_kodak_2383_print", "Kodak 2383 Print Film (17³)", 17, (c, d, u) => {
    const m = Jt(c, d, u), l = Math.min(1, ea(c, d, u, 28, 28) * 1.8), h = Math.pow(1 - m, 1.7) * (1 - l * 0.85), f = Math.pow(m, 1.4) * (1 - l * 0.35), b = (g, _) => 0.012 + 0.96 * Mn(g, 1.18, 1.28) + _;
    return [b(c, -0.03 * h + 0.035 * f), b(d, 0.01 * h + 0.012 * f), b(u, 0.035 * h - 0.045 * f)];
  }), i = vt("lut_touge_midnight_crimson", "Touge Midnight Crimson (17³)", 17, (c, d, u) => {
    const m = Jt(c, d, u), l = Math.pow(1 - m, 1.55), h = Math.min(1, ea(c, d, u, 35, 30) * 1.6) + Math.pow(m, 1.8) * 0.25, f = Math.min(1, ea(c, d, u, 0, 22) * 1.9);
    return [c * 0.96 - 0.07 * l + 0.1 * h + 0.18 * f, d * 0.96 - 0.02 * l + 0.05 * h - 0.07 * f, u * 0.98 + 0.12 * l - 0.09 * h - 0.06 * f];
  }), o = vt("lut_apple_keynote_clean", "Apple Keynote Clean (17³)", 17, (c, d, u) => {
    const m = Mn(c, 1.12, 1.16), l = Mn(d, 1.12, 1.16), h = Mn(u, 1.12, 1.16), f = Jt(m, l, h);
    return [f + (m - f) * 1.05, f + (l - f) * 1.05, f + (h - f) * 1.05];
  }), r = vt("lut_cyber_anamorphic_cyan", "Cyber Anamorphic Cyan (17³)", 17, (c, d, u) => {
    const m = Jt(c, d, u), l = Math.pow(1 - m, 1.5), h = 4 * m * (1 - m), f = Math.pow(m, 1.8);
    return [c - 0.06 * l - 0.09 * h + 0.13 * f, d + 0.02 * l + 0.07 * h - 0.06 * f, u + 0.09 * l + 0.1 * h + 0.12 * f];
  }), s = vt("lut_bleach_bypass_grit", "Bleach Bypass Grit (17³)", 17, (c, d, u) => {
    const m = Jt(c, d, u), l = (h) => {
      const f = m + (h - m) * 0.68;
      return f * 0.45 + f * f * (3 - 2 * f) * 0.55;
    };
    return [l(c) * 0.96, l(d) * 0.99, l(u) * 1.04 + 0.015 * (1 - m)];
  });
  return [t, e, n, a, i, o, r, s];
}
Object.freeze(El());
const Tl = (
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
), go = (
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
${Tl}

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
    Ii.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${go}`
    ])
  )
);
function sn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function yt(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function Mt(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = sn((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function bo(t, e = "easeInOut") {
  const n = sn(t);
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
function at(t, e, n) {
  const a = t.width, i = t.height, o = sn(e) * (a - 1), r = sn(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), d = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, l = r - c, h = (c * a + s) * 4, f = (c * a + d) * 4, b = (u * a + s) * 4, g = (u * a + d) * 4, _ = t.data, w = (p) => {
    const k = (_[h + p] ?? 0) * (1 - m) + (_[f + p] ?? 0) * m, C = (_[b + p] ?? 0) * (1 - m) + (_[g + p] ?? 0) * m;
    return k * (1 - l) + C * l;
  };
  return [w(0), w(1), w(2), w(3)];
}
function Al(t, e, n) {
  const a = t.width, i = t.height, o = sn(n.progress), r = bo(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const b = new Uint8ClampedArray(a * i * 4);
    for (let g = 0; g < i; g++) {
      const _ = i > 1 ? g / (i - 1) : 0;
      for (let w = 0; w < a; w++) {
        const p = a > 1 ? w / (a - 1) : 0, k = (g * a + w) * 4, [C, $, I, A] = at(e, p, _);
        b[k] = yt(C), b[k + 1] = yt($), b[k + 2] = yt(I), b[k + 3] = yt(A);
      }
    }
    return { width: a, height: i, data: b };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = a / Math.max(1, i), h = Math.hypot(0.5 * l, 0.5), f = e.width === a && e.height === i;
  for (let b = 0; b < i; b++) {
    const g = i > 1 ? b / (i - 1) : 0;
    for (let _ = 0; _ < a; _++) {
      const w = a > 1 ? _ / (a - 1) : 0, p = (b * a + _) * 4, k = t.data[p] ?? 0, C = t.data[p + 1] ?? 0, $ = t.data[p + 2] ?? 0, I = t.data[p + 3] ?? 255;
      let A, S, R, P;
      f ? (A = e.data[p] ?? 0, S = e.data[p + 1] ?? 0, R = e.data[p + 2] ?? 0, P = e.data[p + 3] ?? 255) : [A, S, R, P] = at(e, w, g);
      let M = k, y = C, D = $, N = I;
      switch (n.presetId) {
        case "fade": {
          M = k + (A - k) * r, y = C + (S - C) * r, D = $ + (R - $) * r, N = I + (P - I) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const x = r * 2;
            M = k * (1 - x), y = C * (1 - x), D = $ * (1 - x), N = I + (255 - I) * x;
          } else {
            const x = (r - 0.5) * 2;
            M = A * x, y = S * x, D = R * x, N = 255 + (P - 255) * x;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const x = r * 2;
            M = k + (255 - k) * x, y = C + (255 - C) * x, D = $ + (255 - $) * x, N = I + (255 - I) * x;
          } else {
            const x = (r - 0.5) * 2;
            M = 255 + (A - 255) * x, y = 255 + (S - 255) * x, D = 255 + (R - 255) * x, N = 255 + (P - 255) * x;
          }
          break;
        }
        case "wipeleft": {
          const x = 1 - r, T = Mt(x - c * 0.15, x + c * 0.15, w);
          M = k + (A - k) * T, y = C + (S - C) * T, D = $ + (R - $) * T, N = I + (P - I) * T;
          break;
        }
        case "wiperight": {
          const x = 1 - Mt(r - c * 0.15, r + c * 0.15, w);
          M = k + (A - k) * x, y = C + (S - C) * x, D = $ + (R - $) * x, N = I + (P - I) * x;
          break;
        }
        case "wipeup": {
          const x = 1 - r, T = Mt(x - c * 0.15, x + c * 0.15, g);
          M = k + (A - k) * T, y = C + (S - C) * T, D = $ + (R - $) * T, N = I + (P - I) * T;
          break;
        }
        case "wipedown": {
          const x = 1 - Mt(r - c * 0.15, r + c * 0.15, g);
          M = k + (A - k) * x, y = C + (S - C) * x, D = $ + (R - $) * x, N = I + (P - I) * x;
          break;
        }
        case "slideleft": {
          const x = w + r;
          [M, y, D, N] = x <= 1 ? at(t, x, g) : at(e, x - 1, g);
          break;
        }
        case "slideright": {
          const x = w - r;
          [M, y, D, N] = x >= 0 ? at(t, x, g) : at(e, x + 1, g);
          break;
        }
        case "circleopen": {
          const x = Math.hypot((w - 0.5) * l, g - 0.5), T = r * (h + c), v = 1 - Mt(T - c, T, x);
          M = k + (A - k) * v, y = C + (S - C) * v, D = $ + (R - $) * v, N = I + (P - I) * v;
          break;
        }
        case "circleclose": {
          const x = Math.hypot((w - 0.5) * l, g - 0.5), T = (1 - r) * (h + c), v = Mt(T - c, T, x);
          M = k + (A - k) * v, y = C + (S - C) * v, D = $ + (R - $) * v, N = I + (P - I) * v;
          break;
        }
        case "pixelize": {
          const x = Math.min(r, 1 - r), T = Math.ceil(x * 20) / 20, v = Math.max(1, Math.floor(u * (1 - T * 0.85))), E = Math.max(1, Math.floor(m * (1 - T * 0.85))), O = (Math.floor(w * v) + 0.5) / v, U = (Math.floor(g * E) + 0.5) / E, L = at(t, O, U), z = at(e, O, U);
          M = L[0] + (z[0] - L[0]) * r, y = L[1] + (z[1] - L[1]) * r, D = L[2] + (z[2] - L[2]) * r, N = L[3] + (z[3] - L[3]) * r;
          break;
        }
        case "radial": {
          const T = (Math.atan2(g - 0.5, w - 0.5) + Math.PI) / (2 * Math.PI), v = 1 - Mt(r - c * 0.2, r + c * 0.2, T);
          M = k + (A - k) * v, y = C + (S - C) * v, D = $ + (R - $) * v, N = I + (P - I) * v;
          break;
        }
        case "crosszoom": {
          const x = Mt(0.15, 0.85, r), T = Math.sin(r * Math.PI) * d, v = 0.5 + (w - 0.5) / (1 + T * 1.4), E = 0.5 + (g - 0.5) / (1 + T * 1.4), O = 0.5 + (w - 0.5) * (1 + (1 - r) * d * 0.6), U = 0.5 + (g - 0.5) * (1 + (1 - r) * d * 0.6), L = at(t, v, E), z = at(e, O, U);
          M = L[0] + (z[0] - L[0]) * x, y = L[1] + (z[1] - L[1]) * x, D = L[2] + (z[2] - L[2]) * x, N = L[3] + (z[3] - L[3]) * x;
          break;
        }
      }
      s[p] = yt(M), s[p + 1] = yt(y), s[p + 2] = yt(D), s[p + 3] = yt(N);
    }
  }
  return { width: a, height: i, data: s };
}
class Je extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function pi(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function Cl(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !pi(i))
        throw new Je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!pi(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new Je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new Je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!jo.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new Je(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function Rl(t) {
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
function Ol(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function vo(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new Je(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && Cl(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new Je(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    i.set(f.id, []);
  for (const f of t.edges) {
    if (a.has(f.id))
      throw new Je(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (a.add(f.id), !e.has(f.fromNodeId))
      throw new Je(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new Je(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new Je(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const b = i.get(f.toNodeId);
    b && b.push(f);
  }
  const o = Vo(Rl(t));
  if (o.hasCycle)
    throw new Je(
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
    const _ = i.get(f) ?? [];
    let w = null, p = null;
    const k = [];
    for (const $ of _)
      k.push($.fromNodeId), Ol($.toPort) ? p === null && (p = $.fromNodeId) : w === null ? w = $.fromNodeId : p === null && (p = $.fromNodeId);
    const C = d.has(f);
    C ? h.push(f) : r.push(
      `Node "${g.id}" (${g.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: b,
      node: g,
      shaderKey: g.kind,
      primaryInputNodeId: w,
      secondaryInputNodeId: p,
      inputNodeIds: k,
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
const Ba = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function mt(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Ce(t) {
  const e = Math.round(mt(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function ya(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function It(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function Vd(t, e) {
  const n = ya(t, e, [15, 17, 22, 255]);
  for (let a = 0; a < e; a++)
    for (let i = 0; i < t; i++) {
      const o = 22 * (1 - a / e) + 9 * i / t, r = (a * t + i) * 4;
      n.data[r] = 15 + o, n.data[r + 1] = 17 + o, n.data[r + 2] = 22 + o;
    }
  return n;
}
function Nl(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, d = a.tint / 100;
  o *= 1 + c * 0.25 + d * 0.08, r *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), l = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, l), a.shadows !== 0 || a.highlights !== 0) {
    const f = mt(0.2126 * o + 0.7152 * r + 0.0722 * s), b = (1 - f) * (1 - f), g = f * f, _ = a.shadows * 0.35 * b + a.highlights * 0.35 * g;
    o += _, r += _, s += _;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const h = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = h + (o - h) * a.saturation, r = h + (r - h) * a.saturation, s = h + (s - h) * a.saturation, [mt(o), mt(r), mt(s)];
}
function $l(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, d] = Nl(i, o, r, e);
    n[a] = Ce(s), n[a + 1] = Ce(c), n[a + 2] = Ce(d), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function Pl(t, e, n) {
  const a = mt(n);
  if (a <= 0)
    return It(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [d, u, m] = Sl(e, r, s, c);
    i[o] = Ce(r + (d - r) * a), i[o + 1] = Ce(s + (u - s) * a), i[o + 2] = Ce(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function Dl(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = mt(e.opacity);
  for (let h = 0; h < a; h++)
    for (let f = 0; f < n; f++) {
      const b = f - o - e.translateX, g = h - r - e.translateY, _ = b * c - g * d, w = b * d + g * c, p = _ * u + o, k = w * m + r, C = (h * n + f) * 4;
      if (p < 0 || k < 0 || p >= n || k >= a || u === 0 || m === 0) {
        i[C] = 0, i[C + 1] = 0, i[C + 2] = 0, i[C + 3] = 0;
        continue;
      }
      const $ = Math.floor(p), I = Math.floor(k), A = Math.min(n - 1, $ + 1), S = Math.min(a - 1, I + 1), R = p - $, P = k - I, M = (I * n + $) * 4, y = (I * n + A) * 4, D = (S * n + $) * 4, N = (S * n + A) * 4;
      for (let x = 0; x < 4; x++) {
        const T = t.data[M + x] ?? 0, v = t.data[y + x] ?? 0, E = t.data[D + x] ?? 0, O = t.data[N + x] ?? 0, U = T + (v - T) * R, L = E + (O - E) * R, z = U + (L - U) * P;
        i[C + x] = Math.round(x === 3 ? z * l : z);
      }
    }
  return { width: n, height: a, data: i };
}
function ta(t, e, n) {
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
function Ll(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = mt(a);
  for (let c = 0; c < o; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), l = (c * i + u) * 4, h = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, b = (t.data[l + 1] ?? 0) / 255, g = (t.data[l + 2] ?? 0) / 255, _ = (t.data[l + 3] ?? 255) / 255, w = (e.data[h] ?? 0) / 255, p = (e.data[h + 1] ?? 0) / 255, k = (e.data[h + 2] ?? 0) / 255, C = (e.data[h + 3] ?? 255) / 255 * s, $ = ta(f, w, n), I = ta(b, p, n), A = ta(g, k, n);
      r[l] = Ce(f + ($ - f) * C), r[l + 1] = Ce(b + (I - b) * C), r[l + 2] = Ce(g + (A - g) * C), r[l + 3] = Ce(Math.min(1, _ + C * (1 - _)));
    }
  }
  return { width: i, height: o, data: r };
}
function Fl(t, e) {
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
function xn(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -r; f <= r; f++) {
        const b = e[f + r] ?? 0, g = n ? Math.min(a - 1, Math.max(0, c + f)) : c, w = ((n ? s : Math.min(i - 1, Math.max(0, s + f))) * a + g) * 4;
        d += (t.data[w] ?? 0) * b, u += (t.data[w + 1] ?? 0) * b, m += (t.data[w + 2] ?? 0) * b, l += (t.data[w + 3] ?? 0) * b;
      }
      const h = (s * a + c) * 4;
      o[h] = Math.round(d), o[h + 1] = Math.round(u), o[h + 2] = Math.round(m), o[h + 3] = Math.round(l);
    }
  return { width: a, height: i, data: o };
}
function Ma(t, e) {
  if (e.radius <= 0)
    return It(t);
  const n = Fl(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return xn(t, n, !0);
  if (e.direction === "vertical")
    return xn(t, n, !1);
  const a = xn(t, n, !0);
  return xn(a, n, !1);
}
function Ul(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return It(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, d = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = Ce(r * u * e.tint[0]), n[o + 1] = Ce(s * u * e.tint[1]), n[o + 2] = Ce(c * u * e.tint[2]), n[o + 3] = 255;
    } else
      n[o] = 0, n[o + 1] = 0, n[o + 2] = 0, n[o + 3] = 255;
  }
  const a = Ma(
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
function gi(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function Bl(t, e, n) {
  const a = Math.max(1e-5, e - t), i = mt((n - t) / a);
  return i * i * (3 - 2 * i);
}
function zl(t, e) {
  const [n, a] = gi(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const d = (t.data[o + 3] ?? 255) / 255, [u, m] = gi(r, s, c), l = Math.hypot(u - n, m - a), h = Bl(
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
    i[o] = Ce(r), i[o + 1] = Ce(s), i[o + 2] = Ce(c), i[o + 3] = Ce(d * h);
  }
  return { width: t.width, height: t.height, data: i };
}
function xa(t, e = Ba) {
  const n = Date.now(), a = vo(t.graph), i = /* @__PURE__ */ new Map();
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
      o.set(d.node.id, It(u)), s.push(d.node.id);
      continue;
    }
    r.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(d.node.id, It(l));
        break;
      }
      case "color_grade": {
        o.set(d.node.id, $l(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        l ? o.set(
          d.node.id,
          Pl(u, l, m.params.intensity)
        ) : o.set(d.node.id, It(u));
        break;
      }
      case "transform": {
        o.set(d.node.id, Dl(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? u : u;
        o.set(
          d.node.id,
          Ll(u, l, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        o.set(
          d.node.id,
          Ma(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        o.set(d.node.id, Ma(u, m.params));
        break;
      }
      case "vfx_glow": {
        o.set(d.node.id, Ul(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(d.node.id, zl(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? ya(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? ya(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          d.node.id,
          Al(u, l, m.params)
        );
        break;
      }
      case "output": {
        o.set(d.node.id, It(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? It(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Vl {
  canvas = null;
  capability;
  constructor(e = Ba) {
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
    const n = xa(e, this.capability);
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
const qt = (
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
), jl = (
  /* wgsl */
  `
${qt}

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
), Hl = (
  /* wgsl */
  `
${qt}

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
), Gl = (
  /* wgsl */
  `
${qt}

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
), Wl = (
  /* wgsl */
  `
${qt}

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
), Xl = (
  /* wgsl */
  `
${qt}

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
), ql = (
  /* wgsl */
  `
${qt}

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
function Kl(t) {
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
function Yl(t, e) {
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
function yo() {
  return globalThis.navigator ?? null;
}
function Zl(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function Jl(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : yo();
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
    const i = Zl(a, n.isFallbackAdapter);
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
function Rt(t, e, n, a) {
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
function Ql(t) {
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
class jd {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Vl(Ba);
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
    }, r = await Jl(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : yo();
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
      const h = Rt(
        u,
        "ovs-color-grade",
        jl,
        l
      ), f = Rt(u, "ovs-lut-3d", Hl, l), b = Rt(
        u,
        "ovs-transform-blend",
        Gl,
        l
      ), g = Rt(u, "ovs-blur", Wl, l), _ = Rt(u, "ovs-vfx-glow", Xl, l), w = Rt(
        u,
        "ovs-vfx-chroma-key",
        ql,
        l
      ), p = Rt(
        u,
        "ovs-vfx-transition",
        go,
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
        colorGradePipeline: h,
        lut3dPipeline: f,
        transformBlendPipeline: b,
        blurPipeline: g,
        vfxGlowPipeline: _,
        vfxChromaKeyPipeline: w,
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
      usage: Bt.TEXTURE_BINDING | Bt.COPY_DST
    }), r = wl(n);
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
      usage: hi.UNIFORM | hi.COPY_DST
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
      return this.pendingFrame = e, xa(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), a = this.gpuResources, i = vo(e.graph), o = xa(e, this.capability), r = [], s = [], c = (d, u) => {
      const m = a.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: Bt.TEXTURE_BINDING | Bt.COPY_DST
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
        for (const [S, R] of Object.entries(e.secondarySources))
          l.set(S, c(`ovs-source-${S}`, R));
      let h = null;
      const f = () => (h || (h = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), h), b = /* @__PURE__ */ new Map();
      for (const S of e.luts ?? [])
        b.set(S.id, S);
      const g = (S) => {
        const R = a.device.createTexture({
          label: S,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: Bt.RENDER_ATTACHMENT | Bt.TEXTURE_BINDING
        });
        return r.push(R), R;
      }, _ = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), w = a.context.getCurrentTexture().createView(), p = /* @__PURE__ */ new Map(), k = i.steps.filter(
        (S) => S.willExecute && S.node.kind !== "input" && S.node.kind !== "output"
      ), C = k.length > 0 ? k[k.length - 1].node.id : null, $ = (S, R) => {
        for (let P = R + 1; P < i.steps.length; P++) {
          const M = i.steps[P];
          if (!(!M || !M.reachable || M.node.kind === "output") && (M.primaryInputNodeId === S || M.secondaryInputNodeId === S))
            return !0;
        }
        return !1;
      }, I = (S, R, P) => {
        const M = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${S}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(M);
        const y = a.device.createBindGroup({
          label: `ovs-bg-identity-${S}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: R.createView() },
            { binding: 2, resource: { buffer: M } }
          ]
        }), D = _.beginRenderPass({
          label: `ovs-pass-identity-${S}`,
          colorAttachments: [
            {
              view: P,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        D.setPipeline(a.colorGradePipeline), D.setBindGroup(0, y), D.draw(3, 1, 0, 0), D.end();
      };
      let A = !1;
      for (let S = 0; S < i.steps.length; S++) {
        const R = i.steps[S];
        if (!R.reachable) continue;
        const P = R.primaryInputNodeId !== null ? p.get(R.primaryInputNodeId) ?? m : m, M = R.secondaryInputNodeId !== null ? p.get(R.secondaryInputNodeId) ?? P : P;
        if (!R.willExecute) {
          p.set(R.node.id, P);
          continue;
        }
        const { node: y } = R;
        if (y.kind === "input") {
          const v = l.get(y.params.sourceSlot) ?? m;
          p.set(y.id, v);
          continue;
        }
        if (y.kind === "output") {
          p.set(y.id, P);
          continue;
        }
        const D = y.id === C && !$(y.id, S), N = D ? null : g(`ovs-node-${y.id}`), x = N ? N.createView() : w;
        if (D && (A = !0), y.kind === "blur" || y.kind === "vfx_gaussian_blur") {
          const v = y.params.radius, E = y.kind === "vfx_gaussian_blur" ? y.params.sigma : Math.max(0.5, y.params.radius * 0.5), O = (U, L, z, H, K) => {
            const X = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${U}`,
              new Float32Array([H, K, v, E])
            );
            s.push(X);
            const Y = a.device.createBindGroup({
              label: `ovs-bg-blur-${U}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: L.createView() },
                { binding: 2, resource: { buffer: X } }
              ]
            }), pe = _.beginRenderPass({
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
            pe.setPipeline(a.blurPipeline), pe.setBindGroup(0, Y), pe.draw(3, 1, 0, 0), pe.end();
          };
          if (y.params.direction === "both" && v > 0) {
            const U = g(`ovs-blur-h-${y.id}`);
            O(`${y.id}-h`, P, U.createView(), 1 / Math.max(1, d), 0), O(`${y.id}-v`, U, x, 0, 1 / Math.max(1, u));
          } else {
            const U = y.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), L = y.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            O(y.id, P, x, U, L);
          }
          N && p.set(y.id, N);
          continue;
        }
        const T = _.beginRenderPass({
          label: `ovs-pass-${y.id}`,
          colorAttachments: [
            {
              view: x,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        if (y.kind === "color_grade") {
          const v = this.createUniformBuffer(
            a.device,
            `ovs-u-grade-${y.id}`,
            Kl(y.params)
          );
          s.push(v);
          const E = a.device.createBindGroup({
            label: `ovs-bg-grade-${y.id}`,
            layout: a.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          T.setPipeline(a.colorGradePipeline), T.setBindGroup(0, E), T.draw(3, 1, 0, 0);
        } else if (y.kind === "lut_3d") {
          const v = y.params.lutId ? b.get(y.params.lutId) : void 0;
          if (v) {
            const E = this.getOrUploadLutTexture(a, v), O = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${y.id}`,
              Yl(v, y.params.intensity)
            );
            s.push(O);
            const U = a.device.createBindGroup({
              label: `ovs-bg-lut-${y.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: P.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: E.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: O } }
              ]
            });
            T.setPipeline(a.lut3dPipeline), T.setBindGroup(0, U), T.draw(3, 1, 0, 0);
          } else {
            const E = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${y.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(E);
            const O = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${y.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: P.createView() },
                { binding: 2, resource: { buffer: E } }
              ]
            });
            T.setPipeline(a.colorGradePipeline), T.setBindGroup(0, O), T.draw(3, 1, 0, 0);
          }
        } else if (y.kind === "transform") {
          const v = new Float32Array([
            y.params.translateX / Math.max(1, d),
            y.params.translateY / Math.max(1, u),
            y.params.scaleX,
            y.params.scaleY,
            y.params.rotationDeg * Math.PI / 180,
            y.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            d / Math.max(1, u)
          ]), E = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${y.id}`,
            v
          );
          s.push(E);
          const O = a.device.createBindGroup({
            label: `ovs-bg-xform-${y.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: P.createView() },
              { binding: 3, resource: { buffer: E } }
            ]
          });
          T.setPipeline(a.transformBlendPipeline), T.setBindGroup(0, O), T.draw(3, 1, 0, 0);
        } else if (y.kind === "blend") {
          const v = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            y.params.opacity,
            Ql(y.params.mode),
            d / Math.max(1, u)
          ]), E = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${y.id}`,
            v
          );
          s.push(E);
          const O = a.device.createBindGroup({
            label: `ovs-bg-blend-${y.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: E } }
            ]
          });
          T.setPipeline(a.transformBlendPipeline), T.setBindGroup(0, O), T.draw(3, 1, 0, 0);
        } else if (y.kind === "vfx_glow") {
          const v = this.createUniformBuffer(
            a.device,
            `ovs-u-glow-${y.id}`,
            new Float32Array([
              y.params.threshold,
              y.params.intensity,
              y.params.radius,
              1 / Math.max(1, Math.min(d, u)),
              y.params.tint[0],
              y.params.tint[1],
              y.params.tint[2],
              d / Math.max(1, u)
            ])
          );
          s.push(v);
          const E = a.device.createBindGroup({
            label: `ovs-bg-glow-${y.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          T.setPipeline(a.vfxGlowPipeline), T.setBindGroup(0, E), T.draw(3, 1, 0, 0);
        } else if (y.kind === "vfx_chroma_key") {
          const v = this.createUniformBuffer(
            a.device,
            `ovs-u-chroma-${y.id}`,
            new Float32Array([
              y.params.keyColor[0],
              y.params.keyColor[1],
              y.params.keyColor[2],
              y.params.similarity,
              y.params.smoothness,
              y.params.spillSuppression,
              0,
              0
            ])
          );
          s.push(v);
          const E = a.device.createBindGroup({
            label: `ovs-bg-chroma-${y.id}`,
            layout: a.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: { buffer: v } }
            ]
          });
          T.setPipeline(a.vfxChromaKeyPipeline), T.setBindGroup(0, E), T.draw(3, 1, 0, 0);
        } else if (y.kind === "vfx_transition") {
          const v = Si(y.params.presetId), E = bo(
            y.params.progress,
            y.params.easing ?? "linear"
          ), O = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${y.id}`,
            new Float32Array([
              E,
              v.wgslIndex,
              y.params.smoothness ?? 0.25,
              y.params.strength ?? 0.4,
              y.params.squaresX ?? 16,
              y.params.squaresY ?? 10,
              d / Math.max(1, u),
              0
            ])
          );
          s.push(O);
          const U = a.device.createBindGroup({
            label: `ovs-bg-transition-${y.id}`,
            layout: a.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: P.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: O } }
            ]
          });
          T.setPipeline(a.vfxTransitionPipeline), T.setBindGroup(0, U), T.draw(3, 1, 0, 0);
        }
        T.end(), N && p.set(y.id, N);
      }
      if (!A) {
        const S = p.get(i.outputNodeId) ?? m;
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
  Cd as $,
  fd as A,
  Ic as B,
  Ba as C,
  ei as D,
  Rd as E,
  tn as F,
  W as G,
  Od as H,
  Pd as I,
  Nd as J,
  $d as K,
  Fd as L,
  Aa as M,
  Je as N,
  kd as O,
  Ra as P,
  Pa as Q,
  io as R,
  yd as S,
  G as T,
  Md as U,
  vd as V,
  jd as W,
  pl as X,
  bl as Y,
  Ad as Z,
  Ml as _,
  Vd as a,
  pd as a0,
  gd as a1,
  bd as a2,
  Yr as a3,
  md as a4,
  zd as a5,
  Dd as a6,
  Ld as a7,
  Ud as a8,
  Bd as a9,
  ss as aa,
  id as ab,
  rd as ac,
  ld as ad,
  ya as b,
  El as c,
  cs as d,
  vo as e,
  Xi as f,
  ds as g,
  ud as h,
  ad as i,
  cd as j,
  dd as k,
  od as l,
  sd as m,
  gs as n,
  Ta as o,
  Jl as p,
  Td as q,
  xa as r,
  Ed as s,
  Sd as t,
  _d as u,
  wd as v,
  Id as w,
  Or as x,
  hd as y,
  xd as z
};
