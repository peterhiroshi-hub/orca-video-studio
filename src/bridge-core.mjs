// Shared pure reducer & validator core for `ovs.bridge.v1`.
// Used directly by BOTH `src/mcp-server.mjs` (Node ESM) and `src/bridge-contract.ts`
// (re-exported to `src/worker.ts` and `src/panel.tsx`) — zero duplicated domain logic,
// and zero network/filesystem imports so sandboxed `panel.tsx` stays completely clean.

import { createBlankStudioProject } from './editor/vendor/core-schema.js'

export const OVS_BRIDGE_SCHEMA_VERSION = 'ovs.bridge.v1'
export const OVS_CORE_SCHEMA_VERSION = '1.0.0'
export const OVS_BRIDGE_PROTOCOL_VERSION = '1.0.0'
export const OVS_BRIDGE_PROTOCOL_VERSION_V1_1 = '1.1.0'
export const OVS_BRIDGE_PROTOCOL_VERSION_V1_2 = '1.2.0'
export const SUPPORTED_BRIDGE_PROTOCOL_VERSIONS = ['1.0.0', '1.1.0', '1.2.0']
export const OVS_STORAGE_KEY = 'ovs.studioState.v1'
export const DEFAULT_WORKBENCH_URL = 'http://127.0.0.1:5178'
export const DEFAULT_FPS = 24

export const AI_MODEL_IDS = ['veo', 'kling', 'runway', 'flux', 'comfyui']
export const PROVIDER_IDS = ['veo', 'kling', 'runway', 'flux', 'comfyui', 'mock']
export const ASSET_LOCK_KINDS = ['character', 'product', 'scene', 'brand_style']
export const CONNECTOR_TIERS = ['builtin_baseline', 'external_enhanced']
export const LIP_SYNC_MODES = ['none', 'builtin_vad', 'external_phoneme']
export const BOT_PATCH_MODES = ['propose_only', 'human_confirmed_apply']
export const BOT_TIMELINE_EDIT_ACTIONS = [
  'replace_clip',
  'trim_clip',
  'snap_to_beats',
  'upsert_subtitle',
  'apply_ae_template'
]
export const GITHUB_BOT_ACTION_KINDS = [
  'connect_repo',
  'init_backup',
  'commit_version',
  'create_variant_branch',
  'open_review_pr',
  'inspect_binding'
]

export const EXTERNAL_CONNECTOR_CATALOG = [
  {
    connectorId: 'builtin-story-engine',
    displayName: 'Built-in Story & Rough-Cut Engine',
    capability: 'video_generation',
    tier: 'builtin_baseline',
    headlessOnly: true,
    fallbackConnectorId: null
  },
  {
    connectorId: 'builtin-asset-lock',
    displayName: 'Built-in Asset Consistency Lock',
    capability: 'asset_consistency',
    tier: 'builtin_baseline',
    headlessOnly: true,
    fallbackConnectorId: null
  },
  {
    connectorId: 'builtin-voice-synth',
    displayName: 'Built-in Voice & BGM Baseline',
    capability: 'voice_bgm',
    tier: 'builtin_baseline',
    headlessOnly: true,
    fallbackConnectorId: null
  },
  {
    connectorId: 'builtin-av-sync',
    displayName: 'Built-in Beat & AV Sync Engine',
    capability: 'av_sync',
    tier: 'builtin_baseline',
    headlessOnly: true,
    fallbackConnectorId: null
  },
  {
    connectorId: 'veo-studio',
    displayName: 'Google Veo Studio Connector',
    capability: 'video_generation',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-story-engine'
  },
  {
    connectorId: 'kling-pro',
    displayName: 'Kling Pro Video Connector',
    capability: 'video_generation',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-story-engine'
  },
  {
    connectorId: 'runway-gen',
    displayName: 'Runway Gen Video Connector',
    capability: 'video_generation',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-story-engine'
  },
  {
    connectorId: 'elevenlabs-tts',
    displayName: 'ElevenLabs Voice Cloning Connector',
    capability: 'voice_bgm',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-voice-synth'
  },
  {
    connectorId: 'heygen-lipsync',
    displayName: 'HeyGen Phoneme Lip-Sync Connector',
    capability: 'av_sync',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-av-sync'
  },
  {
    connectorId: 'suno-bgm',
    displayName: 'Suno Commercial BGM Connector',
    capability: 'voice_bgm',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-voice-synth'
  },
  {
    connectorId: 'comfyui-headless',
    displayName: 'ComfyUI Headless Batch Runner',
    capability: 'asset_consistency',
    tier: 'external_enhanced',
    headlessOnly: true,
    fallbackConnectorId: 'builtin-asset-lock'
  }
]

const SENSITIVE_KEY_PATTERN =
  /(api[_-]?key|fal[_-]?key|ovs[_-]?fal[_-]?key|comfyui[_-]?api[_-]?key|token|secret|password|passwd|auth|authorization|bearer|cookie|credential|private[_-]?key)/i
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
const SENSITIVE_VALUE_PATTERN =
  /(?<![A-Za-z0-9_])(Authorization\s*:\s*(?:Key|Bearer|Basic|Token|ApiKey)\s+\S+|Bearer\s+\S+|fal_[A-Za-z0-9._:-]{4,}|sk-[A-Za-z0-9_-]{6,}|gh[pousr]_[A-Za-z0-9_]{10,}|github_pat_[A-Za-z0-9_]{10,})/gi
const SENSITIVE_KEY_HEADER_PATTERN = /(?<![A-Za-z0-9])Key\s+\S+/g
const SENSITIVE_ASSIGNMENT_PATTERN =
  /\b((?:api[_-]?key|fal[_-]?key|ovs[_-]?fal[_-]?key|comfyui[_-]?api[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|token|secret|password|passwd|authorization|cookie|credential|private[_-]?key)\s*[:=]\s*)(?!\[REDACTED\]|Digest\s+\[REDACTED\])("[^"\r\n]*"|'[^'\r\n]*'|[^\s,;'"`)}>\]]+)/gi

function getConfiguredSecretEnvValues() {
  const env =
    typeof globalThis !== 'undefined' &&
    globalThis &&
    typeof globalThis.process === 'object' &&
    globalThis.process &&
    typeof globalThis.process.env === 'object' &&
    globalThis.process.env
      ? globalThis.process.env
      : null
  if (!env) return []
  const values = []
  for (const [k, v] of Object.entries(env)) {
    if (!SENSITIVE_KEY_PATTERN.test(k)) continue
    if (typeof v !== 'string') continue
    const trimmed = v.trim()
    if (trimmed.length < 6) continue
    const lower = trimmed.toLowerCase()
    if (lower === 'true' || lower === 'false' || lower === 'enabled' || lower === 'disabled') {
      continue
    }
    values.push(trimmed)
  }
  values.sort((a, b) => b.length - a.length)
  return values
}

export function redactSensitiveText(text) {
  if (typeof text !== 'string') return ''
  let redacted = redactAuthorizationDigestHeaders(text)
    .replace(SENSITIVE_VALUE_PATTERN, '[REDACTED]')
    .replace(SENSITIVE_KEY_HEADER_PATTERN, 'Key [REDACTED]')
    .replace(SENSITIVE_ASSIGNMENT_PATTERN, '$1[REDACTED]')
  const envSecrets = getConfiguredSecretEnvValues()
  for (const secret of envSecrets) {
    if (redacted.includes(secret)) {
      redacted = redacted.split(secret).join('[REDACTED]')
    }
  }
  return redacted
}

export function formatUntrustedValue(value) {
  if (typeof value === 'string') return redactSensitiveText(value)
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  try {
    return Object.prototype.toString.call(value)
  } catch {
    return typeof value
  }
}

export const BRIDGE_ERROR_CODES = [
  'REVISION_CONFLICT',
  'ANCHOR_KIND_MISMATCH',
  'UNAUTHORIZED_APPLY',
  'INVARIANT_VIOLATION',
  'UNSUPPORTED_PROTOCOL_VERSION',
  'UPSTREAM_ERROR',
  'SANDBOX_VIOLATION'
]

export const BRIDGE_ACTORS = ['human-workbench', 'orca-plugin']
export const LOCKED_HOST_ACTOR = 'orca-plugin'
export const BRIDGE_APPLY_MODES = ['propose_only', 'commit']
export const EXPORT_FORMATS = ['otio', 'fcpxml', 'edl', 'mp4']

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '[::1]'])

export const AI_MODEL_CATALOG = {
  veo: {
    id: 'veo',
    label: 'Veo',
    provider: 'Google DeepMind',
    baseLatencyMs: 3100,
    baseScore: 0.94,
    defaultDurationSec: 4,
    styleHint: 'cinematic dolly-in, high specular fidelity'
  },
  kling: {
    id: 'kling',
    label: 'Kling',
    provider: 'Kuaishou',
    baseLatencyMs: 2720,
    baseScore: 0.91,
    defaultDurationSec: 4,
    styleHint: 'dynamic camera orbit, crisp rim lighting'
  },
  runway: {
    id: 'runway',
    label: 'Runway',
    provider: 'Runway Gen',
    baseLatencyMs: 2480,
    baseScore: 0.89,
    defaultDurationSec: 4,
    styleHint: 'clean editorial motion, balanced contrast'
  },
  flux: {
    id: 'flux',
    label: 'Flux',
    provider: 'Black Forest Labs',
    baseLatencyMs: 1450,
    baseScore: 0.9,
    defaultDurationSec: 3,
    styleHint: 'high-detail keyframe still / subtle Ken Burns'
  },
  comfyui: {
    id: 'comfyui',
    label: 'ComfyUI',
    provider: 'Local Workflow',
    baseLatencyMs: 3650,
    baseScore: 0.88,
    defaultDurationSec: 4,
    styleHint: 'custom node graph pass, reproducible seed'
  }
}

export const GRADE_PRESET_IDS = ['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast']

export const GRADE_PRESET_CATALOG = {
  rec709: {
    id: 'rec709',
    label: 'Rec.709',
    lutName: 'Neutral_Rec709_v1.cube',
    defaultIntensity: 1.0,
    description: 'Broadcast neutral baseline'
  },
  teal_orange: {
    id: 'teal_orange',
    label: 'Teal & Orange',
    lutName: 'Cinema_TealOrange_33.cube',
    defaultIntensity: 0.8,
    description: 'Commercial warm skin / cool shadow split'
  },
  kodak_2383: {
    id: 'kodak_2383',
    label: 'Film Kodak 2383',
    lutName: 'Kodak_2383_D65_Print.cube',
    defaultIntensity: 0.85,
    description: 'Rich print-film rolloff and deep blacks'
  },
  bw_contrast: {
    id: 'bw_contrast',
    label: 'B&W Contrast',
    lutName: 'Monochrome_HighContrast.cube',
    defaultIntensity: 0.95,
    description: 'Crisp editorial monochrome'
  }
}

export const TRACK_IDS = ['V1', 'V2', 'A1', 'S1']

const VALID_TAKE_STATUSES = new Set(['ready', 'promoted', 'discarded'])
const VALID_TRACK_KINDS = new Set(['Video', 'Audio', 'Subtitle'])

let epochCounter = 0

export function generateUniqueEpoch() {
  epochCounter += 1
  let randomPart = ''
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    randomPart = globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 8)
  } else {
    randomPart = Math.floor(Math.random() * 0xffffffff)
      .toString(16)
      .padStart(8, '0')
  }
  return `ep${epochCounter}_${randomPart}`
}

export function isBridgeErrorCode(value) {
  return typeof value === 'string' && BRIDGE_ERROR_CODES.includes(value)
}

export function isSafeRevision(value) {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value < Number.MAX_SAFE_INTEGER
  )
}

export function isNormalizedScore(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1
}

export function isLoopbackWorkbenchUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'http:' && LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())
  } catch {
    return false
  }
}

export class BridgeContractError extends Error {
  constructor(code, message, details = {}) {
    const safeMessage = redactSensitiveText(formatUntrustedValue(message))
    super(safeMessage)
    this.name = 'BridgeContractError'
    this.code = isBridgeErrorCode(code) ? code : 'INVARIANT_VIOLATION'
    this.statusCode =
      typeof details.statusCode === 'number'
        ? details.statusCode
        : this.code === 'UNAUTHORIZED_APPLY'
          ? 403
          : undefined
    this.committed =
      this.code === 'UNAUTHORIZED_APPLY'
        ? false
        : typeof details.committed === 'boolean'
          ? details.committed
          : undefined
    this.currentRevision =
      typeof details.currentRevision === 'number' ? details.currentRevision : undefined
    this.expectedRevision =
      typeof details.expectedRevision === 'number' ? details.expectedRevision : undefined
    this.reason =
      typeof details.reason === 'string'
        ? redactSensitiveText(details.reason)
        : details.reason !== undefined
          ? redactSensitiveValue(details.reason)
          : undefined
    this.existingClipId =
      typeof details.existingClipId === 'string'
        ? redactSensitiveText(details.existingClipId)
        : details.existingClipId
    this.upstreamStatus =
      typeof details.upstreamStatus === 'number' ? details.upstreamStatus : undefined
  }

  toPayload() {
    return redactSensitiveValue({
      ok: false,
      ...(this.statusCode !== undefined ? { statusCode: this.statusCode } : {}),
      code: this.code,
      ...(this.committed !== undefined ? { committed: this.committed } : {}),
      message: redactSensitiveText(this.message),
      ...(this.currentRevision !== undefined ? { currentRevision: this.currentRevision } : {}),
      ...(this.expectedRevision !== undefined ? { expectedRevision: this.expectedRevision } : {}),
      ...(this.reason !== undefined ? { reason: this.reason } : {}),
      ...(this.existingClipId !== undefined ? { existingClipId: this.existingClipId } : {}),
      ...(this.upstreamStatus !== undefined ? { upstreamStatus: this.upstreamStatus } : {})
    })
  }
}

export function assertSafeRevision(value, fieldName = 'expectedRevision') {
  if (!isSafeRevision(value)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `${fieldName} must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER.`
    )
  }
}

function assertNextSafeRevision(currentRevision) {
  if (!isSafeRevision(currentRevision) || !isSafeRevision(currentRevision + 1)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Cannot increment revision ${formatUntrustedValue(currentRevision)}: next revision must remain strictly below Number.MAX_SAFE_INTEGER.`
    )
  }
}

export function assertProtocolVersion(input) {
  if (!input || typeof input !== 'object') return
  if (input.schemaVersion !== undefined && input.schemaVersion !== OVS_BRIDGE_SCHEMA_VERSION) {
    throw new BridgeContractError(
      'UNSUPPORTED_PROTOCOL_VERSION',
      `Unsupported schemaVersion "${formatUntrustedValue(input.schemaVersion)}". Expected "${OVS_BRIDGE_SCHEMA_VERSION}".`
    )
  }
  if (
    input.bridgeProtocolVersion !== undefined &&
    !SUPPORTED_BRIDGE_PROTOCOL_VERSIONS.includes(input.bridgeProtocolVersion)
  ) {
    throw new BridgeContractError(
      'UNSUPPORTED_PROTOCOL_VERSION',
      `Unsupported bridgeProtocolVersion "${formatUntrustedValue(input.bridgeProtocolVersion)}". Expected one of: ${SUPPORTED_BRIDGE_PROTOCOL_VERSIONS.join(', ')}.`
    )
  }
}

export function assertLockedHostActor(input, options = {}) {
  const trustedHostActor =
    options?.trustedHostActor === 'human-workbench' ? 'human-workbench' : undefined
  const hostActor = trustedHostActor ?? LOCKED_HOST_ACTOR
  const surface =
    typeof options?.surface === 'string' && options.surface.trim()
      ? options.surface.trim()
      : 'Bridge'

  if (input && typeof input === 'object' && input.actor !== undefined) {
    if (trustedHostActor === 'human-workbench') {
      if (typeof input.actor !== 'string' || !BRIDGE_ACTORS.includes(input.actor)) {
        throw new BridgeContractError(
          'UNAUTHORIZED_APPLY',
          `${surface} callers cannot impersonate actor "${formatUntrustedValue(input.actor)}"; host actor is locked to "${hostActor}".`,
          { committed: false, reason: 'actor_impersonation' }
        )
      }
      return input.actor
    }

    if (input.actor !== LOCKED_HOST_ACTOR) {
      throw new BridgeContractError(
        'UNAUTHORIZED_APPLY',
        `${surface} callers cannot impersonate actor "${formatUntrustedValue(input.actor)}"; host actor is locked to "${LOCKED_HOST_ACTOR}".`,
        { committed: false, reason: 'actor_impersonation' }
      )
    }
    return LOCKED_HOST_ACTOR
  }

  return hostActor
}

export function resolveActorAndApplyMode(input, options = {}) {
  const trustedHostActor =
    options?.trustedHostActor === 'human-workbench' ? 'human-workbench' : undefined
  const defaultApplyMode =
    options?.defaultApplyMode ?? options?.applyMode ?? 'propose_only'
  const actor = assertLockedHostActor(input, {
    trustedHostActor,
    surface: options?.surface ?? 'Bridge'
  })
  const applyMode = input?.applyMode === undefined ? defaultApplyMode : input.applyMode

  const PRIVILEGED_APPLY_MODES = ['commit', 'human_confirmed_apply', 'apply', 'direct_apply']
  if (
    actor === 'orca-plugin' &&
    typeof applyMode === 'string' &&
    PRIVILEGED_APPLY_MODES.includes(applyMode)
  ) {
    throw new BridgeContractError(
      'UNAUTHORIZED_APPLY',
      `Actor "orca-plugin" cannot directly commit or apply state mutations with applyMode="${formatUntrustedValue(applyMode)}"; use applyMode="propose_only".`,
      { committed: false, statusCode: 403, reason: 'unauthorized_apply' }
    )
  }

  if (typeof applyMode !== 'string' || !BRIDGE_APPLY_MODES.includes(applyMode)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported applyMode "${formatUntrustedValue(applyMode)}". Allowed: ${BRIDGE_APPLY_MODES.join(', ')}.`,
      { committed: false, reason: 'invalid_apply_mode' }
    )
  }
  return { actor, applyMode }
}

export function isAiModelId(value) {
  return typeof value === 'string' && AI_MODEL_IDS.includes(value)
}

export function isProviderId(value) {
  return typeof value === 'string' && PROVIDER_IDS.includes(value)
}

export function isGradePresetId(value) {
  return typeof value === 'string' && GRADE_PRESET_IDS.includes(value)
}

export function parsePreferredModels(raw) {
  if (typeof raw !== 'string') {
    return ['veo', 'kling', 'runway']
  }
  const seen = new Set()
  const parsed = []
  for (const part of raw.split(',')) {
    const normalized = part.trim().toLowerCase()
    if (isAiModelId(normalized) && !seen.has(normalized)) {
      seen.add(normalized)
      parsed.push(normalized)
    }
  }
  return parsed.length > 0 ? parsed : ['veo', 'kling', 'runway']
}

function deterministicHash(seedText) {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function clampFps(fps) {
  if (typeof fps !== 'number' || !Number.isFinite(fps)) return DEFAULT_FPS
  const rounded = Math.round(fps)
  return Math.min(120, Math.max(12, rounded))
}

function clampIntensity(value, fallback) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.round(Math.min(1, Math.max(0, value)) * 100) / 100
}

function nonNegativeInt(value, fallback = 0) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return fallback
  return Math.trunc(value)
}

function createRationalTime(value, rate) {
  const safeRate = typeof rate === 'number' && Number.isFinite(rate) && rate > 0 ? rate : DEFAULT_FPS
  const safeValue =
    typeof value === 'number' && Number.isFinite(value) ? Math.trunc(value) : 0
  return { value: safeValue, rate: safeRate }
}

function createSavedClipAnchor(clip, fps) {
  const rate = clampFps(fps)
  return {
    anchorKind: 'saved_clip',
    trackId: clip.trackId,
    clipId: clip.clipId,
    timelineRange: {
      startTime: createRationalTime(Math.round(clip.startSec * rate), rate),
      duration: createRationalTime(Math.max(0, Math.round(clip.durationSec * rate)), rate)
    }
  }
}

function buildActiveTakesMap(tracks) {
  const activeTakes = {}
  for (const track of tracks) {
    for (const clip of track.clips) {
      activeTakes[clip.clipId] = clip.sourceTakeId ?? null
    }
  }
  return activeTakes
}

function isValidRationalTime(rt) {
  return Boolean(
    rt &&
      typeof rt === 'object' &&
      typeof rt.value === 'number' &&
      Number.isSafeInteger(rt.value) &&
      typeof rt.rate === 'number' &&
      Number.isFinite(rt.rate) &&
      rt.rate > 0
  )
}

function isValidTimeRange(tr) {
  return Boolean(
    tr &&
      typeof tr === 'object' &&
      isValidRationalTime(tr.startTime) &&
      isValidRationalTime(tr.duration) &&
      tr.duration.value >= 0
  )
}

function isValidSelectionAnchor(anchor) {
  if (anchor === null) return true
  if (!anchor || typeof anchor !== 'object') return false
  if (anchor.anchorKind === 'saved_clip') {
    return (
      typeof anchor.trackId === 'string' &&
      anchor.trackId.length > 0 &&
      typeof anchor.clipId === 'string' &&
      anchor.clipId.length > 0 &&
      isValidTimeRange(anchor.timelineRange)
    )
  }
  if (anchor.anchorKind === 'saved_range') {
    return (
      typeof anchor.trackId === 'string' &&
      anchor.trackId.length > 0 &&
      isValidTimeRange(anchor.timelineRange)
    )
  }
  if (anchor.anchorKind === 'candidate_take') {
    return (
      typeof anchor.batchId === 'string' &&
      anchor.batchId.length > 0 &&
      typeof anchor.variantId === 'string' &&
      anchor.variantId.length > 0 &&
      typeof anchor.takeId === 'string' &&
      anchor.takeId.length > 0
    )
  }
  return false
}

/**
 * Strictly validates candidate takes returned by a live `video-studio-core` bridge response.
 * Throws `BridgeContractError('INVARIANT_VIOLATION', ...)` on any missing or malformed field.
 */
export function validateRemoteTakes(rawTakes, batchId, projectId = 'proj_live') {
  if (!Array.isArray(rawTakes) || rawTakes.length === 0) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'Malformed live bridge response: takes must be a non-empty array.',
      { reason: 'malformed_bridge_takes' }
    )
  }

  const seenIds = new Set()
  return rawTakes.map((item, idx) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take at index ${idx}: expected object.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const takeId = typeof item.takeId === 'string' ? item.takeId.trim() : ''
    if (!takeId) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take at index ${idx}: takeId must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }
    if (seenIds.has(takeId)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take at index ${idx}: duplicate takeId "${takeId}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }
    seenIds.add(takeId)

    const rawModel = typeof item.model === 'string' ? item.model.trim().toLowerCase() : ''
    const model = rawModel === 'mock' ? 'comfyui' : rawModel
    if (!isAiModelId(model)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": invalid model "${formatUntrustedValue(item.model)}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const rawProvider =
      item.providerId === undefined
        ? model
        : typeof item.providerId === 'string'
          ? item.providerId.trim().toLowerCase()
          : ''
    if (!isProviderId(rawProvider)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": invalid providerId "${formatUntrustedValue(item.providerId)}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const variantId =
      item.variantId === undefined
        ? `var_${takeId}`
        : typeof item.variantId === 'string' && item.variantId.trim()
          ? item.variantId.trim()
          : ''
    if (!variantId) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": variantId must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const status = typeof item.status === 'string' ? item.status : ''
    if (!VALID_TAKE_STATUSES.has(status)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": invalid status "${formatUntrustedValue(item.status)}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const prompt = typeof item.prompt === 'string' ? item.prompt.trim() : ''
    if (!prompt) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": prompt must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (
      typeof item.durationSec !== 'number' ||
      !Number.isFinite(item.durationSec) ||
      item.durationSec <= 0 ||
      item.durationSec > 30
    ) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": durationSec must be a finite number in (0, 30].`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (!isNormalizedScore(item.score)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": score must be a finite number in [0, 1].`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (
      typeof item.latencyMs !== 'number' ||
      !Number.isFinite(item.latencyMs) ||
      item.latencyMs < 0
    ) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": latencyMs must be a non-negative finite number.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (typeof item.seed !== 'number' || !Number.isInteger(item.seed)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": seed must be an integer.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const previewSummary =
      typeof item.previewSummary === 'string' ? item.previewSummary.trim() : ''
    if (!previewSummary) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": previewSummary must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const promotedClipId =
      item.promotedClipId === undefined || item.promotedClipId === null
        ? null
        : typeof item.promotedClipId === 'string' && item.promotedClipId.trim()
          ? item.promotedClipId.trim()
          : null

    if (status === 'promoted' && !promotedClipId) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Malformed live bridge take "${takeId}": promoted take must specify promotedClipId.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const modelName =
      typeof item.modelName === 'string' && item.modelName.trim()
        ? item.modelName.trim()
        : AI_MODEL_CATALOG[model].label

    const assetUri =
      typeof item.assetUri === 'string' && item.assetUri.trim()
        ? item.assetUri.trim()
        : `ovs://projects/${projectId}/takes/${takeId}.mp4`

    return {
      entityKind: 'candidate_take',
      batchId,
      takeId,
      variantId,
      providerId: rawProvider,
      model,
      modelName,
      prompt,
      status,
      durationSec: Math.round(item.durationSec * 10) / 10,
      score: Math.round(item.score * 1000) / 1000,
      latencyMs: item.latencyMs,
      seed: item.seed,
      previewSummary,
      promotedClipId,
      assetUri
    }
  })
}

export function createDefaultTrialProject(options = {}) {
  const fps = clampFps(options.fps)
  const projectEpoch = options.projectEpoch?.trim() || generateUniqueEpoch()
  const projectId =
    options.projectId?.trim() || `proj_ai_product_launch_15s_${projectEpoch}`

  const v1Clips = [
    {
      entityKind: 'saved_clip',
      clipId: 'clip_v1_intro_01',
      trackId: 'V1',
      name: 'Opening Product Silhouette',
      startSec: 0,
      durationSec: 5,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    },
    {
      entityKind: 'saved_clip',
      clipId: 'clip_v1_hero_02',
      trackId: 'V1',
      name: 'Hero Feature Macro',
      startSec: 5,
      durationSec: 6,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    },
    {
      entityKind: 'saved_clip',
      clipId: 'clip_v1_packshot_03',
      trackId: 'V1',
      name: 'End Card Packshot',
      startSec: 11,
      durationSec: 4,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    }
  ]

  const a1Clips = [
    {
      entityKind: 'saved_clip',
      clipId: 'clip_a1_bed_01',
      trackId: 'A1',
      name: 'Synth Pulse Score (15s)',
      startSec: 0,
      durationSec: 15,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    }
  ]

  const s1Clips = [
    {
      entityKind: 'saved_clip',
      clipId: 'clip_s1_hook_01',
      trackId: 'S1',
      name: 'Hook: Cut faster with AI',
      startSec: 1,
      durationSec: 4,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    },
    {
      entityKind: 'saved_clip',
      clipId: 'clip_s1_cta_02',
      trackId: 'S1',
      name: 'CTA: Built in Orca Video Studio',
      startSec: 11,
      durationSec: 4,
      sourceBatchId: null,
      sourceTakeId: null,
      model: null,
      modelName: null,
      gradePreset: 'rec709',
      lutIntensity: 1.0
    }
  ]

  const tracks = [
    {
      id: 'V1',
      trackId: 'V1',
      coreTrackId: 'track-v1',
      name: 'V1 Main',
      kind: 'Video',
      clipIds: v1Clips.map((c) => c.clipId),
      clips: v1Clips
    },
    {
      id: 'V2',
      trackId: 'V2',
      coreTrackId: 'track-v2',
      name: 'V2 Candidates',
      kind: 'Video',
      clipIds: [],
      clips: []
    },
    {
      id: 'A1',
      trackId: 'A1',
      coreTrackId: 'track-a1',
      name: 'A1 Audio',
      kind: 'Audio',
      clipIds: a1Clips.map((c) => c.clipId),
      clips: a1Clips
    },
    {
      id: 'S1',
      trackId: 'S1',
      coreTrackId: 'track-s1',
      name: 'S1 Subtitles',
      kind: 'Subtitle',
      clipIds: s1Clips.map((c) => c.clipId),
      clips: s1Clips
    }
  ]

  return createTrialProjectState({ ...options, fps, projectId, projectEpoch }, {
    name: 'AI Product Launch 15s',
    tracks,
    selectionAnchor: createSavedClipAnchor(v1Clips[0], fps)
  })
}

export function createBlankTrialProject(options = {}) {
  const fps = clampFps(options.fps)
  const project = createBlankStudioProject({ fps })
  const tracks = project.tracks.map((track) => {
    const [trackId, kind] = { video: ['V1', 'Video'], audio: ['A1', 'Audio'], subtitle: ['S1', 'Subtitle'] }[track.kind]
    return {
      id: trackId, trackId, kind, coreTrackId: track.id, name: track.name, clipIds: [], clips: []
    }
  })
  tracks.splice(1, 0, {
    id: 'V2', trackId: 'V2', kind: 'Video', coreTrackId: 'track-v2', name: 'V2',
    clipIds: [], clips: []
  })
  return createTrialProjectState({
    ...options, fps,
    projectId: options.projectId?.trim() || project.id,
    projectEpoch: options.projectEpoch?.trim() || generateUniqueEpoch()
  }, { name: project.name, tracks, selectionAnchor: null })
}

function createTrialProjectState(options, { name, tracks, selectionAnchor }) {
  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const { fps, projectId, projectEpoch } = options
  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
    projectId,
    projectEpoch,
    projectName: name,
    fps,
    revision: 1,
    activeGradePreset: 'rec709',
    bridge: {
      mode: 'standalone',
      workbenchUrl: options.workbenchUrl?.trim() || DEFAULT_WORKBENCH_URL,
      reachable: false,
      lastCheckedAt: now,
      note: options.bridgeNote ?? 'Standalone trial mode (zero external server required)'
    },
    playhead: createRationalTime(0, fps),
    selectionAnchor,
    tracks,
    batches: [],
    assetLocks: [],
    voiceProfiles: [],
    syncAnchors: [],
    activeTakes: buildActiveTakesMap(tracks),
    updatedAt: now
  }
}

export function normalizeStudioState(raw, fallbackOptions = {}) {
  if (
    !raw ||
    typeof raw !== 'object' ||
    raw.schemaVersion !== OVS_BRIDGE_SCHEMA_VERSION ||
    typeof raw.projectId !== 'string' ||
    !raw.projectId.trim() ||
    !isSafeRevision(raw.revision) ||
    !Array.isArray(raw.tracks) ||
    !Array.isArray(raw.batches)
  ) {
    return createBlankTrialProject(fallbackOptions)
  }

  const now = nonNegativeInt(fallbackOptions.now ?? Date.now(), 0)
  const fps = clampFps(raw.fps ?? fallbackOptions.fps)
  const projectEpoch =
    typeof raw.projectEpoch === 'string' && raw.projectEpoch.trim()
      ? raw.projectEpoch.trim()
      : fallbackOptions.projectEpoch?.trim() || generateUniqueEpoch()
  const activeGradePreset = isGradePresetId(raw.activeGradePreset)
    ? raw.activeGradePreset
    : 'rec709'

  const tracks = []
  for (const rawTrack of raw.tracks) {
    if (!rawTrack || typeof rawTrack !== 'object') {
      return createBlankTrialProject(fallbackOptions)
    }
    const trackId =
      typeof rawTrack.trackId === 'string' && rawTrack.trackId.trim()
        ? rawTrack.trackId.trim()
        : typeof rawTrack.id === 'string' && rawTrack.id.trim()
          ? rawTrack.id.trim()
          : ''
    if (!trackId || !VALID_TRACK_KINDS.has(rawTrack.kind) || !Array.isArray(rawTrack.clips)) {
      return createBlankTrialProject(fallbackOptions)
    }
    const clips = []
    for (const rawClip of rawTrack.clips) {
      if (
        !rawClip ||
        typeof rawClip !== 'object' ||
        typeof rawClip.clipId !== 'string' ||
        !rawClip.clipId.trim() ||
        typeof rawClip.name !== 'string' ||
        !rawClip.name.trim() ||
        typeof rawClip.startSec !== 'number' ||
        !Number.isFinite(rawClip.startSec) ||
        rawClip.startSec < 0 ||
        typeof rawClip.durationSec !== 'number' ||
        !Number.isFinite(rawClip.durationSec) ||
        rawClip.durationSec <= 0
      ) {
        return createBlankTrialProject(fallbackOptions)
      }
      const clipModel = isAiModelId(rawClip.model) ? rawClip.model : null
      const clipGrade = isGradePresetId(rawClip.gradePreset) ? rawClip.gradePreset : activeGradePreset
      clips.push({
        entityKind: trackId === 'T1' && rawClip.entityKind === 'candidate_take' ? 'candidate_take' : 'saved_clip',
        clipId: rawClip.clipId.trim(),
        trackId,
        name: rawClip.name.trim(),
        startSec: rawClip.startSec,
        durationSec: rawClip.durationSec,
        sourceBatchId:
          typeof rawClip.sourceBatchId === 'string' && rawClip.sourceBatchId.trim()
            ? rawClip.sourceBatchId.trim()
            : null,
        sourceTakeId:
          typeof rawClip.sourceTakeId === 'string' && rawClip.sourceTakeId.trim()
            ? rawClip.sourceTakeId.trim()
            : null,
        model: clipModel,
        modelName:
          typeof rawClip.modelName === 'string' && rawClip.modelName.trim()
            ? rawClip.modelName.trim()
            : clipModel
              ? AI_MODEL_CATALOG[clipModel].label
              : null,
        gradePreset: clipGrade,
        lutIntensity: clampIntensity(
          rawClip.lutIntensity,
          GRADE_PRESET_CATALOG[clipGrade].defaultIntensity
        ),
        ...(Number.isInteger(rawClip.startFrame) && rawClip.startFrame >= 0
          ? { startFrame: rawClip.startFrame }
          : {}),
        ...(Number.isInteger(rawClip.durationFrames) && rawClip.durationFrames > 0
          ? { durationFrames: rawClip.durationFrames }
          : {}),
        ...(Number.isInteger(rawClip.sourceInFrame) && rawClip.sourceInFrame >= 0
          ? { sourceInFrame: rawClip.sourceInFrame }
          : {}),
        ...(Number.isInteger(rawClip.sourceOutFrame) && rawClip.sourceOutFrame > 0
          ? { sourceOutFrame: rawClip.sourceOutFrame }
          : {}),
        ...(typeof rawClip.mediaAssetId === 'string' && rawClip.mediaAssetId.trim()
          ? { mediaAssetId: rawClip.mediaAssetId.trim() }
          : {}),
        ...(rawClip.mediaRef && typeof rawClip.mediaRef.uri === 'string' && typeof rawClip.mediaRef.kind === 'string'
          ? { mediaRef: rawClip.mediaRef }
          : {}),
        ...(typeof rawClip.text === 'string' ? { text: rawClip.text } : {}),
        ...(rawClip.subtitleStyle && typeof rawClip.subtitleStyle === 'object' && !Array.isArray(rawClip.subtitleStyle)
          ? { subtitleStyle: rawClip.subtitleStyle }
          : {}),
        ...(typeof rawClip.subtitleSpeaker === 'string' && rawClip.subtitleSpeaker.trim()
          ? { subtitleSpeaker: rawClip.subtitleSpeaker }
          : {}),
        ...(rawClip.transitionIn && typeof rawClip.transitionIn === 'object'
          ? { transitionIn: rawClip.transitionIn }
          : {}),
        ...(rawClip.transitionOut && typeof rawClip.transitionOut === 'object'
          ? { transitionOut: rawClip.transitionOut }
          : {}),
        ...(rawClip.motion3D && typeof rawClip.motion3D === 'object'
          ? { motion3D: rawClip.motion3D }
          : {}),
        ...(rawClip.postprocessing && typeof rawClip.postprocessing === 'object'
          ? { postprocessing: rawClip.postprocessing }
          : {}),
        ...(rawClip.mathExplainer && typeof rawClip.mathExplainer === 'object' && !Array.isArray(rawClip.mathExplainer)
          ? { mathExplainer: rawClip.mathExplainer }
          : {}),
        ...(rawClip.metadata && typeof rawClip.metadata === 'object'
          ? { metadata: rawClip.metadata }
          : {})
      })
    }
    tracks.push({
      id: typeof rawTrack.id === 'string' && rawTrack.id.trim() ? rawTrack.id.trim() : trackId,
      trackId,
      coreTrackId:
        typeof rawTrack.coreTrackId === 'string' && rawTrack.coreTrackId.trim()
          ? rawTrack.coreTrackId.trim()
          : `track-${trackId.toLowerCase()}`,
      name:
        typeof rawTrack.name === 'string' && rawTrack.name.trim() ? rawTrack.name.trim() : trackId,
      kind: rawTrack.kind,
      ...(typeof rawTrack.solo === 'boolean' ? { solo: rawTrack.solo } : {}),
      ...(typeof rawTrack.muted === 'boolean' ? { muted: rawTrack.muted } : {}),
      ...(typeof rawTrack.locked === 'boolean' ? { locked: rawTrack.locked } : {}),
      ...(typeof rawTrack.lockedBy === 'string' && rawTrack.lockedBy.trim()
        ? { lockedBy: rawTrack.lockedBy.trim() }
        : {}),
      ...(typeof rawTrack.lockState === 'string' && rawTrack.lockState.trim()
        ? { lockState: rawTrack.lockState.trim() }
        : {}),
      ...(rawTrack.metadata && typeof rawTrack.metadata === 'object' && !Array.isArray(rawTrack.metadata)
        ? { metadata: rawTrack.metadata }
        : {}),
      clipIds: clips.map((c) => c.clipId),
      clips
    })
  }

  const batches = []
  for (const rawBatch of raw.batches) {
    if (
      !rawBatch ||
      typeof rawBatch !== 'object' ||
      typeof rawBatch.batchId !== 'string' ||
      !rawBatch.batchId.trim() ||
      typeof rawBatch.prompt !== 'string' ||
      !rawBatch.prompt.trim() ||
      !Array.isArray(rawBatch.takes)
    ) {
      return createBlankTrialProject(fallbackOptions)
    }
    const batchId = rawBatch.batchId.trim()
    let validatedTakes
    try {
      validatedTakes =
        rawBatch.takes.length > 0
          ? validateRemoteTakes(rawBatch.takes, batchId, raw.projectId)
          : []
    } catch {
      // Never accept persisted takes with out-of-range scores (> 1) or malformed fields.
      return createBlankTrialProject(fallbackOptions)
    }

    const models = Array.isArray(rawBatch.models)
      ? rawBatch.models.filter((m) => isAiModelId(m))
      : Array.from(new Set(validatedTakes.map((t) => t.model)))
    const providers = Array.isArray(rawBatch.providers)
      ? rawBatch.providers.filter((p) => isProviderId(p))
      : models.length > 0
        ? [...models]
        : Array.from(new Set(validatedTakes.map((t) => t.providerId)))

    const batchSummary = {
      batchId,
      prompt: rawBatch.prompt.trim(),
      status:
        typeof rawBatch.status === 'string' && rawBatch.status.trim()
          ? rawBatch.status.trim()
          : 'completed',
      mode: rawBatch.mode === 'core-linked' ? 'core-linked' : 'standalone',
      createdAt: nonNegativeInt(rawBatch.createdAt, now),
      models,
      ...(typeof rawBatch.targetTrackId === 'string' && rawBatch.targetTrackId.trim()
        ? { targetTrackId: rawBatch.targetTrackId.trim() }
        : {}),
      ...(typeof rawBatch.targetClipId === 'string' && rawBatch.targetClipId.trim()
        ? { targetClipId: rawBatch.targetClipId.trim() }
        : {}),
      providers,
      takes: validatedTakes
    }
    batches.push(batchSummary)
  }

  const workbenchUrl =
    typeof raw.bridge?.workbenchUrl === 'string' && raw.bridge.workbenchUrl.trim()
      ? raw.bridge.workbenchUrl.trim()
      : fallbackOptions.workbenchUrl?.trim() || DEFAULT_WORKBENCH_URL
  const bridge = {
    mode: raw.bridge?.mode === 'core-linked' ? 'core-linked' : 'standalone',
    workbenchUrl,
    reachable: Boolean(raw.bridge?.reachable),
    lastCheckedAt: nonNegativeInt(raw.bridge?.lastCheckedAt, now),
    note:
      typeof raw.bridge?.note === 'string'
        ? raw.bridge.note
        : fallbackOptions.bridgeNote ?? 'Standalone trial mode (zero external server required)'
  }

  const playhead = isValidRationalTime(raw.playhead)
    ? { value: raw.playhead.value, rate: raw.playhead.rate }
    : createRationalTime(0, fps)

  let selectionAnchor = null
  if (raw.selectionAnchor !== undefined && isValidSelectionAnchor(raw.selectionAnchor)) {
    selectionAnchor = raw.selectionAnchor
  } else if (raw.selectionAnchor === undefined) {
    const firstV1Clip = tracks.find((t) => t.trackId === 'V1')?.clips[0]
    selectionAnchor = firstV1Clip ? createSavedClipAnchor(firstV1Clip, fps) : null
  }

  const computedActiveTakes = buildActiveTakesMap(tracks)
  const activeTakes =
    raw.activeTakes && typeof raw.activeTakes === 'object' && !Array.isArray(raw.activeTakes)
      ? { ...computedActiveTakes, ...raw.activeTakes }
      : computedActiveTakes

  const assetLocks = normalizeAssetLocks(raw.assetLocks, now)
  const voiceProfiles = normalizeVoiceProfiles(raw.voiceProfiles, now)
  const syncAnchors = normalizeSyncAnchors(raw.syncAnchors, now)

  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
    projectId: raw.projectId.trim(),
    projectEpoch,
    projectName:
      typeof raw.projectName === 'string' && raw.projectName.trim()
        ? raw.projectName.trim()
        : '未命名工程',
    fps,
    revision: raw.revision,
    activeGradePreset,
    bridge,
    playhead,
    selectionAnchor,
    tracks,
    batches,
    assetLocks,
    voiceProfiles,
    syncAnchors,
    activeTakes,
    updatedAt: nonNegativeInt(raw.updatedAt, now),
    ...(typeof raw.activeProjectPath === 'string' && raw.activeProjectPath.trim()
      ? { activeProjectPath: raw.activeProjectPath.trim() }
      : {}),
    ...(Array.isArray(raw.botPresence) ? { botPresence: raw.botPresence } : {}),
    ...(Array.isArray(raw.botActions) ? { botActions: raw.botActions } : {}),
    ...(Array.isArray(raw.pendingBotPatches) ? { pendingBotPatches: raw.pendingBotPatches } : {}),
    ...(Array.isArray(raw.pendingTimelineProposals)
      ? { pendingTimelineProposals: raw.pendingTimelineProposals }
      : {}),
    ...(Array.isArray(raw.pendingMotionProposals)
      ? { pendingMotionProposals: raw.pendingMotionProposals }
      : {}),
    ...(Array.isArray(raw.pendingNeedsMeCards)
      ? { pendingNeedsMeCards: raw.pendingNeedsMeCards }
      : {}),
    ...(raw.orcaConnection && typeof raw.orcaConnection === 'object'
      ? { orcaConnection: raw.orcaConnection }
      : {}),
    ...(raw.githubBinding && typeof raw.githubBinding === 'object'
      ? { githubBinding: raw.githubBinding }
      : {}),
    ...(raw.permissionMode === 'ask_before_generating' ||
    raw.permissionMode === 'auto_within_budget'
      ? { permissionMode: raw.permissionMode }
      : {}),
    ...(raw.budgetGuard && typeof raw.budgetGuard === 'object'
      ? { budgetGuard: raw.budgetGuard }
      : {}),
    ...(raw.modelPoolConfig && typeof raw.modelPoolConfig === 'object'
      ? { modelPoolConfig: raw.modelPoolConfig }
      : {}),
    ...(Array.isArray(raw.costLedger) ? { costLedger: raw.costLedger } : {}),
    ...(Array.isArray(raw.linkedBotIds) ? { linkedBotIds: raw.linkedBotIds } : {}),
    ...(raw.defaultResponderBotId !== undefined
      ? { defaultResponderBotId: raw.defaultResponderBotId }
      : {}),
    ...(typeof raw.linkedGroupLabel === 'string' || raw.linkedGroupLabel === null
      ? { linkedGroupLabel: raw.linkedGroupLabel }
      : {}),
    ...(raw.collaborationRoom && typeof raw.collaborationRoom === 'object'
      ? { collaborationRoom: raw.collaborationRoom }
      : {}),
    ...(Array.isArray(raw.nodeGraphs) ? { nodeGraphs: raw.nodeGraphs } : {}),
    ...(Array.isArray(raw.luts) ? { luts: raw.luts } : {}),
    ...(Array.isArray(raw.beatMarkers) ? { beatMarkers: raw.beatMarkers } : {})
  }
}

export function getSelectionState(state, input = {}, options = {}) {
  assertProtocolVersion(input)
  resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
    projectId: state.projectId,
    revision: state.revision,
    playhead: state.playhead,
    selectionAnchor: state.selectionAnchor
  }
}

export function proposeGenerationState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })

  if (input?.expectedRevision !== undefined) {
    assertSafeRevision(input.expectedRevision, 'expectedRevision')
    if (input.expectedRevision !== state.revision) {
      throw new BridgeContractError(
        'REVISION_CONFLICT',
        `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}.`,
        {
          currentRevision: state.revision,
          expectedRevision: input.expectedRevision
        }
      )
    }
  }

  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project ID mismatch: expected "${state.projectId}", received "${input.expectedProjectId}".`
    )
  }

  const prompt = typeof input?.prompt === 'string' ? input.prompt.trim() : ''
  if (!prompt) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'Prompt must be a non-empty string.')
  }

  const rawModels = Array.isArray(input?.models) ? input.models : []
  const models = []
  const seen = new Set()
  for (const rawModel of rawModels) {
    const model = typeof rawModel === 'string' ? rawModel.trim().toLowerCase() : rawModel
    if (!isAiModelId(model)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Unsupported model "${formatUntrustedValue(rawModel)}". Allowed: ${AI_MODEL_IDS.join(', ')}.`
      )
    }
    if (!seen.has(model)) {
      seen.add(model)
      models.push(model)
    }
  }
  if (models.length === 0) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'Select at least one AI model.')
  }

  if (
    input?.durationSec !== undefined &&
    (typeof input.durationSec !== 'number' ||
      !Number.isFinite(input.durationSec) ||
      input.durationSec <= 0 ||
      input.durationSec > 30)
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'durationSec must be a finite number in (0, 30].'
    )
  }

  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const batchNumber = state.batches.length + 1
  const epochPrefix =
    typeof state.projectEpoch === 'string' && state.projectEpoch.trim()
      ? state.projectEpoch.trim()
      : generateUniqueEpoch()
  const batchId =
    options.batchId?.trim() ||
    `batch_${epochPrefix}_${String(batchNumber).padStart(3, '0')}`
  const mode = options.mode ?? state.bridge.mode

  let takes
  if (options.remoteTakes !== undefined) {
    takes = validateRemoteTakes(options.remoteTakes, batchId, state.projectId)
  } else {
    takes = models.map((modelId) => {
      const spec = AI_MODEL_CATALOG[modelId]
      const hash = deterministicHash(`${batchId}:${modelId}:${prompt}`)
      const scoreOffset = ((hash % 7) - 3) * 0.01
      const latencyJitter = ((hash >>> 4) % 420) - 180
      const seed = 10000 + (hash % 89999)
      const durationSec =
        typeof input.durationSec === 'number'
          ? Math.min(30, Math.round(input.durationSec * 10) / 10)
          : spec.defaultDurationSec
      const takeId = `take_${batchId}_${modelId}`
      const score = Math.round(Math.min(0.99, Math.max(0.72, spec.baseScore + scoreOffset)) * 100) / 100
      return {
        entityKind: 'candidate_take',
        batchId,
        takeId,
        variantId: `var_${batchId}_${modelId}`,
        providerId: modelId,
        model: modelId,
        modelName: spec.label,
        prompt,
        status: 'ready',
        durationSec,
        score,
        latencyMs: Math.max(600, spec.baseLatencyMs + latencyJitter),
        seed,
        previewSummary: `${spec.label} (${spec.provider}): ${spec.styleHint}`,
        promotedClipId: null,
        assetUri: `ovs://projects/${state.projectId}/takes/${takeId}.mp4`
      }
    })
  }

  const targetTrackId =
    typeof input?.targetTrackId === 'string' && input.targetTrackId.trim()
      ? input.targetTrackId.trim()
      : undefined
  const targetClipId =
    typeof input?.targetClipId === 'string' && input.targetClipId.trim()
      ? input.targetClipId.trim()
      : undefined

  const batch = {
    batchId,
    prompt,
    status: 'completed',
    mode,
    createdAt: now,
    models,
    ...(targetTrackId ? { targetTrackId } : {}),
    ...(targetClipId ? { targetClipId } : {}),
    providers: [...models],
    takes
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'propose_generation',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        batchId,
        prompt,
        models,
        providers: [...models],
        durationSec: takes[0]?.durationSec ?? 4,
        ...(targetTrackId ? { targetTrackId } : {}),
        ...(targetClipId ? { targetClipId } : {}),
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {}),
        takes
      },
      batch,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  const nextState = {
    ...state,
    revision: state.revision + 1,
    batches: [batch, ...state.batches],
    updatedAt: now
  }

  return { ok: true, committed: true, state: nextState, batch }
}

export const dispatchBatchState = proposeGenerationState

export function promoteTakeState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })

  assertSafeRevision(input?.expectedRevision, 'expectedRevision')

  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project ID mismatch: expected "${state.projectId}", received "${input.expectedProjectId}".`
    )
  }

  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}.`,
      {
        currentRevision: state.revision,
        expectedRevision: input.expectedRevision
      }
    )
  }

  if (input?.targetAnchor && typeof input.targetAnchor === 'object') {
    if (input.targetAnchor.anchorKind === 'candidate_take') {
      throw new BridgeContractError(
        'ANCHOR_KIND_MISMATCH',
        'Cannot promote a take onto a "candidate_take" target anchor; target must be saved timeline content.'
      )
    }
  }

  const targetTrackId =
    (typeof input?.targetAnchor?.trackId === 'string' && input.targetAnchor.trackId.trim()) ||
    input?.targetTrackId ||
    'V1'

  if (
    targetTrackId === 'take-candidates' ||
    targetTrackId === 'A1' ||
    targetTrackId === 'S1'
  ) {
    throw new BridgeContractError(
      'ANCHOR_KIND_MISMATCH',
      `Target track "${formatUntrustedValue(targetTrackId)}" is not a saved video timeline track.`
    )
  }
  if (targetTrackId !== 'V1' && targetTrackId !== 'V2') {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `targetTrackId must be "V1" or "V2", received "${formatUntrustedValue(targetTrackId)}".`
    )
  }

  const batch = state.batches.find((b) => b.batchId === input?.batchId)
  if (!batch) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `not_found: Batch "${formatUntrustedValue(input?.batchId)}" not found.`,
      { reason: 'not_found' }
    )
  }
  const take = batch.takes.find(
    (t) =>
      t.takeId === input?.takeId &&
      (!input?.variantId || t.variantId === input.variantId)
  )
  if (!take) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `not_found: Candidate take "${formatUntrustedValue(input?.takeId)}" not found in batch "${batch.batchId}".`,
      { reason: 'not_found' }
    )
  }

  if (take.status === 'promoted' || take.promotedClipId !== null) {
    throw new BridgeContractError(
      'ANCHOR_KIND_MISMATCH',
      `Candidate take "${take.takeId}" in batch "${batch.batchId}" was already promoted to clip "${take.promotedClipId ?? 'unknown'}".`,
      {
        reason: 'take_already_promoted',
        existingClipId: take.promotedClipId ?? undefined
      }
    )
  }
  if (take.status === 'discarded') {
    throw new BridgeContractError(
      'ANCHOR_KIND_MISMATCH',
      `Candidate take "${take.takeId}" in batch "${batch.batchId}" is discarded and cannot be promoted.`,
      { reason: 'take_discarded' }
    )
  }

  const track = state.tracks.find((t) => t.trackId === targetTrackId)
  if (!track) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `not_found: Track "${targetTrackId}" not found.`,
      { reason: 'not_found' }
    )
  }

  const startSec = track.clips.reduce(
    (maxEnd, clip) =>
      Math.max(maxEnd, Math.round((clip.startSec + clip.durationSec) * 100) / 100),
    0
  )
  const modelLabel = AI_MODEL_CATALOG[take.model].label
  const shortPrompt =
    take.prompt.length > 36 ? `${take.prompt.slice(0, 33).trimEnd()}...` : take.prompt
  const clipName = input.clipName?.trim() || `${modelLabel}: ${shortPrompt}`

  const targetAnchor = {
    anchorKind: 'saved_range',
    trackId: targetTrackId,
    timelineRange: {
      startTime: createRationalTime(Math.round(startSec * state.fps), state.fps),
      duration: createRationalTime(Math.max(1, Math.round(take.durationSec * state.fps)), state.fps)
    }
  }
  const candidateRef = {
    anchorKind: 'candidate_take',
    batchId: batch.batchId,
    variantId: take.variantId,
    takeId: take.takeId
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        operation: 'promote_take',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        expectedProjectRevision: state.revision,
        batchId: batch.batchId,
        takeId: take.takeId,
        variantId: take.variantId,
        targetTrackId,
        targetAnchor,
        candidateRef,
        clipName,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      state
    }
  }

  assertNextSafeRevision(state.revision)

  const existingCount = track.clips.length + 1
  const clipId = `clip_${targetTrackId.toLowerCase()}_${String(existingCount).padStart(2, '0')}_${take.model}`
  const gradeSpec = GRADE_PRESET_CATALOG[state.activeGradePreset] ?? GRADE_PRESET_CATALOG.rec709

  const clip = {
    entityKind: 'saved_clip',
    clipId,
    trackId: targetTrackId,
    name: clipName,
    startSec,
    durationSec: take.durationSec,
    sourceBatchId: batch.batchId,
    sourceTakeId: take.takeId,
    model: take.model,
    modelName: take.modelName ?? modelLabel,
    gradePreset: state.activeGradePreset,
    lutIntensity: gradeSpec.defaultIntensity
  }

  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const nextTracks = state.tracks.map((t) =>
    t.trackId === targetTrackId
      ? { ...t, clipIds: [...t.clipIds, clip.clipId], clips: [...t.clips, clip] }
      : t
  )
  const nextBatches = state.batches.map((b) =>
    b.batchId === batch.batchId
      ? {
          ...b,
          takes: b.takes.map((t) =>
            t.takeId === take.takeId
              ? { ...t, status: 'promoted', promotedClipId: clip.clipId }
              : t
          )
        }
      : b
  )
  const nextActiveTakes = {
    ...state.activeTakes,
    [clip.clipId]: take.takeId
  }

  return {
    ok: true,
    committed: true,
    state: {
      ...state,
      revision: state.revision + 1,
      selectionAnchor: createSavedClipAnchor(clip, state.fps),
      tracks: nextTracks,
      batches: nextBatches,
      activeTakes: nextActiveTakes,
      updatedAt: now
    },
    clip
  }
}

export function updateGradeState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })

  assertSafeRevision(input?.expectedRevision, 'expectedRevision')

  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project ID mismatch: expected "${state.projectId}", received "${input.expectedProjectId}".`
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}.`,
      {
        currentRevision: state.revision,
        expectedRevision: input.expectedRevision
      }
    )
  }
  if (input?.targetAnchor && input.targetAnchor.anchorKind === 'candidate_take') {
    throw new BridgeContractError(
      'ANCHOR_KIND_MISMATCH',
      'Cannot apply color grade directly to a "candidate_take" anchor; promote to a saved_clip first.'
    )
  }
  if (!isGradePresetId(input?.gradePreset)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported gradePreset "${formatUntrustedValue(input?.gradePreset)}". Allowed: ${GRADE_PRESET_IDS.join(', ')}.`
    )
  }

  const presetSpec = GRADE_PRESET_CATALOG[input.gradePreset]
  const intensity = clampIntensity(input.lutIntensity, presetSpec.defaultIntensity)
  const rawClipId =
    typeof input.targetClipId === 'string' && input.targetClipId.trim()
      ? input.targetClipId.trim()
      : typeof input.clipId === 'string' && input.clipId.trim()
        ? input.clipId.trim()
        : null
  const now = nonNegativeInt(options.now ?? Date.now(), 0)

  if (rawClipId) {
    const clipExists = state.tracks.some((track) =>
      track.clips.some((clip) => clip.clipId === rawClipId)
    )
    if (!clipExists) {
      const isCandidateTake = state.batches.some((b) =>
        b.takes.some((t) => t.takeId === rawClipId || t.variantId === rawClipId)
      )
      if (isCandidateTake) {
        throw new BridgeContractError(
          'ANCHOR_KIND_MISMATCH',
          `Target "${rawClipId}" is an unadopted candidate_take, not a saved_clip.`
        )
      }
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `not_found: Saved clip "${rawClipId}" not found.`,
        { reason: 'not_found' }
      )
    }
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'update_grade',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        gradePreset: input.gradePreset,
        lutIntensity: intensity,
        targetClipId: rawClipId,
        ...(input.gradeParams !== undefined ? { gradeParams: input.gradeParams } : {}),
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      state
    }
  }

  assertNextSafeRevision(state.revision)

  if (rawClipId) {
    const nextTracks = state.tracks.map((track) => ({
      ...track,
      clips: track.clips.map((clip) =>
        clip.clipId === rawClipId
          ? { ...clip, gradePreset: input.gradePreset, lutIntensity: intensity }
          : clip
      )
    }))
    return {
      ok: true,
      committed: true,
      state: {
        ...state,
        revision: state.revision + 1,
        tracks: nextTracks,
        updatedAt: now
      }
    }
  }

  const nextTracks = state.tracks.map((track) =>
    track.kind === 'Video'
      ? {
          ...track,
          clips: track.clips.map((clip) => ({
            ...clip,
            gradePreset: input.gradePreset,
            lutIntensity: intensity
          }))
        }
      : track
  )

  return {
    ok: true,
    committed: true,
    state: {
      ...state,
      revision: state.revision + 1,
      activeGradePreset: input.gradePreset,
      tracks: nextTracks,
      updatedAt: now
    }
  }
}

export const setGradePresetState = updateGradeState

export function buildOtioSummary(state) {
  const fps = state.fps
  let clipCount = 0
  let totalDurationSec = 0

  const otioTracks = state.tracks.filter((track) => track.trackId !== 'T1').map((track) => {
    const trackKind = track.kind === 'Audio' ? 'Audio' : 'Video'
    const children = track.clips.map((clip) => {
      clipCount += 1
      const endSec = Math.round((clip.startSec + clip.durationSec) * 100) / 100
      if (endSec > totalDurationSec) {
        totalDurationSec = endSec
      }
      const gradeSpec = GRADE_PRESET_CATALOG[clip.gradePreset] ?? GRADE_PRESET_CATALOG.rec709
      return {
        OTIO_SCHEMA: 'Clip.2',
        name: clip.name,
        source_range: {
          OTIO_SCHEMA: 'TimeRange.1',
          start_time: {
            OTIO_SCHEMA: 'RationalTime.1',
            rate: fps,
            value: Math.round(clip.startSec * fps)
          },
          duration: {
            OTIO_SCHEMA: 'RationalTime.1',
            rate: fps,
            value: Math.round(clip.durationSec * fps)
          }
        },
        media_reference: {
          OTIO_SCHEMA: 'ExternalReference.1',
          target_url: clip.mediaRef?.uri ?? (clip.sourceTakeId
            ? `ovs://projects/${state.projectId}/takes/${clip.sourceTakeId}.mp4`
            : `ovs://projects/${state.projectId}/media/${clip.clipId}.mov`)
        },
        metadata: {
          ovs: {
            entityKind: clip.entityKind,
            clipId: clip.clipId,
            trackId: clip.trackId,
            sourceBatchId: clip.sourceBatchId,
            sourceTakeId: clip.sourceTakeId,
            model: clip.model,
            modelName: clip.modelName ?? null,
            gradePreset: clip.gradePreset,
            lutName: gradeSpec.lutName,
            lutIntensity: clip.lutIntensity
          }
        }
      }
    })

    return {
      OTIO_SCHEMA: 'Track.1',
      name: track.name,
      kind: trackKind,
      metadata: {
        ovs: {
          id: track.id,
          trackId: track.trackId,
          coreTrackId: track.coreTrackId,
          logicalKind: track.kind
        }
      },
      children
    }
  })

  const activeSpec =
    GRADE_PRESET_CATALOG[state.activeGradePreset] ?? GRADE_PRESET_CATALOG.rec709
  const otioDocument = {
    OTIO_SCHEMA: 'Timeline.1',
    name: state.projectName,
    global_start_time: {
      OTIO_SCHEMA: 'RationalTime.1',
      rate: fps,
      value: 0
    },
    metadata: {
      ovs: {
        schemaVersion: state.schemaVersion,
        coreSchemaVersion: state.coreSchemaVersion ?? OVS_CORE_SCHEMA_VERSION,
        otioVersion: '0.16.0',
        projectId: state.projectId,
        projectEpoch: state.projectEpoch,
        revision: state.revision,
        activeGradePreset: state.activeGradePreset,
        activeLutName: activeSpec.lutName,
        bridgeMode: state.bridge?.mode || 'standalone'
      }
    },
    tracks: {
      OTIO_SCHEMA: 'Stack.1',
      name: 'tracks',
      children: otioTracks
    }
  }

  return {
    ok: true,
    schemaVersion: state.schemaVersion,
    coreSchemaVersion: state.coreSchemaVersion ?? OVS_CORE_SCHEMA_VERSION,
    format: 'otio',
    otioVersion: '0.16.0',
    projectId: state.projectId,
    projectName: state.projectName,
    revision: state.revision,
    fps,
    trackCount: state.tracks.length,
    clipCount,
    totalDurationSec,
    otioJson: JSON.stringify(otioDocument, null, 2)
  }
}

export function buildExportPlan(state, input = {}, options = {}) {
  assertProtocolVersion(input)
  resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  if (input?.expectedRevision !== undefined) {
    assertSafeRevision(input.expectedRevision, 'expectedRevision')
    if (input.expectedRevision !== state.revision) {
      throw new BridgeContractError(
        'REVISION_CONFLICT',
        `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}.`,
        {
          currentRevision: state.revision,
          expectedRevision: input.expectedRevision
        }
      )
    }
  }
  const format = input?.format ?? 'otio'
  if (typeof format !== 'string' || !EXPORT_FORMATS.includes(format)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported export format "${formatUntrustedValue(format)}". Allowed: ${EXPORT_FORMATS.join(', ')}.`
    )
  }
  const summary = buildOtioSummary(state)
  return {
    ...summary,
    format
  }
}

export function isAssetLockKind(value) {
  return typeof value === 'string' && ASSET_LOCK_KINDS.includes(value)
}

export function isConnectorTier(value) {
  return typeof value === 'string' && CONNECTOR_TIERS.includes(value)
}

export function isLipSyncMode(value) {
  return typeof value === 'string' && LIP_SYNC_MODES.includes(value)
}

export function redactSensitiveValue(value, depth = 0) {
  if (depth > 8) return '[TRUNCATED]'
  if (typeof value === 'string') {
    return redactSensitiveText(value)
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveValue(item, depth + 1))
  }
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (SENSITIVE_KEY_PATTERN.test(k)) {
        out[k] = '[REDACTED]'
      } else {
        out[k] = redactSensitiveValue(v, depth + 1)
      }
    }
    return out
  }
  return value
}

function normalizeAssetLocks(rawLocks, now) {
  if (!Array.isArray(rawLocks)) return []
  const normalized = []
  const seen = new Set()
  for (const item of rawLocks) {
    if (!item || typeof item !== 'object') continue
    const lockId = typeof item.lockId === 'string' && item.lockId.trim() ? item.lockId.trim() : ''
    const assetId = typeof item.assetId === 'string' && item.assetId.trim() ? item.assetId.trim() : ''
    const name = typeof item.name === 'string' && item.name.trim() ? item.name.trim() : ''
    if (!lockId || !assetId || !name || seen.has(lockId)) continue
    seen.add(lockId)
    const assetKind = isAssetLockKind(item.assetKind) ? item.assetKind : 'product'
    const referenceUris = Array.isArray(item.referenceUris)
      ? item.referenceUris.filter((u) => typeof u === 'string' && u.trim()).map((u) => u.trim())
      : []
    const colorPalette = Array.isArray(item.colorPalette)
      ? item.colorPalette.filter((c) => typeof c === 'string' && c.trim()).map((c) => c.trim())
      : []
    const status =
      item.status === 'locked' || item.status === 'archived' || item.status === 'proposed'
        ? item.status
        : 'proposed'
    normalized.push({
      entityKind: 'asset_lock',
      lockId,
      assetId,
      assetKind,
      name,
      referenceUris,
      ...(colorPalette.length > 0 ? { colorPalette } : {}),
      ...(typeof item.stylePrompt === 'string' && item.stylePrompt.trim()
        ? { stylePrompt: item.stylePrompt.trim() }
        : {}),
      ...(typeof item.negativePrompt === 'string' && item.negativePrompt.trim()
        ? { negativePrompt: item.negativePrompt.trim() }
        : {}),
      ...(typeof item.seed === 'number' && Number.isInteger(item.seed) ? { seed: item.seed } : {}),
      strength: clampIntensity(item.strength, 0.85),
      status,
      updatedAt: nonNegativeInt(item.updatedAt, now)
    })
  }
  return normalized
}

function normalizeVoiceProfiles(rawProfiles, now) {
  if (!Array.isArray(rawProfiles)) return []
  const normalized = []
  const seen = new Set()
  for (const item of rawProfiles) {
    if (!item || typeof item !== 'object') continue
    const profileId =
      typeof item.profileId === 'string' && item.profileId.trim() ? item.profileId.trim() : ''
    const name = typeof item.name === 'string' && item.name.trim() ? item.name.trim() : ''
    const voiceId = typeof item.voiceId === 'string' && item.voiceId.trim() ? item.voiceId.trim() : ''
    if (!profileId || !name || !voiceId || seen.has(profileId)) continue
    seen.add(profileId)
    const provider = isConnectorTier(item.provider) ? item.provider : 'builtin_baseline'
    const speakingRate =
      typeof item.speakingRate === 'number' && Number.isFinite(item.speakingRate)
        ? Math.round(Math.min(2, Math.max(0.5, item.speakingRate)) * 100) / 100
        : 1.0
    const targetLufs =
      typeof item.targetLufs === 'number' && Number.isFinite(item.targetLufs)
        ? Math.round(Math.min(-6, Math.max(-24, item.targetLufs)) * 10) / 10
        : -14
    const duckingDb =
      typeof item.duckingDb === 'number' && Number.isFinite(item.duckingDb)
        ? Math.round(Math.min(0, Math.max(-30, item.duckingDb)) * 10) / 10
        : -12
    normalized.push({
      entityKind: 'voice_profile',
      profileId,
      name,
      provider,
      voiceId,
      language:
        typeof item.language === 'string' && item.language.trim() ? item.language.trim() : 'en-US',
      ...(typeof item.emotionStyle === 'string' && item.emotionStyle.trim()
        ? { emotionStyle: item.emotionStyle.trim() }
        : {}),
      speakingRate,
      targetLufs,
      duckingDb,
      ...(typeof item.bgmStyle === 'string' && item.bgmStyle.trim()
        ? { bgmStyle: item.bgmStyle.trim() }
        : {}),
      status: item.status === 'active' ? 'active' : 'proposed',
      updatedAt: nonNegativeInt(item.updatedAt, now)
    })
  }
  return normalized
}

function normalizeSyncAnchors(rawAnchors, now) {
  if (!Array.isArray(rawAnchors)) return []
  const normalized = []
  const seen = new Set()
  for (const item of rawAnchors) {
    if (!item || typeof item !== 'object') continue
    const syncAnchorId =
      typeof item.syncAnchorId === 'string' && item.syncAnchorId.trim()
        ? item.syncAnchorId.trim()
        : ''
    const trackId = typeof item.trackId === 'string' && item.trackId.trim() ? item.trackId.trim() : ''
    if (!syncAnchorId || !trackId || seen.has(syncAnchorId)) continue
    seen.add(syncAnchorId)
    const beatBpm =
      typeof item.beatBpm === 'number' && Number.isFinite(item.beatBpm)
        ? Math.round(Math.min(240, Math.max(40, item.beatBpm)) * 10) / 10
        : 120
    const beatOffsetSec =
      typeof item.beatOffsetSec === 'number' && Number.isFinite(item.beatOffsetSec) && item.beatOffsetSec >= 0
        ? Math.round(item.beatOffsetSec * 1000) / 1000
        : 0
    const snapToleranceMs =
      typeof item.snapToleranceMs === 'number' && Number.isFinite(item.snapToleranceMs)
        ? Math.round(Math.min(250, Math.max(5, item.snapToleranceMs)))
        : 45
    const cutPointsSec = Array.isArray(item.cutPointsSec)
      ? item.cutPointsSec
          .filter((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0)
          .map((v) => Math.round(v * 1000) / 1000)
      : []
    const targetLufs =
      typeof item.targetLufs === 'number' && Number.isFinite(item.targetLufs)
        ? Math.round(Math.min(-6, Math.max(-24, item.targetLufs)) * 10) / 10
        : -14
    const truePeakMaxDbtp =
      typeof item.truePeakMaxDbtp === 'number' && Number.isFinite(item.truePeakMaxDbtp)
        ? Math.round(Math.min(0, Math.max(-6, item.truePeakMaxDbtp)) * 10) / 10
        : -1
    normalized.push({
      entityKind: 'av_sync_anchor',
      syncAnchorId,
      trackId,
      clipId: typeof item.clipId === 'string' && item.clipId.trim() ? item.clipId.trim() : null,
      beatBpm,
      beatOffsetSec,
      snapToleranceMs,
      cutPointsSec,
      lipSyncMode: isLipSyncMode(item.lipSyncMode) ? item.lipSyncMode : 'builtin_vad',
      targetLufs,
      truePeakMaxDbtp,
      status: item.status === 'applied' ? 'applied' : 'proposed',
      updatedAt: nonNegativeInt(item.updatedAt, now)
    })
  }
  return normalized
}

function assertExpectedRevisionAndProject(state, input) {
  assertSafeRevision(input?.expectedRevision, 'expectedRevision')
  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project ID mismatch: expected "${state.projectId}", received "${input.expectedProjectId}".`
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}.`,
      {
        currentRevision: state.revision,
        expectedRevision: input.expectedRevision
      }
    )
  }
}

export function upsertAssetLockState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  assertExpectedRevisionAndProject(state, input)

  const assetId = typeof input?.assetId === 'string' ? input.assetId.trim() : ''
  if (!assetId) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'assetId must be a non-empty string.')
  }
  const name = typeof input?.name === 'string' ? input.name.trim() : ''
  if (!name) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'name must be a non-empty string.')
  }
  const assetKind = input?.assetKind ?? 'product'
  if (!isAssetLockKind(assetKind)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported assetKind "${formatUntrustedValue(assetKind)}". Allowed: ${ASSET_LOCK_KINDS.join(', ')}.`
    )
  }
  if (input?.strength !== undefined && !isNormalizedScore(input.strength)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'strength must be a finite number in [0, 1].'
    )
  }
  if (input?.seed !== undefined && (typeof input.seed !== 'number' || !Number.isInteger(input.seed))) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'seed must be an integer.')
  }

  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const existingLocks = Array.isArray(state.assetLocks) ? state.assetLocks : []
  const lockId =
    typeof input?.lockId === 'string' && input.lockId.trim()
      ? input.lockId.trim()
      : existingLocks.find((l) => l.assetId === assetId)?.lockId ||
        `lock_${assetKind}_${deterministicHash(`${state.projectId}:${assetId}`).toString(16).slice(0, 8)}`
  const referenceUris = Array.isArray(input?.referenceUris)
    ? input.referenceUris.filter((u) => typeof u === 'string' && u.trim()).map((u) => u.trim())
    : []
  const colorPalette = Array.isArray(input?.colorPalette)
    ? input.colorPalette.filter((c) => typeof c === 'string' && c.trim()).map((c) => c.trim())
    : []

  const assetLock = {
    entityKind: 'asset_lock',
    lockId,
    assetId,
    assetKind,
    name,
    referenceUris,
    ...(colorPalette.length > 0 ? { colorPalette } : {}),
    ...(typeof input?.stylePrompt === 'string' && input.stylePrompt.trim()
      ? { stylePrompt: input.stylePrompt.trim() }
      : {}),
    ...(typeof input?.negativePrompt === 'string' && input.negativePrompt.trim()
      ? { negativePrompt: input.negativePrompt.trim() }
      : {}),
    ...(typeof input?.seed === 'number' ? { seed: input.seed } : {}),
    strength: clampIntensity(input?.strength, 0.85),
    status: applyMode === 'commit' ? 'locked' : 'proposed',
    updatedAt: now
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_1,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'upsert_asset_lock',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        assetLock,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      assetLock,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  const exists = existingLocks.some((l) => l.lockId === lockId)
  const nextLocks = exists
    ? existingLocks.map((l) => (l.lockId === lockId ? assetLock : l))
    : [...existingLocks, assetLock]

  return {
    ok: true,
    committed: true,
    assetLock,
    state: {
      ...state,
      revision: state.revision + 1,
      assetLocks: nextLocks,
      updatedAt: now
    }
  }
}

export function upsertVoiceProfileState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  assertExpectedRevisionAndProject(state, input)

  const name = typeof input?.name === 'string' ? input.name.trim() : ''
  if (!name) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'name must be a non-empty string.')
  }
  const voiceId = typeof input?.voiceId === 'string' ? input.voiceId.trim() : ''
  if (!voiceId) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'voiceId must be a non-empty string.')
  }
  const provider = input?.provider ?? 'builtin_baseline'
  if (!isConnectorTier(provider)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported provider "${formatUntrustedValue(provider)}". Allowed: ${CONNECTOR_TIERS.join(', ')}.`
    )
  }
  if (
    input?.speakingRate !== undefined &&
    (typeof input.speakingRate !== 'number' ||
      !Number.isFinite(input.speakingRate) ||
      input.speakingRate < 0.5 ||
      input.speakingRate > 2.0)
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'speakingRate must be a finite number in [0.5, 2.0].'
    )
  }
  if (
    input?.targetLufs !== undefined &&
    (typeof input.targetLufs !== 'number' ||
      !Number.isFinite(input.targetLufs) ||
      input.targetLufs < -24 ||
      input.targetLufs > -6)
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'targetLufs must be a finite number in [-24, -6].'
    )
  }
  if (
    input?.duckingDb !== undefined &&
    (typeof input.duckingDb !== 'number' ||
      !Number.isFinite(input.duckingDb) ||
      input.duckingDb < -30 ||
      input.duckingDb > 0)
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'duckingDb must be a finite number in [-30, 0].'
    )
  }

  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const existingProfiles = Array.isArray(state.voiceProfiles) ? state.voiceProfiles : []
  const profileId =
    typeof input?.profileId === 'string' && input.profileId.trim()
      ? input.profileId.trim()
      : `voice_${deterministicHash(`${state.projectId}:${voiceId}:${name}`).toString(16).slice(0, 8)}`

  const voiceProfile = {
    entityKind: 'voice_profile',
    profileId,
    name,
    provider,
    voiceId,
    language:
      typeof input?.language === 'string' && input.language.trim()
        ? input.language.trim()
        : 'en-US',
    ...(typeof input?.emotionStyle === 'string' && input.emotionStyle.trim()
      ? { emotionStyle: input.emotionStyle.trim() }
      : {}),
    speakingRate:
      typeof input?.speakingRate === 'number'
        ? Math.round(input.speakingRate * 100) / 100
        : 1.0,
    targetLufs:
      typeof input?.targetLufs === 'number' ? Math.round(input.targetLufs * 10) / 10 : -14,
    duckingDb:
      typeof input?.duckingDb === 'number' ? Math.round(input.duckingDb * 10) / 10 : -12,
    ...(typeof input?.bgmStyle === 'string' && input.bgmStyle.trim()
      ? { bgmStyle: input.bgmStyle.trim() }
      : {}),
    status: applyMode === 'commit' ? 'active' : 'proposed',
    updatedAt: now
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_1,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'upsert_voice_profile',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        voiceProfile,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      voiceProfile,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  const exists = existingProfiles.some((p) => p.profileId === profileId)
  const nextProfiles = exists
    ? existingProfiles.map((p) => (p.profileId === profileId ? voiceProfile : p))
    : [...existingProfiles, voiceProfile]

  return {
    ok: true,
    committed: true,
    voiceProfile,
    state: {
      ...state,
      revision: state.revision + 1,
      voiceProfiles: nextProfiles,
      updatedAt: now
    }
  }
}

export function proposeAvSyncState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  assertExpectedRevisionAndProject(state, input)

  const trackId =
    typeof input?.trackId === 'string' && input.trackId.trim() ? input.trackId.trim() : 'V1'
  if (trackId === 'take-candidates') {
    throw new BridgeContractError(
      'ANCHOR_KIND_MISMATCH',
      'Cannot attach AV sync anchor to "take-candidates"; target must be a saved timeline track.'
    )
  }
  const track = state.tracks.find((t) => t.trackId === trackId)
  if (!track) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `not_found: Saved track "${trackId}" not found.`,
      { reason: 'not_found' }
    )
  }

  const clipId =
    typeof input?.clipId === 'string' && input.clipId.trim() ? input.clipId.trim() : null
  if (clipId) {
    const existsClip = state.tracks.some((t) => t.clips.some((c) => c.clipId === clipId))
    if (!existsClip) {
      const isCandidate = state.batches.some((b) =>
        b.takes.some((t) => t.takeId === clipId || t.variantId === clipId)
      )
      if (isCandidate) {
        throw new BridgeContractError(
          'ANCHOR_KIND_MISMATCH',
          `Target "${clipId}" is an unadopted candidate_take, not a saved_clip.`
        )
      }
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `not_found: Saved clip "${clipId}" not found.`,
        { reason: 'not_found' }
      )
    }
  }

  const beatBpm = input?.beatBpm ?? 120
  if (typeof beatBpm !== 'number' || !Number.isFinite(beatBpm) || beatBpm < 40 || beatBpm > 240) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'beatBpm must be a finite number in [40, 240].'
    )
  }
  const beatOffsetSec = input?.beatOffsetSec ?? 0
  if (
    typeof beatOffsetSec !== 'number' ||
    !Number.isFinite(beatOffsetSec) ||
    beatOffsetSec < 0
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'beatOffsetSec must be a non-negative finite number.'
    )
  }
  const snapToleranceMs = input?.snapToleranceMs ?? 45
  if (
    typeof snapToleranceMs !== 'number' ||
    !Number.isFinite(snapToleranceMs) ||
    snapToleranceMs < 5 ||
    snapToleranceMs > 250
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'snapToleranceMs must be a finite number in [5, 250].'
    )
  }
  const lipSyncMode = input?.lipSyncMode ?? 'builtin_vad'
  if (!isLipSyncMode(lipSyncMode)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported lipSyncMode "${formatUntrustedValue(lipSyncMode)}". Allowed: ${LIP_SYNC_MODES.join(', ')}.`
    )
  }

  const targetLufs = input?.targetLufs ?? -14
  if (
    typeof targetLufs !== 'number' ||
    !Number.isFinite(targetLufs) ||
    targetLufs < -24 ||
    targetLufs > -6
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'targetLufs must be a finite number in [-24, -6].'
    )
  }
  const truePeakMaxDbtp = input?.truePeakMaxDbtp ?? -1
  if (
    typeof truePeakMaxDbtp !== 'number' ||
    !Number.isFinite(truePeakMaxDbtp) ||
    truePeakMaxDbtp < -6 ||
    truePeakMaxDbtp > 0
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'truePeakMaxDbtp must be a finite number in [-6, 0].'
    )
  }

  let cutPointsSec = []
  if (Array.isArray(input?.cutPointsSec)) {
    for (const pt of input.cutPointsSec) {
      if (typeof pt !== 'number' || !Number.isFinite(pt) || pt < 0) {
        throw new BridgeContractError(
          'INVARIANT_VIOLATION',
          'cutPointsSec entries must be non-negative finite numbers.'
        )
      }
      cutPointsSec.push(Math.round(pt * 1000) / 1000)
    }
  } else {
    const beatPeriod = 60 / beatBpm
    const barPeriod = beatPeriod * 4
    const totalSec = track.clips.reduce(
      (maxEnd, c) => Math.max(maxEnd, c.startSec + c.durationSec),
      15
    )
    for (let t = beatOffsetSec; t < totalSec; t += barPeriod) {
      cutPointsSec.push(Math.round(t * 1000) / 1000)
    }
  }

  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const existingAnchors = Array.isArray(state.syncAnchors) ? state.syncAnchors : []
  const syncAnchorId =
    typeof input?.syncAnchorId === 'string' && input.syncAnchorId.trim()
      ? input.syncAnchorId.trim()
      : `sync_${trackId.toLowerCase()}_${deterministicHash(`${state.projectId}:${trackId}:${clipId ?? 'seq'}:${beatBpm}`).toString(16).slice(0, 8)}`

  const syncAnchor = {
    entityKind: 'av_sync_anchor',
    syncAnchorId,
    trackId,
    clipId,
    beatBpm: Math.round(beatBpm * 10) / 10,
    beatOffsetSec: Math.round(beatOffsetSec * 1000) / 1000,
    snapToleranceMs: Math.round(snapToleranceMs),
    cutPointsSec,
    lipSyncMode,
    targetLufs: Math.round(targetLufs * 10) / 10,
    truePeakMaxDbtp: Math.round(truePeakMaxDbtp * 10) / 10,
    status: applyMode === 'commit' ? 'applied' : 'proposed',
    updatedAt: now
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_1,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'propose_av_sync',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        syncAnchor,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      syncAnchor,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  const exists = existingAnchors.some((a) => a.syncAnchorId === syncAnchorId)
  const nextAnchors = exists
    ? existingAnchors.map((a) => (a.syncAnchorId === syncAnchorId ? syncAnchor : a))
    : [...existingAnchors, syncAnchor]

  return {
    ok: true,
    committed: true,
    syncAnchor,
    state: {
      ...state,
      revision: state.revision + 1,
      syncAnchors: nextAnchors,
      updatedAt: now
    }
  }
}

export function listExternalConnectorsState(state, input = {}, options = {}) {
  assertProtocolVersion(input)
  resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: 'propose_only',
    surface: options.surface ?? 'Bridge'
  })

  const configuredIds = new Set(
    Array.isArray(options.configuredConnectorIds)
      ? options.configuredConnectorIds.filter((id) => typeof id === 'string')
      : []
  )
  const filterCapability =
    typeof input?.capability === 'string' && input.capability.trim()
      ? input.capability.trim()
      : null
  const filterTier =
    typeof input?.tier === 'string' && input.tier.trim() ? input.tier.trim() : null

  if (filterTier && !isConnectorTier(filterTier)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported connector tier "${filterTier}". Allowed: ${CONNECTOR_TIERS.join(', ')}.`
    )
  }

  const connectors = EXTERNAL_CONNECTOR_CATALOG.map((spec) => {
    const isBuiltin = spec.tier === 'builtin_baseline'
    const configured = isBuiltin || configuredIds.has(spec.connectorId)
    const reachable = isBuiltin || (configured && state.bridge?.reachable === true)
    return {
      connectorId: spec.connectorId,
      displayName: spec.displayName,
      capability: spec.capability,
      tier: spec.tier,
      configured,
      reachable,
      headlessOnly: true,
      status: isBuiltin
        ? 'ready'
        : reachable
          ? 'ready'
          : configured
            ? 'fallback_to_builtin'
            : 'not_configured',
      fallbackConnectorId: spec.fallbackConnectorId
    }
  }).filter((item) => {
    if (filterCapability && item.capability !== filterCapability) return false
    if (filterTier && item.tier !== filterTier) return false
    return true
  })

  const hasEnhancedReady = connectors.some(
    (c) => c.tier === 'external_enhanced' && c.reachable
  )

  return {
    ok: true,
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_1,
    coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
    projectId: state.projectId,
    revision: state.revision,
    engineMode: hasEnhancedReady ? 'external_enhanced' : 'builtin_baseline',
    zeroExternalMcpReady: true,
    connectors
  }
}

export function invokeExternalConnectorState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })
  assertExpectedRevisionAndProject(state, input)

  const connectorId =
    typeof input?.connectorId === 'string' ? input.connectorId.trim() : ''
  if (!connectorId) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'connectorId must be a non-empty string.'
    )
  }
  const operation =
    typeof input?.operation === 'string' ? input.operation.trim() : ''
  if (!operation) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'operation must be a non-empty string.'
    )
  }

  if (input?.forbidMockForProductionOutput === false) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'forbidMockForProductionOutput cannot be disabled; production outputs must never use mock generators.',
      { committed: false, reason: 'mock_production_forbidden' }
    )
  }
  if (connectorId.toLowerCase() === 'mock' || connectorId.toLowerCase().startsWith('mock-')) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Connector "${formatUntrustedValue(connectorId)}" is forbidden because forbidMockForProductionOutput=true.`,
      { committed: false, reason: 'mock_production_forbidden' }
    )
  }
  if (input?.headlessOnly === false) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'External connectors must run with headlessOnly=true (GUI/node-graph popups are forbidden).',
      { committed: false, reason: 'headless_only_required' }
    )
  }

  const catalogEntry = EXTERNAL_CONNECTOR_CATALOG.find((c) => c.connectorId === connectorId)
  if (!catalogEntry) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unknown connectorId "${formatUntrustedValue(connectorId)}". Call ovs_list_external_connectors to inspect available connectors.`,
      { reason: 'unknown_connector' }
    )
  }

  const configuredIds = new Set(
    Array.isArray(options.configuredConnectorIds)
      ? options.configuredConnectorIds.filter((id) => typeof id === 'string')
      : []
  )
  const externalAvailable =
    catalogEntry.tier === 'external_enhanced' &&
    configuredIds.has(catalogEntry.connectorId) &&
    state.bridge?.reachable === true

  const routedConnectorId =
    catalogEntry.tier === 'builtin_baseline' || externalAvailable
      ? catalogEntry.connectorId
      : catalogEntry.fallbackConnectorId || 'builtin-story-engine'
  const routedTier =
    catalogEntry.tier === 'builtin_baseline' || !externalAvailable
      ? 'builtin_baseline'
      : 'external_enhanced'
  const fallbackApplied = routedConnectorId !== catalogEntry.connectorId

  const rawParams =
    input?.params && typeof input.params === 'object' && !Array.isArray(input.params)
      ? input.params
      : {}
  const sanitizedParams = redactSensitiveValue(rawParams)
  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  const invocationId = `inv_${deterministicHash(`${state.projectId}:${connectorId}:${operation}:${now}`).toString(16).slice(0, 8)}`

  const execution = {
    invocationId,
    requestedConnectorId: catalogEntry.connectorId,
    routedConnectorId,
    requestedTier: catalogEntry.tier,
    routedTier,
    capability: catalogEntry.capability,
    operation,
    fallbackApplied,
    ...(fallbackApplied
      ? {
          fallbackReason: configuredIds.has(catalogEntry.connectorId)
            ? 'external_connector_unreachable'
            : 'external_connector_not_configured'
        }
      : {}),
    headlessOnly: true,
    forbidMockForProductionOutput: true,
    sanitizedParams,
    status: applyMode === 'commit' ? 'executed' : 'proposed',
    createdAt: now
  }

  if (applyMode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_1,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'invoke_external_connector',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        execution,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      execution,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  return {
    ok: true,
    committed: true,
    execution,
    state: {
      ...state,
      revision: state.revision + 1,
      updatedAt: now
    }
  }
}

function validateFiniteRange(value, min, max, label) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `${label} must be a finite number in [${min}, ${max}].`
    )
  }
  return value
}

function validateBotDrivenParameterPatch(rawPatch, fallbackExpectedRevision) {
  if (!rawPatch || typeof rawPatch !== 'object' || Array.isArray(rawPatch)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'patch must be a non-null BotDrivenParameterPatch object.'
    )
  }

  const patchId = typeof rawPatch.patchId === 'string' ? rawPatch.patchId.trim() : ''
  if (!patchId) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'patch.patchId must be a non-empty string.')
  }
  const authorBotId = typeof rawPatch.authorBotId === 'string' ? rawPatch.authorBotId.trim() : ''
  if (!authorBotId) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'patch.authorBotId must be a non-empty string.'
    )
  }

  const mode = rawPatch.mode ?? 'propose_only'
  if (typeof mode !== 'string' || !BOT_PATCH_MODES.includes(mode)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported patch.mode "${formatUntrustedValue(mode)}". Allowed: ${BOT_PATCH_MODES.join(', ')}.`
    )
  }

  const patchExpectedRevision =
    rawPatch.expectedRevision !== undefined ? rawPatch.expectedRevision : fallbackExpectedRevision
  assertSafeRevision(patchExpectedRevision, 'patch.expectedRevision')

  let gradeParams
  if (rawPatch.gradeParams !== undefined) {
    if (!rawPatch.gradeParams || typeof rawPatch.gradeParams !== 'object' || Array.isArray(rawPatch.gradeParams)) {
      throw new BridgeContractError('INVARIANT_VIOLATION', 'patch.gradeParams must be an object.')
    }
    const g = rawPatch.gradeParams
    gradeParams = {
      ...(g.lutId !== undefined ? { lutId: g.lutId === null ? null : String(g.lutId).trim() } : {}),
      ...(g.lutStrength !== undefined
        ? { lutStrength: validateFiniteRange(g.lutStrength, 0, 1, 'gradeParams.lutStrength') }
        : {}),
      ...(g.exposure !== undefined
        ? { exposure: validateFiniteRange(g.exposure, -2, 2, 'gradeParams.exposure') }
        : {}),
      ...(g.contrast !== undefined
        ? { contrast: validateFiniteRange(g.contrast, 0.5, 1.5, 'gradeParams.contrast') }
        : {}),
      ...(g.saturation !== undefined
        ? { saturation: validateFiniteRange(g.saturation, 0, 2, 'gradeParams.saturation') }
        : {}),
      ...(g.temperature !== undefined
        ? { temperature: validateFiniteRange(g.temperature, -1, 1, 'gradeParams.temperature') }
        : {}),
      ...(g.tint !== undefined
        ? { tint: validateFiniteRange(g.tint, -1, 1, 'gradeParams.tint') }
        : {}),
      ...(g.lift !== undefined
        ? { lift: validateFiniteRange(g.lift, -0.5, 0.5, 'gradeParams.lift') }
        : {}),
      ...(g.gamma !== undefined
        ? { gamma: validateFiniteRange(g.gamma, 0.5, 2.0, 'gradeParams.gamma') }
        : {}),
      ...(g.gain !== undefined
        ? { gain: validateFiniteRange(g.gain, 0.5, 2.0, 'gradeParams.gain') }
        : {})
    }
  }

  let audioMixParams
  if (rawPatch.audioMixParams !== undefined) {
    if (
      !rawPatch.audioMixParams ||
      typeof rawPatch.audioMixParams !== 'object' ||
      Array.isArray(rawPatch.audioMixParams)
    ) {
      throw new BridgeContractError('INVARIANT_VIOLATION', 'patch.audioMixParams must be an object.')
    }
    const a = rawPatch.audioMixParams
    if (a.targetLufs !== undefined && a.targetLufs !== -14 && a.targetLufs !== -16) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        'audioMixParams.targetLufs must be -14 or -16.'
      )
    }
    if (a.duckingEnabled !== undefined && typeof a.duckingEnabled !== 'boolean') {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        'audioMixParams.duckingEnabled must be a boolean.'
      )
    }
    audioMixParams = {
      ...(a.targetLufs !== undefined ? { targetLufs: a.targetLufs } : {}),
      ...(a.duckingEnabled !== undefined ? { duckingEnabled: a.duckingEnabled } : {}),
      ...(a.duckingAttenuationDb !== undefined
        ? {
            duckingAttenuationDb: validateFiniteRange(
              a.duckingAttenuationDb,
              -24,
              0,
              'audioMixParams.duckingAttenuationDb'
            )
          }
        : {}),
      ...(a.voiceSpeakingRate !== undefined
        ? {
            voiceSpeakingRate: validateFiniteRange(
              a.voiceSpeakingRate,
              0.5,
              2.0,
              'audioMixParams.voiceSpeakingRate'
            )
          }
        : {})
    }
  }

  let timelineEdits
  if (rawPatch.timelineEdits !== undefined) {
    if (!Array.isArray(rawPatch.timelineEdits)) {
      throw new BridgeContractError('INVARIANT_VIOLATION', 'patch.timelineEdits must be an array.')
    }
    timelineEdits = rawPatch.timelineEdits.map((edit, idx) => {
      if (!edit || typeof edit !== 'object' || Array.isArray(edit)) {
        throw new BridgeContractError(
          'INVARIANT_VIOLATION',
          `patch.timelineEdits[${idx}] must be an object.`
        )
      }
      if (typeof edit.action !== 'string' || !BOT_TIMELINE_EDIT_ACTIONS.includes(edit.action)) {
        throw new BridgeContractError(
          'INVARIANT_VIOLATION',
          `Unsupported timeline edit action "${formatUntrustedValue(edit.action)}". Allowed: ${BOT_TIMELINE_EDIT_ACTIONS.join(', ')}.`
        )
      }
      const trackId = typeof edit.trackId === 'string' ? edit.trackId.trim() : ''
      if (!trackId) {
        throw new BridgeContractError(
          'INVARIANT_VIOLATION',
          `patch.timelineEdits[${idx}].trackId must be a non-empty string.`
        )
      }
      const payload =
        edit.payload && typeof edit.payload === 'object' && !Array.isArray(edit.payload)
          ? redactSensitiveValue(edit.payload)
          : {}
      return {
        action: edit.action,
        trackId,
        ...(typeof edit.clipId === 'string' && edit.clipId.trim()
          ? { clipId: edit.clipId.trim() }
          : {}),
        payload
      }
    })
  }

  if (!gradeParams && !audioMixParams && (!timelineEdits || timelineEdits.length === 0)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'BotDrivenParameterPatch must specify at least one of gradeParams, audioMixParams, or timelineEdits.'
    )
  }

  return {
    patchId,
    authorBotId,
    mode,
    expectedRevision: patchExpectedRevision,
    ...(gradeParams ? { gradeParams } : {}),
    ...(audioMixParams ? { audioMixParams } : {}),
    ...(timelineEdits ? { timelineEdits } : {}),
    ...(typeof rawPatch.summaryZh === 'string' && rawPatch.summaryZh.trim()
      ? { summaryZh: redactSensitiveText(rawPatch.summaryZh.trim()) }
      : {}),
    ...(typeof rawPatch.targetAnchor === 'string' && rawPatch.targetAnchor.trim()
      ? { targetAnchor: rawPatch.targetAnchor.trim() }
      : {})
  }
}

export function applyBotPatchState(state, input, options = {}) {
  assertProtocolVersion(input)
  const { actor, applyMode } = resolveActorAndApplyMode(input, {
    trustedHostActor: options.trustedHostActor,
    defaultApplyMode: options.defaultApplyMode ?? 'propose_only',
    surface: options.surface ?? 'Bridge'
  })

  // Validate patch early and check UNAUTHORIZED_APPLY on patch.mode === 'human_confirmed_apply'
  const rawPatch =
    input?.patch && typeof input.patch === 'object' ? input.patch : input
  const expectedRevision =
    input?.expectedRevision !== undefined ? input.expectedRevision : rawPatch?.expectedRevision
  assertSafeRevision(expectedRevision, 'expectedRevision')

  if (
    actor === LOCKED_HOST_ACTOR &&
    (applyMode === 'commit' || rawPatch?.mode === 'human_confirmed_apply')
  ) {
    throw new BridgeContractError(
      'UNAUTHORIZED_APPLY',
      'Actor "orca-plugin" cannot directly commit or send patch.mode="human_confirmed_apply" for ovs_apply_bot_patch; use applyMode="propose_only" and patch.mode="propose_only".',
      { committed: false, reason: 'unauthorized_direct_commit' }
    )
  }

  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project ID mismatch: expected "${state.projectId}", received "${input.expectedProjectId}".`
    )
  }

  const patch = validateBotDrivenParameterPatch(rawPatch, expectedRevision)

  if (expectedRevision !== state.revision || patch.expectedRevision !== state.revision) {
    const reportedExpected =
      expectedRevision !== state.revision ? expectedRevision : patch.expectedRevision
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      `Expected revision ${reportedExpected} does not match current project revision ${state.revision}.`,
      {
        committed: false,
        currentRevision: state.revision,
        expectedRevision: reportedExpected
      }
    )
  }

  if (applyMode === 'propose_only' || patch.mode === 'propose_only') {
    return {
      ok: true,
      committed: false,
      proposal: {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        bridgeProtocolVersion: OVS_BRIDGE_PROTOCOL_VERSION_V1_2,
        coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
        operation: 'ovs_apply_bot_patch',
        actor,
        applyMode: 'propose_only',
        projectId: state.projectId,
        expectedRevision: state.revision,
        patch,
        ...(typeof input?.reason === 'string' ? { reason: redactSensitiveText(input.reason) } : {})
      },
      patch,
      state
    }
  }

  assertNextSafeRevision(state.revision)
  const now = nonNegativeInt(options.now ?? Date.now(), 0)
  return {
    ok: true,
    committed: true,
    patch,
    state: {
      ...state,
      revision: state.revision + 1,
      updatedAt: now
    }
  }
}

export {
  BOT_ROLE_META,
  BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  DEFAULT_FAL_MODEL_CATALOG,
  DEFAULT_MODEL_POOL_CONFIG,
  EXECUTION_PERMISSION_MODES,
  MAX_ROOM_MESSAGE_BYTES,
  SAFE_BOT_ID_REGEX,
  SHOT_SEMANTIC_CLASSES,
  STUDIO_BOT_ROLES,
  TIMELINE_EDIT_OP_TYPES,
  buildActiveSessionPointerFromState,
  classifyShotSemanticClass,
  classifyStudioBotLinkState,
  createBuiltinLocalPerspectiveBots,
  createDefaultCollaborationRoomState,
  escapeHtmlText,
  extractRawMentionHandles,
  formatBotAuthorNameZh,
  formatPausedNodeLabelZh,
  formatProposalStatusZh,
  formatTargetAnchorZh,
  getMinClipDurationFrames,
  inspectTimelineState,
  isSafeBotId,
  normalizeAndValidateSandboxFilePath,
  parseFileReferencePaths,
  parseLeadingSlashCommand,
  postRoomMessageState,
  proposeTimelineEditState,
  routeRoomMessageState,
  sanitizeRoomMessageText,
  selectModelForShotState,
  sendRoomMessageState,
  syncNeedsMeState,
  utf8ByteLength
} from './wave3-bridge-core.mjs'
