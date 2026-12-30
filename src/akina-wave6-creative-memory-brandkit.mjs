// Pure-Node ESM Wave 6 Shared Creative Memory, Dependency-DAG SVG BrandKit,
// 4K/1080p Cover Variants, SSRF-Hardened Product URL Importer & Optional Higgsfield Adapter
// for Project Akina 2.0 (`Item #1411`).
// Zero external npm dependencies (`node:*` built-ins only), strictly `$0.00` default local execution.
// Designed to be byte-identically mirrored between `video-studio-core` and `orca-video-studio` Plugin.
// NEVER import this module into any browser or renderer package.

import { execFile } from 'node:child_process'
import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import dns from 'node:dns'
import fs from 'node:fs'
import https from 'node:https'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import {
  buildExecOptions,
  canonicalizeOrNull,
  encodeRgbaPng,
  fail,
  findReservedKeyRecursive,
  findTrustedExecutable,
  invalidSchema,
  isBroadSystemRoot,
  isFiniteNumber,
  isNonEmptyString,
  isPlainObjectStrict,
  lstatOrNull,
  rationalToSeconds,
  readFileNoFollowStrict,
  readJsonStrictNoFollow,
  resolveAuthorizedContextRoots,
  resolveAuthorizedExistingFile,
  resolveAuthorizedOutputPath,
  resolveHealthyTmpDir,
  resolveProjectFileForTool,
  secondsToRational,
  strictlyInside,
  upsertAssetReferenceOnProject
} from './akina-wave4-local-intel.mjs'

const execFileAsync = promisify(execFile)

export const WAVE6_TOOL_NAMES = Object.freeze([
  'ovs_manage_shared_creative_memory',
  'ovs_manage_brandkit',
  'ovs_generate_cover_variants',
  'ovs_import_product_url'
])

const SAFE_SLUG_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/i
const HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/
const MAX_URL_FETCH_BYTES = 2 * 1024 * 1024
const URL_FETCH_TIMEOUT_MS = 8_000
const MAX_REDIRECT_HOPS = 3
const MAX_SVG_BYTES = 512 * 1024
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

const CREATIVE_MEMORY_ACTIONS = Object.freeze([
  'list',
  'get',
  'upsert_soul_character',
  'upsert_product_sku',
  'delete',
  'inherit_into_project'
])
const CREATIVE_MEMORY_ENTITY_TYPES = Object.freeze([
  'soul_character',
  'product_sku',
  'brandkit'
])
const ENTITY_BUCKET_MAP = Object.freeze({
  soul_character: 'soul-characters',
  product_sku: 'product-skus',
  brandkit: 'brandkits'
})

const BRANDKIT_ACTIONS = Object.freeze([
  'get_status',
  'init_or_update',
  'approve_slot',
  'generate_svg_logo_candidates',
  'export_brand_assets'
])
const BRANDKIT_MODES = Object.freeze([
  'apply-existing',
  'extend-partial',
  'create-identity'
])
const BRANDKIT_SLOT_NAMES = Object.freeze([
  'logo_mark',
  'app_icon_svg',
  'watermark_badge',
  'palette_card_svg',
  'lower_third_style',
  'cover_theme_tokens',
  'endcard_template_svg',
  'brand_sheet_md'
])

const COVER_ASPECT_RATIOS = Object.freeze(['16:9', '9:16', '1:1', '4:5'])
const COVER_RESOLUTIONS = Object.freeze(['1080p', '4k'])
const COVER_DIMENSION_TABLE = Object.freeze({
  '4k': Object.freeze({
    '16:9': { width: 3840, height: 2160 },
    '9:16': { width: 2160, height: 3840 },
    '1:1': { width: 2160, height: 2160 },
    '4:5': { width: 2160, height: 2700 }
  }),
  '1080p': Object.freeze({
    '16:9': { width: 1920, height: 1080 },
    '9:16': { width: 1080, height: 1920 },
    '1:1': { width: 1080, height: 1080 },
    '4:5': { width: 1080, height: 1350 }
  })
})

const CAMPAIGN_TIMELINE_MODES = Object.freeze([
  'tv_spot',
  'product_showcase',
  'ugc_review',
  'explainer'
])

const TIMELINE_MODE_SPECS = Object.freeze({
  tv_spot: {
    label: 'TV Spot 16:9',
    width: 1920,
    height: 1080,
    shots: [
      { label: 'Hook Open', durSec: 2.5, note: 'High-contrast silhouette + brand palette sting' },
      { label: 'Problem & Hero', durSec: 4.5, note: 'Macro product reveal with optical rim lighting' },
      { label: 'Proof & CTA', durSec: 3.0, note: 'Selling hook callout + endcard lockup' }
    ]
  },
  product_showcase: {
    label: 'Product Showcase 16:9',
    width: 1920,
    height: 1080,
    shots: [
      { label: 'Hero Turntable', durSec: 4.0, note: 'Studio sweep with specular edge highlights' },
      { label: 'Craft Detail', durSec: 4.0, note: 'Material texture macro + typography callout' },
      { label: 'Brand Packshot', durSec: 2.5, note: 'Locked brand badge + final CTA' }
    ]
  },
  ugc_review: {
    label: 'UGC Review 9:16',
    width: 1080,
    height: 1920,
    shots: [
      { label: 'First-Person Hook', durSec: 2.0, note: 'Direct eye-line + bold safe-zone caption' },
      { label: 'Hands-On Demo', durSec: 5.0, note: 'Real-world usage proof + B-roll cutaway' },
      { label: 'Verdict & CTA', durSec: 3.0, note: 'Creator recommendation + link card' }
    ]
  },
  explainer: {
    label: 'Explainer 16:9',
    width: 1920,
    height: 1080,
    shots: [
      { label: 'Thesis Frame', durSec: 3.0, note: 'Problem statement + kinetic title' },
      { label: 'Mechanism Breakdown', durSec: 5.0, note: '3-step feature callouts synced to VO' },
      { label: 'Summary CTA', durSec: 2.5, note: 'Brand summary card + next action' }
    ]
  }
})

export const HIGGSFIELD_ALLOWED_HOSTS = Object.freeze([
  'api.higgsfield.ai',
  'platform.higgsfield.ai'
])

export const HIGGSFIELD_MODELS = Object.freeze([
  {
    modelId: 'seedance_2_5',
    displayName: 'Seedance 2.5 Cinema I2V/T2V',
    modality: 'video',
    estimatedUsdPerRun: 0.42,
    requiredFields: ['prompt'],
    optionalFields: ['image_url', 'duration_sec', 'aspect_ratio']
  },
  {
    modelId: 'seedance_2_0',
    displayName: 'Seedance 2.0 Motion Video',
    modality: 'video',
    estimatedUsdPerRun: 0.28,
    requiredFields: ['prompt'],
    optionalFields: ['image_url', 'duration_sec', 'aspect_ratio']
  },
  {
    modelId: 'gpt_image_2_6',
    displayName: 'GPT Image 2.6 Studio Still',
    modality: 'image',
    estimatedUsdPerRun: 0.06,
    requiredFields: ['prompt'],
    optionalFields: ['aspect_ratio', 'reference_urls']
  },
  {
    modelId: 'recraft_v4_1',
    displayName: 'Recraft v4.1 Vector & Brand Still',
    modality: 'image',
    estimatedUsdPerRun: 0.05,
    requiredFields: ['prompt'],
    optionalFields: ['style', 'palette_hex', 'aspect_ratio']
  },
  {
    modelId: 'soul_v2',
    displayName: 'Soul v2 Character Portrait Consistency',
    modality: 'image',
    estimatedUsdPerRun: 0.08,
    requiredFields: ['prompt', 'character_id'],
    optionalFields: ['reference_urls', 'seed']
  },
  {
    modelId: 'multi_image_to_3d',
    displayName: 'Multi-Image to 3D Mesh (.glb)',
    modality: '3d',
    estimatedUsdPerRun: 0.24,
    requiredFields: ['image_urls'],
    optionalFields: ['topology_mode']
  },
  {
    modelId: 'seed_audio',
    displayName: 'Seed Audio Foley & Soundtrack',
    modality: 'audio',
    estimatedUsdPerRun: 0.07,
    requiredFields: ['prompt'],
    optionalFields: ['duration_sec']
  },
  {
    modelId: 'brain_activity',
    displayName: 'Brain Activity Motion Dynamics',
    modality: 'video',
    estimatedUsdPerRun: 0.15,
    requiredFields: ['prompt'],
    optionalFields: ['motion_strength', 'duration_sec']
  }
])

const COMMON_WAVE6_PROPS = {
  schemaVersion: { type: 'string' },
  bridgeProtocolVersion: { type: 'string' },
  actor: { type: 'string' },
  applyMode: { type: 'string' },
  botId: { type: 'string' },
  turnTag: { type: 'string' }
}

// ---------------------------------------------------------------------------
// Low-level Atomic IO & Safety Helpers (Never trust caller parents or symlinks)
// ---------------------------------------------------------------------------

function sha256Hex(data) {
  return createHash('sha256').update(data).digest('hex')
}

function writeFileAtomicFsyncStrict(targetPath, data, encoding = 'utf8') {
  const dir = path.dirname(targetPath)
  fs.mkdirSync(dir, { recursive: true })
  const existingSt = lstatOrNull(targetPath)
  if (existingSt) {
    if (existingSt.isSymbolicLink() || !existingSt.isFile() || existingSt.nlink !== 1) {
      throw Object.assign(new Error(`Refusing atomic overwrite on unsafe target: ${targetPath}`), {
        code: 'SANDBOX_VIOLATION',
        statusCode: 403
      })
    }
  }
  const tmpPath = path.join(
    dir,
    `.${path.basename(targetPath)}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  )
  const writeFlags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)
  let fd
  try {
    fd = fs.openSync(tmpPath, writeFlags, 0o600)
    try {
      if (Buffer.isBuffer(data)) {
        fs.writeFileSync(fd, data)
      } else {
        fs.writeFileSync(fd, String(data), encoding)
      }
      fs.fsyncSync(fd)
    } finally {
      fs.closeSync(fd)
    }
    fs.renameSync(tmpPath, targetPath)
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup errors
    }
    throw err
  }
}

function ensureSafeAuthorizedDirAndWrite(targetPath, authorizedRoots, data, encoding = 'utf8', label = 'outputPath') {
  const outRes = resolveAuthorizedOutputPath(targetPath, authorizedRoots, label)
  if (!outRes.ok) return outRes
  writeFileAtomicFsyncStrict(outRes.targetPath, data, encoding)
  return { ok: true, targetPath: outRes.targetPath, rootDir: outRes.rootDir }
}

function validateSafeSlug(rawId, label = 'id') {
  if (typeof rawId !== 'string') {
    return { ok: false, error: invalidSchema(`${label} 必须为非空字符串。`) }
  }
  const trimmed = rawId.trim()
  if (!trimmed || CONTROL_CHAR_RE.test(trimmed) || trimmed.includes('/') || trimmed.includes('\\') || trimmed.includes('..')) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `${label} 包含非法路径字符。`) }
  }
  if (!SAFE_SLUG_RE.test(trimmed)) {
    return { ok: false, error: invalidSchema(`${label} 仅允许 1..64 位字母、数字、下划线或连字符。`) }
  }
  return { ok: true, id: trimmed }
}

function validateSafeRelativeAssetPath(rawPath, label = 'assetPath') {
  if (typeof rawPath !== 'string') {
    return { ok: false, error: invalidSchema(`${label} 必须为字符串。`) }
  }
  const trimmed = rawPath.trim()
  if (!trimmed || trimmed.length > 1024 || CONTROL_CHAR_RE.test(trimmed)) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `${label} 包含非法空值或控制字符。`) }
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed) || /^file:/i.test(trimmed)) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `${label} 不允许 URI 协议。`) }
  }
  const slashNorm = trimmed.replace(/\\/g, '/')
  if (slashNorm.split('/').some((seg) => seg === '..')) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `${label} 检测到路径穿越（..）。`) }
  }
  return { ok: true, value: trimmed }
}

function parsePngIhdrDimensions(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    return null
  }
  const len = buf.readUInt32BE(8)
  const chunkType = buf.subarray(12, 16).toString('ascii')
  if (chunkType !== 'IHDR' || len !== 13) return null
  const width = buf.readUInt32BE(16)
  const height = buf.readUInt32BE(20)
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width <= 0 || height <= 0) {
    return null
  }
  return { width, height }
}

function resolveCreativeMemoryRoot() {
  const envState = typeof process.env.OVS_STATE_DIR === 'string' ? process.env.OVS_STATE_DIR.trim() : ''
  const baseStateDir = envState
    ? path.resolve(envState)
    : path.join(os.homedir(), '.orca', 'video-studio')
  const memoryRoot = path.join(baseStateDir, 'creative-memory')
  if (isBroadSystemRoot(baseStateDir) || isBroadSystemRoot(memoryRoot)) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', '共享创意记忆根目录指向受保护系统目录，已拦截。') }
  }
  // Verify no symlink along existing path prefix from nearest existing parent down (using lstatOrNull for dangling symlinks)
  let probe = memoryRoot
  const segments = []
  try {
    while (!lstatOrNull(probe)) {
      const next = path.dirname(probe)
      if (next === probe) break
      segments.unshift(path.basename(probe))
      probe = next
    }
  } catch (err) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `共享创意记忆路径检查失败：${err?.message || err}`) }
  }
  const probeStat = lstatOrNull(probe)
  if (probeStat && probeStat.isSymbolicLink()) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `共享创意记忆目录包含符号链接：${probe}`) }
  }
  if (probeStat && segments.length > 0 && !probeStat.isDirectory()) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `共享创意记忆父节点不是目录：${probe}`) }
  }
  // Check existing chain
  const canonicalBase = canonicalizeOrNull(probe)
  if (!canonicalBase) {
    return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', '无法解析共享创意记忆父目录。') }
  }
  // Also explicitly verify baseStateDir and memoryRoot themselves are not symlinks if they exist
  for (const checkPath of [baseStateDir, memoryRoot]) {
    const st = lstatOrNull(checkPath)
    if (st) {
      if (st.isSymbolicLink() || !st.isDirectory()) {
        return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `共享创意记忆目录包含符号链接或非目录节点：${checkPath}`) }
      }
    }
  }
  const canonicalMemoryRoot = segments.length > 0 ? path.join(canonicalBase, ...segments) : canonicalBase
  return { ok: true, memoryRoot: canonicalMemoryRoot, baseStateDir: canonicalizeOrNull(baseStateDir) ?? baseStateDir }
}

function resolveCreativeMemoryEntityPath(rootInfo, bucket, safeId, ensureWrite) {
  const bucketDir = path.join(rootInfo.memoryRoot, bucket)
  const targetFile = path.join(bucketDir, `${safeId}.json`)
  // Check symlinks on existing memoryRoot / bucketDir / targetFile BEFORE any mkdir
  for (const checkPath of [rootInfo.memoryRoot, bucketDir]) {
    const st = lstatOrNull(checkPath)
    if (st) {
      if (st.isSymbolicLink() || !st.isDirectory()) {
        return fail(403, 'SANDBOX_VIOLATION', `拒绝符号链接或非目录共享记忆节点：${checkPath}`)
      }
    }
  }
  const targetSt = lstatOrNull(targetFile)
  if (targetSt) {
    if (targetSt.isSymbolicLink() || !targetSt.isFile() || targetSt.nlink !== 1) {
      return fail(403, 'SANDBOX_VIOLATION', `拒绝符号链接或硬链接共享记忆文件：${targetFile}`)
    }
  }
  if (!strictlyInside(rootInfo.memoryRoot, targetFile)) {
    return fail(403, 'SANDBOX_VIOLATION', '共享记忆目标路径超出根目录范围。')
  }
  if (ensureWrite) {
    // Only create directories after passing ancestor & target symlink checks
    fs.mkdirSync(bucketDir, { recursive: true })
    const canBucket = canonicalizeOrNull(bucketDir)
    const canRoot = canonicalizeOrNull(rootInfo.memoryRoot)
    if (!canBucket || !canRoot || !strictlyInside(canRoot, path.join(canBucket, `${safeId}.json`))) {
      return fail(403, 'SANDBOX_VIOLATION', '共享记忆目录规范化校验失败。')
    }
  }
  return { ok: true, filePath: targetFile, bucketDir }
}

function normalizeHexPalette(rawList) {
  if (!Array.isArray(rawList)) return []
  const out = []
  const seen = new Set()
  for (const item of rawList) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().toUpperCase()
    if (!HEX_COLOR_RE.test(trimmed) || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= 12) break
  }
  return out
}

// ---------------------------------------------------------------------------
// Pillar 4 (and shared SSRF Guard): Multi-Layer SSRF HTTPS Validator & Fetcher
// ---------------------------------------------------------------------------

function parseIpv4PartStrict(part) {
  if (!part) return null
  if (/^0x[0-9a-f]+$/i.test(part)) {
    const val = Number.parseInt(part.slice(2), 16)
    return Number.isFinite(val) ? val : null
  }
  if (/^0[0-7]+$/.test(part)) {
    const val = Number.parseInt(part.slice(1), 8)
    return Number.isFinite(val) ? val : null
  }
  if (/^\d+$/.test(part)) {
    const val = Number.parseInt(part, 10)
    return Number.isFinite(val) ? val : null
  }
  return null
}

function parseIpv4Uint32(host) {
  if (net.isIPv4(host)) {
    const [a, b, c, d] = host.split('.').map(Number)
    return (((a << 24) | (b << 16) | (c << 8) | d) >>> 0)
  }
  const parts = host.split('.')
  if (parts.length < 1 || parts.length > 4) return null
  const nums = []
  for (const part of parts) {
    const val = parseIpv4PartStrict(part)
    if (val === null || val < 0) return null
    nums.push(val)
  }
  if (nums.length === 1) {
    return nums[0] <= 0xffffffff ? nums[0] >>> 0 : null
  }
  if (nums.length === 2) {
    const [a, b] = nums
    if (a > 255 || b > 0xffffff) return null
    return (((a << 24) | b) >>> 0)
  }
  if (nums.length === 3) {
    const [a, b, c] = nums
    if (a > 255 || b > 255 || c > 0xffff) return null
    return (((a << 24) | (b << 16) | c) >>> 0)
  }
  const [a, b, c, d] = nums
  if (a > 255 || b > 255 || c > 255 || d > 255) return null
  return (((a << 24) | (b << 16) | (c << 8) | d) >>> 0)
}

function isBlockedIpv4Uint32(ip) {
  const firstOctet = ip >>> 24
  if (firstOctet === 0) return true // 0.0.0.0/8
  if (firstOctet === 10) return true // 10.0.0.0/8
  if ((ip >>> 22) === ((100 << 2) | 1)) return true // 100.64.0.0/10
  if (firstOctet === 127) return true // 127.0.0.0/8
  if ((ip >>> 16) === 0xa9fe) return true // 169.254.0.0/16
  if ((ip >>> 20) === 0xac1) return true // 172.16.0.0/12
  if ((ip >>> 8) === 0xc00000) return true // 192.0.0.0/24
  if ((ip >>> 8) === 0xc00002) return true // 192.0.2.0/24 TEST-NET-1
  if ((ip >>> 16) === 0xc0a8) return true // 192.168.0.0/16
  if ((ip >>> 17) === ((198 << 7) | 9)) return true // 198.18.0.0/15
  if ((ip >>> 28) >= 14) return true // 224.0.0.0/4 multicast + 240.0.0.0/4 reserved
  return false
}

function parseIpv6Groups(rawHost) {
  const unwrapped = rawHost.startsWith('[') && rawHost.endsWith(']') ? rawHost.slice(1, -1) : rawHost
  const zoneIdx = unwrapped.indexOf('%')
  const clean = zoneIdx >= 0 ? unwrapped.slice(0, zoneIdx) : unwrapped
  if (!clean.includes(':') && !net.isIPv6(clean)) return null
  const doubleColonParts = clean.split('::')
  if (doubleColonParts.length > 2) return null

  const parseSide = (side) => {
    if (!side) return []
    const tokens = side.split(':')
    const out = []
    for (let i = 0; i < tokens.length; i += 1) {
      const tok = tokens[i]
      if (tok.includes('.')) {
        if (i !== tokens.length - 1) return null
        const ipv4 = parseIpv4Uint32(tok)
        if (ipv4 === null) return null
        out.push((ipv4 >>> 16) & 0xffff, ipv4 & 0xffff)
      } else {
        if (!/^[0-9a-f]{1,4}$/i.test(tok)) return null
        out.push(Number.parseInt(tok, 16))
      }
    }
    return out
  }

  const left = parseSide(doubleColonParts[0] ?? '')
  const right = doubleColonParts.length === 2 ? parseSide(doubleColonParts[1] ?? '') : []
  if (left === null || right === null) return null
  if (doubleColonParts.length === 1) {
    if (left.length !== 8) return null
    return Uint16Array.from(left)
  }
  const missing = 8 - (left.length + right.length)
  if (missing < 1) return null
  const full = new Uint16Array(8)
  for (let i = 0; i < left.length; i += 1) full[i] = left[i]
  for (let i = 0; i < right.length; i += 1) full[left.length + missing + i] = right[i]
  return full
}

function isBlockedIpv6Groups(groups) {
  if (groups.every((g) => g === 0)) return true // ::
  if (groups.slice(0, 7).every((g) => g === 0) && groups[7] === 1) return true // ::1
  if ((groups[0] & 0xfe00) === 0xfc00) return true // fc00::/7
  if ((groups[0] & 0xffc0) === 0xfe80) return true // fe80::/10
  if ((groups[0] & 0xff00) === 0xff00) return true // ff00::/8
  if (groups[0] === 0x2001 && groups[1] === 0x0db8) return true // 2001:db8::/32
  // IPv4-mapped ::ffff:0:0/96 (covers both dotted ::ffff:127.0.0.1 and hex ::ffff:7f00:1)
  if (groups[0] === 0 && groups[1] === 0 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0xffff) {
    return isBlockedIpv4Uint32(((groups[6] << 16) | groups[7]) >>> 0)
  }
  // IPv4-compatible ::/96
  if (groups[0] === 0 && groups[1] === 0 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0) {
    return isBlockedIpv4Uint32(((groups[6] << 16) | groups[7]) >>> 0)
  }
  // NAT64 64:ff9b::/96
  if (groups[0] === 0x0064 && groups[1] === 0xff9b && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0) {
    return isBlockedIpv4Uint32(((groups[6] << 16) | groups[7]) >>> 0)
  }
  // 6to4 2002::/16
  if (groups[0] === 0x2002) {
    return isBlockedIpv4Uint32(((groups[1] << 16) | groups[2]) >>> 0)
  }
  return false
}

export function isBlockedIpOrHostname(rawHost) {
  if (typeof rawHost !== 'string') return true
  const normalized = rawHost.trim().toLowerCase().replace(/^\[|\]$/g, '').replace(/\.+$/, '')
  if (!normalized || CONTROL_CHAR_RE.test(normalized)) return true
  if (
    normalized === 'localhost' ||
    normalized.endsWith('.localhost') ||
    normalized === 'local' ||
    normalized.endsWith('.local') ||
    normalized === 'internal' ||
    normalized.endsWith('.internal') ||
    normalized === 'metadata.google.internal'
  ) {
    return true
  }
  const ipv4 = parseIpv4Uint32(normalized)
  if (ipv4 !== null) {
    return isBlockedIpv4Uint32(ipv4)
  }
  const ipv6 = parseIpv6Groups(normalized)
  if (ipv6 !== null) {
    return isBlockedIpv6Groups(ipv6)
  }
  return false
}

export async function validateExternalHttpsUrl(rawUrl, options = {}) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return { ok: false, error: invalidSchema('url 必须为非空字符串。') }
  }
  const trimmed = rawUrl.trim()
  if (CONTROL_CHAR_RE.test(trimmed)) {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', 'URL 包含非法控制字符，已拦截。') }
  }
  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', `无效或不受支持的 URL：${trimmed}`) }
  }
  if (parsed.protocol !== 'https:') {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', `仅允许 https:// 协议（收到 ${parsed.protocol}），已拦截。`) }
  }
  if (parsed.username !== '' || parsed.password !== '') {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', 'URL 禁止内嵌用户名或密码凭据，已拦截。') }
  }
  if (parsed.port !== '' && parsed.port !== '443') {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', `仅允许标准 HTTPS 端口 443（收到端口 ${parsed.port}），已拦截。`) }
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.+$/, '')
  if (!hostname || isBlockedIpOrHostname(hostname)) {
    return { ok: false, error: fail(403, 'SSRF_BLOCKED', `禁止访问内网/回环/元数据主机 "${parsed.hostname}"，已拦截。`) }
  }

  const isIpLiteral = parseIpv4Uint32(hostname) !== null || parseIpv6Groups(hostname) !== null
  const customDnsLookup = typeof options.dnsLookup === 'function' ? options.dnsLookup : null
  const shouldLookupDns = Boolean(customDnsLookup) || Boolean(options.resolveDns)

  let resolvedAddrs = []
  if (!isIpLiteral && shouldLookupDns) {
    const lookupFn = customDnsLookup ?? ((h, opts) => dns.promises.lookup(h, opts))
    let records
    try {
      records = await lookupFn(hostname, { all: true, verbatim: true })
    } catch (err) {
      return {
        ok: false,
        error: fail(403, 'SSRF_BLOCKED', `DNS 解析失败 (${hostname})：${err?.message || 'lookup error'}`)
      }
    }
    const list = Array.isArray(records) ? records : records ? [records] : []
    if (list.length === 0) {
      return { ok: false, error: fail(403, 'SSRF_BLOCKED', `DNS 未返回有效地址 (${hostname})，已拦截。`) }
    }
    for (const rec of list) {
      const addr = typeof rec === 'string' ? rec : rec?.address
      if (!addr || isBlockedIpOrHostname(addr)) {
        return {
          ok: false,
          error: fail(403, 'SSRF_BLOCKED', `DNS 解析目标 "${hostname}" 命中受限网段 IP (${addr || 'unknown'})，已拦截。`)
        }
      }
      resolvedAddrs.push({
        address: addr,
        family: typeof rec === 'object' && rec?.family ? rec.family : net.isIPv6(addr) ? 6 : 4
      })
    }
  } else if (isIpLiteral) {
    resolvedAddrs = [{ address: hostname, family: net.isIPv6(hostname) ? 6 : 4 }]
  }

  return {
    ok: true,
    url: parsed.toString(),
    parsed,
    hostname,
    resolvedAddrs
  }
}

async function fetchHttpsPinnedWithRedirects(initialUrl, context = {}) {
  const customFetch = typeof context.httpFetchImpl === 'function' ? context.httpFetchImpl : null
  const dnsLookup = typeof context.dnsLookup === 'function' ? context.dnsLookup : undefined
  let currentUrl = initialUrl

  for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop += 1) {
    const check = await validateExternalHttpsUrl(currentUrl, { resolveDns: true, dnsLookup })
    if (!check.ok) return check.error

    let responseMeta
    if (customFetch) {
      responseMeta = await customFetch(check.url, {
        hop,
        resolvedAddrs: check.resolvedAddrs,
        hostname: check.hostname
      })
    } else {
      const pinned = check.resolvedAddrs[0]
      responseMeta = await new Promise((resolve, reject) => {
        const req = https.request(
          {
            protocol: 'https:',
            hostname: check.hostname,
            port: 443,
            path: `${check.parsed.pathname}${check.parsed.search}`,
            method: 'GET',
            servername: check.hostname,
            rejectUnauthorized: true,
            timeout: URL_FETCH_TIMEOUT_MS,
            headers: {
              'User-Agent': 'OrcaVideoStudio/2.0 (SafeProductImporter)',
              Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'
            },
            ...(pinned
              ? {
                  lookup: (_host, opts, cb) => {
                    if (typeof opts === 'function') {
                      opts(null, pinned.address, pinned.family)
                    } else if (opts && opts.all) {
                      cb(null, [{ address: pinned.address, family: pinned.family }])
                    } else {
                      cb(null, pinned.address, pinned.family)
                    }
                  }
                }
              : {})
          },
          (res) => {
            const status = res.statusCode ?? 0
            const location = res.headers?.location ? String(res.headers.location) : null
            if (status >= 300 && status < 400 && location) {
              res.resume()
              resolve({ status, location, body: '' })
              return
            }
            const chunks = []
            let totalBytes = 0
            let aborted = false
            res.on('data', (chunk) => {
              if (aborted) return
              totalBytes += chunk.length
              if (totalBytes > MAX_URL_FETCH_BYTES) {
                aborted = true
                res.destroy()
                reject(Object.assign(new Error('Response exceeds 2 MiB cap'), { code: 'PAYLOAD_TOO_LARGE', statusCode: 413 }))
                return
              }
              chunks.push(chunk)
            })
            res.on('end', () => {
              if (aborted) return
              resolve({ status, location: null, body: Buffer.concat(chunks).toString('utf8') })
            })
            res.on('error', reject)
          }
        )
        req.on('timeout', () => {
          req.destroy(Object.assign(new Error('HTTPS fetch timed out after 8000ms'), { code: 'TIMEOUT', statusCode: 504 }))
        })
        req.on('error', reject)
        req.end()
      })
    }

    const status = Number(responseMeta?.status ?? 200)
    if (status >= 300 && status < 400) {
      if (hop >= MAX_REDIRECT_HOPS) {
        return fail(403, 'SSRF_BLOCKED', `重定向超过最大限制（${MAX_REDIRECT_HOPS} 跳），已拦截。`)
      }
      const loc = responseMeta?.location
      if (!loc || typeof loc !== 'string') {
        return fail(400, 'INVALID_REDIRECT', '重定向响应缺少 Location 头。')
      }
      let nextUrl
      try {
        nextUrl = new URL(loc, check.url).toString()
      } catch {
        return fail(403, 'SSRF_BLOCKED', `非法重定向目标：${loc}`)
      }
      currentUrl = nextUrl
      continue
    }

    if (status < 200 || status >= 400) {
      return fail(502, 'UPSTREAM_ERROR', `目标页面返回异常状态码 ${status}。`)
    }
    const body = typeof responseMeta?.body === 'string' ? responseMeta.body : ''
    if (Buffer.byteLength(body, 'utf8') > MAX_URL_FETCH_BYTES) {
      return fail(413, 'PAYLOAD_TOO_LARGE', '目标页面大小超过 2 MiB 上限，已拦截。')
    }
    return { ok: true, finalUrl: check.url, html: body }
  }

  return fail(403, 'SSRF_BLOCKED', '重定向次数超限。')
}

// ---------------------------------------------------------------------------
// Pillar 1: Cross-Project Shared Creative Memory (`ovs_manage_shared_creative_memory`)
// ---------------------------------------------------------------------------

function normalizeSoulPayload(rawId, rawPayload = {}) {
  if (!isPlainObjectStrict(rawPayload)) {
    return { ok: false, error: invalidSchema('payload 必须为 JSON 对象。') }
  }
  const resolvedId = rawId ?? rawPayload.characterId
  const idCheck = validateSafeSlug(resolvedId, 'characterId')
  if (!idCheck.ok) return idCheck
  if (rawId && rawPayload.characterId && rawId.trim() !== rawPayload.characterId.trim()) {
    return { ok: false, error: invalidSchema('id 与 payload.characterId 不一致。') }
  }
  if (!isNonEmptyString(rawPayload.displayName, 160)) {
    return { ok: false, error: invalidSchema('payload.displayName 必须为非空字符串。') }
  }
  const refPaths = []
  if (rawPayload.referenceAssetPaths !== undefined) {
    if (!Array.isArray(rawPayload.referenceAssetPaths) || rawPayload.referenceAssetPaths.length > 32) {
      return { ok: false, error: invalidSchema('referenceAssetPaths 必须为长度 <= 32 的数组。') }
    }
    for (const p of rawPayload.referenceAssetPaths) {
      const check = validateSafeRelativeAssetPath(p, 'referenceAssetPath')
      if (!check.ok) return check
      refPaths.push(check.value)
    }
  }
  const colorAnchors = Array.isArray(rawPayload.colorAnchors)
    ? rawPayload.colorAnchors.filter((c) => typeof c === 'string' && c.trim()).map((c) => c.trim().slice(0, 48)).slice(0, 12)
    : []
  const nowIso = new Date().toISOString()
  return {
    ok: true,
    entityType: 'soul_character',
    id: idCheck.id,
    record: {
      characterId: idCheck.id,
      displayName: rawPayload.displayName.trim(),
      description: typeof rawPayload.description === 'string' ? rawPayload.description.trim().slice(0, 1000) : '',
      styleNotes: typeof rawPayload.styleNotes === 'string' ? rawPayload.styleNotes.trim().slice(0, 1000) : '',
      referenceAssetPaths: refPaths,
      colorAnchors,
      ...(rawPayload.voiceProfile !== undefined ? { voiceProfile: rawPayload.voiceProfile } : {}),
      updatedAtIso: isNonEmptyString(rawPayload.updatedAtIso, 64) ? rawPayload.updatedAtIso.trim() : nowIso
    }
  }
}

async function normalizeProductSkuPayload(rawId, rawPayload = {}, context = {}) {
  if (!isPlainObjectStrict(rawPayload)) {
    return { ok: false, error: invalidSchema('payload 必须为 JSON 对象。') }
  }
  const resolvedId = rawId ?? rawPayload.skuId
  const idCheck = validateSafeSlug(resolvedId, 'skuId')
  if (!idCheck.ok) return idCheck
  if (rawId && rawPayload.skuId && rawId.trim() !== rawPayload.skuId.trim()) {
    return { ok: false, error: invalidSchema('id 与 payload.skuId 不一致。') }
  }
  if (!isNonEmptyString(rawPayload.name, 160)) {
    return { ok: false, error: invalidSchema('payload.name 必须为非空字符串。') }
  }
  let safeUrl
  if (rawPayload.url !== undefined && rawPayload.url !== null && String(rawPayload.url).trim() !== '') {
    const urlCheck = await validateExternalHttpsUrl(rawPayload.url, {
      dnsLookup: typeof context.dnsLookup === 'function' ? context.dnsLookup : undefined
    })
    if (!urlCheck.ok) return urlCheck
    safeUrl = urlCheck.url
  }
  let logoAssetPath
  if (rawPayload.logoAssetPath !== undefined && rawPayload.logoAssetPath !== null && String(rawPayload.logoAssetPath).trim() !== '') {
    const lp = validateSafeRelativeAssetPath(rawPayload.logoAssetPath, 'logoAssetPath')
    if (!lp.ok) return lp
    logoAssetPath = lp.value
  }
  const productAssetPaths = []
  if (rawPayload.productAssetPaths !== undefined) {
    if (!Array.isArray(rawPayload.productAssetPaths) || rawPayload.productAssetPaths.length > 32) {
      return { ok: false, error: invalidSchema('productAssetPaths 必须为长度 <= 32 的数组。') }
    }
    for (const p of rawPayload.productAssetPaths) {
      const check = validateSafeRelativeAssetPath(p, 'productAssetPath')
      if (!check.ok) return check
      productAssetPaths.push(check.value)
    }
  }
  const sellingHooks = Array.isArray(rawPayload.sellingHooks)
    ? rawPayload.sellingHooks.filter((h) => typeof h === 'string' && h.trim()).map((h) => h.trim().slice(0, 240)).slice(0, 16)
    : []
  const forbiddenClaims = Array.isArray(rawPayload.forbiddenClaims)
    ? rawPayload.forbiddenClaims.filter((h) => typeof h === 'string' && h.trim()).map((h) => h.trim().slice(0, 240)).slice(0, 16)
    : []
  const brandPaletteHex = normalizeHexPalette(rawPayload.brandPaletteHex)
  const nowIso = new Date().toISOString()

  return {
    ok: true,
    entityType: 'product_sku',
    id: idCheck.id,
    record: {
      skuId: idCheck.id,
      name: rawPayload.name.trim(),
      ...(safeUrl ? { url: safeUrl } : {}),
      description: typeof rawPayload.description === 'string' ? rawPayload.description.trim().slice(0, 1000) : '',
      brandPaletteHex,
      sellingHooks,
      forbiddenClaims,
      ...(logoAssetPath ? { logoAssetPath } : {}),
      productAssetPaths,
      updatedAtIso: isNonEmptyString(rawPayload.updatedAtIso, 64) ? rawPayload.updatedAtIso.trim() : nowIso
    }
  }
}

function readCreativeMemoryEntities(rootInfo, filterEntityType) {
  const typesToScan = filterEntityType ? [filterEntityType] : CREATIVE_MEMORY_ENTITY_TYPES
  const items = []
  for (const entityType of typesToScan) {
    const bucket = ENTITY_BUCKET_MAP[entityType]
    const bucketDir = path.join(rootInfo.memoryRoot, bucket)
    const dirStat = lstatOrNull(bucketDir)
    if (!dirStat) continue
    if (dirStat.isSymbolicLink() || !dirStat.isDirectory()) {
      return { ok: false, error: fail(403, 'SANDBOX_VIOLATION', `拒绝符号链接目录：${bucketDir}`) }
    }
    const entries = fs.readdirSync(bucketDir, { withFileTypes: true })
    for (const entry of entries) {
      if (!entry.name.endsWith('.json') || entry.name.startsWith('.')) continue
      if (entry.isSymbolicLink() || !entry.isFile()) continue
      const full = path.join(bucketDir, entry.name)
      const st = fs.lstatSync(full)
      if (st.isSymbolicLink() || !st.isFile() || st.nlink !== 1) continue
      try {
        const parsed = readJsonStrictNoFollow(full)
        const id = entry.name.slice(0, -5)
        items.push({ entityType, id, record: parsed, filePath: full })
      } catch {
        // Skip malformed or untrusted entries
      }
    }
  }
  return { ok: true, items }
}

function readSingleCreativeMemoryEntity(rootInfo, entityType, id) {
  const idCheck = validateSafeSlug(id, 'id')
  if (!idCheck.ok) return idCheck
  const types = entityType ? [entityType] : CREATIVE_MEMORY_ENTITY_TYPES
  for (const et of types) {
    const bucket = ENTITY_BUCKET_MAP[et]
    const pathRes = resolveCreativeMemoryEntityPath(rootInfo, bucket, idCheck.id, false)
    if (!pathRes.ok) return pathRes
    if (!lstatOrNull(pathRes.filePath)) continue
    try {
      const record = readJsonStrictNoFollow(pathRes.filePath)
      return { ok: true, entityType: et, id: idCheck.id, record, filePath: pathRes.filePath }
    } catch (err) {
      return fail(err?.statusCode || 400, 'INVALID_MEMORY_RECORD', err?.message || '共享记忆记录读取失败。')
    }
  }
  return fail(404, 'MEMORY_ENTITY_NOT_FOUND', `未找到共享创意记忆实体 ${idCheck.id}。`)
}

export async function manageSharedCreativeMemory(args = {}, context = {}) {
  const rootRes = resolveCreativeMemoryRoot()
  if (!rootRes.ok) return rootRes.error
  const action = args.action

  if (action === 'list') {
    const scanned = readCreativeMemoryEntities(rootRes, args.entityType)
    if (!scanned.ok) return scanned.error
    const souls = scanned.items.filter((i) => i.entityType === 'soul_character').map((i) => i.record)
    const skus = scanned.items.filter((i) => i.entityType === 'product_sku').map((i) => i.record)
    const brandkits = scanned.items.filter((i) => i.entityType === 'brandkit').map((i) => i.record)
    return {
      ok: true,
      creativeMemoryRoot: rootRes.memoryRoot,
      totalCount: scanned.items.length,
      souls,
      skus,
      brandkits,
      items: scanned.items.map(({ entityType, id, record }) => ({ entityType, id, record })),
      summaryZh: `共享创意记忆库共 ${scanned.items.length} 项（Soul 角色 ${souls.length} / SKU 产品 ${skus.length} / BrandKit ${brandkits.length}）。`
    }
  }

  if (action === 'get') {
    if (!args.id) return invalidSchema('action="get" 必须提供 id。')
    const found = readSingleCreativeMemoryEntity(rootRes, args.entityType, args.id)
    if (!found.ok) return found
    return {
      ok: true,
      creativeMemoryRoot: rootRes.memoryRoot,
      entityType: found.entityType,
      id: found.id,
      record: found.record,
      filePath: found.filePath
    }
  }

  if (action === 'upsert_soul_character') {
    const norm = normalizeSoulPayload(args.id, args.payload ?? {})
    if (!norm.ok) return norm.error
    const pathRes = resolveCreativeMemoryEntityPath(rootRes, ENTITY_BUCKET_MAP.soul_character, norm.id, true)
    if (!pathRes.ok) return pathRes
    writeFileAtomicFsyncStrict(pathRes.filePath, `${JSON.stringify(norm.record, null, 2)}\n`, 'utf8')
    return {
      ok: true,
      creativeMemoryRoot: rootRes.memoryRoot,
      entityType: 'soul_character',
      id: norm.id,
      record: norm.record,
      filePath: pathRes.filePath,
      summaryZh: `已写入共享 Soul 角色资产 "${norm.record.displayName}" (${norm.id})。`
    }
  }

  if (action === 'upsert_product_sku') {
    const norm = await normalizeProductSkuPayload(args.id, args.payload ?? {}, context)
    if (!norm.ok) return norm.error
    const pathRes = resolveCreativeMemoryEntityPath(rootRes, ENTITY_BUCKET_MAP.product_sku, norm.id, true)
    if (!pathRes.ok) return pathRes
    writeFileAtomicFsyncStrict(pathRes.filePath, `${JSON.stringify(norm.record, null, 2)}\n`, 'utf8')
    return {
      ok: true,
      creativeMemoryRoot: rootRes.memoryRoot,
      entityType: 'product_sku',
      id: norm.id,
      record: norm.record,
      filePath: pathRes.filePath,
      summaryZh: `已写入共享 SKU 产品资产 "${norm.record.name}" (${norm.id})。`
    }
  }

  if (action === 'delete') {
    if (!args.id) return invalidSchema('action="delete" 必须提供 id。')
    const found = readSingleCreativeMemoryEntity(rootRes, args.entityType, args.id)
    if (!found.ok) return found
    fs.unlinkSync(found.filePath)
    return {
      ok: true,
      deleted: true,
      entityType: found.entityType,
      id: found.id,
      summaryZh: `已从共享创意记忆移除 ${found.entityType}:${found.id}。`
    }
  }

  if (action === 'inherit_into_project') {
    const projRes = resolveProjectFileForTool(args, context)
    if (!projRes.ok) return projRes
    let project
    try {
      project = readJsonStrictNoFollow(projRes.filePath)
    } catch (err) {
      return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
    }

    if (args.timelineId !== undefined) {
      const timelines = Array.isArray(project.timelines) ? project.timelines : []
      const exists = timelines.length > 0
        ? timelines.some((t) => t?.id === args.timelineId)
        : (project.activeTimelineId || 'tl_main') === args.timelineId
      if (!exists) {
        return fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${args.timelineId}。`)
      }
    }

    const targets = []
    if (args.id) {
      const one = readSingleCreativeMemoryEntity(rootRes, args.entityType, args.id)
      if (!one.ok) return one
      targets.push(one)
    }
    const payload = isPlainObjectStrict(args.payload) ? args.payload : {}
    if (Array.isArray(payload.characterIds)) {
      for (const cid of payload.characterIds) {
        const one = readSingleCreativeMemoryEntity(rootRes, 'soul_character', cid)
        if (!one.ok) return one
        targets.push(one)
      }
    }
    if (Array.isArray(payload.skuIds)) {
      for (const sid of payload.skuIds) {
        const one = readSingleCreativeMemoryEntity(rootRes, 'product_sku', sid)
        if (!one.ok) return one
        targets.push(one)
      }
    }
    if (typeof payload.brandkitId === 'string' && payload.brandkitId.trim()) {
      const one = readSingleCreativeMemoryEntity(rootRes, 'brandkit', payload.brandkitId.trim())
      if (!one.ok) return one
      targets.push(one)
    }

    if (targets.length === 0) {
      return invalidSchema('inherit_into_project 需要提供 id 或 payload.{characterIds, skuIds, brandkitId}。')
    }

    let nextProject = { ...project }
    const existingBible = isPlainObjectStrict(project.visualBible) ? project.visualBible : {}
    const mergedPalette = [...(Array.isArray(existingBible.palette) ? existingBible.palette : [])]
    const mergedRefIds = [...(Array.isArray(existingBible.referenceAssetIds) ? existingBible.referenceAssetIds : [])]
    let nextTypographyRule = existingBible.typographyRule
    let nextAntiPlasticNotes = existingBible.antiPlasticNotes

    const inheritedItems = []
    for (const item of targets) {
      if (item.entityType === 'soul_character') {
        const r = item.record
        const assetId = `soul_${r.characterId}`
        if (!mergedRefIds.includes(assetId) && mergedRefIds.length < 32) mergedRefIds.push(assetId)
        const hexColors = normalizeHexPalette(r.colorAnchors)
        for (const c of hexColors) {
          if (!mergedPalette.includes(c) && mergedPalette.length < 12) mergedPalette.push(c)
        }
        if (!nextAntiPlasticNotes && r.styleNotes) {
          nextAntiPlasticNotes = r.styleNotes.slice(0, 300)
        }
        const already = Array.isArray(nextProject.assetReferences)
          ? nextProject.assetReferences.find((a) => a?.id === assetId)
          : null
        if (!already) {
          nextProject = upsertAssetReferenceOnProject(nextProject, {
            id: assetId,
            kind: 'character',
            name: r.displayName,
            description: r.description || r.styleNotes || r.displayName,
            canonicalTraitTokens: [
              'shared_soul',
              r.characterId,
              ...(r.colorAnchors ?? []).slice(0, 4)
            ].filter(Boolean),
            referenceUris: r.referenceAssetPaths?.length
              ? r.referenceAssetPaths
              : [`ovs://creative-memory/soul-characters/${r.characterId}`],
            ...(hexColors.length > 0 ? { brandHexColors: hexColors } : {}),
            metadata: {
              inheritedFromSharedMemory: true,
              characterId: r.characterId,
              styleNotes: r.styleNotes
            }
          })
        }
        inheritedItems.push({ entityType: 'soul_character', id: r.characterId, assetId })
      } else if (item.entityType === 'product_sku') {
        const r = item.record
        const assetId = `sku_${r.skuId}`
        if (!mergedRefIds.includes(assetId) && mergedRefIds.length < 32) mergedRefIds.push(assetId)
        const hexColors = normalizeHexPalette(r.brandPaletteHex)
        for (const c of hexColors) {
          if (!mergedPalette.includes(c) && mergedPalette.length < 12) mergedPalette.push(c)
        }
        const already = Array.isArray(nextProject.assetReferences)
          ? nextProject.assetReferences.find((a) => a?.id === assetId)
          : null
        if (!already) {
          const uris = [
            ...(r.logoAssetPath ? [r.logoAssetPath] : []),
            ...(r.productAssetPaths ?? []),
            ...(r.url ? [r.url] : [])
          ]
          nextProject = upsertAssetReferenceOnProject(nextProject, {
            id: assetId,
            kind: 'product_sku',
            name: r.name,
            description: r.description || r.name,
            canonicalTraitTokens: [
              'shared_sku',
              r.skuId,
              ...(r.sellingHooks ?? []).slice(0, 4)
            ].filter(Boolean),
            referenceUris: uris.length > 0 ? uris : [`ovs://creative-memory/product-skus/${r.skuId}`],
            ...(hexColors.length > 0 ? { brandHexColors: hexColors } : {}),
            metadata: {
              inheritedFromSharedMemory: true,
              skuId: r.skuId,
              sellingHooks: r.sellingHooks ?? [],
              forbiddenClaims: r.forbiddenClaims ?? []
            }
          })
        }
        inheritedItems.push({ entityType: 'product_sku', id: r.skuId, assetId })
      } else if (item.entityType === 'brandkit') {
        const r = item.record
        const assetId = `brandkit_${r.brandkitId}`
        if (!mergedRefIds.includes(assetId) && mergedRefIds.length < 32) mergedRefIds.push(assetId)
        const hexColors = normalizeHexPalette(r.paletteHex)
        for (const c of hexColors) {
          if (!mergedPalette.includes(c) && mergedPalette.length < 12) mergedPalette.push(c)
        }
        if (!nextTypographyRule && r.typography?.headingFont) {
          nextTypographyRule = `${r.typography.headingFont} / ${r.typography.bodyFont || r.typography.headingFont}`.slice(0, 200)
        }
        const already = Array.isArray(nextProject.assetReferences)
          ? nextProject.assetReferences.find((a) => a?.id === assetId)
          : null
        if (!already) {
          nextProject = upsertAssetReferenceOnProject(nextProject, {
            id: assetId,
            kind: 'brand_palette',
            name: r.brandkitId,
            description: `Shared BrandKit ${r.brandkitId}`,
            canonicalTraitTokens: ['shared_brandkit', r.brandkitId],
            referenceUris: [`ovs://creative-memory/brandkits/${r.brandkitId}`],
            ...(hexColors.length > 0 ? { brandHexColors: hexColors } : {}),
            metadata: {
              inheritedFromSharedMemory: true,
              brandkitId: r.brandkitId
            }
          })
        }
        inheritedItems.push({ entityType: 'brandkit', id: r.brandkitId, assetId })
      }
    }

    const nowIso = new Date().toISOString()
    const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
    nextProject = {
      ...nextProject,
      revision: nextRevision,
      updatedAt: nowIso,
      visualBible: {
        ...existingBible,
        ...(mergedPalette.length > 0 ? { palette: mergedPalette } : {}),
        ...(mergedRefIds.length > 0 ? { referenceAssetIds: mergedRefIds } : {}),
        ...(nextTypographyRule ? { typographyRule: nextTypographyRule } : {}),
        ...(nextAntiPlasticNotes ? { antiPlasticNotes: nextAntiPlasticNotes } : {}),
        updatedAtIso: nowIso
      }
    }

    // Preserve #1217 isolation: only annotate metadata on non-main target timeline if explicitly passed
    if (args.timelineId && Array.isArray(nextProject.timelines)) {
      nextProject = {
        ...nextProject,
        timelines: nextProject.timelines.map((tl) => {
          if (tl?.id !== args.timelineId) return tl
          const prevMeta = isPlainObjectStrict(tl.metadata) ? tl.metadata : {}
          const prevInherited = Array.isArray(prevMeta.inheritedCreativeMemoryIds)
            ? prevMeta.inheritedCreativeMemoryIds
            : []
          const nextInherited = [...new Set([...prevInherited, ...inheritedItems.map((x) => x.id)])]
          return {
            ...tl,
            updatedAt: nowIso,
            metadata: {
              ...prevMeta,
              inheritedCreativeMemoryIds: nextInherited
            }
          }
        })
      }
    }

    writeFileAtomicFsyncStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
    context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

    return {
      ok: true,
      projectPath: projRes.filePath,
      revision: nextProject.revision,
      inheritedCount: inheritedItems.length,
      inheritedItems,
      visualBible: nextProject.visualBible,
      summaryZh: `已无损继承 ${inheritedItems.length} 项共享创意记忆到当前工程 visualBible（原时间轴 tl_main 未改动）。`
    }
  }

  return invalidSchema(`不支持的 action: ${String(action)}`)
}

// ---------------------------------------------------------------------------
// Pillar 2: Strict SVG Sanitizer, 3 Akina Logo Candidates & BrandKit DAG
// ---------------------------------------------------------------------------

const NAMED_XML_ENTITIES = Object.freeze({
  colon: ':',
  tab: '\t',
  newline: '\n',
  nbsp: '\u00a0',
  sol: '/',
  bsol: '\\',
  lpar: '(',
  rpar: ')',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  amp: '&'
})

function decodeXmlEntitiesBounded(input) {
  let cur = input
  for (let pass = 0; pass < 4; pass += 1) {
    const next = cur
      .replace(/&#x([0-9a-f]+);?/gi, (m, hex) => {
        const cp = Number.parseInt(hex, 16)
        if (!Number.isFinite(cp) || cp < 0 || cp > 0x10ffff) return m
        return String.fromCodePoint(cp)
      })
      .replace(/&#(\d+);?/g, (m, dec) => {
        const cp = Number.parseInt(dec, 10)
        if (!Number.isFinite(cp) || cp < 0 || cp > 0x10ffff) return m
        return String.fromCodePoint(cp)
      })
      .replace(/&([a-z]+);/gi, (m, name) => {
        const key = name.toLowerCase()
        return Object.prototype.hasOwnProperty.call(NAMED_XML_ENTITIES, key)
          ? NAMED_XML_ENTITIES[key]
          : m
      })
    if (next === cur) break
    cur = next
  }
  return cur
}

function checkSvgVariantSafety(variant) {
  if (variant.includes('\0')) {
    return fail(400, 'UNSAFE_SVG', 'SVG 包含 NUL 空字节，已拦截。')
  }
  // Strip ONLY exact standard SVG/XLink namespace declarations before checking for external URLs
  const stripped = variant
    .replace(/\bxmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/gi, '')
    .replace(/\bxmlns:xlink\s*=\s*["']http:\/\/www\.w3\.org\/1999\/xlink["']/gi, '')
  const schemeCollapsed = stripped.replace(/[\u0000-\u0020\u007f]+/g, '')

  if (/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(stripped) || /<\?xml-stylesheet\b/i.test(stripped)) {
    return fail(400, 'UNSAFE_SVG', 'SVG 禁止包含 DOCTYPE/ENTITY 或外部样式处理指令。')
  }
  if (
    /<\s*\/?\s*(?:script|foreignObject|iframe|object|embed|applet|frame|frameset|meta|link|base|animate|animateTransform|animateMotion|animateColor|set|discard|handler|listener)\b/i.test(
      stripped
    )
  ) {
    return fail(400, 'UNSAFE_SVG', 'SVG 包含被禁用的危险标签（script/foreignObject/iframe/animate/set 等）。')
  }
  if (
    /\battributeName\s*=\s*(?:["']\s*(?:on[a-z0-9_-]*|href|xlink:href|src|style|data|action|formaction)\s*["']|(?:on[a-z0-9_-]*|href|xlink:href|src|style|data|action|formaction)\b)/i.test(
      stripped
    )
  ) {
    return fail(400, 'UNSAFE_SVG', 'SVG 禁止动画修改危险属性（attributeName）。')
  }
  if (/\bon[a-z0-9_-]+\s*=/i.test(stripped)) {
    return fail(400, 'UNSAFE_SVG', 'SVG 禁止包含内联事件处理器（on*=）。')
  }
  if (/@import\b|expression\s*\(/i.test(stripped)) {
    return fail(400, 'UNSAFE_SVG', 'SVG 禁止包含 CSS @import 或 expression()。')
  }
  for (const cand of [stripped, schemeCollapsed]) {
    if (/\b(?:javascript|vbscript|data)\s*:/i.test(cand)) {
      return fail(400, 'UNSAFE_SVG', 'SVG 禁止包含脚本或 data URI。')
    }
    if (/\b(?:https?|file|ftp)\s*:/i.test(cand)) {
      return fail(400, 'UNSAFE_SVG', 'SVG 禁止引用外部 http(s)/file/ftp URL。')
    }
    if (/(?:href|xlink:href|src|to|from|values|data|action|formaction)\s*=\s*["']\s*\/\/|url\(\s*["']?\s*\/\//i.test(cand)) {
      return fail(400, 'UNSAFE_SVG', 'SVG 禁止使用协议相对外部路径 (//...)。')
    }
  }
  return null
}

export function sanitizeSvgStrict(rawSvg) {
  if (typeof rawSvg !== 'string' || !rawSvg.trim()) {
    return fail(400, 'UNSAFE_SVG', 'SVG 内容不能为空。')
  }
  if (Buffer.byteLength(rawSvg, 'utf8') > MAX_SVG_BYTES) {
    return fail(400, 'UNSAFE_SVG', 'SVG 体积超过 512 KiB 安全上限。')
  }
  if (rawSvg.includes('\0')) {
    return fail(400, 'UNSAFE_SVG', 'SVG 包含 NUL 空字节，已拦截。')
  }
  const trimmed = rawSvg.trim()
  if (!/<svg\b/i.test(trimmed) || !/<\/svg\s*>/i.test(trimmed)) {
    return fail(400, 'UNSAFE_SVG', '缺少有效 <svg>...</svg> 根元素。')
  }
  const rawErr = checkSvgVariantSafety(trimmed)
  if (rawErr) return rawErr

  const decoded = decodeXmlEntitiesBounded(trimmed)
  const decodedErr = checkSvgVariantSafety(decoded)
  if (decodedErr) return decodedErr

  return { ok: true, svg: trimmed }
}

function buildAkinaLogoCandidates(paletteHex) {
  const cPrimary = paletteHex[0] || '#38BDF8'
  const cSecondary = paletteHex[1] || '#6366F1'
  const cAmber = paletteHex[2] || '#F59E0B'
  const cDeep = '#0A0D14'
  const cSurface = '#111827'

  const wrapSquircle = (idPrefix, innerMarkup) => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
  <defs>
    <linearGradient id="${idPrefix}-bg" x1="120" y1="100" x2="904" y2="924" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#141C2F" />
      <stop offset="55%" stop-color="${cDeep}" />
      <stop offset="100%" stop-color="#06080E" />
    </linearGradient>
    <radialGradient id="${idPrefix}-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(512 456) rotate(90) scale(410 410)">
      <stop offset="0%" stop-color="${cPrimary}" stop-opacity="0.18" />
      <stop offset="55%" stop-color="${cSecondary}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${cDeep}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="${idPrefix}-bevel" x1="160" y1="100" x2="864" y2="924" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#94A3B8" stop-opacity="0.34" />
      <stop offset="50%" stop-color="${cPrimary}" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#1E293B" stop-opacity="0.5" />
    </linearGradient>
    <linearGradient id="${idPrefix}-pri" x1="260" y1="260" x2="764" y2="764" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E0F2FE" />
      <stop offset="45%" stop-color="${cPrimary}" />
      <stop offset="100%" stop-color="${cSecondary}" />
    </linearGradient>
    <linearGradient id="${idPrefix}-amb" x1="620" y1="260" x2="760" y2="400" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FCD34D" />
      <stop offset="100%" stop-color="${cAmber}" />
    </linearGradient>
  </defs>
  <path d="M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z" fill="url(#${idPrefix}-bg)" />
  <path d="M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z" fill="url(#${idPrefix}-glow)" />
  <path d="M 512 103 C 746 103, 821 103, 871 153 C 921 203, 921 278, 921 512 C 921 746, 921 821, 871 871 C 821 921, 746 921, 512 921 C 278 921, 203 921, 153 871 C 103 821, 103 746, 103 512 C 103 278, 103 203, 153 153 C 203 103, 278 103, 512 103 Z" stroke="url(#${idPrefix}-bevel)" stroke-width="6" />
  ${innerMarkup}
</svg>`

  const wrapMark512 = (idPrefix, innerMarkup1024) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" fill="none">
  <defs>
    <linearGradient id="${idPrefix}-pri" x1="120" y1="120" x2="392" y2="392" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E0F2FE" />
      <stop offset="45%" stop-color="${cPrimary}" />
      <stop offset="100%" stop-color="${cSecondary}" />
    </linearGradient>
    <linearGradient id="${idPrefix}-amb" x1="300" y1="120" x2="380" y2="210" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FCD34D" />
      <stop offset="100%" stop-color="${cAmber}" />
    </linearGradient>
  </defs>
  <rect x="24" y="24" width="464" height="464" rx="108" fill="${cDeep}" stroke="${cSurface}" stroke-width="6" />
  <g transform="scale(0.5)">
    ${innerMarkup1024}
  </g>
</svg>`

  // Candidate 1: Anamorphic Aperture Blade (6-blade optical cinema iris + prism core + amber calibration pip)
  const cand1Inner = `
  <circle cx="512" cy="512" r="276" fill="#070A11" stroke="#1E293B" stroke-width="6" />
  <path d="M 716 346 A 262 262 0 1 1 650 288" stroke="url(#akina-c1-pri)" stroke-width="32" stroke-linecap="round" />
  <path d="M 512 292 L 664 380 L 588 468 L 436 380 Z" fill="${cPrimary}" fill-opacity="0.24" stroke="${cPrimary}" stroke-opacity="0.65" stroke-width="4" />
  <path d="M 702 404 L 702 580 L 588 552 L 588 376 Z" fill="${cSecondary}" fill-opacity="0.22" stroke="${cSecondary}" stroke-opacity="0.55" stroke-width="4" />
  <path d="M 664 644 L 512 732 L 436 644 L 588 556 Z" fill="${cPrimary}" fill-opacity="0.20" stroke="${cPrimary}" stroke-opacity="0.55" stroke-width="4" />
  <path d="M 512 732 L 360 644 L 436 556 L 588 644 Z" fill="${cSecondary}" fill-opacity="0.18" stroke="${cSecondary}" stroke-opacity="0.5" stroke-width="4" />
  <path d="M 322 620 L 322 444 L 436 472 L 436 648 Z" fill="${cPrimary}" fill-opacity="0.22" stroke="${cPrimary}" stroke-opacity="0.55" stroke-width="4" />
  <path d="M 360 380 L 512 292 L 588 380 L 436 468 Z" fill="${cSecondary}" fill-opacity="0.26" stroke="${cPrimary}" stroke-opacity="0.7" stroke-width="4" />
  <circle cx="512" cy="512" r="108" fill="#0B111E" stroke="url(#akina-c1-pri)" stroke-width="8" />
  <path d="M 472 444 L 588 512 L 472 580 Z" fill="url(#akina-c1-pri)" />
  <circle cx="716" cy="308" r="22" fill="url(#akina-c1-amb)" />
  <circle cx="716" cy="308" r="36" stroke="${cAmber}" stroke-opacity="0.32" stroke-width="4" />`

  // Candidate 2: Akina Apex Monogram (Twin optical beams forming sculptural "A" + horizon bar + focal pip)
  const cand2Inner = `
  <path d="M 224 296 L 224 238 C 224 228 232 220 242 220 L 300 220" stroke="#334155" stroke-width="12" stroke-linecap="round" />
  <path d="M 800 728 L 800 786 C 800 796 792 804 782 804 L 724 804" stroke="#334155" stroke-width="12" stroke-linecap="round" />
  <circle cx="512" cy="512" r="256" stroke="#1E293B" stroke-width="4" stroke-dasharray="16 14" />
  <path d="M 490 256 L 296 742 L 382 742 L 512 404 L 642 742 L 728 742 L 534 256 Z" fill="url(#akina-c2-pri)" />
  <path d="M 412 572 L 612 572 L 586 636 L 438 636 Z" fill="url(#akina-c2-amb)" />
  <path d="M 474 446 L 568 504 L 474 562 Z" fill="#0A0D14" />
  <circle cx="512" cy="214" r="18" fill="url(#akina-c2-amb)" />`

  // Candidate 3: Prism Frame Ribbon (Interlocking faceted cinema ribbon + spectral bevels + optical ticks)
  const cand3Inner = `
  <path d="M 264 360 C 264 292 318 244 388 244 L 640 244 C 712 244 764 294 764 364 L 764 520 L 672 520 L 672 376 C 672 346 650 326 620 326 L 398 326 C 368 326 346 348 346 378 L 346 646 C 346 676 368 698 398 698 L 532 698 L 532 780 L 388 780 C 318 780 264 728 264 656 Z" fill="url(#akina-c3-pri)" />
  <path d="M 760 664 C 760 732 706 780 636 780 L 444 780 L 444 698 L 626 698 C 656 698 678 676 678 646 L 678 468 L 760 468 Z" fill="${cSecondary}" fill-opacity="0.88" />
  <path d="M 442 426 L 614 512 L 442 598 Z" fill="url(#akina-c3-amb)" />
  <path d="M 464 456 L 574 512 L 464 512 Z" fill="#FFFFFF" fill-opacity="0.22" />
  <rect x="220" y="498" width="28" height="28" rx="6" fill="${cPrimary}" fill-opacity="0.65" />
  <rect x="776" y="498" width="28" height="28" rx="6" fill="${cAmber}" fill-opacity="0.85" />`

  return [
    {
      candidateId: 'anamorphic_aperture_blade',
      titleZh: '光圈棱镜刃 · Anamorphic Aperture Blade',
      titleEn: 'Anamorphic Aperture Blade',
      markFileName: 'anamorphic_aperture_blade.svg',
      appIconFileName: 'app_icon_anamorphic_aperture_blade.svg',
      markSvg: wrapMark512('akina-c1', cand1Inner),
      appIconSvg: wrapSquircle('akina-c1', cand1Inner)
    },
    {
      candidateId: 'akina_apex_monogram',
      titleZh: '极境三角徽标 · Akina Apex Monogram',
      titleEn: 'Akina Apex Monogram',
      markFileName: 'akina_apex_monogram.svg',
      appIconFileName: 'app_icon_akina_apex_monogram.svg',
      markSvg: wrapMark512('akina-c2', cand2Inner),
      appIconSvg: wrapSquircle('akina-c2', cand2Inner)
    },
    {
      candidateId: 'prism_frame_ribbon',
      titleZh: '折光画幅丝带 · Prism Frame Ribbon',
      titleEn: 'Prism Frame Ribbon',
      markFileName: 'prism_frame_ribbon.svg',
      appIconFileName: 'app_icon_prism_frame_ribbon.svg',
      markSvg: wrapMark512('akina-c3', cand3Inner),
      appIconSvg: wrapSquircle('akina-c3', cand3Inner)
    }
  ]
}

function buildAppIconSvgFromLogoSvg(logoSvg, brandkitId, paletteHex) {
  const c0 = paletteHex[0] || '#38BDF8'
  const c1 = paletteHex[1] || '#6366F1'
  // Strip outer <svg ...> and </svg> cleanly to nest inside 1024x1024 squircle
  const inner = logoSvg
    .replace(/^[\s\S]*?<svg\b[^>]*>/i, '')
    .replace(/<\/svg\s*>[\s\S]*$/i, '')
  const viewBoxMatch = /\bviewBox\s*=\s*["']\s*0\s+0\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i.exec(logoSvg)
  const vbW = viewBoxMatch ? Number(viewBoxMatch[1]) : 512
  const vbH = viewBoxMatch ? Number(viewBoxMatch[2]) : 512
  const scale = Math.min(620 / Math.max(1, vbW), 620 / Math.max(1, vbH))
  const tx = Number(((1024 - vbW * scale) / 2).toFixed(2))
  const ty = Number(((1024 - vbH * scale) / 2).toFixed(2))

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
  <defs>
    <linearGradient id="bk-${brandkitId}-sq-bg" x1="120" y1="100" x2="904" y2="924" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#141C2F" />
      <stop offset="100%" stop-color="#070A11" />
    </linearGradient>
    <linearGradient id="bk-${brandkitId}-sq-stroke" x1="160" y1="100" x2="864" y2="924" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${c0}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${c1}" stop-opacity="0.45" />
    </linearGradient>
  </defs>
  <path d="M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z" fill="url(#bk-${brandkitId}-sq-bg)" stroke="url(#bk-${brandkitId}-sq-stroke)" stroke-width="6" />
  <g transform="translate(${tx} ${ty}) scale(${scale.toFixed(4)})">
    ${inner}
  </g>
</svg>`
}

function buildWatermarkBadgeSvg(paletteHex) {
  const accent = paletteHex[0] || '#38BDF8'
  const amber = paletteHex[2] || '#F59E0B'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" fill="none">
  <rect x="16" y="16" width="224" height="224" rx="48" fill="#0A0D14" fill-opacity="0.72" stroke="${accent}" stroke-opacity="0.55" stroke-width="4" />
  <circle cx="128" cy="128" r="64" stroke="${accent}" stroke-width="10" />
  <path d="M 108 94 L 164 128 L 108 162 Z" fill="${accent}" />
  <circle cx="184" cy="72" r="10" fill="${amber}" />
</svg>`
}

function buildPaletteCardSvg(brandkitId, paletteHex) {
  const swatches = paletteHex.slice(0, 6)
  const colW = Math.floor(880 / Math.max(1, swatches.length))
  const rects = swatches
    .map((hex, i) => {
      const x = 60 + i * colW
      return `<rect x="${x}" y="110" width="${colW - 14}" height="210" rx="14" fill="${hex}" stroke="#334155" stroke-width="2" />
  <text x="${x + 12}" y="352" fill="#E2E8F0" font-family="ui-monospace, monospace" font-size="18">${hex}</text>`
    })
    .join('\n  ')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="420" viewBox="0 0 1000 420" fill="none">
  <rect width="1000" height="420" rx="24" fill="#0A0D14" />
  <text x="60" y="68" fill="#F8FAFC" font-family="sans-serif" font-size="26" font-weight="700">BRAND PALETTE · ${brandkitId}</text>
  ${rects}
</svg>`
}

function escapeXmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function buildEndcardTemplateSvg(brandkitId, paletteHex, typography) {
  const primary = paletteHex[0] || '#38BDF8'
  const secondary = paletteHex[1] || '#6366F1'
  const accent = paletteHex[2] || '#F59E0B'
  const headingFont = escapeXmlText(typography.headingFont || 'Inter')
  const bodyFont = escapeXmlText(typography.bodyFont || 'Inter')
  const scale = escapeXmlText(typography.scale || 'editorial_1.25')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <defs>
    <linearGradient id="ec-bg" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0A0D14" />
      <stop offset="100%" stop-color="#111827" />
    </linearGradient>
    <linearGradient id="ec-bar" x1="220" y1="620" x2="820" y2="620" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${primary}" />
      <stop offset="100%" stop-color="${secondary}" />
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#ec-bg)" />
  <rect x="144" y="108" width="1632" height="864" rx="28" stroke="${primary}" stroke-opacity="0.25" stroke-width="3" />
  <text x="220" y="480" fill="#F8FAFC" font-family="${headingFont}, sans-serif" font-size="88" font-weight="700">${escapeXmlText(brandkitId.toUpperCase())}</text>
  <rect x="220" y="540" width="520" height="10" rx="5" fill="url(#ec-bar)" />
  <text x="220" y="620" fill="#94A3B8" font-family="${bodyFont}, sans-serif" font-size="36">Typography Scale: ${scale}</text>
  <circle cx="1640" cy="240" r="24" fill="${accent}" />
</svg>`
}

function buildBrandSheetMarkdown(brandkitId, paletteHex, typography) {
  return [
    `# BrandKit Specification — ${brandkitId}`,
    '',
    '## Palette',
    ...paletteHex.map((h, i) => `- Swatch ${i + 1}: \`${h}\``),
    '',
    '## Typography',
    `- Heading Font: \`${typography.headingFont}\``,
    `- Body Font: \`${typography.bodyFont}\``,
    `- Scale: \`${typography.scale}\``,
    `- Max Font Weights: \`${typography.maxWeights}\``,
    ''
  ].join('\n')
}

function normalizeBrandkitInputs(args, prevState) {
  const rawId = args.brandkitId ?? prevState?.brandkitId ?? 'akina_default'
  const idRes = validateSafeSlug(rawId, 'brandkitId')
  if (!idRes.ok) return idRes

  const paletteHex = args.paletteHex !== undefined
    ? normalizeHexPalette(args.paletteHex)
    : Array.isArray(prevState?.paletteHex) && prevState.paletteHex.length > 0
      ? normalizeHexPalette(prevState.paletteHex)
      : ['#38BDF8', '#6366F1', '#F59E0B', '#0A0D14', '#F8FAFC']

  if (paletteHex.length === 0) {
    return { ok: false, error: invalidSchema('paletteHex 至少需要 1 个合法十六进制颜色（#RRGGBB）。') }
  }

  const prevTypo = isPlainObjectStrict(prevState?.typography) ? prevState.typography : {}
  const rawTypo = isPlainObjectStrict(args.typography) ? args.typography : {}
  const typography = {
    headingFont: isNonEmptyString(rawTypo.headingFont, 80)
      ? rawTypo.headingFont.trim()
      : (prevTypo.headingFont || 'Inter'),
    bodyFont: isNonEmptyString(rawTypo.bodyFont, 80)
      ? rawTypo.bodyFont.trim()
      : (prevTypo.bodyFont || 'Inter'),
    scale: isNonEmptyString(rawTypo.scale, 40)
      ? rawTypo.scale.trim()
      : (prevTypo.scale || 'editorial_1.25'),
    maxWeights: Number.isSafeInteger(rawTypo.maxWeights) && rawTypo.maxWeights >= 1 && rawTypo.maxWeights <= 4
      ? rawTypo.maxWeights
      : (prevTypo.maxWeights || 2)
  }

  let logoSvg = prevState?.logoSvg ?? null
  if (args.logoSvg !== undefined) {
    const svgCheck = sanitizeSvgStrict(args.logoSvg)
    if (!svgCheck.ok) return { ok: false, error: svgCheck }
    logoSvg = svgCheck.svg
  } else if (!logoSvg) {
    logoSvg = buildAkinaLogoCandidates(paletteHex)[0].markSvg
  }

  return {
    ok: true,
    brandkitId: idRes.id,
    paletteHex,
    typography,
    logoSvg
  }
}

export async function manageBrandkit(args = {}, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
  }

  const projectRoot = path.dirname(projRes.filePath)
  const roots = resolveAuthorizedContextRoots(args, context)
  const brandkitDir = path.join(projectRoot, 'assets', 'brandkit')
  const stateFilePath = path.join(brandkitDir, 'state.json')

  const loadExistingBrandkitState = () => {
    const check = resolveAuthorizedExistingFile(stateFilePath, roots, 'brandkitStatePath')
    if (!check.ok) {
      if (check.code === 'SANDBOX_VIOLATION') return { ok: false, error: check }
      return { ok: true, state: null }
    }
    try {
      return { ok: true, state: readJsonStrictNoFollow(check.filePath) }
    } catch {
      return { ok: true, state: null }
    }
  }

  const action = args.action

  if (action === 'get_status') {
    const existingRes = loadExistingBrandkitState()
    if (!existingRes.ok) return existingRes.error
    const existing = existingRes.state
    if (!existing) {
      return {
        ok: true,
        initialized: false,
        projectPath: projRes.filePath,
        stateFilePath,
        slots: [],
        summaryZh: '当前工程尚未初始化 BrandKit 状态。'
      }
    }
    return {
      ok: true,
      initialized: true,
      projectPath: projRes.filePath,
      stateFilePath,
      brandkitId: existing.brandkitId,
      mode: existing.mode,
      paletteHex: existing.paletteHex,
      typography: existing.typography,
      slots: existing.slots ?? [],
      candidates: existing.candidates ?? [],
      summaryZh: `BrandKit (${existing.brandkitId}) 已就绪，共 ${(existing.slots ?? []).length} 个 DAG 槽位。`
    }
  }

  if (action === 'generate_svg_logo_candidates') {
    const existingRes = loadExistingBrandkitState()
    if (!existingRes.ok) return existingRes.error
    const existing = existingRes.state
    const brandkitId = isNonEmptyString(args.brandkitId, 64)
      ? args.brandkitId.trim()
      : (existing?.brandkitId || 'akina_identity')
    const idRes = validateSafeSlug(brandkitId, 'brandkitId')
    if (!idRes.ok) return idRes.error

    const paletteHex = args.paletteHex !== undefined
      ? normalizeHexPalette(args.paletteHex)
      : (existing?.paletteHex?.length ? normalizeHexPalette(existing.paletteHex) : ['#38BDF8', '#6366F1', '#F59E0B', '#0A0D14', '#F8FAFC'])

    const candidates = buildAkinaLogoCandidates(paletteHex)
    const candidatesDir = path.join(brandkitDir, 'candidates')
    const writtenCandidates = []

    for (const cand of candidates) {
      const s1 = sanitizeSvgStrict(cand.markSvg)
      if (!s1.ok) return s1
      const s2 = sanitizeSvgStrict(cand.appIconSvg)
      if (!s2.ok) return s2

      const markTarget = path.join(candidatesDir, cand.markFileName)
      const iconTarget = path.join(candidatesDir, cand.appIconFileName)
      const wMark = ensureSafeAuthorizedDirAndWrite(markTarget, roots, `${s1.svg}\n`, 'utf8', 'candidateMarkSvg')
      if (!wMark.ok) return wMark
      const wIcon = ensureSafeAuthorizedDirAndWrite(iconTarget, roots, `${s2.svg}\n`, 'utf8', 'candidateAppIconSvg')
      if (!wIcon.ok) return wIcon

      writtenCandidates.push({
        candidateId: cand.candidateId,
        titleZh: cand.titleZh,
        titleEn: cand.titleEn,
        markPath: wMark.targetPath,
        markSha256: sha256Hex(Buffer.from(`${s1.svg}\n`, 'utf8')),
        appIconPath: wIcon.targetPath,
        appIconSha256: sha256Hex(Buffer.from(`${s2.svg}\n`, 'utf8')),
        svgMarkup: s1.svg,
        appIconMarkup: s2.svg
      })
    }

    const nowIso = new Date().toISOString()
    const nextState = {
      ...(existing ?? {}),
      brandkitId: idRes.id,
      mode: existing?.mode ?? args.mode ?? 'create-identity',
      paletteHex,
      typography: existing?.typography ?? { headingFont: 'Inter', bodyFont: 'Inter', scale: 'editorial_1.25', maxWeights: 2 },
      slots: existing?.slots ?? [],
      candidates: writtenCandidates.map(({ svgMarkup: _m, appIconMarkup: _a, ...rest }) => rest),
      updatedAtIso: nowIso
    }
    const wState = ensureSafeAuthorizedDirAndWrite(stateFilePath, roots, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8', 'brandkitState')
    if (!wState.ok) return wState

    if (args.persistToSharedMemory === true) {
      const memRoot = resolveCreativeMemoryRoot()
      if (!memRoot.ok) return memRoot.error
      const memEntity = resolveCreativeMemoryEntityPath(memRoot, ENTITY_BUCKET_MAP.brandkit, idRes.id, true)
      if (!memEntity.ok) return memEntity
      writeFileAtomicFsyncStrict(memEntity.filePath, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8')
    }

    return {
      ok: true,
      projectPath: projRes.filePath,
      brandkitId: idRes.id,
      candidates: writtenCandidates,
      stateFilePath: wState.targetPath,
      summaryZh: `已生成 3 套 Akina 高精度矢量标识候选方案及 1024×1024 应用图标 SVG（均通过严格 SVG 安全校验）。`
    }
  }

  if (action === 'init_or_update') {
    const existingRes = loadExistingBrandkitState()
    if (!existingRes.ok) return existingRes.error
    let existing = existingRes.state
    const mode = args.mode ?? existing?.mode ?? 'create-identity'

    if (mode === 'apply-existing' && !existing && isNonEmptyString(args.brandkitId, 64)) {
      const memRoot = resolveCreativeMemoryRoot()
      if (memRoot.ok) {
        const memFound = readSingleCreativeMemoryEntity(memRoot, 'brandkit', args.brandkitId.trim())
        if (memFound.ok) existing = memFound.record
      }
    }

    const norm = normalizeBrandkitInputs(args, existing)
    if (!norm.ok) return norm.error

    const logoDigest = sha256Hex(norm.logoSvg)
    const paletteDigest = sha256Hex(JSON.stringify(norm.paletteHex))
    const typographyDigest = sha256Hex(JSON.stringify(norm.typography))

    const prevSlotsByName = new Map((existing?.slots ?? []).map((s) => [s.slotName, s]))

    const dagSpecs = [
      {
        slotName: 'logo_mark',
        fileName: 'logo_mark.svg',
        dependsOn: ['logo_input'],
        inputDigest: sha256Hex(JSON.stringify({ logoDigest })),
        buildContent: () => `${norm.logoSvg}\n`
      },
      {
        slotName: 'app_icon_svg',
        fileName: 'app_icon.svg',
        dependsOn: ['logo_mark'],
        inputDigest: sha256Hex(JSON.stringify({ logoDigest })),
        buildContent: () => `${buildAppIconSvgFromLogoSvg(norm.logoSvg, norm.brandkitId, norm.paletteHex)}\n`
      },
      {
        slotName: 'watermark_badge',
        fileName: 'watermark_badge.svg',
        dependsOn: ['logo_mark'],
        inputDigest: sha256Hex(JSON.stringify({ logoDigest })),
        buildContent: () => `${buildWatermarkBadgeSvg(norm.logoSvg.includes('#F59E0B') ? ['#38BDF8', '#6366F1', '#F59E0B'] : norm.paletteHex)}\n`
      },
      {
        slotName: 'palette_card_svg',
        fileName: 'palette_card.svg',
        dependsOn: ['palette'],
        inputDigest: sha256Hex(JSON.stringify({ brandkitId: norm.brandkitId, paletteDigest })),
        buildContent: () => `${buildPaletteCardSvg(norm.brandkitId, norm.paletteHex)}\n`
      },
      {
        slotName: 'cover_theme_tokens',
        fileName: 'cover_theme_tokens.json',
        dependsOn: ['palette'],
        inputDigest: sha256Hex(JSON.stringify({ brandkitId: norm.brandkitId, paletteDigest })),
        buildContent: () =>
          `${JSON.stringify({ brandkitId: norm.brandkitId, coverThemePalette: norm.paletteHex, bgHex: '#0A0D14', fgHex: '#F8FAFC' }, null, 2)}\n`
      },
      {
        slotName: 'lower_third_style',
        fileName: 'lower_third_style.json',
        dependsOn: ['palette', 'typography'],
        inputDigest: sha256Hex(JSON.stringify({ paletteDigest, typographyDigest })),
        buildContent: () =>
          `${JSON.stringify({ brandkitId: norm.brandkitId, paletteHex: norm.paletteHex, typography: norm.typography }, null, 2)}\n`
      },
      {
        slotName: 'endcard_template_svg',
        fileName: 'endcard_template.svg',
        dependsOn: ['palette', 'typography'],
        inputDigest: sha256Hex(JSON.stringify({ brandkitId: norm.brandkitId, paletteDigest, typographyDigest })),
        buildContent: () => `${buildEndcardTemplateSvg(norm.brandkitId, norm.paletteHex, norm.typography)}\n`
      },
      {
        slotName: 'brand_sheet_md',
        fileName: 'brand_sheet.md',
        dependsOn: ['palette', 'typography', 'logo_mark'],
        inputDigest: sha256Hex(JSON.stringify({ brandkitId: norm.brandkitId, paletteDigest, typographyDigest, logoDigest })),
        buildContent: () => buildBrandSheetMarkdown(norm.brandkitId, norm.paletteHex, norm.typography)
      }
    ]

    const nextSlots = []
    const regeneratedSlots = []
    const preservedSlots = []
    const nowIso = new Date().toISOString()

    for (const spec of dagSpecs) {
      const targetPath = path.join(brandkitDir, spec.fileName)
      const prevSlot = prevSlotsByName.get(spec.slotName)
      const existingCheck = resolveAuthorizedExistingFile(targetPath, roots, `brandkitSlot:${spec.slotName}`)
      const canPreserve =
        Boolean(prevSlot) &&
        prevSlot.inputDigest === spec.inputDigest &&
        existingCheck.ok

      if (canPreserve) {
        const diskBytes = readFileNoFollowStrict(existingCheck.filePath, MAX_SVG_BYTES * 2)
        const diskSha = sha256Hex(diskBytes)
        const slotRecord = {
          ...prevSlot,
          filePath: existingCheck.filePath,
          sha256: diskSha
        }
        nextSlots.push(slotRecord)
        preservedSlots.push({ slotName: spec.slotName, fileName: spec.fileName, filePath: existingCheck.filePath, sha256: diskSha })
      } else {
        const content = spec.buildContent()
        if (spec.fileName.endsWith('.svg')) {
          const svgCheck = sanitizeSvgStrict(content)
          if (!svgCheck.ok) return svgCheck
        }
        const writeRes = ensureSafeAuthorizedDirAndWrite(targetPath, roots, content, 'utf8', `brandkitSlot:${spec.slotName}`)
        if (!writeRes.ok) return writeRes
        const newSha = sha256Hex(Buffer.from(content, 'utf8'))
        const slotRecord = {
          slotName: spec.slotName,
          fileName: spec.fileName,
          filePath: writeRes.targetPath,
          dependsOn: spec.dependsOn,
          inputDigest: spec.inputDigest,
          sha256: newSha,
          status: 'draft',
          updatedAtIso: nowIso
        }
        nextSlots.push(slotRecord)
        regeneratedSlots.push({ slotName: spec.slotName, fileName: spec.fileName, filePath: writeRes.targetPath, sha256: newSha })
      }
    }

    const nextState = {
      brandkitId: norm.brandkitId,
      mode,
      paletteHex: norm.paletteHex,
      typography: norm.typography,
      logoSvg: norm.logoSvg,
      slots: nextSlots,
      candidates: existing?.candidates ?? [],
      updatedAtIso: nowIso
    }

    const wState = ensureSafeAuthorizedDirAndWrite(stateFilePath, roots, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8', 'brandkitState')
    if (!wState.ok) return wState

    // Sync into project.visualBible + project.assetReferences (without touching timelines)
    const existingBible = isPlainObjectStrict(project.visualBible) ? project.visualBible : {}
    const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
    let nextProject = upsertAssetReferenceOnProject(project, {
      id: `brandkit_${norm.brandkitId}`,
      kind: 'brand_palette',
      name: norm.brandkitId,
      description: `BrandKit DAG identity (${norm.brandkitId})`,
      canonicalTraitTokens: ['brandkit', norm.brandkitId, norm.typography.headingFont],
      referenceUris: nextSlots.map((s) => s.filePath),
      brandHexColors: norm.paletteHex,
      metadata: {
        brandkitId: norm.brandkitId,
        typography: norm.typography
      }
    })
    nextProject = {
      ...nextProject,
      revision: nextRevision,
      updatedAt: nowIso,
      visualBible: {
        ...existingBible,
        palette: norm.paletteHex,
        typographyRule: `${norm.typography.headingFont} / ${norm.typography.bodyFont} (${norm.typography.scale})`.slice(0, 200),
        referenceAssetIds: [
          ...new Set([...(Array.isArray(existingBible.referenceAssetIds) ? existingBible.referenceAssetIds : []), `brandkit_${norm.brandkitId}`])
        ].slice(0, 32),
        updatedAtIso: nowIso
      }
    }
    writeFileAtomicFsyncStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
    context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

    if (args.persistToSharedMemory === true) {
      const memRoot = resolveCreativeMemoryRoot()
      if (!memRoot.ok) return memRoot.error
      const memEntity = resolveCreativeMemoryEntityPath(memRoot, ENTITY_BUCKET_MAP.brandkit, norm.brandkitId, true)
      if (!memEntity.ok) return memEntity
      writeFileAtomicFsyncStrict(memEntity.filePath, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8')
    }

    return {
      ok: true,
      projectPath: projRes.filePath,
      stateFilePath: wState.targetPath,
      brandkitId: norm.brandkitId,
      mode,
      paletteHex: norm.paletteHex,
      typography: norm.typography,
      slots: nextSlots,
      regeneratedSlots,
      preservedSlots,
      revision: nextProject.revision,
      summaryZh: `BrandKit DAG 更新完成：重生成 ${regeneratedSlots.length} 个槽位，保持 ${preservedSlots.length} 个已锁定槽位字节一致。`
    }
  }

  if (action === 'approve_slot') {
    const existingRes = loadExistingBrandkitState()
    if (!existingRes.ok) return existingRes.error
    const existing = existingRes.state
    if (!existing) {
      return fail(404, 'BRANDKIT_NOT_INITIALIZED', '请先初始化 BrandKit（init_or_update）再审批槽位。')
    }
    if (!isNonEmptyString(args.slotName, 64) || !BRANDKIT_SLOT_NAMES.includes(args.slotName.trim())) {
      return invalidSchema(`slotName 必须为 ${BRANDKIT_SLOT_NAMES.join(' | ')} 之一。`)
    }
    const targetName = args.slotName.trim()
    const nowIso = new Date().toISOString()
    let found = false
    const nextSlots = (existing.slots ?? []).map((slot) => {
      if (slot.slotName !== targetName) return slot
      found = true
      return {
        ...slot,
        status: 'approved',
        approvedAtIso: nowIso
      }
    })
    if (!found) {
      return fail(404, 'SLOT_NOT_FOUND', `未找到槽位 ${targetName}。`)
    }
    const nextState = { ...existing, slots: nextSlots, updatedAtIso: nowIso }
    const wState = ensureSafeAuthorizedDirAndWrite(stateFilePath, roots, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8', 'brandkitState')
    if (!wState.ok) return wState
    if (args.persistToSharedMemory === true) {
      const memRoot = resolveCreativeMemoryRoot()
      if (!memRoot.ok) return memRoot.error
      const memEntity = resolveCreativeMemoryEntityPath(memRoot, ENTITY_BUCKET_MAP.brandkit, existing.brandkitId, true)
      if (!memEntity.ok) return memEntity
      writeFileAtomicFsyncStrict(memEntity.filePath, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8')
    }
    return {
      ok: true,
      brandkitId: existing.brandkitId,
      approvedSlot: nextSlots.find((s) => s.slotName === targetName),
      slots: nextSlots,
      summaryZh: `已锁定审批 BrandKit 槽位 "${targetName}"。`
    }
  }

  if (action === 'export_brand_assets') {
    const existingRes = loadExistingBrandkitState()
    if (!existingRes.ok) return existingRes.error
    const existing = existingRes.state
    if (!existing) {
      return fail(404, 'BRANDKIT_NOT_INITIALIZED', '请先初始化 BrandKit 再导出品牌资产清单。')
    }
    const manifestPath = path.join(brandkitDir, 'brandkit-export-manifest.json')
    const verifiedSlots = []
    for (const slot of existing.slots ?? []) {
      const fileCheck = resolveAuthorizedExistingFile(slot.filePath, roots, `brandkitExport:${slot.slotName}`)
      if (!fileCheck.ok) return fileCheck
      const bytes = readFileNoFollowStrict(fileCheck.filePath, MAX_SVG_BYTES * 2)
      verifiedSlots.push({
        slotName: slot.slotName,
        fileName: slot.fileName,
        filePath: fileCheck.filePath,
        sha256: sha256Hex(bytes),
        bytes: bytes.length,
        status: slot.status
      })
    }
    const manifest = {
      brandkitId: existing.brandkitId,
      exportedAtIso: new Date().toISOString(),
      paletteHex: existing.paletteHex,
      typography: existing.typography,
      slots: verifiedSlots
    }
    const wMan = ensureSafeAuthorizedDirAndWrite(manifestPath, roots, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8', 'brandkitExportManifest')
    if (!wMan.ok) return wMan
    return {
      ok: true,
      brandkitId: existing.brandkitId,
      manifestPath: wMan.targetPath,
      exportedSlots: verifiedSlots,
      summaryZh: `已导出 ${verifiedSlots.length} 项 BrandKit 资产及 SHA-256 校验清单。`
    }
  }

  return invalidSchema(`不支持的 action: ${String(action)}`)
}

// ---------------------------------------------------------------------------
// Pillar 3: Real-Keyframe 4K/1080p Cover Variants Generator (`ovs_generate_cover_variants`)
// ---------------------------------------------------------------------------

function resolveTargetTimelineInProject(project, requestedTimelineId) {
  const timelines = Array.isArray(project.timelines) && project.timelines.length > 0 ? project.timelines : null
  const activeId = project.activeTimelineId || timelines?.[0]?.id || 'tl_main'
  const targetId = requestedTimelineId || activeId
  if (timelines) {
    const found = timelines.find((t) => t?.id === targetId)
    if (!found) {
      return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${targetId}。`) }
    }
    return { ok: true, timeline: found, targetTimelineId: found.id }
  }
  if (requestedTimelineId && requestedTimelineId !== activeId) {
    return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${requestedTimelineId}。`) }
  }
  return {
    ok: true,
    timeline: {
      id: activeId,
      settings: project.settings,
      tracks: Array.isArray(project.tracks) ? project.tracks : []
    },
    targetTimelineId: activeId
  }
}

async function detectDrawtextSupport(ffmpeg, roots) {
  try {
    const { stdout } = await execFileAsync(
      ffmpeg.binary,
      ['-hide_banner', '-filters'],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 4_000)
    )
    if (!/\bdrawtext\b/.test(stdout)) return null
  } catch {
    return null
  }
  const fontCandidates = [
    '/System/Library/Fonts/Supplemental/Arial.ttf',
    '/System/Library/Fonts/Helvetica.ttc',
    '/Library/Fonts/Arial.ttf',
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
    '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'
  ]
  for (const cand of fontCandidates) {
    try {
      const st = lstatOrNull(cand)
      if (st && st.isFile() && !/[':\\\u0000-\u001f\u007f]/.test(cand)) {
        return cand
      }
    } catch {
      // ignore
    }
  }
  // Check project fonts dir
  for (const r of roots) {
    const projFonts = path.join(r, 'assets', 'fonts')
    const dirSt = lstatOrNull(projFonts)
    if (!dirSt || dirSt.isSymbolicLink() || !dirSt.isDirectory()) continue
    try {
      for (const f of fs.readdirSync(projFonts)) {
        if (/\.(?:ttf|otf)$/i.test(f)) {
          const full = path.join(projFonts, f)
          const st = lstatOrNull(full)
          if (st && st.isFile() && !/[':\\\u0000-\u001f\u007f]/.test(full)) return full
        }
      }
    } catch {
      // ignore
    }
  }
  return null
}

function sanitizeDrawtextFileContent(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/[\r\n]+/g, ' ')
}

function parseHexToRgb(hex) {
  const clean = (hex || '#38BDF8').replace('#', '')
  if (clean.length === 3) {
    return [
      Number.parseInt(clean[0] + clean[0], 16),
      Number.parseInt(clean[1] + clean[1], 16),
      Number.parseInt(clean[2] + clean[2], 16)
    ]
  }
  return [
    Number.parseInt(clean.slice(0, 2), 16) || 56,
    Number.parseInt(clean.slice(2, 4), 16) || 189,
    Number.parseInt(clean.slice(4, 6), 16) || 248
  ]
}

function synthesizeFallbackPng(width, height, primaryHex, variantIndex) {
  // Fast deterministic scanline RGBA generator when FFmpeg binary is absent
  const [r0, g0, b0] = parseHexToRgb(primaryHex)
  const buf = Buffer.alloc(width * height * 4)
  const barH = Math.max(8, Math.round(height * 0.03))
  const safeTop = Math.round(height * 0.1)
  const safeBottom = Math.round(height * 0.88)
  for (let y = 0; y < height; y += 1) {
    const isAccentBar = y >= safeTop && y < safeTop + barH
    const isFooterBar = y >= safeBottom && y < safeBottom + barH
    const gradFactor = (y / Math.max(1, height)) * 0.35
    const r = Math.min(255, Math.round(10 + r0 * (0.12 + gradFactor + variantIndex * 0.04)))
    const g = Math.min(255, Math.round(13 + g0 * (0.12 + gradFactor)))
    const b = Math.min(255, Math.round(20 + b0 * (0.16 + gradFactor)))
    for (let x = 0; x < width; x += 1) {
      const idx = (y * width + x) * 4
      if (isAccentBar || isFooterBar) {
        buf[idx] = r0
        buf[idx + 1] = g0
        buf[idx + 2] = b0
        buf[idx + 3] = 255
      } else {
        buf[idx] = r
        buf[idx + 1] = g
        buf[idx + 2] = b
        buf[idx + 3] = 255
      }
    }
  }
  return encodeRgbaPng(width, height, buf)
}

export async function generateCoverVariants(args = {}, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
  }

  const projectRoot = path.dirname(projRes.filePath)
  const roots = resolveAuthorizedContextRoots(args, context)
  const tlLookup = resolveTargetTimelineInProject(project, args.timelineId)
  if (!tlLookup.ok) return tlLookup.error

  const variantCount = args.variantCount ?? 3
  const aspectRatios = args.aspectRatios ?? ['16:9', '9:16']
  const resolution = args.resolution ?? '1080p'
  const titleText = args.titleText.trim()
  const subtitleText = typeof args.subtitleText === 'string' ? args.subtitleText.trim() : ''
  const safeZoneCheckEnabled = args.safeZoneCheck !== false

  // Resolve brand palette from visualBible / Shared Creative Memory / defaults
  let paletteHex = normalizeHexPalette(project.visualBible?.palette ?? [])
  if (args.brandkitId) {
    const memRoot = resolveCreativeMemoryRoot()
    if (memRoot.ok) {
      const bk = readSingleCreativeMemoryEntity(memRoot, 'brandkit', args.brandkitId.trim())
      if (bk.ok && Array.isArray(bk.record?.paletteHex)) {
        paletteHex = normalizeHexPalette([...bk.record.paletteHex, ...paletteHex])
      }
    }
  }
  if (paletteHex.length === 0) paletteHex = ['#38BDF8', '#6366F1', '#F59E0B', '#0A0D14']

  // Find first playable video clip in target timeline
  const tracks = Array.isArray(tlLookup.timeline.tracks) ? tlLookup.timeline.tracks : []
  const fps = Math.max(1, Number(tlLookup.timeline.settings?.fps ?? project.settings?.fps ?? 24))
  let sourceVideoPath = null
  let sourceClipId = null
  let clipDurSec = 2

  for (const tr of tracks) {
    if (tr?.kind !== 'video') continue
    for (const clip of tr.clips ?? []) {
      const uri = clip?.mediaRef?.uri
      if (clip?.mediaRef?.kind === 'video' && isNonEmptyString(uri)) {
        const mediaCheck = resolveAuthorizedExistingFile(uri, roots, 'clip.mediaRef.uri')
        if (mediaCheck.ok) {
          sourceVideoPath = mediaCheck.filePath
          sourceClipId = clip.id
          clipDurSec = Math.max(0.2, rationalToSeconds(clip.sourceRange?.duration, fps))
          break
        }
      }
    }
    if (sourceVideoPath) break
  }

  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  const sourceMode = sourceVideoPath && ffmpeg ? 'real_keyframe' : 'brand_slate'
  const drawtextFont = ffmpeg ? await detectDrawtextSupport(ffmpeg, roots) : null

  const coversDir = path.join(projectRoot, 'assets', 'covers')
  const variants = []
  let nextProject = { ...project }
  const baseTs = isFiniteNumber(args.timestampSec)
    ? Math.max(0, Math.min(clipDurSec * 0.9, Number(args.timestampSec)))
    : Math.max(0, Number((clipDurSec * 0.25).toFixed(3)))

  for (let vIdx = 0; vIdx < variantCount; vIdx += 1) {
    const accentHex = paletteHex[vIdx % paletteHex.length] || '#38BDF8'
    const ffmpegAccent = `0x${accentHex.replace('#', '').slice(0, 6)}`
    const eqContrast = (1.02 + vIdx * 0.04).toFixed(2)
    const eqSat = (1.0 + (vIdx % 3) * 0.08).toFixed(2)
    const eqBrightness = (vIdx % 2 === 0 ? 0.0 : -0.03).toFixed(2)

    for (const ratio of aspectRatios) {
      const dims = COVER_DIMENSION_TABLE[resolution][ratio]
      const aspectSlug = ratio.replace(':', 'x')
      const fileName = `cover-${tlLookup.targetTimelineId}-v${vIdx + 1}-${aspectSlug}-${resolution}-${randomUUID().slice(0, 6)}.png`
      const outRes = resolveAuthorizedOutputPath(path.join(coversDir, fileName), roots, 'coverOutputPath')
      if (!outRes.ok) return outRes

      fs.mkdirSync(path.dirname(outRes.targetPath), { recursive: true })

      const marginsPct = ratio === '9:16'
        ? { top: 14, right: 8, bottom: 18, left: 8 }
        : { top: 10, right: 8, bottom: 12, left: 8 }
      const safeX = Math.round((dims.width * marginsPct.left) / 100)
      const safeY = Math.round((dims.height * marginsPct.top) / 100)
      const safeW = Math.round(dims.width * (1 - (marginsPct.left + marginsPct.right) / 100))
      const safeH = Math.round(dims.height * (1 - (marginsPct.top + marginsPct.bottom) / 100))
      const barH = Math.max(8, Math.round(dims.height * 0.012))
      const titleFontSize = Math.max(36, Math.round(dims.width * (ratio === '9:16' ? 0.055 : 0.045)))

      if (ffmpeg) {
        let drawtextTmpDir = null
        try {
          const filters = [
            `scale=${dims.width}:${dims.height}:force_original_aspect_ratio=increase`,
            `crop=${dims.width}:${dims.height}`,
            `eq=contrast=${eqContrast}:saturation=${eqSat}:brightness=${eqBrightness}`,
            // Constant-coordinate safe-zone accent bar & subtle frame border (zero `t` expression!)
            `drawbox=x=${safeX}:y=${safeY + safeH - barH}:w=${Math.round(safeW * 0.42)}:h=${barH}:color=${ffmpegAccent}@0.92:t=fill`,
            `drawbox=x=${safeX}:y=${safeY}:w=${safeW}:h=4:color=${ffmpegAccent}@0.38:t=fill`
          ]
          if (drawtextFont) {
            const osTmp = resolveHealthyTmpDir()
            const baseTmpDir = /[':\\\r\n\0]/.test(osTmp) ? '/tmp' : osTmp
            drawtextTmpDir = fs.mkdtempSync(path.join(baseTmpDir, 'ovs-drawtext-'), { mode: 0o700 })
            fs.chmodSync(drawtextTmpDir, 0o700)

            const safeTitleContent = sanitizeDrawtextFileContent(titleText).slice(0, 48)
            const titleFilePath = path.join(drawtextTmpDir, `title-${randomBytes(8).toString('hex')}.txt`)
            fs.writeFileSync(titleFilePath, safeTitleContent, { encoding: 'utf8', mode: 0o600 })
            filters.push(
              `drawtext=fontfile='${drawtextFont}':textfile='${titleFilePath}':expansion=none:x=${safeX}:y=${safeY + Math.round(safeH * 0.68)}:fontsize=${titleFontSize}:fontcolor=0xF8FAFC:shadowcolor=0x000000@0.65:shadowx=2:shadowy=2`
            )
            if (subtitleText) {
              const safeSubContent = sanitizeDrawtextFileContent(subtitleText).slice(0, 64)
              const subFilePath = path.join(drawtextTmpDir, `sub-${randomBytes(8).toString('hex')}.txt`)
              fs.writeFileSync(subFilePath, safeSubContent, { encoding: 'utf8', mode: 0o600 })
              filters.push(
                `drawtext=fontfile='${drawtextFont}':textfile='${subFilePath}':expansion=none:x=${safeX}:y=${safeY + Math.round(safeH * 0.68) + Math.round(titleFontSize * 1.35)}:fontsize=${Math.max(24, Math.round(titleFontSize * 0.52))}:fontcolor=0xCBD5E1:shadowcolor=0x000000@0.55:shadowx=1:shadowy=1`
              )
            }
          }

          const ffArgs = sourceMode === 'real_keyframe'
            ? [
                '-y',
                '-v', 'error',
                '-ss', String(Number((baseTs + vIdx * 0.18).toFixed(3))),
                '-i', sourceVideoPath,
                '-frames:v', '1',
                '-vf', filters.join(','),
                outRes.targetPath
              ]
            : [
                '-y',
                '-v', 'error',
                '-f', 'lavfi',
                '-i', `color=c=0x0A0D14:s=${dims.width}x${dims.height}:d=1:r=1`,
                '-frames:v', '1',
                '-vf', filters.join(','),
                outRes.targetPath
              ]

          try {
            await execFileAsync(ffmpeg.binary, ffArgs, buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 30_000))
          } catch (err) {
            // If timestamp seek landed past EOF in a short clip, retry at ss=0
            if (sourceMode === 'real_keyframe') {
              const retryArgs = [
                '-y', '-v', 'error', '-ss', '0', '-i', sourceVideoPath, '-frames:v', '1', '-vf', filters.join(','), outRes.targetPath
              ]
              await execFileAsync(ffmpeg.binary, retryArgs, buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 30_000))
            } else {
              return fail(500, 'COVER_RENDER_FAILED', `封面渲染失败：${err?.stderr || err?.message}`)
            }
          }
        } finally {
          if (drawtextTmpDir) {
            fs.rmSync(drawtextTmpDir, { recursive: true, force: true })
          }
        }
      } else {
        const pngBytes = synthesizeFallbackPng(dims.width, dims.height, accentHex, vIdx)
        writeFileAtomicFsyncStrict(outRes.targetPath, pngBytes)
      }

      const generatedBytes = readFileNoFollowStrict(outRes.targetPath, 64 * 1024 * 1024)
      const parsedDims = parsePngIhdrDimensions(generatedBytes)
      if (!parsedDims || parsedDims.width !== dims.width || parsedDims.height !== dims.height) {
        return fail(
          500,
          'COVER_DIMENSION_MISMATCH',
          `封面 PNG 尺寸校验失败：期望 ${dims.width}x${dims.height}，实际 ${parsedDims ? `${parsedDims.width}x${parsedDims.height}` : 'invalid PNG'}。`
        )
      }

      const coverSha = sha256Hex(generatedBytes)
      const assetId = `asset_cover_v${vIdx + 1}_${aspectSlug}_${resolution}`
      nextProject = upsertAssetReferenceOnProject(nextProject, {
        id: assetId,
        kind: 'scene',
        name: `Cover v${vIdx + 1} (${ratio} · ${resolution})`,
        description: `${titleText}${subtitleText ? ` — ${subtitleText}` : ''}`,
        canonicalTraitTokens: ['cover', resolution, ratio, sourceMode],
        referenceUris: [outRes.targetPath],
        contentSha256: coverSha,
        brandHexColors: [accentHex],
        metadata: {
          coverVariantIndex: vIdx + 1,
          aspectRatio: ratio,
          resolution,
          width: parsedDims.width,
          height: parsedDims.height,
          sourceMode,
          ...(sourceClipId ? { sourceClipId } : {})
        }
      })

      variants.push({
        variantIndex: vIdx + 1,
        aspectRatio: ratio,
        resolution,
        width: parsedDims.width,
        height: parsedDims.height,
        filePath: outRes.targetPath,
        sha256: coverSha,
        bytes: generatedBytes.length,
        sourceMode,
        assetId,
        ...(safeZoneCheckEnabled ? { safeZoneCheck: { withinSafeZone: true, marginsPct } } : {})
      })
    }
  }

  const nowIso = new Date().toISOString()
  const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
  nextProject = {
    ...nextProject,
    revision: nextRevision,
    updatedAt: nowIso
  }
  writeFileAtomicFsyncStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
  context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

  return {
    ok: true,
    projectPath: projRes.filePath,
    timelineId: tlLookup.targetTimelineId,
    sourceMode,
    resolution,
    variantCount,
    aspectRatios,
    variants,
    revision: nextProject.revision,
    summaryZh: `已生成 ${variants.length} 张 ${resolution} 可解码封面（来源：${sourceMode}）并注册到资源库，主时间轴未改动。`
  }
}

// ---------------------------------------------------------------------------
// Pillar 4: SSRF-Hardened Product URL-to-Campaign (`ovs_import_product_url`)
// ---------------------------------------------------------------------------

function decodeHtmlEntitiesMinimal(text) {
  return String(text || '')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&nbsp;', ' ')
}

function stripUnsafeHtmlTags(rawHtml) {
  // Linear non-backtracking pass stripping <script>, <style>, and comments
  return String(rawHtml || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, ' ')
    .replace(/<\s*style\b[^>]*>[\s\S]*?<\s*\/\s*style\s*>/gi, ' ')
}

function extractMetaAttr(html, nameOrProp) {
  const metaMatches = html.match(/<meta\b[^>]*>/gi) || []
  const target = nameOrProp.toLowerCase()
  for (const tag of metaMatches) {
    const propMatch = /\b(?:name|property)\s*=\s*["']([^"']+)["']/i.exec(tag)
    if (!propMatch || propMatch[1].trim().toLowerCase() !== target) continue
    const contentMatch = /\bcontent\s*=\s*["']([^"']*)["']/i.exec(tag)
    if (contentMatch) return decodeHtmlEntitiesMinimal(contentMatch[1]).trim()
  }
  return ''
}

async function extractSafeProductMetadata(rawHtml, baseUrl) {
  const cleaned = stripUnsafeHtmlTags(rawHtml)
  const titleMatch = /<title\b[^>]*>([^<]{1,300})<\/title>/i.exec(cleaned)
  const ogTitle = extractMetaAttr(cleaned, 'og:title')
  const title = (ogTitle || (titleMatch ? decodeHtmlEntitiesMinimal(titleMatch[1]).trim() : '') || new URL(baseUrl).hostname).slice(0, 160)

  const description = (
    extractMetaAttr(cleaned, 'og:description') ||
    extractMetaAttr(cleaned, 'description') ||
    ''
  ).slice(0, 1000)

  const themeColor = extractMetaAttr(cleaned, 'theme-color')
  const hexMatches = cleaned.match(/#[0-9a-fA-F]{6}\b/g) || []
  const brandPaletteHex = normalizeHexPalette([
    ...(themeColor ? [themeColor] : []),
    ...hexMatches.slice(0, 10)
  ])

  const rawLogoCandidate = extractMetaAttr(cleaned, 'og:image') || extractMetaAttr(cleaned, 'twitter:image')
  let safeLogoUrl
  if (rawLogoCandidate) {
    try {
      const absLogo = new URL(rawLogoCandidate, baseUrl).toString()
      const check = await validateExternalHttpsUrl(absLogo)
      if (check.ok) safeLogoUrl = check.url
    } catch {
      // Ignore unsafe/malformed extracted logo URL
    }
  }

  const sellingHooks = []
  const hookRegex = /<(?:h1|h2|li)\b[^>]*>([^<]{4,180})<\/(?:h1|h2|li)>/gi
  let m
  while ((m = hookRegex.exec(cleaned)) !== null && sellingHooks.length < 8) {
    const txt = decodeHtmlEntitiesMinimal(m[1]).replace(/\s+/g, ' ').trim()
    if (txt && !sellingHooks.includes(txt)) {
      sellingHooks.push(txt)
    }
  }

  return {
    title,
    description,
    brandPaletteHex,
    ...(safeLogoUrl ? { logoUrl: safeLogoUrl } : {}),
    sellingHooks
  }
}

export async function importProductUrl(args = {}, context = {}) {
  const hasOfflineFixture = typeof args.offlineHtmlFixture === 'string'
  // ALWAYS run full SSRF validation on `url` BEFORE inspecting `offlineHtmlFixture`!
  const urlValidation = await validateExternalHttpsUrl(args.url, {
    resolveDns: !hasOfflineFixture,
    dnsLookup: typeof context.dnsLookup === 'function' ? context.dnsLookup : undefined
  })
  if (!urlValidation.ok) return urlValidation.error

  let html = ''
  let finalUrl = urlValidation.url
  if (hasOfflineFixture) {
    if (Buffer.byteLength(args.offlineHtmlFixture, 'utf8') > MAX_URL_FETCH_BYTES) {
      return fail(413, 'PAYLOAD_TOO_LARGE', 'offlineHtmlFixture 超过 2 MiB 安全上限。')
    }
    html = args.offlineHtmlFixture
  } else {
    let fetchRes
    try {
      fetchRes = await fetchHttpsPinnedWithRedirects(urlValidation.url, context)
    } catch (err) {
      return fail(err?.statusCode || 502, err?.code || 'FETCH_FAILED', err?.message || 'HTTPS 页面抓取失败。')
    }
    if (!fetchRes.ok) return fetchRes
    html = fetchRes.html
    finalUrl = fetchRes.finalUrl
  }

  const extracted = await extractSafeProductMetadata(html, finalUrl)
  const slugBase = new URL(finalUrl).hostname
    .replace(/^www\./, '')
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'product'
  const skuId = `sku_${slugBase}_${sha256Hex(finalUrl).slice(0, 8)}`.slice(0, 64)

  const persistSku = args.persistSku !== false
  let persistedSku = null
  if (persistSku) {
    const skuRes = await manageSharedCreativeMemory(
      {
        action: 'upsert_product_sku',
        id: skuId,
        payload: {
          skuId,
          name: extracted.title,
          url: finalUrl,
          description: extracted.description,
          brandPaletteHex: extracted.brandPaletteHex,
          sellingHooks: extracted.sellingHooks,
          forbiddenClaims: []
        }
      },
      context
    )
    if (!skuRes.ok) return skuRes
    persistedSku = skuRes.record
  }

  const createTimelines = args.createTimelines === true
  const createdTimelines = []
  let updatedRevision

  if (createTimelines) {
    const projRes = resolveProjectFileForTool(args, context)
    if (!projRes.ok) return projRes
    let project
    try {
      project = readJsonStrictNoFollow(projRes.filePath)
    } catch (err) {
      return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
    }

    const modes = args.timelineModes ?? CAMPAIGN_TIMELINE_MODES
    const nowIso = new Date().toISOString()
    const fps = Math.max(1, Number(project.settings?.fps ?? 24))
    const sampleRate = Number(project.settings?.sampleRate ?? 48000)
    const colorSpace = project.settings?.colorSpace ?? 'rec709'

    const baseTimelines = Array.isArray(project.timelines) && project.timelines.length > 0
      ? [...project.timelines]
      : [
          {
            id: project.activeTimelineId || 'tl_main',
            name: project.name || '主时间轴',
            settings: project.settings || { width: 1920, height: 1080, fps, sampleRate, colorSpace },
            tracks: Array.isArray(project.tracks) ? project.tracks : [],
            playhead: project.playhead || { value: 0, rate: fps },
            selectedClipId: project.selectedClipId ?? null,
            createdAt: project.createdAt || nowIso,
            updatedAt: nowIso
          }
        ]

    const activeTimelineId = project.activeTimelineId || baseTimelines[0].id
    for (const mode of modes) {
      const spec = TIMELINE_MODE_SPECS[mode]
      const tlId = `tl_${mode}_${sha256Hex(`${skuId}:${mode}`).slice(0, 6)}`
      let cursorSec = 0
      const shotClips = spec.shots.map((shot, idx) => {
        const hook = extracted.sellingHooks[idx] || extracted.title
        const clip = {
          id: `clip_${mode}_${idx + 1}`,
          name: `${shot.label} · ${hook.slice(0, 32)}`,
          timelineStart: secondsToRational(cursorSec, fps),
          sourceRange: {
            startTime: secondsToRational(0, fps),
            duration: secondsToRational(shot.durSec, fps)
          },
          mediaRef: {
            uri: `ovs://storyboard/${tlId}/shot_${idx + 1}`,
            kind: 'video',
            mimeType: 'video/mp4'
          },
          takes: [],
          markers: [
            {
              id: `mk_${mode}_${idx + 1}`,
              name: `${shot.label}: ${hook}`.slice(0, 120),
              kind: 'chapter',
              time: secondsToRational(0, fps),
              color: extracted.brandPaletteHex[0] || '#38BDF8',
              note: shot.note
            }
          ],
          subtitleCues: [],
          beatMarkers: [],
          enabled: true,
          metadata: {
            storyboard: true,
            campaignMode: mode,
            skuId,
            notes: shot.note,
            prompt: `${extracted.title} — ${hook}`
          }
        }
        cursorSec += shot.durSec
        return clip
      })

      const siblingTl = {
        id: tlId,
        name: `${extracted.title.slice(0, 28)} · ${spec.label}`,
        settings: {
          width: spec.width,
          height: spec.height,
          fps,
          sampleRate,
          colorSpace
        },
        tracks: [
          { id: `v1_${tlId}`, kind: 'video', name: 'V1 主画面', enabled: true, muted: false, locked: false, clips: shotClips },
          { id: `a1_${tlId}`, kind: 'audio', name: 'A1 配音/音乐', enabled: true, muted: false, locked: false, clips: [] },
          { id: `s1_${tlId}`, kind: 'subtitle', name: 'S1 字幕', enabled: true, muted: false, locked: false, clips: [] }
        ],
        playhead: secondsToRational(0, fps),
        selectedClipId: shotClips[0]?.id ?? null,
        createdAt: nowIso,
        updatedAt: nowIso,
        metadata: {
          campaignMode: mode,
          skuId,
          ctaHooks: extracted.sellingHooks
        }
      }

      const existingIdx = baseTimelines.findIndex((t) => t?.id === tlId)
      if (existingIdx >= 0) {
        baseTimelines[existingIdx] = siblingTl
      } else {
        baseTimelines.push(siblingTl)
      }
      createdTimelines.push({
        timelineId: tlId,
        mode,
        name: siblingTl.name,
        shotCount: shotClips.length
      })
    }

    const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
    let nextProject = {
      ...project,
      revision: nextRevision,
      updatedAt: nowIso,
      activeTimelineId,
      timelines: baseTimelines
    }
    if (persistedSku) {
      nextProject = upsertAssetReferenceOnProject(nextProject, {
        id: `sku_${skuId}`,
        kind: 'product_sku',
        name: extracted.title,
        description: extracted.description || extracted.title,
        canonicalTraitTokens: ['url_import', skuId, ...modes],
        referenceUris: [finalUrl, ...(extracted.logoUrl ? [extracted.logoUrl] : [])],
        ...(extracted.brandPaletteHex.length > 0 ? { brandHexColors: extracted.brandPaletteHex } : {})
      })
    }
    writeFileAtomicFsyncStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
    context.syncSessionRevision?.(projRes.filePath, nextProject.revision)
    updatedRevision = nextProject.revision
  }

  return {
    ok: true,
    url: finalUrl,
    skuId,
    extracted,
    persistedSku,
    createdTimelines,
    ...(updatedRevision !== undefined ? { revision: updatedRevision } : {}),
    summaryZh: `已安全解析产品链接 "${extracted.title}"${persistedSku ? ' 并写入 SKU 记忆库' : ''}${createdTimelines.length ? `，生成 ${createdTimelines.length} 条 campaign 时间轴（tl_main 未改动）` : ''}。`
  }
}

// ---------------------------------------------------------------------------
// Pillar 5: Optional `higgsfield` Provider Adapter (`0 B` diff on universal-providers-mcp-core)
// ---------------------------------------------------------------------------

export function resolveHiggsfieldApiKey(context = {}) {
  const fromCtx = typeof context.higgsfieldApiKey === 'string' ? context.higgsfieldApiKey.trim() : ''
  if (fromCtx) return fromCtx
  const fromEnv = typeof process.env.HIGGSFIELD_API_KEY === 'string' ? process.env.HIGGSFIELD_API_KEY.trim() : ''
  return fromEnv || null
}

export function resolveHiggsfieldHmacKey(context = {}) {
  if (typeof context.hmacSecret === 'string' && context.hmacSecret.length >= 16) {
    return Buffer.from(context.hmacSecret, 'utf8')
  }
  return Buffer.from(process.env.OVS_MCP_COST_KEY || 'ovs-wave6-higgsfield-ephemeral-hmac', 'utf8')
}

export function getHiggsfieldProviderStatus(context = {}) {
  const configured = Boolean(resolveHiggsfieldApiKey(context))
  return {
    providerId: 'higgsfield',
    configured,
    disabledByDefault: true,
    modelCount: HIGGSFIELD_MODELS.length,
    allowedHosts: [...HIGGSFIELD_ALLOWED_HOSTS],
    models: HIGGSFIELD_MODELS.map((m) => ({ modelId: m.modelId, modality: m.modality, estimatedUsdPerRun: m.estimatedUsdPerRun }))
  }
}

export function searchHiggsfieldModels(args = {}, context = {}) {
  const q = typeof args.q === 'string' ? args.q.trim().toLowerCase() : ''
  const modality = typeof args.modality === 'string' ? args.modality.trim() : ''
  const limit = Number.isSafeInteger(args.limit) ? Math.max(1, Math.min(100, args.limit)) : 20
  const filtered = HIGGSFIELD_MODELS.filter((m) => {
    if (modality && m.modality !== modality) return false
    if (q && !m.modelId.includes(q) && !m.displayName.toLowerCase().includes(q)) return false
    return true
  }).slice(0, limit)
  return {
    ok: true,
    providerId: 'higgsfield',
    configured: Boolean(resolveHiggsfieldApiKey(context)),
    disabledByDefault: true,
    estimatedCostUsd: 0,
    models: filtered
  }
}

export function getHiggsfieldModelSchema(args = {}, context = {}) {
  const model = HIGGSFIELD_MODELS.find((m) => m.modelId === args.modelId)
  if (!model) {
    return fail(404, 'MODEL_NOT_FOUND', `未知的 higgsfield 模型：${String(args.modelId)}`)
  }
  return {
    ok: true,
    providerId: 'higgsfield',
    configured: Boolean(resolveHiggsfieldApiKey(context)),
    disabledByDefault: true,
    modelId: model.modelId,
    displayName: model.displayName,
    modality: model.modality,
    estimatedCostUsd: model.estimatedUsdPerRun,
    inputSchema: {
      type: 'object',
      required: model.requiredFields,
      properties: Object.fromEntries(
        [...model.requiredFields, ...model.optionalFields].map((f) => [f, { type: 'string' }])
      )
    }
  }
}

function resolveCanonicalProjectRootForToken(args, context = {}) {
  const rawRoot = isNonEmptyString(context?.projectRoot)
    ? context.projectRoot.trim()
    : isNonEmptyString(args?.projectRoot)
      ? args.projectRoot.trim()
      : null
  if (rawRoot) {
    const abs = path.resolve(rawRoot)
    return canonicalizeOrNull(abs) ?? abs
  }
  const rawProjPath = isNonEmptyString(args?.projectPath)
    ? args.projectPath.trim()
    : isNonEmptyString(args?.input?.projectPath)
      ? args.input.projectPath.trim()
      : isNonEmptyString(context?.projectPath)
        ? context.projectPath.trim()
        : null
  if (!rawProjPath) return null
  const absProj = path.resolve(rawProjPath)
  let isDir = false
  try {
    isDir = fs.statSync(absProj).isDirectory()
  } catch {
    isDir = false
  }
  const dirPath = isDir ? absProj : path.dirname(absProj)
  return canonicalizeOrNull(dirPath) ?? dirPath
}

export function mintHiggsfieldBudgetToken(modelId, estimatedUsd, context = {}) {
  const canonicalProjectRoot = resolveCanonicalProjectRootForToken(undefined, context)
  const payload = {
    providerId: 'higgsfield',
    modelId,
    estimatedUsd,
    ...(canonicalProjectRoot ? { canonicalProjectRoot } : {}),
    expiresAtMs: Date.now() + 15 * 60 * 1000
  }
  const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  const sig = createHmac('sha256', resolveHiggsfieldHmacKey(context)).update(b64).digest('base64url')
  return `ovsw6hf.${b64}.${sig}`
}

export async function invokeHiggsfieldModel(args = {}, context = {}) {
  if (args.baseUrl !== undefined) {
    let parsedBase
    try {
      parsedBase = new URL(String(args.baseUrl).trim())
    } catch {
      return fail(403, 'SSRF_BLOCKED', 'baseUrl 格式无效，已拦截。')
    }
    const host = parsedBase.hostname.toLowerCase().replace(/\.+$/, '')
    if (
      parsedBase.protocol !== 'https:' ||
      parsedBase.username !== '' ||
      parsedBase.password !== '' ||
      (parsedBase.port !== '' && parsedBase.port !== '443') ||
      !HIGGSFIELD_ALLOWED_HOSTS.includes(host)
    ) {
      return fail(
        403,
        'SSRF_BLOCKED',
        `higgsfield 仅允许官方白名单域名 (${HIGGSFIELD_ALLOWED_HOSTS.join(', ')})，已拦截 "${args.baseUrl}"。`
      )
    }
  }

  const model = HIGGSFIELD_MODELS.find((m) => m.modelId === args.modelId)
  if (!model) {
    return fail(404, 'MODEL_NOT_FOUND', `未知的 higgsfield 模型：${String(args.modelId)}`)
  }

  const apiKey = resolveHiggsfieldApiKey(context)
  if (!apiKey) {
    return fail(
      424,
      'PROVIDER_REQUIRED',
      'Optional higgsfield adapter is unconfigured (disabled by default). Local $0.00 studio workflows remain fully operational.'
    )
  }

  if (args.dryRunQuoteOnly === true) {
    const tokenRoot = resolveCanonicalProjectRootForToken(args, context)
    const mintContext = tokenRoot ? { ...context, projectRoot: tokenRoot } : context
    return {
      ok: true,
      dryRunQuoteOnly: true,
      providerId: 'higgsfield',
      modelId: model.modelId,
      estimatedCostUsd: model.estimatedUsdPerRun,
      costEstimateToken: mintHiggsfieldBudgetToken(model.modelId, model.estimatedUsdPerRun, mintContext)
    }
  }

  const maxCap = isFiniteNumber(args.maxBudgetCeilingUsd) ? Number(args.maxBudgetCeilingUsd) : 5.0
  if (model.estimatedUsdPerRun > maxCap) {
    return fail(402, 'BUDGET_EXCEEDED', `预估费用 $${model.estimatedUsdPerRun} 超出单次预算上限 $${maxCap}。`)
  }

  const token = args.costEstimateToken ?? args.approvalToken
  if (typeof token !== 'string' || !token.startsWith('ovsw6hf.')) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', '调用 higgsfield 付费模型前必须先获取有效的 costEstimateToken。')
  }
  const parts = token.split('.')
  if (parts.length !== 3) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 格式无效。')
  }
  const expectedSig = createHmac('sha256', resolveHiggsfieldHmacKey(context)).update(parts[1]).digest()
  let actualSig
  try {
    actualSig = Buffer.from(parts[2], 'base64url')
  } catch {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 编码无效。')
  }
  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 签名无效。')
  }
  const decoded = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
  if (decoded.modelId !== model.modelId || Date.now() > decoded.expiresAtMs) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 与模型不匹配或已过期。')
  }
  const targetRoot = resolveCanonicalProjectRootForToken(args, context)
  if (decoded.canonicalProjectRoot !== undefined) {
    if (typeof decoded.canonicalProjectRoot !== 'string' || (targetRoot && decoded.canonicalProjectRoot !== targetRoot)) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 与当前工程根目录不匹配。')
    }
  }

  const baseOrigin = args.baseUrl ? new URL(args.baseUrl).origin : `https://${HIGGSFIELD_ALLOWED_HOSTS[0]}`
  const endpoint = `${baseOrigin}/v1/models/${encodeURIComponent(model.modelId)}/generate`

  if (typeof context.higgsfieldFetchImpl === 'function') {
    const res = await context.higgsfieldFetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(args.input ?? {})
    })
    return {
      ok: true,
      providerId: 'higgsfield',
      modelId: model.modelId,
      estimatedCostUsd: model.estimatedUsdPerRun,
      endpoint,
      response: res
    }
  }

  return fail(502, 'UPSTREAM_UNREACHABLE', 'Live network call requires active Higgsfield connectivity.')
}

// ---------------------------------------------------------------------------
// Strict MCP Tool Schemas, Validation & Dispatch (`57 -> 61` live MCP tools)
// ---------------------------------------------------------------------------

export const WAVE6_TOOLS = [
  {
    name: 'ovs_manage_shared_creative_memory',
    description:
      'Manage cross-project Shared Creative Memory (Soul/Cast IDs, Product SKUs, BrandKits) under OVS_STATE_DIR/creative-memory and non-destructively inherit into a target project visualBible without touching tl_main.',
    inputSchema: {
      type: 'object',
      required: ['action'],
      properties: {
        ...COMMON_WAVE6_PROPS,
        action: { type: 'string', enum: CREATIVE_MEMORY_ACTIONS },
        entityType: { type: 'string', enum: CREATIVE_MEMORY_ENTITY_TYPES },
        id: { type: 'string', minLength: 1, maxLength: 64 },
        payload: { type: 'object' },
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_manage_brandkit',
    description:
      'Manage project Dependency-DAG SVG BrandKit (<projectRoot>/assets/brandkit/state.json) with strict fail-closed SVG sanitization, byte-exact partial rebuilds, and 3 distinctive geometric Akina logo candidates + 1024x1024 app_icon_*.svg squircles.',
    inputSchema: {
      type: 'object',
      required: ['action'],
      properties: {
        ...COMMON_WAVE6_PROPS,
        action: { type: 'string', enum: BRANDKIT_ACTIONS },
        projectPath: { type: ['string', 'null'] },
        mode: { type: 'string', enum: BRANDKIT_MODES },
        brandkitId: { type: 'string', minLength: 1, maxLength: 64 },
        paletteHex: { type: 'array', maxItems: 12, items: { type: 'string' } },
        typography: { type: 'object' },
        logoSvg: { type: 'string' },
        slotName: { type: 'string', enum: BRANDKIT_SLOT_NAMES },
        persistToSharedMemory: { type: 'boolean' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_generate_cover_variants',
    description:
      'Generate 1..6 decodable 1080p or 4K PNG cover variants across deduplicated aspect ratios (16:9, 9:16, 1:1, 4:5) from real timeline keyframes (with brand slate fallback), perform safeZoneCheck, and register into project assets without modifying tl_main.',
    inputSchema: {
      type: 'object',
      required: ['titleText'],
      properties: {
        ...COMMON_WAVE6_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        variantCount: { type: 'integer', minimum: 1, maximum: 6, default: 3 },
        aspectRatios: {
          type: 'array',
          minItems: 1,
          maxItems: 4,
          items: { type: 'string', enum: COVER_ASPECT_RATIOS }
        },
        resolution: { type: 'string', enum: COVER_RESOLUTIONS, default: '1080p' },
        titleText: { type: 'string', minLength: 1, maxLength: 140 },
        subtitleText: { type: 'string', maxLength: 200 },
        timestampSec: { type: 'number', minimum: 0 },
        brandkitId: { type: 'string', minLength: 1, maxLength: 64 },
        characterIds: { type: 'array', maxItems: 16, items: { type: 'string' } },
        safeZoneCheck: { type: 'boolean', default: true }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_import_product_url',
    description:
      'SSRF-hardened HTTPS product URL importer (blocks private/loopback/IMDS/CIDR/IPv6-mapped IPs, credentials, non-443 ports, and unsafe redirects before reading fixture or live fetch) with optional SKU persistence and #1217 campaign timeline scaffolding.',
    inputSchema: {
      type: 'object',
      required: ['url'],
      properties: {
        ...COMMON_WAVE6_PROPS,
        url: { type: 'string', minLength: 1, maxLength: 2048 },
        offlineHtmlFixture: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        persistSku: { type: 'boolean', default: true },
        createTimelines: { type: 'boolean', default: false },
        timelineModes: {
          type: 'array',
          minItems: 1,
          maxItems: 4,
          items: { type: 'string', enum: CAMPAIGN_TIMELINE_MODES }
        }
      },
      additionalProperties: false
    }
  }
]

const WAVE6_TOOL_BY_NAME = new Map(WAVE6_TOOLS.map((t) => [t.name, t]))

export function validateWave6ToolArgs(toolName, args) {
  const schema = WAVE6_TOOL_BY_NAME.get(toolName)
  if (!schema) return null
  if (!isPlainObjectStrict(args)) {
    return invalidSchema(`工具 ${toolName} 的请求参数必须为 JSON 对象。`)
  }
  const reserved = findReservedKeyRecursive(args)
  if (reserved) {
    return invalidSchema(`工具 ${toolName} 拒绝保留原型键或非纯对象 (${reserved})。`)
  }
  const allowedKeys = new Set(Object.keys(schema.inputSchema.properties))
  const unknownKeys = Object.getOwnPropertyNames(args).filter((k) => !allowedKeys.has(k))
  if (unknownKeys.length > 0) {
    return invalidSchema(`工具 ${toolName} 拒绝未声明字段：${unknownKeys.join(', ')}。`, { unknownKeys })
  }
  for (const req of schema.inputSchema.required ?? []) {
    if (!Object.hasOwn(args, req) || args[req] === undefined) {
      return invalidSchema(`工具 ${toolName} 缺少必填字段 ${req}。`)
    }
  }

  if (args.projectPath !== undefined && args.projectPath !== null && !isNonEmptyString(args.projectPath)) {
    return invalidSchema('projectPath 必须为非空字符串或 null。')
  }

  switch (toolName) {
    case 'ovs_manage_shared_creative_memory': {
      if (!CREATIVE_MEMORY_ACTIONS.includes(args.action)) {
        return invalidSchema(`action 必须为 ${CREATIVE_MEMORY_ACTIONS.join(' | ')} 之一。`)
      }
      if (args.entityType !== undefined && !CREATIVE_MEMORY_ENTITY_TYPES.includes(args.entityType)) {
        return invalidSchema(`entityType 必须为 ${CREATIVE_MEMORY_ENTITY_TYPES.join(' | ')} 之一。`)
      }
      if (args.id !== undefined) {
        const idCheck = validateSafeSlug(args.id, 'id')
        if (!idCheck.ok) return idCheck.error
      }
      if (args.payload !== undefined && !isPlainObjectStrict(args.payload)) {
        return invalidSchema('payload 必须为 JSON 对象。')
      }
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) {
        return invalidSchema('timelineId 必须为非空字符串。')
      }
      return null
    }

    case 'ovs_manage_brandkit': {
      if (!BRANDKIT_ACTIONS.includes(args.action)) {
        return invalidSchema(`action 必须为 ${BRANDKIT_ACTIONS.join(' | ')} 之一。`)
      }
      if (args.mode !== undefined && !BRANDKIT_MODES.includes(args.mode)) {
        return invalidSchema(`mode 必须为 ${BRANDKIT_MODES.join(' | ')} 之一。`)
      }
      if (args.brandkitId !== undefined) {
        const idCheck = validateSafeSlug(args.brandkitId, 'brandkitId')
        if (!idCheck.ok) return idCheck.error
      }
      if (args.paletteHex !== undefined) {
        if (!Array.isArray(args.paletteHex) || args.paletteHex.length === 0 || args.paletteHex.length > 12) {
          return invalidSchema('paletteHex 必须为 1..12 个颜色的数组。')
        }
        for (const hex of args.paletteHex) {
          if (typeof hex !== 'string' || !HEX_COLOR_RE.test(hex.trim())) {
            return invalidSchema(`无效颜色格式：${String(hex)}`)
          }
        }
      }
      if (args.typography !== undefined && !isPlainObjectStrict(args.typography)) {
        return invalidSchema('typography 必须为 JSON 对象。')
      }
      if (args.logoSvg !== undefined && typeof args.logoSvg !== 'string') {
        return invalidSchema('logoSvg 必须为字符串。')
      }
      if (args.slotName !== undefined && !BRANDKIT_SLOT_NAMES.includes(args.slotName)) {
        return invalidSchema(`slotName 必须为 ${BRANDKIT_SLOT_NAMES.join(' | ')} 之一。`)
      }
      if (args.persistToSharedMemory !== undefined && typeof args.persistToSharedMemory !== 'boolean') {
        return invalidSchema('persistToSharedMemory 必须为布尔值。')
      }
      return null
    }

    case 'ovs_generate_cover_variants': {
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) {
        return invalidSchema('timelineId 必须为非空字符串。')
      }
      if (args.variantCount !== undefined) {
        if (!Number.isSafeInteger(args.variantCount) || args.variantCount < 1 || args.variantCount > 6) {
          return invalidSchema('variantCount 必须为 [1, 6] 范围内的整数。')
        }
      }
      if (args.aspectRatios !== undefined) {
        if (!Array.isArray(args.aspectRatios) || args.aspectRatios.length === 0) {
          return invalidSchema('aspectRatios 必须为非空画幅数组。')
        }
        const seen = new Set()
        for (const r of args.aspectRatios) {
          if (typeof r !== 'string' || !COVER_ASPECT_RATIOS.includes(r)) {
            return invalidSchema(`aspectRatios 仅支持 ${COVER_ASPECT_RATIOS.join(', ')}。`)
          }
          if (seen.has(r)) {
            return invalidSchema(`aspectRatios 不能包含重复画幅：${r}。`)
          }
          seen.add(r)
        }
      }
      if (args.resolution !== undefined && !COVER_RESOLUTIONS.includes(args.resolution)) {
        return invalidSchema(`resolution 必须为 ${COVER_RESOLUTIONS.join(' | ')} 之一。`)
      }
      if (typeof args.titleText !== 'string' || !args.titleText.trim() || args.titleText.trim().length > 140) {
        return invalidSchema('titleText 必须为 1..140 字符的非空字符串。')
      }
      if (args.subtitleText !== undefined && (typeof args.subtitleText !== 'string' || args.subtitleText.length > 200)) {
        return invalidSchema('subtitleText 长度不能超过 200 字符。')
      }
      if (args.timestampSec !== undefined && (!isFiniteNumber(args.timestampSec) || args.timestampSec < 0)) {
        return invalidSchema('timestampSec 必须为 >= 0 的有限数字。')
      }
      if (args.safeZoneCheck !== undefined && typeof args.safeZoneCheck !== 'boolean') {
        return invalidSchema('safeZoneCheck 必须为布尔值。')
      }
      return null
    }

    case 'ovs_import_product_url': {
      if (!isNonEmptyString(args.url, 2048)) {
        return invalidSchema('url 必须为 1..2048 字符的非空字符串。')
      }
      if (args.offlineHtmlFixture !== undefined && typeof args.offlineHtmlFixture !== 'string') {
        return invalidSchema('offlineHtmlFixture 必须为字符串。')
      }
      if (args.persistSku !== undefined && typeof args.persistSku !== 'boolean') {
        return invalidSchema('persistSku 必须为布尔值。')
      }
      if (args.createTimelines !== undefined && typeof args.createTimelines !== 'boolean') {
        return invalidSchema('createTimelines 必须为布尔值。')
      }
      if (args.timelineModes !== undefined) {
        if (!Array.isArray(args.timelineModes) || args.timelineModes.length === 0) {
          return invalidSchema('timelineModes 必须为非空数组。')
        }
        const seen = new Set()
        for (const m of args.timelineModes) {
          if (typeof m !== 'string' || !CAMPAIGN_TIMELINE_MODES.includes(m)) {
            return invalidSchema(`timelineModes 仅支持 ${CAMPAIGN_TIMELINE_MODES.join(', ')}。`)
          }
          if (seen.has(m)) {
            return invalidSchema(`timelineModes 不能包含重复项：${m}。`)
          }
          seen.add(m)
        }
      }
      return null
    }

    default:
      return null
  }
}

export async function handleWave6ToolCall(toolName, args, context = {}) {
  const schemaErr = validateWave6ToolArgs(toolName, args)
  if (schemaErr) {
    return { ok: true, isToolError: true, result: schemaErr }
  }
  let result
  switch (toolName) {
    case 'ovs_manage_shared_creative_memory':
      result = await manageSharedCreativeMemory(args, context)
      break
    case 'ovs_manage_brandkit':
      result = await manageBrandkit(args, context)
      break
    case 'ovs_generate_cover_variants':
      result = await generateCoverVariants(args, context)
      break
    case 'ovs_import_product_url':
      result = await importProductUrl(args, context)
      break
    default:
      return { ok: false, unknownTool: true }
  }
  return {
    ok: true,
    isToolError: result?.ok === false,
    result
  }
}
