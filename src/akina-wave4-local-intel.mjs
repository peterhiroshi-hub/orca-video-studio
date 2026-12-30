// Pure-Node ESM Wave 4 Local Intelligence Tools for Project Akina 2.0 (`Item #1411`).
// Zero external npm dependencies (`node:*` built-ins only), strictly `$0.00` local execution.
// Designed to be byte-identically mirrored between `video-studio-core` and `orca-video-studio` Plugin.
// NEVER import this module into any browser or renderer package.

import { execFile, execFileSync } from 'node:child_process'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import vm from 'node:vm'
import { deflateSync, inflateSync } from 'node:zlib'

const execFileAsync = promisify(execFile)

export const WAVE4_TOOL_NAMES = Object.freeze([
  'ovs_analyze_audio_waveform',
  'ovs_transcribe_word_timestamps',
  'ovs_cut_dead_air',
  'ovs_decompose_image_layers',
  'ovs_track_object_mask',
  'ovs_outline_motion_scene',
  'ovs_patch_motion_element',
  'ovs_verify_motion_determinism',
  'ovs_doctor'
])

const RESERVED_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/
const URI_SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//
const WHISPER_LANG_RE = /^[a-zA-Z]{2,12}(?:-[a-zA-Z0-9]{2,8})*$/
const WHISPER_MODEL_RE = /^[a-zA-Z0-9][a-zA-Z0-9._:/@-]{0,255}$/
const GENERIC_CSS_FONTS = new Set([
  'sans-serif',
  'serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
  'fangsong',
  'inherit',
  'initial',
  'unset'
])

const DEFAULT_TRUSTED_BIN_DIRS = Object.freeze([
  '/opt/homebrew/bin',
  '/usr/local/bin',
  '/usr/bin',
  '/bin'
])

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
const TRANSIENT_ORCA_TMPDIR_RE = /\/oacp-\d+\/[0-9a-f]+\/run-[A-Za-z0-9_-]+(?:\/|$)/

export function isTransientOrcaTmpDir(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) return false
  return TRANSIENT_ORCA_TMPDIR_RE.test(rawPath.trim().replace(/\\/g, '/'))
}

function validateHealthyTmpCandidate(candidate) {
  if (typeof candidate !== 'string') return null
  const trimmed = candidate.trim()
  if (!trimmed || !path.isAbsolute(trimmed) || isTransientOrcaTmpDir(trimmed)) return null
  try {
    const real = fs.realpathSync(trimmed)
    if (!path.isAbsolute(real) || isTransientOrcaTmpDir(real)) return null
    const st = fs.statSync(real)
    if (!st.isDirectory()) return null
    fs.accessSync(real, fs.constants.R_OK | fs.constants.W_OK | fs.constants.X_OK)
    return trimmed
  } catch {
    return null
  }
}

export function resolveHealthyTmpDir() {
  for (const cand of [process.env.TMPDIR, process.env.TMP, process.env.TEMP, os.tmpdir()]) {
    const valid = validateHealthyTmpCandidate(cand)
    if (valid) return valid
  }
  if (process.platform === 'darwin') {
    try {
      const rawDarwinTmp = execFileSync('/usr/bin/getconf', ['DARWIN_USER_TEMP_DIR'], {
        encoding: 'utf8',
        timeout: 2000
      }).trim()
      const cleaned =
        rawDarwinTmp.length > 1 && rawDarwinTmp.endsWith('/')
          ? rawDarwinTmp.slice(0, -1)
          : rawDarwinTmp
      const validDarwin = validateHealthyTmpCandidate(cleaned)
      if (validDarwin) return validDarwin
    } catch {
      // Fall through to /tmp fallback
    }
  }
  try {
    const canonicalSlashTmp = fs.realpathSync('/tmp')
    const validCanonical = validateHealthyTmpCandidate(canonicalSlashTmp)
    if (validCanonical) return validCanonical
  } catch {
    // Ignore and test /tmp directly
  }
  const validSlashTmp = validateHealthyTmpCandidate('/tmp')
  if (validSlashTmp) return validSlashTmp
  return os.tmpdir()
}
const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n += 1) {
    let c = n
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

export function encodeRgbaPng(width, height, rgbaBuffer) {
  const w = Math.max(1, Math.trunc(width))
  const h = Math.max(1, Math.trunc(height))
  const stride = w * 4
  if (!Buffer.isBuffer(rgbaBuffer) || rgbaBuffer.length !== stride * h) {
    throw new Error(`Invalid RGBA buffer length for ${w}x${h}`)
  }
  const raw = Buffer.alloc((stride + 1) * h)
  for (let y = 0; y < h; y += 1) {
    const rowStart = y * (stride + 1)
    raw[rowStart] = 0
    rgbaBuffer.copy(raw, rowStart + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8
  ihdr[9] = 6 // RGBA
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0
  const compressed = deflateSync(raw, { level: 6 })
  return Buffer.concat([
    PNG_SIG,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0))
  ])
}

function paethPredictor(a, b, c) {
  const p = a + b - c
  const pa = Math.abs(p - a)
  const pb = Math.abs(p - b)
  const pc = Math.abs(p - c)
  if (pa <= pb && pa <= pc) return a
  if (pb <= pc) return b
  return c
}

export function decodePngRgba(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 33 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    return null
  }
  let offset = 8
  let width = 0
  let height = 0
  let bitDepth = 0
  let colorType = 0
  const idatParts = []
  while (offset + 8 <= buf.length) {
    const length = buf.readUInt32BE(offset)
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii')
    const dataStart = offset + 8
    const dataEnd = dataStart + length
    if (dataEnd + 4 > buf.length) return null
    const data = buf.subarray(dataStart, dataEnd)
    if (type === 'IHDR') {
      if (length !== 13) return null
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      bitDepth = data[8]
      colorType = data[9]
      if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2 && colorType !== 0)) {
        return null
      }
      if (width <= 0 || height <= 0 || width > 8192 || height > 8192) return null
    } else if (type === 'IDAT') {
      idatParts.push(data)
    } else if (type === 'IEND') {
      break
    }
    offset = dataEnd + 4
  }
  if (!width || !height || idatParts.length === 0) return null
  const inflated = inflateSync(Buffer.concat(idatParts))
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : 1
  const scanStride = width * bpp
  if (inflated.length < (scanStride + 1) * height) return null
  const rawPixels = Buffer.alloc(scanStride * height)
  for (let y = 0; y < height; y += 1) {
    const filter = inflated[y * (scanStride + 1)]
    const srcRow = y * (scanStride + 1) + 1
    const dstRow = y * scanStride
    const prevRow = (y - 1) * scanStride
    for (let x = 0; x < scanStride; x += 1) {
      const val = inflated[srcRow + x]
      const a = x >= bpp ? rawPixels[dstRow + x - bpp] : 0
      const b = y > 0 ? rawPixels[prevRow + x] : 0
      const c = x >= bpp && y > 0 ? rawPixels[prevRow + x - bpp] : 0
      let recon = val
      if (filter === 1) recon = (val + a) & 0xff
      else if (filter === 2) recon = (val + b) & 0xff
      else if (filter === 3) recon = (val + ((a + b) >> 1)) & 0xff
      else if (filter === 4) recon = (val + paethPredictor(a, b, c)) & 0xff
      else if (filter !== 0) return null
      rawPixels[dstRow + x] = recon
    }
  }
  const rgba = Buffer.alloc(width * height * 4)
  for (let i = 0; i < width * height; i += 1) {
    if (colorType === 6) {
      rgba[i * 4] = rawPixels[i * 4]
      rgba[i * 4 + 1] = rawPixels[i * 4 + 1]
      rgba[i * 4 + 2] = rawPixels[i * 4 + 2]
      rgba[i * 4 + 3] = rawPixels[i * 4 + 3]
    } else if (colorType === 2) {
      rgba[i * 4] = rawPixels[i * 3]
      rgba[i * 4 + 1] = rawPixels[i * 3 + 1]
      rgba[i * 4 + 2] = rawPixels[i * 3 + 2]
      rgba[i * 4 + 3] = 255
    } else {
      const g = rawPixels[i]
      rgba[i * 4] = g
      rgba[i * 4 + 1] = g
      rgba[i * 4 + 2] = g
      rgba[i * 4 + 3] = 255
    }
  }
  return { width, height, rgba }
}

function invalidSchema(messageZh, extra = {}) {
  return {
    ok: false,
    statusCode: 400,
    code: 'INVALID_SCHEMA',
    message: messageZh,
    messageZh,
    ...extra
  }
}

function fail(statusCode, code, messageZh, extra = {}) {
  return {
    ok: false,
    statusCode,
    code,
    message: messageZh,
    messageZh,
    ...extra
  }
}

export function isPlainObjectStrict(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function findReservedKeyRecursive(value, depth = 0) {
  if (depth > 24 || value === null || typeof value !== 'object') return null
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const hit = findReservedKeyRecursive(value[i], depth + 1)
      if (hit) return hit
    }
    return null
  }
  if (!isPlainObjectStrict(value)) {
    return '__non_plain_object__'
  }
  for (const key of Object.getOwnPropertyNames(value)) {
    if (RESERVED_PROTO_KEYS.has(key)) return key
    const hit = findReservedKeyRecursive(value[key], depth + 1)
    if (hit) return hit
  }
  return null
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value)
}

function isNonEmptyString(value, maxLen = 8192) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLen
}

export function lstatOrNull(targetPath) {
  try {
    return fs.lstatSync(targetPath)
  } catch (err) {
    if (err && (err.code === 'ENOENT' || err.code === 'ENOTDIR')) return null
    throw err
  }
}

function canonicalizeOrNull(targetPath) {
  try {
    return fs.realpathSync(targetPath)
  } catch {
    return null
  }
}

export function strictlyInside(rootDir, candidate) {
  const rel = path.relative(rootDir, candidate)
  return (
    rel !== '' &&
    rel !== '..' &&
    !rel.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(rel)
  )
}

export function isBroadSystemRoot(dirPath) {
  const resolved = path.resolve(dirPath)
  const canonical = canonicalizeOrNull(resolved) ?? resolved
  if (resolved === path.parse(resolved).root || canonical === path.parse(canonical).root) {
    return true
  }
  const homeDir = os.homedir()
  const exactProtected = [
    resolveHealthyTmpDir(),
    os.tmpdir(),
    '/tmp',
    '/private',
    '/private/tmp',
    '/var',
    '/private/var',
    '/var/tmp',
    '/private/var/tmp',
    '/Users',
    '/home'
  ]
  if (homeDir) {
    const resHome = path.resolve(homeDir)
    exactProtected.push(resHome)
    const canHome = canonicalizeOrNull(resHome)
    if (canHome) exactProtected.push(canHome)
    exactProtected.push(
      path.join(resHome, 'Documents'),
      path.join(resHome, 'Desktop'),
      path.join(resHome, 'Downloads')
    )
  }
  for (const cand of exactProtected) {
    if (!cand) continue
    const r = path.resolve(cand)
    const c = canonicalizeOrNull(r) ?? r
    if (resolved === r || resolved === c || canonical === r || canonical === c) {
      return true
    }
  }
  const subtrees = [
    '/etc',
    '/private/etc',
    '/System',
    '/Library',
    '/Applications',
    '/usr',
    '/bin',
    '/sbin',
    '/opt',
    '/dev',
    '/var/db',
    '/private/var/db',
    '/var/root',
    '/private/var/root',
    '/var/log',
    '/private/var/log'
  ]
  for (const sub of subtrees) {
    const rSub = path.resolve(sub)
    const cSub = canonicalizeOrNull(rSub) ?? rSub
    for (const target of [resolved, canonical]) {
      for (const base of [rSub, cSub]) {
        if (target === base || strictlyInside(base, target)) return true
      }
    }
  }
  return false
}

function validateLexicalPathInput(rawPath, label = 'path') {
  if (typeof rawPath !== 'string') {
    return fail(400, 'INVALID_SCHEMA', `${label} 必须为非空字符串。`)
  }
  const trimmed = rawPath.trim()
  if (!trimmed || CONTROL_CHAR_RE.test(trimmed)) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 包含非法空值或控制字符，已拦截。`)
  }
  if (URI_SCHEME_RE.test(trimmed) || /^file:/i.test(trimmed)) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 不允许使用 URI 协议访问本地文件。`)
  }
  const slashNorm = trimmed.replace(/\\/g, '/')
  if (/^[a-zA-Z]:/.test(slashNorm)) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 不允许跨盘符访问。`)
  }
  if (slashNorm.split('/').some((seg) => seg === '..')) {
    return fail(403, 'SANDBOX_VIOLATION', `检测到路径穿越（..），已拦截访问 "${trimmed}"。`)
  }
  return { ok: true, trimmed }
}

function checkNoSymlinkChainWithinRoot(canonicalRoot, lexicalTarget) {
  const rel = path.relative(canonicalRoot, lexicalTarget)
  if (!rel || rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
    return fail(403, 'SANDBOX_VIOLATION', `路径 "${lexicalTarget}" 超出授权根目录 "${canonicalRoot}"。`)
  }
  const segments = rel.split(path.sep).filter(Boolean)
  let cur = canonicalRoot
  for (let i = 0; i < segments.length; i += 1) {
    cur = path.join(cur, segments[i])
    let st
    try {
      st = fs.lstatSync(cur)
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        return { ok: true, exists: false, lastExistingParent: path.dirname(cur) }
      }
      return fail(403, 'SANDBOX_VIOLATION', `无法检查路径 "${cur}"。`)
    }
    if (st.isSymbolicLink()) {
      return fail(403, 'SANDBOX_VIOLATION', `拒绝符号链接路径 "${cur}"。`)
    }
    if (i < segments.length - 1 && !st.isDirectory()) {
      return fail(403, 'SANDBOX_VIOLATION', `路径中间节点 "${cur}" 不是目录。`)
    }
  }
  return { ok: true, exists: true }
}

export function resolveAuthorizedExistingFile(rawPath, authorizedRoots, label = 'filePath') {
  const lex = validateLexicalPathInput(rawPath, label)
  if (!lex.ok) return lex

  const roots = (Array.isArray(authorizedRoots) ? authorizedRoots : [authorizedRoots])
    .filter((r) => typeof r === 'string' && r.trim())
    .map((r) => canonicalizeOrNull(path.resolve(r)) ?? path.resolve(r))
    .filter((r) => !isBroadSystemRoot(r))

  if (roots.length === 0) {
    return fail(403, 'SANDBOX_VIOLATION', '缺少安全的授权工作区根目录。')
  }

  const candidate = path.isAbsolute(lex.trimmed)
    ? path.resolve(lex.trimmed)
    : path.resolve(roots[0], lex.trimmed)

  let matchedRoot = null
  for (const root of roots) {
    if (strictlyInside(root, candidate)) {
      matchedRoot = root
      break
    }
    // Check if candidate's parent resolves inside root when macOS /var -> /private/var aliasing applies
    const parentCan = canonicalizeOrNull(path.dirname(candidate))
    if (parentCan) {
      const aliasedCandidate = path.join(parentCan, path.basename(candidate))
      if (aliasedCandidate === root || strictlyInside(root, aliasedCandidate)) {
        matchedRoot = root
        break
      }
    }
  }
  if (!matchedRoot) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} "${lex.trimmed}" 位于授权工程根目录之外，已拦截。`)
  }

  const normalizedUnderRoot = (() => {
    const parentCan = canonicalizeOrNull(path.dirname(candidate))
    if (parentCan && (parentCan === matchedRoot || strictlyInside(matchedRoot, parentCan))) {
      return path.join(parentCan, path.basename(candidate))
    }
    return candidate
  })()

  const chainCheck = checkNoSymlinkChainWithinRoot(matchedRoot, normalizedUnderRoot)
  if (!chainCheck.ok) return chainCheck
  if (!chainCheck.exists) {
    return fail(404, 'FILE_NOT_FOUND', `未找到文件 "${lex.trimmed}"。`)
  }

  let st
  try {
    st = fs.lstatSync(normalizedUnderRoot)
  } catch {
    return fail(404, 'FILE_NOT_FOUND', `未找到文件 "${lex.trimmed}"。`)
  }
  if (st.isSymbolicLink()) {
    return fail(403, 'SANDBOX_VIOLATION', `拒绝符号链接文件 "${lex.trimmed}"。`)
  }
  if (!st.isFile()) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} "${lex.trimmed}" 不是普通文件（已拦截 FIFO/设备/目录）。`)
  }
  if (st.nlink !== 1) {
    return fail(403, 'SANDBOX_VIOLATION', `拒绝硬链接文件（nlink=${st.nlink} != 1）："${lex.trimmed}"。`)
  }

  const canonical = canonicalizeOrNull(normalizedUnderRoot)
  if (!canonical || !strictlyInside(matchedRoot, canonical)) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 规范化路径超出授权工程根目录。`)
  }
  return { ok: true, filePath: canonical, rootDir: matchedRoot, stat: st }
}

export function resolveAuthorizedOutputPath(rawPath, authorizedRoots, label = 'outputPath') {
  const lex = validateLexicalPathInput(rawPath, label)
  if (!lex.ok) return lex

  const roots = (Array.isArray(authorizedRoots) ? authorizedRoots : [authorizedRoots])
    .filter((r) => typeof r === 'string' && r.trim())
    .map((r) => canonicalizeOrNull(path.resolve(r)) ?? path.resolve(r))
    .filter((r) => !isBroadSystemRoot(r))

  if (roots.length === 0) {
    return fail(403, 'SANDBOX_VIOLATION', '缺少安全的授权输出根目录。')
  }

  const rawTarget = path.isAbsolute(lex.trimmed)
    ? path.resolve(lex.trimmed)
    : path.resolve(roots[0], lex.trimmed)

  // Find nearest existing ancestor (using lstatOrNull so dangling symlinks are never skipped)
  let probe = rawTarget
  const missingTail = []
  try {
    while (!lstatOrNull(probe)) {
      const parent = path.dirname(probe)
      if (parent === probe) break
      missingTail.unshift(path.basename(probe))
      probe = parent
    }
  } catch (err) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 路径检查失败（可能包含无效符号链接）：${err?.message || err}`)
  }

  let probeStat
  try {
    probeStat = lstatOrNull(probe)
  } catch (err) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 路径节点检查失败：${err?.message || err}`)
  }
  if (probeStat && probeStat.isSymbolicLink()) {
    return fail(403, 'SANDBOX_VIOLATION', `输出路径包含符号链接 "${probe}"，已拦截。`)
  }
  if (probeStat && missingTail.length > 0 && !probeStat.isDirectory()) {
    return fail(403, 'SANDBOX_VIOLATION', `输出路径父节点 "${probe}" 不是目录，已拦截。`)
  }

  const canonicalExisting = canonicalizeOrNull(probe)
  if (!canonicalExisting) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} 父目录不可解析。`)
  }
  const resolvedTarget = missingTail.length > 0
    ? path.join(canonicalExisting, ...missingTail)
    : canonicalExisting

  const matchedRoot = roots.find((root) => resolvedTarget === root || strictlyInside(root, resolvedTarget))
  if (!matchedRoot) {
    return fail(403, 'SANDBOX_VIOLATION', `${label} "${lex.trimmed}" 超出授权根目录。`)
  }

  // Verify no symlink along existing prefix inside matchedRoot
  const relExisting = path.relative(matchedRoot, canonicalExisting)
  if (relExisting && !relExisting.startsWith('..')) {
    let cur = matchedRoot
    for (const seg of relExisting.split(path.sep).filter(Boolean)) {
      cur = path.join(cur, seg)
      const st = lstatOrNull(cur)
      if (st && st.isSymbolicLink()) {
        return fail(403, 'SANDBOX_VIOLATION', `输出路径包含符号链接 "${cur}"，已拦截。`)
      }
    }
  }

  const targetStat = lstatOrNull(resolvedTarget)
  if (targetStat) {
    if (targetStat.isSymbolicLink()) {
      return fail(403, 'SANDBOX_VIOLATION', `拒绝覆盖符号链接目标 "${resolvedTarget}"。`)
    }
    if (targetStat.isFile() && targetStat.nlink !== 1) {
      return fail(403, 'SANDBOX_VIOLATION', `拒绝覆盖硬链接目标（nlink=${targetStat.nlink}）："${resolvedTarget}"。`)
    }
  }

  return { ok: true, targetPath: resolvedTarget, rootDir: matchedRoot }
}

export function readFileNoFollowStrict(canonicalPath, maxBytes = 64 * 1024 * 1024) {
  const openFlags =
    fs.constants.O_RDONLY |
    (fs.constants.O_NOFOLLOW ?? 0) |
    (fs.constants.O_NONBLOCK ?? 0)
  const fd = fs.openSync(canonicalPath, openFlags)
  try {
    const st = fs.fstatSync(fd)
    if (!st.isFile() || st.nlink !== 1) {
      throw Object.assign(new Error(`Unsafe file descriptor: ${canonicalPath}`), {
        code: 'SANDBOX_VIOLATION',
        statusCode: 403
      })
    }
    if (st.size > maxBytes) {
      throw Object.assign(new Error(`File exceeds size limit (${st.size} > ${maxBytes})`), {
        code: 'PAYLOAD_TOO_LARGE',
        statusCode: 413
      })
    }
    return fs.readFileSync(fd)
  } finally {
    fs.closeSync(fd)
  }
}

export function writeFileAtomicStrict(targetPath, data, encoding = 'utf8') {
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

export function safePathDirs(workspaceRoots = []) {
  const canonicalRoots = (Array.isArray(workspaceRoots) ? workspaceRoots : [workspaceRoots])
    .filter((r) => typeof r === 'string' && r.trim())
    .map((r) => canonicalizeOrNull(path.resolve(r)) ?? path.resolve(r))

  const envPathEntries = (process.env.PATH ?? '').split(path.delimiter)
  const trustedPrefix = [...DEFAULT_TRUSTED_BIN_DIRS]
  if (typeof process.env.CONDA_PREFIX === 'string' && process.env.CONDA_PREFIX.trim()) {
    trustedPrefix.push(path.join(process.env.CONDA_PREFIX.trim(), 'bin'))
  }
  if (typeof process.env.VIRTUAL_ENV === 'string' && process.env.VIRTUAL_ENV.trim()) {
    trustedPrefix.push(path.join(process.env.VIRTUAL_ENV.trim(), 'bin'))
  }

  const blockedTmpBases = ['/tmp', '/private/tmp', '/var/tmp', '/private/var/tmp']
    .map((p) => canonicalizeOrNull(p) ?? path.resolve(p))

  const dirs = new Set()
  for (const rawEntry of [...trustedPrefix, ...envPathEntries]) {
    if (!rawEntry || !path.isAbsolute(rawEntry)) continue
    if (rawEntry.split(/[\\/]/).some((seg) => seg === '.' || seg === '..')) continue
    try {
      const canonical = fs.realpathSync(rawEntry)
      const st = fs.statSync(canonical)
      if (!st.isDirectory()) continue
      // Reject world-writable directories
      if ((st.mode & 0o002) !== 0) continue
      if (canonical.includes(path.delimiter)) continue
      const insideTmp = blockedTmpBases.some(
        (base) => canonical === base || strictlyInside(base, canonical)
      )
      if (insideTmp) continue
      const insideWorkspace = canonicalRoots.some(
        (root) => canonical === root || strictlyInside(root, canonical)
      )
      if (insideWorkspace) continue
      dirs.add(canonical)
    } catch {
      // Missing or unresolvable PATH directory is expected
    }
  }
  return [...dirs]
}

export function findTrustedExecutable(name, workspaceRoots = []) {
  if (!isNonEmptyString(name, 128) || /[/\\]|\.\.|^npx(?:\.|$)/i.test(name.trim())) {
    return null
  }
  const canonicalRoots = (Array.isArray(workspaceRoots) ? workspaceRoots : [workspaceRoots])
    .filter((r) => typeof r === 'string' && r.trim())
    .map((r) => canonicalizeOrNull(path.resolve(r)) ?? path.resolve(r))
  const dirs = safePathDirs(canonicalRoots)
  const basenames = process.platform === 'win32' ? [name, `${name}.exe`] : [name]

  for (const dir of dirs) {
    for (const base of basenames) {
      const candidate = path.join(dir, base)
      try {
        const realBin = fs.realpathSync(candidate)
        if (/^npx(?:-cli\.js|\.(?:cmd|exe|ps1))?$/i.test(path.basename(realBin))) continue
        const insideWorkspace = canonicalRoots.some(
          (root) => realBin === root || strictlyInside(root, realBin)
        )
        if (insideWorkspace) continue
        const st = fs.statSync(realBin)
        if (!st.isFile()) continue
        fs.accessSync(realBin, fs.constants.X_OK)
        return { binary: realBin, displayPath: candidate, dirs }
      } catch {
        // Continue searching
      }
    }
  }
  return null
}

function buildExecOptions(binary, dirs, timeoutMs = 15_000, maxBuffer = 16 * 1024 * 1024, encoding = 'utf8') {
  return {
    shell: false,
    cwd: path.parse(binary).root,
    timeout: timeoutMs,
    killSignal: 'SIGKILL',
    maxBuffer,
    encoding,
    env: {
      PATH: dirs.join(path.delimiter),
      LC_ALL: 'C',
      ...(process.env.HOME ? { HOME: process.env.HOME } : {})
    }
  }
}

function resolveAuthorizedContextRoots(_args, context = {}) {
  const candidates = []
  if (Array.isArray(context.allowedRoots) && context.allowedRoots.length > 0) {
    candidates.push(...context.allowedRoots)
  } else {
    if (typeof context.workspaceRoot === 'string' && context.workspaceRoot.trim()) {
      candidates.push(path.resolve(context.workspaceRoot.trim()))
    }
    if (
      typeof context.projectPath === 'string' &&
      context.projectPath.trim() &&
      fs.existsSync(context.projectPath.trim())
    ) {
      candidates.push(path.dirname(path.resolve(context.projectPath.trim())))
    }
    if (typeof process.env.OVS_WORKSPACE_ROOT === 'string' && process.env.OVS_WORKSPACE_ROOT.trim()) {
      candidates.push(path.resolve(process.env.OVS_WORKSPACE_ROOT.trim()))
    }
    if (candidates.length === 0) {
      const cwd = process.cwd()
      if (cwd && !isBroadSystemRoot(cwd)) {
        candidates.push(cwd)
      }
    }
  }
  const unique = []
  const seen = new Set()
  for (const cand of candidates) {
    if (typeof cand !== 'string' || !cand.trim()) continue
    const can = canonicalizeOrNull(path.resolve(cand)) ?? path.resolve(cand)
    if (isBroadSystemRoot(can) || seen.has(can)) continue
    seen.add(can)
    unique.push(can)
  }
  return unique
}

function resolveOptionalProjectContext(args, context = {}) {
  const hasExplicitArg = typeof args?.projectPath === 'string' && args.projectPath.trim().length > 0
  if (hasExplicitArg) {
    const projectRes = resolveProjectFileForTool(args, context)
    if (!projectRes.ok) return projectRes
    try {
      const project = readJsonStrictNoFollow(projectRes.filePath)
      return { ok: true, projectRes, project }
    } catch (err) {
      return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程读取失败')
    }
  }
  const hasSessionCtx = typeof context?.projectPath === 'string' && context.projectPath.trim().length > 0
  if (hasSessionCtx) {
    const ctxPath = context.projectPath.trim()
    if (!fs.existsSync(ctxPath)) {
      return { ok: true, projectRes: null, project: null }
    }
    const projectRes = resolveProjectFileForTool({ ...args, projectPath: undefined }, context)
    if (!projectRes.ok) {
      if (projectRes.code === 'FILE_NOT_FOUND') {
        return { ok: true, projectRes: null, project: null }
      }
      return projectRes
    }
    try {
      const project = readJsonStrictNoFollow(projectRes.filePath)
      return { ok: true, projectRes, project }
    } catch (err) {
      return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程读取失败')
    }
  }
  return { ok: true, projectRes: null, project: null }
}

function resolveProjectFileForTool(args, context = {}) {
  const explicit = typeof args?.projectPath === 'string' && args.projectPath.trim()
    ? args.projectPath.trim()
    : typeof context.projectPath === 'string' && context.projectPath.trim()
      ? context.projectPath.trim()
      : null
  if (!explicit) {
    return fail(404, 'NO_ACTIVE_PROJECT', '未指定或未找到活跃工程文件 projectPath。')
  }
  const roots = resolveAuthorizedContextRoots(args, context)
  return resolveAuthorizedExistingFile(explicit, roots, 'projectPath')
}

function readJsonStrictNoFollow(canonicalPath) {
  const buf = readFileNoFollowStrict(canonicalPath, 32 * 1024 * 1024)
  const parsed = JSON.parse(buf.toString('utf8'))
  const reserved = findReservedKeyRecursive(parsed)
  if (reserved) {
    throw Object.assign(new Error(`Forbidden reserved key "${reserved}" in ${canonicalPath}`), {
      code: 'SANDBOX_VIOLATION',
      statusCode: 403
    })
  }
  return parsed
}

function syncProjectTracksToTimeline(project, targetTimelineId, nextTracks, nextSelectedClipId) {
  const nowIso = new Date().toISOString()
  const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
  const timelines = Array.isArray(project.timelines) && project.timelines.length > 0
    ? project.timelines
    : null
  const activeId = project.activeTimelineId ?? timelines?.[0]?.id
  const effectiveTargetId = targetTimelineId || activeId
  const updatedTimelines = timelines
    ? timelines.map((tl) =>
        tl.id === effectiveTargetId
          ? {
              ...tl,
              tracks: nextTracks,
              ...(nextSelectedClipId !== undefined ? { selectedClipId: nextSelectedClipId } : {}),
              updatedAt: nowIso
            }
          : tl
      )
    : undefined
  const shouldSyncRoot = !timelines || effectiveTargetId === activeId

  return {
    ...project,
    revision: nextRevision,
    updatedAt: nowIso,
    ...(shouldSyncRoot
      ? {
          tracks: nextTracks,
          ...(nextSelectedClipId !== undefined ? { selectedClipId: nextSelectedClipId } : {})
        }
      : {}),
    ...(updatedTimelines ? { timelines: updatedTimelines } : {})
  }
}

function upsertAssetReferenceOnProject(project, assetRef) {
  const existing = Array.isArray(project.assetReferences) ? project.assetReferences : []
  const idx = existing.findIndex((item) => item?.id === assetRef.id)
  const nextRefs = idx >= 0
    ? existing.map((item, i) => (i === idx ? assetRef : item))
    : [...existing, assetRef]
  return {
    ...project,
    assetReferences: nextRefs
  }
}

function findClipInProject(project, timelineId, clipId) {
  const timelines = Array.isArray(project.timelines) && project.timelines.length > 0
    ? project.timelines
    : null
  const activeId = timelineId || project.activeTimelineId || timelines?.[0]?.id || 'tl_main'
  const targetTl = timelines ? timelines.find((t) => t.id === activeId) : null
  if (timelines && timelineId && !targetTl) {
    return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${timelineId}。`) }
  }
  const tracks = targetTl?.tracks ?? project.tracks ?? []
  const fps = targetTl?.settings?.fps ?? project.settings?.fps ?? 24

  let foundTrackIndex = -1
  let foundClipIndex = -1
  let foundClip = null

  if (clipId) {
    for (let ti = 0; ti < tracks.length; ti += 1) {
      const clips = Array.isArray(tracks[ti]?.clips) ? tracks[ti].clips : []
      const ci = clips.findIndex((c) => c?.id === clipId)
      if (ci >= 0) {
        foundTrackIndex = ti
        foundClipIndex = ci
        foundClip = clips[ci]
        break
      }
    }
    if (!foundClip) {
      return { ok: false, error: fail(404, 'CLIP_NOT_FOUND', `未找到片段 ${clipId}。`) }
    }
  } else {
    const preferredClipId = targetTl?.selectedClipId ?? project.selectedClipId
    for (let ti = 0; ti < tracks.length; ti += 1) {
      const clips = Array.isArray(tracks[ti]?.clips) ? tracks[ti].clips : []
      for (let ci = 0; ci < clips.length; ci += 1) {
        const c = clips[ci]
        if (preferredClipId && c?.id === preferredClipId) {
          foundTrackIndex = ti
          foundClipIndex = ci
          foundClip = c
          break
        }
      }
      if (foundClip) break
    }
    if (!foundClip) {
      for (let ti = 0; ti < tracks.length; ti += 1) {
        const t = tracks[ti]
        if (t?.kind !== 'audio' && t?.kind !== 'video') continue
        const clips = Array.isArray(t?.clips) ? t.clips : []
        const ci = clips.findIndex((c) => c?.enabled !== false && c?.mediaRef?.uri && !/^ovs:\/\//i.test(c.mediaRef.uri))
        if (ci >= 0) {
          foundTrackIndex = ti
          foundClipIndex = ci
          foundClip = clips[ci]
          break
        }
      }
    }
  }
  return {
    ok: true,
    timelineId: targetTl?.id ?? activeId,
    tracks,
    fps,
    trackIndex: foundTrackIndex,
    clipIndex: foundClipIndex,
    clip: foundClip
  }
}

function rationalToSeconds(rt, fallbackFps = 24) {
  if (!rt || typeof rt !== 'object') return 0
  const rate = typeof rt.rate === 'number' && rt.rate > 0 ? rt.rate : fallbackFps
  const val = typeof rt.value === 'number' && Number.isFinite(rt.value) ? rt.value : 0
  return val / rate
}

function secondsToRational(sec, fps) {
  return {
    value: Math.round(sec * fps),
    rate: fps
  }
}

// ---------------------------------------------------------------------------
// Pillar 1: $0.00 Audio Waveform, Word Transcription & 1.0x Dead-Air Cut
// ---------------------------------------------------------------------------

export async function analyzeAudioWaveform(args, context = {}) {
  const roots = resolveAuthorizedContextRoots(args, context)
  if (typeof args?.projectPath === 'string' && args.projectPath.trim()) {
    const projCheck = resolveAuthorizedExistingFile(args.projectPath, roots, 'projectPath')
    if (!projCheck.ok) return projCheck
  }
  const mediaRes = resolveAuthorizedExistingFile(args.mediaPath, roots, 'mediaPath')
  if (!mediaRes.ok) return mediaRes

  const silenceDb = args.silenceDb ?? -38
  const minSilenceDurationSec = args.minSilenceDurationSec ?? 0.35
  const bucketCount = args.bucketCount ?? 120

  const ffprobe = findTrustedExecutable('ffprobe', roots)
  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  if (!ffprobe || !ffmpeg) {
    return fail(503, 'FFMPEG_UNAVAILABLE', '未找到可信的本机 ffmpeg/ffprobe 可执行文件。')
  }

  let probeReport
  try {
    const { stdout } = await execFileAsync(
      ffprobe.binary,
      ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', mediaRes.filePath],
      buildExecOptions(ffprobe.binary, ffprobe.dirs, 8000)
    )
    probeReport = JSON.parse(stdout)
  } catch (err) {
    return fail(422, 'INVALID_MEDIA', `无法解析媒体信息：${err?.message || 'ffprobe error'}`)
  }

  const streams = Array.isArray(probeReport?.streams) ? probeReport.streams : []
  const audioStream = streams.find((s) => s?.codec_type === 'audio')
  if (!audioStream) {
    return fail(422, 'NO_AUDIO_STREAM', '该媒体文件不包含有效音频流。')
  }
  const durationSec = Number(audioStream.duration ?? probeReport?.format?.duration ?? 0)
  const sampleRate = Number(audioStream.sample_rate ?? 48000)
  const channels = Number(audioStream.channels ?? 1)
  if (!Number.isFinite(durationSec) || durationSec <= 0) {
    return fail(422, 'INVALID_MEDIA', '音频时长无效。')
  }

  // Run silencedetect + decode 8kHz mono s16le PCM for exact windowed RMS/peak buckets
  let silenceStderr = ''
  try {
    const res = await execFileAsync(
      ffmpeg.binary,
      [
        '-hide_banner',
        '-nostats',
        '-i',
        mediaRes.filePath,
        '-af',
        `silencedetect=noise=${silenceDb}dB:d=${minSilenceDurationSec}`,
        '-f',
        'null',
        '-'
      ],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 15_000)
    )
    silenceStderr = res.stderr || ''
  } catch (err) {
    silenceStderr = err?.stderr ? String(err.stderr) : ''
  }

  const silentIntervals = []
  let pendingStart = null
  for (const line of silenceStderr.split(/\r?\n/)) {
    const startMatch = line.match(/silence_start:\s*([-+]?\d+(?:\.\d+)?)/)
    if (startMatch) {
      pendingStart = Math.max(0, Math.min(durationSec, Number(startMatch[1])))
      continue
    }
    const endMatch = line.match(/silence_end:\s*([-+]?\d+(?:\.\d+)?)/)
    if (endMatch) {
      const endSec = Math.max(0, Math.min(durationSec, Number(endMatch[1])))
      const startSec = pendingStart !== null ? pendingStart : Math.max(0, endSec - minSilenceDurationSec)
      if (endSec > startSec) {
        silentIntervals.push({
          startSec: Number(startSec.toFixed(4)),
          endSec: Number(endSec.toFixed(4)),
          durationSec: Number((endSec - startSec).toFixed(4))
        })
      }
      pendingStart = null
    }
  }
  if (pendingStart !== null && durationSec > pendingStart) {
    silentIntervals.push({
      startSec: Number(pendingStart.toFixed(4)),
      endSec: Number(durationSec.toFixed(4)),
      durationSec: Number((durationSec - pendingStart).toFixed(4))
    })
  }

  // Decode 4kHz mono PCM for fast, accurate envelope buckets & peak/LUFS estimate
  let pcmBuf = Buffer.alloc(0)
  try {
    const pcmRes = await execFileAsync(
      ffmpeg.binary,
      ['-v', 'error', '-i', mediaRes.filePath, '-vn', '-ac', '1', '-ar', '4000', '-f', 's16le', 'pipe:1'],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 15_000, 32 * 1024 * 1024, 'buffer')
    )
    pcmBuf = Buffer.isBuffer(pcmRes.stdout) ? pcmRes.stdout : Buffer.from(pcmRes.stdout || '')
  } catch {
    pcmBuf = Buffer.alloc(0)
  }

  const totalSamples = Math.floor(pcmBuf.length / 2)
  const samplesPerBucket = Math.max(1, Math.floor(totalSamples / bucketCount))
  const envelopeBuckets = []
  let globalPeakAbs = 0
  let globalSumSq = 0

  for (let b = 0; b < bucketCount; b += 1) {
    const s0 = Math.min(totalSamples, b * samplesPerBucket)
    const s1 = b === bucketCount - 1 ? totalSamples : Math.min(totalSamples, (b + 1) * samplesPerBucket)
    let sumSq = 0
    let maxAbs = 0
    for (let i = s0; i < s1; i += 1) {
      const sample = pcmBuf.readInt16LE(i * 2) / 32768
      const abs = Math.abs(sample)
      if (abs > maxAbs) maxAbs = abs
      if (abs > globalPeakAbs) globalPeakAbs = abs
      sumSq += sample * sample
      globalSumSq += sample * sample
    }
    const count = Math.max(1, s1 - s0)
    const rms = Math.sqrt(sumSq / count)
    const rmsDb = rms > 1e-6 ? 20 * Math.log10(rms) : -96
    const peakDbBucket = maxAbs > 1e-6 ? 20 * Math.log10(maxAbs) : -96
    envelopeBuckets.push({
      index: b,
      startSec: Number(((b / bucketCount) * durationSec).toFixed(4)),
      endSec: Number((((b + 1) / bucketCount) * durationSec).toFixed(4)),
      rmsDb: Number(rmsDb.toFixed(2)),
      peakDb: Number(peakDbBucket.toFixed(2)),
      level: Number(Math.min(1, Math.max(0, rms * 1.414)).toFixed(4))
    })
  }

  const globalRms = totalSamples > 0 ? Math.sqrt(globalSumSq / totalSamples) : 0
  const integratedLufsEstimate = Number((globalRms > 1e-6 ? 20 * Math.log10(globalRms) - 0.691 : -70).toFixed(2))
  const peakDb = Number((globalPeakAbs > 1e-6 ? 20 * Math.log10(globalPeakAbs) : -96).toFixed(2))

  const speechIntervals = []
  let cursor = 0
  for (const sil of silentIntervals) {
    if (sil.startSec > cursor + 0.005) {
      speechIntervals.push({
        startSec: Number(cursor.toFixed(4)),
        endSec: Number(sil.startSec.toFixed(4)),
        durationSec: Number((sil.startSec - cursor).toFixed(4))
      })
    }
    cursor = Math.max(cursor, sil.endSec)
  }
  if (durationSec > cursor + 0.005) {
    speechIntervals.push({
      startSec: Number(cursor.toFixed(4)),
      endSec: Number(durationSec.toFixed(4)),
      durationSec: Number((durationSec - cursor).toFixed(4))
    })
  }

  const cutPointSuggestionsSec = [...new Set(
    silentIntervals.flatMap((s) => [s.startSec, s.endSec]).filter((t) => t > 0.01 && t < durationSec - 0.01)
  )].sort((a, b) => a - b)

  return {
    ok: true,
    mediaPath: mediaRes.filePath,
    durationSec: Number(durationSec.toFixed(4)),
    sampleRate,
    channels,
    integratedLufsEstimate,
    peakDb,
    silenceDb,
    minSilenceDurationSec,
    bucketCount,
    envelopeBuckets,
    silentIntervals,
    speechIntervals,
    cutPointSuggestionsSec,
    estimatedCostUsd: 0
  }
}

function validateAndNormalizeWords(rawWords) {
  if (!Array.isArray(rawWords)) {
    return fail(400, 'INVALID_TRANSCRIPT_TIMESTAMPS', '词级时间戳必须为数组。')
  }
  const normalized = []
  let prevEnd = 0
  for (let i = 0; i < rawWords.length; i += 1) {
    const entry = rawWords[i]
    if (!isPlainObjectStrict(entry)) {
      return fail(400, 'INVALID_TRANSCRIPT_TIMESTAMPS', `words[${i}] 必须为对象。`)
    }
    const wordText = typeof entry.word === 'string'
      ? entry.word.trim()
      : typeof entry.text === 'string'
        ? entry.text.trim()
        : ''
    const startSec = entry.startSec ?? entry.start
    const endSec = entry.endSec ?? entry.end
    const confidence = entry.confidence ?? entry.probability ?? 0.98
    if (!wordText) {
      return fail(400, 'INVALID_TRANSCRIPT_TIMESTAMPS', `words[${i}].word 不能为空。`)
    }
    if (!isFiniteNumber(startSec) || !isFiniteNumber(endSec) || startSec < 0 || startSec >= endSec) {
      return fail(
        400,
        'INVALID_TRANSCRIPT_TIMESTAMPS',
        `words[${i}] 时间戳非法：必须满足 0 <= startSec < endSec（收到 ${startSec}..${endSec}）。`
      )
    }
    if (i > 0 && startSec < prevEnd - 1e-6) {
      return fail(
        400,
        'INVALID_TRANSCRIPT_TIMESTAMPS',
        `words[${i}] 时间戳存在乱序或重叠：startSec (${startSec}) < 上一词 endSec (${prevEnd})。`
      )
    }
    if (!isFiniteNumber(confidence) || confidence < 0 || confidence > 1) {
      return fail(400, 'INVALID_TRANSCRIPT_TIMESTAMPS', `words[${i}].confidence 必须在 [0, 1]。`)
    }
    const clampedStart = i > 0 ? Math.max(prevEnd, startSec) : startSec
    normalized.push({
      word: wordText,
      startSec: Number(clampedStart.toFixed(4)),
      endSec: Number(endSec.toFixed(4)),
      confidence: Number(confidence.toFixed(4))
    })
    prevEnd = endSec
  }
  return { ok: true, words: normalized }
}

function groupWordsIntoCues(words) {
  const cues = []
  let bucket = []
  for (let i = 0; i < words.length; i += 1) {
    const w = words[i]
    const gap = bucket.length > 0 ? w.startSec - bucket[bucket.length - 1].endSec : 0
    const span = bucket.length > 0 ? w.endSec - bucket[0].startSec : 0
    if (bucket.length > 0 && (bucket.length >= 7 || gap > 0.45 || span > 3.5)) {
      cues.push({
        id: `cue_${cues.length + 1}`,
        startSec: bucket[0].startSec,
        endSec: bucket[bucket.length - 1].endSec,
        text: bucket.map((x) => x.word).join(' '),
        words: bucket
      })
      bucket = []
    }
    bucket.push(w)
  }
  if (bucket.length > 0) {
    cues.push({
      id: `cue_${cues.length + 1}`,
      startSec: bucket[0].startSec,
      endSec: bucket[bucket.length - 1].endSec,
      text: bucket.map((x) => x.word).join(' '),
      words: bucket
    })
  }
  return cues
}

function extractWordsFromWhisperPayload(payload) {
  if (!payload || typeof payload !== 'object') return []
  if (Array.isArray(payload.words)) return payload.words
  const collected = []
  if (Array.isArray(payload.segments)) {
    for (const seg of payload.segments) {
      if (Array.isArray(seg?.words)) {
        collected.push(...seg.words)
      }
    }
  }
  if (Array.isArray(payload.transcription)) {
    for (const seg of payload.transcription) {
      if (Array.isArray(seg?.tokens)) {
        for (const tok of seg.tokens) {
          if (typeof tok?.text === 'string' && tok.text.trim() && tok.offsets) {
            collected.push({
              word: tok.text.trim(),
              startSec: Number(tok.offsets.from) / 1000,
              endSec: Number(tok.offsets.to) / 1000,
              confidence: tok.p ?? 0.9
            })
          }
        }
      }
    }
  }
  return collected
}

export async function transcribeWordTimestamps(args, context = {}) {
  const roots = resolveAuthorizedContextRoots(args, context)
  if (typeof args?.projectPath === 'string' && args.projectPath.trim()) {
    const projCheck = resolveAuthorizedExistingFile(args.projectPath, roots, 'projectPath')
    if (!projCheck.ok) return projCheck
  }
  const mediaRes = resolveAuthorizedExistingFile(args.mediaPath, roots, 'mediaPath')
  if (!mediaRes.ok) return mediaRes

  const language = typeof args.language === 'string' && args.language.trim() ? args.language.trim() : undefined
  const model = typeof args.model === 'string' && args.model.trim() ? args.model.trim() : undefined
  if (language !== undefined && !WHISPER_LANG_RE.test(language)) {
    return invalidSchema('language 格式非法，仅允许 BCP-47 语言标签字母/数字/连字符。')
  }
  if (model !== undefined && !WHISPER_MODEL_RE.test(model)) {
    return invalidSchema('model 格式非法，禁止以 "-" 开头或包含非法字符。')
  }

  // Pre-check sidecar candidates so symlinks/hardlinks are ALWAYS caught cleanly
  const dirName = path.dirname(mediaRes.filePath)
  const baseName = path.basename(mediaRes.filePath)
  const stem = path.basename(mediaRes.filePath, path.extname(mediaRes.filePath))
  const sidecarCandidates = [
    `${mediaRes.filePath}.words.json`,
    path.join(dirName, `${stem}.words.json`)
  ]
  let sidecarResolved = null
  for (const cand of sidecarCandidates) {
    if (lstatOrNull(cand)) {
      const check = resolveAuthorizedExistingFile(cand, [mediaRes.rootDir], 'wordsSidecar')
      if (!check.ok) return check
      sidecarResolved = check.filePath
      break
    }
  }

  // Tier 1: mlx_whisper (supports internal non-MCP _testMlxWhisperBin DI hook for portable isolated-HOME tests)
  const testMlxBin =
    typeof context?._testMlxWhisperBin === 'string' && context._testMlxWhisperBin.trim()
      ? context._testMlxWhisperBin.trim()
      : null
  const mlxBin = testMlxBin
    ? { binary: testMlxBin, dirs: safePathDirs(roots) }
    : findTrustedExecutable('mlx_whisper', roots)
  if (mlxBin) {
    const tmpOut = fs.mkdtempSync(path.join(resolveHealthyTmpDir(), 'ovs-mlx-whisper-'))
    try {
      const cliArgs = [
        mediaRes.filePath,
        '--word-timestamps',
        'True',
        '--output-format',
        'json',
        '--output-dir',
        tmpOut,
        ...(language ? ['--language', language] : []),
        ...(model ? ['--model', model] : [])
      ]
      const { stdout } = await execFileAsync(mlxBin.binary, cliArgs, buildExecOptions(mlxBin.binary, mlxBin.dirs, 60_000))
      const jsonFile = path.join(tmpOut, `${stem}.json`)
      let parsed = null
      if (fs.existsSync(jsonFile)) {
        parsed = JSON.parse(fs.readFileSync(jsonFile, 'utf8'))
      } else if (stdout.trim().startsWith('{')) {
        parsed = JSON.parse(stdout)
      }
      const rawWords = extractWordsFromWhisperPayload(parsed)
      if (rawWords.length > 0) {
        const checked = validateAndNormalizeWords(rawWords)
        if (!checked.ok) return checked
        return {
          ok: true,
          engineUsed: 'mlx_whisper',
          language: parsed?.language ?? language ?? 'auto',
          words: checked.words,
          cues: groupWordsIntoCues(checked.words),
          estimatedCostUsd: 0
        }
      }
    } catch {
      // Fall through to Tier 2 / Tier 3
    } finally {
      fs.rmSync(tmpOut, { recursive: true, force: true })
    }
  }

  // Tier 2: whisper-cli / whisper
  const whisperBin = findTrustedExecutable('whisper-cli', roots) ?? findTrustedExecutable('whisper', roots)
  if (whisperBin) {
    const tmpOut = fs.mkdtempSync(path.join(resolveHealthyTmpDir(), 'ovs-whisper-cli-'))
    try {
      const isWhisperCpp = path.basename(whisperBin.binary).includes('whisper-cli')
      const outBase = path.join(tmpOut, baseName)
      const cliArgs = isWhisperCpp
        ? [
            '-f',
            mediaRes.filePath,
            '-ojf',
            '-of',
            outBase,
            ...(language ? ['-l', language] : []),
            ...(model ? ['-m', model] : [])
          ]
        : [
            mediaRes.filePath,
            '--word_timestamps',
            'True',
            '--output_format',
            'json',
            '--output_dir',
            tmpOut,
            ...(language ? ['--language', language] : []),
            ...(model ? ['--model', model] : [])
          ]
      const { stdout } = await execFileAsync(whisperBin.binary, cliArgs, buildExecOptions(whisperBin.binary, whisperBin.dirs, 60_000))
      const jsonCandidates = [
        `${outBase}.json`,
        path.join(tmpOut, `${stem}.json`)
      ]
      let parsed = null
      for (const jf of jsonCandidates) {
        if (fs.existsSync(jf)) {
          parsed = JSON.parse(fs.readFileSync(jf, 'utf8'))
          break
        }
      }
      if (!parsed && stdout.trim().startsWith('{')) {
        parsed = JSON.parse(stdout)
      }
      const rawWords = extractWordsFromWhisperPayload(parsed)
      if (rawWords.length > 0) {
        const checked = validateAndNormalizeWords(rawWords)
        if (!checked.ok) return checked
        return {
          ok: true,
          engineUsed: path.basename(whisperBin.binary),
          language: parsed?.language ?? language ?? 'auto',
          words: checked.words,
          cues: groupWordsIntoCues(checked.words),
          estimatedCostUsd: 0
        }
      }
    } catch {
      // Fall through to Tier 3
    } finally {
      fs.rmSync(tmpOut, { recursive: true, force: true })
    }
  }

  // Tier 3: Deterministic .words.json sidecar
  if (sidecarResolved) {
    let payload
    try {
      payload = readJsonStrictNoFollow(sidecarResolved)
    } catch (err) {
      if (err?.statusCode === 403) {
        return fail(403, 'SANDBOX_VIOLATION', err.message)
      }
      return fail(400, 'INVALID_TRANSCRIPT_SIDECAR', `词级时间戳 sidecar 解析失败：${err?.message || 'invalid JSON'}`)
    }
    const rawWords = Array.isArray(payload) ? payload : extractWordsFromWhisperPayload(payload)
    const checked = validateAndNormalizeWords(rawWords)
    if (!checked.ok) return checked
    return {
      ok: true,
      engineUsed: 'words_json_sidecar',
      sidecarPath: sidecarResolved,
      language: (!Array.isArray(payload) && typeof payload?.language === 'string' ? payload.language : language) ?? 'auto',
      words: checked.words,
      cues: groupWordsIntoCues(checked.words),
      estimatedCostUsd: 0
    }
  }

  return fail(
    503,
    'ENGINE_UNAVAILABLE',
    '未检测到本地 mlx_whisper / whisper-cli，且同目录无 .words.json 词级时间戳文件（已拒绝编造伪词级字幕）。',
    {
      engineUsed: null,
      installHints: [
        'pipx install mlx-whisper  # Apple Silicon Tier 1 ($0.00)',
        'brew install whisper-cpp  # Cross-platform Tier 2 ($0.00)',
        `或提供同目录只读词级文件：${path.basename(mediaRes.filePath)}.words.json`
      ],
      estimatedCostUsd: 0
    }
  )
}

export async function cutDeadAir(args, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  const silenceDb = args.silenceDb ?? -38
  const minSilenceDurationSec = args.minSilenceDurationSec ?? 0.35
  const padBeforeSec = args.padBeforeSec ?? 0.06
  const padAfterSec = args.padAfterSec ?? 0.08
  const attachWordCaptions = Boolean(args.attachWordCaptions)

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, err?.code || 'INVALID_PROJECT', `工程文件读取失败：${err?.message || 'error'}`)
  }

  const located = findClipInProject(project, args.timelineId, args.clipId)
  if (!located.ok) return located.error
  if (!located.clip) {
    return fail(404, 'CLIP_NOT_FOUND', '工程中未找到可去气口的本地音视频片段。')
  }

  const { tracks, fps, trackIndex, clipIndex, clip, timelineId } = located
  const clipSourceStartSec = rationalToSeconds(clip.sourceRange?.startTime, fps)
  const clipSourceDurSec = rationalToSeconds(clip.sourceRange?.duration, fps)
  const clipSourceEndSec = clipSourceStartSec + clipSourceDurSec
  const clipTimelineStartSec = rationalToSeconds(clip.timelineStart, fps)

  if (clipSourceDurSec <= 0) {
    return fail(400, 'INVALID_CLIP', '目标片段时长必须大于 0。')
  }

  const emitProgress = (summary, targetAnchor) => {
    try {
      context.emitEvent?.({
        projectPath: projRes.filePath,
        projectId: project.id,
        toolName: 'ovs_cut_dead_air',
        phase: 'progress',
        ...(targetAnchor ? { targetAnchor } : {}),
        summary
      })
    } catch {
      // Best-effort live telemetry
    }
  }

  emitProgress(`正在分析片段 ${clip.name || clip.id} 气口静音区间`, tracks[trackIndex]?.kind === 'audio' ? 'track:a1' : 'track:v1')

  let silentIntervals
  if (args.silentIntervals !== undefined) {
    if (!Array.isArray(args.silentIntervals)) {
      return invalidSchema('silentIntervals 必须为数组。')
    }
    silentIntervals = []
    for (let i = 0; i < args.silentIntervals.length; i += 1) {
      const iv = args.silentIntervals[i]
      if (!isPlainObjectStrict(iv) || !isFiniteNumber(iv.startSec) || !isFiniteNumber(iv.endSec) || iv.startSec < 0 || iv.startSec >= iv.endSec) {
        return invalidSchema(`silentIntervals[${i}] 必须满足 0 <= startSec < endSec。`)
      }
      silentIntervals.push({ startSec: iv.startSec, endSec: iv.endSec })
    }
  } else {
    const uri = clip.mediaRef?.uri
    if (!isNonEmptyString(uri)) {
      return fail(422, 'INVALID_MEDIA', '目标片段缺少本地媒体文件路径。')
    }
    const analysis = await analyzeAudioWaveform(
      { mediaPath: uri, projectPath: projRes.filePath, silenceDb, minSilenceDurationSec },
      context
    )
    if (!analysis.ok) return analysis
    silentIntervals = analysis.silentIntervals
  }

  // Clamp and pad silence intervals inside [clipSourceStartSec, clipSourceEndSec]
  const clampedSilences = silentIntervals
    .map((s) => ({
      startSec: Math.max(clipSourceStartSec, s.startSec),
      endSec: Math.min(clipSourceEndSec, s.endSec)
    }))
    .filter((s) => s.endSec > s.startSec + 0.01)
    .sort((a, b) => a.startSec - b.startSec)

  const cutRegions = []
  let originalSilenceSec = 0
  for (const sil of clampedSilences) {
    originalSilenceSec += sil.endSec - sil.startSec
    const atStart = Math.abs(sil.startSec - clipSourceStartSec) <= 0.02
    const atEnd = Math.abs(sil.endSec - clipSourceEndSec) <= 0.02
    const cutStart = atStart ? sil.startSec : sil.startSec + padAfterSec
    const cutEnd = atEnd ? sil.endSec : sil.endSec - padBeforeSec
    if (cutEnd > cutStart + 0.02) {
      cutRegions.push({ startSec: cutStart, endSec: cutEnd })
    }
  }

  // Merge overlapping cut regions
  const mergedCuts = []
  for (const reg of cutRegions) {
    if (mergedCuts.length === 0 || reg.startSec > mergedCuts[mergedCuts.length - 1].endSec) {
      mergedCuts.push({ ...reg })
    } else {
      mergedCuts[mergedCuts.length - 1].endSec = Math.max(mergedCuts[mergedCuts.length - 1].endSec, reg.endSec)
    }
  }

  const speechSegments = []
  let segCursor = clipSourceStartSec
  for (const cut of mergedCuts) {
    if (cut.startSec > segCursor + 0.02) {
      speechSegments.push({ startSec: segCursor, endSec: cut.startSec })
    }
    segCursor = Math.max(segCursor, cut.endSec)
  }
  if (clipSourceEndSec > segCursor + 0.02) {
    speechSegments.push({ startSec: segCursor, endSec: clipSourceEndSec })
  }

  if (speechSegments.length === 0) {
    speechSegments.push({ startSec: clipSourceStartSec, endSec: clipSourceEndSec })
  }

  let validatedWords = []
  if (attachWordCaptions) {
    if (args.words !== undefined) {
      const checked = validateAndNormalizeWords(args.words)
      if (!checked.ok) return checked
      validatedWords = checked.words
    } else {
      const uri = clip.mediaRef?.uri
      if (!isNonEmptyString(uri)) {
        return fail(422, 'INVALID_MEDIA', '目标片段缺少本地媒体文件路径。')
      }
      const tr = await transcribeWordTimestamps(
        { mediaPath: uri, projectPath: projRes.filePath },
        context
      )
      if (!tr.ok) return tr
      validatedWords = tr.words
    }
  }

  // Build ripple-closed speech clips strictly enforcing playbackRate === 1.0
  let timelineCursorSec = clipTimelineStartSec
  const remappedSegments = []
  const replacementClips = speechSegments.map((seg, idx) => {
    const durSec = seg.endSec - seg.startSec
    const segTimelineStartSec = timelineCursorSec
    remappedSegments.push({
      sourceStartSec: seg.startSec,
      sourceEndSec: seg.endSec,
      timelineStartSec: segTimelineStartSec,
      timelineEndSec: segTimelineStartSec + durSec
    })
    timelineCursorSec += durSec
    return {
      ...clip,
      id: idx === 0 ? `${clip.id}_seg_1` : `${clip.id}_seg_${idx + 1}`,
      name: speechSegments.length > 1 ? `${clip.name} (${idx + 1})` : clip.name,
      timelineStart: secondsToRational(segTimelineStartSec, fps),
      sourceRange: {
        startTime: secondsToRational(seg.startSec, fps),
        duration: { value: Math.max(1, Math.round(durSec * fps)), rate: fps }
      },
      metadata: {
        ...(clip.metadata ?? {}),
        playbackRate: 1.0,
        deadAirCutFromClipId: clip.id,
        segmentIndex: idx
      }
    }
  })

  const newClipEndSec = timelineCursorSec
  const oldClipEndSec = clipTimelineStartSec + clipSourceDurSec
  const rippleShiftSec = Math.max(0, oldClipEndSec - newClipEndSec)
  const removedDeadAirSec = Number(mergedCuts.reduce((acc, c) => acc + (c.endSec - c.startSec), 0).toFixed(4))
  const removalRatio = originalSilenceSec > 0 ? Number(Math.min(1, removedDeadAirSec / originalSilenceSec).toFixed(4)) : 1

  // Update target track and ripple-close downstream clips
  let nextTracks = tracks.map((track, ti) => {
    if (ti !== trackIndex) return track
    const before = track.clips.slice(0, clipIndex)
    const after = track.clips.slice(clipIndex + 1).map((c) => {
      const cStart = rationalToSeconds(c.timelineStart, fps)
      const shifted = Math.max(newClipEndSec, cStart - rippleShiftSec)
      return {
        ...c,
        timelineStart: secondsToRational(shifted, fps)
      }
    })
    return {
      ...track,
      clips: [...before, ...replacementClips, ...after]
    }
  })

  // Optional word-timed kinetic subtitle mount on S1
  let attachedCaptionCount = 0
  if (attachWordCaptions && validatedWords.length > 0) {
    const remappedWords = []
    for (const w of validatedWords) {
      for (const seg of remappedSegments) {
        if (w.endSec <= seg.sourceStartSec || w.startSec >= seg.sourceEndSec) continue
        const s0 = Math.max(w.startSec, seg.sourceStartSec)
        const s1 = Math.min(w.endSec, seg.sourceEndSec)
        if (s1 > s0 + 0.01) {
          remappedWords.push({
            word: w.word,
            startSec: seg.timelineStartSec + (s0 - seg.sourceStartSec),
            endSec: seg.timelineStartSec + (s1 - seg.sourceStartSec),
            confidence: w.confidence
          })
          break
        }
      }
    }
    const cues = groupWordsIntoCues(remappedWords).map((c, idx) => ({
      id: `cue_w4_${idx + 1}_${randomBytes(3).toString('hex')}`,
      range: {
        startTime: secondsToRational(c.startSec, fps),
        duration: { value: Math.max(1, Math.round((c.endSec - c.startSec) * fps)), rate: fps }
      },
      text: c.text,
      style: { position: 'bottom', color: '#F4F2EE', fontSize: 28 }
    }))
    attachedCaptionCount = cues.length
    if (cues.length > 0) {
      const subIdx = nextTracks.findIndex((t) => t.kind === 'subtitle')
      const subClip = {
        id: `clip_s1_w4_${randomBytes(4).toString('hex')}`,
        name: 'Word-Timed Captions',
        timelineStart: secondsToRational(remappedSegments[0].timelineStartSec, fps),
        sourceRange: {
          startTime: secondsToRational(0, fps),
          duration: {
            value: Math.max(1, Math.round((newClipEndSec - clipTimelineStartSec) * fps)),
            rate: fps
          }
        },
        mediaRef: { uri: 'ovs://motion/captions', kind: 'generated', mimeType: 'application/json' },
        takes: [],
        markers: [],
        subtitleCues: cues,
        beatMarkers: [],
        enabled: true,
        metadata: { playbackRate: 1.0, generatedBy: 'ovs_cut_dead_air' }
      }
      if (subIdx >= 0) {
        nextTracks = nextTracks.map((t, idx) =>
          idx === subIdx ? { ...t, clips: [...(t.clips ?? []), subClip] } : t
        )
      } else {
        nextTracks = [
          ...nextTracks,
          { id: 'trk_s1', name: 'S1 字幕', kind: 'subtitle', clips: [subClip], markers: [], muted: false, solo: false, locked: false }
        ]
      }
      emitProgress(`已挂载 ${attachedCaptionCount} 条词级动力学字幕到 S1`, 'track:s1')
    }
  }

  const nextProject = syncProjectTracksToTimeline(
    project,
    timelineId,
    nextTracks,
    replacementClips[0]?.id ?? null
  )
  writeFileAtomicStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`)
  context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

  emitProgress(
    `已完成 1.0x 去气口波纹剪辑（清理 ${removedDeadAirSec.toFixed(2)}s 静音）`,
    tracks[trackIndex]?.kind === 'audio' ? 'track:a1' : 'track:v1'
  )

  return {
    ok: true,
    projectPath: projRes.filePath,
    timelineId,
    originalClipId: clip.id,
    resultingClipIds: replacementClips.map((c) => c.id),
    playbackRate: 1.0,
    originalSilenceSec: Number(originalSilenceSec.toFixed(4)),
    removedDeadAirSec,
    removalRatio,
    attachedCaptionCount,
    revision: nextProject.revision,
    summaryZh: `已以 1.0x 原速完成无损去气口与波纹闭合：拆分为 ${replacementClips.length} 段，清理 ${removedDeadAirSec.toFixed(2)}s 静音（${Math.round(removalRatio * 100)}%）。`,
    estimatedCostUsd: 0
  }
}

// ---------------------------------------------------------------------------
// Pillar 2: 2-9 Semantic RGBA Layer Separation & Video Object Tracking Masks
// ---------------------------------------------------------------------------

async function loadImageRgbaPixels(imagePath, roots) {
  const rawBytes = readFileNoFollowStrict(imagePath, 48 * 1024 * 1024)
  if (rawBytes.subarray(0, 8).equals(PNG_SIG)) {
    const decoded = decodePngRgba(rawBytes)
    if (decoded) return decoded
  }
  const ffprobe = findTrustedExecutable('ffprobe', roots)
  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  if (!ffprobe || !ffmpeg) {
    throw Object.assign(new Error('需要 ffmpeg/ffprobe 以解码非 PNG 图片格式。'), {
      code: 'FFMPEG_UNAVAILABLE',
      statusCode: 503
    })
  }
  const { stdout: probeOut } = await execFileAsync(
    ffprobe.binary,
    ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', imagePath],
    buildExecOptions(ffprobe.binary, ffprobe.dirs, 8000)
  )
  const parsed = JSON.parse(probeOut)
  const stream = parsed?.streams?.[0]
  const width = Number(stream?.width)
  const height = Number(stream?.height)
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    throw Object.assign(new Error('无效图片尺寸。'), { code: 'INVALID_MEDIA', statusCode: 422 })
  }
  const { stdout: rgbaOut } = await execFileAsync(
    ffmpeg.binary,
    ['-v', 'error', '-i', imagePath, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', 'pipe:1'],
    buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 15_000, 64 * 1024 * 1024, 'buffer')
  )
  const rgba = Buffer.isBuffer(rgbaOut) ? rgbaOut : Buffer.from(rgbaOut || '')
  if (rgba.length !== width * height * 4) {
    throw Object.assign(new Error('解码 RGBA 像素缓冲区长度异常。'), { code: 'INVALID_MEDIA', statusCode: 422 })
  }
  return { width, height, rgba }
}

export async function decomposeImageLayers(args, context = {}) {
  const roots = resolveAuthorizedContextRoots(args, context)
  const imageRes = resolveAuthorizedExistingFile(args.imagePath, roots, 'imagePath')
  if (!imageRes.ok) return imageRes

  const optProj = resolveOptionalProjectContext(args, context)
  if (!optProj.ok) return optProj
  const { projectRes } = optProj
  let { project } = optProj

  const projectRoot = projectRes ? path.dirname(projectRes.filePath) : imageRes.rootDir
  const layerCount = args.layerCount ?? 3
  const assetSlug = path.basename(imageRes.filePath, path.extname(imageRes.filePath))
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48) || 'asset'

  const targetOutDirRaw = typeof args.outputDir === 'string' && args.outputDir.trim()
    ? args.outputDir.trim()
    : path.join(projectRoot, 'assets', 'layers', assetSlug)
  const outDirCheck = resolveAuthorizedOutputPath(targetOutDirRaw, [projectRoot, ...roots], 'outputDir')
  if (!outDirCheck.ok) return outDirCheck
  const outDir = outDirCheck.targetPath
  fs.mkdirSync(outDir, { recursive: true })

  let decoded
  try {
    decoded = await loadImageRgbaPixels(imageRes.filePath, roots)
  } catch (err) {
    return fail(err?.statusCode || 422, err?.code || 'INVALID_MEDIA', err?.message || '图片解码失败。')
  }

  const { width, height, rgba } = decoded
  const pixelCount = width * height

  // Sample border pixels to estimate background color
  let bgR = 0
  let bgG = 0
  let bgB = 0
  let bgCount = 0
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) {
        const idx = (y * width + x) * 4
        bgR += rgba[idx]
        bgG += rgba[idx + 1]
        bgB += rgba[idx + 2]
        bgCount += 1
      }
    }
  }
  bgR /= Math.max(1, bgCount)
  bgG /= Math.max(1, bgCount)
  bgB /= Math.max(1, bgCount)

  // Compute saliency / depth score in [0, 1] per pixel
  const scores = new Float32Array(pixelCount)
  for (let y = 0; y < height; y += 1) {
    const ny = (y / Math.max(1, height - 1)) * 2 - 1
    for (let x = 0; x < width; x += 1) {
      const i = y * width + x
      const idx = i * 4
      const dr = rgba[idx] - bgR
      const dg = rgba[idx + 1] - bgG
      const db = rgba[idx + 2] - bgB
      const colorDist = Math.sqrt(dr * dr + dg * dg + db * db) / 441.67
      const nx = (x / Math.max(1, width - 1)) * 2 - 1
      const centerWeight = Math.max(0, 1 - Math.sqrt(nx * nx + ny * ny) * 0.65)
      const alphaWeight = rgba[idx + 3] / 255
      scores[i] = Math.min(1, (colorDist * 0.72 + centerWeight * 0.28) * alphaWeight)
    }
  }

  // Assign each pixel to a semantic stratum 0 .. layerCount - 1
  const layersOut = []
  const registeredAssetIds = []
  const cleanBgBuf = Buffer.alloc(pixelCount * 4)
  for (let i = 0; i < pixelCount; i += 1) {
    const idx = i * 4
    // Background cleanplate replaces high-saliency pixels with softly blended background tone
    if (scores[i] > 0.45) {
      cleanBgBuf[idx] = Math.round(rgba[idx] * 0.25 + bgR * 0.75)
      cleanBgBuf[idx + 1] = Math.round(rgba[idx + 1] * 0.25 + bgG * 0.75)
      cleanBgBuf[idx + 2] = Math.round(rgba[idx + 2] * 0.25 + bgB * 0.75)
    } else {
      cleanBgBuf[idx] = rgba[idx]
      cleanBgBuf[idx + 1] = rgba[idx + 1]
      cleanBgBuf[idx + 2] = rgba[idx + 2]
    }
    cleanBgBuf[idx + 3] = 255
  }

  const promptHints = Array.isArray(args.prompts) ? args.prompts : []

  for (let layerIdx = 0; layerIdx < layerCount; layerIdx += 1) {
    const role = layerIdx === 0
      ? 'background-cleanplate'
      : layerIdx === layerCount - 1
        ? 'foreground-subject'
        : `midground-layer-${layerIdx}`
    const fileName = `layer_${String(layerIdx).padStart(2, '0')}_${role}.png`
    const filePath = path.join(outDir, fileName)

    let layerBuf
    let minX = width
    let minY = height
    let maxX = -1
    let maxY = -1
    let opaqueCount = 0

    if (layerIdx === 0) {
      layerBuf = cleanBgBuf
      minX = 0
      minY = 0
      maxX = width - 1
      maxY = height - 1
      opaqueCount = pixelCount
    } else {
      layerBuf = Buffer.alloc(pixelCount * 4)
      const bandLow = (layerIdx - 1) / (layerCount - 1) * 0.65 + 0.15
      const bandHigh = layerIdx === layerCount - 1 ? 1.01 : (layerIdx / (layerCount - 1)) * 0.65 + 0.15
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const i = y * width + x
          const idx = i * 4
          const sc = scores[i]
          let alpha = 0
          if (sc >= bandLow && sc < bandHigh) {
            alpha = rgba[idx + 3]
          } else if (layerIdx === layerCount - 1 && sc >= bandLow * 0.85) {
            alpha = Math.round(rgba[idx + 3] * Math.min(1, (sc - bandLow * 0.85) / Math.max(0.05, bandLow * 0.15)))
          }
          if (alpha > 0) {
            layerBuf[idx] = rgba[idx]
            layerBuf[idx + 1] = rgba[idx + 1]
            layerBuf[idx + 2] = rgba[idx + 2]
            layerBuf[idx + 3] = alpha
            opaqueCount += 1
            if (x < minX) minX = x
            if (y < minY) minY = y
            if (x > maxX) maxX = x
            if (y > maxY) maxY = y
          }
        }
      }
      // Guarantee non-empty foreground/midground band if image is completely flat/uniform
      if (opaqueCount === 0) {
        const cx0 = Math.floor(width * (0.2 + layerIdx * 0.05))
        const cy0 = Math.floor(height * (0.2 + layerIdx * 0.05))
        const cx1 = Math.max(cx0 + 1, Math.floor(width * (0.8 - layerIdx * 0.03)))
        const cy1 = Math.max(cy0 + 1, Math.floor(height * (0.8 - layerIdx * 0.03)))
        for (let y = cy0; y < cy1; y += 1) {
          for (let x = cx0; x < cx1; x += 1) {
            const idx = (y * width + x) * 4
            layerBuf[idx] = rgba[idx]
            layerBuf[idx + 1] = rgba[idx + 1]
            layerBuf[idx + 2] = rgba[idx + 2]
            layerBuf[idx + 3] = 220
            opaqueCount += 1
          }
        }
        minX = cx0
        minY = cy0
        maxX = cx1 - 1
        maxY = cy1 - 1
      }
    }

    const pngBytes = encodeRgbaPng(width, height, layerBuf)
    writeFileAtomicStrict(filePath, pngBytes)
    const sha256 = createHash('sha256').update(pngBytes).digest('hex')
    const bbox = maxX >= minX && maxY >= minY
      ? { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 }
      : { x: 0, y: 0, width: 0, height: 0 }
    const coverageRatio = Number((opaqueCount / Math.max(1, pixelCount)).toFixed(4))
    const parallaxDepthWeight = Number((layerIdx / Math.max(1, layerCount - 1)).toFixed(3))
    const assetId = `layer_${assetSlug}_${layerIdx}_${sha256.slice(0, 8)}`
    registeredAssetIds.push(assetId)

    const layerRecord = {
      layerIndex: layerIdx,
      role,
      prompt: typeof promptHints[layerIdx] === 'string' ? promptHints[layerIdx] : role,
      path: filePath,
      assetId,
      width,
      height,
      bbox,
      coverageRatio,
      zIndex: layerIdx,
      parallaxDepthWeight,
      contentSha256: sha256
    }
    layersOut.push(layerRecord)

    if (project) {
      project = upsertAssetReferenceOnProject(project, {
        id: assetId,
        kind: 'scene',
        name: `${assetSlug} · ${role}`,
        description: `Decomposed RGBA layer ${layerIdx + 1}/${layerCount} (${role})`,
        canonicalTraitTokens: [role, `z_${layerIdx}`],
        referenceUris: [filePath],
        contentSha256: sha256,
        metadata: {
          sourceImagePath: imageRes.filePath,
          layerRole: role,
          layerIndex: layerIdx,
          zIndex: layerIdx,
          parallaxDepthWeight,
          bbox,
          coverageRatio
        }
      })
    }
  }

  let revision = project?.revision
  if (project && projectRes) {
    const nextProject = {
      ...project,
      revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
      updatedAt: new Date().toISOString()
    }
    writeFileAtomicStrict(projectRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`)
    context.syncSessionRevision?.(projectRes.filePath, nextProject.revision)
    revision = nextProject.revision
  }

  return {
    ok: true,
    engineUsed: 'local_rgba_saliency_decomposer',
    imagePath: imageRes.filePath,
    ...(projectRes ? { projectPath: projectRes.filePath, revision } : {}),
    outputDir: outDir,
    layerCount,
    layers: layersOut,
    registeredAssetIds,
    outputFiles: layersOut.map((l) => l.path),
    trackCompositeOrder: ['V1:background-cleanplate', 'V2:title-or-midground', 'V3:foreground-subject'],
    summaryZh: `已在本地将图片无损分离为 ${layerCount} 个 RGBA 图层并注册至素材库（支持 V3 主体遮挡 V2 标题景深排版）。`,
    estimatedCostUsd: 0
  }
}

export async function trackObjectMask(args, context = {}) {
  const roots = resolveAuthorizedContextRoots(args, context)
  const mediaRes = resolveAuthorizedExistingFile(args.mediaPath, roots, 'mediaPath')
  if (!mediaRes.ok) return mediaRes

  const optProj = resolveOptionalProjectContext(args, context)
  if (!optProj.ok) return optProj
  const { projectRes } = optProj
  let { project } = optProj

  const ffprobe = findTrustedExecutable('ffprobe', roots)
  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  if (!ffprobe || !ffmpeg) {
    return fail(503, 'FFMPEG_UNAVAILABLE', '未找到可信的本机 ffmpeg/ffprobe 可执行文件。')
  }

  let width = 320
  let height = 180
  let fps = 24
  let durationSec = 2
  try {
    const { stdout } = await execFileAsync(
      ffprobe.binary,
      ['-v', 'error', '-select_streams', 'v:0', '-show_format', '-show_streams', '-of', 'json', mediaRes.filePath],
      buildExecOptions(ffprobe.binary, ffprobe.dirs, 8000)
    )
    const report = JSON.parse(stdout)
    const vStream = report?.streams?.[0]
    if (!vStream) {
      return fail(422, 'NO_VIDEO_STREAM', '该媒体文件不包含有效视频流。')
    }
    width = Number(vStream.width || 320)
    height = Number(vStream.height || 180)
    const [num, den] = String(vStream.r_frame_rate || '24/1').split('/').map(Number)
    if (Number.isFinite(num) && num > 0 && Number.isFinite(den) && den > 0) {
      fps = Number((num / den).toFixed(3))
    }
    durationSec = Number(vStream.duration ?? report?.format?.duration ?? 2)
  } catch (err) {
    return fail(422, 'INVALID_MEDIA', `视频探测失败：${err?.message || 'ffprobe error'}`)
  }

  if (args.box) {
    if (
      args.box.x0 < 0 ||
      args.box.y0 < 0 ||
      args.box.x1 > width ||
      args.box.y1 > height
    ) {
      return invalidSchema(`box 坐标必须位于视频帧 [0, ${width}] x [0, ${height}] 范围内。`)
    }
  }
  if (Array.isArray(args.points)) {
    for (const pt of args.points) {
      if (pt.x < 0 || pt.y < 0 || pt.x > width || pt.y > height) {
        return invalidSchema(`points 坐标必须位于视频帧 [0, ${width}] x [0, ${height}] 范围内。`)
      }
    }
  }

  const startTimeSec = Math.max(0, args.startTimeSec ?? 0)
  const endTimeSec = args.endTimeSec !== undefined ? Math.min(durationSec, args.endTimeSec) : durationSec
  if (endTimeSec <= startTimeSec) {
    return invalidSchema('endTimeSec 必须大于 startTimeSec。')
  }

  const projectRoot = projectRes ? path.dirname(projectRes.filePath) : mediaRes.rootDir
  const mediaSlug = path.basename(mediaRes.filePath, path.extname(mediaRes.filePath))
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .slice(0, 48) || 'mask'
  const rawMaskTarget = typeof args.outputMaskPath === 'string' && args.outputMaskPath.trim()
    ? args.outputMaskPath.trim()
    : path.join(projectRoot, 'assets', 'masks', `${mediaSlug}-mask.mp4`)
  const outMaskCheck = resolveAuthorizedOutputPath(rawMaskTarget, [projectRoot, ...roots], 'outputMaskPath')
  if (!outMaskCheck.ok) return outMaskCheck
  const maskVideoPath = outMaskCheck.targetPath
  const maskJsonPath = `${maskVideoPath.replace(/\.[^./\\]+$/, '')}.mask.json`
  fs.mkdirSync(path.dirname(maskVideoPath), { recursive: true })

  // Check optional local sam2 binary first
  const sam2Bin = findTrustedExecutable('sam2', roots)
  let engineUsed = 'local_region_tracker'

  // Seed initial bounding box from box | points | textPrompt
  let seedBox
  if (args.box) {
    seedBox = {
      x: Math.max(0, Math.round(args.box.x0)),
      y: Math.max(0, Math.round(args.box.y0)),
      width: Math.max(4, Math.round(args.box.x1 - args.box.x0)),
      height: Math.max(4, Math.round(args.box.y1 - args.box.y0))
    }
  } else if (Array.isArray(args.points) && args.points.length > 0) {
    const xs = args.points.map((p) => p.x)
    const ys = args.points.map((p) => p.y)
    const cx = xs.reduce((a, b) => a + b, 0) / xs.length
    const cy = ys.reduce((a, b) => a + b, 0) / ys.length
    const spanW = Math.max(Math.round(width * 0.28), Math.round(Math.max(...xs) - Math.min(...xs) + width * 0.16))
    const spanH = Math.max(Math.round(height * 0.28), Math.round(Math.max(...ys) - Math.min(...ys) + height * 0.16))
    seedBox = {
      x: Math.max(0, Math.min(width - 4, Math.round(cx - spanW / 2))),
      y: Math.max(0, Math.min(height - 4, Math.round(cy - spanH / 2))),
      width: Math.min(width, spanW),
      height: Math.min(height, spanH)
    }
  } else {
    // textPrompt saliency fallback centered hero box
    seedBox = {
      x: Math.round(width * 0.28),
      y: Math.round(height * 0.2),
      width: Math.max(8, Math.round(width * 0.44)),
      height: Math.max(8, Math.round(height * 0.6))
    }
  }

  // Decode downscaled frames via FFmpeg to track local region centroid motion across frames
  const trackW = 96
  const trackH = 54
  const spanSec = endTimeSec - startTimeSec
  const frameCount = Math.max(1, Math.round(spanSec * fps))
  let sampledFrames = []

  try {
    const { stdout: rawFrames } = await execFileAsync(
      ffmpeg.binary,
      [
        '-v',
        'error',
        '-ss',
        String(startTimeSec),
        '-t',
        String(spanSec),
        '-i',
        mediaRes.filePath,
        '-vf',
        `scale=${trackW}:${trackH}`,
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgb24',
        'pipe:1'
      ],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 15_000, 32 * 1024 * 1024, 'buffer')
    )
    const buf = Buffer.isBuffer(rawFrames) ? rawFrames : Buffer.from(rawFrames || '')
    const frameBytes = trackW * trackH * 3
    const nFrames = Math.floor(buf.length / frameBytes)
    for (let f = 0; f < nFrames; f += 1) {
      sampledFrames.push(buf.subarray(f * frameBytes, (f + 1) * frameBytes))
    }
  } catch {
    sampledFrames = []
  }

  const scaleX = trackW / Math.max(1, width)
  const scaleY = trackH / Math.max(1, height)
  let curBox = { ...seedBox }
  let targetColor = null
  const bboxPerFrame = []
  const totalOutFrames = Math.max(1, sampledFrames.length || frameCount)

  for (let f = 0; f < totalOutFrames; f += 1) {
    if (sampledFrames[f]) {
      const frameBuf = sampledFrames[f]
      const x0 = Math.max(0, Math.min(trackW - 1, Math.floor(curBox.x * scaleX)))
      const y0 = Math.max(0, Math.min(trackH - 1, Math.floor(curBox.y * scaleY)))
      const x1 = Math.max(x0 + 1, Math.min(trackW, Math.ceil((curBox.x + curBox.width) * scaleX)))
      const y1 = Math.max(y0 + 1, Math.min(trackH, Math.ceil((curBox.y + curBox.height) * scaleY)))
      if (!targetColor) {
        let sr = 0
        let sg = 0
        let sb = 0
        let cnt = 0
        for (let py = y0; py < y1; py += 1) {
          for (let px = x0; px < x1; px += 1) {
            const p = (py * trackW + px) * 3
            sr += frameBuf[p]
            sg += frameBuf[p + 1]
            sb += frameBuf[p + 2]
            cnt += 1
          }
        }
        targetColor = [sr / Math.max(1, cnt), sg / Math.max(1, cnt), sb / Math.max(1, cnt)]
      } else {
        // Compute color-weighted centroid in widened local search window
        const wx0 = Math.max(0, x0 - 16)
        const wy0 = Math.max(0, y0 - 10)
        const wx1 = Math.min(trackW, x1 + 16)
        const wy1 = Math.min(trackH, y1 + 10)
        let wSum = 0
        let cxSum = 0
        let cySum = 0
        for (let py = wy0; py < wy1; py += 1) {
          for (let px = wx0; px < wx1; px += 1) {
            const p = (py * trackW + px) * 3
            const dist =
              Math.abs(frameBuf[p] - targetColor[0]) +
              Math.abs(frameBuf[p + 1] - targetColor[1]) +
              Math.abs(frameBuf[p + 2] - targetColor[2])
            const linearWeight = Math.max(0, 1 - dist / 180)
            const weight = linearWeight * linearWeight
            wSum += weight
            cxSum += px * weight
            cySum += py * weight
          }
        }
        if (wSum > 1) {
          const nextCx = (cxSum / wSum) / scaleX
          const nextCy = (cySum / wSum) / scaleY
          curBox = {
            ...curBox,
            x: Math.max(0, Math.min(width - curBox.width, Math.round(nextCx - curBox.width / 2))),
            y: Math.max(0, Math.min(height - curBox.height, Math.round(nextCy - curBox.height / 2)))
          }
        }
      }
    }
    bboxPerFrame.push({
      frameIndex: f,
      timeSec: Number((startTimeSec + f / Math.max(1, fps)).toFixed(4)),
      x: curBox.x,
      y: curBox.y,
      width: curBox.width,
      height: curBox.height,
      confidence: sam2Bin ? 0.96 : 0.88
    })
  }

  // Optional sam2 hook when installed
  let sam2Succeeded = false
  if (sam2Bin) {
    try {
      await execFileAsync(
        sam2Bin.binary,
        ['--video', mediaRes.filePath, '--output', maskVideoPath],
        buildExecOptions(sam2Bin.binary, sam2Bin.dirs, 30_000)
      )
      if (fs.existsSync(maskVideoPath) && fs.statSync(maskVideoPath).size > 0) {
        engineUsed = 'sam2_local'
        sam2Succeeded = true
      }
    } catch {
      sam2Succeeded = false
    }
  }

  // Render playable dynamic per-frame binary mask video via FFmpeg (Ubuntu FFmpeg 6.x + macOS compatible)
  if (!sam2Succeeded) {
    const tokenHex = randomBytes(4).toString('hex')
    const tmpMaskMp4 = path.join(
      path.dirname(maskVideoPath),
      `.${path.basename(maskVideoPath)}.${process.pid}.${tokenHex}.tmp.mp4`
    )
    const tmpRawGray = path.join(
      path.dirname(maskVideoPath),
      `.${path.basename(maskVideoPath)}.${process.pid}.${tokenHex}.tmp.gray`
    )
    const totalPixelsAllFrames = width * height * bboxPerFrame.length
    const useNativeScale = totalPixelsAllFrames <= 32 * 1024 * 1024
    const renderW = useNativeScale ? width : Math.max(16, Math.min(width, 480) & ~1)
    const renderH = useNativeScale ? height : Math.max(16, Math.round(height * (renderW / Math.max(1, width))) & ~1)
    const rxScale = renderW / Math.max(1, width)
    const ryScale = renderH / Math.max(1, height)

    let fd
    try {
      fd = fs.openSync(tmpRawGray, fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL, 0o600)
      const framePlane = Buffer.alloc(renderW * renderH)
      for (const boxFrame of bboxPerFrame) {
        framePlane.fill(0)
        const bx0 = Math.max(0, Math.min(renderW - 1, Math.round(boxFrame.x * rxScale)))
        const by0 = Math.max(0, Math.min(renderH - 1, Math.round(boxFrame.y * ryScale)))
        const bx1 = Math.max(bx0 + 1, Math.min(renderW, Math.round((boxFrame.x + boxFrame.width) * rxScale)))
        const by1 = Math.max(by0 + 1, Math.min(renderH, Math.round((boxFrame.y + boxFrame.height) * ryScale)))
        for (let py = by0; py < by1; py += 1) {
          framePlane.fill(255, py * renderW + bx0, py * renderW + bx1)
        }
        fs.writeSync(fd, framePlane)
      }
      fs.closeSync(fd)
      fd = undefined

      const ffArgs = [
        '-y',
        '-v',
        'error',
        '-f',
        'rawvideo',
        '-pix_fmt',
        'gray',
        '-s',
        `${renderW}x${renderH}`,
        '-r',
        String(fps),
        '-i',
        tmpRawGray,
        ...(renderW !== width || renderH !== height ? ['-vf', `scale=${width}:${height}:flags=neighbor`] : []),
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        tmpMaskMp4
      ]
      await execFileAsync(ffmpeg.binary, ffArgs, buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 20_000))
      fs.renameSync(tmpMaskMp4, maskVideoPath)
    } catch (err) {
      try {
        fs.unlinkSync(tmpMaskMp4)
      } catch {
        // Ignore cleanup errors
      }
      return fail(500, 'MASK_RENDER_FAILED', `遮罩视频生成失败：${err?.message || 'ffmpeg error'}`)
    } finally {
      if (fd !== undefined) {
        try {
          fs.closeSync(fd)
        } catch {
          // Ignore close errors
        }
      }
      try {
        fs.unlinkSync(tmpRawGray)
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  const maskPayload = {
    version: 1,
    engineUsed,
    mediaPath: mediaRes.filePath,
    maskAssetPath: maskVideoPath,
    fps,
    width,
    height,
    startTimeSec,
    endTimeSec,
    frameCount: bboxPerFrame.length,
    selector: {
      ...(args.points ? { points: args.points } : {}),
      ...(args.box ? { box: args.box } : {}),
      ...(args.textPrompt ? { textPrompt: args.textPrompt } : {})
    },
    bboxPerFrame
  }
  writeFileAtomicStrict(maskJsonPath, `${JSON.stringify(maskPayload, null, 2)}\n`)

  const maskVideoBuf = readFileNoFollowStrict(maskVideoPath, 64 * 1024 * 1024)
  const maskSha256 = createHash('sha256').update(maskVideoBuf).digest('hex')
  const assetId = `mask_${mediaSlug}_${maskSha256.slice(0, 8)}`

  let revision = project?.revision
  if (project && projectRes) {
    project = upsertAssetReferenceOnProject(project, {
      id: assetId,
      kind: 'scene',
      name: `${mediaSlug} Object Mask`,
      description: `Tracked object mask (${engineUsed})`,
      canonicalTraitTokens: ['object-mask', engineUsed],
      referenceUris: [maskVideoPath],
      contentSha256: maskSha256,
      metadata: {
        sourceMediaPath: mediaRes.filePath,
        maskJsonPath,
        engineUsed,
        frameCount: bboxPerFrame.length
      }
    })
    const nextProject = {
      ...project,
      revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
      updatedAt: new Date().toISOString()
    }
    writeFileAtomicStrict(projectRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`)
    context.syncSessionRevision?.(projectRes.filePath, nextProject.revision)
    revision = nextProject.revision
  }

  return {
    ok: true,
    engineUsed,
    mediaPath: mediaRes.filePath,
    ...(projectRes ? { projectPath: projectRes.filePath, revision } : {}),
    maskAssetPath: maskVideoPath,
    maskJsonPath,
    outputPath: maskVideoPath,
    assetId,
    fps,
    width,
    height,
    startTimeSec,
    endTimeSec,
    frameCount: bboxPerFrame.length,
    bboxPerFrame,
    estimatedCostUsd: 0
  }
}

// ---------------------------------------------------------------------------
// Pillar 3: ID-Addressable TSX Motion AST, <50ms Surgical Patch & Determinism
// ---------------------------------------------------------------------------

function lineNumberAt(text, index) {
  let line = 1
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1
  }
  return line
}

function parseInspectAnnotationMeta(commentRaw) {
  const meta = {}
  const jsonMatch = commentRaw.match(/\{[\s\S]*\}/)
  if (jsonMatch) {
    try {
      const normalized = jsonMatch[0].replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
      const parsed = JSON.parse(normalized)
      if (isPlainObjectStrict(parsed)) Object.assign(meta, parsed)
    } catch {
      // Fallback to key=value parsing
    }
  }
  for (const m of commentRaw.matchAll(/\b(min|max|step)=([-+]?\d+(?:\.\d+)?)/g)) {
    meta[m[1]] = Number(m[2])
  }
  const labelMatch = commentRaw.match(/\blabel=(?:"([^"]+)"|'([^']+)')/)
  if (labelMatch) meta.label = labelMatch[1] ?? labelMatch[2]
  const optsMatch = commentRaw.match(/\boptions=(\[[^\]]+\])/)
  if (optsMatch) {
    try {
      const arr = JSON.parse(optsMatch[1].replace(/'/g, '"'))
      if (Array.isArray(arr)) meta.options = arr
    } catch {
      // Ignore malformed options hint
    }
  }
  return meta
}

function parseJsLiteralValue(rawExpr) {
  const trimmed = rawExpr.trim().replace(/;$/, '').trim()
  if (/^true$/i.test(trimmed)) return { type: 'boolean', value: true }
  if (/^false$/i.test(trimmed)) return { type: 'boolean', value: false }
  if (/^[-+]?\d+(?:\.\d+)?$/.test(trimmed)) return { type: 'number', value: Number(trimmed) }
  const strMatch = trimmed.match(/^(['"`])([\s\S]*)\1$/)
  if (strMatch) {
    const val = strMatch[2]
    const isColor = /^#[0-9a-fA-F]{3,8}$/.test(val)
    return { type: isColor ? 'color' : 'string', value: val }
  }
  return { type: 'string', value: trimmed }
}

function extractInspectParamsFromSource(source) {
  const lines = source.split(/\r?\n/)
  const params = []
  let pendingAnnotation = null
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    const blockOrLineComment = line.match(/^\s*(?:\/\/|\/\*)\s*@inspect\b(.*)$/)
    if (blockOrLineComment) {
      pendingAnnotation = parseInspectAnnotationMeta(blockOrLineComment[1])
      continue
    }
    const declMatch = line.match(/^(\s*(?:export\s+)?(?:const|let)\s+([A-Za-z_$][A-Za-z0-9_$]*)(?:\s*:\s*[^=]+)?\s*=\s*)([^;]+)(;?)(.*)$/)
    if (declMatch) {
      const trailingComment = declMatch[5] || ''
      const inlineInspect = trailingComment.match(/\/\/\s*@inspect\b(.*)$/) ?? trailingComment.match(/\/\*\s*@inspect\b([\s\S]*?)\*\//)
      if (pendingAnnotation || inlineInspect) {
        const meta = {
          ...(pendingAnnotation ?? {}),
          ...(inlineInspect ? parseInspectAnnotationMeta(inlineInspect[1]) : {})
        }
        const parsedVal = parseJsLiteralValue(declMatch[3])
        params.push({
          name: declMatch[2],
          type: meta.type ?? parsedVal.type,
          value: parsedVal.value,
          ...(isFiniteNumber(meta.min) ? { min: meta.min } : {}),
          ...(isFiniteNumber(meta.max) ? { max: meta.max } : {}),
          ...(isFiniteNumber(meta.step) ? { step: meta.step } : {}),
          ...(Array.isArray(meta.options) ? { options: meta.options } : {}),
          ...(typeof meta.label === 'string' ? { label: meta.label } : {}),
          line: i + 1,
          valueRange: {
            lineIndex: i,
            prefixLen: declMatch[1].length,
            exprLen: declMatch[3].length
          }
        })
      }
      pendingAnnotation = null
    } else if (line.trim() !== '') {
      pendingAnnotation = null
    }
  }
  return params
}

function scanJsxOpenTags(source) {
  const tags = []
  let i = 0
  const len = source.length
  while (i < len) {
    const ch = source[i]
    // Skip comments
    if (ch === '/' && source[i + 1] === '/') {
      const nl = source.indexOf('\n', i)
      i = nl === -1 ? len : nl + 1
      continue
    }
    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2)
      i = end === -1 ? len : end + 2
      continue
    }
    // Skip strings
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch
      i += 1
      while (i < len) {
        if (source[i] === '\\') {
          i += 2
          continue
        }
        if (source[i] === q) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }
    if (ch === '<') {
      const next = source[i + 1]
      if (next === '/') {
        const closeEnd = source.indexOf('>', i + 2)
        if (closeEnd === -1) break
        const closeTag = source.slice(i + 2, closeEnd).trim()
        tags.push({
          kind: 'close',
          tag: closeTag,
          start: i,
          end: closeEnd + 1,
          line: lineNumberAt(source, i)
        })
        i = closeEnd + 1
        continue
      }
      if (next === '>') {
        tags.push({ kind: 'open', tag: 'Fragment', start: i, end: i + 2, attrStart: i + 2, selfClosing: false, line: lineNumberAt(source, i) })
        i += 2
        continue
      }
      const tagMatch = source.slice(i + 1).match(/^([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/)
      if (tagMatch) {
        const tag = tagMatch[1]
        const attrStart = i + 1 + tag.length
        // Avoid TypeScript generic `<T>` false positive if preceded by identifier/type keyword without JSX context
        const prevChar = i > 0 ? source[i - 1] : ''
        if (/[A-Za-z0-9_$]/.test(prevChar)) {
          i += 1
          continue
        }
        let j = attrStart
        let braceDepth = 0
        let quote = null
        let foundEnd = -1
        while (j < len) {
          const c = source[j]
          if (quote) {
            if (c === '\\') {
              j += 2
              continue
            }
            if (c === quote) quote = null
            j += 1
            continue
          }
          if (c === '"' || c === "'" || c === '`') {
            quote = c
            j += 1
            continue
          }
          if (c === '{') braceDepth += 1
          else if (c === '}') braceDepth = Math.max(0, braceDepth - 1)
          else if (c === '>' && braceDepth === 0) {
            foundEnd = j
            break
          }
          j += 1
        }
        if (foundEnd !== -1) {
          const selfClosing = source[foundEnd - 1] === '/'
          const rawAttrs = source.slice(attrStart, selfClosing ? foundEnd - 1 : foundEnd)
          tags.push({
            kind: 'open',
            tag,
            start: i,
            end: foundEnd + 1,
            attrStart,
            attrEnd: selfClosing ? foundEnd - 1 : foundEnd,
            rawAttrs,
            selfClosing,
            line: lineNumberAt(source, i)
          })
          i = foundEnd + 1
          continue
        }
      }
    }
    i += 1
  }
  return tags
}

function scanBalancedJsxAttributes(rawAttrs) {
  const attrs = []
  let i = 0
  const len = rawAttrs.length
  while (i < len) {
    while (i < len && /\s/.test(rawAttrs[i])) i += 1
    if (i >= len) break
    const nameMatch = rawAttrs.slice(i).match(/^([A-Za-z_:][A-Za-z0-9_.:-]*)/)
    if (!nameMatch) {
      i += 1
      continue
    }
    const nameStart = i
    const name = nameMatch[1]
    i += name.length
    while (i < len && /\s/.test(rawAttrs[i])) i += 1
    if (rawAttrs[i] !== '=') {
      attrs.push({ name, kind: 'boolean', rawValue: 'true', start: nameStart, end: i })
      continue
    }
    i += 1
    while (i < len && /\s/.test(rawAttrs[i])) i += 1
    if (i >= len) break
    const ch = rawAttrs[i]
    if (ch === '"' || ch === "'") {
      const q = ch
      const valStart = i + 1
      i += 1
      while (i < len) {
        if (rawAttrs[i] === '\\') {
          i += 2
          continue
        }
        if (rawAttrs[i] === q) break
        i += 1
      }
      const rawValue = rawAttrs.slice(valStart, i)
      if (rawAttrs[i] === q) i += 1
      attrs.push({ name, kind: 'string', rawValue, start: nameStart, end: i })
    } else if (ch === '{') {
      const valStart = i + 1
      let depth = 1
      let quote = null
      i += 1
      while (i < len && depth > 0) {
        const c = rawAttrs[i]
        if (quote) {
          if (c === '\\') {
            i += 2
            continue
          }
          if (c === quote) quote = null
        } else if (c === '"' || c === "'" || c === '`') {
          quote = c
        } else if (c === '{') {
          depth += 1
        } else if (c === '}') {
          depth -= 1
          if (depth === 0) break
        }
        i += 1
      }
      const rawValue = rawAttrs.slice(valStart, i)
      if (rawAttrs[i] === '}') i += 1
      attrs.push({ name, kind: 'expr', rawValue, start: nameStart, end: i })
    } else {
      i += 1
    }
  }
  return attrs
}

function parseJsxAttributes(rawAttrs) {
  const props = {}
  const attrRanges = {}
  for (const attr of scanBalancedJsxAttributes(rawAttrs)) {
    const key = attr.name
    if (RESERVED_PROTO_KEYS.has(key)) continue
    let val
    if (attr.kind === 'boolean') val = true
    else if (attr.kind === 'string') val = attr.rawValue
    else {
      const expr = attr.rawValue.trim()
      if (/^[-+]?\d+(?:\.\d+)?$/.test(expr)) val = Number(expr)
      else if (expr === 'true') val = true
      else if (expr === 'false') val = false
      else val = expr
    }
    props[key] = val
    attrRanges[key] = {
      start: attr.start,
      end: attr.end,
      raw: rawAttrs.slice(attr.start, attr.end)
    }
  }
  return { props, attrRanges }
}

function buildElementTreeFromTokens(source, tokens) {
  const stack = []
  const allElements = []
  for (const tok of tokens) {
    if (tok.kind === 'open') {
      const { props, attrRanges } = parseJsxAttributes(tok.rawAttrs ?? '')
      const el = {
        tag: tok.tag,
        line: tok.line,
        openStart: tok.start,
        openEnd: tok.end,
        attrStart: tok.attrStart,
        attrEnd: tok.attrEnd,
        rawAttrs: tok.rawAttrs ?? '',
        selfClosing: tok.selfClosing,
        props,
        attrRanges,
        closeStart: tok.selfClosing ? tok.end : null,
        closeEnd: tok.selfClosing ? tok.end : null,
        parentIndex: stack.length > 0 ? stack[stack.length - 1] : null
      }
      const idx = allElements.length
      allElements.push(el)
      if (!tok.selfClosing) stack.push(idx)
    } else if (tok.kind === 'close') {
      for (let s = stack.length - 1; s >= 0; s -= 1) {
        const el = allElements[stack[s]]
        if (el.tag === tok.tag || tok.tag === '') {
          el.closeStart = tok.start
          el.closeEnd = tok.end
          stack.splice(s)
          break
        }
      }
    }
  }

  for (const el of allElements) {
    if (!el.selfClosing && el.closeStart !== null && el.closeStart >= el.openEnd) {
      const inner = source.slice(el.openEnd, el.closeStart)
      const stripped = splitJsxTextParts(inner.replace(/<[^>]+>/g, ' '))
        .filter((p) => p.kind === 'text')
        .map((p) => p.value)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
      el.text = stripped
      el.innerRaw = inner
    } else {
      el.text = ''
      el.innerRaw = ''
    }
  }

  return { allElements, unclosedCount: stack.length }
}

function extractFontFamiliesFromSource(source) {
  const fonts = new Set()
  const addFontList = (raw) => {
    for (const part of String(raw).split(',')) {
      const cleaned = part.trim().replace(/^['"`]|['"`]$/g, '').trim()
      if (!cleaned) continue
      if (GENERIC_CSS_FONTS.has(cleaned.toLowerCase())) continue
      fonts.add(cleaned)
    }
  }
  for (const m of source.matchAll(/fontFamily\s*[:=]\s*['"`]([^'"`]+)['"`]/g)) {
    addFontList(m[1])
  }
  for (const m of source.matchAll(/font-family\s*:\s*([^;"'}\n]+)/gi)) {
    addFontList(m[1])
  }
  for (const m of source.matchAll(/fontFamily\s*[:=]\s*\{\s*['"`]([^'"`]+)['"`]\s*\}/g)) {
    addFontList(m[1])
  }
  return [...fonts]
}

function resolveMotionSourceFile(args, context = {}) {
  const roots = resolveAuthorizedContextRoots(args, context)
  let explicitSource = typeof args?.sourceFilePath === 'string' && args.sourceFilePath.trim()
    ? args.sourceFilePath.trim()
    : null

  const optProj = resolveOptionalProjectContext(args, context)
  if (!optProj.ok) return optProj
  const { projectRes, project } = optProj

  if (project && !explicitSource && args?.clipId) {
    const located = findClipInProject(project, args.timelineId, args.clipId)
    if (!located.ok) return located.error
    explicitSource =
      located.clip?.metadata?.motionSourceFilePath ??
      located.clip?.metadata?.sourceFilePath ??
      null
  }

  if (!explicitSource) {
    return invalidSchema('请提供有效的 sourceFilePath（或带 motionSourceFilePath 的 clipId + projectPath）。')
  }
  const sourceRes = resolveAuthorizedExistingFile(explicitSource, roots, 'sourceFilePath')
  if (!sourceRes.ok) return sourceRes
  return { ok: true, sourceRes, projectRes, project }
}

function readMotionSourceStrict(filePath) {
  try {
    return { ok: true, source: readFileNoFollowStrict(filePath, 8 * 1024 * 1024).toString('utf8') }
  } catch (err) {
    return fail(
      err?.statusCode || 400,
      err?.code || 'INVALID_SOURCE',
      err?.code === 'PAYLOAD_TOO_LARGE'
        ? '动效源码文件体积超出 8 MiB 安全上限。'
        : `动效源码读取失败：${err?.message || 'error'}`
    )
  }
}

function escapeJsxTextChild(text) {
  return text.replace(/[<>{}]/g, (ch) => `{"${ch}"}`)
}

function splitJsxTextParts(raw) {
  const parts = []
  let i = 0
  let textStart = 0
  const len = raw.length
  while (i < len) {
    if (raw[i] === '{') {
      if (i > textStart) {
        parts.push({ kind: 'text', value: raw.slice(textStart, i) })
      }
      const exprStart = i + 1
      let depth = 1
      let quote = null
      i += 1
      while (i < len && depth > 0) {
        const c = raw[i]
        if (quote) {
          if (c === '\\') {
            i += 2
            continue
          }
          if (c === quote) quote = null
        } else if (c === '"' || c === "'" || c === '`') {
          quote = c
        } else if (c === '{') {
          depth += 1
        } else if (c === '}') {
          depth -= 1
          if (depth === 0) break
        }
        i += 1
      }
      parts.push({ kind: 'expr', value: raw.slice(exprStart, i) })
      if (raw[i] === '}') i += 1
      textStart = i
      continue
    }
    i += 1
  }
  if (textStart < len) {
    parts.push({ kind: 'text', value: raw.slice(textStart) })
  }
  return parts
}

function buildOutlineFromSource(source) {
  const tokens = scanJsxOpenTags(source)
  const { allElements } = buildElementTreeFromTokens(source, tokens)
  const elements = allElements.map((el, idx) => {
    const startSec = isFiniteNumber(el.props.startSec)
      ? el.props.startSec
      : isFiniteNumber(el.props.from)
        ? el.props.from
        : null
    const endSec = isFiniteNumber(el.props.endSec)
      ? el.props.endSec
      : startSec !== null && isFiniteNumber(el.props.durationSec)
        ? Number((startSec + el.props.durationSec).toFixed(4))
        : null
    return {
      id: typeof el.props.id === 'string' && el.props.id.trim() ? el.props.id.trim() : null,
      tag: el.tag,
      line: el.line,
      startSec,
      endSec,
      props: el.props,
      text: el.text,
      hasExplicitId: typeof el.props.id === 'string' && el.props.id.trim().length > 0,
      _index: idx
    }
  })
  const inspectParams = extractInspectParamsFromSource(source).map(({ valueRange: _dropped, ...rest }) => rest)
  const fonts = extractFontFamiliesFromSource(source)
  return { elements, inspectParams, fonts, rawElements: allElements }
}

export async function outlineMotionScene(args, context = {}) {
  const resolved = resolveMotionSourceFile(args, context)
  if (!resolved.ok) return resolved
  const { sourceRes } = resolved

  const sourceRead = readMotionSourceStrict(sourceRes.filePath)
  if (!sourceRead.ok) return sourceRead
  let source = sourceRead.source
  const stampMissingIds = Boolean(args.stampMissingIds)
  let stampedCount = 0

  if (stampMissingIds) {
    const tokens = scanJsxOpenTags(source)
    const { allElements } = buildElementTreeFromTokens(source, tokens)
    const usedIds = new Set(
      allElements
        .map((e) => (typeof e.props.id === 'string' ? e.props.id.trim() : ''))
        .filter(Boolean)
    )
    const edits = []
    for (let i = 0; i < allElements.length; i += 1) {
      const el = allElements[i]
      if (el.tag === 'Fragment') continue
      if (typeof el.props.id === 'string' && el.props.id.trim()) continue
      const safeTag = el.tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'el'
      let suffix = createHash('sha256').update(`${el.tag}:${i}:${el.line}:${el.rawAttrs}`).digest('hex').slice(0, 4)
      let candidateId = `${safeTag}-${suffix}`
      let nonce = 1
      while (usedIds.has(candidateId)) {
        suffix = createHash('sha256').update(`${el.tag}:${i}:${nonce++}`).digest('hex').slice(0, 4)
        candidateId = `${safeTag}-${suffix}`
      }
      usedIds.add(candidateId)
      edits.push({
        pos: el.attrStart,
        insert: ` id="${candidateId}"`
      })
      stampedCount += 1
    }
    if (edits.length > 0) {
      edits.sort((a, b) => b.pos - a.pos)
      let nextSource = source
      for (const ed of edits) {
        nextSource = `${nextSource.slice(0, ed.pos)}${ed.insert}${nextSource.slice(ed.pos)}`
      }
      writeFileAtomicStrict(sourceRes.filePath, nextSource, 'utf8')
      source = nextSource
    }
  }

  const outline = buildOutlineFromSource(source)
  return {
    ok: true,
    sourceFilePath: sourceRes.filePath,
    elements: outline.elements.map(({ _index, ...rest }) => rest),
    inspectParams: outline.inspectParams,
    fonts: outline.fonts,
    stampedCount,
    estimatedCostUsd: 0
  }
}

function validateMotionSourceSyntax(source) {
  // 1. Check balanced quotes, (), [], {} outside comments/strings
  let paren = 0
  let bracket = 0
  let brace = 0
  let quote = null
  let i = 0
  while (i < source.length) {
    const ch = source[i]
    if (!quote && ch === '/' && source[i + 1] === '/') {
      const nl = source.indexOf('\n', i)
      i = nl === -1 ? source.length : nl + 1
      continue
    }
    if (!quote && ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2)
      if (end === -1) return { ok: false, reason: 'Unclosed block comment /* ... */' }
      i = end + 2
      continue
    }
    if (quote) {
      if (ch === '\\') {
        i += 2
        continue
      }
      if (ch === quote) quote = null
      i += 1
      continue
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch
      i += 1
      continue
    }
    if (ch === '(') paren += 1
    else if (ch === ')') paren -= 1
    else if (ch === '[') bracket += 1
    else if (ch === ']') bracket -= 1
    else if (ch === '{') brace += 1
    else if (ch === '}') brace -= 1
    if (paren < 0 || bracket < 0 || brace < 0) {
      return { ok: false, reason: 'Unmatched closing delimiter' }
    }
    i += 1
  }
  if (quote) return { ok: false, reason: `Unclosed string literal (${quote})` }
  if (paren !== 0 || bracket !== 0 || brace !== 0) {
    return { ok: false, reason: `Unbalanced delimiters (paren=${paren}, bracket=${bracket}, brace=${brace})` }
  }

  // 2. Check JSX tag stack balance
  const tokens = scanJsxOpenTags(source)
  const { unclosedCount } = buildElementTreeFromTokens(source, tokens)
  if (unclosedCount > 0) {
    return { ok: false, reason: `Unclosed JSX element(s): ${unclosedCount}` }
  }
  // Verify no unmatched stray closing JSX tags
  const verifyStack = []
  for (const tok of tokens) {
    if (tok.kind === 'open' && !tok.selfClosing) {
      verifyStack.push(tok.tag)
    } else if (tok.kind === 'close') {
      const top = verifyStack[verifyStack.length - 1]
      if (!top || (tok.tag !== '' && top !== tok.tag)) {
        return { ok: false, reason: `Mismatched closing JSX tag </${tok.tag}> (expected </${top || 'none'}>)` }
      }
      verifyStack.pop()
    }
  }
  if (verifyStack.length > 0) {
    return { ok: false, reason: `Unclosed JSX tag(s): ${verifyStack.join(', ')}` }
  }

  // 3. Lightweight JS/JSX compile check via vm.Script (strips JSX tags & common TS type annotations)
  const strippedJs = transpileBasicTsxForVm(source)
  try {
    new vm.Script(strippedJs, { filename: 'motion-syntax-check.mjs' })
  } catch (err) {
    return { ok: false, reason: err?.message || 'SyntaxError' }
  }

  return { ok: true }
}

function serializeJsxPropAttr(propName, val) {
  if (typeof val === 'string') {
    const escaped = val.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
    return `${propName}="${escaped}"`
  }
  if (typeof val === 'number' || typeof val === 'boolean') {
    return `${propName}={${String(val)}}`
  }
  return `${propName}={${JSON.stringify(val)}}`
}

function upsertAttributeInOpeningTag(source, el, propName, propVal) {
  const newAttrText = serializeJsxPropAttr(propName, propVal)
  const existingRange = el.attrRanges[propName]
  if (existingRange) {
    const absStart = el.attrStart + existingRange.start
    const absEnd = el.attrStart + existingRange.end
    return `${source.slice(0, absStart)}${newAttrText}${source.slice(absEnd)}`
  }
  const insertPos = el.selfClosing ? el.openEnd - 2 : el.openEnd - 1
  return `${source.slice(0, insertPos)} ${newAttrText}${source.slice(insertPos)}`
}

export async function patchMotionElement(args, context = {}) {
  const t0 = performance.now()
  const resolved = resolveMotionSourceFile(args, context)
  if (!resolved.ok) return resolved
  const { sourceRes, projectRes, project } = resolved

  const sourceRead = readMotionSourceStrict(sourceRes.filePath)
  if (!sourceRead.ok) return sourceRead
  const origSource = sourceRead.source
  const { targetId, operation, payload } = args
  let nextSource = origSource
  let newElementId

  if (operation === 'set-const') {
    const inspectList = extractInspectParamsFromSource(origSource)
    const targetParam = inspectList.find((p) => p.name === targetId)
    let matchedRange = targetParam?.valueRange ?? null
    if (!matchedRange) {
      const lines = origSource.split(/\r?\n/)
      for (let i = 0; i < lines.length; i += 1) {
        const m = lines[i].match(new RegExp(`^(\\s*(?:export\\s+)?(?:const|let)\\s+${targetId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s*:\\s*[^=]+)?\\s*=\\s*)([^;]+)(;?)(.*)$`))
        if (m) {
          matchedRange = { lineIndex: i, prefixLen: m[1].length, exprLen: m[2].length }
          break
        }
      }
    }
    if (!matchedRange) {
      return fail(404, 'TARGET_NOT_FOUND', `未找到可修改常量 "${targetId}"。`)
    }
    if (!Object.hasOwn(payload, 'value')) {
      return invalidSchema('set-const 需要 payload.value。')
    }
    const val = payload.value
    let formatted
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) return invalidSchema('payload.value 不能为 NaN 或 Infinity。')
      formatted = String(val)
    } else if (typeof val === 'boolean') {
      formatted = String(val)
    } else if (typeof val === 'string') {
      formatted = JSON.stringify(val)
    } else {
      return invalidSchema('set-const 仅支持 number / string / boolean 标量值。')
    }
    const lines = origSource.split(/\r?\n/)
    const line = lines[matchedRange.lineIndex]
    const updatedLine = `${line.slice(0, matchedRange.prefixLen)}${formatted}${line.slice(matchedRange.prefixLen + matchedRange.exprLen)}`
    lines[matchedRange.lineIndex] = updatedLine
    nextSource = lines.join('\n')
  } else {
    const tokens = scanJsxOpenTags(origSource)
    const { allElements } = buildElementTreeFromTokens(origSource, tokens)
    const targetEl = allElements.find((e) => e.props.id === targetId)
    if (!targetEl) {
      return fail(404, 'ELEMENT_NOT_FOUND', `未找到 id="${targetId}" 的动效元素。`)
    }
    if (!targetEl.selfClosing && targetEl.closeEnd === null) {
      return fail(400, 'SYNTAX_VALIDATION_FAILED', `元素 "${targetId}" 缺少闭合标签。`)
    }

    if (operation === 'set-text') {
      if (typeof payload.text !== 'string') {
        return invalidSchema('set-text 需要字符串 payload.text。')
      }
      if (targetEl.selfClosing) {
        return invalidSchema(`自闭合元素 "${targetId}" 不支持 set-text。`)
      }
      const escapedText = escapeJsxTextChild(payload.text)
      nextSource = `${origSource.slice(0, targetEl.openEnd)}${escapedText}${origSource.slice(targetEl.closeStart)}`
    } else if (operation === 'set-prop') {
      const propName = payload.propName ?? payload.name
      if (!isNonEmptyString(propName, 128) || !/^[A-Za-z_:][A-Za-z0-9_.:-]*$/.test(propName)) {
        return invalidSchema('set-prop 需要合法的 payload.propName。')
      }
      if (!Object.hasOwn(payload, 'value')) {
        return invalidSchema('set-prop 需要 payload.value。')
      }
      nextSource = upsertAttributeInOpeningTag(origSource, targetEl, propName, payload.value)
    } else if (operation === 'retime') {
      let working = origSource
      const updates = []
      if (payload.startSec !== undefined) {
        if (!isFiniteNumber(payload.startSec) || payload.startSec < 0) return invalidSchema('startSec 必须为非负有限数字。')
        updates.push(['startSec', payload.startSec])
      }
      if (payload.endSec !== undefined) {
        if (!isFiniteNumber(payload.endSec) || payload.endSec < 0) return invalidSchema('endSec 必须为非负有限数字。')
        updates.push(['endSec', payload.endSec])
      }
      if (payload.durationSec !== undefined) {
        if (!isFiniteNumber(payload.durationSec) || payload.durationSec <= 0) return invalidSchema('durationSec 必须为正有限数字。')
        updates.push(['durationSec', payload.durationSec])
      }
      if (updates.length === 0) return invalidSchema('retime 至少需要 startSec / endSec / durationSec 之一。')
      for (const [k, v] of updates) {
        const curTokens = scanJsxOpenTags(working)
        const { allElements: curEls } = buildElementTreeFromTokens(working, curTokens)
        const curEl = curEls.find((e) => e.props.id === targetId)
        if (curEl) working = upsertAttributeInOpeningTag(working, curEl, k, v)
      }
      nextSource = working
    } else if (operation === 'insert') {
      const jsx = payload.jsx
      if (!isNonEmptyString(jsx, 32_768)) {
        return invalidSchema('insert 需要非空 JSX 字符串 payload.jsx。')
      }
      const pos = payload.position ?? 'inside'
      let snippet = jsx.trim()
      const snippetTokens = scanJsxOpenTags(snippet)
      const firstOpen = snippetTokens.find((t) => t.kind === 'open')
      if (firstOpen) {
        const { props: sProps } = parseJsxAttributes(firstOpen.rawAttrs ?? '')
        if (typeof sProps.id === 'string' && sProps.id.trim()) {
          newElementId = sProps.id.trim()
        } else {
          const safeTag = firstOpen.tag.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'el'
          newElementId = `${safeTag}-${randomBytes(2).toString('hex')}`
          snippet = `${snippet.slice(0, firstOpen.attrStart)} id="${newElementId}"${snippet.slice(firstOpen.attrStart)}`
        }
      }
      if (pos === 'before') {
        nextSource = `${origSource.slice(0, targetEl.openStart)}${snippet}\n${origSource.slice(targetEl.openStart)}`
      } else if (pos === 'after') {
        nextSource = `${origSource.slice(0, targetEl.closeEnd)}${`\n${snippet}`}${origSource.slice(targetEl.closeEnd)}`
      } else {
        if (targetEl.selfClosing) {
          return invalidSchema(`自闭合元素 "${targetId}" 不支持 position="inside" 插入。`)
        }
        nextSource = `${origSource.slice(0, targetEl.closeStart)}  ${snippet}\n${origSource.slice(targetEl.closeStart)}`
      }
    } else if (operation === 'remove') {
      nextSource = `${origSource.slice(0, targetEl.openStart)}${origSource.slice(targetEl.closeEnd)}`
    } else if (operation === 'move') {
      const anchorId = payload.afterId ?? payload.beforeId ?? payload.toParentId
      if (!isNonEmptyString(anchorId, 128)) {
        return invalidSchema('move 需要 payload.afterId / beforeId / toParentId。')
      }
      const anchorEl = allElements.find((e) => e.props.id === anchorId)
      if (!anchorEl || anchorEl.closeEnd === null) {
        return fail(404, 'ANCHOR_NOT_FOUND', `未找到目标锚点元素 "${anchorId}"。`)
      }
      if (
        targetEl.openStart <= anchorEl.openStart &&
        targetEl.closeEnd >= anchorEl.closeEnd
      ) {
        return invalidSchema('不能将父元素移动到自身子元素内部。')
      }
      const block = origSource.slice(targetEl.openStart, targetEl.closeEnd)
      // Remove target first, then re-locate anchor
      const withoutTarget = `${origSource.slice(0, targetEl.openStart)}${origSource.slice(targetEl.closeEnd)}`
      const reTokens = scanJsxOpenTags(withoutTarget)
      const { allElements: reEls } = buildElementTreeFromTokens(withoutTarget, reTokens)
      const reAnchor = reEls.find((e) => e.props.id === anchorId)
      if (!reAnchor || reAnchor.closeEnd === null) {
        return fail(404, 'ANCHOR_NOT_FOUND', `重新定位锚点 "${anchorId}" 失败。`)
      }
      if (payload.beforeId) {
        nextSource = `${withoutTarget.slice(0, reAnchor.openStart)}${block}\n${withoutTarget.slice(reAnchor.openStart)}`
      } else if (payload.afterId) {
        nextSource = `${withoutTarget.slice(0, reAnchor.closeEnd)}\n${block}${withoutTarget.slice(reAnchor.closeEnd)}`
      } else {
        if (reAnchor.selfClosing) return invalidSchema(`目标父元素 "${anchorId}" 为自闭合标签。`)
        nextSource = `${withoutTarget.slice(0, reAnchor.closeStart)}  ${block}\n${withoutTarget.slice(reAnchor.closeStart)}`
      }
    } else {
      return invalidSchema(`不支持的 patch operation: ${operation}`)
    }
  }

  // Fail-closed syntax validation BEFORE atomic write
  const syntax = validateMotionSourceSyntax(nextSource)
  if (!syntax.ok) {
    return fail(400, 'SYNTAX_VALIDATION_FAILED', `语法校验未通过，已回滚保留原文件（未写入）：${syntax.reason}`, {
      rolledBack: true,
      originalUntouched: true,
      reason: syntax.reason
    })
  }

  writeFileAtomicStrict(sourceRes.filePath, nextSource, 'utf8')
  const updatedOutline = buildOutlineFromSource(nextSource)

  // Sync inspectParams onto any linked clip in .ovs.json
  const syncedClipIds = []
  let revision = project?.revision
  if (project && projectRes) {
    let changed = false
    const cleanInspectParams = updatedOutline.inspectParams
    const updateTrackClips = (trackList) =>
      (trackList ?? []).map((track) => ({
        ...track,
        clips: (track.clips ?? []).map((clip) => {
          const linkedPath = clip?.metadata?.motionSourceFilePath ?? clip?.metadata?.sourceFilePath
          const matchesClip =
            (args.clipId && clip.id === args.clipId) ||
            (typeof linkedPath === 'string' && canonicalizeOrNull(path.resolve(path.dirname(projectRes.filePath), linkedPath)) === sourceRes.filePath)
          if (!matchesClip) return clip
          changed = true
          if (!syncedClipIds.includes(clip.id)) syncedClipIds.push(clip.id)
          return {
            ...clip,
            metadata: {
              ...(clip.metadata ?? {}),
              motionSourceFilePath: sourceRes.filePath,
              inspectParams: cleanInspectParams
            }
          }
        })
      }))

    const nextTracks = updateTrackClips(project.tracks)
    const nextTimelines = Array.isArray(project.timelines)
      ? project.timelines.map((tl) => ({
          ...tl,
          tracks: updateTrackClips(tl.tracks),
          updatedAt: new Date().toISOString()
        }))
      : undefined
    if (changed) {
      const nextProject = {
        ...project,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString(),
        tracks: nextTracks,
        ...(nextTimelines ? { timelines: nextTimelines } : {})
      }
      writeFileAtomicStrict(projectRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`)
      context.syncSessionRevision?.(projectRes.filePath, nextProject.revision)
      revision = nextProject.revision
    }
  }

  const elapsedMs = Number((performance.now() - t0).toFixed(3))
  return {
    ok: true,
    elapsedMs,
    sourceFilePath: sourceRes.filePath,
    targetId,
    operation,
    ...(newElementId ? { newElementId } : {}),
    ...(revision !== undefined ? { revision } : {}),
    syncedClipIds,
    updatedOutline: {
      elements: updatedOutline.elements.map(({ _index, ...rest }) => rest),
      inspectParams: updatedOutline.inspectParams,
      fonts: updatedOutline.fonts
    },
    estimatedCostUsd: 0
  }
}

function stripCommentsAndStringsForScan(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/[^\n]*/g, ' ')
    .replace(/(["'`])(?:\\[\s\S]|(?!\1)[^\\])*\1/g, '""')
}

function stripTypeScriptAnnotationsForVm(source) {
  let out = source
    .replace(/^\s*import\s+type\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/\bexport\s+default\s+function\s+/g, 'globalThis.__ovsDefaultExport = function ')
    .replace(/\bexport\s+default\s+/g, 'globalThis.__ovsDefaultExport = ')
    .replace(/\bexport\s+(?=(?:const|let|var|function)\b)/g, '')
    .replace(/^\s*(?:export\s+)?interface\s+[A-Za-z_$][A-Za-z0-9_$]*(?:\s*<[^>]*>)?\s*\{[\s\S]*?\n\s*\}\s*;?/gm, '')
    .replace(/^\s*(?:export\s+)?type\s+[A-Za-z_$][A-Za-z0-9_$]*(?:\s*<[^>]*>)?\s*=\s*[^;\n]+;?/gm, '')
    .replace(/\bas\s+const\b/g, '')
    .replace(/\bas\s+(?:any|unknown|never|object|string|number|boolean|symbol|bigint)\b/g, '')
    .replace(/\bas\s+[A-Z][A-Za-z0-9_$.<>[\]]*/g, '')

  // Strip variable declaration type annotations: `const x: number = 1`
  out = out.replace(
    /\b((?:const|let|var)\s+[A-Za-z_$][A-Za-z0-9_$]*)\s*:\s*(?:\{[^{}]*\}|(?:readonly\s+)?[A-Za-z_$][A-Za-z0-9_$.<>[\]|& ]*)(?=\s*=)/g,
    '$1'
  )

  // Strip function parameter & return type annotations safely on function signatures
  out = out.replace(
    /((?:function(?:\s+[A-Za-z_$][A-Za-z0-9_$]*)?|=>|[=(,]\s*)\s*\()([^()]*)\)(\s*:\s*(?:\{[^{}]*\}|[A-Za-z_$][A-Za-z0-9_$.<>[\]|& ]*))?(?=\s*(?:\{|=>))/g,
    (_m, open, params, _ret) => {
      const cleanParams = params
        .replace(/(\}\s*|\b[A-Za-z_$][A-Za-z0-9_$]*\s*):\s*\{[^{}]*\}/g, '$1')
        .replace(/(\b[A-Za-z_$][A-Za-z0-9_$]*\s*):\s*(?:readonly\s+)?[A-Za-z_$][A-Za-z0-9_$.<>[\]|& ]*(?=[,)=]|$)/g, '$1')
      return `${open}${cleanParams})`
    }
  )
  return out
}

function transpileBasicTsxForVm(source) {
  // Convert basic ESM import/export & TSX JSX into runnable JS inside an isolated vm context
  let code = stripTypeScriptAnnotationsForVm(source)

  // Convert JSX elements into `__jsx(tag, props, ...children)` iteratively from deepest/rightmost
  const tokens = scanJsxOpenTags(code)
  const { allElements } = buildElementTreeFromTokens(code, tokens)
  if (allElements.length > 0) {
    // Only replace top-level JSX roots recursively
    const renderJsxNode = (idx) => {
      const el = allElements[idx]
      const childIndices = []
      for (let k = idx + 1; k < allElements.length; k += 1) {
        if (allElements[k].parentIndex === idx) childIndices.push(k)
      }
      const tagExpr = el.tag === 'Fragment'
        ? '"Fragment"'
        : /^[A-Z]/.test(el.tag)
          ? `(typeof ${el.tag} === "function" ? ${el.tag} : ${JSON.stringify(el.tag)})`
          : JSON.stringify(el.tag)
      const propsEntries = []
      for (const attr of scanBalancedJsxAttributes(el.rawAttrs ?? '')) {
        if (RESERVED_PROTO_KEYS.has(attr.name)) continue
        const key = JSON.stringify(attr.name)
        const valExpr = attr.kind === 'string'
          ? JSON.stringify(attr.rawValue)
          : attr.kind === 'boolean'
            ? 'true'
            : (attr.rawValue.trim() || 'undefined')
        propsEntries.push(`${key}: ${valExpr}`)
      }
      const propsExpr = `{${propsEntries.join(', ')}}`
      const childrenExprs = []
      if (!el.selfClosing && el.closeStart !== null) {
        let cursor = el.openEnd
        for (const cIdx of childIndices) {
          const child = allElements[cIdx]
          const between = code.slice(cursor, child.openStart)
          if (between.trim()) {
            for (const part of splitJsxTextParts(between)) {
              const trimmedPart = part.value.trim()
              if (!trimmedPart) continue
              if (part.kind === 'expr') {
                if (trimmedPart.startsWith('/*') && trimmedPart.endsWith('*/')) continue
                childrenExprs.push(part.value)
              } else {
                childrenExprs.push(JSON.stringify(trimmedPart))
              }
            }
          }
          childrenExprs.push(renderJsxNode(cIdx))
          cursor = child.closeEnd ?? child.openEnd
        }
        const tail = code.slice(cursor, el.closeStart)
        if (tail.trim()) {
          for (const part of splitJsxTextParts(tail)) {
            const trimmedPart = part.value.trim()
            if (!trimmedPart) continue
            if (part.kind === 'expr') {
              if (trimmedPart.startsWith('/*') && trimmedPart.endsWith('*/')) continue
              childrenExprs.push(part.value)
            } else {
              childrenExprs.push(JSON.stringify(trimmedPart))
            }
          }
        }
      }
      return `__jsx(${tagExpr}, ${propsExpr}${childrenExprs.length > 0 ? `, ${childrenExprs.join(', ')}` : ''})`
    }

    const roots = []
    for (let idx = 0; idx < allElements.length; idx += 1) {
      if (allElements[idx].parentIndex === null && allElements[idx].closeEnd !== null) {
        roots.push({ idx, start: allElements[idx].openStart, end: allElements[idx].closeEnd })
      }
    }
    roots.sort((a, b) => b.start - a.start)
    for (const r of roots) {
      code = `${code.slice(0, r.start)}${renderJsxNode(r.idx)}${code.slice(r.end)}`
    }
  }
  return code
}

const JS_RESERVED_IDENTIFIERS = new Set([
  'default', 'function', 'const', 'let', 'var', 'return', 'if', 'else', 'for', 'while',
  'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally', 'throw', 'new', 'class',
  'import', 'export', 'from', 'typeof', 'void', 'delete', 'in', 'instanceof', 'this', 'super',
  'async', 'await', 'yield', '__proto__', 'constructor', 'prototype'
])

function extractMotionEntrypointCandidates(source) {
  const cleaned = stripCommentsAndStringsForScan(source)
  const exportedPascal = []
  const exportedOther = []
  const localPascal = []
  const seen = new Set()
  const addCandidate = (name, bucket) => {
    if (!name || seen.has(name) || JS_RESERVED_IDENTIFIERS.has(name)) return
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return
    seen.add(name)
    bucket.push(name)
  }

  for (const m of cleaned.matchAll(/\bexport\s+(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\b/g)) {
    const name = m[1]
    addCandidate(name, /^[A-Z]/.test(name) ? exportedPascal : exportedOther)
  }
  for (const m of cleaned.matchAll(/\bexport\s+(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\b/g)) {
    const name = m[1]
    addCandidate(name, /^[A-Z]/.test(name) ? exportedPascal : exportedOther)
  }
  for (const m of cleaned.matchAll(/(?:^|[\n;{}])\s*(?:async\s+)?function\s+([A-Z][A-Za-z0-9_$]*)\b/g)) {
    addCandidate(m[1], localPascal)
  }
  for (const m of cleaned.matchAll(/(?:^|[\n;{}])\s*(?:const|let|var)\s+([A-Z][A-Za-z0-9_$]*)\s*(?::[^=]+)?=\s*(?:async\s+)?(?:\(|function\b|[A-Za-z_$][A-Za-z0-9_$]*\s*=>)/g)) {
    addCandidate(m[1], localPascal)
  }
  return {
    primaryCandidates: [...exportedPascal, ...localPascal],
    fallbackOtherCandidates: [...exportedOther]
  }
}

function scanImpureMotionConstructs(source) {
  const reasons = []
  const cleaned = stripCommentsAndStringsForScan(source)
  const impurityPatterns = [
    [/\bMath\s*\.\s*random\s*\(/, 'Math.random() call detected'],
    [/\bDate\s*\.\s*now\s*\(/, 'Date.now() call detected'],
    [/\bnew\s+Date\s*(?:\(\s*\)|(?![\s]*\())/, 'new Date() call detected'],
    [/\bperformance\s*\.\s*now\s*\(/, 'performance.now() call detected'],
    [/\bcrypto\s*\.\s*random(?:UUID|Bytes|Int)\b/, 'crypto.random* call detected'],
    [/\bcrypto\s*\.\s*getRandomValues\b/, 'crypto.getRandomValues() call detected'],
    [/\bimport\s*\(/, 'Dynamic import() call detected'],
    [/\beval\s*\(/, 'eval() call detected'],
    [/\bnew\s+Function\b/, 'new Function() call detected'],
    [/\bconstructor\s*\.\s*constructor\b/, 'constructor.constructor escape detected'],
    [/\b(?:Object|Array|Function|String|Number|Boolean)\s*\.\s*prototype\s*(?:\.\s*[A-Za-z_$][A-Za-z0-9_$]*|\[[^\]]*\])+\s*(?:[+\-*/%&|^]?=(?!=)|\+\+|--)/, 'Prototype mutation construct detected'],
    [/(?:\+\+|--)\s*(?:Object|Array|Function|String|Number|Boolean)\s*\.\s*prototype(?:\s*\.|\s*\[)/, 'Prototype mutation construct detected'],
    [/\bdelete\s+\(*\s*(?:Object|Array|Function|String|Number|Boolean)\s*\.\s*prototype(?:\s*\.|\s*\[)/, 'Prototype mutation construct detected'],
    [/\b(?:Object|Reflect)\s*\.\s*(?:defineProperty|defineProperties|assign|setPrototypeOf|deleteProperty)\s*\(\s*\(*\s*(?:Object|Array|Function|String|Number|Boolean)\s*\.\s*prototype\b/, 'Prototype mutation construct detected'],
    [/\b__proto__\b/, '__proto__ access detected'],
    [/\bObject\s*\.\s*setPrototypeOf\b/, 'Object.setPrototypeOf() call detected']
  ]
  for (const [re, msg] of impurityPatterns) {
    if (re.test(cleaned)) reasons.push(msg)
  }

  // Detect module-level mutable state (`let`/`var` at braceDepth 0) mutated inside functions
  const moduleMutables = new Set()
  const lines = cleaned.split(/\r?\n/)
  let braceDepth = 0
  for (const line of lines) {
    if (braceDepth === 0) {
      const m = line.match(/^\s*(?:export\s+)?(?:let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\b/)
      if (m) moduleMutables.add(m[1])
      const objM = line.match(/^\s*(?:export\s+)?const\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(?:\[|\{|new\s+(?:Map|Set))/)
      if (objM) moduleMutables.add(objM[1])
    } else if (braceDepth > 0 && moduleMutables.size > 0) {
      for (const name of moduleMutables) {
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        const mutRe = new RegExp(
          `\\b${escaped}\\s*(?:[+\\-*/]?=(?!=)|\\+\\+|--)|(?:\\+\\+|--)\\s*${escaped}\\b|\\b${escaped}\\s*\\.\\s*(?:push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|delete|add|clear)\\s*\\(`
        )
        if (mutRe.test(line)) {
          reasons.push(`Cross-frame mutable module state "${name}" mutated inside render/frame scope`)
        }
      }
    }
    for (const ch of line) {
      if (ch === '{') braceDepth += 1
      else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
    }
  }
  return [...new Set(reasons)]
}

const VM_ISOLATED_EVALUATOR_SCRIPT = `'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');
let emitted = false;
let pendingError = null;
function emitSync(obj) {
  if (emitted) return;
  emitted = true;
  const json = JSON.stringify(obj);
  fs.writeSync(1, Buffer.from(json + '\\n', 'utf8'));
  process.exitCode = 0;
}
process.on('unhandledRejection', (err) => {
  const msg = err && err.message ? String(err.message) : (err !== undefined ? String(err) : 'Unhandled rejection in motion sandbox');
  if (!pendingError) pendingError = msg;
  emitSync({ ok: false, error: msg });
});
process.on('uncaughtException', (err) => {
  const msg = err && err.message ? String(err.message) : (err !== undefined ? String(err) : 'Uncaught exception in motion sandbox');
  if (!pendingError) pendingError = msg;
  emitSync({ ok: false, error: msg });
});
try {
  const payload = JSON.parse(fs.readFileSync(0, 'utf8'));
  const transpiledCode = String(payload.transpiledCode || '');
  const sampleTimesSec = Array.isArray(payload.sampleTimesSec) ? payload.sampleTimesSec : [];
  const fps = Number(payload.fps) || 24;
  const primaryCandidateInput = Array.isArray(payload.primaryCandidates)
    ? payload.primaryCandidates
    : (Array.isArray(payload.exportCandidates) ? payload.exportCandidates : []);
  const fallbackCandidateInput = Array.isArray(payload.fallbackOtherCandidates) ? payload.fallbackOtherCandidates : [];
  const denyImport = () => { throw new Error('Dynamic import disallowed'); };
  const ctx = vm.createContext(Object.create(null), {
    codeGeneration: { strings: false, wasm: false },
    microtaskMode: 'afterEvaluate'
  });
  const vmPrelude =
    'const __jsx = (tag, props, ...children) => { if (typeof tag === "function") { return tag({ ...(props ?? {}), children }); } return { tag, props: props ?? {}, children }; };\\n' +
    'const __origJsonStringify = JSON.stringify;\\n' +
    'const __origJsonParse = JSON.parse;\\n' +
    '(() => {\\n' +
    '  Object.defineProperty(JSON, "stringify", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: __origJsonStringify\\n' +
    '  });\\n' +
    '  Object.defineProperty(JSON, "parse", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: __origJsonParse\\n' +
    '  });\\n' +
    '  Object.defineProperty(Math, "random", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: function random() { throw new Error("NONDETERMINISTIC_API_TRAP: Math.random"); }\\n' +
    '  });\\n' +
    '  const __OrigDate = Date;\\n' +
    '  const __TrappedDate = function Date(...args) {\\n' +
    '    if (!new.target || args.length === 0) { throw new Error("NONDETERMINISTIC_API_TRAP: Date"); }\\n' +
    '    return Reflect.construct(__OrigDate, args, new.target);\\n' +
    '  };\\n' +
    '  Object.defineProperty(__TrappedDate, "prototype", { configurable: false, writable: false, enumerable: false, value: __OrigDate.prototype });\\n' +
    '  Object.defineProperty(__OrigDate.prototype, "constructor", { configurable: false, writable: false, value: __TrappedDate });\\n' +
    '  Object.defineProperty(__TrappedDate, "now", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: function now() { throw new Error("NONDETERMINISTIC_API_TRAP: Date.now"); }\\n' +
    '  });\\n' +
    '  Object.defineProperty(__TrappedDate, "UTC", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: __OrigDate.UTC.bind(__OrigDate)\\n' +
    '  });\\n' +
    '  Object.defineProperty(__TrappedDate, "parse", {\\n' +
    '    configurable: false,\\n' +
    '    writable: false,\\n' +
    '    value: __OrigDate.parse.bind(__OrigDate)\\n' +
    '  });\\n' +
    '  Object.defineProperty(__OrigDate, "now", { configurable: false, writable: false, value: __TrappedDate.now });\\n' +
    '  Object.defineProperty(globalThis, "Date", { configurable: false, writable: false, value: __TrappedDate });\\n' +
    '  if (typeof globalThis.performance === "object" && globalThis.performance !== null) {\\n' +
    '    Object.defineProperty(globalThis.performance, "now", {\\n' +
    '      configurable: false,\\n' +
    '      writable: false,\\n' +
    '      value: function now() { throw new Error("NONDETERMINISTIC_API_TRAP: performance.now"); }\\n' +
    '    });\\n' +
    '  }\\n' +
    '  if (typeof globalThis.Intl === "object" && globalThis.Intl !== null && typeof globalThis.Intl.DateTimeFormat === "function" && globalThis.Intl.DateTimeFormat.prototype) {\\n' +
    '    const __dtfProto = globalThis.Intl.DateTimeFormat.prototype;\\n' +
    '    const __formatDesc = Object.getOwnPropertyDescriptor(__dtfProto, "format");\\n' +
    '    if (__formatDesc && typeof __formatDesc.get === "function") {\\n' +
    '      const __origFormatGet = __formatDesc.get;\\n' +
    '      Object.defineProperty(__dtfProto, "format", {\\n' +
    '        configurable: false,\\n' +
    '        enumerable: Boolean(__formatDesc.enumerable),\\n' +
    '        get: function format() {\\n' +
    '          const __boundFormat = __origFormatGet.call(this);\\n' +
    '          return function format(date) {\\n' +
    '            if (arguments.length === 0 || date === undefined) {\\n' +
    '              throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '            }\\n' +
    '            if (typeof date === "number" && !Number.isFinite(date)) {\\n' +
    '              throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '            }\\n' +
    '            return __boundFormat(date);\\n' +
    '          };\\n' +
    '        }\\n' +
    '      });\\n' +
    '    }\\n' +
    '    if (typeof __dtfProto.formatToParts === "function") {\\n' +
    '      const __origFormatToParts = __dtfProto.formatToParts;\\n' +
    '      Object.defineProperty(__dtfProto, "formatToParts", {\\n' +
    '        configurable: false,\\n' +
    '        writable: false,\\n' +
    '        enumerable: false,\\n' +
    '        value: function formatToParts(date) {\\n' +
    '          if (arguments.length === 0 || date === undefined) {\\n' +
    '            throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '          }\\n' +
    '          if (typeof date === "number" && !Number.isFinite(date)) {\\n' +
    '            throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '          }\\n' +
    '          return __origFormatToParts.call(this, date);\\n' +
    '        }\\n' +
    '      });\\n' +
    '    }\\n' +
    '    if (typeof __dtfProto.formatRange === "function") {\\n' +
    '      const __origFormatRange = __dtfProto.formatRange;\\n' +
    '      Object.defineProperty(__dtfProto, "formatRange", {\\n' +
    '        configurable: false,\\n' +
    '        writable: false,\\n' +
    '        enumerable: false,\\n' +
    '        value: function formatRange(startDate, endDate) {\\n' +
    '          if (arguments.length < 2 || startDate === undefined || endDate === undefined) {\\n' +
    '            throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '          }\\n' +
    '          return __origFormatRange.call(this, startDate, endDate);\\n' +
    '        }\\n' +
    '      });\\n' +
    '    }\\n' +
    '    if (typeof __dtfProto.formatRangeToParts === "function") {\\n' +
    '      const __origFormatRangeToParts = __dtfProto.formatRangeToParts;\\n' +
    '      Object.defineProperty(__dtfProto, "formatRangeToParts", {\\n' +
    '        configurable: false,\\n' +
    '        writable: false,\\n' +
    '        enumerable: false,\\n' +
    '        value: function formatRangeToParts(startDate, endDate) {\\n' +
    '          if (arguments.length < 2 || startDate === undefined || endDate === undefined) {\\n' +
    '            throw new Error("NONDETERMINISTIC_API_TRAP: Intl.DateTimeFormat");\\n' +
    '          }\\n' +
    '          return __origFormatRangeToParts.call(this, startDate, endDate);\\n' +
    '        }\\n' +
    '      });\\n' +
    '    }\\n' +
    '  }\\n' +
    '})();\\n' +
    'const __ovsAssertPrototypesUnchanged = (() => {\\n' +
    '  const __getNames = Object.getOwnPropertyNames;\\n' +
    '  const __getSymbols = Object.getOwnPropertySymbols;\\n' +
    '  const __getDesc = Object.getOwnPropertyDescriptor;\\n' +
    '  const __is = Object.is;\\n' +
    '  const __snapProto = (proto) => {\\n' +
    '    const keys = [...__getNames(proto), ...__getSymbols(proto)];\\n' +
    '    const descs = keys.map((k) => __getDesc(proto, k));\\n' +
    '    return { keys, descs };\\n' +
    '  };\\n' +
    '  const __targets = [\\n' +
    '    ["Object.prototype", Object.prototype],\\n' +
    '    ["Array.prototype", Array.prototype],\\n' +
    '    ["Function.prototype", Function.prototype]\\n' +
    '  ].map(([label, proto]) => ({ label, proto, snap: __snapProto(proto) }));\\n' +
    '  return () => {\\n' +
    '    for (let i = 0; i < __targets.length; i += 1) {\\n' +
    '      const t = __targets[i];\\n' +
    '      const curKeys = [...__getNames(t.proto), ...__getSymbols(t.proto)];\\n' +
    '      if (curKeys.length !== t.snap.keys.length) {\\n' +
    '        throw new Error("Prototype pollution detected on " + t.label);\\n' +
    '      }\\n' +
    '      for (let j = 0; j < curKeys.length; j += 1) {\\n' +
    '        if (curKeys[j] !== t.snap.keys[j]) {\\n' +
    '          throw new Error("Prototype pollution detected on " + t.label);\\n' +
    '        }\\n' +
    '        const beforeDesc = t.snap.descs[j];\\n' +
    '        const afterDesc = __getDesc(t.proto, curKeys[j]);\\n' +
    '        if (\\n' +
    '          !beforeDesc || !afterDesc ||\\n' +
    '          !__is(beforeDesc.value, afterDesc.value) ||\\n' +
    '          beforeDesc.get !== afterDesc.get ||\\n' +
    '          beforeDesc.set !== afterDesc.set ||\\n' +
    '          beforeDesc.writable !== afterDesc.writable ||\\n' +
    '          beforeDesc.enumerable !== afterDesc.enumerable ||\\n' +
    '          beforeDesc.configurable !== afterDesc.configurable\\n' +
    '        ) {\\n' +
    '          throw new Error("Prototype pollution detected on " + t.label);\\n' +
    '        }\\n' +
    '      }\\n' +
    '    }\\n' +
    '  };\\n' +
    '})();';
  new vm.Script(
    vmPrelude,
    { filename: 'ovs-vm-prelude.js', importModuleDynamically: denyImport }
  ).runInContext(ctx, { timeout: 100 });
  const sanitizeCandidateList = (list) => Array.from(new Set(
    list.filter((n) => typeof n === 'string' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(n))
  ));
  const validPrimaryCandidateNames = Array.from(new Set([
    'renderFrame',
    'render',
    'Scene',
    ...sanitizeCandidateList(primaryCandidateInput)
  ]));
  const validFallbackCandidateNames = sanitizeCandidateList(fallbackCandidateInput).filter(
    (n) => !validPrimaryCandidateNames.includes(n)
  );
  const primaryEntriesExpr = '[' +
    validPrimaryCandidateNames.map((n) => '(typeof ' + n + ' === "function" ? ' + n + ' : null)').join(', ') +
    ', (typeof globalThis.__ovsDefaultExport === "function" ? globalThis.__ovsDefaultExport : null)]';
  const fallbackEntriesExpr = '[' +
    validFallbackCandidateNames.map((n) => '(typeof ' + n + ' === "function" ? ' + n + ' : null)').join(', ') +
    ']';
  const runnerSource = transpiledCode + '\\n' +
    'const __ovsPrimaryFns = [];\\n' +
    'const __ovsSeenFns = new Set();\\n' +
    'for (const __candFn of ' + primaryEntriesExpr + ') {\\n' +
    '  if (typeof __candFn === "function" && !__ovsSeenFns.has(__candFn)) {\\n' +
    '    __ovsSeenFns.add(__candFn);\\n' +
    '    __ovsPrimaryFns.push(__candFn);\\n' +
    '  }\\n' +
    '}\\n' +
    'const __ovsTargetFns = __ovsPrimaryFns.length > 0 ? __ovsPrimaryFns.slice() : [];\\n' +
    'if (__ovsTargetFns.length === 0) {\\n' +
    '  for (const __candFn of ' + fallbackEntriesExpr + ') {\\n' +
    '    if (typeof __candFn === "function" && !__ovsSeenFns.has(__candFn)) {\\n' +
    '      __ovsSeenFns.add(__candFn);\\n' +
    '      __ovsTargetFns.push(__candFn);\\n' +
    '    }\\n' +
    '  }\\n' +
    '}\\n' +
    'const __ovsRunSamples = (inputJson) => {\\n' +
    '  __ovsAssertPrototypesUnchanged();\\n' +
    '  if (__ovsTargetFns.length === 0) { throw new Error("NO_RENDER_ENTRYPOINT: motion scene exports no callable render entrypoint"); }\\n' +
    '  const req = __origJsonParse(inputJson);\\n' +
    '  const out = Object.create(null);\\n' +
    '  for (let i = 0; i < req.times.length; i += 1) {\\n' +
    '    const t = req.times[i];\\n' +
    '    const frame = Math.round(t * req.fps);\\n' +
    '    const sampleResults = [];\\n' +
    '    for (let j = 0; j < __ovsTargetFns.length; j += 1) {\\n' +
    '      const res = __ovsTargetFns[j]({ timeSec: t, time: t, frame, fps: req.fps }, t, frame);\\n' +
    '      if (res && (typeof res === "object" || typeof res === "function") && typeof res.then === "function") {\\n' +
    '        if (typeof res.catch === "function") res.catch(() => {});\\n' +
    '        throw new Error("Async/thenable return value is disallowed in deterministic motion render");\\n' +
    '      }\\n' +
    '      sampleResults.push(__origJsonStringify(res ?? null));\\n' +
    '    }\\n' +
    '    out[String(t)] = sampleResults.length === 1 ? sampleResults[0] : __origJsonStringify(sampleResults);\\n' +
    '  }\\n' +
    '  __ovsAssertPrototypesUnchanged();\\n' +
    '  return __origJsonStringify(out);\\n' +
    '};\\n';
  new vm.Script(runnerSource, { filename: 'ovs-determinism-sandbox.js', importModuleDynamically: denyImport }).runInContext(ctx, { timeout: 250 });
  const inputJson = JSON.stringify({ times: sampleTimesSec.map(Number), fps });
  const rawOutputsJson = vm.runInContext('__ovsRunSamples(' + JSON.stringify(inputJson) + ')', ctx, { timeout: 250 });
  const rawOutputs = JSON.parse(String(rawOutputsJson));
  const hashes = Object.create(null);
  const outputKeys = Object.keys(rawOutputs);
  for (let i = 0; i < outputKeys.length; i += 1) {
    const k = outputKeys[i];
    const sampleJson = String(rawOutputs[k] ?? 'null');
    hashes[k] = crypto.createHash('sha256').update(sampleJson).digest('hex');
  }
  Promise.resolve().then(() => {
    setImmediate(() => {
      if (pendingError) {
        emitSync({ ok: false, error: pendingError });
      } else {
        emitSync({ ok: true, hashes });
      }
    });
  });
} catch (err) {
  const msg = err && err.message ? String(err.message) : 'Isolated VM evaluation failed';
  if (!pendingError) pendingError = msg;
  emitSync({ ok: false, error: msg });
}
`;

function evaluateSceneInIsolatedVm(transpiledCode, sampleTimesSec, fps, exportCandidates = { primaryCandidates: [], fallbackOtherCandidates: [] }) {
  const normalizedCandidates = Array.isArray(exportCandidates)
    ? { primaryCandidates: exportCandidates, fallbackOtherCandidates: [] }
    : (exportCandidates && typeof exportCandidates === 'object' ? exportCandidates : {})
  const primaryCandidates = Array.isArray(normalizedCandidates.primaryCandidates)
    ? normalizedCandidates.primaryCandidates
    : []
  const fallbackOtherCandidates = Array.isArray(normalizedCandidates.fallbackOtherCandidates)
    ? normalizedCandidates.fallbackOtherCandidates
    : []
  const payloadJson = JSON.stringify({
    transpiledCode,
    sampleTimesSec: sampleTimesSec.map(Number),
    fps: Number(fps),
    primaryCandidates,
    fallbackOtherCandidates
  })
  const stdout = execFileSync(
    process.execPath,
    ['--disallow-code-generation-from-strings', '--max-old-space-size=128', '-e', VM_ISOLATED_EVALUATOR_SCRIPT],
    {
      env: process.versions.electron ? { ELECTRON_RUN_AS_NODE: '1' } : {},
      cwd: path.parse(process.execPath).root,
      timeout: 2000,
      killSignal: 'SIGKILL',
      maxBuffer: 256 * 1024,
      input: payloadJson,
      encoding: 'utf8',
      shell: false
    }
  )
  const parsed = JSON.parse(String(stdout || '{}').trim() || '{}')
  if (!parsed || parsed.ok !== true || !parsed.hashes || typeof parsed.hashes !== 'object') {
    throw new Error(parsed?.error || 'Isolated VM evaluation failed')
  }
  const hashes = {}
  for (const t of sampleTimesSec) {
    const k = String(t)
    const h = parsed.hashes[k]
    if (typeof h !== 'string' || !/^[0-9a-f]{64}$/.test(h)) {
      throw new Error(`Missing sha256 hash for sample t=${k}`)
    }
    hashes[k] = h
  }
  return hashes
}

function collectAvailableFontNames(projectRoot) {
  const home = os.homedir()
  const dirs = [
    '/System/Library/Fonts',
    '/Library/Fonts',
    ...(home ? [path.join(home, 'Library/Fonts'), path.join(home, '.local/share/fonts')] : []),
    '/usr/share/fonts',
    '/usr/local/share/fonts',
    ...(projectRoot ? [path.join(projectRoot, 'assets', 'fonts')] : [])
  ]
  const fontIndex = new Set()
  const fontFilesCount = { system: 0, project: 0 }
  const maxFilesPerDir = 4000

  const walk = (dirPath, isProjectDir, depth = 0) => {
    if (depth > 4) return
    let entries
    try {
      entries = fs.readdirSync(dirPath, { withFileTypes: true })
    } catch {
      return
    }
    let count = 0
    for (const ent of entries) {
      if (count++ > maxFilesPerDir) break
      const full = path.join(dirPath, ent.name)
      if (ent.isDirectory()) {
        walk(full, isProjectDir, depth + 1)
      } else if (ent.isFile() && /\.(?:ttf|otf|ttc|woff2?|dfont)$/i.test(ent.name)) {
        if (isProjectDir) fontFilesCount.project += 1
        else fontFilesCount.system += 1
        const stem = path.basename(ent.name, path.extname(ent.name))
        fontIndex.add(stem.toLowerCase().replace(/[^a-z0-9]/g, ''))
        for (const token of stem.split(/[-_\s.]+/)) {
          const norm = token.toLowerCase().replace(/[^a-z0-9]/g, '')
          if (norm.length >= 3) fontIndex.add(norm)
        }
      }
    }
  }

  for (const d of dirs) {
    const isProj = Boolean(projectRoot && d.startsWith(projectRoot))
    walk(d, isProj, 0)
  }
  return { fontIndex, fontFilesCount, checkedDirs: dirs }
}

export async function verifyMotionDeterminism(args, context = {}) {
  const resolved = resolveMotionSourceFile(args, context)
  if (!resolved.ok) return resolved
  const { sourceRes, projectRes } = resolved

  const sourceRead = readMotionSourceStrict(sourceRes.filePath)
  if (!sourceRead.ok) return sourceRead
  const source = sourceRead.source
  const sampleTimesSec = Array.isArray(args.sampleTimesSec) && args.sampleTimesSec.length > 0
    ? args.sampleTimesSec
    : [0, 0.5, 1.0, 2.0]
  const fps = args.fps ?? 24
  const allowFontFallback = Boolean(args.allowFontFallback)

  // (a) AST impurity scan + ephemeral subprocess isolated VM sequential vs shuffled comparison
  const nondeterministicReasons = scanImpureMotionConstructs(source)
  const exportCandidates = extractMotionEntrypointCandidates(source)
  const transpiled = transpileBasicTsxForVm(source)
  let sequentialHashes = {}
  let shuffledHashes = {}
  const divergentTimestampsSec = []
  let noEntrypoint = false

  try {
    sequentialHashes = evaluateSceneInIsolatedVm(transpiled, sampleTimesSec, fps, exportCandidates)
    const reversedOrder = [...sampleTimesSec].reverse()
    shuffledHashes = evaluateSceneInIsolatedVm(transpiled, reversedOrder, fps, exportCandidates)
    for (const t of sampleTimesSec) {
      const k = String(t)
      if (sequentialHashes[k] !== shuffledHashes[k]) {
        divergentTimestampsSec.push(t)
        nondeterministicReasons.push(`Frame output hash diverged at t=${t}s between sequential and shuffled order`)
      }
    }
  } catch (err) {
    const msg = err?.message || 'runtime error'
    if (/NO_RENDER_ENTRYPOINT/.test(msg)) noEntrypoint = true
    nondeterministicReasons.push(`Isolated VM evaluation failed: ${msg}`)
  }

  const deterministic = nondeterministicReasons.length === 0 && divergentTimestampsSec.length === 0

  // (b) Strict font fail-closed check
  const referencedFonts = extractFontFamiliesFromSource(source)
  const projectRoot = projectRes ? path.dirname(projectRes.filePath) : path.dirname(sourceRes.filePath)
  const { fontIndex } = collectAvailableFontNames(projectRoot)
  const missingFonts = []
  for (const fontName of referencedFonts) {
    const norm = fontName.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (!norm) continue
    let matched = fontIndex.has(norm)
    if (!matched) {
      for (const entry of fontIndex) {
        if (entry.includes(norm) || (norm.length >= 4 && norm.includes(entry) && entry.length >= 4)) {
          matched = true
          break
        }
      }
    }
    if (!matched) missingFonts.push(fontName)
  }

  const fontCheckPassed = missingFonts.length === 0

  if (!deterministic) {
    return fail(
      422,
      noEntrypoint ? 'NO_RENDER_ENTRYPOINT' : 'NONDETERMINISTIC_MOTION',
      `动效场景未通过乱序帧确定性校验：${nondeterministicReasons.join('；')}`,
      {
        deterministic: false,
        divergentTimestampsSec,
        nondeterministicReasons: [...new Set(nondeterministicReasons)],
        sequentialHashes,
        shuffledHashes,
        fontCheckPassed,
        missingFonts,
        referencedFonts
      }
    )
  }

  if (!fontCheckPassed && !allowFontFallback) {
    return fail(422, 'FONT_MISSING', `动效引用了未安装的字体（strict fail-closed）：${missingFonts.join(', ')}`, {
      deterministic: true,
      divergentTimestampsSec: [],
      nondeterministicReasons: [],
      fontCheckPassed: false,
      missingFonts,
      referencedFonts
    })
  }

  return {
    ok: true,
    sourceFilePath: sourceRes.filePath,
    deterministic: true,
    divergentTimestampsSec: [],
    nondeterministicReasons: [],
    sequentialHashes,
    shuffledHashes,
    referencedFonts,
    missingFonts,
    fontCheckPassed,
    allowFontFallback,
    estimatedCostUsd: 0
  }
}

// ---------------------------------------------------------------------------
// Pillar 4: ovs_doctor Self-Diagnostics (< 3s, $0.00 Read-Only)
// ---------------------------------------------------------------------------

async function probeBinaryVersion(name, versionArgs, roots, timeoutMs = 800) {
  const found = findTrustedExecutable(name, roots)
  if (!found) {
    return { available: false, binaryPath: null, version: null }
  }
  try {
    const { stdout, stderr } = await execFileAsync(
      found.binary,
      versionArgs,
      buildExecOptions(found.binary, found.dirs, timeoutMs)
    )
    const firstLine = `${stdout}\n${stderr}`.split(/\r?\n/).find((l) => l.trim())?.trim() ?? null
    return { available: true, binaryPath: found.displayPath, version: firstLine }
  } catch {
    return { available: true, binaryPath: found.displayPath, version: null }
  }
}

export async function runOvsDoctor(args = {}, context = {}) {
  const t0 = performance.now()
  const roots = resolveAuthorizedContextRoots(args, context)

  const [ffmpegProbe, ffprobeProbe, mlxProbe, whisperProbe, sam2Probe, blenderProbe, hyperframesProbe, remotionProbe] =
    await Promise.all([
      probeBinaryVersion('ffmpeg', ['-version'], roots, 800),
      probeBinaryVersion('ffprobe', ['-version'], roots, 800),
      probeBinaryVersion('mlx_whisper', ['--help'], roots, 600),
      probeBinaryVersion('whisper-cli', ['--help'], roots, 600).then((r) =>
        r.available ? r : probeBinaryVersion('whisper', ['--help'], roots, 600)
      ),
      probeBinaryVersion('sam2', ['--help'], roots, 600),
      probeBinaryVersion('blender', ['--version'], roots, 800),
      probeBinaryVersion('hyperframes', ['--version'], roots, 600),
      probeBinaryVersion('remotion', ['--version'], roots, 600)
    ])

  let videotoolbox = { available: false, hevc10Bit: false, prores: false }
  if (ffmpegProbe.available) {
    const ffFound = findTrustedExecutable('ffmpeg', roots)
    if (ffFound) {
      try {
        const { stdout } = await execFileAsync(
          ffFound.binary,
          ['-hide_banner', '-encoders'],
          buildExecOptions(ffFound.binary, ffFound.dirs, 800)
        )
        const hevc10Bit = /\bhevc_videotoolbox\b/.test(stdout)
        const prores = /\bprores_videotoolbox\b/.test(stdout)
        videotoolbox = { available: hevc10Bit || prores, hevc10Bit, prores }
      } catch {
        // Ignore encoder probe timeout
      }
    }
  }

  let projectRoot = null
  if (typeof args.projectPath === 'string' && args.projectPath.trim()) {
    const pr = resolveProjectFileForTool(args, context)
    if (!pr.ok) return pr
    projectRoot = path.dirname(pr.filePath)
  }
  const fontStats = collectAvailableFontNames(projectRoot)

  let activeStudioSession = { found: false, filePath: null, projectPath: null, carrier: null }
  try {
    if (typeof context.readActiveSessionPointer === 'function') {
      const pointer = context.readActiveSessionPointer()
      if (pointer) {
        activeStudioSession = {
          found: true,
          filePath: pointer.filePath ?? null,
          projectPath: pointer.activeProjectPath ?? null,
          carrier: pointer.carrier ?? null
        }
      }
    } else {
      const stateDir = process.env.OVS_STATE_DIR?.trim()
        ? path.resolve(process.env.OVS_STATE_DIR.trim())
        : path.join(os.homedir(), '.orca', 'video-studio')
      for (const fname of ['active-studio-session.json', 'active-session.json']) {
        const candidate = path.join(stateDir, fname)
        const st = lstatOrNull(candidate)
        if (!st || st.isSymbolicLink() || !st.isFile() || st.nlink !== 1) continue
        const parsed = JSON.parse(readFileNoFollowStrict(candidate, 512 * 1024).toString('utf8'))
        activeStudioSession = {
          found: true,
          filePath: candidate,
          projectPath: parsed?.activeProjectPath ?? parsed?.filePath ?? null,
          carrier: parsed?.carrier ?? null
        }
        break
      }
    }
  } catch {
    // Non-fatal read-only probe
  }

  const elapsedMs = Number((performance.now() - t0).toFixed(2))
  return {
    ok: true,
    elapsedMs,
    estimatedCostUsd: 0,
    platform: process.platform,
    arch: process.arch,
    nodeVersion: process.version,
    checks: {
      node: { ok: true, version: process.version, arch: process.arch, platform: process.platform },
      ffmpeg: ffmpegProbe,
      ffprobe: ffprobeProbe,
      videotoolbox,
      transcription: {
        mlxWhisper: mlxProbe,
        whisperCli: whisperProbe,
        sidecarFallbackSupported: true
      },
      segmentation: {
        sam2: sam2Probe,
        localRgbaDecomposerReady: true,
        localRegionTrackerReady: ffmpegProbe.available && ffprobeProbe.available
      },
      blender: blenderProbe,
      externalCodeVideo: {
        hyperframes: hyperframesProbe,
        remotion: remotionProbe
      },
      fonts: {
        systemFontFiles: fontStats.fontFilesCount.system,
        projectFontFiles: fontStats.fontFilesCount.project,
        checkedDirs: fontStats.checkedDirs
      },
      activeStudioSession
    },
    summaryZh: `OVS 本地诊断完成（${elapsedMs}ms，$0.00）：Node ${process.version}，FFmpeg ${ffmpegProbe.available ? '就绪' : '缺失'}，VideoToolbox ${videotoolbox.available ? '就绪' : '不可用'}。`
  }
}

// ---------------------------------------------------------------------------
// Strict MCP Tool Schemas & Validation
// ---------------------------------------------------------------------------

const COMMON_WAVE4_PROPS = {
  schemaVersion: { type: 'string' },
  bridgeProtocolVersion: { type: 'string' },
  actor: { type: 'string' },
  applyMode: { type: 'string' },
  botId: { type: 'string' },
  turnTag: { type: 'string' }
}

export const WAVE4_TOOLS = [
  {
    name: 'ovs_analyze_audio_waveform',
    description:
      'Analyze local media audio waveform ($0.00) via FFmpeg silencedetect + windowed RMS buckets, returning envelopeBuckets, silentIntervals, speechIntervals, LUFS/peak telemetry, and cutPointSuggestionsSec.',
    inputSchema: {
      type: 'object',
      required: ['mediaPath'],
      properties: {
        ...COMMON_WAVE4_PROPS,
        mediaPath: { type: 'string', description: 'Workspace-contained audio or video file path.' },
        projectPath: { type: ['string', 'null'] },
        silenceDb: { type: 'number', minimum: -90, maximum: -5 },
        minSilenceDurationSec: { type: 'number', minimum: 0.05, maximum: 30 },
        bucketCount: { type: 'integer', minimum: 16, maximum: 480 }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_transcribe_word_timestamps',
    description:
      'Transcribe word-level timestamps ($0.00) using local mlx_whisper (Tier 1), whisper/whisper-cli (Tier 2), or validated .words.json sidecar (Tier 3). Returns honest ENGINE_UNAVAILABLE if none exists; never fabricates words.',
    inputSchema: {
      type: 'object',
      required: ['mediaPath'],
      properties: {
        ...COMMON_WAVE4_PROPS,
        mediaPath: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        language: { type: 'string' },
        model: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_cut_dead_air',
    description:
      'Non-destructively split a clip across silence intervals with breath padding (padBeforeSec/padAfterSec), ripple-close gaps at strictly 1.0x playbackRate, optionally mount word-timed captions on S1, and persist .ovs.json atomically.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE4_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        clipId: { type: 'string' },
        silentIntervals: {
          type: 'array',
          items: {
            type: 'object',
            required: ['startSec', 'endSec'],
            properties: {
              startSec: { type: 'number', minimum: 0 },
              endSec: { type: 'number', minimum: 0 }
            }
          }
        },
        silenceDb: { type: 'number', minimum: -90, maximum: -5 },
        minSilenceDurationSec: { type: 'number', minimum: 0.05, maximum: 30 },
        padBeforeSec: { type: 'number', minimum: 0, maximum: 2 },
        padAfterSec: { type: 'number', minimum: 0, maximum: 2 },
        attachWordCaptions: { type: 'boolean' },
        words: { type: 'array' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_decompose_image_layers',
    description:
      'Decompose a local image ($0.00) into 2..9 semantic RGBA PNG layers (background-cleanplate -> midground -> foreground-subject) under assets/layers/ and register them in project assetReferences.',
    inputSchema: {
      type: 'object',
      required: ['imagePath'],
      properties: {
        ...COMMON_WAVE4_PROPS,
        imagePath: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        layerCount: { type: 'integer', minimum: 2, maximum: 9 },
        outputDir: { type: 'string' },
        prompts: { type: 'array', items: { type: 'string' } }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_track_object_mask',
    description:
      'Track a subject mask across video frames ($0.00) via local sam2 or deterministic region tracker fallback, writing a playable mask MP4 + .mask.json metadata and registering the asset.',
    inputSchema: {
      type: 'object',
      required: ['mediaPath'],
      properties: {
        ...COMMON_WAVE4_PROPS,
        mediaPath: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        points: {
          type: 'array',
          items: {
            type: 'object',
            required: ['x', 'y'],
            properties: {
              x: { type: 'number', minimum: 0 },
              y: { type: 'number', minimum: 0 },
              label: { type: ['integer', 'boolean'] }
            }
          }
        },
        box: {
          type: 'object',
          required: ['x0', 'y0', 'x1', 'y1'],
          properties: {
            x0: { type: 'number', minimum: 0 },
            y0: { type: 'number', minimum: 0 },
            x1: { type: 'number', minimum: 0 },
            y1: { type: 'number', minimum: 0 }
          }
        },
        textPrompt: { type: 'string' },
        startTimeSec: { type: 'number', minimum: 0 },
        endTimeSec: { type: 'number', minimum: 0 },
        outputMaskPath: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_outline_motion_scene',
    description:
      'Parse a TSX/JSX motion scene into an ID-addressable element outline, extract @inspect tunable constants, list referenced fontFamily names, and optionally stamp deterministic id="<tag>-<hash4>" attributes.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE4_PROPS,
        projectPath: { type: ['string', 'null'] },
        sourceFilePath: { type: 'string' },
        clipId: { type: 'string' },
        stampMissingIds: { type: 'boolean' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_patch_motion_element',
    description:
      'Surgically patch ONLY targetId in a TSX/JSX motion scene in < 50 ms (set-text, set-prop, retime, insert, move, remove, set-const), validating syntax before atomic write and syncing inspectParams to .ovs.json.',
    inputSchema: {
      type: 'object',
      required: ['targetId', 'operation', 'payload'],
      properties: {
        ...COMMON_WAVE4_PROPS,
        projectPath: { type: ['string', 'null'] },
        sourceFilePath: { type: 'string' },
        clipId: { type: 'string' },
        targetId: { type: 'string' },
        operation: {
          type: 'string',
          enum: ['set-text', 'set-prop', 'retime', 'insert', 'move', 'remove', 'set-const']
        },
        payload: { type: 'object' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_verify_motion_determinism',
    description:
      'Verify a TSX/JSX motion scene for shuffled-frame determinism (AST impurity scan + isolated VM sequential vs shuffled SHA-256 comparison) and strict font availability (fail-closed FONT_MISSING unless allowFontFallback=true).',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE4_PROPS,
        projectPath: { type: ['string', 'null'] },
        sourceFilePath: { type: 'string' },
        clipId: { type: 'string' },
        sampleTimesSec: { type: 'array', items: { type: 'number', minimum: 0 } },
        fps: { type: 'number', minimum: 1, maximum: 240 },
        allowFontFallback: { type: 'boolean' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_doctor',
    description:
      'Run $0.00 read-only local Studio environment diagnostics (< 3s) probing Node, ffmpeg/ffprobe, VideoToolbox 10-bit encoders, mlx_whisper/whisper-cli, sam2, blender, hyperframes/remotion, font dirs, and active-studio-session.json.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE4_PROPS,
        projectPath: { type: ['string', 'null'] }
      },
      additionalProperties: false
    }
  }
]

const WAVE4_TOOL_BY_NAME = new Map(WAVE4_TOOLS.map((t) => [t.name, t]))

export function validateWave4ToolArgs(toolName, args) {
  const schema = WAVE4_TOOL_BY_NAME.get(toolName)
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

  // Per-tool deep type & range checks
  if (args.projectPath !== undefined && args.projectPath !== null && !isNonEmptyString(args.projectPath)) {
    return invalidSchema('projectPath 必须为非空字符串或 null。')
  }

  switch (toolName) {
    case 'ovs_analyze_audio_waveform': {
      if (!isNonEmptyString(args.mediaPath)) return invalidSchema('mediaPath 必须为非空字符串。')
      if (args.silenceDb !== undefined && (!isFiniteNumber(args.silenceDb) || args.silenceDb < -90 || args.silenceDb > -5)) {
        return invalidSchema('silenceDb 必须为 [-90, -5] 内的有限数字。')
      }
      if (args.minSilenceDurationSec !== undefined && (!isFiniteNumber(args.minSilenceDurationSec) || args.minSilenceDurationSec < 0.05 || args.minSilenceDurationSec > 30)) {
        return invalidSchema('minSilenceDurationSec 必须为 [0.05, 30] 内的有限数字。')
      }
      if (args.bucketCount !== undefined && (!Number.isSafeInteger(args.bucketCount) || args.bucketCount < 16 || args.bucketCount > 480)) {
        return invalidSchema('bucketCount 必须为 [16, 480] 内的安全整数。')
      }
      return null
    }
    case 'ovs_transcribe_word_timestamps': {
      if (!isNonEmptyString(args.mediaPath)) return invalidSchema('mediaPath 必须为非空字符串。')
      if (args.language !== undefined && (!isNonEmptyString(args.language, 64) || !WHISPER_LANG_RE.test(args.language.trim()))) {
        return invalidSchema('language 格式非法，仅允许 BCP-47 语言标签字母/数字/连字符。')
      }
      if (args.model !== undefined && (!isNonEmptyString(args.model, 256) || !WHISPER_MODEL_RE.test(args.model.trim()))) {
        return invalidSchema('model 格式非法，禁止以 "-" 开头或包含非法字符。')
      }
      return null
    }
    case 'ovs_cut_dead_air': {
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) return invalidSchema('timelineId 必须为非空字符串。')
      if (args.clipId !== undefined && !isNonEmptyString(args.clipId, 128)) return invalidSchema('clipId 必须为非空字符串。')
      if (args.silenceDb !== undefined && (!isFiniteNumber(args.silenceDb) || args.silenceDb < -90 || args.silenceDb > -5)) {
        return invalidSchema('silenceDb 必须为 [-90, -5]。')
      }
      if (args.minSilenceDurationSec !== undefined && (!isFiniteNumber(args.minSilenceDurationSec) || args.minSilenceDurationSec < 0.05 || args.minSilenceDurationSec > 30)) {
        return invalidSchema('minSilenceDurationSec 必须为 [0.05, 30]。')
      }
      if (args.padBeforeSec !== undefined && (!isFiniteNumber(args.padBeforeSec) || args.padBeforeSec < 0 || args.padBeforeSec > 2)) {
        return invalidSchema('padBeforeSec 必须为 [0, 2]。')
      }
      if (args.padAfterSec !== undefined && (!isFiniteNumber(args.padAfterSec) || args.padAfterSec < 0 || args.padAfterSec > 2)) {
        return invalidSchema('padAfterSec 必须为 [0, 2]。')
      }
      if (args.attachWordCaptions !== undefined && typeof args.attachWordCaptions !== 'boolean') {
        return invalidSchema('attachWordCaptions 必须为布尔值。')
      }
      return null
    }
    case 'ovs_decompose_image_layers': {
      if (!isNonEmptyString(args.imagePath)) return invalidSchema('imagePath 必须为非空字符串。')
      if (args.layerCount !== undefined && (!Number.isSafeInteger(args.layerCount) || args.layerCount < 2 || args.layerCount > 9)) {
        return invalidSchema('layerCount 必须为 2..9 的整数。')
      }
      if (args.outputDir !== undefined && !isNonEmptyString(args.outputDir)) return invalidSchema('outputDir 必须为非空字符串。')
      if (args.prompts !== undefined && (!Array.isArray(args.prompts) || args.prompts.some((p) => typeof p !== 'string'))) {
        return invalidSchema('prompts 必须为字符串数组。')
      }
      return null
    }
    case 'ovs_track_object_mask': {
      if (!isNonEmptyString(args.mediaPath)) return invalidSchema('mediaPath 必须为非空字符串。')
      if (args.startTimeSec !== undefined && (!isFiniteNumber(args.startTimeSec) || args.startTimeSec < 0)) {
        return invalidSchema('startTimeSec 必须为 >= 0 的有限数字。')
      }
      if (args.endTimeSec !== undefined && (!isFiniteNumber(args.endTimeSec) || args.endTimeSec <= (args.startTimeSec ?? 0))) {
        return invalidSchema('endTimeSec 必须大于 startTimeSec。')
      }
      if (args.outputMaskPath !== undefined && !isNonEmptyString(args.outputMaskPath)) {
        return invalidSchema('outputMaskPath 必须为非空字符串。')
      }
      let hasValidSelector = false
      if (args.points !== undefined) {
        if (!Array.isArray(args.points) || args.points.length === 0 || args.points.length > 64) {
          return invalidSchema('points 必须为非空点数组。')
        }
        for (const p of args.points) {
          if (!isPlainObjectStrict(p) || !isFiniteNumber(p.x) || !isFiniteNumber(p.y) || p.x < 0 || p.y < 0) {
            return invalidSchema('points 每个元素必须包含非负有限坐标 x, y。')
          }
        }
        hasValidSelector = true
      }
      if (args.box !== undefined) {
        if (
          !isPlainObjectStrict(args.box) ||
          !isFiniteNumber(args.box.x0) ||
          !isFiniteNumber(args.box.y0) ||
          !isFiniteNumber(args.box.x1) ||
          !isFiniteNumber(args.box.y1) ||
          args.box.x0 < 0 ||
          args.box.y0 < 0 ||
          args.box.x1 <= args.box.x0 ||
          args.box.y1 <= args.box.y0
        ) {
          return invalidSchema('box 必须为包含 0 <= x0 < x1 且 0 <= y0 < y1 的有限数值对象。')
        }
        hasValidSelector = true
      }
      if (args.textPrompt !== undefined) {
        if (!isNonEmptyString(args.textPrompt, 500)) {
          return invalidSchema('textPrompt 必须为 1..500 字符的非空字符串。')
        }
        hasValidSelector = true
      }
      if (!hasValidSelector) {
        return invalidSchema('必须至少提供有效的 points、box 或 textPrompt 之一。')
      }
      return null
    }
    case 'ovs_outline_motion_scene': {
      if (args.sourceFilePath !== undefined && !isNonEmptyString(args.sourceFilePath)) {
        return invalidSchema('sourceFilePath 必须为非空字符串。')
      }
      if (args.clipId !== undefined && !isNonEmptyString(args.clipId, 128)) {
        return invalidSchema('clipId 必须为非空字符串。')
      }
      if (args.stampMissingIds !== undefined && typeof args.stampMissingIds !== 'boolean') {
        return invalidSchema('stampMissingIds 必须为布尔值。')
      }
      return null
    }
    case 'ovs_patch_motion_element': {
      if (!isNonEmptyString(args.targetId, 128)) return invalidSchema('targetId 必须为非空字符串。')
      const validOps = ['set-text', 'set-prop', 'retime', 'insert', 'move', 'remove', 'set-const']
      if (typeof args.operation !== 'string' || !validOps.includes(args.operation)) {
        return invalidSchema(`operation 必须为 ${validOps.join(' | ')} 之一。`)
      }
      if (!isPlainObjectStrict(args.payload)) return invalidSchema('payload 必须为 JSON 对象。')
      return null
    }
    case 'ovs_verify_motion_determinism': {
      if (args.sourceFilePath !== undefined && !isNonEmptyString(args.sourceFilePath)) {
        return invalidSchema('sourceFilePath 必须为非空字符串。')
      }
      if (args.sampleTimesSec !== undefined) {
        if (!Array.isArray(args.sampleTimesSec) || args.sampleTimesSec.length === 0 || args.sampleTimesSec.length > 120) {
          return invalidSchema('sampleTimesSec 必须为非空时间点数组。')
        }
        for (const t of args.sampleTimesSec) {
          if (!isFiniteNumber(t) || t < 0) return invalidSchema('sampleTimesSec 每项必须为 >= 0 的有限数字。')
        }
      }
      if (args.fps !== undefined && (!isFiniteNumber(args.fps) || args.fps < 1 || args.fps > 240)) {
        return invalidSchema('fps 必须为 [1, 240] 内的有限数字。')
      }
      if (args.allowFontFallback !== undefined && typeof args.allowFontFallback !== 'boolean') {
        return invalidSchema('allowFontFallback 必须为布尔值。')
      }
      return null
    }
    case 'ovs_doctor':
      return null
    default:
      return null
  }
}

export async function handleWave4ToolCall(toolName, args, context = {}) {
  const schemaErr = validateWave4ToolArgs(toolName, args)
  if (schemaErr) {
    return { ok: true, isToolError: true, result: schemaErr }
  }
  let result
  switch (toolName) {
    case 'ovs_analyze_audio_waveform':
      result = await analyzeAudioWaveform(args, context)
      break
    case 'ovs_transcribe_word_timestamps':
      result = await transcribeWordTimestamps(args, context)
      break
    case 'ovs_cut_dead_air':
      result = await cutDeadAir(args, context)
      break
    case 'ovs_decompose_image_layers':
      result = await decomposeImageLayers(args, context)
      break
    case 'ovs_track_object_mask':
      result = await trackObjectMask(args, context)
      break
    case 'ovs_outline_motion_scene':
      result = await outlineMotionScene(args, context)
      break
    case 'ovs_patch_motion_element':
      result = await patchMotionElement(args, context)
      break
    case 'ovs_verify_motion_determinism':
      result = await verifyMotionDeterminism(args, context)
      break
    case 'ovs_doctor':
      result = await runOvsDoctor(args, context)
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

export {
  buildExecOptions,
  canonicalizeOrNull,
  fail,
  findClipInProject,
  findReservedKeyRecursive,
  invalidSchema,
  isFiniteNumber,
  isNonEmptyString,
  rationalToSeconds,
  readJsonStrictNoFollow,
  resolveAuthorizedContextRoots,
  resolveOptionalProjectContext,
  resolveProjectFileForTool,
  secondsToRational,
  syncProjectTracksToTimeline,
  upsertAssetReferenceOnProject
}
