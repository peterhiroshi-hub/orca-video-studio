// Hardened zero-dependency Node `.lottie` ZIP archive parser for `src/mcp-server.mjs`.
// Mirrors `packages/ae-bridge/src/node/dotLottieParser.ts` from `video-studio-core@1ebeed1f`:
// - Archive size <= 10 MiB
// - Entry count <= 128
// - Pre-decompression path traversal / backslash / null-byte / absolute-path / symlink / duplicate-entry rejection
// - Declared AND actual per-entry (<= 10 MiB), total uncompressed (<= 32 MiB), compression ratio (<= 100:1), and CRC-32 checksum guards
// - Bounded `zlib.inflateRawSync(..., { maxOutputLength })` preventing memory blowups even on forged headers.

import crypto from 'node:crypto'
import zlib from 'node:zlib'
import {
  assertOfflineSafeLottieTree,
  DOTLOTTIE_SECURITY_LIMITS,
  MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
  parseJsonRejectingReservedKeys,
  validateLottieDocumentStrict
} from './motion-transitions-core.mjs'

const EOCD_SIG = 0x06054b50
const CD_SIG = 0x02014b50
const LFH_SIG = 0x04034b50

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
})()

function computeCrc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function readU16LE(buf, offset) {
  return (buf[offset] | (buf[offset + 1] << 8)) >>> 0
}

function readU32LE(buf, offset) {
  return (
    (buf[offset] |
      (buf[offset + 1] << 8) |
      (buf[offset + 2] << 16) |
      (buf[offset + 3] << 24)) >>>
    0
  )
}

function makeArchiveFailure(code, messageZh, details = {}) {
  return {
    ok: false,
    committed: false,
    statusCode: 400,
    code,
    messageZh,
    details
  }
}

export function assertStrictDotLottieEntryName(entryName) {
  if (
    typeof entryName !== 'string' ||
    entryName.length === 0 ||
    entryName.includes('\0') ||
    entryName.includes('\\') ||
    /[\r\n]/.test(entryName)
  ) {
    return makeArchiveFailure(
      'UNSAFE_ARCHIVE_ENTRY',
      `DotLottie 安全守卫已拦截非法归档路径 "${String(entryName)}"（禁止反斜杠、空字节或控制字符）。`,
      { entryName: String(entryName) }
    )
  }
  if (entryName.startsWith('/') || /^[A-Za-z]:/.test(entryName)) {
    return makeArchiveFailure(
      'UNSAFE_ARCHIVE_ENTRY',
      `DotLottie 安全守卫已拦截绝对路径条目 "${entryName}"。`,
      { entryName }
    )
  }
  const segments = entryName.split('/')
  if (segments.some((seg) => seg === '..')) {
    return makeArchiveFailure(
      'UNSAFE_ARCHIVE_ENTRY',
      `DotLottie 安全守卫已拦截目录穿越（..）条目 "${entryName}"。`,
      { entryName }
    )
  }
  return { ok: true, entryName }
}

/**
 * Parses and validates a `.lottie` ZIP archive buffer strictly with zip-slip, symlink, and zip-bomb guards.
 */
export function parseDotLottieArchiveSafe(archiveBuffer, options = {}) {
  const limits = {
    maxArchiveBytes: options.maxArchiveBytes ?? DOTLOTTIE_SECURITY_LIMITS.maxArchiveBytes,
    maxEntries: options.maxEntries ?? DOTLOTTIE_SECURITY_LIMITS.maxEntries,
    maxTotalUncompressedBytes:
      options.maxTotalUncompressedBytes ?? DOTLOTTIE_SECURITY_LIMITS.maxTotalUncompressedBytes,
    maxEntryBytes: options.maxEntryBytes ?? DOTLOTTIE_SECURITY_LIMITS.maxEntryBytes,
    maxCompressionRatio:
      options.maxCompressionRatio ?? DOTLOTTIE_SECURITY_LIMITS.maxCompressionRatio
  }

  const buf = Buffer.isBuffer(archiveBuffer) ? archiveBuffer : Buffer.from(archiveBuffer)
  if (buf.byteLength < 22) {
    return makeArchiveFailure('INVALID_ARCHIVE', '.lottie 归档文件过小或不是有效 ZIP 文件。')
  }
  if (buf.byteLength > limits.maxArchiveBytes) {
    return makeArchiveFailure(
      'ARCHIVE_SIZE_EXCEEDED',
      `.lottie 归档体积 ${buf.byteLength} 字节超出安全上限 ${limits.maxArchiveBytes} 字节（10 MiB）。`,
      { bytes: buf.byteLength, maxArchiveBytes: limits.maxArchiveBytes }
    )
  }

  // Locate End of Central Directory (EOCD)
  const minOffset = Math.max(0, buf.byteLength - 22 - 65535)
  let eocdOffset = -1
  for (let pos = buf.byteLength - 22; pos >= minOffset; pos -= 1) {
    if (readU32LE(buf, pos) === EOCD_SIG) {
      const commentLen = readU16LE(buf, pos + 20)
      if (pos + 22 + commentLen === buf.byteLength) {
        eocdOffset = pos
        break
      }
    }
  }
  if (eocdOffset === -1) {
    return makeArchiveFailure('INVALID_ARCHIVE', '未找到有效 ZIP 中央目录结尾标记（EOCD）。')
  }

  const entryCount = readU16LE(buf, eocdOffset + 10)
  const cdSize = readU32LE(buf, eocdOffset + 12)
  const cdOffset = readU32LE(buf, eocdOffset + 16)

  if (entryCount === 0) {
    return makeArchiveFailure('INVALID_ARCHIVE', '.lottie 归档不包含任何条目。')
  }
  if (entryCount > limits.maxEntries) {
    return makeArchiveFailure(
      'ARCHIVE_TOO_MANY_ENTRIES',
      `.lottie 归档条目数 ${entryCount} 超出上限 ${limits.maxEntries}。`,
      { entryCount, maxEntries: limits.maxEntries }
    )
  }
  if (cdOffset + cdSize > eocdOffset) {
    return makeArchiveFailure('INVALID_ARCHIVE', 'ZIP 中央目录边界损坏。')
  }

  // Pass 1: Pre-check EVERY Central Directory entry BEFORE any decompression
  const entries = []
  const seenCdEntryNames = new Set()
  let cursor = cdOffset
  let declaredTotalUncompressed = 0

  for (let i = 0; i < entryCount; i += 1) {
    if (cursor + 46 > buf.byteLength || readU32LE(buf, cursor) !== CD_SIG) {
      return makeArchiveFailure('INVALID_ARCHIVE', `ZIP 中央目录第 ${i} 条记录签名无效。`)
    }
    const versionMadeBy = readU16LE(buf, cursor + 4)
    const flags = readU16LE(buf, cursor + 8)
    const method = readU16LE(buf, cursor + 10)
    const expectedCrc32 = readU32LE(buf, cursor + 16)
    const compressedSize = readU32LE(buf, cursor + 20)
    const uncompressedSize = readU32LE(buf, cursor + 24)
    const nameLen = readU16LE(buf, cursor + 28)
    const extraLen = readU16LE(buf, cursor + 30)
    const commentLen = readU16LE(buf, cursor + 32)
    const externalAttr = readU32LE(buf, cursor + 38)
    const localHeaderOffset = readU32LE(buf, cursor + 42)
    const nameEnd = cursor + 46 + nameLen
    if (nameEnd + extraLen + commentLen > buf.byteLength) {
      return makeArchiveFailure('INVALID_ARCHIVE', 'ZIP 中央目录条目越界。')
    }
    const entryName = buf.subarray(cursor + 46, nameEnd).toString('utf8')
    const nameCheck = assertStrictDotLottieEntryName(entryName)
    if (!nameCheck.ok) return nameCheck

    // P2-3: Reject duplicate ZIP entry names before decompression
    if (seenCdEntryNames.has(entryName)) {
      return makeArchiveFailure(
        'UNSAFE_ARCHIVE_ENTRY',
        `DotLottie 安全守卫已拦截重复 ZIP 条目 "${entryName}"。`,
        { entryName }
      )
    }
    seenCdEntryNames.add(entryName)

    // Reject encrypted entries
    if ((flags & 0x01) !== 0) {
      return makeArchiveFailure('UNSAFE_ARCHIVE_ENTRY', `不支持加密 ZIP 条目 "${entryName}"。`, {
        entryName
      })
    }

    // Reject UNIX symlinks (0o120000 in upper 16 bits of externalAttr)
    const unixMode = (externalAttr >>> 16) & 0o170000
    const isUnixCreated = (versionMadeBy >>> 8) === 3 || unixMode !== 0
    if (isUnixCreated && unixMode === 0o120000) {
      return makeArchiveFailure(
        'UNSAFE_ARCHIVE_ENTRY',
        `DotLottie 安全守卫已拦截符号链接条目 "${entryName}"。`,
        { entryName }
      )
    }

    if (method !== 0 && method !== 8) {
      return makeArchiveFailure(
        'INVALID_ARCHIVE',
        `条目 "${entryName}" 使用了不支持的压缩方法 ${method}（仅支持 store/deflate）。`,
        { entryName, method }
      )
    }

    // Zip-bomb declared size & ratio checks
    if (uncompressedSize > limits.maxEntryBytes) {
      return makeArchiveFailure(
        'ZIP_BOMB_DETECTED',
        `条目 "${entryName}" 解压体积 ${uncompressedSize} 字节超出单文件上限 ${limits.maxEntryBytes} 字节。`,
        { entryName, uncompressedSize, maxEntryBytes: limits.maxEntryBytes }
      )
    }
    declaredTotalUncompressed += uncompressedSize
    if (declaredTotalUncompressed > limits.maxTotalUncompressedBytes) {
      return makeArchiveFailure(
        'ZIP_BOMB_DETECTED',
        `归档总解压体积超出上限 ${limits.maxTotalUncompressedBytes} 字节（32 MiB）。`,
        { declaredTotalUncompressed, maxTotalUncompressedBytes: limits.maxTotalUncompressedBytes }
      )
    }
    if (uncompressedSize > 0) {
      const ratio = uncompressedSize / Math.max(1, compressedSize)
      if (ratio > limits.maxCompressionRatio) {
        return makeArchiveFailure(
          'ZIP_BOMB_DETECTED',
          `条目 "${entryName}" 压缩比 ${ratio.toFixed(1)}:1 超出安全上限 ${limits.maxCompressionRatio}:1。`,
          { entryName, ratio, maxCompressionRatio: limits.maxCompressionRatio }
        )
      }
    }

    entries.push({
      entryName,
      flags,
      method,
      expectedCrc32,
      compressedSize,
      uncompressedSize,
      localHeaderOffset
    })
    cursor = nameEnd + extraLen + commentLen
  }

  // Pass 2: Extract entries with bounded inflateRawSync and actual byte/ratio/CRC-32 verification
  const extracted = new Map()
  let actualTotalUncompressed = 0

  for (const entry of entries) {
    if (entry.entryName.endsWith('/')) continue
    const lfh = entry.localHeaderOffset
    if (lfh + 30 > buf.byteLength || readU32LE(buf, lfh) !== LFH_SIG) {
      return makeArchiveFailure(
        'INVALID_ARCHIVE',
        `条目 "${entry.entryName}" 的本地文件头签名损坏。`,
        { entryName: entry.entryName }
      )
    }
    const lfhFlags = readU16LE(buf, lfh + 6)
    const lfhCrc32 = readU32LE(buf, lfh + 14)
    const lfhNameLen = readU16LE(buf, lfh + 26)
    const lfhExtraLen = readU16LE(buf, lfh + 28)
    const lfhNameEnd = lfh + 30 + lfhNameLen
    if (lfhNameEnd + lfhExtraLen > buf.byteLength) {
      return makeArchiveFailure('INVALID_ARCHIVE', 'ZIP 本地文件头越界。')
    }
    const lfhName = buf.subarray(lfh + 30, lfhNameEnd).toString('utf8')
    const lfhNameCheck = assertStrictDotLottieEntryName(lfhName)
    if (!lfhNameCheck.ok) return lfhNameCheck
    if (lfhName !== entry.entryName) {
      return makeArchiveFailure(
        'UNSAFE_ARCHIVE_ENTRY',
        `ZIP 本地文件头名称 "${lfhName}" 与中央目录 "${entry.entryName}" 不一致，已拦截。`,
        { lfhName, cdName: entry.entryName }
      )
    }

    const dataStart = lfhNameEnd + lfhExtraLen
    const dataEnd = dataStart + entry.compressedSize
    if (dataEnd > buf.byteLength) {
      return makeArchiveFailure('INVALID_ARCHIVE', `条目 "${entry.entryName}" 压缩数据区越界。`)
    }
    const rawSlice = buf.subarray(dataStart, dataEnd)

    let outBuf
    if (entry.method === 0) {
      outBuf = rawSlice
    } else {
      const remainingBudget = limits.maxTotalUncompressedBytes - actualTotalUncompressed
      const cap = Math.min(limits.maxEntryBytes, remainingBudget)
      if (cap < 0) {
        return makeArchiveFailure(
          'ZIP_BOMB_DETECTED',
          `归档实际解压总大小超出上限 ${limits.maxTotalUncompressedBytes} 字节。`
        )
      }
      try {
        outBuf = zlib.inflateRawSync(rawSlice, { maxOutputLength: cap })
      } catch (err) {
        if (err && (err.code === 'ERR_BUFFER_TOO_LARGE' || /maxOutputLength/i.test(String(err.message)))) {
          return makeArchiveFailure(
            'ZIP_BOMB_DETECTED',
            `条目 "${entry.entryName}" 实际解压大小超出安全上限（防 Zip Bomb 拦截）。`,
            { entryName: entry.entryName }
          )
        }
        return makeArchiveFailure(
          'INVALID_ARCHIVE',
          `条目 "${entry.entryName}" deflate 解压失败：${err instanceof Error ? err.message : String(err)}`
        )
      }
    }

    if (outBuf.byteLength > limits.maxEntryBytes) {
      return makeArchiveFailure(
        'ZIP_BOMB_DETECTED',
        `条目 "${entry.entryName}" 实际解压大小 ${outBuf.byteLength} 字节超出上限。`,
        { entryName: entry.entryName, bytes: outBuf.byteLength }
      )
    }
    actualTotalUncompressed += outBuf.byteLength
    if (actualTotalUncompressed > limits.maxTotalUncompressedBytes) {
      return makeArchiveFailure(
        'ZIP_BOMB_DETECTED',
        `归档实际总解压大小 ${actualTotalUncompressed} 字节超出上限 ${limits.maxTotalUncompressedBytes} 字节。`
      )
    }
    if (outBuf.byteLength > 0) {
      const actualRatio = outBuf.byteLength / Math.max(1, entry.compressedSize)
      if (actualRatio > limits.maxCompressionRatio) {
        return makeArchiveFailure(
          'ZIP_BOMB_DETECTED',
          `条目 "${entry.entryName}" 实际压缩比 ${actualRatio.toFixed(1)}:1 超出上限 ${limits.maxCompressionRatio}:1。`,
          { entryName: entry.entryName, actualRatio }
        )
      }
    }

    // P2-3: Verify actual uncompressed size & CRC-32 checksum integrity
    if (outBuf.byteLength !== entry.uncompressedSize) {
      return makeArchiveFailure(
        'INVALID_ARCHIVE',
        `条目 "${entry.entryName}" 解压后字节数 (${outBuf.byteLength}) 与中央目录声明 (${entry.uncompressedSize}) 不一致。`,
        { entryName: entry.entryName, actualBytes: outBuf.byteLength, declaredBytes: entry.uncompressedSize }
      )
    }
    const actualCrc32 = computeCrc32(outBuf)
    if (actualCrc32 !== entry.expectedCrc32) {
      return makeArchiveFailure(
        'INVALID_ARCHIVE',
        `条目 "${entry.entryName}" CRC-32 校验失败（归档数据已损坏或被篡改）。`,
        { entryName: entry.entryName, expectedCrc32: entry.expectedCrc32, actualCrc32 }
      )
    }
    if ((lfhFlags & 0x08) === 0 && (entry.flags & 0x08) === 0 && lfhCrc32 !== actualCrc32) {
      return makeArchiveFailure(
        'INVALID_ARCHIVE',
        `条目 "${entry.entryName}" 本地文件头 CRC-32 校验不一致。`,
        { entryName: entry.entryName, lfhCrc32, actualCrc32 }
      )
    }

    if (extracted.has(entry.entryName)) {
      return makeArchiveFailure(
        'UNSAFE_ARCHIVE_ENTRY',
        `DotLottie 安全守卫已拦截重复 ZIP 条目 "${entry.entryName}"。`,
        { entryName: entry.entryName }
      )
    }
    extracted.set(entry.entryName, outBuf)
  }

  // Parse manifest.json strictly (rejecting reserved prototype keys + non-local URLs)
  const manifestBuf = extracted.get('manifest.json')
  if (!manifestBuf) {
    return makeArchiveFailure('INVALID_ARCHIVE', '.lottie 归档缺少 manifest.json。')
  }
  const manifestParsed = parseJsonRejectingReservedKeys(
    manifestBuf.toString('utf8'),
    'INVALID_ARCHIVE',
    '.lottie manifest.json'
  )
  if (!manifestParsed.ok) return manifestParsed
  const manifest = manifestParsed.value
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest) || !Array.isArray(manifest.animations) || manifest.animations.length === 0) {
    return makeArchiveFailure('INVALID_ARCHIVE', '.lottie manifest.json 必须包含非空 animations 数组。')
  }
  const manifestOfflineErr = assertOfflineSafeLottieTree(manifest, 'manifest')
  if (manifestOfflineErr) return manifestOfflineErr

  // Build null-prototype / Map lookup for animations to avoid prototype key collisions
  const animationMetaById = new Map()
  for (const item of manifest.animations) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    if (typeof item.id !== 'string' || !item.id.trim()) continue
    const cleanId = item.id.trim()
    const idCheck = assertStrictDotLottieEntryName(cleanId)
    if (!idCheck.ok) return idCheck
    if (!animationMetaById.has(cleanId)) {
      animationMetaById.set(cleanId, item)
    }
  }
  if (animationMetaById.size === 0) {
    return makeArchiveFailure('INVALID_ARCHIVE', '.lottie manifest.json 中未找到有效 animation id。')
  }

  const requestedAnimId =
    typeof options.animationId === 'string' && options.animationId.trim()
      ? options.animationId.trim()
      : null
  const activeId =
    (requestedAnimId && animationMetaById.has(requestedAnimId) && requestedAnimId) ||
    (typeof manifest.activeAnimationId === 'string' &&
      animationMetaById.has(manifest.activeAnimationId) &&
      manifest.activeAnimationId) ||
    Array.from(animationMetaById.keys())[0]

  const animIdCheck = assertStrictDotLottieEntryName(`animations/${activeId}.json`)
  if (!animIdCheck.ok) return animIdCheck

  const animBuf =
    extracted.get(`animations/${activeId}.json`) ?? extracted.get(`a/${activeId}.json`)
  if (!animBuf) {
    return makeArchiveFailure(
      'INVALID_ARCHIVE',
      `.lottie 归档缺少动画文件 animations/${activeId}.json（或 a/${activeId}.json）。`
    )
  }

  const animParsed = parseJsonRejectingReservedKeys(
    animBuf.toString('utf8'),
    'INVALID_LOTTIE_JSON',
    `.lottie 内部动画 animations/${activeId}.json`
  )
  if (!animParsed.ok) return animParsed

  const validation = validateLottieDocumentStrict(animParsed.value, {
    allowExternalSourceRef: Boolean(options.allowExternalSourceRef)
  })
  if (!validation.ok) return validation

  // R2-P1-P4: Extract & validate embedded raster image assets (images/*.png, i/*.png, jpeg, webp, gif)
  const embeddedAssets = {}
  let totalEmbeddedAssetBytes = 0
  const sortedEntries = Array.from(extracted.entries()).sort(([a], [b]) => a.localeCompare(b))
  for (const [entryName, entryBuf] of sortedEntries) {
    if (!/^(?:images|i)\//i.test(entryName)) continue
    const lowerName = entryName.toLowerCase()
    let mimeType = null
    if (lowerName.endsWith('.png')) {
      const isPng =
        entryBuf.byteLength >= 8 &&
        entryBuf[0] === 0x89 &&
        entryBuf[1] === 0x50 &&
        entryBuf[2] === 0x4e &&
        entryBuf[3] === 0x47 &&
        entryBuf[4] === 0x0d &&
        entryBuf[5] === 0x0a &&
        entryBuf[6] === 0x1a &&
        entryBuf[7] === 0x0a
      if (!isPng) {
        return makeArchiveFailure(
          'UNSAFE_LOTTIE_ASSET',
          `DotLottie 内嵌图片条目 "${entryName}" PNG 文件头校验失败，已安全拦截。`,
          { entryName }
        )
      }
      mimeType = 'image/png'
    } else if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) {
      const isJpeg =
        entryBuf.byteLength >= 3 &&
        entryBuf[0] === 0xff &&
        entryBuf[1] === 0xd8 &&
        entryBuf[2] === 0xff
      if (!isJpeg) {
        return makeArchiveFailure(
          'UNSAFE_LOTTIE_ASSET',
          `DotLottie 内嵌图片条目 "${entryName}" JPEG 文件头校验失败，已安全拦截。`,
          { entryName }
        )
      }
      mimeType = 'image/jpeg'
    } else if (lowerName.endsWith('.webp')) {
      const isWebp =
        entryBuf.byteLength >= 12 &&
        entryBuf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        entryBuf.subarray(8, 12).toString('ascii') === 'WEBP'
      if (!isWebp) {
        return makeArchiveFailure(
          'UNSAFE_LOTTIE_ASSET',
          `DotLottie 内嵌图片条目 "${entryName}" WebP 文件头校验失败，已安全拦截。`,
          { entryName }
        )
      }
      mimeType = 'image/webp'
    } else if (lowerName.endsWith('.gif')) {
      const header = entryBuf.byteLength >= 6 ? entryBuf.subarray(0, 6).toString('ascii') : ''
      if (header !== 'GIF87a' && header !== 'GIF89a') {
        return makeArchiveFailure(
          'UNSAFE_LOTTIE_ASSET',
          `DotLottie 内嵌图片条目 "${entryName}" GIF 文件头校验失败，已安全拦截。`,
          { entryName }
        )
      }
      mimeType = 'image/gif'
    } else {
      return makeArchiveFailure(
        'UNSAFE_LOTTIE_ASSET',
        `DotLottie 内嵌资源条目 "${entryName}" 使用了不被允许的文件格式（仅支持 PNG/JPEG/WebP/GIF 光栅图像）。`,
        { entryName }
      )
    }

    totalEmbeddedAssetBytes += entryBuf.byteLength
    embeddedAssets[entryName] = {
      mimeType,
      base64: entryBuf.toString('base64'),
      byteLength: entryBuf.byteLength,
      sha256: crypto.createHash('sha256').update(entryBuf).digest('hex')
    }
  }

  const totalInlineBytes = (validation.serializedBytes ?? animBuf.byteLength) + totalEmbeddedAssetBytes
  if (totalInlineBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES && !options.allowExternalSourceRef) {
    return makeArchiveFailure(
      'PAYLOAD_TOO_LARGE',
      `.lottie 内联动画与内嵌资源总体积 ${totalInlineBytes} 字节超出 2 MiB（${MAX_INLINE_LOTTIE_PAYLOAD_BYTES} 字节）上限，请将文件保存至工作区内并通过 templatePath（workspace-relative sourceRef）传入。`,
      {
        bytes: totalInlineBytes,
        maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
        recommendedField: 'templatePath'
      }
    )
  }

  const hasEmbeddedAssets = Object.keys(embeddedAssets).length > 0
  const includeEmbeddedAssets =
    hasEmbeddedAssets && totalInlineBytes <= MAX_INLINE_LOTTIE_PAYLOAD_BYTES

  const sanitizedManifest = {
    version: typeof manifest.version === 'string' ? manifest.version : '1.0',
    activeAnimationId: activeId,
    animations: Array.from(animationMetaById.entries()).map(([id, entry]) => ({
      id,
      ...(typeof entry.speed === 'number' && Number.isFinite(entry.speed) ? { speed: entry.speed } : {}),
      ...(typeof entry.loop === 'boolean' ? { loop: entry.loop } : {})
    }))
  }

  return {
    ok: true,
    format: 'dotlottie_zip',
    activeAnimationId: activeId,
    archiveEntries: Array.from(extracted.keys()).sort(),
    manifest: sanitizedManifest,
    lottieDocument: validation.document,
    ...(includeEmbeddedAssets ? { embeddedAssets } : {}),
    summary: validation.summary
  }
}
