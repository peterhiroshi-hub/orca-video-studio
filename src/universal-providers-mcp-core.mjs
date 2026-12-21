// Pure-Node v22 ESM implementation of OVS Universal Media Provider 3-Primitive Core (`Item #1093 Slice B`).
// Zero external npm imports (`node:*` built-ins only), zero `document` dependency, strict SSRF host allowlists,
// $0.00 local OpenAPI 3.0 / JSON Schema preflight, 15m schema LRU cache, BudgetGuardConfig + unconditional
// pricingUnknown pause, single-use HMAC-bound approvalToken, anti-symlink local file bridging, and .glb magic check.

import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export const UNIVERSAL_PROVIDER_TOOL_NAMES = Object.freeze({
  SEARCH_PROVIDER_MODELS: 'ovs_search_provider_models',
  GET_PROVIDER_MODEL_SCHEMA: 'ovs_get_provider_model_schema',
  INVOKE_PROVIDER_MODEL: 'ovs_invoke_provider_model'
})

export const DEFAULT_UNKNOWN_PRICING_CEILING_USD = 0.5
export const DEFAULT_SCHEMA_CACHE_TTL_MS = 15 * 60 * 1000
const DEFAULT_SCHEMA_CACHE_MAX_ENTRIES = 256
const DEFAULT_APPROVAL_TTL_MS = 15 * 60 * 1000
const MAX_APPROVAL_TOKENS = 5000
const DEFAULT_MAX_LOCAL_FILE_BYTES = 16 * 1024 * 1024
const DEFAULT_MAX_MEDIA_DOWNLOAD_BYTES = 50 * 1024 * 1024
const DEFAULT_POLL_BACKOFF_MS = Object.freeze([1000, 2000, 3000])
const DEFAULT_MAX_POLL_ATTEMPTS = 120
const GLTF_BINARY_MAGIC_LE = 0x46546c67 // "glTF"

export const DEFAULT_BUDGET_GUARD_CONFIG = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5.0,
  cycleCostCapUsd: 20.0,
  cyclePeriod: 'monthly',
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: true
})

export const UNIVERSAL_ASSET_MODALITIES = Object.freeze([
  'image',
  'video',
  '3d',
  'audio',
  'upscale',
  'relight',
  'segmentation',
  'any'
])

export const OFFLINE_FEATURED_FAL_MODELS = Object.freeze([
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v2.1/master/image-to-video',
    displayName: 'Kling 2.1 Master (Image-to-Video)',
    modality: 'video',
    category: 'image-to-video',
    description: 'Cinematic video generation from reference frame.',
    unitPriceUsd: 0.35,
    pricingUnit: 'generation',
    source: 'offline_featured_hint'
  }),
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/veo3',
    displayName: 'Google Veo 3 (Commercial Video)',
    modality: 'video',
    category: 'text-to-video',
    description: 'Photoreal commercial video generation.',
    unitPriceUsd: 0.5,
    pricingUnit: 'generation',
    source: 'offline_featured_hint'
  }),
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/wan/v2.2/text-to-video',
    displayName: 'Wan 2.2 (Fast Draft Video)',
    modality: 'video',
    category: 'text-to-video',
    description: 'Fast draft text-to-video generation.',
    unitPriceUsd: 0.14,
    pricingUnit: 'generation',
    source: 'offline_featured_hint'
  }),
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/flux-pro/v1.1-ultra',
    displayName: 'Flux 1.1 Pro Ultra (Still Frame)',
    modality: 'image',
    category: 'text-to-image',
    description: 'High-resolution photoreal keyframe synthesis.',
    unitPriceUsd: 0.06,
    pricingUnit: 'generation',
    source: 'offline_featured_hint'
  }),
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    displayName: 'Flux Schnell (Fast Still Draft)',
    modality: 'image',
    category: 'text-to-image',
    description: 'Ultra-fast keyframe draft.',
    unitPriceUsd: 0.015,
    pricingUnit: 'generation',
    source: 'offline_featured_hint'
  }),
  Object.freeze({
    providerId: 'fal',
    modelId: 'fal-ai/trellis',
    displayName: 'TRELLIS (Image-to-3D GLB)',
    modality: '3d',
    category: 'image-to-3d',
    description: '3D mesh (.glb) generation from reference image.',
    unitPriceUsd: null,
    pricingUnit: null,
    source: 'offline_featured_hint'
  })
])

const FAL_PLATFORM_API_HOST = 'api.fal.ai'
const FAL_QUEUE_BASE_URL = 'https://queue.fal.run'
const FAL_CONTROL_PLANE_HOST = 'queue.fal.run'
const FAL_MEDIA_ROOT_DOMAIN = 'fal.media'

const IPV4_LITERAL_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/
const DNS_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/
const FAL_ENDPOINT_ID_REGEX = /^[a-z0-9-]+\/[a-z0-9._/-]+$/
const FORBIDDEN_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const MAX_SCHEMA_DEPTH = 32
const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1', '[::1]'])
const FILE_KEY_RE =
  /(?:^|_)(?:image|images|start_image|end_image|first_frame|last_frame|video|videos|audio|audios|mask|mesh|meshes|glb|file|media|depth|pose|model|object|3d_model|reference_image|reference_images|reference_video|reference_videos|reference_audio|reference_audios)(?:_url|_urls|_uri|_path)?$/i

export const ASSET_REFERENCE_KINDS = Object.freeze([
  'character',
  'product_sku',
  'scene',
  'brand_palette',
  'lut_preset',
  '3d_model',
  '3d',
  'audio'
])

export const FRAMING_ANCHORS = Object.freeze(['close_up', 'medium', 'wide', 'product_hero'])

export const ASSET_KIND_SUBDIR_MAP = Object.freeze({
  character: 'assets/characters',
  product_sku: 'assets/products',
  scene: 'assets/scenes',
  '3d_model': 'assets/3d',
  '3d': 'assets/3d',
  audio: 'assets/audio',
  brand_palette: 'assets/palettes',
  lut_preset: 'assets/luts'
})

export function getAssetSubdirForKind(kind) {
  if (typeof kind !== 'string' || !Object.prototype.hasOwnProperty.call(ASSET_KIND_SUBDIR_MAP, kind)) {
    throw new UniversalProviderError('INVALID_REGISTER_AS_ASSET', `Unsupported asset kind "${String(kind)}"`, 400)
  }
  return ASSET_KIND_SUBDIR_MAP[kind]
}
const PEM_PRIVATE_KEY_PATTERN = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/gi
const DIGEST_AUTH_PREFIX_RE = /authorization\s*:\s*digest[ \t]+/gi
const DIGEST_KEY_FOLLOWED_BY_EQ_RE = /^[A-Za-z0-9_-]+[ \t]*=[ \t]*/

function scanDigestQuotedValue(text, startIdx, quoteMode) {
  const len = text.length
  let i = startIdx
  let braceDepth = 0
  let firstOuterBraceIdx = -1

  if (quoteMode === 'json_double') {
    while (i < len) {
      const ch = text[i]
      if (ch === '\r' || ch === '\n' || ch === '"') {
        return {
          closed: false,
          endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : i
        }
      }
      if (ch === '{') {
        braceDepth += 1
        i += 1
        continue
      }
      if (ch === '}') {
        if (braceDepth > 0) {
          braceDepth -= 1
        } else if (firstOuterBraceIdx === -1) {
          firstOuterBraceIdx = i
        }
        i += 1
        continue
      }
      if (ch === '\\') {
        if (i + 1 >= len) {
          return {
            closed: false,
            endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : i + 1
          }
        }
        const next = text[i + 1]
        if (next === '"') {
          return { closed: true, endIdx: i + 2 }
        }
        if (next === '\\') {
          if (i + 2 < len && text[i + 2] === '\\' && i + 3 < len && (text[i + 3] === '"' || text[i + 3] === '\\')) {
            i += 4
            continue
          }
          if (i + 2 < len && text[i + 2] !== '\r' && text[i + 2] !== '\n' && text[i + 2] !== '"') {
            i += 3
            continue
          }
          i += 2
          continue
        }
        if (next === '\r' || next === '\n') {
          return {
            closed: false,
            endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : i
          }
        }
        i += 2
        continue
      }
      i += 1
    }
    return {
      closed: false,
      endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : len
    }
  }

  const quoteChar = quoteMode === 'single' ? "'" : '"'
  while (i < len) {
    const ch = text[i]
    if (ch === '\r' || ch === '\n') {
      return {
        closed: false,
        endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : i
      }
    }
    if (ch === quoteChar) {
      return { closed: true, endIdx: i + 1 }
    }
    if (ch === '{') {
      braceDepth += 1
      i += 1
      continue
    }
    if (ch === '}') {
      if (braceDepth > 0) {
        braceDepth -= 1
      } else if (firstOuterBraceIdx === -1) {
        firstOuterBraceIdx = i
      }
      i += 1
      continue
    }
    if (ch === '\\') {
      if (i + 1 < len && text[i + 1] !== '\r' && text[i + 1] !== '\n') {
        i += 2
        continue
      }
      return {
        closed: false,
        endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : i + 1
      }
    }
    i += 1
  }
  return {
    closed: false,
    endIdx: firstOuterBraceIdx !== -1 ? firstOuterBraceIdx : len
  }
}

function findDigestHeaderEnd(text, bodyStart) {
  const len = text.length
  if (bodyStart >= len) return -1
  if (text.startsWith('[REDACTED]', bodyStart)) return -1

  let pos = bodyStart
  const firstKeyMatch = DIGEST_KEY_FOLLOWED_BY_EQ_RE.exec(text.slice(pos, Math.min(len, pos + 256)))
  if (firstKeyMatch) {
    while (pos < len) {
      const keyMatch = DIGEST_KEY_FOLLOWED_BY_EQ_RE.exec(text.slice(pos, Math.min(len, pos + 256)))
      if (!keyMatch) break
      pos += keyMatch[0].length
      if (pos >= len) break

      if (text[pos] === '\\' && pos + 1 < len && text[pos + 1] === '"') {
        const res = scanDigestQuotedValue(text, pos + 2, 'json_double')
        pos = res.endIdx
        if (!res.closed) break
      } else if (text[pos] === '"') {
        const res = scanDigestQuotedValue(text, pos + 1, 'double')
        pos = res.endIdx
        if (!res.closed) break
      } else if (text[pos] === "'") {
        const res = scanDigestQuotedValue(text, pos + 1, 'single')
        pos = res.endIdx
        if (!res.closed) break
      } else {
        const unquotedStart = pos
        while (pos < len && !/[\s"',;{}[\]()\\]/.test(text[pos])) {
          pos += 1
        }
        if (pos === unquotedStart) break
      }

      let sep = pos
      while (sep < len && (text[sep] === ' ' || text[sep] === '\t')) sep += 1
      if (sep < len && text[sep] === ',') {
        sep += 1
        while (sep < len && (text[sep] === ' ' || text[sep] === '\t')) sep += 1
        if (DIGEST_KEY_FOLLOWED_BY_EQ_RE.test(text.slice(sep, Math.min(len, sep + 256)))) {
          pos = sep
          continue
        }
      }
      break
    }
    return pos > bodyStart ? pos : -1
  }

  if (text[pos] === '\\' && pos + 1 < len && text[pos + 1] === '"') {
    return scanDigestQuotedValue(text, pos + 2, 'json_double').endIdx
  }
  if (text[pos] === '"') {
    return scanDigestQuotedValue(text, pos + 1, 'double').endIdx
  }
  if (text[pos] === "'") {
    return scanDigestQuotedValue(text, pos + 1, 'single').endIdx
  }
  while (pos < len && !/[\s"',;{}[\]]/.test(text[pos])) {
    pos += 1
  }
  return pos > bodyStart ? pos : -1
}

function redactAuthorizationDigestHeaders(text) {
  if (typeof text !== 'string' || !text.toLowerCase().includes('digest')) return text
  DIGEST_AUTH_PREFIX_RE.lastIndex = 0
  let out = ''
  let lastEmit = 0
  let match
  while ((match = DIGEST_AUTH_PREFIX_RE.exec(text)) !== null) {
    const start = match.index
    if (start < lastEmit) {
      DIGEST_AUTH_PREFIX_RE.lastIndex = lastEmit
      continue
    }
    if (start > 0 && /[A-Za-z0-9_]/.test(text[start - 1])) {
      continue
    }
    const bodyStart = start + match[0].length
    const endIdx = findDigestHeaderEnd(text, bodyStart)
    if (endIdx <= bodyStart) {
      continue
    }
    out += text.slice(lastEmit, start) + 'Authorization: Digest [REDACTED]'
    lastEmit = endIdx
    DIGEST_AUTH_PREFIX_RE.lastIndex = endIdx
  }
  if (lastEmit === 0) return text
  return out + text.slice(lastEmit)
}
const SENSITIVE_PATTERN =
  /(?:(?<![A-Za-z0-9_])Authorization\s*:\s*(?:Key|Bearer|Basic|Token|ApiKey)\s+[^\s"',;]+|\b(?:Key|Bearer)\s+[A-Za-z0-9._~+/=:-]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bsk-[A-Za-z0-9_-]{6,}|(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}|github_pat_[A-Za-z0-9_]{6,})/gi
const SENSITIVE_KEY_HEADER_PATTERN = /(?<![A-Za-z0-9])Key\s+\S+/g

export class UniversalProviderError extends Error {
  constructor(code, message, statusCode = 400, extra = {}) {
    super(scrubProviderSecrets(String(message || code)))
    this.name = 'UniversalProviderError'
    this.code = code
    this.statusCode = statusCode
    this.extra = extra
  }

  toPayload(extraSecrets = []) {
    return {
      ok: false,
      statusCode: this.statusCode,
      code: this.code,
      messageZh: scrubProviderSecrets(this.message, extraSecrets),
      ...scrubProviderValue(this.extra, extraSecrets)
    }
  }
}

export function scrubProviderSecrets(text, extraSecrets = []) {
  if (typeof text !== 'string') return ''
  let out = redactAuthorizationDigestHeaders(
    text.replace(PEM_PRIVATE_KEY_PATTERN, '[REDACTED_PRIVATE_KEY]')
  )
    .replace(SENSITIVE_PATTERN, (match) => {
      if (/^authorization\s*:/i.test(match)) return 'Authorization: [REDACTED]'
      if (/^key\s+/i.test(match)) return 'Key [REDACTED]'
      if (/^bearer\s+/i.test(match)) return 'Bearer [REDACTED]'
      return '[REDACTED]'
    })
    .replace(SENSITIVE_KEY_HEADER_PATTERN, 'Key [REDACTED]')
  const envSecrets = [
    process.env.FAL_KEY,
    process.env.FAL_API_KEY,
    process.env.OVS_FAL_KEY,
    process.env.COMFYUI_API_KEY,
    process.env.OVS_COMFYUI_API_KEY,
    ...extraSecrets
  ]
    .filter((v) => typeof v === 'string' && v.trim().length >= 4)
    .map((v) => v.trim())
    .sort((a, b) => b.length - a.length)

  for (const secret of envSecrets) {
    out = out.split(secret).join('[REDACTED]')
  }
  return out
}

export function scrubProviderValue(value, extraSecrets = [], depth = 0) {
  if (depth > 10) return '[TRUNCATED]'
  if (typeof value === 'string') return scrubProviderSecrets(value, extraSecrets)
  if (Array.isArray(value)) {
    return value.map((item) => scrubProviderValue(item, extraSecrets, depth + 1))
  }
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_PROTO_KEYS.has(k)) continue
      out[k] = scrubProviderValue(v, extraSecrets, depth + 1)
    }
    return out
  }
  return value
}

function isPlainObjectStrict(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function assertNoForbiddenKeysRecursive(value, label, depth = 0) {
  if (depth > 16 || value === null || typeof value !== 'object') return
  if (Array.isArray(value)) {
    for (const item of value) assertNoForbiddenKeysRecursive(item, label, depth + 1)
    return
  }
  for (const forbidden of FORBIDDEN_PROTO_KEYS) {
    if (Object.prototype.hasOwnProperty.call(value, forbidden)) {
      throw new UniversalProviderError(
        'INVALID_SCHEMA',
        `拒绝保留字段 ${forbidden}（${label}）。`,
        400
      )
    }
  }
  for (const key of Object.keys(value)) {
    assertNoForbiddenKeysRecursive(value[key], `${label}.${key}`, depth + 1)
  }
}

export function canonicalJsonStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalJsonStringify(item === undefined ? null : item)).join(',')}]`
  }
  const keys = Object.keys(value)
    .filter((k) => value[k] !== undefined && !FORBIDDEN_PROTO_KEYS.has(k))
    .sort()
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJsonStringify(value[k])}`).join(',')}}`
}

function sha256Hex(input) {
  return createHash('sha256').update(input).digest('hex')
}

export function computeCanonicalInputSha256(input) {
  return sha256Hex(canonicalJsonStringify(input ?? {}))
}

function normalizeExactUsd(value, label = 'usd') {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new UniversalProviderError('INVALID_BUDGET', `${label} must be a finite number`, 400)
  }
  return Math.max(0, Math.round(value * 1_000_000) / 1_000_000)
}

function exceedsUsdCap(amount, cap) {
  return amount > cap + 1e-9
}

export function isValidFalEndpointId(endpointId) {
  if (typeof endpointId !== 'string') return false
  if (endpointId.length < 3 || endpointId.length > 160) return false
  if (FORBIDDEN_PROTO_KEYS.has(endpointId)) return false
  if (!FAL_ENDPOINT_ID_REGEX.test(endpointId)) return false
  if (
    endpointId.includes('..') ||
    endpointId.includes('//') ||
    endpointId.includes('\\') ||
    endpointId.includes('?') ||
    endpointId.includes('#') ||
    endpointId.includes('@') ||
    endpointId.includes(':') ||
    /[\u0000-\u0020\u007f]/.test(endpointId)
  ) {
    return false
  }
  if (endpointId.startsWith('-') || endpointId.startsWith('/') || endpointId.endsWith('/')) return false
  const segments = endpointId.split('/')
  if (segments.length < 2) return false
  if ((segments[0] === 'workflows' || segments[0] === 'comfy') && segments.length < 3) return false
  for (const seg of segments) {
    if (
      !seg ||
      seg === '.' ||
      seg === '..' ||
      seg.startsWith('.') ||
      seg.endsWith('.') ||
      FORBIDDEN_PROTO_KEYS.has(seg)
    ) {
      return false
    }
  }
  return true
}

/**
 * Resolves the canonical queue base app ID (`<owner>/<app>`, or
 * `workflows/<owner>/<app>` / `comfy/<owner>/<app>`) used by `queue.fal.run`
 * for `/requests/{request_id}` status, response, and cancel routes.
 */
export function resolveFalQueueBaseAppId(modelId) {
  if (!isValidFalEndpointId(modelId)) {
    throw new UniversalProviderError(
      'INVALID_FAL_ENDPOINT',
      `Invalid fal endpointId "${String(modelId ?? '')}"`,
      400
    )
  }
  const segments = modelId.split('/')
  if (segments[0] === 'workflows' || segments[0] === 'comfy') {
    if (segments.length < 3) {
      throw new UniversalProviderError(
        'INVALID_FAL_ENDPOINT',
        `Invalid fal endpointId "${modelId}"`,
        400
      )
    }
    return segments.slice(0, 3).join('/')
  }
  return segments.slice(0, 2).join('/')
}

export function isValidComfyModelId(modelId) {
  if (typeof modelId !== 'string') return false
  const trimmed = modelId.trim()
  if (!trimmed || trimmed.length > 200) return false
  if (FORBIDDEN_PROTO_KEYS.has(trimmed)) return false
  if (
    trimmed.includes('..') ||
    trimmed.includes('//') ||
    trimmed.includes('\\') ||
    trimmed.includes('?') ||
    trimmed.includes('#') ||
    /[\u0000-\u001f\u007f]/.test(trimmed)
  ) {
    return false
  }
  return true
}

function isIpLiteralOrPrivateHost(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/\.$/, '')
  if (!h) return true
  if (h.startsWith('[') || h.includes(':')) return true
  if (IPV4_LITERAL_RE.test(h)) return true
  if (/^0x[0-9a-f]+$/i.test(h) || /^\d+$/.test(h)) return true
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local')) return true
  return false
}

function parseStrictHttpsUrl(rawUrl, purpose) {
  if (typeof rawUrl !== 'string' || rawUrl.trim().length === 0) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', `SSRF_HOST_BLOCKED: empty ${purpose} URL`, 403)
  }
  if (/[\u0000-\u0020\u007f-\u009f\s]/.test(rawUrl)) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ${purpose} URL contains whitespace or control characters`,
      403
    )
  }
  let parsed
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', `SSRF_HOST_BLOCKED: malformed ${purpose} URL`, 403)
  }
  if (parsed.protocol !== 'https:') {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ${purpose} URL must use strict https: protocol (received "${parsed.protocol}")`,
      403
    )
  }
  if (parsed.username.length > 0 || parsed.password.length > 0) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ${purpose} URL must not embed credentials`,
      403
    )
  }
  if (parsed.port !== '' && parsed.port !== '443') {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ${purpose} URL must use default HTTPS port 443 (received port "${parsed.port}")`,
      403
    )
  }
  if (isIpLiteralOrPrivateHost(parsed.hostname)) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: IP literal or loopback/private host "${parsed.hostname}" is strictly forbidden`,
      403
    )
  }
  return parsed
}

export function assertFalPlatformApiUrl(rawUrl) {
  const parsed = parseStrictHttpsUrl(rawUrl, 'fal Platform API')
  const route = /^https:\/\/api\.fal\.ai(?::443)?(\/v1\/models(?:\/pricing)?)(?:\?([^#]*))?$/.exec(rawUrl)
  if (parsed.hostname.toLowerCase() !== FAL_PLATFORM_API_HOST || !route) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: invalid fal Platform API route', 403)
  }
  const allowed =
    route[1] === '/v1/models'
      ? ['status', 'q', 'category', 'cursor', 'limit', 'endpoint_id', 'expand']
      : ['endpoint_id']
  const queryPart = route[2]
  if (queryPart !== undefined) {
    if (queryPart.length === 0) {
      throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: invalid fal Platform API query', 403)
    }
    for (const parameter of queryPart.split('&')) {
      const separator = parameter.indexOf('=')
      const name = separator > 0 ? parameter.slice(0, separator) : ''
      const rawValue = separator > 0 ? parameter.slice(separator + 1) : ''
      let value = ''
      try {
        value = decodeURIComponent(rawValue.replace(/\+/g, ' '))
      } catch {
        throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: malformed query encoding', 403)
      }
      if (separator <= 0 || !allowed.includes(name) || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(value)) {
        throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: invalid fal Platform API query', 403)
      }
      if (name === 'expand' && value !== 'openapi-3.0') {
        throw new UniversalProviderError(
          'SSRF_HOST_BLOCKED',
          "SSRF_HOST_BLOCKED: fal Platform API expand must equal 'openapi-3.0'",
          403
        )
      }
      if (name === 'endpoint_id' && !isValidFalEndpointId(value)) {
        throw new UniversalProviderError(
          'SSRF_HOST_BLOCKED',
          'SSRF_HOST_BLOCKED: invalid endpoint_id in fal Platform API query',
          403
        )
      }
    }
  }
  return parsed.toString()
}

export function assertFalControlPlaneUrl(rawUrl) {
  const parsed = parseStrictHttpsUrl(rawUrl, 'fal control-plane')
  const host = parsed.hostname.toLowerCase()
  if (host !== FAL_CONTROL_PLANE_HOST) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: control-plane host "${host}" is not allowlisted (only "${FAL_CONTROL_PLANE_HOST}" is permitted)`,
      403
    )
  }
  return parsed.toString()
}

export function assertFalMediaDownloadUrl(rawUrl) {
  const parsed = parseStrictHttpsUrl(rawUrl, 'fal media download')
  const host = parsed.hostname.toLowerCase()
  if (host === FAL_MEDIA_ROOT_DOMAIN) {
    return parsed.toString()
  }
  const suffix = `.${FAL_MEDIA_ROOT_DOMAIN}`
  if (!host.endsWith(suffix)) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: media download host "${host}" is not allowlisted (only "${FAL_MEDIA_ROOT_DOMAIN}" or "*.${FAL_MEDIA_ROOT_DOMAIN}" is permitted)`,
      403
    )
  }
  const subPart = host.slice(0, -suffix.length)
  const labels = subPart.split('.')
  if (labels.length === 0 || labels.some((label) => !DNS_LABEL_RE.test(label))) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', `SSRF_HOST_BLOCKED: invalid media subdomain "${host}"`, 403)
  }
  return parsed.toString()
}

export function assertFalMediaReferenceUrl(rawUrl) {
  const parsed = parseStrictHttpsUrl(rawUrl, 'fal media reference')
  const labels = parsed.hostname.replace(/\.$/, '').split('.')
  if (
    !/^https:\/\/[^/?#@\\]+(?=[/?#]|$)/i.test(rawUrl) ||
    rawUrl.includes('\\') ||
    labels.length < 2 ||
    labels.some((label) => !DNS_LABEL_RE.test(label))
  ) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: invalid fal media reference URL', 403)
  }
  return rawUrl
}

export function assertComfyUiAuthorizedUrl(rawUrl, options = {}) {
  let parsed
  try {
    parsed = new URL(String(rawUrl || ''))
  } catch {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: malformed ComfyUI URL', 403)
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', `SSRF_HOST_BLOCKED: disallowed ComfyUI protocol "${parsed.protocol}"`, 403)
  }
  if (parsed.username || parsed.password) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: credentials in ComfyUI URL are forbidden', 403)
  }
  const host = parsed.hostname.toLowerCase()
  const extraHosts = new Set(
    Array.isArray(options.allowedLocalHosts)
      ? options.allowedLocalHosts.map((h) => String(h).toLowerCase())
      : []
  )
  const isLoopbackOrAllowlisted = LOOPBACK_HOSTS.has(host) || extraHosts.has(host)
  if (!isLoopbackOrAllowlisted) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ComfyUI host "${parsed.hostname}" is outside authorized local/loopback boundary`,
      403
    )
  }
  if (options.configuredOrigin && parsed.origin !== options.configuredOrigin) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: ComfyUI origin "${parsed.origin}" does not match configured origin "${options.configuredOrigin}"`,
      403
    )
  }
  return parsed.toString().replace(/\/+$/, '')
}

export function assertLoopbackDesktopBridgeUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: empty desktopBridgeUrl', 403)
  }
  let parsed
  try {
    parsed = new URL(rawUrl.trim())
  } catch {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: malformed desktopBridgeUrl', 403)
  }
  if (parsed.protocol !== 'http:') {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: desktopBridgeUrl must use http: loopback (received "${parsed.protocol}")`,
      403
    )
  }
  if (parsed.username || parsed.password) {
    throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: credentials in desktopBridgeUrl are forbidden', 403)
  }
  if (!LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new UniversalProviderError(
      'SSRF_HOST_BLOCKED',
      `SSRF_HOST_BLOCKED: desktopBridgeUrl host "${parsed.hostname}" is not loopback`,
      403
    )
  }
  return parsed.toString().replace(/\/+$/, '')
}

function getHeaderCI(headers, name) {
  if (!headers) return undefined
  const target = name.toLowerCase()
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === target) return v
  }
  return undefined
}

// ============================================================================
// OpenAPI 3.0 & $0.00 Zero-Dependency JSON Schema Preflight
// ============================================================================

function resolveRef(node, root, seen = new Set(), depth = 0) {
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(node)) return node
  if (typeof node.$ref === 'string') {
    const ref = node.$ref
    if (seen.has(ref) || !ref.startsWith('#/')) return {}
    seen.add(ref)
    let cur = root
    for (const seg of ref.slice(2).split('/')) {
      const decodedSeg = seg.replace(/~1/g, '/').replace(/~0/g, '~')
      if (
        FORBIDDEN_PROTO_KEYS.has(decodedSeg) ||
        !isPlainObjectStrict(cur) ||
        !Object.prototype.hasOwnProperty.call(cur, decodedSeg)
      ) {
        cur = undefined
        break
      }
      cur = cur[decodedSeg]
    }
    const resolved = cur !== undefined ? resolveRef(cur, root, seen, depth + 1) : undefined
    seen.delete(ref)
    if (!isPlainObjectStrict(resolved)) return {}
    const siblingEntries = Object.entries(node).filter(
      ([k]) => k !== '$ref' && !FORBIDDEN_PROTO_KEYS.has(k)
    )
    if (siblingEntries.length === 0) return resolved
    const siblingObj = resolveRef(Object.fromEntries(siblingEntries), root, seen, depth + 1)
    return isPlainObjectStrict(siblingObj) ? { ...resolved, ...siblingObj } : resolved
  }
  const out = {}
  for (const [k, v] of Object.entries(node)) {
    if (FORBIDDEN_PROTO_KEYS.has(k)) continue
    if (k === 'properties' && isPlainObjectStrict(v)) {
      const props = {}
      for (const [pk, pv] of Object.entries(v)) {
        if (!FORBIDDEN_PROTO_KEYS.has(pk)) {
          props[pk] = resolveRef(pv, root, seen, depth + 1)
        }
      }
      out[k] = props
    } else if (k === 'items') {
      out[k] = resolveRef(v, root, seen, depth + 1)
    } else if ((k === 'anyOf' || k === 'oneOf' || k === 'allOf') && Array.isArray(v)) {
      out[k] = v.map((item) => resolveRef(item, root, seen, depth + 1))
    } else if (k === 'additionalProperties' && isPlainObjectStrict(v)) {
      out[k] = resolveRef(v, root, seen, depth + 1)
    } else {
      out[k] = v
    }
  }
  return out
}

function isBinaryFileProp(rawProp, depth = 0) {
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(rawProp)) return false
  const itemProp = isPlainObjectStrict(rawProp.items) ? rawProp.items : {}
  const fmt = rawProp.format ?? itemProp.format
  if (rawProp['x-fal-file-input'] === true || fmt === 'binary') return true
  if (Array.isArray(rawProp.allOf)) {
    return rawProp.allOf.some((sub) => isBinaryFileProp(sub, depth + 1))
  }
  return false
}

function collectLocalFileFields(schema, depth = 0, fields = new Set()) {
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(schema)) return Array.from(fields)
  const props = isPlainObjectStrict(schema.properties) ? schema.properties : {}
  for (const [key, rawProp] of Object.entries(props)) {
    if (FORBIDDEN_PROTO_KEYS.has(key)) continue
    if (FILE_KEY_RE.test(key) || isBinaryFileProp(rawProp)) {
      fields.add(key)
    }
  }
  if (Array.isArray(schema.allOf)) {
    for (const sub of schema.allOf) {
      if (isPlainObjectStrict(sub)) collectLocalFileFields(sub, depth + 1, fields)
    }
  }
  return Array.from(fields)
}

function collectRequiredFields(schema, depth = 0, reqs = new Set()) {
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(schema)) return Array.from(reqs)
  if (Array.isArray(schema.required)) {
    for (const r of schema.required) {
      if (typeof r === 'string') reqs.add(r)
    }
  }
  if (Array.isArray(schema.allOf)) {
    for (const sub of schema.allOf) {
      if (isPlainObjectStrict(sub)) collectRequiredFields(sub, depth + 1, reqs)
    }
  }
  return Array.from(reqs)
}

export function extractOpenApi3ModelSchema(rawDoc) {
  const doc = isPlainObjectStrict(rawDoc) ? rawDoc : {}
  let rawInput
  let rawOutput
  if (isPlainObjectStrict(doc.paths)) {
    for (const pathItem of Object.values(doc.paths)) {
      if (!isPlainObjectStrict(pathItem)) continue
      const op = isPlainObjectStrict(pathItem.post)
        ? pathItem.post
        : isPlainObjectStrict(pathItem.put)
          ? pathItem.put
          : undefined
      if (!op) continue
      const reqBody = isPlainObjectStrict(op.requestBody) ? op.requestBody : undefined
      const reqContent = isPlainObjectStrict(reqBody?.content) ? reqBody.content : undefined
      const appJson = isPlainObjectStrict(reqContent?.['application/json'])
        ? reqContent['application/json']
        : undefined
      if (appJson?.schema) rawInput = appJson.schema
      const responses = isPlainObjectStrict(op.responses) ? op.responses : undefined
      const okResp = isPlainObjectStrict(responses?.['200']) ? responses['200'] : undefined
      const okContent = isPlainObjectStrict(okResp?.content) ? okResp.content : undefined
      const okJson = isPlainObjectStrict(okContent?.['application/json'])
        ? okContent['application/json']
        : undefined
      if (okJson?.schema) rawOutput = okJson.schema
      if (rawInput) break
    }
  }
  const schemas =
    isPlainObjectStrict(doc.components) && isPlainObjectStrict(doc.components.schemas)
      ? doc.components.schemas
      : undefined
  if (!rawInput && schemas) {
    const entry = Object.entries(schemas).find(([k]) => /input$/i.test(k)) ?? Object.entries(schemas)[0]
    rawInput = entry?.[1]
  }
  if (!rawOutput && schemas) {
    const entry = Object.entries(schemas).find(([k]) => /output$/i.test(k))
    rawOutput = entry?.[1]
  }
  const isStandaloneSchema =
    isPlainObjectStrict(doc.properties) ||
    typeof doc.type === 'string' ||
    typeof doc.$ref === 'string' ||
    Array.isArray(doc.allOf) ||
    Array.isArray(doc.anyOf) ||
    Array.isArray(doc.oneOf)
  const inputRefRoot =
    isPlainObjectStrict(rawInput) && isPlainObjectStrict(rawInput.$defs) && !isPlainObjectStrict(doc.$defs)
      ? { ...doc, $defs: rawInput.$defs }
      : doc
  const resolvedInput = rawInput
    ? resolveRef(rawInput, inputRefRoot)
    : isStandaloneSchema
      ? resolveRef(doc, doc)
      : { type: 'object', properties: {}, additionalProperties: true }
  const inputJsonSchema = isPlainObjectStrict(resolvedInput) ? resolvedInput : { type: 'object' }
  const outputJsonSchema = rawOutput ? resolveRef(rawOutput, doc) : undefined
  const requiredFields = collectRequiredFields(inputJsonSchema)
  const localFileFields = collectLocalFileFields(inputJsonSchema)
  return {
    inputJsonSchema,
    ...(outputJsonSchema ? { outputJsonSchema } : {}),
    requiredFields,
    localFileFields
  }
}

function matchesType(value, expected, nullable) {
  if (value === null) return expected === 'null' || nullable
  if (expected === 'array') return Array.isArray(value)
  if (expected === 'object') return isPlainObjectStrict(value)
  if (expected === 'integer') return typeof value === 'number' && Number.isInteger(value)
  if (expected === 'number') return typeof value === 'number' && Number.isFinite(value)
  return typeof value === expected
}

function validateNode(value, schema, nodePath, issues, depth = 0) {
  if (depth > MAX_SCHEMA_DEPTH) {
    issues.push({
      path: nodePath,
      message: `schema validation exceeded max depth (${MAX_SCHEMA_DEPTH})`,
      hint: `Reduce schema nesting depth at ${nodePath}`
    })
    return
  }
  if (!isPlainObjectStrict(schema)) return
  if (Array.isArray(schema.allOf) && schema.allOf.length > 0) {
    for (const subSchema of schema.allOf) {
      validateNode(value, subSchema, nodePath, issues, depth + 1)
    }
  }
  const branches = Array.isArray(schema.anyOf)
    ? schema.anyOf
    : Array.isArray(schema.oneOf)
      ? schema.oneOf
      : null
  if (branches && branches.length > 0) {
    const hits = branches.filter((b) => {
      const sub = []
      validateNode(value, b, nodePath, sub, depth + 1)
      return sub.length === 0
    }).length
    if ((Array.isArray(schema.anyOf) && hits === 0) || (Array.isArray(schema.oneOf) && hits !== 1)) {
      issues.push({
        path: nodePath,
        message: 'value does not match allowed schema variant',
        hint: `Provide a valid value for ${nodePath}`
      })
      return
    }
  }
  const nullable = schema.nullable === true
  if (schema.type !== undefined) {
    const types = Array.isArray(schema.type)
      ? schema.type.filter((t) => typeof t === 'string')
      : [String(schema.type)]
    if (!types.some((t) => matchesType(value, t, nullable))) {
      issues.push({
        path: nodePath,
        message: `expected ${types.join('|')}, got ${value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value}`,
        hint: `Set ${nodePath} to ${types.join(' or ')}`
      })
      return
    }
  }
  if (Array.isArray(schema.enum) && !schema.enum.some((e) => Object.is(e, value))) {
    issues.push({
      path: nodePath,
      message: `must be one of ${JSON.stringify(schema.enum)}`,
      hint: `Choose from: ${schema.enum.join(', ')}`
    })
  }
  if (typeof value === 'number') {
    if (typeof schema.minimum === 'number' && value < schema.minimum) {
      issues.push({ path: nodePath, message: `must be >= ${schema.minimum}`, hint: `Use >= ${schema.minimum}` })
    }
    if (typeof schema.exclusiveMinimum === 'number' && value <= schema.exclusiveMinimum) {
      issues.push({
        path: nodePath,
        message: `must be > ${schema.exclusiveMinimum}`,
        hint: `Use > ${schema.exclusiveMinimum}`
      })
    }
    if (typeof schema.maximum === 'number' && value > schema.maximum) {
      issues.push({ path: nodePath, message: `must be <= ${schema.maximum}`, hint: `Use <= ${schema.maximum}` })
    }
    if (typeof schema.exclusiveMaximum === 'number' && value >= schema.exclusiveMaximum) {
      issues.push({
        path: nodePath,
        message: `must be < ${schema.exclusiveMaximum}`,
        hint: `Use < ${schema.exclusiveMaximum}`
      })
    }
  }
  if (typeof value === 'string') {
    if (typeof schema.minLength === 'number' && value.length < schema.minLength) {
      issues.push({
        path: nodePath,
        message: `length must be >= ${schema.minLength}`,
        hint: `Provide at least ${schema.minLength} characters`
      })
    }
    if (typeof schema.maxLength === 'number' && value.length > schema.maxLength) {
      issues.push({
        path: nodePath,
        message: `length must be <= ${schema.maxLength}`,
        hint: `Keep under ${schema.maxLength} characters`
      })
    }
  }
  if (Array.isArray(value)) {
    if (typeof schema.minItems === 'number' && value.length < schema.minItems) {
      issues.push({
        path: nodePath,
        message: `must have >= ${schema.minItems} items`,
        hint: `Provide at least ${schema.minItems} items`
      })
    }
    if (typeof schema.maxItems === 'number' && value.length > schema.maxItems) {
      issues.push({
        path: nodePath,
        message: `must have <= ${schema.maxItems} items`,
        hint: `Keep <= ${schema.maxItems} items`
      })
    }
    if (schema.items) {
      value.forEach((item, idx) => validateNode(item, schema.items, `${nodePath}[${idx}]`, issues, depth + 1))
    }
  }
  if (isPlainObjectStrict(value)) {
    if (Array.isArray(schema.required)) {
      for (const reqKey of schema.required) {
        if (
          typeof reqKey === 'string' &&
          (!Object.prototype.hasOwnProperty.call(value, reqKey) || value[reqKey] === undefined)
        ) {
          issues.push({
            path: nodePath === '$' ? reqKey : `${nodePath}.${reqKey}`,
            message: `missing required field '${reqKey}'`,
            hint: `Add required field '${reqKey}'`
          })
        }
      }
    }
    const props = isPlainObjectStrict(schema.properties) ? schema.properties : {}
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined) continue
      const childPath = nodePath === '$' ? k : `${nodePath}.${k}`
      if (Object.prototype.hasOwnProperty.call(props, k)) {
        validateNode(v, props[k], childPath, issues, depth + 1)
      } else if (schema.additionalProperties === false) {
        issues.push({
          path: childPath,
          message: `unknown field '${k}' is not allowed`,
          hint: `Remove unsupported field '${k}'`
        })
      } else if (isPlainObjectStrict(schema.additionalProperties)) {
        validateNode(v, schema.additionalProperties, childPath, issues, depth + 1)
      }
    }
  }
}

export function validateInputAgainstJsonSchema(input, inputJsonSchema) {
  const issues = []
  validateNode(input, inputJsonSchema, '$', issues)
  const hintZh =
    issues.length === 0
      ? ''
      : `参数 Schema 预检未通过（$0.00 本地拦截）：${issues.map((i) => `${i.path}: ${i.hint}`).join('；')}`
  return { valid: issues.length === 0, issues, hintZh }
}

// ============================================================================
// 15m Schema LRU Cache, Bound Single-Use Approval Token, SHA-256 Asset Cache
// ============================================================================

export class SchemaLruCache {
  #ttlMs
  #maxEntries
  #now
  #entries = new Map()

  constructor(options = {}) {
    this.#ttlMs = options.ttlMs ?? DEFAULT_SCHEMA_CACHE_TTL_MS
    this.#maxEntries = Math.max(1, options.maxEntries ?? DEFAULT_SCHEMA_CACHE_MAX_ENTRIES)
    this.#now = options.now ?? (() => Date.now())
  }

  get(key) {
    const entry = this.#entries.get(key)
    if (!entry) return undefined
    if (this.#now() - entry.cachedAtMs >= this.#ttlMs) {
      this.#entries.delete(key)
      return undefined
    }
    this.#entries.delete(key)
    this.#entries.set(key, entry)
    return entry.value
  }

  set(key, value) {
    if (this.#entries.has(key)) {
      this.#entries.delete(key)
    } else if (this.#entries.size >= this.#maxEntries) {
      const oldestKey = this.#entries.keys().next().value
      if (oldestKey !== undefined) this.#entries.delete(oldestKey)
    }
    this.#entries.set(key, { value, cachedAtMs: this.#now() })
  }

  clear() {
    this.#entries.clear()
  }

  get size() {
    return this.#entries.size
  }
}

export class UniversalApprovalTokenManager {
  #hmacKey
  #now
  #ttlMs
  #records = new Map()

  constructor(options = {}) {
    this.#hmacKey = randomBytes(32)
    this.#now = options.now ?? (() => Date.now())
    this.#ttlMs = options.ttlMs ?? DEFAULT_APPROVAL_TTL_MS
  }

  #signRecord(record) {
    return createHmac('sha256', this.#hmacKey).update(canonicalJsonStringify(record)).digest('hex')
  }

  issueToken(params) {
    const ceiling = normalizeExactUsd(params.maxBudgetCeilingUsd, 'maxBudgetCeilingUsd')
    if (ceiling <= 0) {
      throw new UniversalProviderError('INVALID_BUDGET_CEILING', 'maxBudgetCeilingUsd must be > 0', 400)
    }
    const tokenId = randomBytes(12).toString('hex')
    const expiresAtMs = this.#now() + (params.ttlMs ?? this.#ttlMs)
    const base = {
      tokenId,
      projectId: params.projectId,
      providerId: params.providerId,
      modelId: params.modelId,
      inputSha256: params.inputSha256,
      maxBudgetCeilingUsd: ceiling,
      expiresAtMs
    }
    const hmacHex = this.#signRecord(base)
    if (this.#records.size >= MAX_APPROVAL_TOKENS) {
      const oldest = this.#records.keys().next().value
      if (oldest !== undefined) this.#records.delete(oldest)
    }
    this.#records.set(tokenId, { ...base, consumed: false, inFlight: false })
    return `${tokenId}.${hmacHex}`
  }

  #validateRecord(params) {
    if (typeof params.token !== 'string' || !params.token.includes('.')) {
      return { ok: false, reasonZh: 'approvalToken 格式无效。' }
    }
    const [tokenId, providedSig] = params.token.split('.')
    if (!tokenId || !providedSig || !/^[0-9a-f]{64}$/.test(providedSig)) {
      return { ok: false, reasonZh: 'approvalToken 签名格式无效。' }
    }
    const record = this.#records.get(tokenId)
    if (!record) {
      return { ok: false, reasonZh: 'approvalToken 未签发或已失效。' }
    }
    const expectedSig = this.#signRecord({
      tokenId: record.tokenId,
      projectId: record.projectId,
      providerId: record.providerId,
      modelId: record.modelId,
      inputSha256: record.inputSha256,
      maxBudgetCeilingUsd: record.maxBudgetCeilingUsd,
      expiresAtMs: record.expiresAtMs
    })
    const a = Buffer.from(providedSig, 'hex')
    const b = Buffer.from(expectedSig, 'hex')
    if (a.byteLength !== b.byteLength || !timingSafeEqual(a, b)) {
      return { ok: false, reasonZh: 'approvalToken 签名校验失败。' }
    }
    if (record.consumed || record.inFlight) {
      return { ok: false, reasonZh: 'approvalToken 仅限单次使用，禁止重放。' }
    }
    if (this.#now() >= record.expiresAtMs) {
      return { ok: false, reasonZh: 'approvalToken 已过期，请重新确认授权。' }
    }
    if (
      (params.projectId !== undefined && record.projectId !== params.projectId) ||
      (params.providerId !== undefined && record.providerId !== params.providerId) ||
      (params.modelId !== undefined && record.modelId !== params.modelId) ||
      (params.inputSha256 !== undefined && record.inputSha256 !== params.inputSha256)
    ) {
      return {
        ok: false,
        reasonZh: 'approvalToken 与当前工程、模型或参数指纹不匹配，已拒绝越权使用。'
      }
    }
    if (
      params.requiredCeilingUsd !== undefined &&
      params.requiredCeilingUsd > record.maxBudgetCeilingUsd + 1e-12
    ) {
      return {
        ok: false,
        reasonZh: `请求上限 $${params.requiredCeilingUsd.toFixed(2)} 超出已批准上限 $${record.maxBudgetCeilingUsd.toFixed(2)}。`
      }
    }
    return { ok: true, record }
  }

  peekToken(token) {
    const check = this.#validateRecord({ token })
    if (!check.ok) return check
    const { record } = check
    return {
      ok: true,
      projectId: record.projectId,
      providerId: record.providerId,
      modelId: record.modelId,
      inputSha256: record.inputSha256,
      maxBudgetCeilingUsd: record.maxBudgetCeilingUsd
    }
  }

  claimToken(params) {
    const check = this.#validateRecord(params)
    if (!check.ok) return check
    const { record } = check
    record.inFlight = true
    let settled = false
    return {
      ok: true,
      approvedCeilingUsd: record.maxBudgetCeilingUsd,
      commit: () => {
        if (settled) return
        settled = true
        record.inFlight = false
        record.consumed = true
      },
      release: () => {
        if (settled) return
        settled = true
        record.inFlight = false
      }
    }
  }

  verifyAndConsumeToken(params) {
    const check = this.#validateRecord(params)
    if (!check.ok) return check
    check.record.consumed = true
    return { ok: true, approvedCeilingUsd: check.record.maxBudgetCeilingUsd }
  }
}

export class Sha256AssetCache {
  #entries = new Map()

  #key(providerId, modelId, inputSha256) {
    return `${providerId}\0${modelId}\0${inputSha256}`
  }

  getVerified(providerId, modelId, inputSha256, outputDir) {
    const k = this.#key(providerId, modelId, inputSha256)
    const entry = this.#entries.get(k)
    if (!entry) return undefined
    let expectedRoot = null
    if (outputDir) {
      try {
        expectedRoot = fs.realpathSync(path.resolve(outputDir))
      } catch {
        return undefined
      }
    }
    for (const asset of entry.assets) {
      try {
        const st = fs.lstatSync(asset.localPath)
        if (!st.isFile() || st.isSymbolicLink() || st.size !== asset.sizeBytes) {
          this.#entries.delete(k)
          return undefined
        }
        if (expectedRoot) {
          const rel = path.relative(expectedRoot, fs.realpathSync(asset.localPath))
          if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
            return undefined
          }
        }
        const bytes = fs.readFileSync(asset.localPath)
        const actualSha = createHash('sha256').update(bytes).digest('hex')
        if (actualSha !== asset.sha256) {
          this.#entries.delete(k)
          return undefined
        }
      } catch {
        this.#entries.delete(k)
        return undefined
      }
    }
    return entry
  }

  set(providerId, modelId, inputSha256, entry) {
    this.#entries.set(this.#key(providerId, modelId, inputSha256), entry)
  }
}

// ============================================================================
// Anti-Symlink Local File Bridge & .glb Magic Verification
// ============================================================================

function isMacOsSystemRootSymlink(prefix) {
  if (process.platform !== 'darwin') return false
  if (prefix !== '/var' && prefix !== '/tmp' && prefix !== '/etc') return false
  try {
    const stat = fs.lstatSync(prefix)
    return stat.isSymbolicLink() && fs.realpathSync(prefix) === `/private${prefix}`
  } catch {
    return false
  }
}

function hasUnsafePathSegments(targetPath) {
  if (
    typeof targetPath !== 'string' ||
    targetPath.trim().length === 0 ||
    !path.isAbsolute(targetPath) ||
    /[\u0000-\u001f\u007f]/.test(targetPath)
  ) {
    return true
  }
  return targetPath.split(/[\\/]/).some((seg) => seg === '.' || seg === '..')
}

export function assertNoSymlinkAncestors(targetPath, options = { mustExist: false }) {
  if (hasUnsafePathSegments(targetPath)) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Refusing unsafe or non-absolute local path "${String(targetPath)}"`,
      403
    )
  }
  const parsed = path.parse(targetPath)
  const parts = targetPath.slice(parsed.root.length).split(/[\\/]/).filter(Boolean)
  let cursor = parsed.root
  for (let i = 0; i < parts.length; i += 1) {
    const isLast = i === parts.length - 1
    cursor = path.join(cursor, parts[i])
    let stat
    try {
      stat = fs.lstatSync(cursor)
    } catch (err) {
      if (!options.mustExist && err?.code === 'ENOENT') {
        return
      }
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Local path does not exist or cannot be inspected: "${cursor}"`,
        403
      )
    }
    const allowedSysLink = !isLast && isMacOsSystemRootSymlink(cursor)
    if (stat.isSymbolicLink() && !allowedSysLink) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Refusing symlink (or dangling symlink) in local path: "${cursor}"`,
        403
      )
    }
    if (!isLast) {
      const isDir = allowedSysLink ? fs.statSync(cursor).isDirectory() : stat.isDirectory()
      if (!isDir) {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          `Refusing non-directory ancestor in local path: "${cursor}"`,
          403
        )
      }
    }
  }
}

function isStrictlyInsideRoot(canonicalTarget, canonicalRoot) {
  const rel = path.relative(canonicalRoot, canonicalTarget)
  return Boolean(rel) && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel)
}

function isSameOrInsideRoot(canonicalTarget, canonicalRoot) {
  return canonicalTarget === canonicalRoot || isStrictlyInsideRoot(canonicalTarget, canonicalRoot)
}

const BLOCKED_MEDIA_PATH_SEGMENT_RE =
  /^(?:\.git|\.env(?:\..*)?|\.ssh|\.gnupg|\.aws|\.kube|\.docker|secrets?|credentials?|keychains?)$/i

function hasBlockedMediaPathSegment(absPath, options = {}) {
  const base = path.basename(absPath)
  if (base.startsWith('.')) {
    return true
  }
  const relSource = options.relativeRoot
    ? path.relative(options.relativeRoot, absPath)
    : absPath.slice(path.parse(absPath).root.length)
  const segments = relSource.split(/[\\/]+/).filter(Boolean)
  return segments.some((seg, idx) => {
    if (BLOCKED_MEDIA_PATH_SEGMENT_RE.test(seg)) {
      return true
    }
    if (seg.startsWith('.')) {
      if (options.allowOvsDir && seg === '.ovs' && idx < segments.length - 1) {
        return false
      }
      return true
    }
    return false
  })
}

function findBestMatchingMediaRoot(canonicalTarget, allowedRoots) {
  let bestRoot
  for (const rootDir of allowedRoots) {
    try {
      const canonicalRoot = fs.realpathSync(rootDir)
      if (
        isStrictlyInsideRoot(canonicalTarget, canonicalRoot) &&
        (!bestRoot || canonicalRoot.length > bestRoot.length)
      ) {
        bestRoot = canonicalRoot
      }
    } catch {
      // ignore unresolvable roots
    }
  }
  return bestRoot
}

export function inferMimeFromExtension(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  switch (ext) {
    case '.png':
      return 'image/png'
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.webp':
      return 'image/webp'
    case '.gif':
      return 'image/gif'
    case '.mp4':
      return 'video/mp4'
    case '.mov':
      return 'video/quicktime'
    case '.webm':
      return 'video/webm'
    case '.mp3':
      return 'audio/mpeg'
    case '.wav':
      return 'audio/wav'
    case '.m4a':
      return 'audio/mp4'
    case '.glb':
      return 'model/gltf-binary'
    default:
      return 'application/octet-stream'
  }
}

export function readAuthorizedLocalFileBytes(
  rawPath,
  allowedRoots,
  maxBytes = DEFAULT_MAX_LOCAL_FILE_BYTES
) {
  if (!allowedRoots || allowedRoots.length === 0) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local file bridging denied: no authorized roots configured for "${rawPath}"`,
      403
    )
  }
  assertNoSymlinkAncestors(rawPath, { mustExist: true })
  const stat = fs.lstatSync(rawPath)
  if (!stat.isFile() || stat.isSymbolicLink() || stat.nlink !== 1) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local media input must be a regular single-link non-symlink file: "${rawPath}"`,
      403
    )
  }
  if (stat.size > maxBytes) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Local media file (${stat.size} bytes) exceeds max allowed upload size (${maxBytes} bytes)`,
      400
    )
  }
  const canonicalTarget = fs.realpathSync(rawPath)
  const matchingRoot = findBestMatchingMediaRoot(canonicalTarget, allowedRoots)
  if (!matchingRoot) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local media file "${rawPath}" is outside authorized project/media roots`,
      403
    )
  }
  if (hasBlockedMediaPathSegment(canonicalTarget, { relativeRoot: matchingRoot, allowOvsDir: true })) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Refusing hidden or credential-directory media path: "${rawPath}"`,
      403
    )
  }
  const fd = fs.openSync(canonicalTarget, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0))
  try {
    const fdStat = fs.fstatSync(fd)
    if (!fdStat.isFile() || fdStat.nlink !== 1) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Local media input must be a regular single-link non-symlink file: "${rawPath}"`,
        403
      )
    }
    const bytes = fs.readFileSync(fd)
    if (bytes.byteLength > maxBytes) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Local media file exceeds max allowed size (${maxBytes} bytes)`,
        400
      )
    }
    return {
      canonicalPath: canonicalTarget,
      bytes,
      mimeType: inferMimeFromExtension(canonicalTarget)
    }
  } finally {
    fs.closeSync(fd)
  }
}

function authorizeSingleLocalFilePath(fieldName, rawVal, options = {}) {
  const trimmed = rawVal.trim()
  if (/^https:\/\//i.test(trimmed)) {
    return { passThrough: assertFalMediaReferenceUrl(trimmed) }
  }
  if (/^data:/i.test(trimmed)) {
    return { passThrough: trimmed }
  }
  if (/^http:\/\//i.test(trimmed)) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Insecure http:// media reference is forbidden for field '${fieldName}'`,
      403
    )
  }
  const localPath = trimmed.startsWith('file://') ? trimmed.slice('file://'.length) : trimmed
  const maxBytes = options.maxLocalFileBytes ?? DEFAULT_MAX_LOCAL_FILE_BYTES
  assertNoSymlinkAncestors(localPath, { mustExist: true })
  const st = fs.lstatSync(localPath)
  if (!st.isFile() || st.isSymbolicLink() || st.nlink !== 1) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local media input must be a regular single-link non-symlink file: "${localPath}"`,
      403
    )
  }
  if (st.size > maxBytes) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Local media file (${st.size} bytes) exceeds max allowed upload size (${maxBytes} bytes)`,
      400
    )
  }
  const allowedRoots = options.allowedInputRoots ?? []
  if (allowedRoots.length === 0) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local file bridging denied: no authorized roots configured for "${localPath}"`,
      403
    )
  }
  const canonicalTarget = fs.realpathSync(localPath)
  const matchingRoot = findBestMatchingMediaRoot(canonicalTarget, allowedRoots)
  if (!matchingRoot) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local media file "${localPath}" is outside authorized project/media roots`,
      403
    )
  }
  if (hasBlockedMediaPathSegment(canonicalTarget, { relativeRoot: matchingRoot, allowOvsDir: true })) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Refusing hidden or credential-directory media path: "${localPath}"`,
      403
    )
  }
  return { canonicalPath: canonicalTarget }
}

export function validateLocalFileFieldPaths(input, localFileFields, options = {}) {
  if (!localFileFields || localFileFields.length === 0) return
  const fieldSet = new Set(localFileFields)
  for (const key of Object.keys(input)) {
    if (!fieldSet.has(key)) continue
    const val = input[key]
    if (typeof val === 'string') {
      authorizeSingleLocalFilePath(key, val, options)
    } else if (Array.isArray(val)) {
      for (const item of val) {
        if (typeof item === 'string') {
          authorizeSingleLocalFilePath(key, item, options)
        }
      }
    }
  }
}

export async function bridgeLocalFileFields(input, localFileFields, options = {}) {
  if (!localFileFields || localFileFields.length === 0) return { ...input }
  const out = { ...input }
  const fieldSet = new Set(localFileFields)
  const maxBytes = options.maxLocalFileBytes ?? DEFAULT_MAX_LOCAL_FILE_BYTES

  const transformValue = async (fieldName, rawVal) => {
    const checked = authorizeSingleLocalFilePath(fieldName, rawVal, options)
    if (checked.passThrough !== undefined) {
      return checked.passThrough
    }
    const canonicalPath = checked.canonicalPath
    const fd = fs.openSync(canonicalPath, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0))
    let bytes
    try {
      const fdStat = fs.fstatSync(fd)
      if (!fdStat.isFile() || fdStat.nlink !== 1) {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          `Local media input must be a regular single-link non-symlink file: "${rawVal}"`,
          403
        )
      }
      bytes = fs.readFileSync(fd)
      if (bytes.byteLength > maxBytes) {
        throw new UniversalProviderError(
          'INVALID_LOCAL_PATH',
          `Local media file exceeds max allowed size (${maxBytes} bytes)`,
          400
        )
      }
    } finally {
      fs.closeSync(fd)
    }
    const mimeType = inferMimeFromExtension(canonicalPath)
    if (options.uploadLocalFile) {
      return await options.uploadLocalFile({
        fieldName,
        filePath: canonicalPath,
        bytes,
        mimeType
      })
    }
    const b64 = Buffer.from(bytes).toString('base64')
    return `data:${mimeType};base64,${b64}`
  }

  for (const key of Object.keys(out)) {
    if (!fieldSet.has(key)) continue
    const val = out[key]
    if (typeof val === 'string') {
      out[key] = await transformValue(key, val)
    } else if (Array.isArray(val)) {
      const nextArr = []
      for (const item of val) {
        nextArr.push(typeof item === 'string' ? await transformValue(key, item) : item)
      }
      out[key] = nextArr
    }
  }
  return out
}

export function verifyBinaryGlbMagic(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 12) {
    throw new UniversalProviderError(
      'INVALID_GLB_ASSET',
      `Downloaded .glb asset too small (${bytes?.byteLength ?? 0} < 12 bytes)`,
      502
    )
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const magic = view.getUint32(0, true)
  const version = view.getUint32(4, true)
  const declaredLen = view.getUint32(8, true)
  if (magic !== GLTF_BINARY_MAGIC_LE || version !== 2) {
    throw new UniversalProviderError(
      'INVALID_GLB_ASSET',
      `Invalid binary .glb magic header (expected 0x46546c67 glTF v2, got 0x${magic.toString(16)})`,
      502
    )
  }
  if (declaredLen < 12 || declaredLen > bytes.byteLength) {
    throw new UniversalProviderError(
      'INVALID_GLB_ASSET',
      `Invalid binary .glb declared length (${declaredLen} > ${bytes.byteLength})`,
      502
    )
  }
}

export function inferAssetKind(mimeType, sourceUrl = '') {
  const lowerMime = String(mimeType || '').toLowerCase()
  const lowerUrl = String(sourceUrl || '').toLowerCase()
  if (lowerMime.includes('gltf-binary') || /\.glb(?:$|[?#])/i.test(lowerUrl)) return '3d_glb'
  if (lowerMime.startsWith('video/') || /\.(?:mp4|mov|webm)(?:$|\?)/i.test(lowerUrl)) return 'video'
  if (lowerMime.startsWith('audio/') || /\.(?:mp3|wav|m4a|ogg|aac)(?:$|\?)/i.test(lowerUrl)) return 'audio'
  return 'image'
}

function defaultExtensionForKind(kind, mimeType) {
  if (kind === '3d_glb') return '.glb'
  if (kind === 'video') return mimeType.includes('webm') ? '.webm' : '.mp4'
  if (kind === 'audio') return mimeType.includes('wav') ? '.wav' : '.mp3'
  if (mimeType.includes('jpeg')) return '.jpg'
  if (mimeType.includes('webp')) return '.webp'
  return '.png'
}

function assertFinalPathNotSymlinkOrSpecial(finalPath) {
  try {
    const stat = fs.lstatSync(finalPath)
    if (stat.isSymbolicLink() || !stat.isFile()) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Refusing to overwrite symlink or non-regular file at "${finalPath}"`,
        403
      )
    }
  } catch (err) {
    if (err instanceof UniversalProviderError) throw err
    if (err?.code !== 'ENOENT') {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Cannot inspect target path "${finalPath}": ${err instanceof Error ? err.message : String(err)}`,
        403
      )
    }
  }
}

export function writeManagedAssetAtomically({ outputDir, baseNameHint, bytes, mimeType, kind }) {
  if (kind === '3d_glb') {
    verifyBinaryGlbMagic(bytes)
  }
  const cleanDir = path.resolve(outputDir)
  assertNoSymlinkAncestors(cleanDir, { mustExist: false })
  fs.mkdirSync(cleanDir, { recursive: true, mode: 0o755 })
  assertNoSymlinkAncestors(cleanDir, { mustExist: true })
  const dirStat = fs.lstatSync(cleanDir)
  if (!dirStat.isDirectory() || dirStat.isSymbolicLink()) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `outputDir must be a real directory, not a symlink: "${cleanDir}"`,
      403
    )
  }
  const canonicalDir = fs.realpathSync(cleanDir)
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  const safeBase = String(baseNameHint || 'asset').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 48) || 'asset'
  const ext = defaultExtensionForKind(kind, mimeType)
  const finalName = `${safeBase}-${sha256.slice(0, 12)}${ext}`
  const finalPath = path.join(canonicalDir, finalName)
  assertFinalPathNotSymlinkOrSpecial(finalPath)
  const tempPath = path.join(canonicalDir, `.ovs-tmp-${randomBytes(6).toString('hex')}`)

  const writeFlags =
    fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL | (fs.constants.O_NOFOLLOW ?? 0)
  let fd = null
  let tempCreated = false
  try {
    fd = fs.openSync(tempPath, writeFlags, 0o644)
    tempCreated = true
    fs.writeFileSync(fd, bytes)
    fs.closeSync(fd)
    fd = null
    assertFinalPathNotSymlinkOrSpecial(finalPath)
    fs.renameSync(tempPath, finalPath)
    tempCreated = false
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd)
      } catch {
        // ignore
      }
    }
    if (tempCreated) {
      try {
        fs.unlinkSync(tempPath)
      } catch {
        // ignore
      }
    }
  }
  return {
    localPath: finalPath,
    sizeBytes: bytes.byteLength,
    sha256
  }
}

// ============================================================================
// Structured <project>/assets/ Disk Storage, .ovs.json Upsert & OpenAPI Mapping
// ============================================================================

const REGISTER_AS_ASSET_KEYS = new Set([
  'assetId',
  'kind',
  'name',
  'description',
  'canonicalTraitTokens',
  'seedAnchor',
  'framingAnchor',
  'replaceExisting'
])

const PLACE_ON_TRACK_KEYS = new Set([
  'enabled',
  'targetTrack',
  'startSec',
  'title',
  'replaceTrack'
])

const SFX_OR_VO_HINT_RE =
  /(?:^|[\s\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[\s._\/-]|$)|音效|配音|旁白/i

function inferSemanticTrackKind(trackId) {
  const lower = trackId.trim().toLowerCase()
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(lower)) return 'video'
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(lower)) return 'audio'
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(lower)) return 'subtitle'
  return undefined
}

function semanticTrackTitle(kind, trackId) {
  const lower = trackId.trim().toLowerCase()
  if (kind === 'video') {
    if (lower === 'trk_v1' || lower === 'v1') return 'V1 主画面'
    if (lower === 'trk_v2' || lower === 'v2') return 'V2 动效/HUD'
    const match = /^(?:trk_v|v)([1-9]\d*)$/.exec(lower)
    if (match) return `V${match[1]} 视频轨`
    return trackId
  }
  if (kind === 'audio') {
    if (lower === 'trk_a1' || lower === 'a1') return 'A1 配乐 BGM'
    if (lower === 'trk_a2' || lower === 'a2') return 'A2 音效 SFX'
    const match = /^(?:trk_a|a)([1-9]\d*)$/.exec(lower)
    if (match) return `A${match[1]} 音频轨`
    return trackId
  }
  if (kind === 'subtitle') {
    if (lower === 'trk_s1' || lower === 's1') return 'S1 字幕'
    const match = /^(?:trk_s|s)([1-9]\d*)$/.exec(lower)
    if (match) return `S${match[1]} 字幕`
    return trackId
  }
  return trackId
}

export function resolveDefaultTargetTrackForMedia({ assetKind, targetTrack, title, localPath }) {
  if (typeof targetTrack === 'string' && targetTrack.trim().length > 0) {
    return targetTrack.trim()
  }
  if (assetKind === 'video') return 'trk_v1'
  if (assetKind === 'image' || assetKind === '3d_glb') return 'trk_v2'
  const hintText = `${title ?? ''} ${path.basename(localPath)}`
  return SFX_OR_VO_HINT_RE.test(hintText) ? 'trk_a2' : 'trk_a1'
}

function toMediaRefKind(assetKind) {
  switch (assetKind) {
    case 'video':
      return 'video'
    case 'image':
      return 'image'
    case 'audio':
      return 'audio'
    case '3d_glb':
      return 'generated'
    default:
      return 'image'
  }
}

export function validatePlaceOnTrackInput(raw) {
  const invalid = (msg) => ({
    ok: false,
    error: {
      ok: false,
      statusCode: 400,
      code: 'INVALID_PLACE_ON_TRACK',
      messageZh: `placeOnTrack 参数无效：${msg}`
    }
  })
  if (!isPlainObjectStrict(raw)) {
    return invalid('必须为合法对象且不得包含保留字段。')
  }
  for (const forbidden of FORBIDDEN_PROTO_KEYS) {
    if (Object.prototype.hasOwnProperty.call(raw, forbidden)) {
      return invalid(`forbidden prototype key "${forbidden}"`)
    }
  }
  for (const k of Object.keys(raw)) {
    if (!PLACE_ON_TRACK_KEYS.has(k)) {
      return invalid(`unexpected property "${k}"`)
    }
  }
  if (raw.enabled !== undefined && typeof raw.enabled !== 'boolean') {
    return invalid('enabled must be a boolean')
  }
  let targetTrack
  if (raw.targetTrack !== undefined) {
    if (typeof raw.targetTrack !== 'string') {
      return invalid('targetTrack must be a string')
    }
    const trimmed = raw.targetTrack.trim()
    if (
      trimmed.length === 0 ||
      trimmed.length > 160 ||
      FORBIDDEN_PROTO_KEYS.has(trimmed) ||
      trimmed.includes('..') ||
      /[\\/\0\u0000-\u001f\u007f]/.test(trimmed)
    ) {
      return invalid('targetTrack contains forbidden prototype key or unsafe characters')
    }
    targetTrack = trimmed
  }
  if (
    raw.startSec !== undefined &&
    (typeof raw.startSec !== 'number' || !Number.isFinite(raw.startSec) || raw.startSec < 0 || raw.startSec > 86_400)
  ) {
    return invalid('startSec must be a finite number in [0, 86400]')
  }
  let title
  if (raw.title !== undefined) {
    if (typeof raw.title !== 'string') {
      return invalid('title must be a string')
    }
    const trimmedTitle = raw.title.trim()
    if (trimmedTitle.length === 0 || trimmedTitle.length > 200) {
      return invalid('title must be a non-empty string (<= 200 chars)')
    }
    title = trimmedTitle
  }
  if (raw.replaceTrack !== undefined && typeof raw.replaceTrack !== 'boolean') {
    return invalid('replaceTrack must be a boolean')
  }
  return {
    ok: true,
    value: {
      ...(raw.enabled !== undefined ? { enabled: raw.enabled } : {}),
      ...(targetTrack !== undefined ? { targetTrack } : {}),
      ...(raw.startSec !== undefined ? { startSec: raw.startSec } : {}),
      ...(title !== undefined ? { title } : {}),
      ...(raw.replaceTrack !== undefined ? { replaceTrack: raw.replaceTrack } : {})
    }
  }
}

export function assertSafeAssetIdentifier(rawId, label = 'assetId') {
  if (typeof rawId !== 'string') {
    throw new UniversalProviderError('INVALID_LOCAL_PATH', `${label} must be a string`, 400)
  }
  const trimmed = rawId.trim()
  if (
    trimmed.length === 0 ||
    trimmed.length > 128 ||
    FORBIDDEN_PROTO_KEYS.has(trimmed) ||
    trimmed.includes('..') ||
    /[\\/\0\u0000-\u001f\u007f]/.test(trimmed) ||
    trimmed.startsWith('.') ||
    trimmed.startsWith('-')
  ) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Refusing unsafe ${label} "${rawId}": must not be a reserved prototype key or contain '..', path separators, control chars, or leading '.'/'-'`,
      400
    )
  }
  return trimmed
}

export function validateRegisterAsAssetInput(raw) {
  const invalid = (msg) => ({
    ok: false,
    error: {
      ok: false,
      statusCode: 400,
      code: 'INVALID_REGISTER_AS_ASSET',
      messageZh: `registerAsAsset 参数无效：${msg}`
    }
  })
  if (!isPlainObjectStrict(raw)) {
    return invalid('must be a plain object')
  }
  for (const k of Object.keys(raw)) {
    if (!REGISTER_AS_ASSET_KEYS.has(k)) {
      return invalid(`unexpected property "${k}"`)
    }
  }
  if (typeof raw.kind !== 'string' || !ASSET_REFERENCE_KINDS.includes(raw.kind)) {
    return invalid(`kind must be one of ${ASSET_REFERENCE_KINDS.join(', ')}`)
  }
  if (typeof raw.name !== 'string' || raw.name.trim().length === 0 || raw.name.trim().length > 160) {
    return invalid('name must be a non-empty string (<= 160 chars)')
  }
  let assetId
  if (raw.assetId !== undefined) {
    try {
      assetId = assertSafeAssetIdentifier(raw.assetId, 'assetId')
    } catch (err) {
      return invalid(err instanceof Error ? err.message : 'invalid assetId')
    }
  }
  if (raw.description !== undefined && (typeof raw.description !== 'string' || raw.description.length > 1000)) {
    return invalid('description must be a string (<= 1000 chars)')
  }
  let canonicalTraitTokens
  if (raw.canonicalTraitTokens !== undefined) {
    if (!Array.isArray(raw.canonicalTraitTokens) || raw.canonicalTraitTokens.length > 32) {
      return invalid('canonicalTraitTokens must be an array (<= 32 items)')
    }
    canonicalTraitTokens = []
    for (const tok of raw.canonicalTraitTokens) {
      if (typeof tok !== 'string' || tok.trim().length === 0 || tok.trim().length > 120) {
        return invalid('canonicalTraitTokens entries must be non-empty strings (<= 120 chars)')
      }
      canonicalTraitTokens.push(tok.trim())
    }
  }
  if (raw.seedAnchor !== undefined && (typeof raw.seedAnchor !== 'number' || !Number.isInteger(raw.seedAnchor))) {
    return invalid('seedAnchor must be an integer')
  }
  if (
    raw.framingAnchor !== undefined &&
    (typeof raw.framingAnchor !== 'string' || !FRAMING_ANCHORS.includes(raw.framingAnchor))
  ) {
    return invalid(`framingAnchor must be one of ${FRAMING_ANCHORS.join(', ')}`)
  }
  if (raw.replaceExisting !== undefined && typeof raw.replaceExisting !== 'boolean') {
    return invalid('replaceExisting must be a boolean')
  }
  return {
    ok: true,
    value: {
      ...(assetId !== undefined ? { assetId } : {}),
      kind: raw.kind,
      name: raw.name.trim(),
      ...(raw.description !== undefined ? { description: raw.description } : {}),
      ...(canonicalTraitTokens !== undefined ? { canonicalTraitTokens } : {}),
      ...(raw.seedAnchor !== undefined ? { seedAnchor: raw.seedAnchor } : {}),
      ...(raw.framingAnchor !== undefined ? { framingAnchor: raw.framingAnchor } : {}),
      ...(raw.replaceExisting !== undefined ? { replaceExisting: raw.replaceExisting } : {})
    }
  }
}

export function assertAuthorizedProjectDirectory(projectDir, options = {}) {
  if (typeof projectDir !== 'string' || projectDir.trim().length === 0 || !path.isAbsolute(projectDir)) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `projectDir must be an absolute path (received "${String(projectDir)}")`,
      403
    )
  }
  assertNoSymlinkAncestors(projectDir, { mustExist: true })
  const stat = fs.lstatSync(projectDir)
  if (!stat.isDirectory() || stat.isSymbolicLink()) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `projectDir must be a real non-symlink directory: "${projectDir}"`,
      403
    )
  }
  const canonicalDir = fs.realpathSync(projectDir)
  if (typeof options.assertAuthorizedProjectDir === 'function') {
    const verified = options.assertAuthorizedProjectDir(canonicalDir)
    return fs.realpathSync(verified)
  }
  const roots = options.authorizedProjectRoots ?? []
  if (roots.length === 0) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Project asset storage denied: no authorized project roots configured for "${projectDir}"`,
      403
    )
  }
  const allowed = roots.some((rootDir) => {
    try {
      return isSameOrInsideRoot(canonicalDir, fs.realpathSync(rootDir))
    } catch {
      return false
    }
  })
  if (!allowed) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `projectDir "${projectDir}" is outside authorized project roots`,
      403
    )
  }
  return canonicalDir
}

function resolveProviderAssetKindForCategory(kind, mimeType) {
  if (kind === '3d_model' || kind === '3d' || String(mimeType || '').toLowerCase().includes('gltf-binary')) {
    return '3d_glb'
  }
  if (kind === 'audio') {
    return 'audio'
  }
  return inferAssetKind(mimeType)
}

export function writeStructuredProjectAsset(options) {
  const canonicalProjectDir = assertAuthorizedProjectDirectory(options.projectDir, {
    authorizedProjectRoots: options.authorizedProjectRoots,
    assertAuthorizedProjectDir: options.assertAuthorizedProjectDir
  })
  const safeId = options.assetId !== undefined ? assertSafeAssetIdentifier(options.assetId, 'assetId') : undefined
  const subdir = getAssetSubdirForKind(options.kind)
  const assetsRoot = path.join(canonicalProjectDir, 'assets')
  const targetDir = path.join(canonicalProjectDir, subdir)

  assertNoSymlinkAncestors(assetsRoot, { mustExist: false })
  assertNoSymlinkAncestors(targetDir, { mustExist: false })
  fs.mkdirSync(targetDir, { recursive: true, mode: 0o755 })
  assertNoSymlinkAncestors(targetDir, { mustExist: true })

  const providerAssetKind = resolveProviderAssetKindForCategory(options.kind, options.mimeType)
  const rawStem = safeId ?? String(options.name || 'asset')
  const baseNameHint =
    rawStem.replace(/[^A-Za-z0-9_-]/g, '_').replace(/^_+|_+$/g, '').slice(0, 48) || 'asset'

  const written = writeManagedAssetAtomically({
    outputDir: targetDir,
    baseNameHint,
    bytes: options.bytes,
    mimeType: options.mimeType,
    kind: providerAssetKind
  })

  const canonicalWritten = fs.realpathSync(written.localPath)
  if (!isSameOrInsideRoot(canonicalWritten, canonicalProjectDir)) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Managed asset escaped project directory: "${canonicalWritten}"`,
      403
    )
  }
  const relativePath = path.relative(canonicalProjectDir, canonicalWritten).split(path.sep).join('/')
  return {
    localPath: canonicalWritten,
    relativePath,
    sizeBytes: written.sizeBytes,
    contentSha256: written.sha256,
    providerAssetKind
  }
}

function normalizeAssetReferenceEntry(raw) {
  if (!isPlainObjectStrict(raw)) {
    throw new UniversalProviderError('INVALID_REGISTER_AS_ASSET', 'AssetReference must be an object', 400)
  }
  const id = typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : ''
  const kind = typeof raw.kind === 'string' ? raw.kind : ''
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : ''
  if (!id || !ASSET_REFERENCE_KINDS.includes(kind) || !name) {
    throw new UniversalProviderError('INVALID_REGISTER_AS_ASSET', 'AssetReference requires id, valid kind, and name', 400)
  }
  const canonicalTraitTokens = Array.isArray(raw.canonicalTraitTokens)
    ? raw.canonicalTraitTokens.filter((t) => typeof t === 'string' && t.trim()).map((t) => t.trim())
    : []
  const referenceUris = Array.isArray(raw.referenceUris)
    ? raw.referenceUris.filter((u) => typeof u === 'string' && u.trim()).map((u) => u.trim())
    : []
  return {
    ...raw,
    id,
    kind,
    name,
    description: typeof raw.description === 'string' ? raw.description : '',
    canonicalTraitTokens,
    referenceUris
  }
}

export function upsertAssetReferenceInList(existing, incomingInput, options = {}) {
  const incoming = normalizeAssetReferenceEntry(incomingInput)
  const next = (Array.isArray(existing) ? existing : []).map((item) => normalizeAssetReferenceEntry(item))

  let matchIdx = next.findIndex((item) => item.id === incoming.id)
  if (matchIdx < 0 && options.matchByContentSha256 && incoming.contentSha256) {
    matchIdx = next.findIndex(
      (item) => item.contentSha256 === incoming.contentSha256 && item.kind === incoming.kind
    )
  }

  if (matchIdx < 0) {
    next.push(incoming)
    return { nextAssets: next, asset: incoming, action: 'inserted' }
  }

  const current = next[matchIdx]
  if (options.replaceExisting) {
    const replaced = normalizeAssetReferenceEntry(incoming)
    next[matchIdx] = replaced
    return { nextAssets: next, asset: replaced, action: 'updated' }
  }

  const mergedUris = Array.from(new Set([...current.referenceUris, ...incoming.referenceUris]))
  const unchangedSha =
    Boolean(incoming.contentSha256) &&
    current.contentSha256 === incoming.contentSha256 &&
    current.id === incoming.id &&
    mergedUris.length === current.referenceUris.length

  const updated = normalizeAssetReferenceEntry({
    ...current,
    ...incoming,
    id: current.id,
    referenceUris: mergedUris,
    canonicalTraitTokens:
      incoming.canonicalTraitTokens.length > 0 ? incoming.canonicalTraitTokens : current.canonicalTraitTokens,
    ...(current.metadata || incoming.metadata
      ? { metadata: { ...(current.metadata ?? {}), ...(incoming.metadata ?? {}) } }
      : {})
  })
  next[matchIdx] = updated
  return {
    nextAssets: next,
    asset: updated,
    action: unchangedSha ? 'reused' : 'updated'
  }
}

function assertAndResolveAuthorizedProjectFile({
  projectFilePath,
  authorizedProjectRoots,
  assertAuthorizedProjectFile,
  requireSingleLink = false
}) {
  const rawPath = projectFilePath
  if (typeof rawPath !== 'string' || !/\.(?:ovs\.json|ovs)$/i.test(rawPath.trim())) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Project file must be a .ovs.json or .ovs file (received "${String(rawPath)}")`,
      400
    )
  }
  assertNoSymlinkAncestors(rawPath, { mustExist: true })
  const stat = fs.lstatSync(rawPath)
  if (!stat.isFile() || stat.isSymbolicLink() || (requireSingleLink && stat.nlink !== 1)) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Project file must be a regular ${requireSingleLink ? 'single-link ' : ''}non-symlink file: "${rawPath}"`,
      403
    )
  }

  let canonicalPath = fs.realpathSync(rawPath)
  if (typeof assertAuthorizedProjectFile === 'function') {
    canonicalPath = fs.realpathSync(assertAuthorizedProjectFile(canonicalPath))
  } else {
    const roots = authorizedProjectRoots ?? []
    if (roots.length === 0) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Refusing .ovs.json write without authorizedProjectRoots for "${rawPath}"`,
        403
      )
    }
    const allowed = roots.some((rootDir) => {
      try {
        return isSameOrInsideRoot(canonicalPath, fs.realpathSync(rootDir))
      } catch {
        return false
      }
    })
    if (!allowed) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Project file "${rawPath}" is outside authorized project roots`,
        403
      )
    }
  }
  return { canonicalPath, stat }
}

function readJsonObjectFromFileNoFollow(canonicalPath, requireSingleLink = false) {
  const readFd = fs.openSync(canonicalPath, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0))
  let rawText
  try {
    if (requireSingleLink) {
      const fdStat = fs.fstatSync(readFd)
      if (!fdStat.isFile() || fdStat.nlink !== 1) {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          `Project file descriptor is not a regular single-link file: "${canonicalPath}"`,
          403
        )
      }
    }
    rawText = Buffer.from(fs.readFileSync(readFd)).toString('utf8')
  } finally {
    fs.closeSync(readFd)
  }
  const parsed = JSON.parse(rawText)
  if (!isPlainObjectStrict(parsed)) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Invalid JSON object in project file "${canonicalPath}"`,
      400
    )
  }
  return parsed
}

function writeJsonFileAtomically(canonicalPath, dataObj, mode) {
  const contentBytes = Buffer.from(`${JSON.stringify(dataObj, null, 2)}\n`, 'utf8')
  const dir = path.dirname(canonicalPath)
  const tempPath = path.join(dir, `.ovs-tmp-${randomBytes(6).toString('hex')}`)
  const flags =
    fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL | (fs.constants.O_NOFOLLOW ?? 0)
  let fd = null
  let tempCreated = false
  try {
    fd = fs.openSync(tempPath, flags, mode & 0o777)
    tempCreated = true
    fs.writeFileSync(fd, contentBytes)
    fs.closeSync(fd)
    fd = null
    fs.renameSync(tempPath, canonicalPath)
    tempCreated = false
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd)
      } catch {
        // ignore
      }
    }
    if (tempCreated) {
      try {
        fs.unlinkSync(tempPath)
      } catch {
        // ignore
      }
    }
  }
}

export function upsertProjectAssetReferenceInOvsJsonFile(options) {
  const { canonicalPath, stat } = assertAndResolveAuthorizedProjectFile({
    projectFilePath: options.projectFilePath,
    authorizedProjectRoots: options.authorizedProjectRoots,
    assertAuthorizedProjectFile: options.assertAuthorizedProjectFile,
    requireSingleLink: false
  })
  const parsed = readJsonObjectFromFileNoFollow(canonicalPath, false)
  const existingRefsRaw = Array.isArray(parsed.assetReferences) ? parsed.assetReferences : []
  const existingRefs = existingRefsRaw.map((entry) => normalizeAssetReferenceEntry(entry))

  const upserted = upsertAssetReferenceInList(existingRefs, options.asset, {
    replaceExisting: options.replaceExisting,
    matchByContentSha256: options.matchByContentSha256
  })

  const nextDoc = {
    ...parsed,
    assetReferences: upserted.nextAssets,
    updatedAt: new Date().toISOString()
  }
  if (typeof parsed.revision === 'number' && Number.isInteger(parsed.revision) && parsed.revision >= 1) {
    nextDoc.revision = parsed.revision + 1
  }

  writeJsonFileAtomically(canonicalPath, nextDoc, stat.mode)

  return {
    projectFilePath: canonicalPath,
    asset: upserted.asset,
    assetReferences: upserted.nextAssets,
    action: upserted.action
  }
}

const LOCK_STALE_AGE_MS = 30_000
const LOCK_ACQUIRE_TIMEOUT_MS = 10_000
const SLEEP_WAIT_ARRAY =
  typeof SharedArrayBuffer !== 'undefined' ? new Int32Array(new SharedArrayBuffer(4)) : null

function syncSleepMs(ms) {
  if (ms <= 0) return
  if (SLEEP_WAIT_ARRAY) {
    Atomics.wait(SLEEP_WAIT_ARRAY, 0, 0, ms)
    return
  }
  const end = Date.now() + ms
  while (Date.now() < end) {
    // Fallback busy-wait if SharedArrayBuffer is unavailable
  }
}

function isProcessDead(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return true
  try {
    process.kill(pid, 0)
    return false
  } catch (err) {
    return err?.code === 'ESRCH'
  }
}

export function tryReclaimStaleLockFile(lockPath, currentPid, options) {
  const st = fs.lstatSync(lockPath)
  if (st.isSymbolicLink() || !st.isFile()) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Refusing non-regular or symlinked project lockfile: "${lockPath}"`,
      403
    )
  }
  let pid
  let createdAtMs
  let identityChangedDuringRead = false
  try {
    const readFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0)
    const rfd = fs.openSync(lockPath, readFlags)
    try {
      const rfdStat = fs.fstatSync(rfd)
      if (rfdStat.dev !== st.dev || rfdStat.ino !== st.ino || !rfdStat.isFile()) {
        identityChangedDuringRead = true
      } else {
        const raw = Buffer.from(fs.readFileSync(rfd)).toString('utf8')
        const parsed = JSON.parse(raw)
        if (typeof parsed?.pid === 'number') pid = parsed.pid
        if (typeof parsed?.createdAtMs === 'number') createdAtMs = parsed.createdAtMs
      }
    } finally {
      fs.closeSync(rfd)
    }
  } catch {
    // Unreadable/corrupt JSON falls back to mtime age check
  }
  if (identityChangedDuringRead) {
    return false
  }
  const ageMs =
    createdAtMs !== undefined && Number.isFinite(createdAtMs)
      ? Date.now() - createdAtMs
      : typeof st.mtimeMs === 'number' && Number.isFinite(st.mtimeMs)
        ? Date.now() - st.mtimeMs
        : 0
  const staleByAge = ageMs > LOCK_STALE_AGE_MS
  const staleByDeadPid = typeof pid === 'number' && pid > 0 && pid !== currentPid && isProcessDead(pid)
  if (!staleByAge && !staleByDeadPid) {
    return false
  }
  options?.onBeforePreRenameStat?.()
  const staleTrashPath = `${lockPath}.stale.${randomBytes(6).toString('hex')}`
  try {
    const preRenameStat = fs.lstatSync(lockPath)
    if (preRenameStat.isSymbolicLink() || !preRenameStat.isFile()) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Refusing non-regular or symlinked project lockfile: "${lockPath}"`,
        403
      )
    }
    if (preRenameStat.dev !== st.dev || preRenameStat.ino !== st.ino) {
      // ABA race: lockfile was replaced by another process between initial stat and reclaim
      return false
    }
    fs.renameSync(lockPath, staleTrashPath)
    try {
      fs.unlinkSync(staleTrashPath)
    } catch {
      // Ignore stale cleanup failure
    }
    return true
  } catch (reclaimErr) {
    if (reclaimErr instanceof UniversalProviderError) {
      throw reclaimErr
    }
    if (reclaimErr?.code === 'ENOENT') {
      return true
    }
    throw reclaimErr
  }
}

export function acquireProjectFileLock(canonicalProjPath, options) {
  const lockPath = `${canonicalProjPath}.lock`
  const lockToken = randomBytes(12).toString('hex')
  const currentPid = process.pid ?? 0
  const lockFlags =
    fs.constants.O_CREAT | fs.constants.O_EXCL | fs.constants.O_WRONLY | (fs.constants.O_NOFOLLOW ?? 0)
  const deadline = Date.now() + LOCK_ACQUIRE_TIMEOUT_MS
  let attempt = 0

  while (true) {
    try {
      const fd = fs.openSync(lockPath, lockFlags, 0o600)
      try {
        const meta = JSON.stringify({
          pid: currentPid,
          token: lockToken,
          createdAtMs: Date.now()
        })
        fs.writeFileSync(fd, Buffer.from(meta, 'utf8'))
      } finally {
        fs.closeSync(fd)
      }
      return () => {
        try {
          const st = fs.lstatSync(lockPath)
          if (!st.isSymbolicLink() && st.isFile()) {
            const raw = Buffer.from(fs.readFileSync(lockPath)).toString('utf8')
            const parsed = JSON.parse(raw)
            if (parsed?.token === lockToken) {
              fs.unlinkSync(lockPath)
            }
          }
        } catch {
          // Lock already released or removed
        }
      }
    } catch (err) {
      const code = err?.code
      if (code === 'ELOOP' || code === 'EMLINK') {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          `Refusing symlinked or invalid project lockfile: "${lockPath}"`,
          403
        )
      }
      if (code !== 'EEXIST') {
        throw err
      }

      let reclaimed = false
      try {
        reclaimed = tryReclaimStaleLockFile(lockPath, currentPid, options)
      } catch (statErr) {
        if (statErr instanceof UniversalProviderError) {
          throw statErr
        }
        if (statErr?.code === 'ENOENT') {
          reclaimed = true
        }
      }

      if (reclaimed) {
        continue
      }
      if (Date.now() >= deadline) {
        throw new UniversalProviderError(
          'INVALID_LOCAL_PATH',
          `Timed out waiting for project file lock: "${lockPath}"`,
          502
        )
      }
      const jitter = Math.floor(Math.random() * 10)
      const backoff = Math.min(40, 4 + attempt * 2) + jitter
      syncSleepMs(backoff)
      attempt += 1
    }
  }
}

function getClipIntervalSec(clip, fallbackClipLabel) {
  const tStart = clip?.timelineStart
  const dDur = clip?.sourceRange?.duration
  if (
    !tStart ||
    typeof tStart.value !== 'number' ||
    !Number.isFinite(tStart.value) ||
    tStart.value < 0 ||
    typeof tStart.rate !== 'number' ||
    !Number.isFinite(tStart.rate) ||
    tStart.rate <= 0
  ) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Clip "${fallbackClipLabel}" has invalid timelineStart`,
      400
    )
  }
  if (
    !dDur ||
    typeof dDur.value !== 'number' ||
    !Number.isFinite(dDur.value) ||
    dDur.value <= 0 ||
    typeof dDur.rate !== 'number' ||
    !Number.isFinite(dDur.rate) ||
    dDur.rate <= 0
  ) {
    throw new UniversalProviderError(
      'INVALID_LOCAL_PATH',
      `Clip "${fallbackClipLabel}" has invalid non-positive duration`,
      400
    )
  }
  return {
    startVal: tStart.value,
    startRate: tStart.rate,
    durVal: dDur.value,
    durRate: dDur.rate
  }
}

function clipsOverlapStrict(a, b) {
  if (
    Number.isInteger(a.startVal) &&
    Number.isInteger(a.durVal) &&
    Number.isInteger(b.startVal) &&
    Number.isInteger(b.durVal) &&
    a.startRate === a.durRate &&
    b.startRate === b.durRate &&
    a.startRate === b.startRate
  ) {
    const aEnd = a.startVal + a.durVal
    const bEnd = b.startVal + b.durVal
    return a.startVal < bEnd && b.startVal < aEnd
  }
  const aStartSec = a.startVal / a.startRate
  const aEndSec = aStartSec + a.durVal / a.durRate
  const bStartSec = b.startVal / b.startRate
  const bEndSec = bStartSec + b.durVal / b.durRate
  return aStartSec < bEndSec && bStartSec < aEndSec
}

export function placeMediaOnOvsJsonFile(options) {
  const placeCheck = validatePlaceOnTrackInput(options?.placeOnTrack ?? {})
  if (!placeCheck.ok) {
    throw new UniversalProviderError('INVALID_LOCAL_PATH', placeCheck.error.messageZh, 400)
  }
  const parsedPlace = placeCheck.value
  if (parsedPlace.enabled === false) {
    return { skipped: true, reason: 'disabled' }
  }
  const effectivePermissionMode = options.permissionMode
  if (effectivePermissionMode === 'plan_only') {
    return { skipped: true, reason: 'plan_only' }
  }

  const { canonicalPath: canonicalProjPath } = assertAndResolveAuthorizedProjectFile({
    projectFilePath: options.projectFilePath,
    authorizedProjectRoots: options.authorizedProjectRoots,
    assertAuthorizedProjectFile: options.assertAuthorizedProjectFile,
    requireSingleLink: true
  })

  const media = options.media
  if (!media || typeof media.localPath !== 'string') {
    throw new UniversalProviderError('INVALID_LOCAL_PATH', 'Missing media.localPath', 400)
  }
  assertNoSymlinkAncestors(media.localPath, { mustExist: true })
  const mediaStat = fs.lstatSync(media.localPath)
  if (!mediaStat.isFile() || mediaStat.isSymbolicLink() || mediaStat.nlink !== 1) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Media artifact must be a regular single-link non-symlink file: "${media.localPath}"`,
      403
    )
  }
  const canonicalMediaPath =
    typeof options.assertAuthorizedMediaFile === 'function'
      ? fs.realpathSync(options.assertAuthorizedMediaFile(media.localPath))
      : fs.realpathSync(media.localPath)

  const releaseLock = acquireProjectFileLock(canonicalProjPath)
  try {
    const lockedProjStat = fs.lstatSync(canonicalProjPath)
    if (!lockedProjStat.isFile() || lockedProjStat.isSymbolicLink() || lockedProjStat.nlink !== 1) {
      throw new UniversalProviderError(
        'UNAUTHORIZED_LOCAL_PATH',
        `Project file must be a regular single-link non-symlink file: "${canonicalProjPath}"`,
        403
      )
    }

    const rawDoc = readJsonObjectFromFileNoFollow(canonicalProjPath, true)
    if ((effectivePermissionMode ?? rawDoc.permissionMode) === 'plan_only') {
      return { skipped: true, reason: 'plan_only' }
    }
    if (!Array.isArray(rawDoc.tracks) || !isPlainObjectStrict(rawDoc.settings)) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Project file "${canonicalProjPath}" missing required tracks or settings`,
        400
      )
    }
    const rawFps = rawDoc.settings.fps
    if (typeof rawFps !== 'number' || !Number.isFinite(rawFps) || rawFps <= 0) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Project file "${canonicalProjPath}" has invalid settings.fps (${String(rawFps)}); expected a finite positive number`,
        400
      )
    }
    const fps = rawFps

    if (
      media.durationSec !== undefined &&
      (typeof media.durationSec !== 'number' || !Number.isFinite(media.durationSec) || media.durationSec <= 0)
    ) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Invalid media.durationSec (${String(media.durationSec)}); expected a finite positive number`,
        400
      )
    }

    const requiredTrackKind = media.kind === 'audio' ? 'audio' : 'video'
    const targetTrackId = resolveDefaultTargetTrackForMedia({
      assetKind: media.kind,
      targetTrack: parsedPlace.targetTrack,
      title: parsedPlace.title,
      localPath: canonicalMediaPath
    })

    let tracks = rawDoc.tracks.map((t) => ({
      ...t,
      clips: Array.isArray(t.clips) ? [...t.clips] : []
    }))
    let targetTrack = tracks.find((t) => t.id === targetTrackId)

    if (targetTrack) {
      if (targetTrack.kind !== requiredTrackKind) {
        throw new UniversalProviderError(
          'INVALID_LOCAL_PATH',
          `Track "${targetTrackId}" has kind "${targetTrack.kind}", cannot place "${media.kind}" media`,
          400
        )
      }
      if (targetTrack.locked) {
        throw new UniversalProviderError(
          'INVALID_LOCAL_PATH',
          `Target track "${targetTrackId}" is locked`,
          400
        )
      }
    } else {
      const inferredKind = inferSemanticTrackKind(targetTrackId)
      if (inferredKind === undefined || inferredKind !== requiredTrackKind) {
        throw new UniversalProviderError(
          'INVALID_LOCAL_PATH',
          `Target track "${targetTrackId}" is missing or incompatible with "${media.kind}" media`,
          400
        )
      }
      targetTrack = {
        id: targetTrackId,
        name: semanticTrackTitle(requiredTrackKind, targetTrackId),
        kind: requiredTrackKind,
        clips: [],
        markers: [],
        muted: false,
        solo: false,
        locked: false
      }
      tracks.push(targetTrack)
    }

    const durationSec =
      media.durationSec !== undefined ? media.durationSec : media.kind === 'image' ? 3 : 5
    const durationFrames = Math.max(1, Math.round(durationSec * fps))
    if (!Number.isSafeInteger(durationFrames) || durationFrames <= 0) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Invalid clip durationFrames (${String(durationFrames)}) at fps=${fps}`,
        400
      )
    }
    const sourceRange = {
      startTime: { value: 0, rate: fps },
      duration: { value: durationFrames, rate: fps }
    }

    const existingClips = parsedPlace.replaceTrack === true ? [] : targetTrack.clips
    let startFrames
    if (parsedPlace.startSec !== undefined) {
      startFrames = Math.max(0, Math.round(parsedPlace.startSec * fps))
    } else if (parsedPlace.replaceTrack === true) {
      startFrames = 0
    } else {
      startFrames = existingClips.reduce((tail, clip) => {
        const tStart = clip?.timelineStart
        const dDur = clip?.sourceRange?.duration
        const startS =
          tStart && typeof tStart.value === 'number' && typeof tStart.rate === 'number' && tStart.rate > 0
            ? tStart.value / tStart.rate
            : 0
        const durS =
          dDur && typeof dDur.value === 'number' && typeof dDur.rate === 'number' && dDur.rate > 0
            ? dDur.value / dDur.rate
            : 0
        return Math.max(tail, Math.round((startS + durS) * fps))
      }, 0)
    }
    if (!Number.isSafeInteger(startFrames) || startFrames < 0) {
      throw new UniversalProviderError(
        'INVALID_LOCAL_PATH',
        `Invalid clip startFrames (${String(startFrames)}) at fps=${fps}`,
        400
      )
    }

    const placedClipId = `clip_univ_${randomBytes(6).toString('hex')}`
    const clipName = parsedPlace.title ?? path.basename(canonicalMediaPath)
    const defaultNodeGraphId = Array.isArray(rawDoc.nodeGraphs) ? rawDoc.nodeGraphs[0]?.id : undefined
    const newClip = {
      id: placedClipId,
      name: clipName,
      timelineStart: { value: startFrames, rate: fps },
      sourceRange,
      ...(defaultNodeGraphId ? { nodeGraphId: defaultNodeGraphId } : {}),
      activeTakeId: null,
      takes: [],
      markers: [],
      subtitleCues: [],
      beatMarkers: [],
      enabled: true,
      mediaRef: {
        uri: canonicalMediaPath,
        kind: toMediaRefKind(media.kind),
        mimeType: media.mimeType,
        availableRange: sourceRange,
        ...(media.width !== undefined || media.height !== undefined || media.hasAudio !== undefined
          ? {
              metadata: {
                ...(media.width !== undefined ? { width: media.width } : {}),
                ...(media.height !== undefined ? { height: media.height } : {}),
                ...(media.hasAudio !== undefined ? { hasAudio: media.hasAudio } : {})
              }
            }
          : {})
      }
    }

    if (targetTrack.kind === 'video' || targetTrack.kind === 'subtitle') {
      const newInterval = getClipIntervalSec(newClip, placedClipId)
      for (const existing of existingClips) {
        const existingId = typeof existing?.id === 'string' && existing.id ? existing.id : 'existing_clip'
        const existingInterval = getClipIntervalSec(existing, existingId)
        if (clipsOverlapStrict(newInterval, existingInterval)) {
          throw new UniversalProviderError(
            'INVALID_LOCAL_PATH',
            `Clip "${placedClipId}" overlaps existing clip "${existingId}" on ${targetTrack.kind} track "${targetTrackId}"`,
            400
          )
        }
      }
    }

    const clipStartSec = (c) =>
      c?.timelineStart && c.timelineStart.rate > 0 ? c.timelineStart.value / c.timelineStart.rate : 0
    const nextClips = [...existingClips, newClip].sort((a, b) => clipStartSec(a) - clipStartSec(b))
    tracks = tracks.map((t) => (t.id === targetTrackId ? { ...t, clips: nextClips } : t))

    const nowIso = new Date().toISOString()
    const baseRevision =
      typeof rawDoc.revision === 'number' && Number.isInteger(rawDoc.revision) && rawDoc.revision >= 1
        ? rawDoc.revision
        : 1
    const nextRevision = baseRevision + 1
    const serializedObj = {
      ...rawDoc,
      tracks,
      revision: nextRevision,
      updatedAt: nowIso,
      selectedClipId: placedClipId
    }

    writeJsonFileAtomically(canonicalProjPath, serializedObj, lockedProjStat.mode)

    return {
      skipped: false,
      projectFilePath: canonicalProjPath,
      placedClipId,
      placedTrackId: targetTrackId,
      project: serializedObj
    }
  } finally {
    releaseLock()
  }
}

export function resolveProjectAssetLocalFiles(options) {
  const byId = new Map()
  for (const asset of options.assetReferences ?? []) {
    if (asset && typeof asset.id === 'string') {
      byId.set(asset.id, asset)
    }
  }

  const resolvedAssets = []
  const missingAssetIds = []
  const details = []

  const seenSafeIds = new Set()
  for (const rawId of Array.from(new Set(options.assetIds ?? []))) {
    let safeId
    try {
      safeId = assertSafeAssetIdentifier(rawId, 'assetId')
    } catch (err) {
      missingAssetIds.push(String(rawId))
      details.push({
        assetId: String(rawId),
        reason: err instanceof Error ? err.message : 'Invalid assetId'
      })
      continue
    }
    if (seenSafeIds.has(safeId)) continue
    seenSafeIds.add(safeId)

    const asset = byId.get(safeId)
    if (!asset) {
      missingAssetIds.push(safeId)
      details.push({ assetId: safeId, reason: `Asset '${safeId}' not found in project assetReferences` })
      continue
    }

    const metaRel =
      asset.metadata && typeof asset.metadata.relativePath === 'string' ? asset.metadata.relativePath : undefined
    const metaLocal =
      asset.metadata && typeof asset.metadata.localPath === 'string' ? asset.metadata.localPath : undefined

    const candidates = [
      ...(Array.isArray(asset.referenceUris) ? asset.referenceUris : []),
      ...(metaLocal ? [metaLocal] : []),
      ...(metaRel ? [metaRel] : [])
    ]

    let resolvedPath
    let lastReason = `Asset '${safeId}' has no authorized local file on disk`

    for (const rawCandidate of candidates) {
      if (typeof rawCandidate !== 'string') continue
      const trimmed = rawCandidate.trim()
      if (!trimmed || /^(?:https?:|data:|ovs:)/i.test(trimmed)) continue

      let absCandidate
      if (trimmed.startsWith('file://')) {
        absCandidate = trimmed.slice('file://'.length)
      } else if (path.isAbsolute(trimmed)) {
        absCandidate = trimmed
      } else if (options.projectDir && !trimmed.split(/[\\/]/).some((seg) => seg === '..')) {
        absCandidate = path.resolve(options.projectDir, trimmed)
      } else {
        lastReason = `Relative asset path '${trimmed}' cannot be resolved without projectDir or contains '..'`
        continue
      }

      try {
        assertNoSymlinkAncestors(absCandidate, { mustExist: true })
        const st = fs.lstatSync(absCandidate)
        if (!st.isFile() || st.isSymbolicLink() || st.nlink !== 1) {
          lastReason = `Asset file '${absCandidate}' is not a regular single-link non-symlink file`
          continue
        }
        const canonicalCandidate = fs.realpathSync(absCandidate)
        if (typeof options.resolveAuthorizedMediaFile === 'function') {
          const authorizedCanonical = options.resolveAuthorizedMediaFile(absCandidate)
          resolvedPath = fs.realpathSync(authorizedCanonical)
        } else {
          const allowedRoots = options.allowedRoots ?? []
          if (allowedRoots.length === 0) {
            lastReason = `Local asset resolution denied: no authorized roots configured for "${absCandidate}"`
            continue
          }
          const matchingRoot = findBestMatchingMediaRoot(canonicalCandidate, allowedRoots)
          if (!matchingRoot) {
            lastReason = `Local asset file "${absCandidate}" is outside authorized project/media roots`
            continue
          }
          if (hasBlockedMediaPathSegment(canonicalCandidate, { relativeRoot: matchingRoot, allowOvsDir: true })) {
            lastReason = `Refusing hidden or credential-directory media path: "${absCandidate}"`
            continue
          }
          resolvedPath = canonicalCandidate
        }
        break
      } catch (err) {
        lastReason = err instanceof Error ? err.message : String(err)
      }
    }

    if (!resolvedPath) {
      missingAssetIds.push(safeId)
      details.push({ assetId: safeId, reason: lastReason })
      continue
    }

    resolvedAssets.push({
      assetId: asset.id,
      kind: asset.kind,
      localPath: resolvedPath,
      mimeType: inferMimeFromExtension(resolvedPath),
      ...(asset.contentSha256 ? { contentSha256: asset.contentSha256 } : {})
    })
  }

  if (missingAssetIds.length > 0) {
    return { ok: false, missingAssetIds, details }
  }
  return { ok: true, resolvedAssets }
}

const SINGLE_FIELD_PRIORITY = Object.freeze({
  image: [
    'image_url',
    'reference_image_url',
    'start_image_url',
    'first_frame_image',
    'first_frame_image_url',
    'init_image',
    'init_image_url',
    'input_image',
    'input_image_url',
    'subject_image_url',
    'character_image_url',
    'face_image_url',
    'image'
  ],
  audio: [
    'audio_url',
    'reference_audio_url',
    'input_audio_url',
    'voice_url',
    'speech_url',
    'input_audio',
    'audio'
  ],
  video: [
    'video_url',
    'reference_video_url',
    'input_video_url',
    'source_video_url',
    'input_video',
    'video'
  ],
  '3d': [
    'mesh_url',
    'glb_url',
    'model_url',
    'object_url',
    '3d_model_url',
    'input_mesh_url',
    'mesh',
    'glb'
  ]
})

const ARRAY_FIELD_PRIORITY = Object.freeze({
  image: [
    'reference_image_urls',
    'image_urls',
    'images',
    'reference_images',
    'input_images',
    'init_images'
  ],
  audio: ['reference_audio_urls', 'audio_urls', 'audios'],
  video: ['reference_video_urls', 'video_urls', 'videos'],
  '3d': ['mesh_urls', 'glb_urls', 'model_urls', 'object_urls']
})

const SINGLE_FIELD_PATTERNS = Object.freeze({
  image:
    /^(?!.*mask)(?:.*_)?(?:image|img|first_frame|init_image|reference_image|start_image|character_image|subject_image|face_image|style_image|control_image)(?:_url|_uri|_path)?$/i,
  audio: /(?:^|_)(?:audio|reference_audio|input_audio|voice|speech)(?:_url|_uri|_path)?$/i,
  video: /(?:^|_)(?:video|reference_video|input_video|source_video)(?:_url|_uri|_path)?$/i,
  '3d': /(?:^|_)(?:mesh|glb|3d_model|model_3d)(?:_url|_uri|_path)?$|^(?:model|object)_(?:url|uri|path)$/i
})

const ARRAY_FIELD_PATTERNS = Object.freeze({
  image: /^(?!.*mask)(?:.*_)?(?:image_urls|images|reference_image_urls|reference_images|input_images|init_images)$/i,
  audio: /(?:^|_)(?:reference_audio_urls|audio_urls|audios)$/i,
  video: /(?:^|_)(?:reference_video_urls|video_urls|videos)$/i,
  '3d': /(?:^|_)(?:mesh_urls|glb_urls|model_urls|object_urls)$/i
})

function resolveAssetModality(asset) {
  const inferred = inferAssetKind(asset.mimeType, asset.localPath)
  if (inferred === '3d_glb' || asset.kind === '3d_model' || asset.kind === '3d') return '3d'
  if (inferred === 'audio' || asset.kind === 'audio') return 'audio'
  if (inferred === 'video') return 'video'
  return 'image'
}

function resolveLocalJsonPointer(ref, root) {
  if (!ref.startsWith('#/')) return undefined
  let cur = root
  for (const rawSeg of ref.slice(2).split('/')) {
    const seg = rawSeg.replace(/~1/g, '/').replace(/~0/g, '~')
    if (
      FORBIDDEN_PROTO_KEYS.has(seg) ||
      !isPlainObjectStrict(cur) ||
      !Object.prototype.hasOwnProperty.call(cur, seg)
    ) {
      return undefined
    }
    cur = cur[seg]
  }
  return cur
}

function mergePropertySchemas(base, overlay) {
  if (typeof base.type === 'string' && typeof overlay.type === 'string' && base.type !== overlay.type) {
    return null
  }
  const merged = {}
  for (const src of [base, overlay]) {
    for (const [k, v] of Object.entries(src)) {
      if (FORBIDDEN_PROTO_KEYS.has(k) || k === '$ref' || k === 'allOf') continue
      merged[k] = v
    }
  }
  if (base.items !== undefined && overlay.items !== undefined) {
    merged.items = { allOf: [base.items, overlay.items] }
  }
  if (
    typeof base.maxItems === 'number' &&
    Number.isInteger(base.maxItems) &&
    base.maxItems > 0 &&
    typeof overlay.maxItems === 'number' &&
    Number.isInteger(overlay.maxItems) &&
    overlay.maxItems > 0
  ) {
    merged.maxItems = Math.min(base.maxItems, overlay.maxItems)
  }
  if (Array.isArray(base.enum) && !Array.isArray(overlay.enum)) {
    merged.enum = base.enum
  }
  return merged
}

function combineVariantLists(left, right) {
  const combined = []
  for (const l of left) {
    for (const r of right) {
      const m = mergePropertySchemas(l, r)
      if (m) combined.push(m)
    }
  }
  return combined
}

function unwrapSchemaVariants(rawProp, root, seen = new Set(), depth = 0) {
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(rawProp)) return []

  if (typeof rawProp.$ref === 'string') {
    const ref = rawProp.$ref
    if (seen.has(ref)) return []
    const target = resolveLocalJsonPointer(ref, root)
    if (!isPlainObjectStrict(target)) return []
    seen.add(ref)
    const targetVariants = unwrapSchemaVariants(target, root, seen, depth + 1)
    seen.delete(ref)
    const siblingEntries = Object.entries(rawProp).filter(
      ([k]) => k !== '$ref' && !FORBIDDEN_PROTO_KEYS.has(k)
    )
    if (siblingEntries.length === 0) return targetVariants
    const siblingVariants = unwrapSchemaVariants(
      Object.fromEntries(siblingEntries),
      root,
      seen,
      depth + 1
    )
    return combineVariantLists(targetVariants, siblingVariants)
  }

  let baseVariants
  if (Array.isArray(rawProp.allOf) && rawProp.allOf.length > 0) {
    let acc
    for (const sub of rawProp.allOf) {
      const subVariants = unwrapSchemaVariants(sub, root, seen, depth + 1)
      if (subVariants.length === 0) return []
      acc = acc ? combineVariantLists(acc, subVariants) : subVariants
      if (acc.length === 0) return []
    }
    baseVariants = acc
  }

  const branchList = Array.isArray(rawProp.anyOf)
    ? rawProp.anyOf
    : Array.isArray(rawProp.oneOf)
      ? rawProp.oneOf
      : null
  if (branchList) {
    const collected = []
    for (const b of branchList) {
      collected.push(...unwrapSchemaVariants(b, root, seen, depth + 1))
    }
    baseVariants = baseVariants ? combineVariantLists(baseVariants, collected) : collected
  }

  if (baseVariants) {
    const ownEntries = Object.entries(rawProp).filter(
      ([k]) => k !== 'allOf' && k !== 'anyOf' && k !== 'oneOf' && k !== '$ref' && !FORBIDDEN_PROTO_KEYS.has(k)
    )
    if (ownEntries.length === 0) return baseVariants
    const ownObj = Object.fromEntries(ownEntries)
    return combineVariantLists(baseVariants, [ownObj])
  }

  if (rawProp.type === 'null') return []
  return [rawProp]
}

function collectObjectProperties(schemaNode, root, seen = new Set(), depth = 0) {
  const merged = Object.create(null)
  if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(schemaNode)) return merged

  const mergeIn = (subProps) => {
    for (const [k, v] of Object.entries(subProps)) {
      if (FORBIDDEN_PROTO_KEYS.has(k)) continue
      if (Object.prototype.hasOwnProperty.call(merged, k) && isPlainObjectStrict(merged[k]) && isPlainObjectStrict(v)) {
        merged[k] = { allOf: [merged[k], v] }
      } else {
        merged[k] = v
      }
    }
  }

  if (typeof schemaNode.$ref === 'string') {
    const ref = schemaNode.$ref
    if (seen.has(ref)) return merged
    const target = resolveLocalJsonPointer(ref, root)
    if (!isPlainObjectStrict(target)) return merged
    seen.add(ref)
    mergeIn(collectObjectProperties(target, root, seen, depth + 1))
    seen.delete(ref)
  }

  if (Array.isArray(schemaNode.allOf)) {
    for (const sub of schemaNode.allOf) {
      mergeIn(collectObjectProperties(sub, root, seen, depth + 1))
    }
  }

  if (isPlainObjectStrict(schemaNode.properties)) {
    mergeIn(schemaNode.properties)
  }
  return merged
}

function inspectFieldShape(rawProp, root) {
  const variants = unwrapSchemaVariants(rawProp, root)
  let acceptsString = false
  let acceptsStringArray = false
  let maxItems
  for (const v of variants) {
    if (v.type === 'string' && !Array.isArray(v.enum)) {
      acceptsString = true
    }
    if (v.type === 'array') {
      const itemVariants = unwrapSchemaVariants(v.items, root)
      const allowsItems =
        v.items === undefined ||
        (itemVariants.length > 0 &&
          itemVariants.some((iv) => iv.type === 'string' || iv.type === undefined))
      if (allowsItems) {
        acceptsStringArray = true
        if (typeof v.maxItems === 'number' && Number.isInteger(v.maxItems) && v.maxItems > 0) {
          maxItems = maxItems === undefined ? v.maxItems : Math.min(maxItems, v.maxItems)
        }
      }
    }
  }
  return { acceptsString, acceptsStringArray, ...(maxItems !== undefined ? { maxItems } : {}) }
}

function hasExplicitFieldValue(val) {
  if (typeof val === 'string') return val.trim().length > 0
  if (Array.isArray(val)) return val.length > 0
  return val !== undefined && val !== null
}

function sortCandidateFields(candidates, preferredOrder) {
  const rank = new Map()
  preferredOrder.forEach((name, idx) => rank.set(name, idx))
  return [...candidates].sort((a, b) => {
    const ra = rank.get(a.toLowerCase())
    const rb = rank.get(b.toLowerCase())
    if (ra !== undefined && rb !== undefined) return ra - rb
    if (ra !== undefined) return -1
    if (rb !== undefined) return 1
    return a.localeCompare(b)
  })
}

export function planOpenApiAssetInjection({ inputJsonSchema, input, resolvedAssets }) {
  const plannedInput = { ...input }
  if (!resolvedAssets || resolvedAssets.length === 0) {
    return {
      ok: true,
      plannedInput,
      extraLocalFileFields: [],
      injectedFields: []
    }
  }

  const props = collectObjectProperties(inputJsonSchema, inputJsonSchema)
  const byModality = new Map()
  for (const asset of resolvedAssets) {
    const modality = resolveAssetModality(asset)
    const list = byModality.get(modality) ?? []
    list.push(asset)
    byModality.set(modality, list)
  }

  const extraLocalFileFields = []
  const injectedFields = []

  for (const [modality, assets] of byModality.entries()) {
    const singleCandidates = []
    const arrayCandidates = []

    for (const [propName, rawProp] of Object.entries(props)) {
      const shape = inspectFieldShape(rawProp, inputJsonSchema)
      if (shape.acceptsStringArray && ARRAY_FIELD_PATTERNS[modality].test(propName)) {
        arrayCandidates.push({ name: propName, maxItems: shape.maxItems })
      } else if (shape.acceptsString && SINGLE_FIELD_PATTERNS[modality].test(propName)) {
        singleCandidates.push(propName)
      }
    }

    const sortedSingle = sortCandidateFields(singleCandidates, SINGLE_FIELD_PRIORITY[modality])
    const sortedArrayNames = sortCandidateFields(
      arrayCandidates.map((c) => c.name),
      ARRAY_FIELD_PRIORITY[modality]
    )
    const arrayMetaByName = new Map(arrayCandidates.map((c) => [c.name, c]))

    if (sortedSingle.length === 0 && sortedArrayNames.length === 0) {
      return {
        ok: false,
        code: 'ASSET_INJECTION_UNSUPPORTED_BY_SCHEMA',
        unmappedAssetIds: assets.map((a) => a.assetId),
        messageZh: `当前模型 OpenAPI Schema 不支持自动注入 ${modality} 参考资产 (${assets.map((a) => a.assetId).join(', ')})；请选择支持参考素材输入的模型或显式传入参数。`
      }
    }

    const availableSingle = sortedSingle.filter((f) => !hasExplicitFieldValue(plannedInput[f]))
    const availableArray = sortedArrayNames.filter((f) => !hasExplicitFieldValue(plannedInput[f]))

    if (availableSingle.length === 0 && availableArray.length === 0) {
      continue
    }

    if (assets.length === 1) {
      const asset = assets[0]
      if (availableSingle.length > 0) {
        const targetField = availableSingle[0]
        plannedInput[targetField] = asset.localPath
        extraLocalFileFields.push(targetField)
        injectedFields.push({ field: targetField, assetId: asset.assetId, localPath: asset.localPath })
        continue
      }
      const targetArray = availableArray[0]
      plannedInput[targetArray] = [asset.localPath]
      extraLocalFileFields.push(targetArray)
      injectedFields.push({ field: targetArray, assetId: asset.assetId, localPath: asset.localPath })
      continue
    }

    const fittingArrayField = availableArray.find((name) => {
      const max = arrayMetaByName.get(name)?.maxItems
      return max === undefined || assets.length <= max
    })
    if (fittingArrayField) {
      plannedInput[fittingArrayField] = assets.map((a) => a.localPath)
      extraLocalFileFields.push(fittingArrayField)
      for (const a of assets) {
        injectedFields.push({ field: fittingArrayField, assetId: a.assetId, localPath: a.localPath })
      }
      continue
    }

    if (availableSingle.length >= assets.length) {
      for (let i = 0; i < assets.length; i += 1) {
        const field = availableSingle[i]
        const asset = assets[i]
        plannedInput[field] = asset.localPath
        extraLocalFileFields.push(field)
        injectedFields.push({ field, assetId: asset.assetId, localPath: asset.localPath })
      }
      continue
    }

    return {
      ok: false,
      code: 'ASSET_INJECTION_UNSUPPORTED_BY_SCHEMA',
      unmappedAssetIds: assets.map((a) => a.assetId),
      messageZh: `当前模型 OpenAPI Schema 无法同时接收 ${assets.length} 个 ${modality} 参考资产 (${assets.map((a) => a.assetId).join(', ')})，请减少 assetIds 数量或更换支持多参考数组的模型。`
    }
  }

  return {
    ok: true,
    plannedInput,
    extraLocalFileFields: Array.from(new Set(extraLocalFileFields)),
    injectedFields
  }
}

// ============================================================================
// Guardrail Evaluation & Cost Estimation
// ============================================================================

export const DEFAULT_DURATION_SECONDS = 5

const PER_SECOND_PRICING_UNITS = new Set([
  'second',
  'seconds',
  'sec',
  'secs',
  'per_second',
  'per-second',
  'video_second',
  'video-second',
  'audio_second',
  'audio-second',
  '/s',
  's'
])

const DURATION_INPUT_KEYS = [
  'duration',
  'duration_sec',
  'durationSec',
  'duration_seconds',
  'durationSeconds',
  'seconds_total',
  'secondsTotal',
  'video_duration',
  'audio_duration'
]

const DURATION_STRING_PATTERN = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(?:s|sec|secs|second|seconds)?$/i

export function isPerSecondPricingUnit(pricingUnit) {
  if (typeof pricingUnit !== 'string') return false
  return PER_SECOND_PRICING_UNITS.has(pricingUnit.trim().toLowerCase())
}

function parseSinglePositiveDuration(raw) {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : null
  }
  if (typeof raw === 'string') {
    const match = DURATION_STRING_PATTERN.exec(raw.trim())
    if (!match?.[1]) return null
    const parsed = Number(match[1])
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null
  }
  return null
}

export function parsePositiveDurationSeconds(input, fallbackSeconds = DEFAULT_DURATION_SECONDS) {
  const safeFallback =
    Number.isFinite(fallbackSeconds) && fallbackSeconds > 0
      ? fallbackSeconds
      : DEFAULT_DURATION_SECONDS
  if (!input) return safeFallback
  for (const key of DURATION_INPUT_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(input, key)) continue
    const raw = input[key]
    if (raw === undefined || raw === null) continue
    const parsed = parseSinglePositiveDuration(raw)
    if (parsed !== null) return parsed
    return safeFallback
  }
  return safeFallback
}

export function estimateInvocationCostUsd(schema, input = {}) {
  if (
    schema.pricingUnknown ||
    typeof schema.unitPriceUsd !== 'number' ||
    !Number.isFinite(schema.unitPriceUsd) ||
    schema.unitPriceUsd < 0
  ) {
    return null
  }
  const rawTotal = isPerSecondPricingUnit(schema.pricingUnit)
    ? schema.unitPriceUsd * parsePositiveDurationSeconds(input, DEFAULT_DURATION_SECONDS)
    : schema.unitPriceUsd
  if (!Number.isFinite(rawTotal) || rawTotal < 0) {
    return null
  }
  return normalizeExactUsd(rawTotal, 'estimatedCostUsd')
}

export function normalizeBudgetGuard(rawGuard) {
  if (rawGuard === undefined) return DEFAULT_BUDGET_GUARD_CONFIG
  if (!isPlainObjectStrict(rawGuard)) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      'budgetGuard must be a plain JSON object',
      400
    )
  }

  const readOptionalCapField = (key) => {
    if (!Object.prototype.hasOwnProperty.call(rawGuard, key) || rawGuard[key] === undefined) {
      return undefined
    }
    const val = rawGuard[key]
    if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) {
      throw new UniversalProviderError(
        'INVALID_BUDGET_GUARD',
        `budgetGuard.${key} must be a finite non-negative number`,
        400
      )
    }
    return normalizeExactUsd(val, key)
  }

  const runExplicit = readOptionalCapField('runCostCapUsd')
  const singleStepExplicit = readOptionalCapField('singleStepCapUsd')
  const projectExplicit = readOptionalCapField('projectCostCapUsd')
  const sessionExplicit = readOptionalCapField('sessionCapUsd')
  const cycleExplicit = readOptionalCapField('cycleCostCapUsd')
  const cycleAliasExplicit = readOptionalCapField('cycleCapUsd')

  if (
    Object.prototype.hasOwnProperty.call(rawGuard, 'cyclePeriod') &&
    rawGuard.cyclePeriod !== undefined &&
    rawGuard.cyclePeriod !== 'daily' &&
    rawGuard.cyclePeriod !== 'weekly' &&
    rawGuard.cyclePeriod !== 'monthly'
  ) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      'budgetGuard.cyclePeriod must be daily, weekly, or monthly',
      400
    )
  }
  if (
    Object.prototype.hasOwnProperty.call(rawGuard, 'maxRetriesPerStep') &&
    rawGuard.maxRetriesPerStep !== undefined &&
    (typeof rawGuard.maxRetriesPerStep !== 'number' ||
      !Number.isInteger(rawGuard.maxRetriesPerStep) ||
      rawGuard.maxRetriesPerStep < 0 ||
      rawGuard.maxRetriesPerStep > 10)
  ) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      'budgetGuard.maxRetriesPerStep must be an integer between 0 and 10',
      400
    )
  }
  if (
    Object.prototype.hasOwnProperty.call(rawGuard, 'autoFallbackToAskOnCap') &&
    rawGuard.autoFallbackToAskOnCap !== undefined &&
    typeof rawGuard.autoFallbackToAskOnCap !== 'boolean'
  ) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      'budgetGuard.autoFallbackToAskOnCap must be a boolean',
      400
    )
  }
  if (
    Object.prototype.hasOwnProperty.call(rawGuard, 'requirePerCallApproval') &&
    rawGuard.requirePerCallApproval !== undefined &&
    typeof rawGuard.requirePerCallApproval !== 'boolean'
  ) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      'budgetGuard.requirePerCallApproval must be a boolean',
      400
    )
  }

  const runCostCapUsd =
    runExplicit ?? singleStepExplicit ?? DEFAULT_BUDGET_GUARD_CONFIG.runCostCapUsd
  const projectCostCapUsd =
    projectExplicit ?? sessionExplicit ?? DEFAULT_BUDGET_GUARD_CONFIG.projectCostCapUsd
  const cycleCostCapUsd =
    cycleExplicit ?? cycleAliasExplicit ?? DEFAULT_BUDGET_GUARD_CONFIG.cycleCostCapUsd

  if (runCostCapUsd > projectCostCapUsd + 1e-12) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      `runCostCapUsd (${runCostCapUsd}) must be <= projectCostCapUsd (${projectCostCapUsd})`,
      400
    )
  }
  if (projectCostCapUsd > cycleCostCapUsd + 1e-12) {
    throw new UniversalProviderError(
      'INVALID_BUDGET_GUARD',
      `projectCostCapUsd (${projectCostCapUsd}) must be <= cycleCostCapUsd (${cycleCostCapUsd})`,
      400
    )
  }

  return {
    ...DEFAULT_BUDGET_GUARD_CONFIG,
    ...(rawGuard.cyclePeriod !== undefined ? { cyclePeriod: rawGuard.cyclePeriod } : {}),
    ...(rawGuard.maxRetriesPerStep !== undefined
      ? { maxRetriesPerStep: rawGuard.maxRetriesPerStep }
      : {}),
    ...(rawGuard.autoFallbackToAskOnCap !== undefined
      ? { autoFallbackToAskOnCap: rawGuard.autoFallbackToAskOnCap }
      : {}),
    ...(rawGuard.requirePerCallApproval !== undefined
      ? { requirePerCallApproval: rawGuard.requirePerCallApproval }
      : {}),
    runCostCapUsd,
    projectCostCapUsd,
    cycleCostCapUsd
  }
}

export function isLocalOnlyBudgetMode(budgetGuard) {
  const cfg = normalizeBudgetGuard(budgetGuard)
  return cfg.projectCostCapUsd <= 0 || cfg.runCostCapUsd <= 0
}

export function buildUniversalProviderBudgetSnapshot({ budgetGuard, projectSpentUsd = 0 } = {}) {
  const cfg = normalizeBudgetGuard(budgetGuard)
  const runCostCapUsd = normalizeExactUsd(cfg.runCostCapUsd, 'runCostCapUsd')
  const projectCostCapUsd = normalizeExactUsd(cfg.projectCostCapUsd, 'projectCostCapUsd')
  const spent = normalizeExactUsd(
    typeof projectSpentUsd === 'number' && Number.isFinite(projectSpentUsd) ? Math.max(0, projectSpentUsd) : 0,
    'projectSpentUsd'
  )
  const remainingProjectUsd = normalizeExactUsd(
    Math.max(0, projectCostCapUsd - spent),
    'remainingProjectUsd'
  )
  const localOnlyMode = projectCostCapUsd <= 0 || runCostCapUsd <= 0
  const effectivePerCallCapUsd = localOnlyMode
    ? 0
    : normalizeExactUsd(Math.max(0, Math.min(runCostCapUsd, remainingProjectUsd)), 'effectivePerCallCapUsd')
  return {
    runCostCapUsd,
    projectCostCapUsd,
    projectSpentUsd: spent,
    remainingProjectUsd,
    effectivePerCallCapUsd,
    localOnlyMode
  }
}

export function computeFitsRemainingBudget(unitPriceUsd, snapshot) {
  if (unitPriceUsd === null || typeof unitPriceUsd !== 'number' || !Number.isFinite(unitPriceUsd) || unitPriceUsd < 0) {
    return snapshot?.localOnlyMode ? false : null
  }
  return unitPriceUsd <= snapshot.effectivePerCallCapUsd + 1e-12
}

export function evaluateUniversalInvokeGuardrails({
  providerId,
  modelId,
  modality = 'any',
  input,
  schema,
  projectId = 'default_project',
  outputDir,
  budgetGuard,
  projectSpentSoFarUsd = 0,
  cycleSpentSoFarUsd = 0,
  approvalToken,
  maxBudgetCeilingUsd,
  dryRunQuoteOnly = false,
  requirePerCallApproval,
  delegateTokenVerificationToBridge = false,
  tokenManager,
  preClaimedToken,
  assetCache
}) {
  // Guardrail 1: $0.00 Local JSON Schema Preflight
  const preflight = validateInputAgainstJsonSchema(input, schema.inputJsonSchema)
  if (!preflight.valid) {
    return {
      proceed: false,
      result: {
        ok: false,
        statusCode: 400,
        code: 'SCHEMA_VALIDATION_FAILED',
        issues: preflight.issues,
        hintZh: preflight.hintZh,
        messageZh: preflight.hintZh
      }
    }
  }

  const safeProjectId = String(projectId || '').trim() || 'default_project'
  const inputSha256 = computeCanonicalInputSha256(input)

  // Guardrail 1b: SHA-256 local asset cache reuse ($0.00)
  const cached = !dryRunQuoteOnly
    ? assetCache?.getVerified(providerId, modelId, inputSha256, outputDir)
    : undefined
  if (cached) {
    return {
      proceed: false,
      result: {
        ok: true,
        statusCode: 200,
        providerId,
        modelId,
        cacheHit: true,
        assets: cached.assets,
        primaryAsset: cached.primaryAsset,
        estimatedCostUsd: 0,
        actualCostUsd: 0
      }
    }
  }

  const guardCfg = normalizeBudgetGuard(budgetGuard)
  const projectSpent = normalizeExactUsd(projectSpentSoFarUsd ?? 0, 'projectSpentSoFarUsd')
  const runCap = guardCfg.runCostCapUsd
  const projectCap = guardCfg.projectCostCapUsd
  const cycleCap =
    typeof guardCfg.cycleCostCapUsd === 'number' && Number.isFinite(guardCfg.cycleCostCapUsd)
      ? guardCfg.cycleCostCapUsd
      : Number.POSITIVE_INFINITY
  const cycleSpent = normalizeExactUsd(
    Math.max(cycleSpentSoFarUsd ?? 0, projectSpent),
    'cycleSpentSoFarUsd'
  )
  const cycleRemaining = Number.isFinite(cycleCap)
    ? Math.max(0, cycleCap - cycleSpent)
    : Number.POSITIVE_INFINITY
  const localOnlyMode = isLocalOnlyBudgetMode(guardCfg)
  const budgetRemainingUsd = localOnlyMode
    ? 0
    : normalizeExactUsd(
        Math.max(0, Math.min(runCap, projectCap - projectSpent, cycleRemaining)),
        'budgetRemainingUsd'
      )

  const estimatedCostUsd = estimateInvocationCostUsd(schema, input)
  const effectivePricingUnknown = Boolean(schema.pricingUnknown) || estimatedCostUsd === null
  const recommendedCeilingUsd = effectivePricingUnknown
    ? DEFAULT_UNKNOWN_PRICING_CEILING_USD
    : Math.max(0.01, estimatedCostUsd)

  // Guardrail 2a: Dry-Run Quote ($0.00 spend, 0 queue calls)
  if (dryRunQuoteOnly) {
    const cacheHit = Boolean(assetCache?.getVerified(providerId, modelId, inputSha256, outputDir))
    return {
      proceed: false,
      result: {
        ok: true,
        statusCode: 200,
        dryRunQuoteOnly: true,
        providerId,
        modelId,
        estimatedCostUsd: cacheHit ? 0 : estimatedCostUsd,
        pricingUnknown: effectivePricingUnknown,
        unitPriceUsd:
          typeof schema.unitPriceUsd === 'number' && Number.isFinite(schema.unitPriceUsd) && schema.unitPriceUsd >= 0
            ? schema.unitPriceUsd
            : null,
        pricingUnit: schema.pricingUnit ?? null,
        recommendedCeilingUsd,
        budgetRemainingUsd,
        cacheHit
      }
    }
  }

  // Guardrail 2b: Budget Cap Hard Stop (`402 BUDGET_CAP_EXCEEDED`, 0 queue calls)
  if (
    localOnlyMode &&
    (effectivePricingUnknown ||
      (estimatedCostUsd !== null && estimatedCostUsd > 0) ||
      (maxBudgetCeilingUsd !== undefined && maxBudgetCeilingUsd > 0))
  ) {
    return {
      proceed: false,
      result: {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        estimatedCostUsd,
        budgetRemainingUsd: 0,
        messageZh: `当前处于 $0 纯本地模式，已拦截外部付费或未知计费模型 ${modelId}（0 扣费）。`
      }
    }
  }

  if (budgetRemainingUsd <= 0 && effectivePricingUnknown) {
    return {
      proceed: false,
      result: {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        estimatedCostUsd,
        budgetRemainingUsd: 0,
        messageZh: `当前项目可用预算已用尽（剩余 $0.00），已拦截未知计费外部模型 ${modelId}（0 扣费）。`
      }
    }
  }

  if (
    estimatedCostUsd !== null &&
    estimatedCostUsd > 0 &&
    (exceedsUsdCap(estimatedCostUsd, runCap) ||
      exceedsUsdCap(projectSpent + estimatedCostUsd, projectCap) ||
      (Number.isFinite(cycleCap) && exceedsUsdCap(cycleSpent + estimatedCostUsd, cycleCap)))
  ) {
    return {
      proceed: false,
      result: {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        estimatedCostUsd,
        budgetRemainingUsd,
        messageZh: `模型 ${modelId} 预估花费 $${estimatedCostUsd.toFixed(2)} 超出预算上限（单次 $${runCap.toFixed(2)} / 剩余 $${budgetRemainingUsd.toFixed(2)}），已拦截调用（0 扣费）。`
      }
    }
  }

  if (
    maxBudgetCeilingUsd !== undefined &&
    (exceedsUsdCap(maxBudgetCeilingUsd, runCap) ||
      exceedsUsdCap(projectSpent + maxBudgetCeilingUsd, projectCap) ||
      (Number.isFinite(cycleCap) && exceedsUsdCap(cycleSpent + maxBudgetCeilingUsd, cycleCap)) ||
      (estimatedCostUsd !== null && estimatedCostUsd > maxBudgetCeilingUsd + 1e-12))
  ) {
    return {
      proceed: false,
      result: {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        estimatedCostUsd,
        budgetRemainingUsd,
        messageZh: `请求预留预算上限 $${maxBudgetCeilingUsd.toFixed(2)} 超出预算上限或低于预估费用（单次 $${runCap.toFixed(2)} / 剩余 $${budgetRemainingUsd.toFixed(2)}），已拦截调用（0 扣费）。`
      }
    }
  }

  // Guardrail 3: Single-use bound `approvalToken` & unconditional `pricingUnknown` pause
  // Regardless of `permissionMode` (even `full_auto` / `autonomous` / `auto_execute`),
  // `pricingUnknown === true` MUST pause for client budget confirmation when no bound approvalToken is provided.
  // Known-price models within outer budget auto-execute immediately unless `requirePerCallApproval` is enabled
  // or a caller explicitly supplies an `approvalToken`.
  const effectiveRequirePerCallApproval = Boolean(
    requirePerCallApproval ?? guardCfg.requirePerCallApproval
  )
  const normalizedToken = typeof approvalToken === 'string' ? approvalToken.trim() : ''
  const requiresApproval =
    effectivePricingUnknown ||
    (estimatedCostUsd !== null &&
      estimatedCostUsd > 0 &&
      (effectiveRequirePerCallApproval || Boolean(normalizedToken)))
  if (requiresApproval) {
    if (!normalizedToken) {
      const questionZh = effectivePricingUnknown
        ? `模型 ${modelId} 暂无官方实时单价，请确认本次调用允许并预留单次预算上限（默认推荐预留 $0.50）？`
        : `确认调用外部模型 ${modelId}（预估 $${(estimatedCostUsd ?? 0).toFixed(2)}）并锁定单次预算上限？`
      const contextSummaryZh = effectivePricingUnknown
        ? `外部模型 ${modelId} 暂无官方实时单价，无论当前处于何种自动模式，均需你确认单次预算上限后方可执行。`
        : `即将调用 ${providerId} 模型 ${modelId}，预估花费 $${(estimatedCostUsd ?? 0).toFixed(2)}（当前项目剩余额度 $${budgetRemainingUsd.toFixed(2)}）。`
      const safeUnitPriceUsd =
        typeof schema.unitPriceUsd === 'number' &&
        Number.isFinite(schema.unitPriceUsd) &&
        schema.unitPriceUsd >= 0
          ? schema.unitPriceUsd
          : null
      const approvalRequest = {
        providerId,
        modelId,
        modality,
        projectId: safeProjectId,
        inputSha256,
        unitPriceUsd: safeUnitPriceUsd,
        pricingUnit: schema.pricingUnit ?? null,
        pricingUnknown: effectivePricingUnknown,
        estimatedCostUsd,
        recommendedCeilingUsd,
        reasonCode: effectivePricingUnknown ? 'PRICING_UNKNOWN_CONFIRMATION' : 'EXTERNAL_PAID_CONFIRMATION',
        questionZh,
        contextSummaryZh
      }
      const decisionScopeHash = createHash('sha256')
        .update(
          canonicalJsonStringify({
            projectId: safeProjectId,
            providerId,
            modelId,
            inputSha256
          })
        )
        .digest('hex')
        .slice(0, 16)
      const needsMeCard = {
        decisionId: `needs_provider_${providerId}_${decisionScopeHash}`,
        triggerKind: 'pre_generation_cost_approval',
        pausedNodeId: `provider:${providerId}`,
        contextSummaryZh,
        questionZh,
        options: [
          {
            optionId: 'opt_approve_provider_budget',
            labelZh: effectivePricingUnknown
              ? `允许并预留 $${recommendedCeilingUsd.toFixed(2)} 上限（推荐）`
              : `确认生成 $${(estimatedCostUsd ?? 0).toFixed(2)}（推荐）`,
            recommended: true,
            actionType: 'approve_plan',
            payload: {
              maxBudgetCeilingUsd: recommendedCeilingUsd
            }
          },
          {
            optionId: 'opt_cancel_provider_invoke',
            labelZh: '取消调用',
            actionType: 'cancel'
          }
        ],
        allowFreeformReply: true,
        orcaNativeNeedsYouSync: true,
        providerBudgetRequest: approvalRequest
      }
      return {
        proceed: false,
        result: {
          ok: false,
          statusCode: 402,
          code: 'NEEDS_APPROVAL',
          messageZh: questionZh,
          approvalRequest,
          needsMeCard
        }
      }
    }

    if (delegateTokenVerificationToBridge) {
      const requestedCeiling = maxBudgetCeilingUsd ?? estimatedCostUsd ?? 0
      if (estimatedCostUsd !== null && maxBudgetCeilingUsd !== undefined && estimatedCostUsd > maxBudgetCeilingUsd + 1e-12) {
        return {
          proceed: false,
          result: {
            ok: false,
            statusCode: 402,
            code: 'BUDGET_CAP_EXCEEDED',
            estimatedCostUsd,
            budgetRemainingUsd,
            messageZh: `请求上限 $${maxBudgetCeilingUsd.toFixed(2)} 低于模型预估费用 $${estimatedCostUsd.toFixed(2)}，已拒绝提交（0 扣费）。`
          }
        }
      }
      return {
        proceed: true,
        inputSha256,
        estimatedCostUsd: estimatedCostUsd ?? 0,
        approvedCeilingUsd: requestedCeiling,
        pricingUnknown: effectivePricingUnknown
      }
    }

    const tokenCheck = preClaimedToken
      ? { ok: true, approvedCeilingUsd: preClaimedToken.approvedCeilingUsd }
      : tokenManager.verifyAndConsumeToken({
          token: normalizedToken,
          projectId: safeProjectId,
          providerId,
          modelId,
          inputSha256,
          requiredCeilingUsd: maxBudgetCeilingUsd ?? estimatedCostUsd ?? 0
        })
    if (!tokenCheck.ok) {
      return {
        proceed: false,
        result: {
          ok: false,
          statusCode: 403,
          code: 'APPROVAL_TOKEN_INVALID',
          messageZh: tokenCheck.reasonZh
        }
      }
    }
    if (
      exceedsUsdCap(tokenCheck.approvedCeilingUsd, runCap) ||
      exceedsUsdCap(projectSpent + tokenCheck.approvedCeilingUsd, projectCap) ||
      (Number.isFinite(cycleCap) && exceedsUsdCap(cycleSpent + tokenCheck.approvedCeilingUsd, cycleCap)) ||
      (estimatedCostUsd !== null && estimatedCostUsd > tokenCheck.approvedCeilingUsd + 1e-12)
    ) {
      return {
        proceed: false,
        result: {
          ok: false,
          statusCode: 402,
          code: 'BUDGET_CAP_EXCEEDED',
          estimatedCostUsd,
          budgetRemainingUsd,
          messageZh: `已授权上限 $${tokenCheck.approvedCeilingUsd.toFixed(2)} 超出当前剩余预算或预估费用，已拒绝提交（0 扣费）。`
        }
      }
    }
    preClaimedToken?.commit()
    return {
      proceed: true,
      inputSha256,
      estimatedCostUsd: estimatedCostUsd ?? 0,
      approvedCeilingUsd: tokenCheck.approvedCeilingUsd,
      pricingUnknown: effectivePricingUnknown
    }
  }

  return {
    proceed: true,
    inputSha256,
    estimatedCostUsd: estimatedCostUsd ?? 0,
    approvedCeilingUsd: estimatedCostUsd ?? 0,
    pricingUnknown: effectivePricingUnknown
  }
}

// ============================================================================
// HTTP Transport & Payload Extraction
// ============================================================================

async function defaultHttpTransport(req) {
  if (typeof globalThis.fetch !== 'function') {
    throw new UniversalProviderError('HTTP_UNAVAILABLE', 'Global fetch unavailable', 500)
  }
  const res = await globalThis.fetch(req.url, {
    method: req.method,
    headers: req.headers,
    body: req.body,
    redirect: 'manual',
    signal: req.signal
  })
  const headers = {}
  res.headers.forEach((v, k) => {
    headers[k.toLowerCase()] = v
  })
  const ct = headers['content-type'] ?? ''
  const isBinary =
    ct.startsWith('video/') ||
    ct.startsWith('image/') ||
    ct.startsWith('audio/') ||
    ct.includes('gltf-binary') ||
    ct.includes('octet-stream')
  if (isBinary) {
    return {
      status: res.status,
      ok: res.ok,
      headers,
      bodyBytes: new Uint8Array(await res.arrayBuffer())
    }
  }
  return {
    status: res.status,
    ok: res.ok,
    headers,
    bodyText: await res.text()
  }
}

async function defaultSleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

function mapCategoryToUniversalModality(category, endpointId) {
  const lowerCat = String(category || '').toLowerCase()
  const lowerId = String(endpointId || '').toLowerCase()
  if (
    lowerCat.includes('3d') ||
    lowerId.includes('3d') ||
    lowerId.includes('mesh') ||
    lowerId.includes('trellis') ||
    lowerId.includes('tripo')
  ) {
    return '3d'
  }
  if (lowerCat.includes('upscale') || lowerId.includes('upscal')) return 'upscale'
  if (lowerCat.includes('relight') || lowerId.includes('relight')) return 'relight'
  if (lowerCat.includes('segment') || lowerId.includes('sam') || lowerId.includes('segment')) return 'segmentation'
  if (lowerCat.includes('video')) return 'video'
  if (lowerCat.includes('audio') || lowerCat.includes('speech')) return 'audio'
  if (lowerCat.includes('image')) return 'image'
  return 'any'
}

function extractAllMediaCandidates(payload) {
  const seen = new Set()
  const results = []
  const push = (url, mimeType) => {
    if (typeof url === 'string' && url.trim() && !seen.has(url)) {
      seen.add(url)
      results.push({ url: url.trim(), mimeType })
    }
  }
  if (isPlainObjectStrict(payload.model_mesh)) {
    push(payload.model_mesh.url, payload.model_mesh.content_type || 'model/gltf-binary')
  }
  if (isPlainObjectStrict(payload.mesh)) {
    push(payload.mesh.url, payload.mesh.content_type || 'model/gltf-binary')
  }
  if (isPlainObjectStrict(payload.video)) {
    push(payload.video.url, payload.video.content_type || 'video/mp4')
  }
  if (isPlainObjectStrict(payload.audio)) {
    push(payload.audio.url, payload.audio.content_type || 'audio/mpeg')
  }
  if (isPlainObjectStrict(payload.audio_file)) {
    push(payload.audio_file.url, payload.audio_file.content_type || 'audio/mpeg')
  }
  if (isPlainObjectStrict(payload.image)) {
    push(payload.image.url, payload.image.content_type || 'image/png')
  }
  if (Array.isArray(payload.images)) {
    for (const item of payload.images) {
      if (isPlainObjectStrict(item)) {
        push(item.url, typeof item.content_type === 'string' ? item.content_type : 'image/png')
      }
    }
  }
  if (Array.isArray(payload.videos)) {
    for (const item of payload.videos) {
      if (isPlainObjectStrict(item)) {
        push(item.url, typeof item.content_type === 'string' ? item.content_type : 'video/mp4')
      }
    }
  }
  if (typeof payload.glb_url === 'string') push(payload.glb_url, 'model/gltf-binary')
  if (typeof payload.video_url === 'string') push(payload.video_url, 'video/mp4')
  if (typeof payload.image_url === 'string') push(payload.image_url, 'image/png')
  if (typeof payload.audio_url === 'string') push(payload.audio_url, 'audio/mpeg')
  return results
}

function buildComfyNodeSchema(nodeName, nodeInfo) {
  const inputDef = isPlainObjectStrict(nodeInfo?.input) ? nodeInfo.input : {}
  const requiredDef = isPlainObjectStrict(inputDef.required) ? inputDef.required : {}
  const optionalDef = isPlainObjectStrict(inputDef.optional) ? inputDef.optional : {}
  const properties = {}
  const requiredFields = []

  const mapField = (fieldName, spec, isReq) => {
    if (!Array.isArray(spec) || spec.length === 0) return
    const typeOrEnum = spec[0]
    const meta = isPlainObjectStrict(spec[1]) ? spec[1] : {}
    if (Array.isArray(typeOrEnum)) {
      properties[fieldName] = { type: 'string', enum: typeOrEnum }
    } else if (typeOrEnum === 'INT') {
      properties[fieldName] = {
        type: 'integer',
        ...(typeof meta.min === 'number' ? { minimum: meta.min } : {}),
        ...(typeof meta.max === 'number' ? { maximum: meta.max } : {})
      }
    } else if (typeOrEnum === 'FLOAT') {
      properties[fieldName] = {
        type: 'number',
        ...(typeof meta.min === 'number' ? { minimum: meta.min } : {}),
        ...(typeof meta.max === 'number' ? { maximum: meta.max } : {})
      }
    } else if (typeOrEnum === 'BOOLEAN') {
      properties[fieldName] = { type: 'boolean' }
    } else {
      properties[fieldName] = { type: 'string' }
    }
    if (isReq) requiredFields.push(fieldName)
  }

  for (const [k, v] of Object.entries(requiredDef)) {
    if (FORBIDDEN_PROTO_KEYS.has(k)) continue
    mapField(k, v, true)
  }
  for (const [k, v] of Object.entries(optionalDef)) {
    if (FORBIDDEN_PROTO_KEYS.has(k)) continue
    mapField(k, v, false)
  }

  const inputJsonSchema = {
    type: 'object',
    required: requiredFields,
    properties,
    additionalProperties: false
  }
  return {
    providerId: 'comfyui',
    modelId: nodeName,
    inputJsonSchema,
    requiredFields,
    localFileFields: collectLocalFileFields(inputJsonSchema),
    unitPriceUsd: 0,
    pricingUnit: 'local',
    pricingUnknown: false
  }
}

// ============================================================================
// Main Universal Provider Runtime Factory
// ============================================================================

function pathExistsNoFollow(targetPath) {
  try {
    fs.lstatSync(targetPath)
    return true
  } catch {
    return false
  }
}

function resolveCanonicalViaExistingAncestor(targetPath) {
  const absTarget = path.resolve(targetPath)
  assertNoSymlinkAncestors(absTarget, { mustExist: false })
  const missingParts = []
  let cur = absTarget
  while (!pathExistsNoFollow(cur)) {
    const parent = path.dirname(cur)
    if (parent === cur) break
    missingParts.unshift(path.basename(cur))
    cur = parent
  }
  let stat
  try {
    stat = fs.lstatSync(cur)
  } catch {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Local path ancestor cannot be inspected: "${cur}"`,
      403
    )
  }
  const allowedSysRoot = cur !== absTarget && isMacOsSystemRootSymlink(cur)
  const isDir = allowedSysRoot ? fs.statSync(cur).isDirectory() : stat.isDirectory()
  if (!isDir || (stat.isSymbolicLink() && !allowedSysRoot)) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Path ancestor must be a real non-symlink directory: "${cur}"`,
      403
    )
  }
  const canonicalAncestor = fs.realpathSync(cur)
  return missingParts.length === 0 ? canonicalAncestor : path.join(canonicalAncestor, ...missingParts)
}

function rethrowScrubbedProviderError(
  err,
  extraSecrets = [],
  fallbackCode = 'PROVIDER_TRANSPORT_ERROR',
  fallbackStatus = 502
) {
  if (err instanceof UniversalProviderError) {
    throw new UniversalProviderError(
      err.code,
      scrubProviderSecrets(err.message, extraSecrets),
      err.statusCode,
      scrubProviderValue(err.extra, extraSecrets)
    )
  }
  throw new UniversalProviderError(
    fallbackCode,
    scrubProviderSecrets(err instanceof Error ? err.message : String(err), extraSecrets),
    fallbackStatus
  )
}

export function createUniversalProviderRuntime(options = {}) {
  const now = options.now ?? (() => Date.now())
  const sleep = options.sleep ?? defaultSleep
  const transport = options.transport ?? defaultHttpTransport
  const schemaCache = options.schemaCache ?? new SchemaLruCache({ now })
  const assetCache = options.assetCache ?? new Sha256AssetCache()
  const tokenManager = options.tokenManager ?? new UniversalApprovalTokenManager({ now })
  const comfyUiBaseUrl = options.comfyUiBaseUrl ?? 'http://127.0.0.1:8188'
  const allowedComfyLocalHosts = options.allowedLocalHosts ?? options.allowedComfyLocalHosts ?? []
  const maxPollAttempts = options.maxPollAttempts ?? DEFAULT_MAX_POLL_ATTEMPTS

  const resolveAuthorizedProjectRoots = () => {
    const roots =
      typeof options.resolveAuthorizedProjectRoots === 'function'
        ? options.resolveAuthorizedProjectRoots()
        : options.authorizedProjectRoots
    return Array.isArray(roots) && roots.length > 0 ? roots : undefined
  }

  const resolveApiKey = async () => {
    if (typeof options.getApiKey === 'function') {
      const k = await options.getApiKey()
      return typeof k === 'string' && k.trim() ? k.trim() : undefined
    }
    const envKey = process.env.FAL_KEY || process.env.FAL_API_KEY || process.env.OVS_FAL_KEY
    return typeof envKey === 'string' && envKey.trim() ? envKey.trim() : undefined
  }

  const resolveComfyApiKey = async () => {
    if (typeof options.getComfyApiKey === 'function') {
      const k = await options.getComfyApiKey()
      return typeof k === 'string' && k.trim() ? k.trim() : undefined
    }
    const envKey = process.env.COMFYUI_API_KEY || process.env.OVS_COMFYUI_API_KEY
    return typeof envKey === 'string' && envKey.trim() ? envKey.trim() : undefined
  }

  const sendValidatedRequest = async ({
    method = 'GET',
    url,
    headers = {},
    body,
    validator,
    rejectRedirects = false
  }) => {
    let currentUrl = validator(url)
    let res
    for (let hop = 0; hop <= 3; hop += 1) {
      res = await transport({
        method,
        url: currentUrl,
        headers,
        ...(body !== undefined ? { body } : {}),
        redirect: 'manual'
      })
      if (res.status >= 300 && res.status < 400) {
        if (rejectRedirects) {
          throw new UniversalProviderError(
            'SSRF_HOST_BLOCKED',
            `SSRF_HOST_BLOCKED: redirect (HTTP ${res.status}) blocked on local boundary`,
            403
          )
        }
        const rawLoc = getHeaderCI(res.headers, 'location') ?? ''
        if (!rawLoc || hop >= 3) {
          throw new UniversalProviderError(
            'SSRF_HOST_BLOCKED',
            `SSRF_HOST_BLOCKED: cross-host or excessive redirect (HTTP ${res.status})`,
            403
          )
        }
        let nextUrl = rawLoc
        try {
          nextUrl = new URL(rawLoc, currentUrl).toString()
        } catch {
          throw new UniversalProviderError('SSRF_HOST_BLOCKED', 'SSRF_HOST_BLOCKED: malformed redirect location', 403)
        }
        currentUrl = validator(nextUrl)
        continue
      }
      break
    }
    if (!res) {
      throw new UniversalProviderError('PROVIDER_HTTP_ERROR', 'Provider returned no response', 502)
    }
    return res
  }

  const sendFalPlatformGet = async (route, params, apiKey, extraSecrets = []) => {
    const query = params.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
    const url = query ? `https://api.fal.ai${route}?${query}` : `https://api.fal.ai${route}`
    let res
    try {
      res = await sendValidatedRequest({
        method: 'GET',
        url,
        headers: { Authorization: `Key ${apiKey}`, Accept: 'application/json' },
        validator: assertFalPlatformApiUrl
      })
    } catch (err) {
      rethrowScrubbedProviderError(err, [apiKey, ...extraSecrets], 'FAL_HTTP_ERROR', 502)
    }
    let parsed = {}
    if (res.bodyText && res.bodyText.trim()) {
      try {
        parsed = JSON.parse(res.bodyText, (_k, val) =>
          typeof val === 'string' ? scrubProviderSecrets(val, [apiKey, ...extraSecrets]) : val
        )
      } catch {
        parsed = {}
      }
    }
    return { status: res.status, ok: res.ok, json: parsed }
  }

  const callDesktopBridge = async (desktopBridgeUrl, suffix, payload, extraSecrets = []) => {
    const base = assertLoopbackDesktopBridgeUrl(desktopBridgeUrl)
    let res
    try {
      res = await transport({
        method: 'POST',
        url: `${base}${suffix}`,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload ?? {}),
        redirect: 'manual'
      })
    } catch (err) {
      rethrowScrubbedProviderError(err, extraSecrets, 'DESKTOP_BRIDGE_HTTP_ERROR', 502)
    }
    if (res.status >= 300 && res.status < 400) {
      throw new UniversalProviderError(
        'SSRF_HOST_BLOCKED',
        `SSRF_HOST_BLOCKED: redirect (HTTP ${res.status}) blocked on desktopBridgeUrl boundary`,
        403
      )
    }
    if (!res.ok) {
      if (res.bodyText) {
        try {
          const errJson = JSON.parse(res.bodyText)
          if (isPlainObjectStrict(errJson) && typeof errJson.code === 'string') {
            return {
              ...scrubProviderValue(errJson, extraSecrets),
              ok: false,
              statusCode: res.status
            }
          }
        } catch {
          // ignore non-JSON error body
        }
      }
      throw new UniversalProviderError(
        'DESKTOP_BRIDGE_HTTP_ERROR',
        `Desktop bridge returned HTTP ${res.status}`,
        res.status >= 400 && res.status < 600 ? res.status : 502
      )
    }
    return res.bodyText ? scrubProviderValue(JSON.parse(res.bodyText), extraSecrets) : {}
  }

  const resolveAuthorizedDirs = ({ projectDir, outputDir }) => {
    let resolvedProjectDir = null
    if (projectDir !== undefined) {
      assertNoSymlinkAncestors(path.resolve(String(projectDir)), { mustExist: true })
      const st = fs.lstatSync(path.resolve(String(projectDir)))
      if (!st.isDirectory() || st.isSymbolicLink()) {
        throw new UniversalProviderError('UNAUTHORIZED_LOCAL_PATH', 'projectDir must be a real directory', 403)
      }
      resolvedProjectDir = fs.realpathSync(path.resolve(String(projectDir)))
      const configuredProjectRoots = resolveAuthorizedProjectRoots()
      if (configuredProjectRoots) {
        const allowedProj = configuredProjectRoots.some((rootDir) => {
          try {
            return isSameOrInsideRoot(resolvedProjectDir, fs.realpathSync(rootDir))
          } catch {
            return false
          }
        })
        if (!allowedProj) {
          throw new UniversalProviderError(
            'UNAUTHORIZED_LOCAL_PATH',
            `projectDir "${projectDir}" is outside authorized project roots`,
            403
          )
        }
      }
    }
    const allowedInputRoots = options.allowedInputRoots
      ? [...options.allowedInputRoots]
      : resolvedProjectDir
        ? [resolvedProjectDir]
        : []

    const rawDefaultRoot =
      typeof options.resolveDefaultOutputRoot === 'function'
        ? options.resolveDefaultOutputRoot()
        : (options.defaultOutputRoot ??
            (process.env.OVS_WORKSPACE_ROOT?.trim()
              ? path.resolve(process.env.OVS_WORKSPACE_ROOT.trim())
              : path.join(os.tmpdir(), 'ovs-provider-outputs')))
    const canonicalAuthorizedRoot =
      resolvedProjectDir ?? resolveCanonicalViaExistingAncestor(path.resolve(String(rawDefaultRoot)))

    let resolvedOutputDir
    if (outputDir !== undefined) {
      const candidate = path.resolve(String(outputDir))
      const canonicalCandidate = resolveCanonicalViaExistingAncestor(candidate)
      if (!isSameOrInsideRoot(canonicalCandidate, canonicalAuthorizedRoot)) {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          resolvedProjectDir
            ? `outputDir "${candidate}" must stay inside authorized projectDir`
            : `outputDir "${candidate}" must stay inside authorized workspace/temp root`,
          403
        )
      }
      fs.mkdirSync(canonicalCandidate, { recursive: true, mode: 0o755 })
      resolvedOutputDir = canonicalCandidate
    } else {
      resolvedOutputDir = path.join(canonicalAuthorizedRoot, '.ovs', 'universal-assets')
    }
    return { resolvedProjectDir, allowedInputRoots, resolvedOutputDir }
  }

  const pendingSpend = new Map()
  const pendingDecisions = new Map()
  const activeScopeDecisions = new Map()
  const decisionScopeGeneration = new Map()
  const inFlightSchemas = new Map()
  const getPendingSpendUsd = (projectId = 'default_project') => pendingSpend.get(projectId) ?? 0

  const recordAndEmitNeedsMeCard = (card, projectId, providerId, modelId, input) => {
    if (!card || typeof card.decisionId !== 'string' || !card.decisionId) return card
    const inputSha256 =
      card.providerBudgetRequest?.inputSha256 ?? computeCanonicalInputSha256(input ?? {})
    const scopeKey = JSON.stringify([projectId, providerId, modelId, inputSha256])
    const existingActiveId = activeScopeDecisions.get(scopeKey)
    const existingActiveDecision = existingActiveId
      ? pendingDecisions.get(existingActiveId)
      : undefined
    if (existingActiveDecision?.status === 'pending' && existingActiveId) {
      return {
        ...card,
        decisionId: existingActiveId
      }
    }
    if (pendingDecisions.size >= 5000) {
      for (const [k, rec] of pendingDecisions) {
        if (rec.status !== 'pending') pendingDecisions.delete(k)
        if (pendingDecisions.size < 5000) break
      }
      if (pendingDecisions.size >= 5000) {
        const oldestKey = pendingDecisions.keys().next().value
        if (oldestKey !== undefined) pendingDecisions.delete(oldestKey)
      }
    }
    const generation = (decisionScopeGeneration.get(scopeKey) ?? 0) + 1
    if (decisionScopeGeneration.size >= 5000 && !decisionScopeGeneration.has(scopeKey)) {
      const oldestScope = decisionScopeGeneration.keys().next().value
      if (oldestScope !== undefined) decisionScopeGeneration.delete(oldestScope)
    }
    decisionScopeGeneration.set(scopeKey, generation)
    if (activeScopeDecisions.size >= 5000 && !activeScopeDecisions.has(scopeKey)) {
      const oldestScope = activeScopeDecisions.keys().next().value
      if (oldestScope !== undefined) activeScopeDecisions.delete(oldestScope)
    }
    const nextDecisionId =
      generation === 1 && !pendingDecisions.has(card.decisionId)
        ? card.decisionId
        : `${card.decisionId}_r${generation}_${randomBytes(3).toString('hex')}`
    const finalCard = {
      ...card,
      decisionId: nextDecisionId
    }
    pendingDecisions.set(nextDecisionId, {
      status: 'pending',
      projectId,
      providerId,
      modelId,
      inputSha256,
      createdAt: now()
    })
    activeScopeDecisions.set(scopeKey, nextDecisionId)
    try {
      options.onNeedsMeCard?.(finalCard)
    } catch {
      // Non-fatal UI notification failure must never mask the 402 response
    }
    return finalCard
  }

  const getBudgetSnapshot = (projectId = 'default_project') =>
    buildUniversalProviderBudgetSnapshot({
      budgetGuard: options.getBudgetGuard?.(),
      projectSpentUsd: normalizeExactUsd(
        (options.getProjectSpentUsd?.(projectId) ?? 0) + getPendingSpendUsd(projectId),
        'projectSpentUsd'
      )
    })

  const attachBudgetToSearchResult = (result, projectId = 'default_project', durationSeconds) => {
    const budgetSnapshot = isPlainObjectStrict(result?.budgetSnapshot)
      ? result.budgetSnapshot
      : getBudgetSnapshot(projectId)
    const durationInput =
      typeof durationSeconds === 'number' && Number.isFinite(durationSeconds) && durationSeconds > 0
        ? { duration: durationSeconds }
        : {}
    const models = Array.isArray(result?.models)
      ? result.models.map((model) => {
          const estimatedCostUsd = estimateInvocationCostUsd(
            {
              pricingUnknown: Boolean(model?.pricingUnknown),
              unitPriceUsd: model?.unitPriceUsd ?? null,
              pricingUnit: model?.pricingUnit ?? null
            },
            durationInput
          )
          return {
            ...model,
            fitsRemainingBudget:
              model && typeof model.fitsRemainingBudget !== 'undefined'
                ? model.fitsRemainingBudget
                : computeFitsRemainingBudget(estimatedCostUsd, budgetSnapshot)
          }
        })
      : []
    return {
      ...result,
      budgetSnapshot,
      models
    }
  }

  const attachBudgetToSchemaResult = (schemaResult, projectId = 'default_project', durationSeconds) => {
    const budgetSnapshot = getBudgetSnapshot(projectId)
    const durationInput =
      typeof durationSeconds === 'number' && Number.isFinite(durationSeconds) && durationSeconds > 0
        ? { duration: durationSeconds }
        : {}
    const estimatedCostUsd = estimateInvocationCostUsd(
      {
        pricingUnknown: Boolean(schemaResult?.pricingUnknown),
        unitPriceUsd: schemaResult?.unitPriceUsd ?? null,
        pricingUnit: schemaResult?.pricingUnit ?? null
      },
      durationInput
    )
    const effectivePricingUnknown = Boolean(schemaResult?.pricingUnknown) || estimatedCostUsd === null
    return {
      ...schemaResult,
      pricingUnknown: effectivePricingUnknown,
      budgetSnapshot,
      fitsRemainingBudget: computeFitsRemainingBudget(estimatedCostUsd, budgetSnapshot)
    }
  }

  const resolveModelPoolConfig = () =>
    typeof options.getModelPoolConfig === 'function' ? options.getModelPoolConfig() : undefined

  const searchOfflineFeaturedHints = (query = {}) => {
    const kw = String(query.q || '').trim().toLowerCase()
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20))
    const modality = query.modality && query.modality !== 'any' ? String(query.modality) : null
    const category = query.category ? String(query.category) : null
    const pool = resolveModelPoolConfig()
    const blocked = new Set(Array.isArray(pool?.blockedModelIds) ? pool.blockedModelIds : [])
    const filtered = OFFLINE_FEATURED_FAL_MODELS.filter((m) => {
      if (blocked.has(m.modelId)) return false
      if (modality && m.modality !== modality) return false
      if (category && m.category !== category) return false
      if (kw && !`${m.modelId} ${m.displayName} ${m.modality} ${m.description}`.toLowerCase().includes(kw)) {
        return false
      }
      return true
    })
    return {
      models: filtered.slice(0, limit),
      nextCursor: null,
      hasMore: false,
      source: 'offline_featured_hint',
      notice:
        'Offline or unauthenticated catalog mode: showing curated featured hints only. External models augment/fallback without restricting native capabilities or arbitrary valid modelIds.'
    }
  }

  async function searchProviderModels(rawArgs = {}) {
    if (!isPlainObjectStrict(rawArgs)) {
      throw new UniversalProviderError('INVALID_SCHEMA', 'search arguments must be a JSON object', 400)
    }
    assertNoForbiddenKeysRecursive(rawArgs, 'ovs_search_provider_models')
    const projectId =
      typeof rawArgs.projectId === 'string' && rawArgs.projectId.trim()
        ? rawArgs.projectId.trim()
        : 'default_project'
    const providerId = rawArgs.providerId ? String(rawArgs.providerId).trim() : 'fal'
    if (providerId !== 'fal' && providerId !== 'comfyui') {
      throw new UniversalProviderError('INVALID_PROVIDER', `Unsupported providerId "${providerId}"`, 400)
    }
    let durationSeconds
    if (rawArgs.durationSeconds !== undefined) {
      if (
        typeof rawArgs.durationSeconds !== 'number' ||
        !Number.isFinite(rawArgs.durationSeconds) ||
        rawArgs.durationSeconds <= 0 ||
        rawArgs.durationSeconds > 3600
      ) {
        throw new UniversalProviderError('INVALID_SCHEMA', 'durationSeconds must be a finite number in (0, 3600]', 400)
      }
      durationSeconds = rawArgs.durationSeconds
    }

    if (rawArgs.desktopBridgeUrl) {
      assertLoopbackDesktopBridgeUrl(rawArgs.desktopBridgeUrl)
      try {
        const bridged = await callDesktopBridge(rawArgs.desktopBridgeUrl, '/api/bridge/v1/universal-providers/search', {
          providerId,
          q: rawArgs.q,
          modality: rawArgs.modality,
          category: rawArgs.category,
          limit: rawArgs.limit,
          cursor: rawArgs.cursor,
          ...(durationSeconds !== undefined ? { durationSeconds } : {})
        })
        if (bridged && bridged.ok !== false && Array.isArray(bridged.models)) {
          return attachBudgetToSearchResult(scrubProviderValue(bridged), projectId, durationSeconds)
        }
      } catch (err) {
        if (
          err instanceof UniversalProviderError &&
          (err.code === 'SSRF_HOST_BLOCKED' || err.code === 'INVALID_BUDGET_GUARD')
        ) {
          rethrowScrubbedProviderError(err)
        }
      }
    } else {
      getBudgetSnapshot(projectId)
    }

    if (providerId === 'comfyui') {
      const base = assertComfyUiAuthorizedUrl(comfyUiBaseUrl, { allowedLocalHosts: allowedComfyLocalHosts })
      const comfyOrigin = new URL(base).origin
      const comfyKey = await resolveComfyApiKey().catch(() => undefined)
      try {
        const res = await sendValidatedRequest({
          method: 'GET',
          url: `${base}/object_info`,
          headers: {
            Accept: 'application/json',
            ...(comfyKey ? { Authorization: `Bearer ${comfyKey}` } : {})
          },
          validator: (u) =>
            assertComfyUiAuthorizedUrl(u, {
              configuredOrigin: comfyOrigin,
              allowedLocalHosts: allowedComfyLocalHosts
            }),
          rejectRedirects: true
        })
        if (res.ok && res.bodyText) {
          const info = JSON.parse(res.bodyText)
          const kw = String(rawArgs.q || '').trim().toLowerCase()
          const limit = Math.min(100, Math.max(1, Number(rawArgs.limit) || 20))
          const models = Object.entries(info)
            .filter(
              ([nodeName]) =>
                !FORBIDDEN_PROTO_KEYS.has(nodeName) && Object.prototype.hasOwnProperty.call(info, nodeName)
            )
            .map(([nodeName, nodeSpec]) => ({
              providerId: 'comfyui',
              modelId: nodeName,
              displayName: String(nodeSpec?.display_name || nodeName),
              modality: 'any',
              category: typeof nodeSpec?.category === 'string' ? nodeSpec.category : 'comfyui-node',
              description: typeof nodeSpec?.description === 'string' ? nodeSpec.description : '',
              unitPriceUsd: 0,
              pricingUnit: 'local',
              source: 'local_runtime_introspection'
            }))
            .filter((m) => !kw || `${m.modelId} ${m.displayName} ${m.category}`.toLowerCase().includes(kw))
            .slice(0, limit)
          return attachBudgetToSearchResult(
            {
              models,
              nextCursor: null,
              hasMore: false,
              source: 'local_runtime_introspection'
            },
            projectId,
            durationSeconds
          )
        }
      } catch (err) {
        if (
          err instanceof UniversalProviderError &&
          (err.code === 'SSRF_HOST_BLOCKED' || err.code === 'INVALID_BUDGET_GUARD')
        ) {
          const apiKeyHint = await resolveApiKey().catch(() => undefined)
          rethrowScrubbedProviderError(err, [apiKeyHint, comfyKey])
        }
      }
      return attachBudgetToSearchResult(searchOfflineFeaturedHints(rawArgs), projectId, durationSeconds)
    }

    const apiKey = await resolveApiKey()
    const comfyKey = await resolveComfyApiKey().catch(() => undefined)
    if (!apiKey) {
      return attachBudgetToSearchResult(searchOfflineFeaturedHints(rawArgs), projectId, durationSeconds)
    }

    const limit = Math.min(100, Math.max(1, Number(rawArgs.limit) || 20))
    const params = [
      ['status', 'active'],
      ['limit', String(limit)]
    ]
    if (typeof rawArgs.q === 'string' && rawArgs.q.trim()) params.push(['q', rawArgs.q.trim()])
    if (typeof rawArgs.category === 'string' && rawArgs.category.trim()) params.push(['category', rawArgs.category.trim()])
    if (typeof rawArgs.cursor === 'string' && rawArgs.cursor.trim()) params.push(['cursor', rawArgs.cursor.trim()])

    try {
      const pageRes = await sendFalPlatformGet('/v1/models', params, apiKey, [comfyKey])
      if (!pageRes.ok) {
        return attachBudgetToSearchResult(searchOfflineFeaturedHints(rawArgs), projectId, durationSeconds)
      }
      const pool = resolveModelPoolConfig()
      const blocked = new Set(Array.isArray(pool?.blockedModelIds) ? pool.blockedModelIds : [])
      const rawModels = Array.isArray(pageRes.json.models) ? pageRes.json.models : []
      const mapped = []
      for (const item of rawModels) {
        if (!isPlainObjectStrict(item)) continue
        const endpointId = typeof item.endpoint_id === 'string' ? item.endpoint_id : ''
        if (!isValidFalEndpointId(endpointId) || blocked.has(endpointId)) continue
        const meta = isPlainObjectStrict(item.metadata) ? item.metadata : {}
        const category = typeof meta.category === 'string' ? meta.category : undefined
        const modality = mapCategoryToUniversalModality(category, endpointId)
        if (rawArgs.modality && rawArgs.modality !== 'any' && modality !== rawArgs.modality) continue
        mapped.push({
          providerId: 'fal',
          modelId: endpointId,
          displayName: typeof meta.display_name === 'string' && meta.display_name.trim() ? meta.display_name : endpointId,
          modality,
          ...(category ? { category } : {}),
          description: typeof meta.description === 'string' ? meta.description : '',
          unitPriceUsd: null,
          pricingUnit: null,
          source: 'live_provider_catalog'
        })
      }

      if (mapped.length > 0) {
        try {
          const priceRes = await sendFalPlatformGet(
            '/v1/models/pricing',
            mapped.slice(0, 50).map((m) => ['endpoint_id', m.modelId]),
            apiKey,
            [comfyKey]
          )
          if (priceRes.ok && Array.isArray(priceRes.json.prices)) {
            const byId = new Map()
            for (const p of priceRes.json.prices) {
              if (!isPlainObjectStrict(p)) continue
              if (typeof p.endpoint_id === 'string' && String(p.currency ?? '').toUpperCase() === 'USD') {
                byId.set(p.endpoint_id, {
                  unitPriceUsd:
                    typeof p.unit_price === 'number' && Number.isFinite(p.unit_price) && p.unit_price >= 0
                      ? p.unit_price
                      : null,
                  pricingUnit: typeof p.unit === 'string' ? p.unit : null
                })
              }
            }
            for (const entry of mapped) {
              const found = byId.get(entry.modelId)
              if (found) {
                entry.unitPriceUsd = found.unitPriceUsd
                entry.pricingUnit = found.pricingUnit
              }
            }
          }
        } catch (err) {
          if (err instanceof UniversalProviderError && err.code === 'SSRF_HOST_BLOCKED') {
            rethrowScrubbedProviderError(err, [apiKey, comfyKey])
          }
        }
      }

      const nextCursor =
        pageRes.json.has_more === false
          ? null
          : typeof pageRes.json.next_cursor === 'string'
            ? pageRes.json.next_cursor
            : null
      return attachBudgetToSearchResult(
        {
          models: mapped,
          nextCursor,
          hasMore: nextCursor !== null,
          source: 'live_provider_catalog'
        },
        projectId,
        durationSeconds
      )
    } catch (err) {
      if (
        err instanceof UniversalProviderError &&
        (err.code === 'SSRF_HOST_BLOCKED' || err.code === 'INVALID_BUDGET_GUARD')
      ) {
        rethrowScrubbedProviderError(err, [apiKey, comfyKey])
      }
      return attachBudgetToSearchResult(searchOfflineFeaturedHints(rawArgs), projectId, durationSeconds)
    }
  }

  async function getProviderModelSchema(rawArgs = {}) {
    if (!isPlainObjectStrict(rawArgs)) {
      throw new UniversalProviderError('INVALID_SCHEMA', 'get_schema arguments must be a JSON object', 400)
    }
    assertNoForbiddenKeysRecursive(rawArgs, 'ovs_get_provider_model_schema')
    const projectId =
      typeof rawArgs.projectId === 'string' && rawArgs.projectId.trim()
        ? rawArgs.projectId.trim()
        : 'default_project'
    const providerId = rawArgs.providerId ? String(rawArgs.providerId).trim() : 'fal'
    const modelId = typeof rawArgs.modelId === 'string' ? rawArgs.modelId.trim() : ''
    let durationSeconds
    if (rawArgs.durationSeconds !== undefined) {
      if (
        typeof rawArgs.durationSeconds !== 'number' ||
        !Number.isFinite(rawArgs.durationSeconds) ||
        rawArgs.durationSeconds <= 0 ||
        rawArgs.durationSeconds > 3600
      ) {
        throw new UniversalProviderError('INVALID_SCHEMA', 'durationSeconds must be a finite number in (0, 3600]', 400)
      }
      durationSeconds = rawArgs.durationSeconds
    }

    if (providerId === 'fal') {
      if (!isValidFalEndpointId(modelId)) {
        throw new UniversalProviderError('INVALID_FAL_ENDPOINT', `Invalid fal endpointId "${modelId}"`, 400)
      }
    } else if (providerId === 'comfyui') {
      if (!isValidComfyModelId(modelId)) {
        throw new UniversalProviderError('INVALID_MODEL_ID', `Invalid comfyui modelId "${modelId}"`, 400)
      }
    } else {
      throw new UniversalProviderError('INVALID_PROVIDER', `Unsupported providerId "${providerId}"`, 400)
    }

    if (rawArgs.desktopBridgeUrl) {
      assertLoopbackDesktopBridgeUrl(rawArgs.desktopBridgeUrl)
    } else {
      getBudgetSnapshot(projectId)
    }

    const cacheKey = `${providerId}:${modelId}`
    const cached = schemaCache.get(cacheKey)
    if (cached) {
      return attachBudgetToSchemaResult(cached, projectId, durationSeconds)
    }

    const fetchKey = rawArgs.desktopBridgeUrl
      ? `${cacheKey}::bridge::${String(rawArgs.desktopBridgeUrl)}`
      : `${cacheKey}::direct`

    const fetchUncachedSchema = async () => {
      if (rawArgs.desktopBridgeUrl) {
        const apiKeyHint = await resolveApiKey().catch(() => undefined)
        const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
        const bridged = await callDesktopBridge(
          rawArgs.desktopBridgeUrl,
          '/api/bridge/v1/universal-providers/schema',
          { providerId, modelId, ...(durationSeconds !== undefined ? { durationSeconds } : {}) },
          [apiKeyHint, comfyKeyHint]
        )
        if (bridged && bridged.ok !== false && isPlainObjectStrict(bridged.inputJsonSchema)) {
          const sanitized = scrubProviderValue(bridged, [apiKeyHint, comfyKeyHint])
          const safeUnitPriceUsd =
            typeof sanitized.unitPriceUsd === 'number' &&
            Number.isFinite(sanitized.unitPriceUsd) &&
            sanitized.unitPriceUsd >= 0
              ? sanitized.unitPriceUsd
              : null
          const safePricingUnit =
            typeof sanitized.pricingUnit === 'string' && sanitized.pricingUnit.trim()
              ? sanitized.pricingUnit.trim()
              : null
          const normalizedPricingUnknown = Boolean(sanitized.pricingUnknown) || safeUnitPriceUsd === null
          const baseSchema = {
            ...sanitized,
            requiredFields: Array.isArray(sanitized.requiredFields) ? sanitized.requiredFields : [],
            localFileFields: Array.isArray(sanitized.localFileFields)
              ? sanitized.localFileFields
              : collectLocalFileFields(sanitized.inputJsonSchema),
            unitPriceUsd: safeUnitPriceUsd,
            pricingUnit: safePricingUnit,
            pricingUnknown: normalizedPricingUnknown
          }
          delete baseSchema.budgetSnapshot
          delete baseSchema.fitsRemainingBudget
          schemaCache.set(cacheKey, baseSchema)
          return { baseSchema, rawSanitized: sanitized }
        }
      }

      if (providerId === 'comfyui') {
        const baseNode = modelId.includes(':') ? modelId.split(':')[0] : modelId
        if (FORBIDDEN_PROTO_KEYS.has(modelId) || FORBIDDEN_PROTO_KEYS.has(baseNode)) {
          throw new UniversalProviderError('INVALID_MODEL_ID', `Forbidden comfyui modelId "${modelId}"`, 400)
        }
        const base = assertComfyUiAuthorizedUrl(comfyUiBaseUrl, { allowedLocalHosts: allowedComfyLocalHosts })
        const comfyOrigin = new URL(base).origin
        const comfyKey = await resolveComfyApiKey().catch(() => undefined)
        let res
        try {
          res = await sendValidatedRequest({
            method: 'GET',
            url: `${base}/object_info`,
            headers: {
              Accept: 'application/json',
              ...(comfyKey ? { Authorization: `Bearer ${comfyKey}` } : {})
            },
            validator: (u) =>
              assertComfyUiAuthorizedUrl(u, {
                configuredOrigin: comfyOrigin,
                allowedLocalHosts: allowedComfyLocalHosts
              }),
            rejectRedirects: true
          })
        } catch (err) {
          const apiKeyHint = await resolveApiKey().catch(() => undefined)
          rethrowScrubbedProviderError(err, [apiKeyHint, comfyKey], 'COMFYUI_HTTP_ERROR', 502)
        }
        if (!res.ok || !res.bodyText) {
          throw new UniversalProviderError('COMFYUI_HTTP_ERROR', `ComfyUI /object_info returned HTTP ${res.status}`, 502)
        }
        const info = JSON.parse(res.bodyText)
        if (!Object.prototype.hasOwnProperty.call(info, baseNode) || !isPlainObjectStrict(info[baseNode])) {
          throw new UniversalProviderError('MODEL_NOT_FOUND', `ComfyUI node "${baseNode}" not found`, 404)
        }
        const schemaResult = buildComfyNodeSchema(modelId, info[baseNode])
        schemaCache.set(cacheKey, schemaResult)
        return { baseSchema: schemaResult }
      }

      const apiKey = await resolveApiKey()
      const comfyKey = await resolveComfyApiKey().catch(() => undefined)
      if (!apiKey) {
        throw new UniversalProviderError(
          'MISSING_FAL_KEY',
          '未配置 fal API 密钥，无法获取线上 OpenAPI Schema。',
          401
        )
      }

      try {
        const res = await sendFalPlatformGet(
          '/v1/models',
          [
            ['endpoint_id', modelId],
            ['expand', 'openapi-3.0']
          ],
          apiKey,
          [comfyKey]
        )
        if (res.status === 401 || res.status === 403) {
          throw new UniversalProviderError('FAL_AUTH_INVALID', `fal API 鉴权失败 (HTTP ${res.status})`, res.status)
        }
        if (!res.ok) {
          throw new UniversalProviderError(
            'FAL_HTTP_ERROR',
            `无法获取模型 ${modelId} 的 OpenAPI Schema (HTTP ${res.status})`,
            res.status
          )
        }

        const modelsArr = Array.isArray(res.json.models) ? res.json.models : []
        const firstModel = isPlainObjectStrict(modelsArr[0]) ? modelsArr[0] : undefined
        const rawOpenApi = firstModel?.openapi ?? res.json.openapi ?? res.json
        const extracted = extractOpenApi3ModelSchema(rawOpenApi)

        let unitPriceUsd = null
        let pricingUnit = null
        try {
          const priceRes = await sendFalPlatformGet('/v1/models/pricing', [['endpoint_id', modelId]], apiKey, [comfyKey])
          if (priceRes.ok && Array.isArray(priceRes.json.prices)) {
            const match = priceRes.json.prices.find((p) => isPlainObjectStrict(p) && p.endpoint_id === modelId)
            if (match && String(match.currency ?? 'USD').toUpperCase() === 'USD') {
              unitPriceUsd =
                typeof match.unit_price === 'number' && Number.isFinite(match.unit_price) && match.unit_price >= 0
                  ? match.unit_price
                  : null
              pricingUnit = typeof match.unit === 'string' && match.unit.trim() ? match.unit : null
            }
          }
        } catch (err) {
          if (err instanceof UniversalProviderError && err.code === 'SSRF_HOST_BLOCKED') {
            rethrowScrubbedProviderError(err, [apiKey, comfyKey])
          }
        }

        const pricingUnknown =
          unitPriceUsd === null ||
          pricingUnit === null ||
          pricingUnit.toLowerCase() === 'unknown' ||
          pricingUnit.toLowerCase() === 'variable'

        const schemaResult = {
          providerId: 'fal',
          modelId,
          inputJsonSchema: extracted.inputJsonSchema,
          ...(extracted.outputJsonSchema ? { outputJsonSchema: extracted.outputJsonSchema } : {}),
          requiredFields: extracted.requiredFields,
          localFileFields: extracted.localFileFields,
          unitPriceUsd,
          pricingUnit,
          pricingUnknown
        }
        schemaCache.set(cacheKey, schemaResult)
        return { baseSchema: schemaResult }
      } catch (err) {
        rethrowScrubbedProviderError(err, [apiKey, comfyKey], 'FAL_HTTP_ERROR', 502)
      }
    }

    let pendingFetch = inFlightSchemas.get(fetchKey)
    if (!pendingFetch) {
      pendingFetch = fetchUncachedSchema().finally(() => {
        if (inFlightSchemas.get(fetchKey) === pendingFetch) {
          inFlightSchemas.delete(fetchKey)
        }
      })
      inFlightSchemas.set(fetchKey, pendingFetch)
    }
    const fetched = await pendingFetch
    if (fetched.rawSanitized && isPlainObjectStrict(fetched.rawSanitized.budgetSnapshot)) {
      const durationInput = durationSeconds !== undefined ? { duration: durationSeconds } : {}
      const normalizedCost = estimateInvocationCostUsd(
        {
          pricingUnknown: fetched.baseSchema.pricingUnknown,
          unitPriceUsd: fetched.baseSchema.unitPriceUsd,
          pricingUnit: fetched.baseSchema.pricingUnit
        },
        durationInput
      )
      return {
        ...fetched.rawSanitized,
        unitPriceUsd: fetched.baseSchema.unitPriceUsd,
        pricingUnit: fetched.baseSchema.pricingUnit,
        pricingUnknown: fetched.baseSchema.pricingUnknown,
        fitsRemainingBudget:
          !fetched.baseSchema.pricingUnknown && typeof fetched.rawSanitized.fitsRemainingBudget !== 'undefined'
            ? fetched.rawSanitized.fitsRemainingBudget
            : computeFitsRemainingBudget(normalizedCost, fetched.rawSanitized.budgetSnapshot)
      }
    }
    return attachBudgetToSchemaResult(fetched.baseSchema, projectId, durationSeconds)
  }

  function approveBudget(params) {
    const budgetGuard = normalizeBudgetGuard(options.getBudgetGuard?.())
    const settledProjectSpent = options.getProjectSpentUsd?.(params.projectId) ?? 0
    const settledCycleSpent = options.getCycleSpentUsd?.(params.projectId) ?? 0
    const pendingUsd = getPendingSpendUsd(params.projectId)
    const projectSpent = normalizeExactUsd(settledProjectSpent + pendingUsd, 'projectSpentUsd')
    const cycleSpent = normalizeExactUsd(
      Math.max(settledCycleSpent, settledProjectSpent) + pendingUsd,
      'cycleSpentUsd'
    )
    if (typeof params.maxBudgetCeilingUsd !== 'number' || !Number.isFinite(params.maxBudgetCeilingUsd) || params.maxBudgetCeilingUsd <= 0) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_BUDGET_CEILING',
        messageZh: '单次预算上限必须大于 $0.00。'
      }
    }
    const ceiling = normalizeExactUsd(params.maxBudgetCeilingUsd, 'maxBudgetCeilingUsd')
    if (isLocalOnlyBudgetMode(budgetGuard)) {
      return {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        messageZh: '当前为 $0 纯本地模式，禁止批准外部付费预算上限。'
      }
    }
    const inputSha256 = params.inputSha256 ?? computeCanonicalInputSha256(params.input ?? {})
    let pendingDecisionToConsume
    if (params.decisionId !== undefined) {
      const decisionId = typeof params.decisionId === 'string' ? params.decisionId.trim() : ''
      if (!decisionId) {
        return {
          ok: false,
          statusCode: 403,
          code: 'DECISION_ID_REQUIRED',
          messageZh: '缺少有效的待审批决策 ID（decisionId），拒绝签发预算授权。'
        }
      }
      const pendingDecision = pendingDecisions.get(decisionId)
      if (!pendingDecision) {
        return {
          ok: false,
          statusCode: 403,
          code: 'DECISION_NOT_FOUND',
          messageZh: `未找到对应的待审批决策 "${decisionId}"，拒绝签发预算授权。`
        }
      }
      if (pendingDecision.status === 'rejected') {
        return {
          ok: false,
          statusCode: 403,
          code: 'DECISION_ALREADY_REJECTED',
          messageZh: `审批决策 "${decisionId}" 已被取消，请重新发起调用以获取新的审批请求。`
        }
      }
      if (pendingDecision.status !== 'pending') {
        return {
          ok: false,
          statusCode: 403,
          code: 'DECISION_ALREADY_CONSUMED',
          messageZh: `审批决策 "${decisionId}" 已处理，禁止重复签发预算授权。`
        }
      }
      if (
        pendingDecision.projectId !== params.projectId ||
        pendingDecision.providerId !== params.providerId ||
        pendingDecision.modelId !== params.modelId ||
        pendingDecision.inputSha256 !== inputSha256
      ) {
        return {
          ok: false,
          statusCode: 403,
          code: 'DECISION_MISMATCH',
          messageZh: `审批决策 "${decisionId}" 与请求的工程、模型或输入哈希不匹配。`
        }
      }
      pendingDecisionToConsume = pendingDecision
    }
    const cycleCap =
      typeof budgetGuard.cycleCostCapUsd === 'number' && Number.isFinite(budgetGuard.cycleCostCapUsd)
        ? budgetGuard.cycleCostCapUsd
        : Number.POSITIVE_INFINITY
    if (
      exceedsUsdCap(ceiling, budgetGuard.runCostCapUsd) ||
      exceedsUsdCap(projectSpent + ceiling, budgetGuard.projectCostCapUsd) ||
      (Number.isFinite(cycleCap) && exceedsUsdCap(cycleSpent + ceiling, cycleCap))
    ) {
      return {
        ok: false,
        statusCode: 402,
        code: 'BUDGET_CAP_EXCEEDED',
        messageZh: `批准上限 $${ceiling.toFixed(2)} 超出单次 ($${budgetGuard.runCostCapUsd.toFixed(2)}) 或项目剩余 ($${Math.max(0, budgetGuard.projectCostCapUsd - projectSpent).toFixed(2)}) 上限。`
      }
    }
    if (pendingDecisionToConsume) {
      pendingDecisionToConsume.status = 'consumed'
    }
    const approvalToken = tokenManager.issueToken({
      projectId: params.projectId,
      providerId: params.providerId,
      modelId: params.modelId,
      inputSha256,
      maxBudgetCeilingUsd: ceiling
    })
    return {
      ok: true,
      approvalToken,
      projectId: params.projectId,
      providerId: params.providerId,
      modelId: params.modelId,
      inputSha256,
      maxBudgetCeilingUsd: ceiling
    }
  }

  function rejectDecision(decisionId, projectId) {
    const id = typeof decisionId === 'string' ? decisionId.trim() : ''
    if (!id) {
      return {
        ok: false,
        statusCode: 400,
        code: 'DECISION_ID_REQUIRED',
        messageZh: '缺少有效的待审批决策 ID（decisionId），无法取消。'
      }
    }
    const record = pendingDecisions.get(id)
    if (!record) {
      return {
        ok: false,
        statusCode: 404,
        code: 'DECISION_NOT_FOUND',
        messageZh: `未找到对应的待审批决策 "${id}"。`
      }
    }
    const expectedProjectId =
      typeof projectId === 'string' && projectId.trim()
        ? projectId.trim()
        : (typeof options.getProjectId === 'function' ? options.getProjectId() : undefined)
    if (expectedProjectId && record.projectId !== expectedProjectId) {
      return {
        ok: false,
        statusCode: 403,
        code: 'PROJECT_ID_MISMATCH',
        messageZh: `项目 ID 不匹配：当前工程为 "${expectedProjectId}"，拒绝修改 "${record.projectId}" 的审批决策。`
      }
    }
    if (record.status === 'consumed') {
      return {
        ok: false,
        statusCode: 403,
        code: 'DECISION_ALREADY_CONSUMED',
        messageZh: `审批决策 "${id}" 已批准并消费，不可回退为已取消。`
      }
    }
    if (record.status !== 'rejected') {
      record.status = 'rejected'
    }
    return {
      ok: true,
      decisionId: id,
      status: 'rejected'
    }
  }

  function getDecisionStatus(decisionId) {
    return pendingDecisions.get(decisionId)?.status ?? null
  }

  const resolveActiveProjectContext = (rawProjectDirArg, resolvedProjectDir) => {
    const optionProjDirRaw =
      typeof options.getProjectDir === 'function' ? options.getProjectDir() : options.projectDir
    let optionProjectDir = null
    if (typeof optionProjDirRaw === 'string' && optionProjDirRaw.trim()) {
      try {
        assertNoSymlinkAncestors(path.resolve(optionProjDirRaw.trim()), { mustExist: true })
        const st = fs.lstatSync(path.resolve(optionProjDirRaw.trim()))
        if (st.isDirectory() && !st.isSymbolicLink()) {
          optionProjectDir = fs.realpathSync(path.resolve(optionProjDirRaw.trim()))
        }
      } catch {
        optionProjectDir = null
      }
    }

    const effectiveProjectDir = resolvedProjectDir ?? optionProjectDir
    const optionFileRaw =
      typeof options.getProjectFilePath === 'function' ? options.getProjectFilePath() : options.projectFilePath
    let optionProjectFile = null
    if (typeof optionFileRaw === 'string' && /\.(?:ovs\.json|ovs)$/i.test(optionFileRaw.trim())) {
      try {
        assertNoSymlinkAncestors(optionFileRaw.trim(), { mustExist: true })
        const st = fs.lstatSync(optionFileRaw.trim())
        if (st.isFile() && !st.isSymbolicLink()) {
          optionProjectFile = fs.realpathSync(optionFileRaw.trim())
        }
      } catch {
        optionProjectFile = null
      }
    }

    let projectFilePath = null
    if (rawProjectDirArg !== undefined && resolvedProjectDir) {
      if (optionProjectFile && path.dirname(optionProjectFile) === resolvedProjectDir) {
        projectFilePath = optionProjectFile
      } else {
        const defaultFile = path.join(resolvedProjectDir, 'project.ovs.json')
        try {
          assertNoSymlinkAncestors(defaultFile, { mustExist: true })
          const st = fs.lstatSync(defaultFile)
          if (st.isFile() && !st.isSymbolicLink()) {
            projectFilePath = fs.realpathSync(defaultFile)
          }
        } catch {
          try {
            const ovsMatches = fs
              .readdirSync(resolvedProjectDir, { withFileTypes: true })
              .filter((e) => e.isFile() && !e.isSymbolicLink() && /\.ovs\.json$/i.test(e.name))
            if (ovsMatches.length === 1) {
              const candidate = path.join(resolvedProjectDir, ovsMatches[0].name)
              assertNoSymlinkAncestors(candidate, { mustExist: true })
              projectFilePath = fs.realpathSync(candidate)
            }
          } catch {
            // ignore discovery failure
          }
        }
      }
    } else if (optionProjectFile) {
      projectFilePath = optionProjectFile
    } else if (effectiveProjectDir) {
      const defaultFile = path.join(effectiveProjectDir, 'project.ovs.json')
      try {
        assertNoSymlinkAncestors(defaultFile, { mustExist: true })
        const st = fs.lstatSync(defaultFile)
        if (st.isFile() && !st.isSymbolicLink()) {
          projectFilePath = fs.realpathSync(defaultFile)
        }
      } catch {
        // ignore
      }
    }

    let assetReferences = []
    let projectModelPoolConfig
    let projectTracks
    let projectPermissionMode
    const poolFromOption = resolveModelPoolConfig()
    const preferDiskFromExplicitDir =
      rawProjectDirArg !== undefined &&
      Boolean(projectFilePath) &&
      Boolean(resolvedProjectDir) &&
      resolvedProjectDir !== optionProjectDir
    if (!preferDiskFromExplicitDir && typeof options.getProjectAssetReferences === 'function') {
      const refs = options.getProjectAssetReferences()
      if (Array.isArray(refs)) assetReferences = refs
    }
    if (projectFilePath) {
      try {
        const fd = fs.openSync(projectFilePath, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0))
        try {
          const parsed = JSON.parse(Buffer.from(fs.readFileSync(fd)).toString('utf8'))
          if (isPlainObjectStrict(parsed)) {
            if (
              (preferDiskFromExplicitDir || typeof options.getProjectAssetReferences !== 'function') &&
              Array.isArray(parsed.assetReferences)
            ) {
              assetReferences = parsed.assetReferences
            }
            if (isPlainObjectStrict(parsed.modelPoolConfig)) {
              projectModelPoolConfig = parsed.modelPoolConfig
            }
            if (Array.isArray(parsed.tracks)) {
              projectTracks = parsed.tracks
            }
            if (typeof parsed.permissionMode === 'string' && parsed.permissionMode.trim()) {
              projectPermissionMode = parsed.permissionMode.trim()
            }
          }
        } finally {
          fs.closeSync(fd)
        }
      } catch {
        if (preferDiskFromExplicitDir || typeof options.getProjectAssetReferences !== 'function') {
          assetReferences = []
        }
      }
    }

    return {
      effectiveProjectDir,
      projectFilePath,
      assetReferences,
      projectModelPoolConfig,
      projectTracks,
      projectPermissionMode,
      preferDiskFromExplicitDir
    }
  }

  const buildAssetInjectionSummary = (assetPlan, resolvedLocalAssets, payloadForUris) => {
    if (!assetPlan?.ok || !Array.isArray(assetPlan.injectedFields) || assetPlan.injectedFields.length === 0) {
      return undefined
    }
    const perFieldCursor = new Map()
    return {
      assetIds: resolvedLocalAssets.map((a) => a.assetId),
      injectedFields: assetPlan.injectedFields.map((f) => {
        const val = payloadForUris?.[f.field]
        let uri = f.localPath
        if (Array.isArray(val)) {
          const idx = perFieldCursor.get(f.field) ?? 0
          perFieldCursor.set(f.field, idx + 1)
          uri = typeof val[idx] === 'string' ? val[idx] : f.localPath
        } else if (typeof val === 'string') {
          uri = val
        }
        return { field: f.field, assetId: f.assetId, uri }
      })
    }
  }

  const persistRegisteredAssetIfNeeded = async ({
    result,
    validatedRegisterAsAsset,
    effectiveProjectDir,
    resolvedOutputDir,
    projectFilePath,
    providerId,
    modelId
  }) => {
    if (!result?.ok || result.dryRunQuoteOnly || !validatedRegisterAsAsset) {
      return result
    }
    const primary = result.primaryAsset
    assertNoSymlinkAncestors(primary.localPath, { mustExist: true })
    const fd = fs.openSync(primary.localPath, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0))
    let assetBytes
    try {
      const fdStat = fs.fstatSync(fd)
      if (!fdStat.isFile() || fdStat.nlink !== 1) {
        throw new UniversalProviderError(
          'UNAUTHORIZED_LOCAL_PATH',
          `Refusing non-regular or hardlinked asset file: "${primary.localPath}"`,
          403
        )
      }
      assetBytes = fs.readFileSync(fd)
    } finally {
      fs.closeSync(fd)
    }
    const targetProjectDir = effectiveProjectDir ?? resolvedOutputDir
    const explicitAuthRoots = resolveAuthorizedProjectRoots()
    const authRoots = explicitAuthRoots ?? [targetProjectDir]
    const stored = writeStructuredProjectAsset({
      projectDir: targetProjectDir,
      kind: validatedRegisterAsAsset.kind,
      assetId: validatedRegisterAsAsset.assetId,
      name: validatedRegisterAsAsset.name,
      bytes: assetBytes,
      mimeType: primary.mimeType,
      authorizedProjectRoots: authRoots
    })

    const safeSlug =
      validatedRegisterAsAsset.name
        .replace(/[^A-Za-z0-9_-]/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 32) || 'asset'
    const assetId =
      validatedRegisterAsAsset.assetId ??
      `asset_${validatedRegisterAsAsset.kind}_${safeSlug}_${stored.contentSha256.slice(0, 8)}`

    const registeredAsset = normalizeAssetReferenceEntry({
      id: assetId,
      kind: validatedRegisterAsAsset.kind,
      name: validatedRegisterAsAsset.name,
      description: validatedRegisterAsAsset.description ?? '',
      canonicalTraitTokens: validatedRegisterAsAsset.canonicalTraitTokens ?? [],
      referenceUris: [stored.localPath],
      contentSha256: stored.contentSha256,
      ...(validatedRegisterAsAsset.seedAnchor !== undefined
        ? { seedAnchor: validatedRegisterAsAsset.seedAnchor }
        : {}),
      ...(validatedRegisterAsAsset.framingAnchor !== undefined
        ? { framingAnchor: validatedRegisterAsAsset.framingAnchor }
        : {}),
      metadata: {
        relativePath: stored.relativePath,
        mimeType: primary.mimeType,
        sizeBytes: stored.sizeBytes,
        providerId,
        modelId
      }
    })

    if (typeof options.upsertProjectAssetReference === 'function') {
      await options.upsertProjectAssetReference(registeredAsset, {
        replaceExisting: validatedRegisterAsAsset.replaceExisting,
        matchByContentSha256: !validatedRegisterAsAsset.assetId
      })
    } else if (projectFilePath && /\.(?:ovs\.json|ovs)$/i.test(projectFilePath)) {
      const fileAuthRoots = explicitAuthRoots
        ? explicitAuthRoots
        : Array.from(new Set([...authRoots, path.dirname(projectFilePath)]))
      upsertProjectAssetReferenceInOvsJsonFile({
        projectFilePath,
        asset: registeredAsset,
        replaceExisting: validatedRegisterAsAsset.replaceExisting,
        matchByContentSha256: !validatedRegisterAsAsset.assetId,
        authorizedProjectRoots: fileAuthRoots
      })
    }

    return {
      ...result,
      registeredAsset
    }
  }

  const finalizeSuccessfulInvokeResult = async ({
    result,
    validatedRegisterAsAsset,
    validatedPlaceOnTrack,
    rawArgs,
    effectiveProjectDir,
    resolvedOutputDir,
    projectFilePath,
    providerId,
    modelId
  }) => {
    const afterReg = await persistRegisteredAssetIfNeeded({
      result,
      validatedRegisterAsAsset,
      effectiveProjectDir,
      resolvedOutputDir,
      projectFilePath,
      providerId,
      modelId
    })
    if (
      afterReg?.ok &&
      !afterReg.dryRunQuoteOnly &&
      validatedPlaceOnTrack &&
      validatedPlaceOnTrack.enabled !== false &&
      projectFilePath &&
      /\.(?:ovs\.json|ovs)$/i.test(projectFilePath)
    ) {
      const effectivePermissionMode =
        typeof rawArgs?.permissionMode === 'string' && rawArgs.permissionMode.trim()
          ? rawArgs.permissionMode.trim()
          : undefined
      if (effectivePermissionMode !== 'plan_only') {
        const mediaPathForTrack = afterReg.registeredAsset?.referenceUris?.[0] ?? afterReg.primaryAsset.localPath
        const targetProjectDir = effectiveProjectDir ?? resolvedOutputDir
        const explicitAuthRoots = resolveAuthorizedProjectRoots()
        const authRoots = explicitAuthRoots ?? [targetProjectDir]
        const fileAuthRoots = explicitAuthRoots
          ? explicitAuthRoots
          : Array.from(new Set([...authRoots, path.dirname(projectFilePath)]))
        const rawDuration =
          typeof rawArgs?.input?.duration === 'number'
            ? rawArgs.input.duration
            : typeof rawArgs?.input?.duration_seconds === 'number'
              ? rawArgs.input.duration_seconds
              : typeof rawArgs?.input?.durationSec === 'number'
                ? rawArgs.input.durationSec
                : undefined
        const placed = placeMediaOnOvsJsonFile({
          projectFilePath,
          media: {
            localPath: mediaPathForTrack,
            kind: afterReg.primaryAsset.kind,
            mimeType: afterReg.primaryAsset.mimeType,
            ...(typeof rawDuration === 'number' && Number.isFinite(rawDuration) && rawDuration > 0
              ? { durationSec: rawDuration }
              : {})
          },
          placeOnTrack: validatedPlaceOnTrack,
          permissionMode: effectivePermissionMode,
          authorizedProjectRoots: fileAuthRoots
        })
        if (!placed.skipped) {
          if (typeof options.onPlaceOnTrack === 'function') {
            await options.onPlaceOnTrack({
              project: placed.project,
              projectFilePath: placed.projectFilePath,
              placedClipId: placed.placedClipId,
              placedTrackId: placed.placedTrackId
            })
          }
          return {
            ...afterReg,
            placedClipId: placed.placedClipId,
            placedTrackId: placed.placedTrackId
          }
        }
      }
    }
    return afterReg
  }

  const isInjectableAssetFieldName = (name, extraLocalFields = []) => {
    if (extraLocalFields.includes(name)) return true
    for (const re of Object.values(SINGLE_FIELD_PATTERNS)) {
      if (re.test(name)) return true
    }
    for (const re of Object.values(ARRAY_FIELD_PATTERNS)) {
      if (re.test(name)) return true
    }
    return false
  }

  const relaxSchemaRequiredAssetFields = (schemaNode, localFileFields = [], depth = 0) => {
    if (depth > MAX_SCHEMA_DEPTH || !isPlainObjectStrict(schemaNode)) return schemaNode
    const out = { ...schemaNode }
    if (Array.isArray(schemaNode.required)) {
      out.required = schemaNode.required.filter(
        (field) => typeof field === 'string' && !isInjectableAssetFieldName(field, localFileFields)
      )
    }
    if (Array.isArray(schemaNode.allOf)) {
      out.allOf = schemaNode.allOf.map((sub) => relaxSchemaRequiredAssetFields(sub, localFileFields, depth + 1))
    }
    if (Array.isArray(schemaNode.anyOf)) {
      out.anyOf = schemaNode.anyOf.map((sub) => relaxSchemaRequiredAssetFields(sub, localFileFields, depth + 1))
    }
    if (Array.isArray(schemaNode.oneOf)) {
      out.oneOf = schemaNode.oneOf.map((sub) => relaxSchemaRequiredAssetFields(sub, localFileFields, depth + 1))
    }
    return out
  }

  const runFinalizeWithScrubbedCatch = async (finalizeArgs, extraSecrets = []) => {
    try {
      return await finalizeSuccessfulInvokeResult(finalizeArgs)
    } catch (err) {
      if (err instanceof UniversalProviderError) {
        return await scrubDirectError(err.toPayload(extraSecrets))
      }
      return await scrubDirectError({
        ok: false,
        statusCode: 500,
        code: 'FINALIZE_INVOKE_ERROR',
        messageZh: scrubProviderSecrets(err instanceof Error ? err.message : String(err), extraSecrets)
      })
    }
  }

  const inferExpectedAssetKindForModel = ({ modelId, expectedModality, registerAsAsset, cachedSchema }) => {
    if (expectedModality === 'audio') return 'audio'
    if (expectedModality === 'image') return 'image'
    if (expectedModality === '3d') return '3d_glb'
    if (expectedModality === 'video') return 'video'
    if (registerAsAsset?.kind === 'audio') return 'audio'
    if (registerAsAsset?.kind === '3d_model' || registerAsAsset?.kind === '3d') {
      return '3d_glb'
    }
    const catalogEntry = OFFLINE_FEATURED_FAL_MODELS.find((entry) => entry.modelId === modelId)
    if (catalogEntry) {
      if (catalogEntry.modality === 'audio') return 'audio'
      if (catalogEntry.modality === 'image') return 'image'
      if (catalogEntry.modality === '3d') return '3d_glb'
      return 'video'
    }
    const outputProps = cachedSchema?.outputJsonSchema?.properties
    if (isPlainObjectStrict(outputProps)) {
      const propKeys = Object.keys(outputProps).map((k) => k.toLowerCase())
      const hasAudio = propKeys.some((k) => k === 'audio' || k === 'audio_url' || k === 'audio_file')
      const hasMesh = propKeys.some((k) => k === 'model_mesh' || k === 'model_glb')
      const hasVideo = propKeys.some((k) => k === 'video')
      const hasImage = propKeys.some((k) => k === 'image' || k === 'images')
      if (hasAudio && !hasMesh && !hasVideo && !hasImage) return 'audio'
      if (hasMesh && !hasAudio) return '3d_glb'
      if (hasVideo && !hasAudio && !hasImage) return 'video'
      if (hasImage && !hasAudio && !hasVideo) return 'image'
    }
    const lowerId = String(modelId || '').toLowerCase()
    if (
      /(?:^|[\/_-])(?:tts|text-to-speech|text-to-audio|audio-to-audio|speech|music|sfx|bark|kokoro|f5-tts|stable-audio|elevenlabs|dia-tts|chatterbox|ace-step|minimax-music|lyria|mmaudio|audio)(?:$|[\/_-])/.test(
        lowerId
      )
    ) {
      return 'audio'
    }
    if (/(?:image-to-3d|text-to-3d|trellis|tripo|hunyuan3d|meshy)/.test(lowerId)) {
      return '3d_glb'
    }
    if (/(?:text-to-image|image-to-image|flux|sdxl|recraft|ideogram|bria)/.test(lowerId)) {
      return 'image'
    }
    if (/(?:text-to-video|image-to-video|video-to-video|kling|veo|wan|seedance|video)/.test(lowerId)) {
      return 'video'
    }
    if (
      registerAsAsset?.kind === 'character' ||
      registerAsAsset?.kind === 'product_sku' ||
      registerAsAsset?.kind === 'scene'
    ) {
      return 'image'
    }
    return undefined
  }

  const scrubDirectError = async (payload) => {
    const apiKeyHint = await resolveApiKey().catch(() => undefined)
    const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
    return scrubProviderValue(payload, [apiKeyHint, comfyKeyHint])
  }

  const checkFalModelPoolPolicySync = (modelId, pool) => {
    if (!pool || typeof pool !== 'object') return null
    if (Array.isArray(pool.blockedModelIds) && pool.blockedModelIds.includes(modelId)) {
      return {
        ok: false,
        statusCode: 403,
        code: 'MODEL_BLOCKED_BY_POLICY',
        messageZh: `模型 ${modelId} 已被工作台策略禁用。`
      }
    }
    if (
      pool.allowAllProviderModels === false &&
      !(Array.isArray(pool.enabledModelIds) && pool.enabledModelIds.includes(modelId))
    ) {
      return {
        ok: false,
        statusCode: 403,
        code: 'MODEL_NOT_IN_ALLOWLIST',
        messageZh: `当前处于白名单模式，模型 ${modelId} 未在已勾选模型池中（0 扣费）。`
      }
    }
    return null
  }

  async function invokeProviderModel(rawArgs = {}) {
    if (!isPlainObjectStrict(rawArgs)) {
      throw new UniversalProviderError('INVALID_SCHEMA', 'invoke arguments must be a JSON object', 400)
    }
    assertNoForbiddenKeysRecursive(rawArgs, 'ovs_invoke_provider_model')

    const providerId = rawArgs.providerId ? String(rawArgs.providerId).trim() : 'fal'
    const modelId = typeof rawArgs.modelId === 'string' ? rawArgs.modelId.trim() : ''
    if (!isPlainObjectStrict(rawArgs.input)) {
      throw new UniversalProviderError('INVALID_SCHEMA', 'input must be a plain JSON object', 400)
    }

    if (
      rawArgs.maxBudgetCeilingUsd !== undefined &&
      (typeof rawArgs.maxBudgetCeilingUsd !== 'number' ||
        !Number.isFinite(rawArgs.maxBudgetCeilingUsd) ||
        rawArgs.maxBudgetCeilingUsd <= 0)
    ) {
      return await scrubDirectError({
        ok: false,
        statusCode: 400,
        code: 'INVALID_BUDGET_CEILING',
        messageZh: 'maxBudgetCeilingUsd 必须是大于 $0.00 的有限数字。'
      })
    }

    let validatedRegisterAsAsset
    if (rawArgs.registerAsAsset !== undefined) {
      const regCheck = validateRegisterAsAssetInput(rawArgs.registerAsAsset)
      if (!regCheck.ok) return await scrubDirectError(regCheck.error)
      validatedRegisterAsAsset = regCheck.value
    }

    let validatedPlaceOnTrack
    if (rawArgs.placeOnTrack !== undefined) {
      const placeCheck = validatePlaceOnTrackInput(rawArgs.placeOnTrack)
      if (!placeCheck.ok) return await scrubDirectError(placeCheck.error)
      validatedPlaceOnTrack = placeCheck.value
    }

    let requestedAssetIds = []
    if (rawArgs.assetIds !== undefined) {
      if (!Array.isArray(rawArgs.assetIds) || rawArgs.assetIds.length > 32) {
        return await scrubDirectError({
          ok: false,
          statusCode: 400,
          code: 'INVALID_ASSET_IDS',
          messageZh: 'assetIds 参数无效：must be an array (<= 32 items)'
        })
      }
      const seenIds = new Set()
      for (const item of rawArgs.assetIds) {
        if (typeof item !== 'string') {
          return await scrubDirectError({
            ok: false,
            statusCode: 400,
            code: 'INVALID_ASSET_IDS',
            messageZh: 'assetIds 参数无效：assetIds entries must be strings'
          })
        }
        const trimmed = item.trim()
        if (FORBIDDEN_PROTO_KEYS.has(trimmed)) {
          return await scrubDirectError({
            ok: false,
            statusCode: 400,
            code: 'INVALID_ASSET_IDS',
            messageZh: `assetIds 参数无效：forbidden prototype key "${trimmed}"`
          })
        }
        if (!seenIds.has(trimmed)) {
          seenIds.add(trimmed)
          requestedAssetIds.push(trimmed)
        }
      }
    }

    if (rawArgs.desktopBridgeUrl) {
      assertLoopbackDesktopBridgeUrl(rawArgs.desktopBridgeUrl)
    }

    const optionPool = providerId === 'fal' ? resolveModelPoolConfig() : undefined
    if (providerId === 'fal' && !isValidFalEndpointId(modelId)) {
      throw new UniversalProviderError('INVALID_FAL_ENDPOINT', `Invalid fal endpointId "${modelId}"`, 400)
    }

    const expectedModality =
      typeof rawArgs.expectedModality === 'string' && UNIVERSAL_ASSET_MODALITIES.includes(rawArgs.expectedModality)
        ? rawArgs.expectedModality
        : undefined

    const { resolvedProjectDir, allowedInputRoots, resolvedOutputDir } = resolveAuthorizedDirs({
      projectDir: rawArgs.projectDir,
      outputDir: rawArgs.outputDir
    })

    const {
      effectiveProjectDir,
      projectFilePath,
      assetReferences,
      projectModelPoolConfig,
      projectTracks,
      projectPermissionMode,
      preferDiskFromExplicitDir
    } = resolveActiveProjectContext(rawArgs.projectDir, resolvedProjectDir)
    if (providerId === 'fal') {
      const effectivePool = preferDiskFromExplicitDir
        ? (projectModelPoolConfig ?? optionPool)
        : (optionPool ?? projectModelPoolConfig)
      const poolDeniedRaw = checkFalModelPoolPolicySync(modelId, effectivePool)
      if (poolDeniedRaw) return await scrubDirectError(poolDeniedRaw)
    }

    const effectivePermissionModePreflight =
      (typeof rawArgs.permissionMode === 'string' && rawArgs.permissionMode.trim()
        ? rawArgs.permissionMode.trim()
        : undefined) ?? projectPermissionMode

    // Invariant 0 ($0.00 preflight): validate placeOnTrack targetTrack (explicit or default) compatibility & lock state BEFORE reserving budget or invoking paid providers
    if (
      !rawArgs.dryRunQuoteOnly &&
      effectivePermissionModePreflight !== 'plan_only' &&
      validatedPlaceOnTrack &&
      validatedPlaceOnTrack.enabled !== false &&
      Array.isArray(projectTracks)
    ) {
      const cachedPreflightSchema = schemaCache.get(`${providerId}:${modelId}`)
      let expectedAssetKind = inferExpectedAssetKindForModel({
        modelId,
        expectedModality,
        registerAsAsset: validatedRegisterAsAsset,
        cachedSchema: cachedPreflightSchema
      })
      if (!expectedAssetKind && !rawArgs.desktopBridgeUrl) {
        try {
          const prefSchema = await getProviderModelSchema({ providerId, modelId })
          expectedAssetKind = inferExpectedAssetKindForModel({
            modelId,
            expectedModality,
            registerAsAsset: validatedRegisterAsAsset,
            cachedSchema: prefSchema
          })
        } catch {
          // Non-fatal if metadata schema lookup is unavailable before invocation
        }
      }

      const explicitTargetTrack = validatedPlaceOnTrack.targetTrack?.trim()
      const targetTrackId =
        explicitTargetTrack && explicitTargetTrack.length > 0
          ? explicitTargetTrack
          : expectedAssetKind
            ? resolveDefaultTargetTrackForMedia({
                assetKind: expectedAssetKind,
                title: validatedPlaceOnTrack.title,
                localPath: modelId
              })
            : undefined

      if (targetTrackId) {
        const existingTrack = projectTracks.find((t) => t && t.id === targetTrackId)
        let targetTrackKind
        if (existingTrack) {
          if (existingTrack.locked) {
            return await scrubDirectError({
              ok: false,
              statusCode: 400,
              code: 'INVALID_PLACE_ON_TRACK',
              messageZh: `目标轨道 "${targetTrackId}" 已锁定，无法自动上轨（已拦截调用，$0.00 扣费）。`
            })
          }
          targetTrackKind = existingTrack.kind
        } else {
          targetTrackKind = inferSemanticTrackKind(targetTrackId)
          if (targetTrackKind === undefined) {
            return await scrubDirectError({
              ok: false,
              statusCode: 400,
              code: 'INVALID_PLACE_ON_TRACK',
              messageZh: `目标轨道 "${targetTrackId}" 不存在或命名不符合自动建轨规范（已拦截调用，$0.00 扣费）。`
            })
          }
        }
        if (targetTrackKind !== 'video' && targetTrackKind !== 'audio') {
          return await scrubDirectError({
            ok: false,
            statusCode: 400,
            code: 'INVALID_PLACE_ON_TRACK',
            messageZh: `目标轨道 "${targetTrackId}" (${targetTrackKind}) 无法放置音视频或图像素材（已拦截调用，$0.00 扣费）。`
          })
        }
        const expectedTrackKind = expectedAssetKind
          ? expectedAssetKind === 'audio'
            ? 'audio'
            : 'video'
          : undefined
        if (expectedTrackKind && expectedTrackKind !== targetTrackKind) {
          return await scrubDirectError({
            ok: false,
            statusCode: 400,
            code: 'INVALID_PLACE_ON_TRACK',
            messageZh: `模型 "${modelId}" 输出类型 (${expectedTrackKind}) 与目标轨道 "${targetTrackId}" (${targetTrackKind}) 不兼容（已拦截调用，$0.00 扣费）。`
          })
        }
      }
    }
    const effectiveAllowedInputRoots =
      allowedInputRoots.length > 0
        ? allowedInputRoots
        : effectiveProjectDir
          ? [effectiveProjectDir]
          : []

    if (rawArgs.desktopBridgeUrl && requestedAssetIds.length > 0) {
      let schemaForValidation
      try {
        schemaForValidation = await getProviderModelSchema({
          providerId,
          modelId,
          desktopBridgeUrl: rawArgs.desktopBridgeUrl
        })
      } catch (err) {
        const apiKeyHint = await resolveApiKey().catch(() => undefined)
        const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
        rethrowScrubbedProviderError(err, [apiKeyHint, comfyKeyHint], 'PROVIDER_SCHEMA_ERROR', 502)
      }
      validateLocalFileFieldPaths(rawArgs.input, schemaForValidation.localFileFields, {
        allowedInputRoots: effectiveAllowedInputRoots,
        maxLocalFileBytes: options.maxLocalFileBytes
      })
      const projectId =
        typeof rawArgs.projectId === 'string' && rawArgs.projectId.trim()
          ? rawArgs.projectId.trim()
          : 'default_project'

      const relaxedSchema = {
        ...schemaForValidation,
        inputJsonSchema: relaxSchemaRequiredAssetFields(
          schemaForValidation.inputJsonSchema,
          schemaForValidation.localFileFields
        )
      }
      const bridgeGuard = evaluateUniversalInvokeGuardrails({
        providerId,
        modelId,
        modality: expectedModality ?? mapCategoryToUniversalModality(undefined, modelId),
        input: rawArgs.input,
        schema: relaxedSchema,
        projectId,
        outputDir: resolvedOutputDir,
        budgetGuard: options.getBudgetGuard?.(),
        projectSpentSoFarUsd: options.getProjectSpentUsd?.(projectId) ?? 0,
        cycleSpentSoFarUsd: options.getCycleSpentUsd?.(projectId) ?? 0,
        approvalToken: typeof rawArgs.approvalToken === 'string' ? rawArgs.approvalToken : undefined,
        maxBudgetCeilingUsd:
          typeof rawArgs.maxBudgetCeilingUsd === 'number' ? rawArgs.maxBudgetCeilingUsd : undefined,
        dryRunQuoteOnly: Boolean(rawArgs.dryRunQuoteOnly),
        requirePerCallApproval:
          typeof rawArgs.requirePerCallApproval === 'boolean' ? rawArgs.requirePerCallApproval : undefined,
        delegateTokenVerificationToBridge: true,
        tokenManager,
        assetCache: undefined
      })
      if (!bridgeGuard.proceed) {
        if (bridgeGuard.result.code === 'NEEDS_APPROVAL' && bridgeGuard.result.needsMeCard) {
          bridgeGuard.result = {
            ...bridgeGuard.result,
            needsMeCard: recordAndEmitNeedsMeCard(
              bridgeGuard.result.needsMeCard,
              projectId,
              providerId,
              modelId,
              rawArgs.input
            )
          }
        }
        return bridgeGuard.result.ok ? bridgeGuard.result : await scrubDirectError(bridgeGuard.result)
      }

      const apiKeyHint = await resolveApiKey().catch(() => undefined)
      const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
      const bridgedRes = await callDesktopBridge(
        rawArgs.desktopBridgeUrl,
        '/api/bridge/v1/universal-providers/invoke',
        {
          providerId,
          modelId,
          input: rawArgs.input,
          ...(expectedModality ? { expectedModality } : {}),
          outputDir: resolvedOutputDir,
          ...(rawArgs.projectDir !== undefined ? { projectDir: rawArgs.projectDir } : {}),
          projectId,
          ...(rawArgs.dryRunQuoteOnly !== undefined ? { dryRunQuoteOnly: Boolean(rawArgs.dryRunQuoteOnly) } : {}),
          ...(rawArgs.requirePerCallApproval !== undefined
            ? { requirePerCallApproval: Boolean(rawArgs.requirePerCallApproval) }
            : {}),
          ...(rawArgs.permissionMode !== undefined ? { permissionMode: rawArgs.permissionMode } : {}),
          approvalToken: typeof rawArgs.approvalToken === 'string' ? rawArgs.approvalToken.trim() : rawArgs.approvalToken,
          maxBudgetCeilingUsd: rawArgs.maxBudgetCeilingUsd,
          assetIds: requestedAssetIds,
          ...(validatedRegisterAsAsset ? { registerAsAsset: validatedRegisterAsAsset } : {}),
          ...(validatedPlaceOnTrack ? { placeOnTrack: validatedPlaceOnTrack } : {})
        },
        [apiKeyHint, comfyKeyHint]
      )
      return scrubProviderValue(bridgedRes, [apiKeyHint, comfyKeyHint])
    }

    // Invariant 1 ($0.00 preflight): resolve assetIds against project assetReferences + disk + authorizedRoots + symlink check
    let resolvedLocalAssets = []
    if (!rawArgs.desktopBridgeUrl && requestedAssetIds.length > 0) {
      const resolution = resolveProjectAssetLocalFiles({
        assetIds: requestedAssetIds,
        assetReferences,
        projectDir: effectiveProjectDir,
        allowedRoots: effectiveAllowedInputRoots
      })
      if (!resolution.ok) {
        return await scrubDirectError({
          ok: false,
          statusCode: 400,
          code: 'ASSET_REFERENCE_NOT_FOUND',
          missingAssetIds: resolution.missingAssetIds,
          messageZh: `以下资产引用不存在、未授权或本地文件不可用：${resolution.missingAssetIds.join(', ')}（${resolution.details.map((d) => d.reason).join('；')}）`
        })
      }
      resolvedLocalAssets = resolution.resolvedAssets
    }

    const projectId =
      typeof rawArgs.projectId === 'string' && rawArgs.projectId.trim()
        ? rawArgs.projectId.trim()
        : 'default_project'

    let callReservedUsd = 0
    let claimedToken
    const setCallReservation = (nextUsd) => {
      const target = normalizeExactUsd(Math.max(0, nextUsd), 'reservationUsd')
      const curTotal = pendingSpend.get(projectId) ?? 0
      const nextTotal = Math.max(0, curTotal - callReservedUsd + target)
      if (nextTotal <= 1e-12) pendingSpend.delete(projectId)
      else pendingSpend.set(projectId, normalizeExactUsd(nextTotal, 'pendingSpend'))
      callReservedUsd = target
    }

    try {
      // Synchronously compute & reserve budget BEFORE the first `await` when schemaCache is warm to eliminate Promise.all TOCTOU races
      if (!rawArgs.dryRunQuoteOnly && !rawArgs.desktopBridgeUrl && providerId === 'fal') {
        let tokenCeiling = 0
        const normalizedRawTok = typeof rawArgs.approvalToken === 'string' ? rawArgs.approvalToken.trim() : ''
        if (normalizedRawTok) {
          const peeked = tokenManager.peekToken(normalizedRawTok)
          if (!peeked.ok) {
            return await scrubDirectError({
              ok: false,
              statusCode: 403,
              code: 'APPROVAL_TOKEN_INVALID',
              messageZh: peeked.reasonZh
            })
          }
          if (
            peeked.projectId === projectId &&
            peeked.providerId === providerId &&
            peeked.modelId === modelId
          ) {
            tokenCeiling = peeked.maxBudgetCeilingUsd
          }
        }
        const cachedSchema = schemaCache.get(`${providerId}:${modelId}`)
        if (cachedSchema) {
          let effectiveReservationInput = rawArgs.input
          if (resolvedLocalAssets.length > 0) {
            const syncPlan = planOpenApiAssetInjection({
              inputJsonSchema: cachedSchema.inputJsonSchema,
              input: rawArgs.input,
              resolvedAssets: resolvedLocalAssets
            })
            if (syncPlan.ok) effectiveReservationInput = syncPlan.plannedInput
          }
          let isVerifiedCacheHit = false
          try {
            const inputSha256 = computeCanonicalInputSha256(effectiveReservationInput)
            isVerifiedCacheHit = Boolean(
              assetCache.getVerified(providerId, modelId, inputSha256, resolvedOutputDir)
            )
          } catch {
            isVerifiedCacheHit = false
          }
          const preflightCheck = validateInputAgainstJsonSchema(
            effectiveReservationInput,
            cachedSchema.inputJsonSchema
          )
          if (!isVerifiedCacheHit && preflightCheck.valid) {
            const cachedEstimated = estimateInvocationCostUsd(cachedSchema, effectiveReservationInput)
            const requestedCeiling = Math.max(
              tokenCeiling,
              typeof rawArgs.maxBudgetCeilingUsd === 'number' ? rawArgs.maxBudgetCeilingUsd : 0,
              cachedEstimated ?? 0
            )
            if (requestedCeiling > 0) {
              const candidateReservationUsd = normalizeExactUsd(requestedCeiling, 'reservationUsd')
              const budgetGuard = normalizeBudgetGuard(options.getBudgetGuard?.())
              const spentAndReserved = normalizeExactUsd(
                (options.getProjectSpentUsd?.(projectId) ?? 0) + getPendingSpendUsd(projectId),
                'projectSpentUsd'
              )
              const cycleSpentAndReserved = normalizeExactUsd(
                Math.max(options.getCycleSpentUsd?.(projectId) ?? 0, options.getProjectSpentUsd?.(projectId) ?? 0) +
                  getPendingSpendUsd(projectId),
                'cycleSpentUsd'
              )
              const cycleCap =
                typeof budgetGuard.cycleCostCapUsd === 'number' && Number.isFinite(budgetGuard.cycleCostCapUsd)
                  ? budgetGuard.cycleCostCapUsd
                  : Number.POSITIVE_INFINITY
              if (
                exceedsUsdCap(candidateReservationUsd, budgetGuard.runCostCapUsd) ||
                exceedsUsdCap(spentAndReserved + candidateReservationUsd, budgetGuard.projectCostCapUsd) ||
                (Number.isFinite(cycleCap) && exceedsUsdCap(cycleSpentAndReserved + candidateReservationUsd, cycleCap))
              ) {
                const cycleRemaining = Number.isFinite(cycleCap)
                  ? Math.max(0, cycleCap - cycleSpentAndReserved)
                  : Number.POSITIVE_INFINITY
                const budgetRemainingUsd = isLocalOnlyBudgetMode(budgetGuard)
                  ? 0
                  : normalizeExactUsd(
                      Math.max(
                        0,
                        Math.min(
                          budgetGuard.runCostCapUsd,
                          budgetGuard.projectCostCapUsd - spentAndReserved,
                          cycleRemaining
                        )
                      ),
                      'budgetRemainingUsd'
                    )
                return await scrubDirectError({
                  ok: false,
                  statusCode: 402,
                  code: 'BUDGET_CAP_EXCEEDED',
                  estimatedCostUsd: cachedEstimated ?? candidateReservationUsd,
                  budgetRemainingUsd,
                  messageZh: `请求预留预算上限 $${candidateReservationUsd.toFixed(2)} 超出预算上限（单次 $${budgetGuard.runCostCapUsd.toFixed(2)} / 剩余 $${budgetRemainingUsd.toFixed(2)}），已拦截调用（0 扣费）。`
                })
              }
              setCallReservation(candidateReservationUsd)
            }
          }
        }
      }

      let schema
      try {
        schema = await getProviderModelSchema({
          providerId,
          modelId,
          ...(rawArgs.desktopBridgeUrl ? { desktopBridgeUrl: rawArgs.desktopBridgeUrl } : {})
        })
      } catch (err) {
        const apiKeyHint = await resolveApiKey().catch(() => undefined)
        const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
        rethrowScrubbedProviderError(err, [apiKeyHint, comfyKeyHint], 'PROVIDER_SCHEMA_ERROR', 502)
      }

      const assetPlan =
        resolvedLocalAssets.length > 0
          ? planOpenApiAssetInjection({
              inputJsonSchema: schema.inputJsonSchema,
              input: rawArgs.input,
              resolvedAssets: resolvedLocalAssets
            })
          : null

      if (assetPlan && !assetPlan.ok) {
        if (!rawArgs.dryRunQuoteOnly) {
          const budgetGuard = normalizeBudgetGuard(options.getBudgetGuard?.())
          const est = estimateInvocationCostUsd(schema, rawArgs.input)
          if (isLocalOnlyBudgetMode(budgetGuard) && (schema.pricingUnknown || est === null || est > 0)) {
            return await scrubDirectError({
              ok: false,
              statusCode: 402,
              code: 'BUDGET_CAP_EXCEEDED',
              estimatedCostUsd: est,
              budgetRemainingUsd: 0,
              messageZh: `当前处于 $0 纯本地模式，已拦截外部付费模型 ${modelId}（0 扣费）。`
            })
          }
        }
        return await scrubDirectError({
          ok: false,
          statusCode: 400,
          code: assetPlan.code,
          messageZh: assetPlan.messageZh,
          missingAssetIds: assetPlan.unmappedAssetIds
        })
      }

      const effectiveInput = assetPlan?.ok ? assetPlan.plannedInput : rawArgs.input
      const effectiveLocalFileFields = assetPlan?.ok
        ? Array.from(new Set([...schema.localFileFields, ...assetPlan.extraLocalFileFields]))
        : schema.localFileFields

      // Guardrail 1: $0.00 local JSON Schema preflight BEFORE local file reads or approval consumption
      const preflight = validateInputAgainstJsonSchema(effectiveInput, schema.inputJsonSchema)
      if (!preflight.valid) {
        return await scrubDirectError({
          ok: false,
          statusCode: 400,
          code: 'SCHEMA_VALIDATION_FAILED',
          issues: preflight.issues,
          hintZh: preflight.hintZh,
          messageZh: preflight.hintZh
        })
      }

      // Phase A ($0.00 preflight): validate path/symlink safety & HTTPS media refs WITHOUT reading bytes or uploading
      validateLocalFileFieldPaths(effectiveInput, effectiveLocalFileFields, {
        allowedInputRoots: effectiveAllowedInputRoots,
        maxLocalFileBytes: options.maxLocalFileBytes
      })

      const normalizedApprovalToken =
        typeof rawArgs.approvalToken === 'string' && rawArgs.approvalToken.trim()
          ? rawArgs.approvalToken.trim()
          : undefined

      if (!rawArgs.dryRunQuoteOnly && !rawArgs.desktopBridgeUrl && normalizedApprovalToken) {
        const claim = tokenManager.claimToken({
          token: normalizedApprovalToken,
          projectId,
          providerId,
          modelId,
          inputSha256: computeCanonicalInputSha256(effectiveInput),
          requiredCeilingUsd:
            typeof rawArgs.maxBudgetCeilingUsd === 'number' ? rawArgs.maxBudgetCeilingUsd : undefined
        })
        if (!claim.ok) {
          return await scrubDirectError({
            ok: false,
            statusCode: 403,
            code: 'APPROVAL_TOKEN_INVALID',
            messageZh: claim.reasonZh
          })
        }
        claimedToken = claim
      }

      const externalSpent = options.getProjectSpentUsd?.(projectId) ?? 0
      const externalCycleSpent = options.getCycleSpentUsd?.(projectId) ?? externalSpent
      const otherPending = Math.max(0, getPendingSpendUsd(projectId) - callReservedUsd)

      const guard = evaluateUniversalInvokeGuardrails({
        providerId,
        modelId,
        modality: expectedModality ?? mapCategoryToUniversalModality(undefined, modelId),
        input: effectiveInput,
        schema,
        projectId,
        outputDir: resolvedOutputDir,
        budgetGuard: options.getBudgetGuard?.(),
        projectSpentSoFarUsd: normalizeExactUsd(externalSpent + otherPending, 'projectSpentSoFarUsd'),
        cycleSpentSoFarUsd: normalizeExactUsd(
          Math.max(externalCycleSpent, externalSpent) + otherPending,
          'cycleSpentSoFarUsd'
        ),
        approvalToken: normalizedApprovalToken,
        maxBudgetCeilingUsd:
          typeof rawArgs.maxBudgetCeilingUsd === 'number' ? rawArgs.maxBudgetCeilingUsd : undefined,
        dryRunQuoteOnly: Boolean(rawArgs.dryRunQuoteOnly),
        requirePerCallApproval:
          typeof rawArgs.requirePerCallApproval === 'boolean' ? rawArgs.requirePerCallApproval : undefined,
        delegateTokenVerificationToBridge: Boolean(rawArgs.desktopBridgeUrl),
        tokenManager,
        preClaimedToken: claimedToken,
        assetCache
      })
      if (!guard.proceed) {
        if (guard.result.ok && !guard.result.dryRunQuoteOnly) {
          const assetInjection = buildAssetInjectionSummary(assetPlan, resolvedLocalAssets, effectiveInput)
          const withInjection = assetInjection ? { ...guard.result, assetInjection } : guard.result
          return await runFinalizeWithScrubbedCatch({
            result: withInjection,
            validatedRegisterAsAsset,
            validatedPlaceOnTrack,
            rawArgs,
            effectiveProjectDir,
            resolvedOutputDir,
            projectFilePath,
            providerId,
            modelId
          })
        }
        if (guard.result.code === 'NEEDS_APPROVAL' && guard.result.needsMeCard) {
          guard.result = {
            ...guard.result,
            needsMeCard: recordAndEmitNeedsMeCard(
              guard.result.needsMeCard,
              projectId,
              providerId,
              modelId,
              effectiveInput
            )
          }
        }
        return guard.result.ok ? guard.result : await scrubDirectError(guard.result)
      }

      if (!rawArgs.desktopBridgeUrl && providerId === 'fal') {
        const targetReservation = guard.approvedCeilingUsd > 0 ? guard.approvedCeilingUsd : guard.estimatedCostUsd
        setCallReservation(targetReservation)
      }

      // Phase B (post-guard): read bytes & upload / bridge local file fields ONLY after guard.proceed === true
      const bridgedInput = await bridgeLocalFileFields(effectiveInput, effectiveLocalFileFields, {
        allowedInputRoots: effectiveAllowedInputRoots,
        maxLocalFileBytes: options.maxLocalFileBytes,
        uploadLocalFile: options.uploadLocalFile
      })

      if (rawArgs.desktopBridgeUrl) {
        const apiKeyHint = await resolveApiKey().catch(() => undefined)
        const comfyKeyHint = await resolveComfyApiKey().catch(() => undefined)
        const bridgedRes = await callDesktopBridge(
          rawArgs.desktopBridgeUrl,
          '/api/bridge/v1/universal-providers/invoke',
          {
            providerId,
            modelId,
            input: bridgedInput,
            ...(expectedModality ? { expectedModality } : {}),
            outputDir: resolvedOutputDir,
            ...(rawArgs.projectDir !== undefined ? { projectDir: rawArgs.projectDir } : {}),
            projectId,
            ...(rawArgs.requirePerCallApproval !== undefined
              ? { requirePerCallApproval: Boolean(rawArgs.requirePerCallApproval) }
              : {}),
            ...(rawArgs.permissionMode !== undefined ? { permissionMode: rawArgs.permissionMode } : {}),
            approvalToken: typeof rawArgs.approvalToken === 'string' ? rawArgs.approvalToken.trim() : rawArgs.approvalToken,
            maxBudgetCeilingUsd: rawArgs.maxBudgetCeilingUsd,
            ...(validatedRegisterAsAsset ? { registerAsAsset: validatedRegisterAsAsset } : {}),
            ...(validatedPlaceOnTrack ? { placeOnTrack: validatedPlaceOnTrack } : {})
          },
          [apiKeyHint, comfyKeyHint]
        )
        return scrubProviderValue(bridgedRes, [apiKeyHint, comfyKeyHint])
      }

      if (providerId === 'comfyui') {
        const baseNode = modelId.includes(':') ? modelId.split(':')[0] : modelId
        if (FORBIDDEN_PROTO_KEYS.has(modelId) || FORBIDDEN_PROTO_KEYS.has(baseNode)) {
          throw new UniversalProviderError('INVALID_MODEL_ID', `Forbidden comfyui modelId "${modelId}"`, 400)
        }
        const base = assertComfyUiAuthorizedUrl(comfyUiBaseUrl, { allowedLocalHosts: allowedComfyLocalHosts })
        const comfyOrigin = new URL(base).origin
        const comfyKey = await resolveComfyApiKey().catch(() => undefined)
        const comfyValidator = (u) =>
          assertComfyUiAuthorizedUrl(u, {
            configuredOrigin: comfyOrigin,
            allowedLocalHosts: allowedComfyLocalHosts
          })
        try {
          const promptRes = await sendValidatedRequest({
            method: 'POST',
            url: `${base}/prompt`,
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              ...(comfyKey ? { Authorization: `Bearer ${comfyKey}` } : {})
            },
            body: JSON.stringify({ prompt: { '1': { class_type: modelId, inputs: bridgedInput } } }),
            validator: comfyValidator,
            rejectRedirects: true
          })
          if (!promptRes.ok || !promptRes.bodyText) {
            throw new UniversalProviderError('COMFYUI_HTTP_ERROR', `ComfyUI /prompt failed (HTTP ${promptRes.status})`, 502)
          }
          const { prompt_id: promptId } = JSON.parse(promptRes.bodyText)
          let historyPayload = null
          for (let attempt = 0; attempt < 20; attempt += 1) {
            const histRes = await sendValidatedRequest({
              method: 'GET',
              url: `${base}/history/${encodeURIComponent(String(promptId))}`,
              headers: {
                Accept: 'application/json',
                ...(comfyKey ? { Authorization: `Bearer ${comfyKey}` } : {})
              },
              validator: comfyValidator,
              rejectRedirects: true
            })
            if (histRes.ok && histRes.bodyText) {
              const parsed = JSON.parse(histRes.bodyText)
              if (
                parsed &&
                Object.prototype.hasOwnProperty.call(parsed, String(promptId)) &&
                isPlainObjectStrict(parsed[promptId]?.outputs)
              ) {
                historyPayload = parsed[promptId]
                break
              }
            }
            await sleep(250)
          }
          if (!historyPayload) {
            throw new UniversalProviderError('COMFYUI_TIMEOUT', 'ComfyUI execution timed out', 504)
          }
          const assets = []
          for (const nodeOut of Object.values(historyPayload.outputs)) {
            for (const img of nodeOut?.images ?? []) {
              const q = `filename=${encodeURIComponent(img.filename)}&subfolder=${encodeURIComponent(img.subfolder || '')}&type=${encodeURIComponent(img.type || 'output')}`
              const dlRes = await sendValidatedRequest({
                method: 'GET',
                url: `${base}/view?${q}`,
                headers: {
                  ...(comfyKey ? { Authorization: `Bearer ${comfyKey}` } : {})
                },
                validator: comfyValidator,
                rejectRedirects: true
              })
              const bytes = dlRes.bodyBytes ?? Buffer.from(dlRes.bodyText || '', 'utf8')
              const mimeType = getHeaderCI(dlRes.headers, 'content-type') || 'image/png'
              const kind = inferAssetKind(mimeType, img.filename)
              const written = writeManagedAssetAtomically({
                outputDir: resolvedOutputDir,
                baseNameHint: modelId,
                bytes,
                mimeType,
                kind
              })
              assets.push({ kind, ...written, mimeType })
            }
          }
          if (assets.length === 0) {
            throw new UniversalProviderError('COMFYUI_MEDIA_MISSING', 'ComfyUI produced no output media', 502)
          }
          assetCache.set(providerId, modelId, guard.inputSha256, { assets, primaryAsset: assets[0] })
          const assetInjection = buildAssetInjectionSummary(assetPlan, resolvedLocalAssets, bridgedInput)
          const comfyRes = {
            ok: true,
            statusCode: 200,
            providerId,
            modelId,
            cacheHit: false,
            assets,
            primaryAsset: assets[0],
            estimatedCostUsd: 0,
            actualCostUsd: 0,
            ...(assetInjection ? { assetInjection } : {})
          }
          return await runFinalizeWithScrubbedCatch(
            {
              result: comfyRes,
              validatedRegisterAsAsset,
              validatedPlaceOnTrack,
              rawArgs,
              effectiveProjectDir,
              resolvedOutputDir,
              projectFilePath,
              providerId,
              modelId
            },
            [comfyKey]
          )
        } catch (err) {
          rethrowScrubbedProviderError(err, [comfyKey], 'COMFYUI_HTTP_ERROR', 502)
        }
      }

      // fal.ai control-plane submit -> poll -> download from *.fal.media
      const apiKey = await resolveApiKey()
      if (!apiKey) {
        throw new UniversalProviderError('MISSING_FAL_KEY', '未配置 fal API 密钥，无法调用远程队列。', 401)
      }

      try {
        const submitUrl = `${FAL_QUEUE_BASE_URL}/${modelId}`
        const submitRes = await sendValidatedRequest({
          method: 'POST',
          url: submitUrl,
          headers: {
            Authorization: `Key ${apiKey}`,
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(bridgedInput),
          validator: assertFalControlPlaneUrl
        })
        if (submitRes.status === 401 || submitRes.status === 403) {
          throw new UniversalProviderError('FAL_AUTH_INVALID', `fal API 鉴权失败 (HTTP ${submitRes.status})`, submitRes.status)
        }
        if (!submitRes.ok || !submitRes.bodyText) {
          throw new UniversalProviderError('FAL_HTTP_ERROR', `fal queue submit failed (HTTP ${submitRes.status})`, 502)
        }
        const submitJson = JSON.parse(submitRes.bodyText)
        const requestId = String(submitJson.request_id || '')
        const baseAppId = resolveFalQueueBaseAppId(modelId)
        const statusUrl = assertFalControlPlaneUrl(
          submitJson.status_url || `${FAL_QUEUE_BASE_URL}/${baseAppId}/requests/${encodeURIComponent(requestId)}/status`
        )
        const responseUrl = assertFalControlPlaneUrl(
          submitJson.response_url || `${FAL_QUEUE_BASE_URL}/${baseAppId}/requests/${encodeURIComponent(requestId)}`
        )

        let completed = false
        for (let attempt = 0; attempt < maxPollAttempts; attempt += 1) {
          const pollRes = await sendValidatedRequest({
            method: 'GET',
            url: statusUrl,
            headers: { Authorization: `Key ${apiKey}`, Accept: 'application/json' },
            validator: assertFalControlPlaneUrl
          })
          if (!pollRes.ok || !pollRes.bodyText) {
            throw new UniversalProviderError('FAL_HTTP_ERROR', `fal poll failed (HTTP ${pollRes.status})`, 502)
          }
          const pollJson = JSON.parse(pollRes.bodyText)
          const st = String(pollJson.status || '').toUpperCase()
          if (st === 'COMPLETED') {
            completed = true
            break
          }
          if (st === 'FAILED') {
            throw new UniversalProviderError('FAL_JOB_FAILED', 'fal queue job failed', 502)
          }
          if (st === 'CANCELLED') {
            throw new UniversalProviderError('FAL_JOB_CANCELLED', 'fal queue job cancelled', 422)
          }
          const backoff = DEFAULT_POLL_BACKOFF_MS[Math.min(attempt, DEFAULT_POLL_BACKOFF_MS.length - 1)]
          await sleep(backoff)
        }
        if (!completed) {
          throw new UniversalProviderError('FAL_TIMEOUT', 'fal queue job polling timed out', 504)
        }

        const resultRes = await sendValidatedRequest({
          method: 'GET',
          url: responseUrl,
          headers: { Authorization: `Key ${apiKey}`, Accept: 'application/json' },
          validator: assertFalControlPlaneUrl
        })
        if (!resultRes.ok || !resultRes.bodyText) {
          throw new UniversalProviderError('FAL_HTTP_ERROR', `fal result fetch failed (HTTP ${resultRes.status})`, 502)
        }
        const responsePayload = JSON.parse(resultRes.bodyText)
        const candidates = extractAllMediaCandidates(responsePayload)
        if (candidates.length === 0) {
          throw new UniversalProviderError('FAL_MEDIA_MISSING', 'fal result payload contained no downloadable media URL', 502)
        }

        const assets = []
        for (let i = 0; i < candidates.length; i += 1) {
          const cand = candidates[i]
          const dlRes = await sendValidatedRequest({
            method: 'GET',
            url: cand.url,
            headers: { Accept: '*/*' },
            validator: assertFalMediaDownloadUrl
          })
          if (!dlRes.ok) {
            throw new UniversalProviderError('FAL_HTTP_ERROR', `fal media download failed (HTTP ${dlRes.status})`, 502)
          }
          const bytes = dlRes.bodyBytes ?? Buffer.from(dlRes.bodyText || '', 'utf8')
          if (bytes.byteLength > DEFAULT_MAX_MEDIA_DOWNLOAD_BYTES) {
            throw new UniversalProviderError('FAL_MEDIA_TOO_LARGE', 'Downloaded media exceeds 50 MiB limit', 502)
          }
          const headerMime = getHeaderCI(dlRes.headers, 'content-type')
          const mimeType =
            headerMime && headerMime !== 'application/octet-stream' ? headerMime : cand.mimeType
          const kind = inferAssetKind(mimeType, cand.url)
          const written = writeManagedAssetAtomically({
            outputDir: resolvedOutputDir,
            baseNameHint: `${modelId.split('/').pop() || 'fal'}-${i + 1}`,
            bytes,
            mimeType,
            kind
          })
          assets.push({
            kind,
            localPath: written.localPath,
            mimeType,
            sizeBytes: written.sizeBytes,
            sha256: written.sha256,
            sourceUrl: cand.url
          })
        }

        const primaryAsset = assets[0]
        if (expectedModality === '3d' && primaryAsset.kind !== '3d_glb') {
          throw new UniversalProviderError(
            'INVALID_GLB_ASSET',
            `Expected 3d_glb asset for expectedModality="3d", received "${primaryAsset.kind}"`,
            502
          )
        }
        assetCache.set(providerId, modelId, guard.inputSha256, { assets, primaryAsset })
        const actualCostUsd = guard.pricingUnknown ? guard.approvedCeilingUsd : guard.estimatedCostUsd
        try {
          if (actualCostUsd > 0 && typeof options.recordCostLedgerEntry === 'function') {
            await options.recordCostLedgerEntry({
              entryId: `led_univ_${randomBytes(6).toString('hex')}`,
              planId: `univ_${providerId}_${Date.now()}`,
              stepId: modelId,
              providerId,
              estimatedCostUsd: guard.estimatedCostUsd,
              actualCostUsd,
              approvedBy: normalizedApprovalToken ? 'human_manual' : 'auto_within_budget_cap',
              createdAtIso: new Date(now()).toISOString()
            })
          }
        } finally {
          setCallReservation(0)
        }
        const assetInjection = buildAssetInjectionSummary(assetPlan, resolvedLocalAssets, bridgedInput)
        const falRes = {
          ok: true,
          statusCode: 200,
          providerId,
          modelId,
          cacheHit: false,
          assets,
          primaryAsset,
          estimatedCostUsd: guard.estimatedCostUsd,
          actualCostUsd,
          requestId,
          outputPayload: scrubProviderValue(responsePayload, [apiKey]),
          ...(assetInjection ? { assetInjection } : {})
        }
        return await runFinalizeWithScrubbedCatch(
          {
            result: falRes,
            validatedRegisterAsAsset,
            validatedPlaceOnTrack,
            rawArgs,
            effectiveProjectDir,
            resolvedOutputDir,
            projectFilePath,
            providerId,
            modelId
          },
          [apiKey]
        )
      } catch (err) {
        if (err instanceof UniversalProviderError) {
          return err.toPayload([apiKey])
        }
        return {
          ok: false,
          statusCode: 502,
          code: 'FAL_INVOKE_ERROR',
          messageZh: scrubProviderSecrets(err instanceof Error ? err.message : String(err), [apiKey])
        }
      }
    } finally {
      claimedToken?.release()
      setCallReservation(0)
    }
  }

  return {
    searchProviderModels,
    getProviderModelSchema,
    invokeProviderModel,
    approveBudget,
    rejectDecision,
    getDecisionStatus,
    getPendingSpendUsd,
    tokenManager,
    schemaCache,
    assetCache
  }
}
