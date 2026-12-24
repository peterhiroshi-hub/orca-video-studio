// Node-side Dual-Carrier Runtime for Orca Video Studio (`Standard PRD v1.4` §4.8, TC-25 & TC-26).
// Shared by `src/mcp-server.mjs` and `src/worker.ts`.
//
// Security & Reliability Invariants:
// - Atomic sibling temp-file + `fs.renameSync` for `~/.orca/video-studio/active-session.json` & `studio-bots.json`
// - Corrupt JSON auto-recovery (`*.bak` backup + clean fallback)
// - Read-only discovery: bounded concurrency, successful probes cached for 2s, hard CLI deadlines.
// - ZERO silent bot creation: `proposeNewStudioBot()` and `provisionTeamFromTemplate()` return honest
//   `bot_chat_handoff` payloads (`cardPoppedInOrca: false`, ZERO `--offer` spawns outside bot chat)
//   and NEVER write to `~/.orca/bots/`!

import { execFile, spawn } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { parseOrcaCreatorTurn } from './editor/vendor/core-schema.js'
import {
  buildActiveSessionPointerFromState,
  classifyStudioBotLinkState,
  createBuiltinLocalPerspectiveBots,
  EXECUTION_PERMISSION_MODES
} from './wave3-bridge-core.mjs'
import { appendRenderedClipToBridgeTracks, appendRenderedClipToCoreTracks } from './rendered-clip-project.mjs'

export const ACTIVE_SESSION_FILENAME = 'active-session.json'
export const ACTIVE_STUDIO_SESSION_FILENAME = 'active-studio-session.json'
export const STUDIO_BOTS_REGISTRY_FILENAME = 'studio-bots.json'
export const LIVE_MCP_EVENTS_FILENAME = 'live-mcp-events.jsonl'
export const MAX_LIVE_MCP_EVENT_LOG_BYTES = 1024 * 1024
export const MAX_LIVE_MCP_EVENTS_RING = 200
export const ORCA_PLUGIN_KEY = 'peterhiroshi-hub.video-studio'
export const EDITOR_OPEN_CLI_TIMEOUT_MS = 8000
export const MAX_LOCAL_BOT_FILE_BYTES = 64 * 1024
const MAX_STATE_POINTER_FILE_BYTES = 1024 * 1024
export const MAX_DISCOVERY_BUDGET_MS = 3000
export const MAX_BOT_TOOLS_CONCURRENCY = 3
export const PER_BOT_TOOLS_TIMEOUT_MS = 2500
export const BOT_DISCOVERY_CACHE_TTL_MS = 2000
export const MAX_NATIVE_GROUP_PROBE_TIMEOUT_MS = 2500
export const DEFAULT_TEAM_MODE_CACHE_TTL_MS = 5000
export const MAX_CLIPBOARD_TEXT_LENGTH = 65536
export const CLIPBOARD_WRITE_TIMEOUT_MS = 2000
export const MAX_BOT_CHATS_CONCURRENCY = 4
export const PER_BOT_CHATS_TIMEOUT_MS = 2500
export const MAX_GROUP_DISCOVERY_BUDGET_MS = 6000

export const BANNED_TEAM_JARGON_TOKENS = Object.freeze([
  '--offer',
  'Mode A',
  'Mode B',
  '安全桥接',
  '无 SQLite 直写',
  'SQLite',
  '~/.orca/bots/',
  'safe_bridge_guided',
  'native_host_cli'
])

export const PLUGIN_TEAM_CREATION_HANDOFF_HINT_ZH =
  '已复制！请粘贴发送给左侧任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡'

const MAX_STDOUT_BYTES = 256 * 1024
const SAFE_BOT_ID_REGEX = /^[A-Za-z0-9._-]{1,80}$/
const CONTROL_CHAR_PATTERN = /[\u0000-\u001f\u007f]/
const SHELL_METACHAR_PATTERN = /[;|&$`<>(){}[\]!*?~"']/
const PATH_SEP_OR_TRAVERSAL_PATTERN = /[/\\]|\.\./
const MAX_CLI_BOT_REF_LENGTH = 128
const MAX_TEAM_GROUP_NAME_LENGTH = 128
const FORBIDDEN_TEAM_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const FORBIDDEN_CREDENTIAL_KEY_PATTERN =
  /(?:^|[_-])(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|secret|password|private[_-]?key)(?:$|[_-])/i
const FORBIDDEN_CREDENTIAL_VALUE_PATTERN =
  /\bBearer\s+[A-Za-z0-9._-]{12,}|\bsk-[A-Za-z0-9_-]{16,}|\bgh[pous]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|\bAKIA[0-9A-Z]{16}\b|\bfal_[A-Za-z0-9._:-]{4,}/i
const ALLOWED_PROJECT_EXTENSIONS = ['.ovs.json', '.ovs', '.otio']
const VIDEO_STUDIO_ROLE_MARKERS_PATTERN =
  /<!--\s*ovs-capable\s*-->|videostudio|video\s*studio|orca\s*video\s*studio|video-studio-core|orca-video-studio|视频工作台|分镜|剪辑|调色|成片/i
const VIDEO_STUDIO_TEXT_MARKER_REGEX =
  /videostudio|video[\s_-]*studio|orca\s*video\s*studio|video-studio-core|orca-video-studio|\bovs-|视频工作台|分镜|剪辑|调色|成片/i
const SOUL_CAPABILITY_MARKER_REGEX = VIDEO_STUDIO_ROLE_MARKERS_PATTERN
const discoveryCache = new Map()

export const INVALID_CLI_BOT_REF_PATH_MSG_ZH =
  '拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）'

export class StateStoreSecurityError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'StateStoreSecurityError'
    this.code = code
    this.statusCode = 403
  }
}

export class TeamProvisioningError extends Error {
  constructor({ statusCode = 400, code = 'PROVISIONING_FAILED', messageZh, details } = {}) {
    const safeMsg = typeof messageZh === 'string' && messageZh.trim() ? messageZh.trim() : code
    super(`${code}: ${safeMsg}`)
    this.name = 'TeamProvisioningError'
    this.statusCode = statusCode
    this.code = code
    this.messageZh = safeMsg
    if (details !== undefined) {
      this.details = details
    }
  }
}

/**
 * Strictly validates an Orca CLI bot reference or bot display name (`#654` P2 + OVS-25).
 * Rejects non-strings, empty/whitespace, >128 chars, control chars, `/`, `\`, `..`,
 * leading `-`, and shell metacharacters with structured `400 INVALID_CLI_BOT_REF`.
 */
export function sanitizeSafeCliBotRef(raw) {
  if (typeof raw !== 'string') {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: '拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。'
    }
  }
  if (CONTROL_CHAR_PATTERN.test(raw)) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: '拒绝非法的 Bot 引用参数：不允许包含控制字符或换行符。'
    }
  }
  const trimmed = raw.trim()
  if (trimmed.length === 0) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: '拒绝非法的 Bot 引用参数：不允许为空或仅包含空白字符。'
    }
  }
  if (trimmed.length > MAX_CLI_BOT_REF_LENGTH) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${MAX_CLI_BOT_REF_LENGTH} 个字符。`
    }
  }
  if (PATH_SEP_OR_TRAVERSAL_PATTERN.test(trimmed)) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: INVALID_CLI_BOT_REF_PATH_MSG_ZH
    }
  }
  if (trimmed.startsWith('-')) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
    }
  }
  if (SHELL_METACHAR_PATTERN.test(trimmed)) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: '拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。'
    }
  }
  return { ok: true, value: trimmed }
}

export function assertSafeCliBotRef(raw) {
  const checked = sanitizeSafeCliBotRef(raw)
  if (!checked.ok) {
    throw new TeamProvisioningError({
      statusCode: checked.statusCode,
      code: checked.code,
      messageZh: checked.messageZh
    })
  }
  return checked.value
}

export function assertSafeWorktreeSelector(raw) {
  if (typeof raw !== 'string') {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: '拒绝非法的 Worktree 绑定参数：必须为非空文本。'
    })
  }
  if (CONTROL_CHAR_PATTERN.test(raw)) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: '拒绝非法的 Worktree 绑定参数：不允许包含控制字符。'
    })
  }
  const trimmed = raw.trim()
  if (trimmed.length === 0 || trimmed.length > 200) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: '拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。'
    })
  }
  if (trimmed.startsWith('-')) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    })
  }
  if (trimmed.includes('..') || trimmed.includes('\\')) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: '拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。'
    })
  }
  if (SHELL_METACHAR_PATTERN.test(trimmed)) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_WORKTREE_SELECTOR',
      messageZh: '拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。'
    })
  }
  return trimmed
}

function assertNoCredentialsInStatePayload(value, label, depth = 0) {
  if (depth > 8 || value === null || value === undefined) return
  if (typeof value === 'string') {
    if (FORBIDDEN_CREDENTIAL_VALUE_PATTERN.test(value)) {
      throw new StateStoreSecurityError(
        'STATE_CREDENTIAL_BLOCKED',
        `STATE_CREDENTIAL_BLOCKED: refused to persist credential-like secret in ${label}`
      )
    }
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      assertNoCredentialsInStatePayload(item, label, depth + 1)
    }
    return
  }
  if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_CREDENTIAL_KEY_PATTERN.test(k)) {
        throw new StateStoreSecurityError(
          'STATE_CREDENTIAL_BLOCKED',
          `STATE_CREDENTIAL_BLOCKED: refused to persist forbidden credential field "${k}" in ${label}`
        )
      }
      assertNoCredentialsInStatePayload(v, label, depth + 1)
    }
  }
}

function normalizePathForComparison(targetPath, platform = process.platform) {
  let normalized = path.resolve(targetPath).replace(/\\/g, '/')
  if (normalized.length > 1 && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1)
  }
  if (platform === 'darwin' || platform === 'win32') {
    normalized = normalized.toLowerCase()
  }
  return normalized
}

function isStrictlyInsideDir(candidatePath, rootDir, platform = process.platform) {
  const normCandidate = normalizePathForComparison(candidatePath, platform)
  const normRoot = normalizePathForComparison(rootDir, platform)
  if (normCandidate === normRoot) return false
  const prefix = normRoot.endsWith('/') ? normRoot : `${normRoot}/`
  return normCandidate.startsWith(prefix)
}

function lstatSafeOrNull(targetPath, label) {
  try {
    return fs.lstatSync(targetPath)
  } catch (err) {
    const code = err?.code
    if (code === 'ENOENT') return null
    if (code === 'ELOOP' || code === 'ENOTDIR') {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: unsafe symlink or path component detected for ${label} ("${targetPath}"): ${code}`
      )
    }
    throw err
  }
}

export function assertSafeStateStorePaths(stateDir, targetFileName, options = {}) {
  const platform = options.platform || process.platform
  const resolvedStateDir = path.resolve(stateDir)
  if (
    typeof targetFileName !== 'string' ||
    !targetFileName ||
    targetFileName.includes('/') ||
    targetFileName.includes('\\') ||
    targetFileName.includes('\0') ||
    targetFileName === '.' ||
    targetFileName === '..'
  ) {
    throw new StateStoreSecurityError(
      'STATE_SYMLINK_BLOCKED',
      `STATE_SYMLINK_BLOCKED: invalid state store file name "${String(targetFileName)}"`
    )
  }

  const targetPath = path.join(resolvedStateDir, targetFileName)

  // When using default ~/.orca/video-studio, reject symlinked ~/.orca parent too
  if (options.checkParentOrcaDir) {
    const orcaParent = path.dirname(resolvedStateDir)
    const parentStat = lstatSafeOrNull(orcaParent, 'orcaParentDir')
    if (parentStat !== null && (parentStat.isSymbolicLink() || !parentStat.isDirectory())) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: parent directory "${orcaParent}" must be a real directory, not a symlink`
      )
    }
  }

  let stateDirStat = lstatSafeOrNull(resolvedStateDir, 'videoStudioStateDir')
  if (stateDirStat !== null) {
    if (stateDirStat.isSymbolicLink() || !stateDirStat.isDirectory()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state directory "${resolvedStateDir}" must be a real directory, not a symlink`
      )
    }
  } else if (options.createDir) {
    fs.mkdirSync(resolvedStateDir, { recursive: true, mode: 0o700 })
    stateDirStat = lstatSafeOrNull(resolvedStateDir, 'videoStudioStateDir')
    if (!stateDirStat || stateDirStat.isSymbolicLink() || !stateDirStat.isDirectory()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state directory "${resolvedStateDir}" became unsafe after creation`
      )
    }
  } else {
    return {
      stateDirExists: false,
      canonicalStateDir: null,
      targetPath
    }
  }

  const canonicalStateDir = fs.realpathSync(resolvedStateDir)
  const expectedCanonicalTarget = path.join(canonicalStateDir, targetFileName)

  const targetStat = lstatSafeOrNull(targetPath, targetFileName)
  if (targetStat !== null) {
    if (targetStat.isSymbolicLink() || !targetStat.isFile() || targetStat.nlink !== 1) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state file "${targetPath}" must be a regular non-hardlinked file`
      )
    }
    const canonicalTarget = fs.realpathSync(targetPath)
    if (
      !isStrictlyInsideDir(canonicalTarget, canonicalStateDir, platform) ||
      normalizePathForComparison(canonicalTarget, platform) !==
        normalizePathForComparison(expectedCanonicalTarget, platform)
    ) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: canonical path "${canonicalTarget}" escapes canonical state directory "${canonicalStateDir}"`
      )
    }
  }

  const validateSibling = (siblingPath, label) => {
    const resolvedSibling = path.resolve(siblingPath)
    if (
      normalizePathForComparison(path.dirname(resolvedSibling), platform) !==
      normalizePathForComparison(resolvedStateDir, platform)
    ) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: ${label} "${resolvedSibling}" must remain inside "${resolvedStateDir}"`
      )
    }
    const sStat = lstatSafeOrNull(resolvedSibling, label)
    if (sStat !== null) {
      if (sStat.isSymbolicLink() || !sStat.isFile() || sStat.nlink !== 1) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: ${label} "${resolvedSibling}" must be a regular non-hardlinked file`
        )
      }
      const canonicalSibling = fs.realpathSync(resolvedSibling)
      if (!isStrictlyInsideDir(canonicalSibling, canonicalStateDir, platform)) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: ${label} "${canonicalSibling}" escapes canonical state directory`
        )
      }
    }
  }

  if (options.tempPath) validateSibling(options.tempPath, 'stateTempPath')
  if (options.backupPath) validateSibling(options.backupPath, 'stateBackupPath')

  return {
    stateDirExists: true,
    canonicalStateDir,
    targetPath
  }
}

export function clearStudioBotsDiscoveryCache() {
  discoveryCache.clear()
}

export function resolveVideoStudioStateDir(options = {}) {
  if (typeof options.stateDir === 'string' && options.stateDir.trim()) {
    return path.resolve(options.stateDir.trim())
  }
  const envDir = (process.env.OVS_STATE_DIR || '').trim()
  if (envDir) {
    return path.resolve(envDir)
  }
  const envHome = typeof process !== 'undefined' && typeof process.env?.HOME === 'string' ? process.env.HOME.trim() : ''
  const home = options.homeDir || envHome || os.homedir()
  return path.join(home, '.orca', 'video-studio')
}

export function resolveActiveSessionFilePath(options = {}) {
  const fileName =
    options.separateLiveProjectPointer === true
      ? ACTIVE_STUDIO_SESSION_FILENAME
      : ACTIVE_SESSION_FILENAME
  return path.join(resolveVideoStudioStateDir(options), fileName)
}

export function resolveActiveStudioSessionFilePath(options = {}) {
  return path.join(resolveVideoStudioStateDir(options), ACTIVE_STUDIO_SESSION_FILENAME)
}

export function resolveStudioBotsRegistryPath(options = {}) {
  return path.join(resolveVideoStudioStateDir(options), STUDIO_BOTS_REGISTRY_FILENAME)
}

export function backupCorruptJsonFile(targetPath) {
  try {
    const stat = lstatSafeOrNull(targetPath, 'corruptTarget')
    if (!stat || stat.isSymbolicLink() || !stat.isFile() || stat.nlink !== 1) return null
    const bakPath = `${targetPath}.bak`
    const bakStat = lstatSafeOrNull(bakPath, 'corruptBackup')
    if (bakStat && (bakStat.isSymbolicLink() || !bakStat.isFile() || bakStat.nlink !== 1)) return null
    fs.renameSync(targetPath, bakPath)
    return bakPath
  } catch {
    return null
  }
}

export function validateLiveProjectSessionPointer(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  if (raw.schemaVersion !== undefined) return null
  if (typeof raw.projectId !== 'string' || !raw.projectId.trim()) return null
  if (typeof raw.filePath !== 'string' || raw.filePath.includes('\0') || !raw.filePath.trim()) {
    return null
  }
  if (typeof raw.updatedAtIso !== 'string' || !raw.updatedAtIso.trim()) return null
  return {
    projectId: raw.projectId.trim(),
    filePath: raw.filePath.trim(),
    updatedAtIso: raw.updatedAtIso.trim()
  }
}

export function validateActiveSessionPointer(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  if (raw.schemaVersion !== 1) return null
  if (
    raw.activeProjectPath !== null &&
    (typeof raw.activeProjectPath !== 'string' || !raw.activeProjectPath.trim())
  ) {
    return null
  }
  if (!Number.isSafeInteger(raw.activeProjectRevision) || raw.activeProjectRevision < 0) {
    return null
  }
  if (raw.carrier !== 'orca_custom_editor' && raw.carrier !== 'desktop_app') {
    return null
  }
  if (
    raw.defaultResponderBotId !== null &&
    (typeof raw.defaultResponderBotId !== 'string' || !raw.defaultResponderBotId.trim())
  ) {
    return null
  }
  if (!Array.isArray(raw.linkedStudioBots) || !raw.linkedStudioBots.every((b) => typeof b === 'string' && b.trim())) {
    return null
  }
  if (!EXECUTION_PERMISSION_MODES.includes(raw.permissionMode)) {
    return null
  }
  if (!Array.isArray(raw.pendingNeedsMeIds) || !raw.pendingNeedsMeIds.every((id) => typeof id === 'string' && id.trim())) {
    return null
  }
  if (typeof raw.updatedAtIso !== 'string' || !raw.updatedAtIso.trim()) {
    return null
  }
  return {
    schemaVersion: 1,
    activeProjectPath: raw.activeProjectPath,
    activeProjectRevision: raw.activeProjectRevision,
    carrier: raw.carrier,
    defaultResponderBotId: raw.defaultResponderBotId,
    linkedStudioBots: [...raw.linkedStudioBots],
    permissionMode: raw.permissionMode,
    pendingNeedsMeIds: [...raw.pendingNeedsMeIds],
    updatedAtIso: raw.updatedAtIso
  }
}

function readStateStoreFileStrict(targetFileName, options = {}) {
  const stateDir = resolveVideoStudioStateDir(options)
  const checkParentOrcaDir = !options.stateDir && !(process.env.OVS_STATE_DIR || '').trim()
  const verified = assertSafeStateStorePaths(stateDir, targetFileName, {
    createDir: false,
    checkParentOrcaDir,
    platform: options.platform
  })
  if (!verified.stateDirExists) return { raw: null, targetPath: verified.targetPath }

  const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0)
  let fd
  try {
    fd = fs.openSync(verified.targetPath, openFlags)
  } catch (err) {
    const code = err?.code
    if (code === 'ENOENT') return { raw: null, targetPath: verified.targetPath }
    if (code === 'ELOOP' || code === 'EMLINK' || code === 'ENOTDIR') {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: refused to follow symlink while opening "${verified.targetPath}" (${code})`
      )
    }
    throw err
  }

  try {
    const fdStat = fs.fstatSync(fd)
    if (!fdStat.isFile() || fdStat.nlink !== 1) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: opened descriptor for "${verified.targetPath}" is not a regular non-hardlinked file`
      )
    }
    if (fdStat.size > MAX_STATE_POINTER_FILE_BYTES) {
      return { raw: null, targetPath: verified.targetPath, oversized: true }
    }
    return { raw: fs.readFileSync(fd, 'utf8'), targetPath: verified.targetPath, oversized: false }
  } finally {
    fs.closeSync(fd)
  }
}

function writeJsonAtomic(targetPath, data, prefix, options = {}) {
  const parentDir = path.dirname(targetPath)
  const targetFileName = path.basename(targetPath)
  assertNoCredentialsInStatePayload(data, targetFileName)
  const checkParentOrcaDir = !options.stateDir && !(process.env.OVS_STATE_DIR || '').trim()
  // Reject pre-existing symlinked stateDir or target file BEFORE mkdirSync
  assertSafeStateStorePaths(parentDir, targetFileName, {
    createDir: false,
    checkParentOrcaDir,
    platform: options.platform
  })
  const verified = assertSafeStateStorePaths(parentDir, targetFileName, {
    createDir: true,
    checkParentOrcaDir,
    platform: options.platform
  })
  const tmpPath = path.join(
    parentDir,
    `${prefix}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  )
  assertSafeStateStorePaths(parentDir, targetFileName, {
    createDir: false,
    checkParentOrcaDir,
    tempPath: tmpPath,
    platform: options.platform
  })
  const writeFlags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)
  let fd
  try {
    fd = fs.openSync(tmpPath, writeFlags, 0o600)
    try {
      fs.writeFileSync(fd, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
    } finally {
      fs.closeSync(fd)
    }
    // Re-check non-symlink invariants right before atomic rename
    assertSafeStateStorePaths(parentDir, targetFileName, {
      createDir: false,
      checkParentOrcaDir,
      tempPath: tmpPath,
      platform: options.platform
    })
    fs.renameSync(tmpPath, verified.targetPath)
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // ignore cleanup error
    }
    if (err?.code === 'ELOOP' || err?.code === 'EMLINK') {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: refused symlink write on "${verified.targetPath}"`
      )
    }
    throw err
  }
}

function assertStateStoreFileNamesSafe(targetFileNames, options = {}) {
  const stateDir = resolveVideoStudioStateDir(options)
  const checkParentOrcaDir = !options.stateDir && !(process.env.OVS_STATE_DIR || '').trim()
  for (const targetFileName of targetFileNames) {
    assertSafeStateStorePaths(stateDir, targetFileName, {
      createDir: false,
      checkParentOrcaDir,
      platform: options.platform
    })
  }
}

function parseActivePointerFile(readResult, validatePrimary, validateSecondary = null) {
  if (readResult.oversized) {
    backupCorruptJsonFile(readResult.targetPath)
    return { primary: null, secondary: null }
  }
  if (readResult.raw === null) {
    return { primary: null, secondary: null }
  }
  try {
    const parsed = JSON.parse(readResult.raw)
    const primary = validatePrimary(parsed)
    if (primary) {
      return { primary, secondary: null }
    }
    if (validateSecondary) {
      const secondary = validateSecondary(parsed)
      if (secondary) {
        return { primary: null, secondary }
      }
    }
    backupCorruptJsonFile(readResult.targetPath)
    return { primary: null, secondary: null }
  } catch {
    backupCorruptJsonFile(readResult.targetPath)
    return { primary: null, secondary: null }
  }
}

function resolveWriteTargetSessionFileName(validated, options = {}) {
  if (options.separateLiveProjectPointer === true) {
    return ACTIVE_STUDIO_SESSION_FILENAME
  }
  if (options.separateLiveProjectPointer === false) {
    return ACTIVE_SESSION_FILENAME
  }
  if (validated.carrier !== 'desktop_app') {
    return ACTIVE_SESSION_FILENAME
  }

  assertStateStoreFileNamesSafe(
    [ACTIVE_SESSION_FILENAME, ACTIVE_STUDIO_SESSION_FILENAME],
    options
  )
  const studioRead = readStateStoreFileStrict(ACTIVE_STUDIO_SESSION_FILENAME, options)
  const activeRead = readStateStoreFileStrict(ACTIVE_SESSION_FILENAME, options)

  if (studioRead.raw !== null) {
    return ACTIVE_STUDIO_SESSION_FILENAME
  }
  if (activeRead.raw !== null) {
    try {
      const parsedActive = JSON.parse(activeRead.raw)
      if (validateLiveProjectSessionPointer(parsedActive)) {
        return ACTIVE_STUDIO_SESSION_FILENAME
      }
    } catch {
      // Ignore corrupt JSON when choosing write target; caller overwrites active-session.json
    }
  }
  return ACTIVE_SESSION_FILENAME
}

export function writeActiveStudioSessionPointer(rawPointer, options = {}) {
  const startedAt = Date.now()
  const validated = validateActiveSessionPointer(rawPointer)
  if (!validated) {
    throw new Error('Invalid ActiveStudioSessionPointer payload.')
  }
  const targetFileName = resolveWriteTargetSessionFileName(validated, options)
  const targetPath = path.join(resolveVideoStudioStateDir(options), targetFileName)
  writeJsonAtomic(targetPath, validated, targetFileName, options)
  return {
    pointer: validated,
    filePath: targetPath,
    writeDurationMs: Date.now() - startedAt
  }
}

export function readActiveStudioSessionPointer(options = {}) {
  if (options.separateLiveProjectPointer === true) {
    const studioRead = readStateStoreFileStrict(ACTIVE_STUDIO_SESSION_FILENAME, options)
    return parseActivePointerFile(studioRead, validateActiveSessionPointer).primary
  }

  assertStateStoreFileNamesSafe(
    [ACTIVE_SESSION_FILENAME, ACTIVE_STUDIO_SESSION_FILENAME],
    options
  )
  const activeRead = readStateStoreFileStrict(ACTIVE_SESSION_FILENAME, options)
  const studioRead = readStateStoreFileStrict(ACTIVE_STUDIO_SESSION_FILENAME, options)

  const { primary: activeSchemaV1, secondary: livePointer } = parseActivePointerFile(
    activeRead,
    validateActiveSessionPointer,
    validateLiveProjectSessionPointer
  )
  const { primary: studioMetadata } = parseActivePointerFile(
    studioRead,
    validateActiveSessionPointer
  )

  if (studioMetadata && livePointer) {
    const liveTs = Date.parse(livePointer.updatedAtIso)
    const metaTs = Date.parse(studioMetadata.updatedAtIso)
    const isDifferentProject = livePointer.filePath !== studioMetadata.activeProjectPath
    const shouldAdoptLive =
      !studioMetadata.activeProjectPath ||
      (isDifferentProject &&
        Number.isFinite(liveTs) &&
        (!Number.isFinite(metaTs) || liveTs >= metaTs))

    return {
      ...studioMetadata,
      carrier: 'desktop_app',
      ...(shouldAdoptLive
        ? {
            activeProjectPath: livePointer.filePath,
            updatedAtIso: livePointer.updatedAtIso,
            activeProjectRevision: isDifferentProject ? 0 : studioMetadata.activeProjectRevision
          }
        : {})
    }
  }

  if (studioMetadata && activeSchemaV1) {
    const studioTs = Date.parse(studioMetadata.updatedAtIso)
    const activeTs = Date.parse(activeSchemaV1.updatedAtIso)
    if (Number.isFinite(studioTs) && (!Number.isFinite(activeTs) || studioTs > activeTs)) {
      return studioMetadata
    }
    return activeSchemaV1
  }

  if (studioMetadata) {
    return studioMetadata
  }

  if (livePointer) {
    return {
      schemaVersion: 1,
      activeProjectPath: livePointer.filePath,
      activeProjectRevision: 0,
      carrier: 'desktop_app',
      defaultResponderBotId: null,
      linkedStudioBots: [],
      permissionMode: EXECUTION_PERMISSION_MODES[0],
      pendingNeedsMeIds: [],
      updatedAtIso: livePointer.updatedAtIso
    }
  }

  if (activeSchemaV1) {
    return activeSchemaV1
  }

  return null
}

export function syncActiveSessionFromState(state, options = {}) {
  const pointer = buildActiveSessionPointerFromState(state, {
    activeProjectPath: options.activeProjectPath,
    carrier: options.carrier ?? 'orca_custom_editor',
    defaultResponderBotId: options.defaultResponderBotId,
    linkedStudioBots: options.linkedStudioBots,
    permissionMode: options.permissionMode,
    pendingNeedsMeIds: options.pendingNeedsMeIds,
    nowIso: options.nowIso
  })
  return writeActiveStudioSessionPointer(pointer, options)
}

function assertSafeBotId(rawBotId) {
  const checked = assertSafeCliBotRef(rawBotId)
  if (checked.startsWith('.') || !SAFE_BOT_ID_REGEX.test(checked)) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: `拒绝非法的 Bot 标识符："${checked}"。`
    })
  }
  return checked
}

export function readStudioBotsRegistrySafe(options = {}) {
  const empty = {
    schemaVersion: 1,
    linkedBotIds: [],
    projectBindings: {},
    defaultResponderByProject: {},
    groupLabelByProject: {},
    displayNameByBotId: {}
  }
  const { raw, targetPath: registryPath, oversized } = readStateStoreFileStrict(STUDIO_BOTS_REGISTRY_FILENAME, options)
  if (oversized) {
    backupCorruptJsonFile(registryPath)
    return empty
  }
  if (raw === null) return empty
  try {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return {
        // Core shares this file; retain fields that the Plugin does not interpret.
        ...parsed,
        schemaVersion: 1,
        linkedBotIds: Array.isArray(parsed.linkedBotIds)
          ? parsed.linkedBotIds.filter((x) => typeof x === 'string' && x.trim())
          : [],
        projectBindings:
          parsed.projectBindings && typeof parsed.projectBindings === 'object' && !Array.isArray(parsed.projectBindings)
            ? parsed.projectBindings
            : {},
        defaultResponderByProject:
          parsed.defaultResponderByProject &&
          typeof parsed.defaultResponderByProject === 'object' &&
          !Array.isArray(parsed.defaultResponderByProject)
            ? parsed.defaultResponderByProject
            : {},
        groupLabelByProject:
          parsed.groupLabelByProject &&
          typeof parsed.groupLabelByProject === 'object' &&
          !Array.isArray(parsed.groupLabelByProject)
            ? parsed.groupLabelByProject
            : {},
        displayNameByBotId:
          parsed.displayNameByBotId &&
          typeof parsed.displayNameByBotId === 'object' &&
          !Array.isArray(parsed.displayNameByBotId)
            ? parsed.displayNameByBotId
            : {}
      }
    }
    backupCorruptJsonFile(registryPath)
    return empty
  } catch (err) {
    if (err instanceof StateStoreSecurityError) throw err
    backupCorruptJsonFile(registryPath)
    return empty
  }
}

function isExecutableFile(targetPath) {
  try {
    const stat = fs.statSync(targetPath)
    if (!stat.isFile()) return false
    fs.accessSync(targetPath, fs.constants.X_OK)
    return true
  } catch {
    return false
  }
}

function execFileWithHardKill(file, args, timeoutMs) {
  if (timeoutMs <= 0) return Promise.resolve(null)
  return new Promise((resolve) => {
    let settled = false
    let stdout = ''
    const finish = (val) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(val)
    }

    let child
    try {
      child = spawn(file, [...args], {
        shell: false,
        stdio: ['ignore', 'pipe', 'pipe']
      })
    } catch {
      resolve(null)
      return
    }

    const timer = setTimeout(() => {
      try {
        child.kill('SIGKILL')
      } catch {
        // ignore if already exited
      }
      finish(null)
    }, timeoutMs)

    child.stdout?.on('data', (chunk) => {
      if (stdout.length < MAX_STDOUT_BYTES) {
        const text = typeof chunk === 'string' ? chunk : chunk.toString('utf8')
        stdout += text.slice(0, MAX_STDOUT_BYTES - stdout.length)
      }
    })

    child.once('error', () => finish(null))
    child.once('close', (code) => finish(code === 0 ? stdout : null))
  })
}

function withBudgetDeadline(work, remainingMs, fallback) {
  const left = remainingMs()
  if (left <= 0) return Promise.resolve(fallback)
  return new Promise((resolve) => {
    let settled = false
    const timer = setTimeout(() => {
      if (settled) return
      settled = true
      resolve(fallback)
    }, left)
    work
      .then((val) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        resolve(val)
      })
      .catch(() => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        resolve(fallback)
      })
  })
}

async function resolveOrcaCliPath(options, remainingMs) {
  if (options.cliPath) return options.cliPath
  const envCli = (process.env.OVS_ORCA_CLI_PATH || '').trim()
  if (envCli && isExecutableFile(envCli)) return envCli

  const home = options.homeDir || os.homedir()
  const candidates = options.cliCandidates || [
    '/Applications/Orca.app/Contents/Resources/bin/orca',
    '/usr/local/bin/orca',
    '/opt/homebrew/bin/orca',
    path.join(home, '.local', 'bin', 'orca')
  ]
  for (const c of candidates) {
    if (c && isExecutableFile(c)) return c
  }
  const left = remainingMs()
  if (left <= 20) return null
  const whichBin =
    process.platform === 'darwin' && fs.existsSync('/usr/bin/which') ? '/usr/bin/which' : 'which'
  const out = await execFileWithHardKill(whichBin, ['orca'], Math.min(250, left))
  if (!out) return null
  const found = out
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length > 0 && isExecutableFile(l))
  return found || null
}

export function parseBotListJson(stdout) {
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    return []
  }
  const items = []
  if (Array.isArray(parsed)) {
    for (const raw of parsed) {
      items.push({ raw, fallbackServer: undefined })
    }
  } else if (parsed && typeof parsed === 'object') {
    if (parsed.result && typeof parsed.result === 'object') {
      if (Array.isArray(parsed.result.bots)) {
        for (const raw of parsed.result.bots) {
          items.push({ raw, fallbackServer: undefined })
        }
      }
      if (Array.isArray(parsed.result.clients)) {
        for (const client of parsed.result.clients) {
          if (!client || typeof client !== 'object') continue
          const clientName =
            typeof client.name === 'string' && client.name.trim() ? client.name.trim() : undefined
          const clientOn =
            (typeof client.onClient === 'string' && client.onClient.trim()
              ? client.onClient.trim()
              : undefined) ||
            (typeof client.on === 'string' && client.on.trim() ? client.on.trim() : undefined)
          const fallbackServer =
            clientName || clientOn
              ? {
                  ...(clientName !== undefined ? { name: clientName } : {}),
                  ...(clientOn !== undefined ? { on: clientOn } : {})
                }
              : undefined
          if (Array.isArray(client.bots)) {
            for (const raw of client.bots) {
              items.push({ raw, fallbackServer })
            }
          }
        }
      }
    } else if (Array.isArray(parsed.bots)) {
      for (const raw of parsed.bots) {
        items.push({ raw, fallbackServer: undefined })
      }
    }
  }
  const bots = []
  const seenBotIds = new Set()
  for (const { raw, fallbackServer } of items) {
    if (!raw || typeof raw !== 'object') continue
    const rawId =
      typeof raw.botId === 'string'
        ? raw.botId
        : typeof raw.id === 'string'
          ? raw.id
          : typeof raw.name === 'string'
            ? raw.name
            : ''
    const trimmedId = rawId.trim()
    if (
      !trimmedId ||
      !SAFE_BOT_ID_REGEX.test(trimmedId) ||
      trimmedId.startsWith('-') ||
      trimmedId.includes('..') ||
      seenBotIds.has(trimmedId)
    ) {
      continue
    }
    seenBotIds.add(trimmedId)
    const rawName = typeof raw.name === 'string' ? raw.name.trim() : ''
    const displayName =
      (typeof raw.displayName === 'string' && raw.displayName.trim()) ||
      rawName ||
      (typeof raw.title === 'string' && raw.title.trim()) ||
      trimmedId
    const rawSpecialty = typeof raw.specialty === 'string' && raw.specialty.trim() ? raw.specialty.trim() : undefined
    const rawPurpose = typeof raw.purpose === 'string' && raw.purpose.trim() ? raw.purpose.trim() : undefined
    const rawDescription =
      typeof raw.description === 'string' && raw.description.trim() ? raw.description.trim() : undefined

    let server
    let isRemoteHost = false
    let hostLabel = '本机'
    if (raw.server && typeof raw.server === 'object' && !Array.isArray(raw.server)) {
      const serverName =
        typeof raw.server.name === 'string' && raw.server.name.trim() ? raw.server.name.trim() : undefined
      const serverOn =
        typeof raw.server.on === 'string' && raw.server.on.trim() ? raw.server.on.trim() : undefined
      if (serverName || serverOn) {
        isRemoteHost = true
        hostLabel = serverName || serverOn || '远端主机'
        server = {
          ...(serverName !== undefined ? { name: serverName } : {}),
          ...(serverOn !== undefined ? { on: serverOn } : {})
        }
      }
    } else if (fallbackServer) {
      isRemoteHost = true
      hostLabel = fallbackServer.name || fallbackServer.on || '远端主机'
      server = fallbackServer
    }

    let chatsCount
    let hasHomeChat
    if (raw.chats && typeof raw.chats === 'object' && !Array.isArray(raw.chats)) {
      if (typeof raw.chats.count === 'number' && Number.isInteger(raw.chats.count) && raw.chats.count >= 0) {
        chatsCount = raw.chats.count
      }
      if (typeof raw.chats.home === 'boolean') {
        hasHomeChat = raw.chats.home
      }
    }

    bots.push({
      botId: trimmedId,
      name: rawName || displayName,
      displayName,
      agent:
        (typeof raw.agent === 'string' && raw.agent.trim()) ||
        (typeof raw.model === 'string' && raw.model.trim()) ||
        'orca-agent',
      paused: raw.paused === true || raw.status === 'paused' || raw.state === 'paused',
      specialtySummary:
        (typeof raw.specialtySummary === 'string' && raw.specialtySummary.trim()) ||
        rawSpecialty ||
        rawPurpose ||
        rawDescription ||
        'Orca 智能体成员',
      ...(rawSpecialty !== undefined ? { rawSpecialty } : {}),
      ...(rawPurpose !== undefined ? { rawPurpose } : {}),
      ...(rawDescription !== undefined ? { rawDescription } : {}),
      hostLabel,
      isRemoteHost,
      ...(server !== undefined ? { server } : {}),
      ...(server?.on !== undefined ? { serverOn: server.on } : {}),
      ...(chatsCount !== undefined ? { chatsCount } : {}),
      ...(hasHomeChat !== undefined ? { hasHomeChat } : {})
    })
  }
  return bots
}

/**
 * Parses `orca bot chats --json` stdout and strictly returns active real Orca
 * Group member chats (`id.startsWith('bot-group-member-') && closed !== true &&
 * home !== true && title.trim().length > 0`).
 */
const ORCA_GROUP_AMBIGUITY_ZH = '发现同名的 Orca 协作群成员会话，无法唯一确认所属群，请在 Orca 中核对后刷新列表。'

function chatRows(stdout) {
  if (!stdout) return []
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    return []
  }

  let items = []
  if (Array.isArray(parsed)) {
    items = parsed
  } else if (parsed && typeof parsed === 'object') {
    if (Array.isArray(parsed.result)) {
      items = parsed.result
    } else if (parsed.result && typeof parsed.result === 'object' && Array.isArray(parsed.result.chats)) {
      items = parsed.result.chats
    } else if (Array.isArray(parsed.chats)) {
      items = parsed.chats
    }
  }

  return parsed?.ok === false ? [] : items
}

export function readGroupRoute(projectId) {
  const registry = readStudioBotsRegistrySafe()
  const binding = registry.groupBindingByProject?.[projectId]
  const members = registry.projectBindings[projectId]
  if (!binding?.memberChatIdByBotId || !Array.isArray(members)) return null
  return { binding, members, names: registry.displayNameByBotId }
}

// The editor can echo a receipt, never choose a CLI session. Keep the actual
// destination in the worker and scope cached decisions to a host and member.
export function createGroupChatRouter({ getRoute = readGroupRoute, run = execFileWithHardKillJson } = {}) {
  const sessions = new Map()
  const refused = new Set()
  const receipts = new Map()
  const routeFor = (project, botId) => {
    const route = getRoute(project)
    const proxy = route?.binding.memberChatIdByBotId[botId]
    if (!route?.members.includes(botId) || !/^bot-group-member-/i.test(proxy)) {
      throw new Error('Orca group route unavailable')
    }
    const { serverOn, groupId } = route.binding
    const env = serverOn ? ['--environment', assertSafeCliBotRef(serverOn)] : []
    const signature = JSON.stringify([project, groupId, serverOn, botId, proxy])
    return { env, signature, serverOn, botName: route.names?.[botId] || botId }
  }
  const check = ({ project, botId, signature, key, chatId }) => {
    if (routeFor(project, botId).signature !== signature || sessions.get(key) !== chatId ||
        refused.has(`${key}:${chatId}`)) {
      throw new Error('Orca group route changed')
    }
  }
  const resolve = async (cli, botId, env, key) => {
    const cached = sessions.get(key)
    if (cached) return cached
    const list = await run(cli, ['bot', 'chats', ...env, '--bot', botId, '--json'], PER_BOT_CHATS_TIMEOUT_MS)
    const chats = list.exitCode === 0 ? chatRows(list.stdout).filter(c =>
      typeof c?.id === 'string' && SAFE_BOT_ID_REGEX.test(c.id) && !/^[-.]|^bot-group-member-/i.test(c.id) &&
      !c.closed && !c.groupId && !c.roomId && !c.parentSessionId && (!c.botId || c.botId === botId) &&
      !refused.has(`${key}:${c.id}`)
    ) : []
    const chat = chats.find(c => /^(?:Orca )?Video Studio\b/i.test(c.title)) ?? chats.find(c => c.home) ?? chats[0]
    if (!chat) throw new Error('该成员没有可用的 Orca 直连会话。')
    const id = assertSafeBotId(chat.id)
    sessions.set(key, id)
    return id
  }
  const dispatch = async (project, cli, botId, content) => {
    assertSafeBotId(botId)
    const { env, signature, serverOn, botName } = routeFor(project, botId)
    const key = JSON.stringify([cli, serverOn, botId])
    const turnTag = randomBytes(16).toString('hex')
    for (let attempt = 0; attempt < 2; attempt++) {
      const chatId = await resolve(cli, botId, env, key)
      const route = { project, botId, signature, key, chatId }
      check(route)
      const sessionRef = `orca_session_id:${chatId}`
      const out = await run(cli, [
        'agent', 'send', ...env, '--id', sessionRef, '--text', `[OVS-Turn:${turnTag}] ${content.replace(/\0/g, '')}`, '--json'
      ], 8000)
      let json
      try { json = JSON.parse(out.stdout) } catch { /* CLI refusals may be plain stderr. */ }
      if (out.exitCode || json?.ok !== true) {
        if (!out.timedOut && /belongs to a bot group/i.test(`${out.stderr} ${out.stdout}`)) {
          refused.add(`${key}:${chatId}`)
          if (sessions.get(key) === chatId) sessions.delete(key)
          continue
        }
        throw new Error('无法确认 Orca 发送回执。')
      }
      const result = json.result
      const requestId = assertSafeCliBotRef(result.receipt?.requestId ?? result.mutation?.requestId ?? result.requestId)
      const target = { botId, botName, chatId, sessionRef, requestId, turnTag, environment: serverOn }
      receipts.set(turnTag, { ...route, cli, env, target, expires: Date.now() + 600_000 })
      return target
    }
    throw new Error('Orca 拒绝向群成员代理会话发送。')
  }
  const send = async (project, cli, ids, content) => {
    for (const [tag, record] of receipts) if (record.expires <= Date.now()) receipts.delete(tag)
    const results = await Promise.allSettled(ids.map(id => dispatch(project, cli, id, content)))
    const dispatchedTargets = []
    const failedTargets = []
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') dispatchedTargets.push(result.value)
      else failedTargets.push({ botId: ids[i], error: result.reason.message })
    })
    return { dispatchedTargets, failedTargets }
  }
  const poll = async (project, targets) => Promise.all(targets.map(async input => {
    const record = receipts.get(input.turnTag)
    if (!record || record.project !== project || record.expires <= Date.now() ||
        record.target.requestId !== input.requestId || record.chatId !== input.chatId || record.botId !== input.botId) {
      throw new Error('Invalid Orca receipt route')
    }
    check(record)
    return pollRecord(record).catch(() => ({
      ...record.target, toolCalls: [], status: 'failed', error: '无法读取 Orca 任务回复。'
    }))
  }))
  const pollRecord = async record => {
    const { cli, env, target } = record
    const reply = { ...target, toolCalls: [] }
    const wait = await run(cli, ['agent', 'wait', ...env, target.requestId, '--timeout', '1', '--json'], 3000)
    if (wait.exitCode === 2) return { ...reply, status: 'working' }
    const status = JSON.parse(wait.stdout).result
    if (status?.status === 'timed_out') return { ...reply, status: 'working' }
    if (wait.exitCode || status?.status !== 'done' || status.outcome !== 'success') {
      return { ...reply, status: 'failed', error: 'Orca 任务未完成。' }
    }
    let entries = []
    let start = -1
    for (const limit of [30, 100, 250]) {
      check(record)
      const read = await run(cli, ['agent', 'read', ...env, target.sessionRef, '--limit', String(limit), '--json'], 3000)
      check(record)
      if (read.exitCode) {
        // Orca 1.4.309 caps history at 100. Keep the prior window, never an untagged reply.
        if (limit === 250 && /--limit can be at most 100\b/i.test(`${read.stderr} ${read.stdout}`)) break
        throw new Error('Orca history read failed')
      }
      const transcript = JSON.parse(read.stdout).result
      entries = transcript.entries
      start = entries.findLastIndex(e => e.role === 'user' && typeof e.text === 'string' &&
        parseOrcaCreatorTurn(e.text)?.turnTag === target.turnTag)
      if (start >= 0 || !(transcript.limited ?? entries.length >= limit)) break
    }
    if (start < 0) return { ...reply, status: 'failed', error: 'Orca turn missing from history' }
    let replyText
    for (const entry of entries.slice(start + 1)) {
      if (entry.role === 'user') break
      if (entry.kind === 'message' && entry.role === 'assistant' && entry.text) replyText = entry.text
    }
    if (replyText && !record.message) {
      record.message = {
        messageId: `msg_orca_${target.turnTag}`, senderType: 'bot', senderId: target.botId,
        senderName: target.botName, content: replyText, mentions: [], routedToBotIds: [target.botId],
        createdAtIso: new Date().toISOString(), sourceCarrier: 'orca-plugin'
      }
    }
    return { ...reply, status: 'done', replyText, completionChatId: target.chatId }
  }
  // Sync only verified turns. Never import unrelated private history from a
  // member's home chat or replay a completion after a rebind.
  const history = project => {
    const messages = []
    for (const record of receipts.values()) {
      if (record.project !== project || !record.message || record.expires <= Date.now()) continue
      try { check(record) } catch { continue }
      messages.push(record.message)
    }
    return messages
  }
  return { send, poll, history }
}

export function parseOrcaBotChatsJson(stdout) {
  const items = chatRows(stdout)
  const out = []
  const seenChatIds = new Set()
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue
    const { id, closed, home, title } = raw
    if (
      typeof id !== 'string' ||
      !id.startsWith('bot-group-member-') ||
      closed === true ||
      home === true ||
      typeof title !== 'string'
    ) {
      continue
    }
    const trimmedTitle = title.trim()
    if (trimmedTitle.length === 0 || seenChatIds.has(id)) {
      continue
    }
    seenChatIds.add(id)
    const nativeGroupId = (typeof raw.groupId === 'string' && raw.groupId.trim()) ||
      (typeof raw.roomId === 'string' && raw.roomId.trim())
    out.push({ chatId: id, title: trimmedTitle, ...(nativeGroupId ? { nativeGroupId } : {}) })
  }
  return out
}

function toAsciiHostSlug(hostScope) {
  if (hostScope === 'local') return 'local'
  const slug = String(hostScope || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24)
  return slug || 'remote'
}

/**
 * Reconstructs real Orca Groups strictly via public `orca bot chats --json`
 * (`shell: false`, strict `assertSafeBotId`/`assertSafeCliBotRef`, ZERO SQLite).
 */
export async function discoverRealOrcaGroups(options = {}) {
  const realBots = Array.isArray(options.bots)
    ? options.bots.filter((b) => b && b.origin === 'orca_real_bot')
    : []
  if (!options.cliPath || realBots.length === 0) {
    return []
  }

  const maxConcurrency = Math.min(
    MAX_BOT_CHATS_CONCURRENCY,
    Math.max(1, Math.round(options.maxConcurrency ?? MAX_BOT_CHATS_CONCURRENCY))
  )
  const perCallTimeoutMs = Math.min(
    PER_BOT_CHATS_TIMEOUT_MS,
    Math.max(50, Math.round(options.perCallTimeoutMs ?? PER_BOT_CHATS_TIMEOUT_MS))
  )
  const totalBudgetMs = Math.min(
    MAX_GROUP_DISCOVERY_BUDGET_MS,
    Math.max(100, Math.round(options.totalBudgetMs ?? MAX_GROUP_DISCOVERY_BUDGET_MS))
  )
  const deadline = Date.now() + totalBudgetMs
  const remainingMs = () => Math.max(0, deadline - Date.now())

  const runCli =
    options.runCliCommand ||
    ((bin, args, timeoutMs) => execFileWithHardKill(bin, args, timeoutMs))

  // Fast pre-prune: skip bots that only have a single Home Chat
  const eligibleBots = realBots.filter(
    (bot) => !(bot.chatsCount === 1 && bot.hasHomeChat === true)
  )
  const localBots = eligibleBots.filter((bot) => !bot.isRemoteHost)
  const remoteCapableBots = eligibleBots.filter(
    (bot) =>
      bot.isRemoteHost === true &&
      bot.linkState !== 'unrelated_hidden' &&
      Boolean(bot.serverOn || bot.server?.on)
  )

  const groupsByKey = new Map()

  const recordBotChats = (bot, chats) => {
    if (!Array.isArray(chats) || chats.length === 0) return
    const isRemote = bot.isRemoteHost === true
    const serverOn = isRemote ? bot.serverOn || bot.server?.on : undefined
    const hostLabel = isRemote
      ? bot.server?.name || bot.hostLabel || serverOn || '远端主机'
      : '本机'
    const hostScope = isRemote ? serverOn || hostLabel : 'local'
    const hostSlug = toAsciiHostSlug(hostScope)

    for (const chat of chats) {
      const key = JSON.stringify([hostScope, chat.nativeGroupId ?? null, chat.nativeGroupId ? null : chat.title])
      let acc = groupsByKey.get(key)
      if (!acc) {
        const hash = createHash('sha256')
          .update(key, 'utf8')
          .digest('hex')
          .slice(0, 10)
        const groupId = assertSafeCliBotRef(`orca-group-${hostSlug}-${hash}`)
        acc = {
          groupId,
          name: chat.title,
          hostLabel,
          hostScope,
          isRemoteHost: isRemote,
          ...(serverOn !== undefined ? { serverOn } : {}),
          nativeGroupId: chat.nativeGroupId,
          ambiguous: false,
          membersByBotId: new Map()
        }
        groupsByKey.set(key, acc)
      }
      const previous = acc.membersByBotId.get(bot.botId)
      if (previous && previous.groupMemberChatId !== chat.chatId) {
        acc.ambiguous = true
        previous.groupMemberChatId = undefined
      } else if (!previous) {
        acc.membersByBotId.set(bot.botId, {
          ...mapBotRecordToGroupMember(bot),
          hostLabel,
          isRemoteHost: isRemote,
          groupMemberChatId: chat.chatId
        })
      }
    }
  }

  // Phase 1: Local bots first (never blocked by remote paired host latency/errors)
  if (localBots.length > 0 && remainingMs() > 10) {
    await runBoundedPool(localBots, maxConcurrency, async (bot) => {
      const left = remainingMs()
      if (left <= 10) return
      let safeBotId
      try {
        safeBotId = assertSafeBotId(bot.botId)
      } catch {
        return
      }
      try {
        const stdout = await withBudgetDeadline(
          Promise.resolve().then(() =>
            runCli(
              options.cliPath,
              ['bot', 'chats', '--bot', safeBotId, '--json'],
              Math.min(perCallTimeoutMs, left)
            )
          ),
          remainingMs,
          null
        )
        recordBotChats(bot, parseOrcaBotChatsJson(stdout))
      } catch {
        // Silent per-bot degradation
      }
    })
  }

  // Phase 2: Remote paired VideoStudio bots (silent degradation on timeout/error)
  if (remoteCapableBots.length > 0 && remainingMs() > 10) {
    await runBoundedPool(remoteCapableBots, maxConcurrency, async (bot) => {
      const left = remainingMs()
      const rawServerOn = bot.serverOn || bot.server?.on
      if (left <= 10 || !rawServerOn) return
      let safeBotId
      let safeEnv
      try {
        safeBotId = assertSafeBotId(bot.botId)
        safeEnv = assertSafeCliBotRef(rawServerOn)
      } catch {
        return
      }
      try {
        const stdout = await withBudgetDeadline(
          Promise.resolve().then(() =>
            runCli(
              options.cliPath,
              ['bot', 'chats', '--environment', safeEnv, '--bot', safeBotId, '--json'],
              Math.min(perCallTimeoutMs, left)
            )
          ),
          remainingMs,
          null
        )
        recordBotChats(bot, parseOrcaBotChatsJson(stdout))
      } catch {
        // Silent remote degradation — never break local real Orca Groups
      }
    })
  }

  const groups = []
  const titleKey = (group) => JSON.stringify([group.hostScope, group.name])
  const titlesWithNativeId = new Set(
    [...groupsByKey.values()].filter((group) => group.nativeGroupId).map(titleKey)
  )
  for (const acc of groupsByKey.values()) {
    const members = Array.from(acc.membersByBotId.values())
    if (members.length === 0) continue
    const isVideoStudioCapable = members.some(isMemberVideoStudioCapable)
    groups.push({
      groupId: acc.groupId,
      name: acc.name,
      groupKind: 'orca_group',
      hostLabel: acc.hostLabel,
      isRemoteHost: acc.isRemoteHost,
      ...(acc.serverOn !== undefined ? { serverOn: acc.serverOn } : {}),
      ...(acc.nativeGroupId ? { nativeGroupId: acc.nativeGroupId } : {}),
      ...(acc.ambiguous || (!acc.nativeGroupId && titlesWithNativeId.has(titleKey(acc)))
        ? { ambiguityZh: ORCA_GROUP_AMBIGUITY_ZH }
        : {}),
      sourceMode: 'safe_bridge_guided',
      replyMode: isVideoStudioCapable ? 'default_lead' : 'mentions_only',
      members,
      isVideoStudioCapable
    })
  }

  const rankOf = (g) => {
    const capable = g.isVideoStudioCapable !== false
    const remote = g.isRemoteHost === true
    if (!remote && capable) return 0
    if (remote && capable) return 1
    if (!remote && !capable) return 2
    return 3
  }

  groups.sort((a, b) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name))
  return groups
}

/**
 * Safely writes UTF-8 text to the macOS system clipboard via `/usr/bin/pbcopy`
 * (`shell: false`, hard `2000ms` timeout with `SIGKILL` kill on stall).
 * Safely degrades on non-`darwin` platforms with `{ ok: false, error: 'UNSUPPORTED_PLATFORM' }`.
 */
export async function writeClipboardTextSafe(text, options = {}) {
  if (typeof text !== 'string' || text.length < 1 || text.length > MAX_CLIPBOARD_TEXT_LENGTH) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'invalid_params',
      messageZh: `clipboard text 必须为 1 至 ${MAX_CLIPBOARD_TEXT_LENGTH} 字符的非空字符串。`
    })
  }

  const platform = options.platform ?? process.platform
  if (platform !== 'darwin') {
    return { ok: false, error: 'UNSUPPORTED_PLATFORM' }
  }

  const pbcopyBin = options.pbcopyBin ?? '/usr/bin/pbcopy'
  const timeoutMs = Math.max(20, Math.round(options.timeoutMs ?? CLIPBOARD_WRITE_TIMEOUT_MS))
  const spawnImpl = options.spawnImpl ?? spawn

  return new Promise((resolve) => {
    let settled = false
    let timedOut = false
    let hadError = false
    let stderr = ''

    const finish = (result) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(result)
    }

    let child
    try {
      child = spawnImpl(pbcopyBin, [], {
        shell: false,
        stdio: ['pipe', 'ignore', 'pipe']
      })
    } catch (err) {
      resolve({
        ok: false,
        error: err && typeof err === 'object' && 'code' in err ? String(err.code) : 'PBCOPY_SPAWN_ERROR'
      })
      return
    }

    const timer = setTimeout(() => {
      timedOut = true
      try {
        child.kill('SIGKILL')
      } catch {
        // ignore if already exited
      }
      finish({ ok: false, error: 'PBCOPY_TIMEOUT' })
    }, timeoutMs)

    child.stderr?.on('data', (chunk) => {
      if (stderr.length < 2048) {
        const piece = typeof chunk === 'string' ? chunk : chunk.toString('utf8')
        stderr += piece.slice(0, 2048 - stderr.length)
      }
    })

    child.stdin?.on('error', () => {
      // Prevent unhandled EPIPE error when child closes stdin early
    })

    child.once('error', (err) => {
      hadError = true
      finish({
        ok: false,
        error: err && typeof err === 'object' && 'code' in err ? String(err.code) : 'PBCOPY_SPAWN_ERROR'
      })
    })

    child.once('close', (code, signal) => {
      if (!timedOut && !hadError && code === 0 && !signal) {
        finish({ ok: true })
        return
      }
      const trimmedStderr = stderr.trim()
      finish({
        ok: false,
        error:
          trimmedStderr ||
          (timedOut
            ? 'PBCOPY_TIMEOUT'
            : signal
              ? `PBCOPY_SIGNAL_${signal}`
              : `PBCOPY_EXIT_${String(code)}`)
      })
    })

    try {
      if (child.stdin) {
        child.stdin.end(text, 'utf8')
      } else {
        hadError = true
        finish({ ok: false, error: 'PBCOPY_NO_STDIN' })
      }
    } catch (err) {
      hadError = true
      finish({
        ok: false,
        error: err && typeof err === 'object' && 'code' in err ? String(err.code) : 'PBCOPY_STDIN_ERROR'
      })
    }
  })
}

function parseBotToolsHasVideoStudioMcp(stdout) {
  if (!stdout) return false
  const lower = String(stdout).toLowerCase()
  return (
    lower.includes('video-studio') ||
    lower.includes('video_studio') ||
    lower.includes('ovs_timeline_inspect') ||
    lower.includes('ovs_get_active_session') ||
    lower.includes('orca-video-studio')
  )
}

function slugifyBotNameForDir(rawName) {
  return String(rawName || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function sanitizeCliBotRef(rawRef) {
  const checked = sanitizeSafeCliBotRef(rawRef)
  return checked.ok ? checked.value : null
}

function readRegularFileNoFollowSafe(filePath, maxBytes, expectedCanonicalParent, platform = process.platform) {
  try {
    const stat = lstatSafeOrNull(filePath, 'localBotFile')
    if (!stat || stat.isSymbolicLink() || !stat.isFile() || stat.size > maxBytes) {
      return null
    }
    const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0) | (fs.constants.O_NONBLOCK ?? 0)
    const fd = fs.openSync(filePath, openFlags)
    try {
      const fdStat = fs.fstatSync(fd)
      if (!fdStat.isFile() || fdStat.size > maxBytes || fdStat.dev !== stat.dev || fdStat.ino !== stat.ino) {
        return null
      }
      const canonicalFile = fs.realpathSync(filePath)
      if (!isStrictlyInsideDir(canonicalFile, expectedCanonicalParent, platform)) {
        return null
      }
      const buffer = Buffer.allocUnsafe(maxBytes + 1)
      let length = 0
      while (length < buffer.length) {
        const count = fs.readSync(fd, buffer, length, buffer.length - length, null)
        if (count === 0) return buffer.toString('utf8', 0, length)
        length += count
      }
      return null
    } finally {
      fs.closeSync(fd)
    }
  } catch {
    return null
  }
}

function summarizeBotSoul(soul) {
  if (!soul) return undefined
  const paragraph = []
  let inComment = false
  for (const line of soul.split(/\r?\n/)) {
    const text = line.trim()
    if (inComment || text.startsWith('<!--')) {
      inComment = !text.includes('-->')
      continue
    }
    if (!text || /^#{1,6}(?:\s|$)/.test(text)) {
      if (paragraph.length) break
      continue
    }
    paragraph.push(text)
  }
  return paragraph.length ? paragraph.join(' ').slice(0, 240) : undefined
}

export function buildLocalBotDirectoryIndex(orcaBotsDir, options = {}) {
  const platform = options.platform || process.platform
  const byId = new Map()
  const byNameLower = new Map()
  const bySlugLower = new Map()
  const displayNameById = new Map()
  const localBots = []
  const localBotIds = new Set()
  const soulCapabilityByDir = new Map()
  const index = { canonicalBotsDir: null, byId, byNameLower, bySlugLower, displayNameById, localBots, soulCapabilityByDir }

  if (!orcaBotsDir || typeof orcaBotsDir !== 'string') {
    return index
  }

  let canonicalBotsDir = null
  try {
    const resolvedDir = path.resolve(orcaBotsDir)
    const rootStat = lstatSafeOrNull(resolvedDir, 'orcaBotsDir')
    if (!rootStat || rootStat.isSymbolicLink() || !rootStat.isDirectory()) {
      return index
    }
    canonicalBotsDir = fs.realpathSync(resolvedDir)
    index.canonicalBotsDir = canonicalBotsDir
  } catch {
    return index
  }

  let entries = []
  try {
    entries = fs.readdirSync(canonicalBotsDir)
  } catch {
    return index
  }

  for (const slug of entries) {
    if (!slug || slug.startsWith('.') || slug.includes('/') || slug.includes('\\') || slug.includes('..')) {
      continue
    }
    try {
      const childPath = path.join(canonicalBotsDir, slug)
      const childStat = lstatSafeOrNull(childPath, `botDir:${slug}`)
      if (!childStat || childStat.isSymbolicLink() || !childStat.isDirectory()) continue
      const canonicalChild = fs.realpathSync(childPath)
      if (!isStrictlyInsideDir(canonicalChild, canonicalBotsDir, platform)) continue

      bySlugLower.set(slug.toLowerCase(), canonicalChild)

      const botJsonText = readRegularFileNoFollowSafe(
        path.join(canonicalChild, 'bot.json'),
        MAX_LOCAL_BOT_FILE_BYTES,
        canonicalChild,
        platform
      )
      if (!botJsonText) continue
      const parsed = JSON.parse(botJsonText)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) continue
      const botId = assertSafeBotId(parsed.id ?? parsed.botId)
      if (localBotIds.has(botId)) continue
      localBotIds.add(botId)

      const name = typeof parsed.name === 'string' ? parsed.name.trim() : ''
      const displayName = (typeof parsed.displayName === 'string' && parsed.displayName.trim()) || name
      const idLower = botId.toLowerCase()
      byId.set(idLower, canonicalChild)
      if (displayName) displayNameById.set(idLower, displayName)
      if (name) byNameLower.set(name.toLowerCase(), canonicalChild)

      const soul = readRegularFileNoFollowSafe(
        path.join(canonicalChild, 'SOUL.md'), MAX_LOCAL_BOT_FILE_BYTES, canonicalChild, platform
      )
      soulCapabilityByDir.set(canonicalChild, SOUL_CAPABILITY_MARKER_REGEX.test(soul ?? ''))
      localBots.push({
        botId,
        name,
        displayName: displayName || botId,
        agent: (typeof parsed.agent === 'string' && parsed.agent.trim()) || 'orca-agent',
        paused: parsed.paused === true || parsed.status === 'paused' || parsed.state === 'paused',
        specialtySummary: summarizeBotSoul(soul) ?? 'Orca 智能体成员',
        rawSpecialty: parsed.specialty,
        rawPurpose: parsed.purpose,
        rawDescription: parsed.description,
        hostLabel: '本机',
        isRemoteHost: false
      })
    } catch {
      // skip unsafe or unreadable subdirectory
    }
  }

  return index
}

function inspectBotLocalSignalsReadOnly(orcaBotsDir, botRecordOrId, dirIndex, options = {}) {
  const platform = options.platform || process.platform
  const index = dirIndex || buildLocalBotDirectoryIndex(orcaBotsDir, { platform })
  const botId =
    typeof botRecordOrId === 'string' ? botRecordOrId : String(botRecordOrId?.botId || '')
  const botName =
    typeof botRecordOrId === 'object' && botRecordOrId
      ? String(botRecordOrId.name || botRecordOrId.displayName || '')
      : ''
  const displayName =
    typeof botRecordOrId === 'object' && botRecordOrId
      ? String(botRecordOrId.displayName || botRecordOrId.name || '')
      : ''

  const nameSlug = slugifyBotNameForDir(botName || displayName)
  const botDir =
    index.byId.get(botId.toLowerCase()) ||
    (botName ? index.byNameLower.get(botName.toLowerCase()) : undefined) ||
    (displayName ? index.byNameLower.get(displayName.toLowerCase()) : undefined) ||
    index.bySlugLower.get(botId.toLowerCase()) ||
    (nameSlug ? index.bySlugLower.get(nameSlug) : undefined) ||
    null

  const installedOvsSkills = []

  if (!botDir || !index.canonicalBotsDir || !isStrictlyInsideDir(botDir, index.canonicalBotsDir, platform)) {
    return { installedOvsSkills, soulCapabilityTag: false, resolvedBotDir: null }
  }

  try {
    const skillsDir = path.join(botDir, 'skills')
    const skillsStat = lstatSafeOrNull(skillsDir, 'botSkillsDir')
    if (skillsStat && !skillsStat.isSymbolicLink() && skillsStat.isDirectory()) {
      const canonicalSkillsDir = fs.realpathSync(skillsDir)
      if (isStrictlyInsideDir(canonicalSkillsDir, botDir, platform)) {
        for (const entry of fs.readdirSync(canonicalSkillsDir)) {
          if (entry.toLowerCase().startsWith('ovs-')) installedOvsSkills.push(entry)
        }
      }
    }
  } catch {
    // read-only fallback
  }

  const soulCapabilityTag = index.soulCapabilityByDir.get(botDir) ?? SOUL_CAPABILITY_MARKER_REGEX.test(
    readRegularFileNoFollowSafe(path.join(botDir, 'SOUL.md'), MAX_LOCAL_BOT_FILE_BYTES, botDir, platform) ?? ''
  )

  return { installedOvsSkills, soulCapabilityTag, resolvedBotDir: botDir }
}

function hasVideoStudioRoleMetadataMarker(rawBot) {
  const fields = [
    rawBot.name,
    rawBot.displayName,
    rawBot.specialtySummary,
    rawBot.rawSpecialty,
    rawBot.rawPurpose,
    rawBot.rawDescription
  ]
  return fields.some((field) => typeof field === 'string' && VIDEO_STUDIO_ROLE_MARKERS_PATTERN.test(field))
}

function isVideoStudioMetadataCandidate(rawBot) {
  return (
    VIDEO_STUDIO_TEXT_MARKER_REGEX.test(rawBot.botId || '') ||
    hasVideoStudioRoleMetadataMarker(rawBot)
  )
}

async function runBoundedPool(items, concurrency, worker) {
  const results = new Array(items.length)
  let nextIdx = 0
  const limit = Math.max(1, Math.min(concurrency, items.length))
  const runners = Array.from({ length: limit }, async () => {
    while (true) {
      const current = nextIdx
      nextIdx += 1
      if (current >= items.length) return
      results[current] = await worker(items[current])
    }
  })
  await Promise.all(runners)
  return results
}

/**
 * 3-Signal Studio Bot Discovery (`ovs_list_studio_bots`, `Standard PRD v1.4` §4.8, TC-26).
 * Bounded concurrency, successful probes cached for 2s, 3s discovery budget.
 * `shell: false`, `SIGKILL`.
 * Room routing needs fresh signals before it can conclude that the lead is unavailable,
 * so it gives slow CLI startup more headroom while retaining a hard deadline.
 */
export async function discoverStudioCapableBots(options = {}) {
  const startedAt = Date.now()
  const forRoomRouting = options.forRoomRouting === true
  const maxBudgetMs = forRoomRouting ? 4_500 : MAX_DISCOVERY_BUDGET_MS
  const maxPerBotTimeoutMs = forRoomRouting ? 3_000 : PER_BOT_TOOLS_TIMEOUT_MS
  const totalBudgetMs = Math.min(maxBudgetMs, Math.max(100, Math.round(options.totalBudgetMs ?? maxBudgetMs)))
  const deadline = startedAt + totalBudgetMs
  const remainingMs = () => Math.max(0, deadline - Date.now())
  const cacheTtlMs = Math.max(0, Math.round(options.cacheTtlMs ?? BOT_DISCOVERY_CACHE_TTL_MS))
  const homeDir = options.homeDir || os.homedir()
  const orcaBotsDir = options.orcaBotsDir || path.join(homeDir, '.orca', 'bots')

  const cacheKey = JSON.stringify({
    forRoomRouting,
    stateDir: options.stateDir || '',
    homeDir,
    orcaBotsDir,
    activeProjectPath: options.activeProjectPath || null,
    projectLinkedBotIds: options.projectLinkedBotIds || [],
    projectDefaultResponderBotId: options.projectDefaultResponderBotId || null,
    cliPath: options.cliPath || null
  })

  if (!options.forceRefresh && cacheTtlMs > 0) {
    const cached = discoveryCache.get(cacheKey)
    if (cached && cached.expiresAtMs > Date.now()) {
      return cached.result
    }
  }

  const makeOfflineResult = (cliPath) => {
    const builtins = createBuiltinLocalPerspectiveBots(options.projectDefaultResponderBotId ?? null)
    const result = {
      status: cliPath ? 'installed_not_running' : 'not_installed',
      orcaAppInstalled: Boolean(cliPath),
      orcaCliPath: cliPath || null,
      runtimeReachable: false,
      pluginInstalled: false,
      recommendedActionZh: '当前未检测到可用 Orca 真实 Bot 列表，已安全降级为离线内置视角（0-MCP）。',
      installPluginCommand: 'orca plugin install peterhiroshi-hub/orca-video-studio',
      checkedAtIso: new Date().toISOString(),
      roomMode: 'local_builtin_studio',
      defaultResponderBotId: builtins.find((b) => b.isDefaultLead)?.botId ?? 'director-bot',
      discoveredBots: builtins,
      bots: builtins,
      linkedCount: 0,
      capableUnboundCount: 0,
      unrelatedHiddenCount: 0,
      probeDurationMs: Date.now() - startedAt
    }
    discoveryCache.delete(cacheKey)
    return result
  }

  const localBotDirIndex = buildLocalBotDirectoryIndex(orcaBotsDir, { platform: options.platform })
  const { localBots } = localBotDirIndex
  const cliPath = await resolveOrcaCliPath(options, remainingMs)
  const cliAvailable = Boolean(cliPath || options.runCliCommand)

  const runCli =
    options.runCliCommand ||
    ((bin, args, timeoutMs) => execFileWithHardKill(bin, args, timeoutMs))

  const registry = readStudioBotsRegistrySafe({ stateDir: options.stateDir, homeDir })
  // Retain the fast fallback for an entirely local linked roster (#1019).
  // An unrelated local bot must not shorten discovery of a paired team.
  const localIds = new Set(localBots.map(bot => bot.botId))
  const linked = [...registry.linkedBotIds, ...(options.projectLinkedBotIds || [])]
  const allLocal = linked.length > 0 && linked.every(id => localIds.has(id))
  const listTimeoutMs = forRoomRouting ? 3_000 : allLocal ? 650 : 2_500
  const listBudgetMs = Math.min(listTimeoutMs, remainingMs())
  const listDeadline = Date.now() + listBudgetMs
  const listStdout = cliAvailable && listBudgetMs > 0
    ? await withBudgetDeadline(
        Promise.resolve().then(() => runCli(cliPath || 'orca', ['bot', 'list', '--json'], listBudgetMs)),
        () => listDeadline - Date.now(),
        null
      )
    : null
  const cliBots = listStdout ? parseBotListJson(listStdout) : []
  const cliBotIds = new Set(cliBots.map((bot) => bot.botId))
  const rawBots = [...cliBots, ...localBots.filter((bot) => !cliBotIds.has(bot.botId))]
  if (rawBots.length === 0) {
    return makeOfflineResult(cliPath)
  }

  const explicitBindingSet = new Set(registry.linkedBotIds)
  if (options.activeProjectPath && Array.isArray(registry.projectBindings[options.activeProjectPath])) {
    for (const id of registry.projectBindings[options.activeProjectPath]) {
      explicitBindingSet.add(id)
    }
  }
  for (const id of options.projectLinkedBotIds || []) {
    explicitBindingSet.add(id)
  }

  const preferredDefaultLeadId =
    options.projectDefaultResponderBotId ||
    (options.activeProjectPath
      ? registry.defaultResponderByProject[options.activeProjectPath]
      : null) ||
    null

  const maxConcurrency = Math.min(
    MAX_BOT_TOOLS_CONCURRENCY,
    Math.max(1, Math.round(options.maxConcurrency ?? MAX_BOT_TOOLS_CONCURRENCY))
  )
  const perBotTimeoutMs = Math.min(
    maxPerBotTimeoutMs,
    Math.max(40, Math.round(options.perBotTimeoutMs ?? maxPerBotTimeoutMs))
  )

  const preparedCandidates = rawBots
    .map((rawBot, originalIndex) => {
      const localSignals = inspectBotLocalSignalsReadOnly(orcaBotsDir, rawBot, localBotDirIndex, {
        platform: options.platform
      })
      const explicitProjectBinding = explicitBindingSet.has(rawBot.botId)
      const roleDeclarationMatched =
        localSignals.soulCapabilityTag || hasVideoStudioRoleMetadataMarker(rawBot)
      const shouldProbeTools =
        explicitProjectBinding ||
        localSignals.installedOvsSkills.length > 0 ||
        roleDeclarationMatched ||
        isVideoStudioMetadataCandidate(rawBot)
      const priorityTier = explicitProjectBinding ? 0 : shouldProbeTools ? 1 : 2
      return {
        rawBot,
        localSignals,
        explicitProjectBinding,
        roleDeclarationMatched,
        shouldProbeTools,
        priorityTier,
        originalIndex
      }
    })
    .sort((a, b) => a.priorityTier - b.priorityTier || a.originalIndex - b.originalIndex)

  const probeTargets = preparedCandidates.filter((c) => c.shouldProbeTools)
  const probedMcpByBotId = new Map()
  let complete = cliBots.length > 0
  if (complete) {
    const roster = JSON.parse(listStdout)
    complete = roster.ok !== false && !(roster.result ?? roster).unreachable?.length
  }
  let runtimeReachable = cliBots.length > 0
  if (cliAvailable && probeTargets.length > 0 && remainingMs() > 10) {
    await runBoundedPool(probeTargets, maxConcurrency, async (candidate) => {
      const { rawBot } = candidate
      let hasVideoStudioMcp = false
      const left = remainingMs()
      const safeBotRef = cliBotIds.has(rawBot.botId)
        ? sanitizeCliBotRef(rawBot.name) || sanitizeCliBotRef(rawBot.displayName) || sanitizeCliBotRef(rawBot.botId)
        : rawBot.botId
      if (left > 10 && safeBotRef) {
        const probeStarted = Date.now()
        let toolsStdout = await withBudgetDeadline(
          runCli(
            cliPath || 'orca',
            ['bot', 'tools', '--bot', safeBotRef, '--json'],
            Math.min(perBotTimeoutMs, left)
          ),
          remainingMs,
          null
        )
        if (
          toolsStdout === null &&
          safeBotRef !== rawBot.botId &&
          Date.now() - probeStarted < Math.floor(perBotTimeoutMs / 2) &&
          remainingMs() > 10
        ) {
          toolsStdout = await withBudgetDeadline(
            runCli(
              cliPath || 'orca',
              ['bot', 'tools', '--bot', rawBot.botId, '--json'],
              Math.min(perBotTimeoutMs, remainingMs())
            ),
            remainingMs,
            null
          )
        }
        if (toolsStdout !== null) runtimeReachable = true
        if (!toolsStdout) complete = false
        hasVideoStudioMcp = parseBotToolsHasVideoStudioMcp(toolsStdout)
      } else complete = false
      probedMcpByBotId.set(rawBot.botId, hasVideoStudioMcp)
      return hasVideoStudioMcp
    })
  }

  const inspectedBots = preparedCandidates.map((candidate) => {
    const { rawBot, localSignals, explicitProjectBinding, roleDeclarationMatched } = candidate
    const hasVideoStudioMcp = probedMcpByBotId.get(rawBot.botId) ?? false
    const signals = {
      hasVideoStudioMcp,
      installedOvsSkills: localSignals.installedOvsSkills,
      soulCapabilityTag: roleDeclarationMatched,
      explicitProjectBinding
    }
    const linkState = classifyStudioBotLinkState(signals)

    return {
      botId: rawBot.botId,
      displayName: rawBot.displayName,
      agent: rawBot.agent,
      origin: 'orca_real_bot',
      linkState,
      paused: rawBot.paused,
      isDefaultLead: false,
      specialtySummary: rawBot.specialtySummary,
      signals,
      hostLabel: rawBot.hostLabel || '本机',
      isRemoteHost: Boolean(rawBot.isRemoteHost),
      ...(rawBot.server !== undefined ? { server: rawBot.server } : {}),
      ...(rawBot.serverOn !== undefined ? { serverOn: rawBot.serverOn } : {}),
      ...(rawBot.chatsCount !== undefined ? { chatsCount: rawBot.chatsCount } : {}),
      ...(rawBot.hasHomeChat !== undefined ? { hasHomeChat: rawBot.hasHomeChat } : {})
    }
  })

  const linkedReadyBots = inspectedBots.filter((b) => b.linkState === 'linked_ready')
  const effectiveLeadId =
    preferredDefaultLeadId && linkedReadyBots.some((b) => b.botId === preferredDefaultLeadId)
      ? preferredDefaultLeadId
      : (linkedReadyBots[0]?.botId ?? null)

  const finalBots = inspectedBots.map((bot) => ({
    ...bot,
    isDefaultLead: effectiveLeadId !== null && bot.botId === effectiveLeadId
  }))

  const linkedCount = finalBots.filter((b) => b.linkState === 'linked_ready').length
  const capableUnboundCount = finalBots.filter(
    (b) => b.linkState === 'capable_unbound' || b.linkState === 'needs_mcp_setup'
  ).length
  const unrelatedHiddenCount = finalBots.filter((b) => b.linkState === 'unrelated_hidden').length

  const result = {
    status: runtimeReachable ? 'ready' : cliAvailable ? 'installed_not_running' : 'not_installed',
    orcaAppInstalled: cliAvailable,
    orcaCliPath: cliAvailable ? cliPath || 'orca' : null,
    runtimeReachable,
    pluginInstalled: runtimeReachable,
    recommendedActionZh:
      linkedCount > 0
        ? `已发现 ${linkedCount} 位就绪联动 Bot（${capableUnboundCount} 位可授权，${unrelatedHiddenCount} 位无关已折叠）。`
        : runtimeReachable
          ? 'Orca 已连接，请在配置栏中授权至少 1 位可联动 Bot。'
          : '已从本机读取 Bot，尚未确认 Orca 联动状态。',
    installPluginCommand: 'orca plugin install peterhiroshi-hub/orca-video-studio',
    checkedAtIso: new Date().toISOString(),
    roomMode: linkedCount > 0 ? 'orca_linked_group' : 'local_builtin_studio',
    defaultResponderBotId: effectiveLeadId,
    discoveredBots: finalBots,
    bots: finalBots,
    linkedCount,
    capableUnboundCount,
    unrelatedHiddenCount,
    probeDurationMs: Date.now() - startedAt
  }

  if (cacheTtlMs > 0 && complete && probedMcpByBotId.size === probeTargets.length && remainingMs() > 0) {
    discoveryCache.set(cacheKey, { expiresAtMs: Date.now() + cacheTtlMs, result })
  } else discoveryCache.delete(cacheKey)
  return result
}

function resolveHumanReadableBotDisplayName(botId, explicitDisplayName, registry, options = {}) {
  const fromInput = typeof explicitDisplayName === 'string' ? explicitDisplayName.trim() : ''
  if (fromInput && !CONTROL_CHAR_PATTERN.test(fromInput)) {
    return fromInput
  }
  const fromRegistry =
    registry?.displayNameByBotId && typeof registry.displayNameByBotId[botId] === 'string'
      ? registry.displayNameByBotId[botId].trim()
      : ''
  if (fromRegistry) return fromRegistry

  if (Array.isArray(options.knownBots)) {
    const matchedKnown = options.knownBots.find(
      (b) => b && typeof b.botId === 'string' && b.botId === botId && typeof b.displayName === 'string' && b.displayName.trim()
    )
    if (matchedKnown) return matchedKnown.displayName.trim()
  }

  for (const cached of discoveryCache.values()) {
    const bots = cached?.result?.discoveredBots
    if (!Array.isArray(bots)) continue
    const found = bots.find(
      (b) => b && b.botId === botId && typeof b.displayName === 'string' && b.displayName.trim()
    )
    if (found) return found.displayName.trim()
  }

  try {
    const homeDir = options.homeDir || os.homedir()
    const orcaBotsDir = options.orcaBotsDir || path.join(homeDir, '.orca', 'bots')
    const idx = buildLocalBotDirectoryIndex(orcaBotsDir, { platform: options.platform })
    const localName = idx.displayNameById.get(botId.toLowerCase())
    if (localName) return localName
  } catch {
    // read-only lookup fallback
  }

  return botId
}

export function authorizeStudioBot(input = {}, options = {}) {
  const botId = assertSafeBotId(input.botId)
  const action = input.action === 'unbind' ? 'unbind' : 'bind'
  const projectPath =
    typeof input.projectPath === 'string' && input.projectPath.trim()
      ? input.projectPath.trim()
      : null

  const registry = readStudioBotsRegistrySafe(options)
  const displayName = resolveHumanReadableBotDisplayName(
    botId,
    input.displayName,
    registry,
    options
  )

  const linkedSet = new Set(registry.linkedBotIds)
  if (action === 'bind') {
    linkedSet.add(botId)
  } else {
    linkedSet.delete(botId)
  }

  const nextBindings = { ...registry.projectBindings }
  if (projectPath) {
    const pSet = new Set(Array.isArray(nextBindings[projectPath]) ? nextBindings[projectPath] : [])
    if (action === 'bind') pSet.add(botId)
    else pSet.delete(botId)
    nextBindings[projectPath] = Array.from(pSet)
  }

  const nextDefaults = { ...registry.defaultResponderByProject }
  if (input.setDefaultLead && projectPath) {
    nextDefaults[projectPath] = botId
  }

  const nextDisplayNames = { ...(registry.displayNameByBotId || {}) }
  if (displayName && displayName !== botId) {
    nextDisplayNames[botId] = displayName
  }

  const nextRegistry = {
    ...registry,
    linkedBotIds: Array.from(linkedSet),
    projectBindings: nextBindings,
    defaultResponderByProject: nextDefaults,
    groupLabelByProject: { ...(registry.groupLabelByProject || {}) },
    displayNameByBotId: nextDisplayNames,
    updatedAtIso: new Date().toISOString()
  }
  writeJsonAtomic(resolveStudioBotsRegistryPath(options), nextRegistry, STUDIO_BOTS_REGISTRY_FILENAME, options)
  clearStudioBotsDiscoveryCache()

  return {
    ok: true,
    botId,
    displayName,
    action,
    linkedBotIds: projectPath ? nextBindings[projectPath] : nextRegistry.linkedBotIds,
    mcpAttached: true,
    messageZh:
      action === 'bind'
        ? `已授权「${displayName}」联动当前视频工程。`
        : `已解除「${displayName}」与当前视频工程的联动绑定。`
  }
}

function assertSafeBotPurpose(rawPurpose) {
  if (typeof rawPurpose !== 'string') {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    })
  }
  const trimmed = rawPurpose.trim()
  if (!trimmed || trimmed.length > 400 || trimmed.startsWith('-') || CONTROL_CHAR_PATTERN.test(rawPurpose)) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    })
  }
  if (FORBIDDEN_CREDENTIAL_VALUE_PATTERN.test(trimmed)) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: '拒绝在 Bot 创建描述中写入明文凭据或密钥。'
    })
  }
  return trimmed
}

export function buildSingleBotCreationTargetHintZh(botName) {
  const safeName = assertSafeCliBotRef(botName)
  return `已复制！请粘贴发送给左侧任意 Orca Bot，Orca 将弹出「${safeName}」原生创建确认卡；确认后点击刷新即可绑定`
}

export function buildSanitizedOfferCommand({ name, purpose, worktreeSelector }) {
  const safeName = assertSafeCliBotRef(name)
  const safePurpose = assertSafeBotPurpose(purpose)
  const safeWorktree =
    typeof worktreeSelector === 'string' && worktreeSelector.trim().length > 0
      ? assertSafeWorktreeSelector(worktreeSelector)
      : undefined
  return `orca bot create --offer --name ${JSON.stringify(safeName)} --purpose ${JSON.stringify(safePurpose)}${safeWorktree ? ` --worktree ${JSON.stringify(safeWorktree)}` : ''}`
}

export function buildSingleBotCreationPromptZh({ name, purpose, worktreeSelector }) {
  const safeName = assertSafeCliBotRef(name)
  const safePurpose = assertSafeBotPurpose(purpose)
  const safeWorktree =
    typeof worktreeSelector === 'string' && worktreeSelector.trim().length > 0
      ? assertSafeWorktreeSelector(worktreeSelector)
      : undefined
  const lines = [
    '请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：',
    `- 名称：${safeName}`,
    `- 职责：${safePurpose}`,
    ...(safeWorktree ? [`- 绑定工作区：${safeWorktree}`] : []),
    '- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。',
    '请直接弹出原生创建确认卡，不要跳过确认。'
  ]
  return lines.join('\n')
}

export function buildTeamCreationBotPromptZh({ groupName, members, worktreeSelector }) {
  const safeGroupName = assertSafeCliBotRef(groupName)
  const safeWorktree =
    typeof worktreeSelector === 'string' && worktreeSelector.trim().length > 0
      ? assertSafeWorktreeSelector(worktreeSelector)
      : undefined
  if (!Array.isArray(members) || members.length === 0) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'EMPTY_TEAM_SELECTION',
      messageZh: '请至少选择 1 位团队角色成员后再生成建队指令。'
    })
  }
  const memberLines = members.map((m, idx) => {
    const safeName = assertSafeCliBotRef(m.name)
    const safePurpose = assertSafeBotPurpose(m.purpose)
    const leadTag = m.isDefaultLead ? '（默认负责人）' : ''
    return `${idx + 1}. ${safeName}${leadTag} — 职责：${safePurpose}`
  })
  const lines = [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${safeGroupName}」依次提议创建以下 ${memberLines.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...memberLines,
    ...(safeWorktree ? [`绑定工作区：${safeWorktree}`] : []),
    '请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。'
  ]
  return lines.join('\n')
}

/**
 * Prepares an honest bot-chat handoff payload for creating a dedicated Studio Bot
 * via Orca's native Create bot confirmation card (Item #682).
 * NEVER invokes `orca bot create --offer` outside an active user-facing bot chat,
 * NEVER forges `ORCA_AGENT_SESSION_ID`, NEVER claims `cardPoppedInOrca: true`,
 * and NEVER writes silently to `~/.orca/bots/`!
 */
export async function proposeNewStudioBot(input = {}, _options = {}) {
  const rawName =
    typeof input?.name === 'string' && input.name.trim().length > 0 ? input.name : 'video-director'
  const safeName = assertSafeCliBotRef(rawName)
  if (safeName.length > 64) {
    throw new TeamProvisioningError({
      statusCode: 400,
      code: 'INVALID_CLI_BOT_REF',
      messageZh: 'Bot 名称长度不能超过 64 个字符。'
    })
  }
  const rawPurpose =
    typeof input?.purpose === 'string' && input.purpose.trim().length > 0
      ? input.purpose
      : 'Orca Video Studio 多轨道视频剪辑与分镜协同'
  const safePurpose = assertSafeBotPurpose(rawPurpose)

  const offerCommandPreview = buildSanitizedOfferCommand({
    name: safeName,
    purpose: safePurpose
  })
  const botPromptText = buildSingleBotCreationPromptZh({
    name: safeName,
    purpose: safePurpose
  })
  const targetHintZh = buildSingleBotCreationTargetHintZh(safeName)

  return {
    ok: true,
    mode: 'bot_chat_handoff',
    cardPoppedInOrca: false,
    invokedOfferCli: false,
    botPromptText,
    targetHintZh,
    offerCommands: [offerCommandPreview],
    offerCommandPreview,
    messageZh: targetHintZh
  }
}

// ============================================================================
// Hotfix #654 Part 1: Real `.ovs.json` Persistence & Dual-Path Native Launch
// ============================================================================

function hasAllowedProjectExtension(fileName) {
  const lower = String(fileName || '').toLowerCase()
  return ALLOWED_PROJECT_EXTENSIONS.some((ext) => lower.endsWith(ext))
}

function splitExtensionForUniqueName(fileName) {
  const lower = fileName.toLowerCase()
  for (const ext of ALLOWED_PROJECT_EXTENSIONS) {
    if (lower.endsWith(ext)) {
      return {
        stem: fileName.slice(0, fileName.length - ext.length),
        ext: fileName.slice(fileName.length - ext.length)
      }
    }
  }
  return { stem: fileName, ext: '.ovs.json' }
}

export function slugifyProjectFileName(projectName, projectId) {
  const rawSlug = String(projectName || projectId || 'video-project')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  const slug = rawSlug && /^[a-z0-9]/.test(rawSlug) ? rawSlug : 'video-project'
  const rawShort = String(projectId || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(-6)
  const shortId = rawShort.length >= 4 ? rawShort : randomBytes(3).toString('hex')
  return `${slug}-${shortId}.ovs.json`
}

export function buildOvsProjectDocument(state) {
  const src = state && typeof state === 'object' ? state : {}
  const fps =
    typeof src.fps === 'number' && Number.isFinite(src.fps)
      ? Math.min(120, Math.max(12, Math.round(src.fps)))
      : 24
  const revision =
    typeof src.revision === 'number' && Number.isSafeInteger(src.revision) && src.revision >= 1
      ? src.revision
      : 1
  const tracks = Array.isArray(src.tracks) ? src.tracks : []
  const activeTakes =
    src.activeTakes && typeof src.activeTakes === 'object' && !Array.isArray(src.activeTakes)
      ? src.activeTakes
      : {}

  return {
    schemaVersion: typeof src.schemaVersion === 'string' && src.schemaVersion.trim() ? src.schemaVersion : 'ovs.bridge.v1',
    coreSchemaVersion:
      typeof src.coreSchemaVersion === 'string' && src.coreSchemaVersion.trim()
        ? src.coreSchemaVersion
        : '1.0.0',
    projectId:
      typeof src.projectId === 'string' && src.projectId.trim()
        ? src.projectId.trim()
        : `proj_${randomBytes(4).toString('hex')}`,
    projectEpoch:
      typeof src.projectEpoch === 'string' && src.projectEpoch.trim()
        ? src.projectEpoch.trim()
        : 'ep1',
    projectName:
      typeof src.projectName === 'string' && src.projectName.trim()
        ? src.projectName.trim()
        : 'Untitled Video Studio Project',
    fps,
    revision,
    activeGradePreset:
      typeof src.activeGradePreset === 'string' && src.activeGradePreset.trim()
        ? src.activeGradePreset
        : 'rec709',
    bridge:
      src.bridge && typeof src.bridge === 'object'
        ? src.bridge
        : {
            mode: 'standalone',
            workbenchUrl: 'http://127.0.0.1:5178',
            reachable: false,
            lastCheckedAt: 0,
            note: 'Standalone trial mode'
          },
    playhead:
      src.playhead && typeof src.playhead === 'object'
        ? src.playhead
        : { value: 0, rate: fps },
    selectionAnchor: src.selectionAnchor ?? null,
    tracks,
    batches: Array.isArray(src.batches) ? src.batches : [],
    assetLocks: Array.isArray(src.assetLocks) ? src.assetLocks : [],
    voiceProfiles: Array.isArray(src.voiceProfiles) ? src.voiceProfiles : [],
    syncAnchors: Array.isArray(src.syncAnchors) ? src.syncAnchors : [],
    activeTakes,
    updatedAt:
      typeof src.updatedAt === 'number' && Number.isFinite(src.updatedAt)
        ? src.updatedAt
        : Date.now(),
    ...(src.permissionMode ? { permissionMode: src.permissionMode } : {}),
    ...(src.budgetGuard ? { budgetGuard: src.budgetGuard } : {}),
    ...(Array.isArray(src.linkedBotIds) ? { linkedBotIds: src.linkedBotIds } : {}),
    ...(src.defaultResponderBotId !== undefined
      ? { defaultResponderBotId: src.defaultResponderBotId }
      : {}),
    ...(typeof src.linkedGroupLabel === 'string' || src.linkedGroupLabel === null
      ? { linkedGroupLabel: src.linkedGroupLabel }
      : {}),
    ...(Array.isArray(src.pendingTimelineProposals)
      ? { pendingTimelineProposals: src.pendingTimelineProposals }
      : {}),
    ...(Array.isArray(src.pendingBotPatches) ? { pendingBotPatches: src.pendingBotPatches } : {}),
    ...(Array.isArray(src.pendingNeedsMeCards) ? { pendingNeedsMeCards: src.pendingNeedsMeCards } : {}),
    ...(src.collaborationRoom ? { collaborationRoom: src.collaborationRoom } : {}),
    ...(src.modelPoolConfig ? { modelPoolConfig: src.modelPoolConfig } : {})
  }
}

function validateSafeProjectPathString(rawPath) {
  if (typeof rawPath !== 'string') {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '工程路径格式无效，已拦截。')
  }
  const trimmed = rawPath.trim()
  if (!trimmed || /[\x00-\x1f\x7f]/.test(trimmed)) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '工程路径为空或包含非法控制字符，已拦截。')
  }
  if (trimmed.startsWith('-')) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '工程路径不能以 "-" 开头，已拦截。')
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed) || /^file:/i.test(trimmed)) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '不允许使用 URI 协议路径，已拦截。')
  }
  if (/^[a-zA-Z]:/.test(trimmed) || trimmed.includes('\\')) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '不允许跨盘符或反斜杠路径，已拦截。')
  }
  const rawSegments = trimmed.split('/')
  if (rawSegments.some((seg) => seg === '..')) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', `检测到路径穿越（..）："${trimmed}"，已拦截。`)
  }
  const isAbsolute = trimmed.startsWith('/')
  const segments = rawSegments.filter((seg) => seg.length > 0 && seg !== '.')
  if (segments.length === 0) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', `无效工程路径："${trimmed}"。`)
  }
  const fileName = segments[segments.length - 1]
  if (fileName.startsWith('-') || !hasAllowedProjectExtension(fileName)) {
    throw new StateStoreSecurityError(
      'SANDBOX_VIOLATION',
      `工程文件必须使用 .ovs.json / .ovs / .otio 后缀，已拦截："${trimmed}"。`
    )
  }
  return { isAbsolute, segments, fileName, normalized: (isAbsolute ? '/' : '') + segments.join('/') }
}

function ensureRealDirNoSymlink(dirPath, options = {}) {
  const resolved = path.resolve(dirPath)
  let stat = lstatSafeOrNull(resolved, options.label || 'projectDir')
  if (stat !== null) {
    if (stat.isSymbolicLink() || !stat.isDirectory()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: directory "${resolved}" must be a real directory, not a symlink`
      )
    }
  } else if (options.create) {
    fs.mkdirSync(resolved, { mode: options.mode ?? 0o755 })
    stat = lstatSafeOrNull(resolved, options.label || 'projectDir')
    if (!stat || stat.isSymbolicLink() || !stat.isDirectory()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: directory "${resolved}" became unsafe after creation`
      )
    }
  } else {
    throw new StateStoreSecurityError(
      'SANDBOX_VIOLATION',
      `工作区目录不存在或不可访问："${resolved}"。`
    )
  }
  return fs.realpathSync(resolved)
}

export function persistOvsProjectFileSafe({
  rootDir,
  relativeSegments,
  document,
  createRootIfMissing = false,
  checkParentOrcaDir = false,
  createUnique = false,
  dirMode = 0o755,
  fileMode = 0o644,
  platform = process.platform
}) {
  const resolvedRoot = path.resolve(rootDir)

  if (checkParentOrcaDir) {
    // rootDir is ~/.orca/video-studio/projects -> verify ~/.orca and ~/.orca/video-studio first
    const stateDir = path.dirname(resolvedRoot)
    const orcaDir = path.dirname(stateDir)
    const orcaStat = lstatSafeOrNull(orcaDir, 'orcaParentDir')
    if (orcaStat !== null) {
      if (orcaStat.isSymbolicLink() || !orcaStat.isDirectory()) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: parent directory "${orcaDir}" must be a real directory, not a symlink`
        )
      }
    } else if (createRootIfMissing) {
      ensureRealDirNoSymlink(orcaDir, { create: true, mode: 0o700, label: 'orcaParentDir' })
    }
    ensureRealDirNoSymlink(stateDir, {
      create: createRootIfMissing,
      mode: 0o700,
      label: 'videoStudioStateDir'
    })
  } else if (createRootIfMissing) {
    // When using custom stateDir (e.g. OVS_STATE_DIR), verify stateDir itself is not a symlink
    const stateDir = path.dirname(resolvedRoot)
    ensureRealDirNoSymlink(stateDir, {
      create: true,
      mode: 0o700,
      label: 'videoStudioStateDir'
    })
  }

  const canonicalRoot = ensureRealDirNoSymlink(resolvedRoot, {
    create: createRootIfMissing,
    mode: dirMode,
    label: 'projectRootDir'
  })

  if (!Array.isArray(relativeSegments) || relativeSegments.length === 0) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', '缺少有效的工程文件相对路径。')
  }

  let currentDir = canonicalRoot
  const cleanDirSegments = []
  for (const seg of relativeSegments.slice(0, -1)) {
    if (
      typeof seg !== 'string' ||
      !seg ||
      seg === '.' ||
      seg === '..' ||
      seg.startsWith('-') ||
      seg.includes('/') ||
      seg.includes('\\') ||
      /[\x00-\x1f\x7f]/.test(seg)
    ) {
      throw new StateStoreSecurityError('SANDBOX_VIOLATION', `非法路径段："${String(seg)}"。`)
    }
    const nextDir = path.join(currentDir, seg)
    const canonicalNext = ensureRealDirNoSymlink(nextDir, {
      create: true,
      mode: dirMode,
      label: `projectSubdir:${seg}`
    })
    if (!isStrictlyInsideDir(canonicalNext, canonicalRoot, platform)) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: directory "${canonicalNext}" escapes root "${canonicalRoot}"`
      )
    }
    currentDir = canonicalNext
    cleanDirSegments.push(seg)
  }

  const baseFileName = relativeSegments[relativeSegments.length - 1]
  if (
    typeof baseFileName !== 'string' ||
    !baseFileName ||
    baseFileName === '.' ||
    baseFileName === '..' ||
    baseFileName.startsWith('-') ||
    baseFileName.includes('/') ||
    baseFileName.includes('\\') ||
    /[\x00-\x1f\x7f]/.test(baseFileName) ||
    !hasAllowedProjectExtension(baseFileName)
  ) {
    throw new StateStoreSecurityError('SANDBOX_VIOLATION', `非法工程文件名："${String(baseFileName)}"。`)
  }

  const payload = `${JSON.stringify(document, null, 2)}\n`
  const openFlags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)

  const tryCreateExclusive = (fileName) => {
    const targetPath = path.join(currentDir, fileName)
    const preStat = lstatSafeOrNull(targetPath, fileName)
    if (preStat !== null) {
      if (preStat.isSymbolicLink() || !preStat.isFile()) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: target file "${targetPath}" must be a regular file, not a symlink`
        )
      }
      const canonicalExisting = fs.realpathSync(targetPath)
      if (!isStrictlyInsideDir(canonicalExisting, canonicalRoot, platform)) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: target file "${canonicalExisting}" escapes root "${canonicalRoot}"`
        )
      }
      return {
        existed: true,
        filePath: canonicalExisting,
        relativePath: [...cleanDirSegments, fileName].join('/')
      }
    }

    let fd
    try {
      fd = fs.openSync(targetPath, openFlags, fileMode)
    } catch (err) {
      if (err?.code === 'EEXIST') {
        const raceStat = lstatSafeOrNull(targetPath, fileName)
        if (!raceStat || raceStat.isSymbolicLink() || !raceStat.isFile()) {
          throw new StateStoreSecurityError(
            'STATE_SYMLINK_BLOCKED',
            `STATE_SYMLINK_BLOCKED: target file "${targetPath}" became unsafe during creation`
          )
        }
        const canonicalExisting = fs.realpathSync(targetPath)
        if (!isStrictlyInsideDir(canonicalExisting, canonicalRoot, platform)) {
          throw new StateStoreSecurityError(
            'STATE_SYMLINK_BLOCKED',
            `STATE_SYMLINK_BLOCKED: target file "${canonicalExisting}" escapes root "${canonicalRoot}"`
          )
        }
        return {
          existed: true,
          filePath: canonicalExisting,
          relativePath: [...cleanDirSegments, fileName].join('/')
        }
      }
      if (err?.code === 'ELOOP' || err?.code === 'EMLINK' || err?.code === 'ENOTDIR') {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: refused symlink write on "${targetPath}" (${err.code})`
        )
      }
      throw err
    }

    try {
      const fdStat = fs.fstatSync(fd)
      if (!fdStat.isFile()) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: opened descriptor for "${targetPath}" is not a regular file`
        )
      }
      fs.writeFileSync(fd, payload, 'utf8')
    } finally {
      fs.closeSync(fd)
    }

    const postStat = lstatSafeOrNull(targetPath, fileName)
    if (!postStat || postStat.isSymbolicLink() || !postStat.isFile()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: post-write verification failed for "${targetPath}"`
      )
    }
    const canonicalWritten = fs.realpathSync(targetPath)
    if (!isStrictlyInsideDir(canonicalWritten, canonicalRoot, platform)) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: written file "${canonicalWritten}" escapes root "${canonicalRoot}"`
      )
    }

    return {
      existed: false,
      filePath: canonicalWritten,
      relativePath: [...cleanDirSegments, fileName].join('/')
    }
  }

  if (!createUnique) {
    const res = tryCreateExclusive(baseFileName)
    return {
      created: !res.existed,
      filePath: res.filePath,
      relativePath: res.relativePath,
      canonicalRoot
    }
  }

  const { stem, ext } = splitExtensionForUniqueName(baseFileName)
  for (let attempt = 1; attempt <= 100; attempt += 1) {
    const candidateName = attempt === 1 ? `${stem}${ext}` : `${stem}-${attempt}${ext}`
    const res = tryCreateExclusive(candidateName)
    if (!res.existed) {
      return {
        created: true,
        filePath: res.filePath,
        relativePath: res.relativePath,
        canonicalRoot
      }
    }
  }

  const fallbackName = `${stem}-${randomBytes(4).toString('hex')}${ext}`
  const fallbackRes = tryCreateExclusive(fallbackName)
  return {
    created: !fallbackRes.existed,
    filePath: fallbackRes.filePath,
    relativePath: fallbackRes.relativePath,
    canonicalRoot
  }
}

function execFileWithHardKillJson(file, args, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false
    const finish = (outcome) => {
      if (settled) return
      settled = true
      clearTimeout(guardTimer)
      resolve(outcome)
    }

    let child
    try {
      child = execFile(
        file,
        [...args],
        {
          shell: false,
          timeout: timeoutMs,
          killSignal: 'SIGKILL',
          maxBuffer: MAX_STDOUT_BYTES,
          windowsHide: true
        },
        (error, stdout, stderr) => {
          const outText = typeof stdout === 'string' ? stdout : String(stdout || '')
          const errText = typeof stderr === 'string' ? stderr : String(stderr || '')
          if (!error) {
            finish({
              exitCode: 0,
              stdout: outText,
              stderr: errText,
              timedOut: false,
              spawnErrorCode: null
            })
            return
          }
          const timedOut = Boolean(error.killed || error.signal === 'SIGKILL')
          const exitCode = typeof error.code === 'number' ? error.code : 1
          const spawnErrorCode = typeof error.code === 'string' ? error.code : null
          finish({
            exitCode,
            stdout: outText,
            stderr: errText,
            timedOut,
            spawnErrorCode
          })
        }
      )
    } catch (err) {
      finish({
        exitCode: 1,
        stdout: '',
        stderr: String(err?.message || err),
        timedOut: false,
        spawnErrorCode: typeof err?.code === 'string' ? err.code : 'spawn_error'
      })
      return
    }

    const guardTimer = setTimeout(() => {
      try {
        child.kill('SIGKILL')
      } catch {
        // ignore if already exited
      }
      finish({
        exitCode: 1,
        stdout: '',
        stderr: 'Process timed out and was terminated with SIGKILL.',
        timedOut: true,
        spawnErrorCode: 'ETIMEDOUT'
      })
    }, timeoutMs + 100)
  })
}

function tryParseJsonLoose(text) {
  if (typeof text !== 'string') return null
  const trimmed = text.trim()
  if (!trimmed) return null
  try {
    return JSON.parse(trimmed)
  } catch {
    const start = trimmed.indexOf('{')
    const end = trimmed.lastIndexOf('}')
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1))
      } catch {
        return null
      }
    }
    return null
  }
}

export async function invokeOrcaPluginOpenEditor(absFilePath, options = {}) {
  const platform = options.platform || process.platform
  const validated = validateSafeProjectPathString(absFilePath)
  if (!validated.isAbsolute || !path.isAbsolute(absFilePath)) {
    throw new StateStoreSecurityError(
      'SANDBOX_VIOLATION',
      `orca plugin open --editor 仅接受合法绝对路径，已拦截："${absFilePath}"。`
    )
  }

  const stat = lstatSafeOrNull(absFilePath, 'editorTargetFile')
  if (!stat || stat.isSymbolicLink() || !stat.isFile()) {
    throw new StateStoreSecurityError(
      'STATE_SYMLINK_BLOCKED',
      `STATE_SYMLINK_BLOCKED: target project file "${absFilePath}" must exist as a regular non-symlink file`
    )
  }
  const canonicalFile = fs.realpathSync(absFilePath)
  if (options.allowedRoot) {
    const canonicalAllowedRoot = fs.realpathSync(path.resolve(options.allowedRoot))
    if (!isStrictlyInsideDir(canonicalFile, canonicalAllowedRoot, platform)) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: target project file "${canonicalFile}" escapes allowed root "${canonicalAllowedRoot}"`
      )
    }
  }
  if (!canonicalFile || canonicalFile.startsWith('-') || /[\x00-\x1f\x7f]/.test(canonicalFile)) {
    throw new StateStoreSecurityError(
      'SANDBOX_VIOLATION',
      `拒绝向 CLI 传递不安全路径："${canonicalFile}"。`
    )
  }

  const cliPath = await resolveOrcaCliPath(options, () => 400)
  if (!cliPath && !options.runOpenCliCommand) {
    return {
      ok: false,
      errorCode: 'cli_not_found',
      messageZh: `未检测到本机 orca CLI，无法自动唤起主多轨道编辑器。工程文件已保存至 ${canonicalFile}，请在 Orca 桌面端手动打开。`
    }
  }

  const pluginKey =
    typeof options.pluginKey === 'string' && options.pluginKey.trim()
      ? options.pluginKey.trim()
      : ORCA_PLUGIN_KEY
  const timeoutMs = Math.min(
    EDITOR_OPEN_CLI_TIMEOUT_MS,
    Math.max(200, Math.round(options.timeoutMs ?? EDITOR_OPEN_CLI_TIMEOUT_MS))
  )
  const args = ['plugin', 'open', pluginKey, '--editor', canonicalFile, '--json']

  const execResult = options.runOpenCliCommand
    ? await options.runOpenCliCommand(cliPath || 'orca', args, { shell: false, timeoutMs })
    : await execFileWithHardKillJson(cliPath, args, timeoutMs)

  const parsedOut = tryParseJsonLoose(execResult?.stdout)
  const parsedErr = parsedOut || tryParseJsonLoose(execResult?.stderr)
  const succeeded =
    execResult &&
    execResult.exitCode === 0 &&
    !execResult.timedOut &&
    !execResult.spawnErrorCode &&
    parsedOut &&
    typeof parsedOut === 'object' &&
    parsedOut.ok === true &&
    parsedOut.opened !== false &&
    parsedOut.result?.opened !== false

  if (succeeded) {
    return {
      ok: true,
      filePath: canonicalFile,
      cliOutput: parsedOut
    }
  }

  const errorCode =
    (typeof parsedErr?.error?.code === 'string' && parsedErr.error.code.trim()) ||
    (typeof parsedErr?.code === 'string' && parsedErr.code.trim()) ||
    (execResult?.timedOut
      ? 'cli_timeout'
      : execResult?.spawnErrorCode === 'ENOENT'
        ? 'cli_not_found'
        : 'cli_open_failed')

  const rawDetail =
    (typeof parsedErr?.error?.message === 'string' && parsedErr.error.message.trim()) ||
    (typeof parsedErr?.message === 'string' && parsedErr.message.trim()) ||
    ''

  let messageZh
  if (errorCode === 'capability_denied' || errorCode === 'consent_required') {
    messageZh = `未能自动打开主多轨道编辑器（${errorCode}）：插件权限尚未批准，请在 Orca 插件管理中重新批准本插件后重试。工程文件已保存至 ${canonicalFile}。`
  } else if (errorCode === 'no_workspace' || errorCode === 'unavailable') {
    messageZh = `未能自动打开主多轨道编辑器（${errorCode}）：当前 Orca 未运行桌面窗口或无可用工作区（如 headless orca serve）。工程文件已保存至 ${canonicalFile}，请在 Orca 桌面端打开。`
  } else if (errorCode === 'cli_timeout') {
    messageZh = `调用 orca plugin open --editor 超时（>${timeoutMs}ms），未能确认主多轨道编辑器已打开。工程文件已保存至 ${canonicalFile}。`
  } else {
    messageZh = `未能通过 Orca CLI 打开主多轨道编辑器（${errorCode}${rawDetail ? `: ${rawDetail}` : ''}）。工程文件已保存至 ${canonicalFile}，请检查 Orca 桌面端是否已启用本插件。`
  }

  return {
    ok: false,
    errorCode,
    messageZh
  }
}

function resolveRelativeSegmentsIfInsideRoot(absCandidate, rootDir, platform = process.platform) {
  const resolvedCandidate = path.resolve(absCandidate)
  const resolvedRoot = path.resolve(rootDir)
  let matchedBase = null

  if (isStrictlyInsideDir(resolvedCandidate, resolvedRoot, platform)) {
    matchedBase = resolvedRoot
  } else {
    try {
      const rootStat = lstatSafeOrNull(resolvedRoot, 'workspaceRootCheck')
      if (rootStat && !rootStat.isSymbolicLink() && rootStat.isDirectory()) {
        const canonicalRoot = fs.realpathSync(resolvedRoot)
        if (isStrictlyInsideDir(resolvedCandidate, canonicalRoot, platform)) {
          matchedBase = canonicalRoot
        }
      }
    } catch {
      // ignore
    }
  }

  if (!matchedBase) return null
  const rel = path.relative(matchedBase, resolvedCandidate).replace(/\\/g, '/')
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null
  const segments = rel.split('/').filter((seg) => seg.length > 0 && seg !== '.')
  return segments.length > 0 ? segments : null
}

function formatHostOpenFailureMessageZh(errorCode, absPath, rawMessage) {
  if (errorCode === 'capability_denied' || errorCode === 'consent_required') {
    return `未能自动打开主多轨道编辑器（${errorCode}）：插件已新增工作区读写权限（workspace:read / workspace:write），请在 Orca 插件管理中重新批准本插件权限后再试。${absPath ? `工程文件已保存至 ${absPath}。` : ''}`
  }
  if (errorCode === 'no_workspace' || errorCode === 'unavailable') {
    return `未能自动打开主多轨道编辑器（${errorCode}）：当前无可用 Orca 桌面窗口（例如 headless orca serve）。${absPath ? `工程文件已保存至 ${absPath}，请在 Orca 桌面端打开。` : ''}`
  }
  return `未能自动打开主多轨道编辑器（${errorCode}${rawMessage ? `: ${rawMessage}` : ''}）。${absPath ? `工程文件已保存至 ${absPath}。` : ''}`
}

export async function launchProjectInNativeEditor({
  state,
  requestedPath = null,
  createUnique = false,
  workspaceBridge = null,
  stateDir,
  homeDir,
  cliPath,
  pluginKey,
  timeoutMs,
  runOpenCliCommand,
  platform = process.platform
}) {
  const effectiveStateDir = resolveVideoStudioStateDir({ stateDir, homeDir })
  const checkParentOrcaDir = !stateDir && !(process.env.OVS_STATE_DIR || '').trim()
  const fallbackProjectsRoot = path.join(effectiveStateDir, 'projects')

  // Step 1: Query focused local workspace via OrcaHostAdapter bridge
  let focusedLocalWorkspace = null
  let localWorkspaces = []
  if (workspaceBridge) {
    try {
      const ctx = await workspaceBridge.readContext()
      const listed = await workspaceBridge.listWorkspaces()
      const rows = Array.isArray(listed?.workspaces) ? listed.workspaces : []
      localWorkspaces = rows.filter(
        (ws) =>
          ws &&
          typeof ws.id === 'string' &&
          ws.id.trim().length > 0 &&
          typeof ws.path === 'string' &&
          ws.path.trim().length > 0 &&
          (ws.hostId === 'local' || ws.hostId === null || ws.hostId === undefined)
      )
      if (ctx && typeof ctx.workspaceId === 'string' && ctx.workspaceId.trim()) {
        focusedLocalWorkspace =
          localWorkspaces.find((ws) => ws.id === ctx.workspaceId) || null
      }
    } catch (err) {
      const code = typeof err?.code === 'string' ? err.code : ''
      if (code === 'capability_denied' || code === 'consent_required') {
        return {
          ok: false,
          editorOpen: false,
          errorCode: code,
          activeProjectPath:
            typeof state?.activeProjectPath === 'string' ? state.activeProjectPath : null,
          messageZh: formatHostOpenFailureMessageZh(code, null, err?.message)
        }
      }
      // Non-permission workspace query unavailability falls back cleanly to Path 2
      focusedLocalWorkspace = null
      localWorkspaces = []
    }
  }

  // Step 2: Validate requestedPath and choose Path 1 vs Path 2
  const trimmedReq = typeof requestedPath === 'string' ? requestedPath.trim() : ''
  let parsedReq = null
  if (trimmedReq && !createUnique) {
    try {
      parsedReq = validateSafeProjectPathString(trimmedReq)
    } catch (err) {
      return {
        ok: false,
        editorOpen: false,
        errorCode: err?.code || 'SANDBOX_VIOLATION',
        activeProjectPath: null,
        messageZh: err?.message || '工程路径不安全，已拒绝打开。'
      }
    }
  }

  let selectedPathMode = 'path2'
  let targetWorkspace = null
  let targetRootDir = fallbackProjectsRoot
  let targetRelativeSegments = []

  if (createUnique) {
    const uniqueFileName = slugifyProjectFileName(state?.projectName, state?.projectId)
    if (focusedLocalWorkspace) {
      selectedPathMode = 'path1'
      targetWorkspace = focusedLocalWorkspace
      targetRootDir = focusedLocalWorkspace.path
      targetRelativeSegments = ['projects', uniqueFileName]
    } else {
      selectedPathMode = 'path2'
      targetRootDir = fallbackProjectsRoot
      targetRelativeSegments = [uniqueFileName]
    }
  } else if (!parsedReq) {
    const defaultFileName = slugifyProjectFileName(state?.projectName, state?.projectId)
    if (focusedLocalWorkspace) {
      selectedPathMode = 'path1'
      targetWorkspace = focusedLocalWorkspace
      targetRootDir = focusedLocalWorkspace.path
      targetRelativeSegments = ['projects', defaultFileName]
    } else {
      selectedPathMode = 'path2'
      targetRootDir = fallbackProjectsRoot
      targetRelativeSegments = [defaultFileName]
    }
  } else if (!parsedReq.isAbsolute) {
    if (focusedLocalWorkspace) {
      selectedPathMode = 'path1'
      targetWorkspace = focusedLocalWorkspace
      targetRootDir = focusedLocalWorkspace.path
      targetRelativeSegments = parsedReq.segments
    } else {
      selectedPathMode = 'path2'
      targetRootDir = fallbackProjectsRoot
      targetRelativeSegments = [parsedReq.fileName]
    }
  } else {
    // Absolute path requested: check focused local workspace, then other local workspaces, then fallbackProjectsRoot
    const focusedRel = focusedLocalWorkspace
      ? resolveRelativeSegmentsIfInsideRoot(parsedReq.normalized, focusedLocalWorkspace.path, platform)
      : null
    if (focusedLocalWorkspace && focusedRel) {
      selectedPathMode = 'path1'
      targetWorkspace = focusedLocalWorkspace
      targetRootDir = focusedLocalWorkspace.path
      targetRelativeSegments = focusedRel
    } else {
      let matchedOtherWs = null
      let matchedOtherRel = null
      for (const ws of localWorkspaces) {
        const rel = resolveRelativeSegmentsIfInsideRoot(parsedReq.normalized, ws.path, platform)
        if (rel) {
          matchedOtherWs = ws
          matchedOtherRel = rel
          break
        }
      }
      if (matchedOtherWs && matchedOtherRel) {
        selectedPathMode = 'path1'
        targetWorkspace = matchedOtherWs
        targetRootDir = matchedOtherWs.path
        targetRelativeSegments = matchedOtherRel
      } else {
        const fallbackRel = resolveRelativeSegmentsIfInsideRoot(
          parsedReq.normalized,
          fallbackProjectsRoot,
          platform
        )
        if (fallbackRel) {
          selectedPathMode = 'path2'
          targetRootDir = fallbackProjectsRoot
          targetRelativeSegments = fallbackRel
        } else {
          return {
            ok: false,
            editorOpen: false,
            errorCode: 'SANDBOX_VIOLATION',
            activeProjectPath: null,
            messageZh: `工程路径 "${parsedReq.normalized}" 超出已打开的本地工作区及 ~/.orca/video-studio/projects 沙箱目录，已拦截。`
          }
        }
      }
    }
  }

  // Step 3: Persist schema-valid `.ovs.json` with strict symlink / O_NOFOLLOW / canonical guards
  const doc = buildOvsProjectDocument(state)
  let persisted
  try {
    persisted = persistOvsProjectFileSafe({
      rootDir: targetRootDir,
      relativeSegments: targetRelativeSegments,
      document: doc,
      createRootIfMissing: selectedPathMode === 'path2',
      checkParentOrcaDir: selectedPathMode === 'path2' && checkParentOrcaDir,
      createUnique,
      dirMode: selectedPathMode === 'path2' ? 0o700 : 0o755,
      fileMode: selectedPathMode === 'path2' ? 0o600 : 0o644,
      platform
    })
  } catch (err) {
    return {
      ok: false,
      editorOpen: false,
      errorCode: err?.code || 'STATE_SYMLINK_BLOCKED',
      activeProjectPath: null,
      messageZh: err?.message || '写入 .ovs.json 工程文件被安全护栏拦截。'
    }
  }

  // Step 4: Atomically sync REAL absolute path to `~/.orca/video-studio/active-session.json`
  try {
    syncActiveSessionFromState(
      { ...(state && typeof state === 'object' ? state : {}), activeProjectPath: persisted.filePath },
      {
        activeProjectPath: persisted.filePath,
        carrier: 'orca_custom_editor',
        stateDir,
        homeDir
      }
    )
  } catch (err) {
    return {
      ok: false,
      editorOpen: false,
      errorCode: err?.code || 'STATE_SYMLINK_BLOCKED',
      activeProjectPath: persisted.filePath,
      created: persisted.created,
      messageZh: err?.message || `同步 active-session.json 失败。工程文件位于 ${persisted.filePath}。`
    }
  }

  // Step 5: Execute real native editor launch (Path 1 or Path 2)
  if (selectedPathMode === 'path1' && workspaceBridge && targetWorkspace) {
    try {
      await workspaceBridge.openWorkspace(targetWorkspace.id)
      const openRes = await workspaceBridge.openEditor(targetWorkspace.id, persisted.relativePath)
      if (openRes && openRes.opened === true) {
        return {
          ok: true,
          editorOpen: true,
          activeProjectPath: persisted.filePath,
          relativePath: persisted.relativePath,
          workspaceId: targetWorkspace.id,
          launchPath: 'workspace_editor_open',
          created: persisted.created,
          messageZh: `已在主多轨道编辑器中打开 ${persisted.filePath}，并自动同步 active-session.json。`
        }
      }
      return {
        ok: false,
        editorOpen: false,
        errorCode: 'editor_open_not_confirmed',
        activeProjectPath: persisted.filePath,
        created: persisted.created,
        messageZh: formatHostOpenFailureMessageZh(
          'editor_open_not_confirmed',
          persisted.filePath,
          'editor.open 未返回 opened: true'
        )
      }
    } catch (err) {
      const errorCode = typeof err?.code === 'string' && err.code.trim() ? err.code.trim() : 'editor_open_failed'
      return {
        ok: false,
        editorOpen: false,
        errorCode,
        activeProjectPath: persisted.filePath,
        created: persisted.created,
        messageZh: formatHostOpenFailureMessageZh(errorCode, persisted.filePath, err?.message)
      }
    }
  }

  // Path 2: Fallback via `orca plugin open peterhiroshi-hub.video-studio --editor <absPath> --json`
  try {
    const cliOutcome = await invokeOrcaPluginOpenEditor(persisted.filePath, {
      allowedRoot: fallbackProjectsRoot,
      stateDir,
      homeDir,
      cliPath,
      pluginKey,
      timeoutMs,
      runOpenCliCommand,
      platform
    })
    if (cliOutcome.ok) {
      return {
        ok: true,
        editorOpen: true,
        activeProjectPath: persisted.filePath,
        launchPath: 'cli_plugin_open_editor',
        created: persisted.created,
        messageZh: `已通过 Orca 主编辑器打开 ${persisted.filePath}，并自动同步 active-session.json。`
      }
    }
    return {
      ok: false,
      editorOpen: false,
      errorCode: cliOutcome.errorCode,
      activeProjectPath: persisted.filePath,
      created: persisted.created,
      messageZh: cliOutcome.messageZh
    }
  } catch (err) {
    return {
      ok: false,
      editorOpen: false,
      errorCode: err?.code || 'cli_open_failed',
      activeProjectPath: persisted.filePath,
      created: persisted.created,
      messageZh: err?.message || `未能通过 Orca CLI 打开 ${persisted.filePath}。`
    }
  }
}

// ============================================================================
// OVS-25: Dual-Mode TeamProvisioningAdapter & 3 Preset Video Team Templates
// (`Standard PRD v1.5` §4.11, §5.1.3, TC-38–TC-41, Appendix 6.6)
// ============================================================================

const RAW_PRESET_VIDEO_TEAM_TEMPLATES = [
  {
    templateId: 'ai-ad-4bot-crew',
    titleZh: 'AI 营销广告 4 人成片组',
    summaryZh:
      '覆盖制片统筹、分镜与视觉生成、卡点剪辑及调色合成质检的 4 人完整商业广告成片编队。',
    defaultGroupName: 'AI 营销广告 4 人成片组',
    recommendedBudgetCapUsd: {
      perTask: 1.5,
      project: 5.0
    },
    members: [
      {
        roleKey: 'producer-director',
        defaultName: '制片导演',
        isDefaultLead: true,
        purposeOneLine: '统筹商业广告脚本拆解、分镜派单、预算控制与最终成片汇总。',
        doesSummary:
          '作为默认负责人读取当前 Video Studio 工程上下文，按镜头分配视觉生成、剪辑节奏与调色质检任务，并以 propose_only 模式汇总提案。<!-- ovs-capable -->',
        reportsSummary:
          '向创作者汇报分镜进度、预估费用与待确认 Needs Me 事项，确保成片贴合品牌卖点。',
        requiredSkills: ['ovs-storyboard', 'ovs-pacing'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'storyboard-visual',
        defaultName: '分镜与视觉生成师',
        isDefaultLead: false,
        purposeOneLine: '负责分镜脚本、多模型镜头选模与高一致性主画面视觉生成。',
        doesSummary:
          '根据制片导演拆解的镜头清单执行智能选模与参考帧锁定，输出多候选 Take 供创作者分屏对比。<!-- ovs-capable -->',
        reportsSummary:
          '提交镜头候选版本、成本对比与一致性锁定摘要至群聊及时间线候选轨。',
        requiredSkills: ['ovs-visual-gen', 'ovs-shot-routing'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'editor-rhythm',
        defaultName: '剪辑与节奏师',
        isDefaultLead: false,
        purposeOneLine: '负责多轨粗精剪、音乐重拍卡点对齐与片尾品牌字幕节奏编排。',
        doesSummary:
          '调用 Video Studio 时间线工具完成切点微调、重拍对齐、字幕时间轴整理与多轨冲突融合提案。<!-- ovs-capable -->',
        reportsSummary:
          '输出剪辑节奏调整摘要、卡点对齐报告与可一键回滚的时间线提案。',
        requiredSkills: ['ovs-timeline', 'ovs-beat-sync'],
        recommendedAgent: 'codex'
      },
      {
        roleKey: 'color-qa',
        defaultName: '调色与合成质检师',
        isDefaultLead: false,
        purposeOneLine: '负责电影感风格调色、人声压低混音及导出前声画同步质检。',
        doesSummary:
          '执行分屏对比调色提案、音频响度平衡与合成导出前质检，拦截穿帮与音画漂移。<!-- ovs-capable -->',
        reportsSummary:
          '汇报调色前后对比、音画质检结果与最终交付导出清单。',
        requiredSkills: ['ovs-color-grade', 'ovs-av-qc'],
        recommendedAgent: 'gemini'
      }
    ]
  },
  {
    templateId: 'short-form-2bot-duo',
    titleZh: '自媒体短片极速 2 人组',
    summaryZh:
      '轻量高性价比 2 人极速出片编队，适合口播、产品种草与高频短视频日更。',
    defaultGroupName: '自媒体短片极速 2 人组',
    recommendedBudgetCapUsd: {
      perTask: 0.8,
      project: 2.5
    },
    members: [
      {
        roleKey: 'script-edit-lead',
        defaultName: '口播脚本剪辑主创',
        isDefaultLead: true,
        purposeOneLine:
          '担任口播/脚本剪辑主创，负责脚本文案拆解、口播精剪、字幕与导出节奏统筹。',
        doesSummary:
          '作为默认负责人主导短视频脚本结构、口播气口剪辑、字幕精修与极速成片导出提案。<!-- ovs-capable -->',
        reportsSummary:
          '向创作者汇报成片时长、字幕校对结果与低成本出片方案。',
        requiredSkills: ['ovs-script-edit', 'ovs-caption-export'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'visual-pack-partner',
        defaultName: '视觉生成与包装搭档',
        isDefaultLead: false,
        purposeOneLine:
          '负责短视频 B-Roll 画面生成、本地零成本动态字卡与封面视觉包装。',
        doesSummary:
          '优先使用本地零成本动态字卡与轻量云端主镜生成补齐视觉画面，严格遵循单次预算上限。<!-- ovs-capable -->',
        reportsSummary:
          '提交 B-Roll 候选画面、包装字卡提案与单镜成本明细。',
        requiredSkills: ['ovs-visual-gen', 'ovs-motion-title'],
        recommendedAgent: 'codex'
      }
    ]
  },
  {
    templateId: 'brand-polish-3bot-trio',
    titleZh: '品牌片精修 3 人组',
    summaryZh:
      '面向商业品牌片与新品发布会的 3 人精修编队，专攻动态图形包装与电影级精剪调色。',
    defaultGroupName: '品牌片精修 3 人组',
    recommendedBudgetCapUsd: {
      perTask: 1.2,
      project: 4.0
    },
    members: [
      {
        roleKey: 'creative-director',
        defaultName: '创意总监',
        isDefaultLead: true,
        purposeOneLine: '把控品牌视觉识别、叙事节奏、资产一致性锁定与最终审片。',
        doesSummary:
          '作为默认负责人维护品牌色板、标志规范与核心镜头审美标准，协调动效与精剪调色提案。<!-- ovs-capable -->',
        reportsSummary:
          '向创作者输出品牌一致性审片意见、修改优先级与终版交付确认。',
        requiredSkills: ['ovs-storyboard', 'ovs-brand-lock'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'motion-ae-specialist',
        defaultName: 'Motion Graphic 与 AE 专家',
        isDefaultLead: false,
        purposeOneLine:
          '担任 Motion Graphic / AE 专家，负责品牌片头片尾动态图形、排版字卡与本地零成本动效。',
        doesSummary:
          '通过本地动效与 AE 桥接制作高质感品牌标题、数据标注与转场包装，确保 0 额外云端浪费。<!-- ovs-capable -->',
        reportsSummary:
          '提交动态图形叠加层提案、模板参数说明与预览对比结果。',
        requiredSkills: ['ovs-motion-title', 'ovs-ae-bridge'],
        recommendedAgent: 'codex'
      },
      {
        roleKey: 'davinci-lut-colorist',
        defaultName: '达芬奇精剪与 LUT 调色师',
        isDefaultLead: false,
        purposeOneLine:
          '负责达芬奇多轨精剪、电影级 LUT 色彩风格统一与母版级成片交付。',
        doesSummary:
          '在多轨时间线上精细打磨剪辑节奏、应用电影感 LUT 调色提案并支持 OTIO/FCPXML 无损交接。<!-- ovs-capable -->',
        reportsSummary:
          '提交精剪时间线提案、分屏调色对比与达芬奇工程导出报告。',
        requiredSkills: ['ovs-timeline', 'ovs-color-grade'],
        recommendedAgent: 'gemini'
      }
    ]
  }
]

export const PRESET_VIDEO_TEAM_TEMPLATES = Object.freeze(
  RAW_PRESET_VIDEO_TEAM_TEMPLATES.map((tpl) => {
    for (const member of tpl.members) {
      assertSafeCliBotRef(member.defaultName)
    }
    return Object.freeze({
      ...tpl,
      recommendedBudgetCapUsd: Object.freeze({ ...tpl.recommendedBudgetCapUsd }),
      members: Object.freeze(
        tpl.members.map((m) =>
          Object.freeze({
            ...m,
            requiredSkills: Object.freeze([...m.requiredSkills])
          })
        )
      )
    })
  })
)

export function getVideoTeamTemplateById(templateId) {
  return PRESET_VIDEO_TEAM_TEMPLATES.find((t) => t.templateId === templateId)
}

export function buildGuidedGroupSetupPayload(groupName, memberDisplayNames = [], projectPath = null) {
  const safeGroupName =
    typeof groupName === 'string' && groupName.trim() ? groupName.trim() : 'Video Studio 创作团队'
  const cleanedMembers = Array.from(
    new Set(
      (Array.isArray(memberDisplayNames) ? memberDisplayNames : [])
        .map((n) => (typeof n === 'string' ? n.trim() : ''))
        .filter((n) => n.length > 0)
    )
  )
  const memberListText =
    cleanedMembers.length > 0
      ? cleanedMembers.map((name, idx) => `${idx + 1}. ${name}`).join('\n')
      : '1. 制片导演'
  const leadName = cleanedMembers[0] || '制片导演'
  const projectLine =
    typeof projectPath === 'string' && projectPath.trim().length > 0
      ? `当前绑定工程：${projectPath.trim()}`
      : '当前工程：已通过 active-session.json 实时同步'

  const starterPromptZh = [
    '【Orca 建群与团队启动引导】',
    `建议群名称：${safeGroupName}`,
    projectLine,
    `拉入成员（共 ${cleanedMembers.length} 位）：`,
    memberListText,
    `默认负责人（★ Lead）：${leadName}`,
    '',
    '建群后可发送开场指令：',
    `@${leadName} 请先读取当前 Video Studio 工程（ovs_get_active_session），与群内成员协同规划镜头分工并提交首批 propose_only 提案。`
  ].join('\n')

  return {
    suggestedGroupName: safeGroupName,
    memberDisplayNames: cleanedMembers,
    starterPromptZh
  }
}

function readNonEmptyStringField(value) {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

function parseNativeGroupListJson(stdout) {
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    return []
  }

  let items = []
  if (Array.isArray(parsed)) {
    items = parsed
  } else if (parsed && typeof parsed === 'object') {
    if (parsed.result && typeof parsed.result === 'object' && Array.isArray(parsed.result.groups)) {
      items = parsed.result.groups
    } else if (Array.isArray(parsed.groups)) {
      items = parsed.groups
    } else if (Array.isArray(parsed.chats)) {
      items = parsed.chats
    }
  }

  const groups = []
  const seenIds = new Set()
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue
    const rawGroupId =
      readNonEmptyStringField(raw.groupId) ||
      readNonEmptyStringField(raw.id) ||
      readNonEmptyStringField(raw.chatId)
    if (!rawGroupId) continue
    const checkedId = sanitizeSafeCliBotRef(rawGroupId)
    if (!checkedId.ok || seenIds.has(checkedId.value)) continue
    seenIds.add(checkedId.value)

    const name =
      readNonEmptyStringField(raw.name) ||
      readNonEmptyStringField(raw.title) ||
      checkedId.value
    const replyMode = readNonEmptyStringField(raw.replyMode)
    const rawMembers = Array.isArray(raw.memberBotIds)
      ? raw.memberBotIds
      : Array.isArray(raw.members)
        ? raw.members
        : Array.isArray(raw.bots)
          ? raw.bots
          : []
    const memberBotIds = []
    for (const m of rawMembers) {
      let candidateId
      if (typeof m === 'string') {
        candidateId = m
      } else if (m && typeof m === 'object') {
        candidateId =
          readNonEmptyStringField(m.botId) ||
          readNonEmptyStringField(m.id) ||
          readNonEmptyStringField(m.name)
      }
      if (!candidateId) continue
      const checkedMember = sanitizeSafeCliBotRef(candidateId)
      if (checkedMember.ok && !memberBotIds.includes(checkedMember.value)) {
        memberBotIds.push(checkedMember.value)
      }
    }

    groups.push({
      groupId: checkedId.value,
      name,
      ...(replyMode ? { replyMode } : {}),
      memberBotIds
    })
  }
  return groups
}

function parseOfferCliAccepted(stdout) {
  if (stdout === null || stdout === undefined) return false
  const trimmed = String(stdout).trim()
  if (!trimmed) return true
  try {
    const parsed = JSON.parse(trimmed)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      if (parsed.ok === false || parsed.declined === true) return false
      const status = typeof parsed.status === 'string' ? parsed.status.toLowerCase() : ''
      if (status === 'declined' || status === 'rejected' || status === 'failed' || status === 'error') {
        return false
      }
    }
    return true
  } catch {
    const lower = trimmed.toLowerCase()
    return !(lower.includes('declined') || lower.includes('rejected') || lower.includes('error:'))
  }
}

function mapBotRecordToGroupMember(bot) {
  return {
    botId: bot.botId,
    displayName: bot.displayName,
    agent: bot.agent,
    specialtySummary: bot.specialtySummary,
    hasVideoStudioMcp: Boolean(bot.signals?.hasVideoStudioMcp),
    installedOvsSkills: Array.isArray(bot.signals?.installedOvsSkills)
      ? [...bot.signals.installedOvsSkills]
      : [],
    soulCapabilityTag: Boolean(bot.signals?.soulCapabilityTag),
    paused: Boolean(bot.paused),
    linkState: bot.linkState,
    ...(bot.hostLabel !== undefined ? { hostLabel: bot.hostLabel } : {}),
    ...(bot.isRemoteHost !== undefined ? { isRemoteHost: Boolean(bot.isRemoteHost) } : {}),
    ...(bot.server !== undefined ? { server: bot.server } : {}),
    ...(bot.serverOn !== undefined ? { serverOn: bot.serverOn } : {}),
    ...(bot.chatsCount !== undefined ? { chatsCount: bot.chatsCount } : {}),
    ...(bot.hasHomeChat !== undefined ? { hasHomeChat: bot.hasHomeChat } : {})
  }
}

function isMemberVideoStudioCapable(member) {
  return (
    member.hasVideoStudioMcp ||
    (Array.isArray(member.installedOvsSkills) && member.installedOvsSkills.length > 0) ||
    Boolean(member.soulCapabilityTag) ||
    member.linkState === 'linked_ready' ||
    member.linkState === 'capable_unbound' ||
    member.linkState === 'needs_mcp_setup'
  )
}

/**
 * Dual-Mode `TeamProvisioningAdapter` for Orca Video Studio Plugin (`PRD v1.5` §4.11, TC-38–TC-41).
 *
 * - Mode A (`native_host_cli`): Auto-upgrades when native group API or `orca bot group --help` is available.
 * - Mode B (`safe_bridge_guided`): Works out-of-the-box on Orca >= 1.4.283 using official CLI only
 *   (`orca bot list --json`, `orca bot tools` / `add`, `orca bot create --offer`, `shell: false`).
 * - ZERO Orca private SQLite access. ZERO silent writes to `~/.orca/bots/`.
 * - ALL state writes (`studio-bots.json`, `active-session.json`) enforce `lstatSync` + `O_NOFOLLOW`
 *   + canonical `~/.orca/video-studio` containment + credential guard.
 */
export function createTeamProvisioningAdapter(options = {}) {
  const stateOptions = {
    ...(options.stateDir !== undefined ? { stateDir: options.stateDir } : {}),
    ...(options.homeDir !== undefined ? { homeDir: options.homeDir } : {}),
    ...(options.platform !== undefined ? { platform: options.platform } : {})
  }

  const runCli =
    options.runCliCommand ||
    ((bin, args, timeoutMs) => execFileWithHardKill(bin, args, timeoutMs))

  const getNowIso = options.nowIso || (() => new Date().toISOString())
  const modeCacheTtlMs = Math.max(
    0,
    Math.round(options.modeCacheTtlMs ?? DEFAULT_TEAM_MODE_CACHE_TTL_MS)
  )

  let cachedMode = null
  const offerLedger = new Map()
  const templateSessions = new Map()

  const runDiscovery = async (forceRefresh = false, projectPathOverride) => {
    const activeCtx = options.getActiveProjectContext?.() || null
    const effectiveProjectPath =
      projectPathOverride !== undefined
        ? projectPathOverride
        : activeCtx?.activeProjectPath ?? null

    const discoverOpts = {
      ...stateOptions,
      ...(options.orcaBotsDir ? { orcaBotsDir: options.orcaBotsDir } : {}),
      ...(options.cliPath ? { cliPath: options.cliPath } : {}),
      ...(options.cliCandidates ? { cliCandidates: options.cliCandidates } : {}),
      activeProjectPath: effectiveProjectPath,
      projectLinkedBotIds: activeCtx?.state?.linkedBotIds || [],
      projectDefaultResponderBotId: activeCtx?.state?.defaultResponderBotId ?? null,
      forceRefresh,
      runCliCommand: runCli
    }

    return options.discoverStudioBotsImpl
      ? await options.discoverStudioBotsImpl(discoverOpts)
      : await discoverStudioCapableBots(discoverOpts)
  }

  const detectProvisioningMode = async () => {
    if (options.nativeGroupApi) {
      return 'native_host_cli'
    }
    if (cachedMode && modeCacheTtlMs > 0 && cachedMode.expiresAtMs > Date.now()) {
      return cachedMode.mode
    }

    const cliPath =
      options.cliPath ||
      (await resolveOrcaCliPath(options, () => MAX_NATIVE_GROUP_PROBE_TIMEOUT_MS)) ||
      (options.runCliCommand ? 'orca' : null)

    let detected = 'safe_bridge_guided'
    if (cliPath) {
      const helpOut = await runCli(
        cliPath,
        ['bot', 'group', '--help'],
        MAX_NATIVE_GROUP_PROBE_TIMEOUT_MS
      )
      if (helpOut) {
        const lower = String(helpOut).toLowerCase()
        const looksUnsupported =
          lower.includes('unknown command') ||
          lower.includes('unrecognized') ||
          lower.includes('not found')
        const hasGroupSubcommands =
          lower.includes('group') && (lower.includes('list') || lower.includes('create'))
        if (!looksUnsupported && hasGroupSubcommands) {
          detected = 'native_host_cli'
        }
      }
    }

    if (modeCacheTtlMs > 0 && detected === 'native_host_cli') {
      cachedMode = {
        mode: detected,
        expiresAtMs: Date.now() + modeCacheTtlMs
      }
    }
    return detected
  }

  const persistLinkedTeamState = ({
    linkedBotIds,
    defaultResponderBotId,
    groupName,
    projectPath,
    displayNamesByBotId,
    groupBinding
  }) => {
    const registry = readStudioBotsRegistrySafe(stateOptions)
    const activeCtx = options.getActiveProjectContext?.() || null
    const nextGlobalSet = new Set(registry.linkedBotIds)
    for (const id of linkedBotIds) {
      nextGlobalSet.add(id)
    }

    const nextProjectBindings = { ...registry.projectBindings }
    const nextDefaultByProject = { ...registry.defaultResponderByProject }
    const nextGroupLabelByProject = { ...(registry.groupLabelByProject || {}) }
    const nextDisplayNames = { ...(registry.displayNameByBotId || {}) }

    for (const [botId, displayName] of displayNamesByBotId.entries()) {
      if (typeof displayName === 'string' && displayName.trim().length > 0) {
        nextDisplayNames[botId] = displayName.trim()
      }
    }

    const projectKey = typeof projectPath === 'string' && projectPath.trim()
      ? projectPath.trim() : readNonEmptyStringField(activeCtx?.state?.projectId)
    let groupBindingByProject = registry.groupBindingByProject
    if (projectKey) {
      const projectBotIds = Array.from(new Set(linkedBotIds))
      // Core keys group sessions by document ID. Use it only when the active state
      // belongs to this request's project; explicit paths can target other projects.
      const projectId =
        readNonEmptyStringField(activeCtx?.activeProjectPath) === projectKey
          ? readNonEmptyStringField(activeCtx?.state?.projectId) ?? projectKey
          : projectKey
      const existingBindings = isPlainObjectStrict(groupBindingByProject) ? groupBindingByProject : null
      if (existingBindings || groupBinding) {
        groupBindingByProject = { ...existingBindings }
        delete groupBindingByProject[projectKey]
        delete groupBindingByProject[projectId]
        if (groupBinding) {
          groupBindingByProject = { ...groupBindingByProject, [projectId]: groupBinding }
        }
      }
      if (projectId !== projectKey) {
        if (groupBinding) nextProjectBindings[projectId] = projectBotIds
        else delete nextProjectBindings[projectId]
      }
      nextProjectBindings[projectKey] = projectBotIds
      if (defaultResponderBotId) {
        nextDefaultByProject[projectKey] = defaultResponderBotId
      }
      nextGroupLabelByProject[projectKey] = groupName
    }

    writeJsonAtomic(
      resolveStudioBotsRegistryPath(stateOptions),
      {
        ...registry,
        linkedBotIds: Array.from(nextGlobalSet),
        projectBindings: nextProjectBindings,
        defaultResponderByProject: nextDefaultByProject,
        groupLabelByProject: nextGroupLabelByProject,
        displayNameByBotId: nextDisplayNames,
        ...(groupBindingByProject !== undefined ? { groupBindingByProject } : {}),
        updatedAtIso: getNowIso()
      },
      STUDIO_BOTS_REGISTRY_FILENAME,
      stateOptions
    )

    const effectiveProjectPath = projectKey || activeCtx?.activeProjectPath || null
    const nowIso = getNowIso()

    if (activeCtx?.state) {
      syncActiveSessionFromState(activeCtx.state, {
        ...stateOptions,
        activeProjectPath: effectiveProjectPath,
        carrier: 'orca_custom_editor',
        defaultResponderBotId,
        linkedStudioBots: Array.from(new Set(linkedBotIds)),
        nowIso
      })
    } else {
      const existing = readActiveStudioSessionPointer(stateOptions)
      writeActiveStudioSessionPointer(
        {
          schemaVersion: 1,
          activeProjectPath: effectiveProjectPath ?? existing?.activeProjectPath ?? null,
          activeProjectRevision: existing?.activeProjectRevision ?? 1,
          carrier: existing?.carrier ?? 'orca_custom_editor',
          defaultResponderBotId,
          linkedStudioBots: Array.from(new Set(linkedBotIds)),
          permissionMode: existing?.permissionMode ?? 'ask_before_generating',
          pendingNeedsMeIds: existing?.pendingNeedsMeIds ?? [],
          updatedAtIso: nowIso
        },
        stateOptions
      )
    }

    clearStudioBotsDiscoveryCache()
  }

  const listExistingGroups = async () => {
    const [mode, probe] = await Promise.all([detectProvisioningMode(), runDiscovery(true)])

    const discovered = Array.isArray(probe?.discoveredBots) ? probe.discoveredBots : []
    const realBots = discovered.filter((b) => b && b.origin === 'orca_real_bot')
    const botById = new Map()
    const botByNameLower = new Map()
    for (const bot of realBots) {
      botById.set(bot.botId, bot)
      botByNameLower.set(String(bot.displayName || '').toLowerCase(), bot)
    }

    const resolveMember = (ref) => {
      const matched = botById.get(ref) || botByNameLower.get(String(ref).toLowerCase())
      if (matched) return mapBotRecordToGroupMember(matched)
      return {
        botId: ref,
        displayName: ref,
        agent: 'orca-agent',
        specialtySummary: 'Orca 智能体成员',
        hasVideoStudioMcp: false,
        installedOvsSkills: []
      }
    }

    if (mode === 'native_host_cli') {
      let nativeGroups = []
      if (options.nativeGroupApi) {
        nativeGroups = (await options.nativeGroupApi.listGroups()) || []
      } else if (probe?.orcaCliPath || options.runCliCommand) {
        const stdout = await runCli(
          probe?.orcaCliPath || options.cliPath || 'orca',
          ['bot', 'group', 'list', '--json'],
          MAX_NATIVE_GROUP_PROBE_TIMEOUT_MS
        )
        if (stdout) {
          nativeGroups = parseNativeGroupListJson(stdout)
        }
      }

      const enriched = nativeGroups.map((grp) => {
        const members = (grp.memberBotIds || []).map(resolveMember)
        const capable = members.some(isMemberVideoStudioCapable)
        return {
          groupId: grp.groupId,
          name: grp.name,
          groupKind: 'orca_group',
          hostLabel: '本机',
          isRemoteHost: false,
          sourceMode: 'native_host_cli',
          ...(grp.replyMode ? { replyMode: grp.replyMode } : {}),
          members,
          isVideoStudioCapable: capable
        }
      })

      enriched.sort(
        (a, b) => Number(Boolean(b.isVideoStudioCapable)) - Number(Boolean(a.isVideoStudioCapable))
      )
      if (enriched.length > 0) return enriched
      cachedMode = null
    }

    // Mode B (`safe_bridge_guided`): ZERO SQLite access.
    // First reconstruct real Orca Groups strictly via public `orca bot chats --json`.
    if (realBots.length === 0) return []

    const resolvedCliPath = probe?.orcaCliPath || options.cliPath || (options.runCliCommand ? 'orca' : null)
    if (resolvedCliPath) {
      const realOrcaGroups = await discoverRealOrcaGroups({
        cliPath: resolvedCliPath,
        bots: realBots,
        runCliCommand: runCli
      })
      if (realOrcaGroups.length > 0) {
        // Real Orca Groups exist: NEVER lump multi-host bots into a synthetic merged default group!
        return realOrcaGroups
      }
    }

    // Fallback when zero real Orca Group chats exist yet: expose custom_bots bundles
    const studioCapableBots = realBots.filter((b) => b.linkState !== 'unrelated_hidden')
    const unrelatedBots = realBots.filter((b) => b.linkState === 'unrelated_hidden')
    const groups = []

    if (studioCapableBots.length > 0) {
      groups.push({
        groupId: 'orca-studio-capable-bundle',
        name: 'VideoStudio 协作编队（已发现真实 Bots）',
        groupKind: 'custom_bots',
        sourceMode: 'safe_bridge_guided',
        replyMode: 'default_lead',
        members: studioCapableBots.map(mapBotRecordToGroupMember),
        isVideoStudioCapable: true
      })
    }

    if (unrelatedBots.length > 0) {
      groups.push({
        groupId: 'orca-other-bots-bundle',
        name: '其他项目 Orca Bots（默认折叠）',
        groupKind: 'custom_bots',
        sourceMode: 'safe_bridge_guided',
        replyMode: 'mentions_only',
        members: unrelatedBots.map(mapBotRecordToGroupMember),
        isVideoStudioCapable: false
      })
    }

    return groups
  }

  const listAvailableBots = async () => {
    const probe = await runDiscovery(false)
    const discovered = Array.isArray(probe?.discoveredBots) ? probe.discoveredBots : []
    return discovered
      .filter((b) => b && b.origin === 'orca_real_bot')
      .map(mapBotRecordToGroupMember)
  }

  const finalizeGroupMode = async ({
    mode,
    groupName,
    linkedBotIds,
    defaultResponderBotId,
    memberDisplayNames,
    cliPath,
    projectPath
  }) => {
    if (mode === 'native_host_cli') {
      if (linkedBotIds.length > 0) {
        if (options.nativeGroupApi) {
          await options.nativeGroupApi.createGroup({
            name: groupName,
            memberBotIds: linkedBotIds,
            defaultResponderBotId,
            replyMode: 'default_lead'
          })
        } else if (cliPath) {
          const memberArgs = []
          for (const botId of linkedBotIds) {
            memberArgs.push('--member', assertSafeBotId(botId))
          }
          await runCli(
            cliPath,
            [
              'bot',
              'group',
              'create',
              '--name',
              groupName,
              ...memberArgs,
              ...(defaultResponderBotId ? ['--lead', assertSafeBotId(defaultResponderBotId)] : []),
              '--json'
            ],
            2500
          )
        }
      }
      return undefined
    }

    return buildGuidedGroupSetupPayload(groupName, memberDisplayNames, projectPath)
  }

  const isPlainObjectStrict = (value) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return false
    }
    const proto = Object.getPrototypeOf(value)
    return proto === Object.prototype || proto === null
  }

  const assertPlainObjectNoProtoKeys = (value, fieldName) => {
    if (!isPlainObjectStrict(value)) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'invalid_params',
        messageZh: `${fieldName} 必须为纯对象。`
      })
    }
    if (Object.getOwnPropertySymbols(value).length > 0) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'invalid_params',
        messageZh: `${fieldName} 不允许包含 Symbol 属性键。`
      })
    }
    const ownKeys = new Set([...Object.keys(value), ...Object.getOwnPropertyNames(value)])
    for (const key of ownKeys) {
      if (
        Object.prototype.hasOwnProperty.call(value, key) &&
        FORBIDDEN_TEAM_PROTO_KEYS.has(key)
      ) {
        throw new TeamProvisioningError({
          statusCode: 400,
          code: 'invalid_params',
          messageZh: `${fieldName} 包含禁止的原型属性键 "${key}"。`
        })
      }
    }
    return value
  }

  const assertValidOptionalTeamGroupName = (groupName) => {
    if (groupName === undefined) return
    if (typeof groupName !== 'string') {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'invalid_params',
        messageZh: 'groupName 必须为字符串。'
      })
    }
    const trimmed = groupName.trim()
    if (trimmed.length === 0 || trimmed.length > MAX_TEAM_GROUP_NAME_LENGTH) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'invalid_params',
        messageZh: `groupName 去除首尾空白后长度必须在 1 至 ${MAX_TEAM_GROUP_NAME_LENGTH} 个字符之间。`
      })
    }
  }

  const importGroupToProject = async (input = {}) => {
    if (!isPlainObjectStrict(input)) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'invalid_params',
        messageZh: '缺少有效的引入参数。'
      })
    }
    assertPlainObjectNoProtoKeys(input, 'importGroup')
    assertValidOptionalTeamGroupName(input.groupName)

    const requestedName = typeof input.groupName === 'string' ? input.groupName.trim() : ''
    const safeGroupId = input.groupId === undefined && requestedName
      ? undefined
      : assertSafeCliBotRef(input.groupId)
    const hostScope = input.hostScope === undefined ? 'local' : assertSafeCliBotRef(input.hostScope)
    let explicitMemberIds
    if (input.memberBotIds !== undefined) {
      if (!Array.isArray(input.memberBotIds)) {
        throw new TeamProvisioningError({
          statusCode: 400,
          code: 'INVALID_CLI_BOT_REF',
          messageZh: 'memberBotIds 必须为合法的 Bot 引用数组。'
        })
      }
      if (input.memberBotIds.length === 0) {
        throw new TeamProvisioningError({
          statusCode: 400,
          code: 'EMPTY_TEAM_SELECTION',
          messageZh: '请至少勾选一位 Bot 成员后再接入本工程。'
        })
      }
      explicitMemberIds = Array.from(
        new Set(input.memberBotIds.map((ref) => assertSafeCliBotRef(ref)))
      )
    }
    if (input.defaultResponderBotId !== undefined && input.defaultResponderBotId !== null) {
      assertSafeCliBotRef(input.defaultResponderBotId)
    }

    const [mode, groups, probe] = await Promise.all([
      detectProvisioningMode(),
      listExistingGroups(),
      runDiscovery(false, input.projectPath)
    ])

    const matches = safeGroupId === undefined
      ? groups.filter((group) =>
          group.groupKind === 'orca_group' && group.name === requestedName &&
          (group.serverOn ?? 'local') === hostScope
        )
      : groups.filter((group) => group.groupId === safeGroupId)
    const [matchedGroup] = matches
    if (matchedGroup?.ambiguityZh || matches.length > 1) {
      throw new TeamProvisioningError({
        statusCode: 409,
        code: 'ORCA_GROUP_AMBIGUOUS',
        messageZh: matchedGroup?.ambiguityZh ?? ORCA_GROUP_AMBIGUITY_ZH
      })
    }
    if (!matchedGroup && (safeGroupId === undefined || safeGroupId.startsWith('orca-group-'))) {
      throw new TeamProvisioningError({
        statusCode: 404,
        code: 'GROUP_NOT_FOUND',
        messageZh: '该 Orca 协作群已关闭或不可用，请刷新列表。'
      })
    }
    const discovered = Array.isArray(probe?.discoveredBots) ? probe.discoveredBots : []
    const realBotsById = new Map(
      discovered.filter((b) => b && b.origin === 'orca_real_bot').map((b) => [b.botId, b])
    )

    let targetMembers = []
    if (explicitMemberIds !== undefined) {
      // Strictly import ONLY explicitly checked memberBotIds — NEVER silently include unchecked siblings!
      const groupMembersById = new Map(
        (matchedGroup?.members ?? []).map((m) => [m.botId, m])
      )
      for (const checkedId of explicitMemberIds) {
        const fromGroup = groupMembersById.get(checkedId)
        if (fromGroup) {
          targetMembers.push(fromGroup)
          continue
        }
        const fromDiscovered = matchedGroup?.groupKind === 'orca_group' ? undefined : realBotsById.get(checkedId)
        if (fromDiscovered) {
          targetMembers.push(mapBotRecordToGroupMember(fromDiscovered))
        }
      }
    } else if (matchedGroup) {
      targetMembers = [...matchedGroup.members]
    }

    if (targetMembers.length === 0) {
      throw new TeamProvisioningError({
        statusCode: 404,
        code: 'GROUP_NOT_FOUND',
        messageZh: '未找到可引入的 Orca 协作群或成员，请刷新列表或改用模板创建团队。'
      })
    }

    for (const member of targetMembers) {
      assertSafeCliBotRef(member.botId)
    }

    const groupName =
      requestedName ||
      matchedGroup?.name ||
      'Orca 协作团队'
    const attachMissingMcp = Boolean(input.attachMissingMcp)
    const cliPath = probe?.orcaCliPath || (options.runCliCommand ? 'orca' : null)

    const updatedMembers = []
    for (const member of targetMembers) {
      let hasMcp = Boolean(member.hasVideoStudioMcp)
      if (!hasMcp && attachMissingMcp && cliPath) {
        const safeRef = assertSafeCliBotRef(member.botId)
        const out = await runCli(
          cliPath,
          ['bot', 'tools', 'add', '--bot', safeRef, '--mcp', 'video-studio'],
          2000
        )
        if (out !== null) {
          hasMcp = true
        }
      }
      updatedMembers.push({
        ...member,
        hasVideoStudioMcp: hasMcp
      })
    }

    const requestedLeadId = input.defaultResponderBotId ?? null
    const effectiveDefaultLead =
      (requestedLeadId ? updatedMembers.find((m) => m.botId === requestedLeadId) : undefined) ||
      updatedMembers.find((m) => m.hasVideoStudioMcp) ||
      updatedMembers[0]

    const linkedBotIds = updatedMembers.map((m) => m.botId)
    const displayNamesByBotId = new Map(updatedMembers.map((m) => [m.botId, m.displayName]))

    const activeCtx = options.getActiveProjectContext?.() || null
    const effectiveProjectPath =
      input.projectPath !== undefined ? input.projectPath : activeCtx?.activeProjectPath ?? null

    // Identity only: member proxies are never writable agent-send destinations.
    const groupBinding = matchedGroup?.groupKind === 'orca_group' &&
      matchedGroup.members.length > 0 &&
      matchedGroup.members.every(({ groupMemberChatId }) =>
        /^bot-group-member-[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(groupMemberChatId)
      )
      ? {
          groupId: matchedGroup.groupId,
          groupTitle: matchedGroup.name,
          ...(matchedGroup.nativeGroupId ? { nativeGroupId: matchedGroup.nativeGroupId } : {}),
          hostScope: matchedGroup.serverOn ?? 'local',
          ...(matchedGroup.serverOn ? { serverOn: matchedGroup.serverOn } : {}),
          memberChatIdByBotId: Object.fromEntries(
            matchedGroup.members.map(({ botId, groupMemberChatId }) => [botId, groupMemberChatId])
          )
        }
      : undefined

    persistLinkedTeamState({
      linkedBotIds,
      defaultResponderBotId: effectiveDefaultLead.botId,
      groupName,
      projectPath: effectiveProjectPath,
      displayNamesByBotId,
      groupBinding
    })

    const memberStatuses = updatedMembers.map((m, idx) => ({
      roleKey: `group-member-${idx + 1}`,
      requestedName: m.displayName,
      displayName: m.displayName,
      botId: m.botId,
      state: m.hasVideoStudioMcp ? 'ready_linked' : 'created_missing_mcp',
      isDefaultLead: m.botId === effectiveDefaultLead.botId,
      hasVideoStudioMcp: m.hasVideoStudioMcp
    }))

    const readableNames = updatedMembers.map((m) => m.displayName)
    const messageZh = `已引入团队「${groupName}」（共 ${updatedMembers.length} 位成员：${readableNames.join('、')}），默认负责人已设为「${effectiveDefaultLead.displayName}」。`

    return {
      ok: true,
      mode: 'direct_bind',
      cardPoppedInOrca: false,
      modeUsed: mode,
      groupName,
      linkedBotIds,
      defaultResponderBotId: effectiveDefaultLead.botId,
      memberStatuses,
      ...(mode === 'safe_bridge_guided'
        ? {
            guidedGroupSetupPayload: buildGuidedGroupSetupPayload(
              groupName,
              readableNames,
              effectiveProjectPath
            )
          }
        : {}),
      messageZh
    }
  }

  const provisionTeamFromTemplate = async (input = {}) => {
    assertPlainObjectNoProtoKeys(input, 'provisionTemplate')
    assertValidOptionalTeamGroupName(input.groupName)
    if (input.memberNameOverrides !== undefined) {
      assertPlainObjectNoProtoKeys(input.memberNameOverrides, 'memberNameOverrides')
    }
    const template = getVideoTeamTemplateById(String(input?.templateId || ''))
    if (!template) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'INVALID_TEAM_TEMPLATE',
        messageZh: '未找到指定的视频团队模板，请从 3 套标准模板中选择。'
      })
    }

    const groupName = assertSafeCliBotRef(
      (typeof input.groupName === 'string' && input.groupName.trim()) || template.defaultGroupName
    )

    const safeWorktree =
      typeof input.worktreeSelector === 'string' && input.worktreeSelector.trim().length > 0
        ? assertSafeWorktreeSelector(input.worktreeSelector)
        : undefined

    const selectedRoleKeys = Array.isArray(input.selectedRoleKeys) ? input.selectedRoleKeys : null
    const selectedMembers =
      selectedRoleKeys !== null
        ? template.members.filter((m) => selectedRoleKeys.includes(m.roleKey))
        : [...template.members]

    if (selectedMembers.length === 0) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'EMPTY_TEAM_SELECTION',
        messageZh: '请至少选择 1 位团队角色成员后再发起创建。'
      })
    }

    const overrides =
      input.memberNameOverrides && typeof input.memberNameOverrides === 'object'
        ? input.memberNameOverrides
        : {}

    // Validate ALL member names BEFORE invoking CLI
    const resolvedRequests = selectedMembers.map((member) => {
      const override = overrides[member.roleKey]
      const requestedName = assertSafeCliBotRef(override ?? member.defaultName)
      return { member, requestedName }
    })

    const leadRoleKey =
      (typeof input.defaultLeadRoleKey === 'string' &&
      resolvedRequests.some((r) => r.member.roleKey === input.defaultLeadRoleKey)
        ? input.defaultLeadRoleKey
        : resolvedRequests.find((r) => r.member.isDefaultLead)?.member.roleKey) ||
      resolvedRequests[0].member.roleKey

    const retrySet = new Set(Array.isArray(input.retryRoleKeys) ? input.retryRoleKeys : [])
    const attachMissingMcp = input.attachMissingMcp !== false

    const activeCtx = options.getActiveProjectContext?.() || null
    const effectiveProjectPath =
      input.projectPath !== undefined ? input.projectPath : activeCtx?.activeProjectPath ?? null

    const [mode, probe] = await Promise.all([
      detectProvisioningMode(),
      runDiscovery(true, effectiveProjectPath)
    ])

    const cliPath = probe?.orcaCliPath || (options.runCliCommand ? 'orca' : null)
    const discovered = Array.isArray(probe?.discoveredBots) ? probe.discoveredBots : []
    const realBots = discovered.filter((b) => b && b.origin === 'orca_real_bot')
    const realByNameLower = new Map(realBots.map((b) => [String(b.displayName || '').toLowerCase(), b]))
    const realByIdLower = new Map(realBots.map((b) => [String(b.botId || '').toLowerCase(), b]))

    const memberStatuses = []
    const linkedBotIds = []
    const displayNamesByBotId = new Map()
    const offerCommands = []
    const missingPromptMembers = []
    const allPromptMembers = []
    let defaultResponderBotId = null

    for (const { member, requestedName } of resolvedRequests) {
      const isLead = member.roleKey === leadRoleKey
      const offerKey = `${template.templateId}::${requestedName.toLowerCase()}`
      allPromptMembers.push({
        name: requestedName,
        purpose: member.purposeOneLine,
        isDefaultLead: isLead
      })

      const existingBot =
        realByNameLower.get(requestedName.toLowerCase()) ||
        realByIdLower.get(requestedName.toLowerCase())

      if (existingBot) {
        let hasMcp = Boolean(existingBot.signals?.hasVideoStudioMcp)
        if (!hasMcp && attachMissingMcp && cliPath) {
          const safeRef = assertSafeCliBotRef(existingBot.botId)
          const out = await runCli(
            cliPath,
            ['bot', 'tools', 'add', '--bot', safeRef, '--mcp', 'video-studio'],
            2000
          )
          if (out !== null) hasMcp = true
        }
        const nextState = hasMcp ? 'ready_linked' : 'created_missing_mcp'
        linkedBotIds.push(existingBot.botId)
        displayNamesByBotId.set(existingBot.botId, existingBot.displayName)
        if (isLead) defaultResponderBotId = existingBot.botId
        const sanitizedCmd = buildSanitizedOfferCommand({
          name: requestedName,
          purpose: member.purposeOneLine,
          worktreeSelector: safeWorktree
        })
        offerLedger.set(offerKey, {
          roleKey: member.roleKey,
          requestedName,
          state: nextState,
          offerCommandPreview: sanitizedCmd
        })
        memberStatuses.push({
          roleKey: member.roleKey,
          requestedName,
          displayName: existingBot.displayName,
          botId: existingBot.botId,
          state: nextState,
          isDefaultLead: isLead,
          hasVideoStudioMcp: hasMcp
        })
        continue
      }

      // Honest Controlled Handoff (Item #682):
      // Do NOT spawn `orca bot create --offer` outside an active interactive bot chat,
      // and NEVER produce false `declined_or_failed` states!
      const sanitizedCmd = buildSanitizedOfferCommand({
        name: requestedName,
        purpose: member.purposeOneLine,
        worktreeSelector: safeWorktree
      })
      offerCommands.push(sanitizedCmd)
      missingPromptMembers.push({
        name: requestedName,
        purpose: member.purposeOneLine,
        isDefaultLead: isLead
      })
      offerLedger.set(offerKey, {
        roleKey: member.roleKey,
        requestedName,
        state: 'awaiting_bot_chat_handoff',
        offerCommandPreview: sanitizedCmd
      })
      memberStatuses.push({
        roleKey: member.roleKey,
        requestedName,
        displayName: requestedName,
        state: 'awaiting_bot_chat_handoff',
        isDefaultLead: isLead,
        hasVideoStudioMcp: false,
        offerCommandPreview: sanitizedCmd
      })
    }

    if (!defaultResponderBotId && linkedBotIds.length > 0) {
      defaultResponderBotId = linkedBotIds[0]
    }

    templateSessions.set(template.templateId, {
      templateId: template.templateId,
      groupName,
      projectPath: effectiveProjectPath,
      members: resolvedRequests.map((r) => ({
        roleKey: r.member.roleKey,
        requestedName: r.requestedName,
        isDefaultLead: r.member.roleKey === leadRoleKey
      }))
    })

    if (linkedBotIds.length > 0 || effectiveProjectPath) {
      persistLinkedTeamState({
        linkedBotIds,
        defaultResponderBotId,
        groupName,
        projectPath: effectiveProjectPath,
        displayNamesByBotId
      })
    }

    const memberDisplayNames = memberStatuses.map((s) => s.displayName)
    const guidedGroupSetupPayload = await finalizeGroupMode({
      mode,
      groupName,
      linkedBotIds,
      defaultResponderBotId,
      memberDisplayNames,
      cliPath,
      projectPath: effectiveProjectPath
    })

    const promptMembers = missingPromptMembers.length > 0 ? missingPromptMembers : allPromptMembers
    const botPromptText = buildTeamCreationBotPromptZh({
      groupName,
      members: promptMembers,
      worktreeSelector: safeWorktree
    })

    const readyCount = memberStatuses.filter((s) => s.state === 'ready_linked').length
    const allReady = missingPromptMembers.length === 0 && readyCount === memberStatuses.length
    const targetHintZh = allReady
      ? `团队「${groupName}」全部 ${readyCount} 位成员已创建并绑定当前工程。`
      : PLUGIN_TEAM_CREATION_HANDOFF_HINT_ZH

    return {
      ok: true,
      mode: 'bot_chat_handoff',
      cardPoppedInOrca: false,
      botPromptText,
      targetHintZh,
      offerCommands,
      modeUsed: mode,
      groupName,
      linkedBotIds,
      defaultResponderBotId,
      memberStatuses,
      ...(guidedGroupSetupPayload ? { guidedGroupSetupPayload } : {}),
      messageZh: targetHintZh
    }
  }

  const refreshTemplateProvisioningStatus = async (input = {}) => {
    assertPlainObjectNoProtoKeys(input, 'refreshProvisioning')
    assertValidOptionalTeamGroupName(input.groupName)
    if (input.memberRequests !== undefined) {
      if (!Array.isArray(input.memberRequests)) {
        throw new TeamProvisioningError({
          statusCode: 400,
          code: 'invalid_params',
          messageZh: 'memberRequests 必须为对象数组。'
        })
      }
      for (let i = 0; i < input.memberRequests.length; i += 1) {
        assertPlainObjectNoProtoKeys(input.memberRequests[i], `memberRequests[${i}]`)
      }
    }
    const template = getVideoTeamTemplateById(String(input?.templateId || ''))
    if (!template) {
      throw new TeamProvisioningError({
        statusCode: 400,
        code: 'INVALID_TEAM_TEMPLATE',
        messageZh: '未找到指定的视频团队模板。'
      })
    }

    const savedSession = templateSessions.get(template.templateId)
    const groupName = assertSafeCliBotRef(
      (typeof input.groupName === 'string' && input.groupName.trim()) ||
        savedSession?.groupName ||
        template.defaultGroupName
    )

    const requests =
      Array.isArray(input.memberRequests) && input.memberRequests.length > 0
        ? input.memberRequests.map((r, idx) => ({
            roleKey: String(r.roleKey || `member-${idx + 1}`),
            requestedName: assertSafeCliBotRef(r.requestedName),
            isDefaultLead: r.isDefaultLead ?? idx === 0
          }))
        : savedSession
          ? savedSession.members
          : template.members.map((m) => ({
              roleKey: m.roleKey,
              requestedName: m.defaultName,
              isDefaultLead: m.isDefaultLead
            }))

    const activeCtx = options.getActiveProjectContext?.() || null
    const effectiveProjectPath =
      input.projectPath !== undefined
        ? input.projectPath
        : savedSession?.projectPath ?? activeCtx?.activeProjectPath ?? null

    const attachMissingMcp = input.attachMissingMcp !== false

    const [mode, probe] = await Promise.all([
      detectProvisioningMode(),
      runDiscovery(true, effectiveProjectPath)
    ])

    const cliPath = probe?.orcaCliPath || (options.runCliCommand ? 'orca' : null)
    const discovered = Array.isArray(probe?.discoveredBots) ? probe.discoveredBots : []
    const realBots = discovered.filter((b) => b && b.origin === 'orca_real_bot')
    const realByNameLower = new Map(realBots.map((b) => [String(b.displayName || '').toLowerCase(), b]))
    const realByIdLower = new Map(realBots.map((b) => [String(b.botId || '').toLowerCase(), b]))

    const memberStatuses = []
    const linkedBotIds = []
    const displayNamesByBotId = new Map()
    let defaultResponderBotId = null

    for (const req of requests) {
      const offerKey = `${template.templateId}::${req.requestedName.toLowerCase()}`
      const matched =
        realByNameLower.get(req.requestedName.toLowerCase()) ||
        realByIdLower.get(req.requestedName.toLowerCase())

      if (matched) {
        let hasMcp = Boolean(matched.signals?.hasVideoStudioMcp)
        if (!hasMcp && attachMissingMcp && cliPath) {
          const safeRef = assertSafeCliBotRef(matched.botId)
          const out = await runCli(
            cliPath,
            ['bot', 'tools', 'add', '--bot', safeRef, '--mcp', 'video-studio'],
            2000
          )
          if (out !== null) hasMcp = true
        }
        const nextState = hasMcp ? 'ready_linked' : 'created_missing_mcp'
        linkedBotIds.push(matched.botId)
        displayNamesByBotId.set(matched.botId, matched.displayName)
        if (req.isDefaultLead) defaultResponderBotId = matched.botId
        offerLedger.set(offerKey, {
          roleKey: req.roleKey,
          requestedName: req.requestedName,
          state: nextState,
          offerCommandPreview: `orca bot create --offer --name ${JSON.stringify(req.requestedName)}`
        })
        memberStatuses.push({
          roleKey: req.roleKey,
          requestedName: req.requestedName,
          displayName: matched.displayName,
          botId: matched.botId,
          state: nextState,
          isDefaultLead: req.isDefaultLead,
          hasVideoStudioMcp: hasMcp
        })
      } else {
        const prior = offerLedger.get(offerKey)
        const state = 'awaiting_bot_chat_handoff'
        memberStatuses.push({
          roleKey: req.roleKey,
          requestedName: req.requestedName,
          displayName: req.requestedName,
          state,
          isDefaultLead: req.isDefaultLead,
          hasVideoStudioMcp: false,
          ...(prior?.offerCommandPreview ? { offerCommandPreview: prior.offerCommandPreview } : {})
        })
      }
    }

    if (!defaultResponderBotId && linkedBotIds.length > 0) {
      defaultResponderBotId = linkedBotIds[0]
    }

    if (linkedBotIds.length > 0) {
      persistLinkedTeamState({
        linkedBotIds,
        defaultResponderBotId,
        groupName,
        projectPath: effectiveProjectPath,
        displayNamesByBotId
      })
    }

    const memberDisplayNames = memberStatuses.map((s) => s.displayName)
    const guidedGroupSetupPayload = await finalizeGroupMode({
      mode,
      groupName,
      linkedBotIds,
      defaultResponderBotId,
      memberDisplayNames,
      cliPath,
      projectPath: effectiveProjectPath
    })

    const readyNames = memberStatuses.filter((s) => s.state === 'ready_linked').map((s) => s.displayName)
    const missingMcpNames = memberStatuses
      .filter((s) => s.state === 'created_missing_mcp')
      .map((s) => s.displayName)
    const pendingStatuses = memberStatuses.filter(
      (s) => s.state === 'awaiting_bot_chat_handoff' || s.state === 'offered_pending_approval'
    )

    const templateByRole = new Map(template.members.map((m) => [m.roleKey, m]))
    const pendingPromptMembers = pendingStatuses.map((s) => ({
      name: s.requestedName,
      purpose: templateByRole.get(s.roleKey)?.purposeOneLine || '负责 Video Studio 视频协同创作',
      isDefaultLead: s.isDefaultLead
    }))
    const fallbackPromptMembers = memberStatuses.map((s) => ({
      name: s.requestedName,
      purpose: templateByRole.get(s.roleKey)?.purposeOneLine || '负责 Video Studio 视频协同创作',
      isDefaultLead: s.isDefaultLead
    }))
    const refreshOfferCommands = pendingPromptMembers.map((m) =>
      buildSanitizedOfferCommand({ name: m.name, purpose: m.purpose })
    )
    const botPromptText = buildTeamCreationBotPromptZh({
      groupName,
      members: pendingPromptMembers.length > 0 ? pendingPromptMembers : fallbackPromptMembers
    })

    const totalCount = memberStatuses.length
    const messageZh =
      readyNames.length === totalCount && totalCount > 0
        ? `已就绪 ${readyNames.length} / ${totalCount}：全部成员已创建并绑定当前工程！`
        : readyNames.length > 0
          ? `已就绪 ${readyNames.length} / ${totalCount}：${readyNames.join('、')} 已绑定当前工程${pendingStatuses.length > 0 ? `，另有 ${pendingStatuses.length} 位待在 Orca 中确认创建` : ''}。`
          : missingMcpNames.length > 0
            ? `已检测到「${missingMcpNames.join('、')}」已创建，正在等待绑定视频工具服务。`
            : `已就绪 0 / ${totalCount}：请先在 Orca 中确认创建确认卡，完成后再次点击「已完成创建 · 刷新并绑定」。`

    return {
      ok: true,
      mode: 'bot_chat_handoff',
      cardPoppedInOrca: false,
      botPromptText,
      targetHintZh: pendingStatuses.length > 0 ? PLUGIN_TEAM_CREATION_HANDOFF_HINT_ZH : messageZh,
      offerCommands: refreshOfferCommands,
      modeUsed: mode,
      groupName,
      linkedBotIds,
      defaultResponderBotId,
      memberStatuses,
      ...(guidedGroupSetupPayload ? { guidedGroupSetupPayload } : {}),
      messageZh
    }
  }

  return {
    detectProvisioningMode,
    listExistingGroups,
    listAvailableBots,
    importGroupToProject,
    provisionTeamFromTemplate,
    refreshTemplateProvisioningStatus,
    clearModeCache: () => {
      cachedMode = null
    }
  }
}

export async function resolveActiveWorkspaceRoot(workspaceBridge) {
  if (!workspaceBridge) return null
  try {
    const ctx = await workspaceBridge.readContext()
    const listed = await workspaceBridge.listWorkspaces()
    const rows = Array.isArray(listed?.workspaces) ? listed.workspaces : []
    const localWorkspaces = rows.filter(
      (ws) =>
        ws &&
        typeof ws.id === 'string' &&
        ws.id.trim().length > 0 &&
        typeof ws.path === 'string' &&
        ws.path.trim().length > 0 &&
        (ws.hostId === 'local' || ws.hostId === null || ws.hostId === undefined)
    )
    if (ctx && typeof ctx.workspaceId === 'string' && ctx.workspaceId.trim()) {
      const focused = localWorkspaces.find((ws) => ws.id === ctx.workspaceId)
      if (focused) return path.resolve(focused.path)
    }
    return null
  } catch {
    return null
  }
}

export function resolveConfiguredMcpStateFilePath(options = {}) {
  const raw = typeof process !== 'undefined' ? process.env?.OVS_STATE_FILE : undefined
  const workspaceRoot =
    typeof options?.workspaceRoot === 'string' && options.workspaceRoot.trim()
      ? path.resolve(options.workspaceRoot.trim())
      : null
  const platform = options?.platform || process.platform

  if (typeof raw === 'string' && raw.trim()) {
    const trimmed = raw.trim()
    if (path.isAbsolute(trimmed)) {
      return path.resolve(trimmed)
    }
    if (workspaceRoot) {
      const candidate = path.resolve(workspaceRoot, trimmed)
      if (!isStrictlyInsideDir(candidate, workspaceRoot, platform)) {
        return null
      }
      return candidate
    }
    return path.resolve(trimmed)
  }

  if (workspaceRoot) {
    return path.join(workspaceRoot, '.ovs', 'studio-state.json')
  }

  if (options?.allowStateDirFallback === true) {
    return path.join(resolveVideoStudioStateDir(options), 'studio-state.json')
  }

  return null
}

function assertSafePathUnderRootNoSymlinks(targetPath, rootDir, platform = process.platform) {
  const resolvedRoot = path.resolve(rootDir)
  const resolvedTarget = path.resolve(targetPath)
  if (!isStrictlyInsideDir(resolvedTarget, resolvedRoot, platform)) {
    return { ok: false, code: 'SANDBOX_VIOLATION', reason: 'Target escapes authorized root directory' }
  }
  const rootStat = lstatSafeOrNull(resolvedRoot, 'authorizedRoot')
  if (!rootStat || !rootStat.isDirectory()) {
    return { ok: false, code: 'SANDBOX_VIOLATION', reason: 'Authorized root directory does not exist' }
  }
  const canonicalRoot = fs.realpathSync(resolvedRoot)
  const rel = path.relative(resolvedRoot, resolvedTarget)
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
    return { ok: false, code: 'SANDBOX_VIOLATION', reason: 'Relative path escapes authorized root' }
  }
  const segments = rel.split(path.sep).filter(Boolean)
  let current = resolvedRoot
  for (let i = 0; i < segments.length; i += 1) {
    current = path.join(current, segments[i])
    const st = lstatSafeOrNull(current, `pathComponent:${segments[i]}`)
    if (st === null) {
      return { ok: true, exists: false, canonicalRoot, resolvedTarget }
    }
    if (st.isSymbolicLink()) {
      return {
        ok: false,
        code: 'SANDBOX_VIOLATION',
        writebackReason: 'SYMLINK_BLOCKED',
        reason: `Symlink blocked at "${current}"`
      }
    }
    const isLast = i === segments.length - 1
    if (isLast && !st.isFile()) {
      return { ok: false, code: 'SANDBOX_VIOLATION', reason: `Target "${current}" is not a regular file` }
    }
    if (!isLast && !st.isDirectory()) {
      return { ok: false, code: 'SANDBOX_VIOLATION', reason: `Intermediate component "${current}" is not a directory` }
    }
  }
  const canonicalTarget = fs.realpathSync(resolvedTarget)
  if (!isStrictlyInsideDir(canonicalTarget, canonicalRoot, platform)) {
    return { ok: false, code: 'SANDBOX_VIOLATION', reason: 'Canonical target escapes canonical root' }
  }
  return { ok: true, exists: true, canonicalRoot, canonicalTarget, resolvedTarget }
}

export function readActiveRenderedClipProject(projectPath, workspaceRoot) {
  if (!/\.(?:ovs\.json|ovs)$/i.test(projectPath) || !path.isAbsolute(projectPath)) return null
  try {
    const roots = [workspaceRoot, path.join(resolveVideoStudioStateDir(), 'projects')]
    if (!roots.some((root) => {
      const guard = assertSafePathUnderRootNoSymlinks(projectPath, root)
      return guard.ok && guard.exists
    })) return null
    const fd = fs.openSync(projectPath,
      fs.constants.O_RDONLY | fs.constants.O_NONBLOCK | (fs.constants.O_NOFOLLOW ?? 0))
    try {
      if (!fs.fstatSync(fd).isFile()) return null
      const document = JSON.parse(fs.readFileSync(fd, 'utf8'))
      return Array.isArray(document?.tracks) ? document : null
    } finally {
      fs.closeSync(fd)
    }
  } catch {
    return null
  }
}

export function readSharedMcpStateFileSafe(options = {}) {
  const filePath = resolveConfiguredMcpStateFilePath(options)
  if (!filePath) return null
  const workspaceRoot =
    typeof options?.workspaceRoot === 'string' && options.workspaceRoot.trim()
      ? path.resolve(options.workspaceRoot.trim())
      : null
  const rawEnv = typeof process !== 'undefined' ? process.env?.OVS_STATE_FILE : undefined
  const isExternalAbsoluteOverride =
    typeof rawEnv === 'string' && rawEnv.trim().length > 0 && path.isAbsolute(rawEnv.trim())

  try {
    if (workspaceRoot && !isExternalAbsoluteOverride) {
      const guard = assertSafePathUnderRootNoSymlinks(filePath, workspaceRoot, options?.platform)
      if (!guard.ok || !guard.exists) return null
    } else {
      const parentStat = lstatSafeOrNull(path.dirname(filePath), 'mcpStateDir')
      if (!parentStat || parentStat.isSymbolicLink() || !parentStat.isDirectory()) return null
    }
    const stat = fs.lstatSync(filePath)
    if (stat.isSymbolicLink() || !stat.isFile()) return null
    const rawText = fs.readFileSync(filePath, 'utf8')
    const sha256 = createHash('sha256').update(rawText, 'utf8').digest('hex')
    const parsed = JSON.parse(rawText)
    return { filePath, mtimeMs: stat.mtimeMs, sha256, rawState: parsed }
  } catch {
    return null
  }
}

export function writeSharedMcpStateFileAtomicSafe(state, options = {}) {
  const filePath = resolveConfiguredMcpStateFilePath(options)
  if (!filePath) return null
  const workspaceRoot =
    typeof options?.workspaceRoot === 'string' && options.workspaceRoot.trim()
      ? path.resolve(options.workspaceRoot.trim())
      : null
  const rawEnv = typeof process !== 'undefined' ? process.env?.OVS_STATE_FILE : undefined
  const isExternalAbsoluteOverride =
    typeof rawEnv === 'string' && rawEnv.trim().length > 0 && path.isAbsolute(rawEnv.trim())

  try {
    if (workspaceRoot && !isExternalAbsoluteOverride) {
      const guard = assertSafePathUnderRootNoSymlinks(filePath, workspaceRoot, options?.platform)
      if (!guard.ok) return null
    }
    const dir = path.dirname(filePath)
    fs.mkdirSync(dir, { recursive: true })
    const dirStat = fs.lstatSync(dir)
    if (dirStat.isSymbolicLink() || !dirStat.isDirectory()) return null
    try {
      const existingStat = fs.lstatSync(filePath)
      if (existingStat.isSymbolicLink() || !existingStat.isFile()) return null
    } catch {
      // File does not exist yet
    }
    const serialized = `${JSON.stringify(state, null, 2)}\n`
    const sha256 = createHash('sha256').update(serialized, 'utf8').digest('hex')
    const tmpPath = `${filePath}.worker-${process.pid}-${Date.now()}-${randomBytes(4).toString('hex')}.tmp`
    fs.writeFileSync(tmpPath, serialized, { encoding: 'utf8', flag: 'wx' })
    try {
      fs.renameSync(tmpPath, filePath)
    } catch (err) {
      try {
        fs.unlinkSync(tmpPath)
      } catch {
        // Ignore cleanup failure
      }
      throw err
    }
    const stat = fs.lstatSync(filePath)
    return { filePath, mtimeMs: stat.mtimeMs, sha256 }
  } catch {
    return null
  }
}

function deepCloneJsonSafe(value) {
  return JSON.parse(JSON.stringify(value))
}

function applyApprovedProposalMutationToRawClip(clip, proposal) {
  if (!clip || typeof clip !== 'object' || Array.isArray(clip)) return false
  if (proposal.kind === 'transition') {
    const edge = proposal.edge === 'out' ? 'out' : 'in'
    if (proposal.operation === 'clear_transition') {
      if (edge === 'in') delete clip.transitionIn
      else delete clip.transitionOut
      return true
    }
    if (proposal.transition && typeof proposal.transition === 'object' && !Array.isArray(proposal.transition)) {
      if (edge === 'in') clip.transitionIn = deepCloneJsonSafe(proposal.transition)
      else clip.transitionOut = deepCloneJsonSafe(proposal.transition)
      return true
    }
    return false
  }
  if (proposal.kind === 'motion_graphic') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    if (proposal.operation === 'clear_motion_graphic') {
      delete clip.metadata.commercialMotion
      return true
    }
    clip.metadata.commercialMotion = {
      engine: proposal.engine || 'animejs-v4',
      templateId: proposal.templateId,
      params: deepCloneJsonSafe(proposal.params || {})
    }
    return true
  }
  if (proposal.kind === 'ae_template') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    clip.metadata.aeTemplate = {
      templateId: proposal.templateId,
      format: proposal.format,
      activeAnimationId: proposal.activeAnimationId ?? null,
      summary: deepCloneJsonSafe(proposal.summary || {}),
      ...(proposal.lottiePayload ? { lottiePayload: deepCloneJsonSafe(proposal.lottiePayload) } : {}),
      ...(proposal.embeddedAssets ? { embeddedAssets: deepCloneJsonSafe(proposal.embeddedAssets) } : {}),
      ...(proposal.sourceRef ? { sourceRef: deepCloneJsonSafe(proposal.sourceRef) } : {}),
      ...(proposal.manifest ? { manifest: deepCloneJsonSafe(proposal.manifest) } : {}),
      textOverrides: deepCloneJsonSafe(proposal.textOverrides || {}),
      paramOverrides: deepCloneJsonSafe(proposal.paramOverrides || {}),
      alphaMode: 'straight'
    }
    return true
  }
  if (proposal.kind === 'motion_3d') {
    if (proposal.operation === 'clear_motion_3d') {
      delete clip.motion3D
      delete clip.postprocessing
      return true
    }
    if (proposal.motion3D && typeof proposal.motion3D === 'object' && !Array.isArray(proposal.motion3D)) {
      const clonedScene = deepCloneJsonSafe(proposal.motion3D)
      clip.motion3D = clonedScene
      if (
        proposal.postprocessing &&
        typeof proposal.postprocessing === 'object' &&
        !Array.isArray(proposal.postprocessing)
      ) {
        clip.postprocessing = deepCloneJsonSafe(proposal.postprocessing)
      } else if (
        clonedScene.postprocessing &&
        typeof clonedScene.postprocessing === 'object' &&
        !Array.isArray(clonedScene.postprocessing)
      ) {
        clip.postprocessing = deepCloneJsonSafe(clonedScene.postprocessing)
      }
      return true
    }
    return false
  }
  if (proposal.kind === 'math_explainer') {
    if (proposal.operation === 'clear_math_explainer') {
      delete clip.mathExplainer
      return true
    }
    if (!proposal.mathExplainer || typeof proposal.mathExplainer !== 'object' || Array.isArray(proposal.mathExplainer)) {
      return false
    }
    clip.mathExplainer = deepCloneJsonSafe(proposal.mathExplainer)
    return true
  }
  if (proposal.kind === 'programmatic_motion') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    if (proposal.operation === 'clear_programmatic_motion') {
      delete clip.metadata.programmaticMotion
      return true
    }
    if (typeof proposal.templateId === 'string' && proposal.templateId.trim()) {
      clip.metadata.programmaticMotion = {
        templateId: proposal.templateId,
        engine: proposal.engine || 'motion-canvas-core',
        params: deepCloneJsonSafe(proposal.params || {}),
        updatedAt: new Date().toISOString()
      }
      return true
    }
    return false
  }
  return false
}

/**
 * R2-P1-P1b: Atomically read-modify-writes a sandbox-validated active `.ovs.json` project file
 * on approval, updating ONLY the target clip's transition/motion/AE metadata while preserving
 * 100% of every existing Core field (`schemaVersion`, `settings`, `assets`, `nodeGraph`, `tracks`,
 * `clips`, `botCursors`, custom metadata, etc.).
 */
export function applyApprovedMotionProposalToProjectFileAtomic(
  projectFilePath,
  proposal,
  options = {}
) {
  if (
    typeof projectFilePath !== 'string' ||
    !projectFilePath.trim() ||
    CONTROL_CHAR_PATTERN.test(projectFilePath)
  ) {
    return { ok: false, updated: false, blocked: false, reason: 'No active project file path' }
  }
  if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) {
    return { ok: false, updated: false, blocked: false, reason: 'Invalid proposal payload' }
  }
  const trimmedPath = projectFilePath.trim()
  const lowerPath = trimmedPath.toLowerCase()
  if (!lowerPath.endsWith('.ovs.json') && !lowerPath.endsWith('.ovs')) {
    return { ok: false, updated: false, blocked: false, reason: 'Active project file is not a JSON .ovs.json/.ovs document' }
  }

  const platform = options.platform || process.platform
  const authorizedRoots = []
  if (typeof options.workspaceRoot === 'string' && options.workspaceRoot.trim()) {
    authorizedRoots.push(path.resolve(options.workspaceRoot.trim()))
  }
  if (Array.isArray(options.extraWorkspaceRoots)) {
    for (const r of options.extraWorkspaceRoots) {
      if (typeof r === 'string' && r.trim()) {
        authorizedRoots.push(path.resolve(r.trim()))
      }
    }
  }
  const fallbackProjectsRoot = path.join(resolveVideoStudioStateDir(options), 'projects')
  authorizedRoots.push(fallbackProjectsRoot)

  const resolvedTarget = path.resolve(trimmedPath)
  let matchedGuard = null
  let symlinkBlocked = false
  for (const root of authorizedRoots) {
    const guard = assertSafePathUnderRootNoSymlinks(resolvedTarget, root, platform)
    if (guard.ok && guard.exists) {
      matchedGuard = guard
      break
    }
    if (guard.writebackReason === 'SYMLINK_BLOCKED') {
      symlinkBlocked = true
    }
  }
  if (!matchedGuard) {
    // Also check lstat directly on the target path in case it is a symlink outside authorized roots
    if (!symlinkBlocked) {
      try {
        if (fs.lstatSync(resolvedTarget).isSymbolicLink()) {
          symlinkBlocked = true
        }
      } catch {
        // Path may not exist or cannot be lstat'd
      }
    }
    const writebackReason = symlinkBlocked ? 'SYMLINK_BLOCKED' : 'OUTSIDE_WORKSPACE_SANDBOX'
    return {
      ok: false,
      updated: false,
      blocked: true,
      code: 'SANDBOX_VIOLATION',
      writebackReason,
      reason: symlinkBlocked
        ? `Refused to write via symlink target: "${trimmedPath}"`
        : `Refused to write outside authorized workspace/projects sandbox: "${trimmedPath}"`
    }
  }

  let rawText
  let fd
  try {
    const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0)
    fd = fs.openSync(resolvedTarget, openFlags)
    rawText = fs.readFileSync(fd, 'utf8')
  } catch (err) {
    const isSymlinkErr = err?.code === 'ELOOP'
    return {
      ok: false,
      updated: false,
      blocked: isSymlinkErr,
      ...(isSymlinkErr ? { code: 'SANDBOX_VIOLATION', writebackReason: 'SYMLINK_BLOCKED' } : {}),
      reason: `Failed to read active project file: ${err instanceof Error ? err.message : String(err)}`
    }
  } finally {
    if (fd !== undefined) {
      try {
        fs.closeSync(fd)
      } catch {
        // Ignore close error
      }
    }
  }

  let doc
  try {
    doc = JSON.parse(rawText)
  } catch {
    return { ok: false, updated: false, blocked: false, reason: 'Active project file is not valid JSON' }
  }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
    return { ok: false, updated: false, blocked: false, reason: 'Active project file root is not a JSON object' }
  }

  const targetClipId = typeof proposal.clipId === 'string' ? proposal.clipId : ''
  const targetTrackId = typeof proposal.trackId === 'string' ? proposal.trackId : ''
  let targetClip = null

  if (proposal.kind === 'rendered_clip') {
    const documentProjectId = doc.projectId ?? doc.id
    if ((documentProjectId && documentProjectId !== proposal.projectId) ||
        (Number.isSafeInteger(options.nextRevision) && doc.revision !== options.nextRevision - 1)) {
      return { ok: false, updated: false, reason: 'Active project document changed before import approval' }
    }
    const nextTracks = !Array.isArray(doc.tracks) ? null : doc.schemaVersion === 'ovs.bridge.v1'
      ? appendRenderedClipToBridgeTracks(doc, proposal)?.tracks
      : doc.settings?.fps > 0 ? appendRenderedClipToCoreTracks(doc, proposal) : null
    if (!nextTracks) {
      return { ok: false, updated: false, reason: 'Rendered clip cannot be inserted into the current project' }
    }
    doc.tracks = nextTracks
  } else {
    const findClip = (clips) => Array.isArray(clips)
      ? clips.find((clip) => clip && (clip.id === targetClipId || clip.clipId === targetClipId))
      : undefined
    if (Array.isArray(doc.tracks)) {
      // Prefer the hinted track; older callers still get the cross-track fallback.
      const hinted = targetTrackId && doc.tracks.find((track) => track &&
        [track.id, track.trackId, track.coreTrackId].includes(targetTrackId) && findClip(track.clips))
      targetClip = hinted ? findClip(hinted.clips) : doc.tracks.map((track) => findClip(track?.clips)).find(Boolean)
    }
    targetClip ??= findClip(doc.clips)
    if (!targetClip) {
      return { ok: false, updated: false, blocked: false, reason: `Clip "${targetClipId}" not found in active project file` }
    }
    if (!applyApprovedProposalMutationToRawClip(targetClip, proposal)) {
      return { ok: false, updated: false, blocked: false, reason: 'No applicable clip mutation for proposal' }
    }
  }

  // Cleanly remove approved proposalId if pendingMotionProposals exists on the project document
  if (Array.isArray(doc.pendingMotionProposals) && typeof proposal.proposalId === 'string') {
    doc.pendingMotionProposals = doc.pendingMotionProposals.filter(
      (p) => !p || typeof p !== 'object' || p.proposalId !== proposal.proposalId
    )
  }

  if (typeof doc.revision === 'number' && Number.isSafeInteger(doc.revision) && doc.revision >= 0) {
    doc.revision = doc.revision + 1
  }
  if (typeof doc.updatedAt === 'string') {
    doc.updatedAt = new Date().toISOString()
  } else if (typeof doc.updatedAt === 'number') {
    doc.updatedAt = Date.now()
  }

  const tmpPath = `${resolvedTarget}.ovs-tmp-${process.pid}-${Date.now()}-${randomBytes(4).toString('hex')}`
  const serialized = `${JSON.stringify(doc, null, 2)}\n`
  try {
    fs.writeFileSync(tmpPath, serialized, { encoding: 'utf8', flag: 'wx' })
    fs.renameSync(tmpPath, resolvedTarget)
    return {
      ok: true,
      updated: true,
      filePath: resolvedTarget,
      clipId: targetClipId,
      revision: typeof doc.revision === 'number' ? doc.revision : undefined
    }
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore temp cleanup failure
    }
    return {
      ok: false,
      updated: false,
      blocked: false,
      reason: `Atomic write-back failed: ${err instanceof Error ? err.message : String(err)}`
    }
  }
}

const LIVE_EVENT_PHASES = new Set(['start', 'progress', 'media', 'complete'])
const LIVE_EVENT_MEDIA_KINDS = new Set(['image', 'video', 'audio', 'file'])
const LIVE_URL_USERINFO_RE = /(https?:\/\/)[^/@\s]+@/gi
const LIVE_TOKEN_RE = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xox[baprs]|AIza|fal)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi
const LIVE_KV_HEADER_RE = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi
const LIVE_FILE_PATH_RE =
  /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g
const LIVE_SENSITIVE_MEDIA_PATH_RE =
  /(?:^|[\\/])\.(?:ssh|aws|gnupg|kube|npmrc|netrc|env(?:\.|$))|[\\/]id_(?:rsa|ed25519|dsa|ecdsa)(?:\.|$)|\.(?:pem|key|p12|pfx|kdbx)(?:$|[?#])|(?:^|[\\/])(?:private[\\/])?etc[\\/](?:passwd|shadow|sudoers|master\.passwd)/i
const LIVE_UNSAFE_MEDIA_SCHEME_RE = /^(?:file|javascript|vbscript|data):/i

function isSensitiveOrUnsafeLiveMediaPath(rawPath) {
  const trimmed = typeof rawPath === 'string' ? rawPath.trim() : ''
  if (!trimmed || /[\u0000-\u001f\u007f]/.test(trimmed)) return true
  return LIVE_UNSAFE_MEDIA_SCHEME_RE.test(trimmed) || LIVE_SENSITIVE_MEDIA_PATH_RE.test(trimmed)
}

function redactLiveMcpString(raw, maxLen = 400, { redactPaths = true } = {}) {
  if (typeof raw !== 'string') return ''
  let text = raw
    .replace(LIVE_URL_USERINFO_RE, '$1[redacted]@')
    .replace(LIVE_TOKEN_RE, '[redacted]')
  LIVE_KV_HEADER_RE.lastIndex = 0
  let match
  const spans = []
  while ((match = LIVE_KV_HEADER_RE.exec(text)) !== null) {
    const start = match.index
    let cursor = start + match[0].length
    if (cursor < text.length) {
      const first = text[cursor]
      if (first === '"' || first === "'") {
        cursor += 1
        while (cursor < text.length) {
          const ch = text[cursor]
          if (ch === '\r' || ch === '\n') break
          if (ch === '\\') {
            cursor += cursor + 1 < text.length && text[cursor + 1] !== '\r' && text[cursor + 1] !== '\n' ? 2 : 1
            continue
          }
          cursor += 1
          if (ch === first) break
        }
      } else {
        while (cursor < text.length && !/[\s,;}\]"']/.test(text[cursor])) cursor += 1
      }
    }
    spans.push({ start, end: cursor })
    LIVE_KV_HEADER_RE.lastIndex = cursor
  }
  if (spans.length > 0) {
    const out = []
    let pos = 0
    for (const s of spans) {
      if (s.start > pos) out.push(text.slice(pos, s.start))
      out.push('[redacted]')
      pos = s.end
    }
    if (pos < text.length) out.push(text.slice(pos))
    text = out.join('')
  }
  if (redactPaths) {
    text = text.replace(LIVE_FILE_PATH_RE, '[path]')
  }
  text = text.replace(/\0/g, '').trim()
  return text.length <= maxLen ? text : `${text.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`
}

function sanitizeLiveMcpEventRecord(rawEvent) {
  if (!rawEvent || typeof rawEvent !== 'object' || Array.isArray(rawEvent)) {
    throw new Error('Live MCP event must be a plain object')
  }
  const proto = Object.getPrototypeOf(rawEvent)
  if (proto !== Object.prototype && proto !== null) {
    throw new Error('Live MCP event must be a plain object')
  }
  const toolName = typeof rawEvent.toolName === 'string' ? rawEvent.toolName.replace(/\0/g, '').trim().slice(0, 128) : ''
  if (!toolName) {
    throw new Error('Live MCP event requires a non-empty toolName')
  }
  const phase = LIVE_EVENT_PHASES.has(rawEvent.phase) ? rawEvent.phase : 'progress'
  const eventId =
    typeof rawEvent.eventId === 'string' && rawEvent.eventId.trim()
      ? rawEvent.eventId.trim().slice(0, 128)
      : `evt_${Date.now()}_${randomBytes(4).toString('hex')}`
  const timestampIso =
    typeof rawEvent.timestampIso === 'string' && rawEvent.timestampIso.trim()
      ? rawEvent.timestampIso.trim().slice(0, 64)
      : new Date().toISOString()

  const out = { eventId, toolName, phase, timestampIso }
  if (typeof rawEvent.projectPath === 'string' && rawEvent.projectPath.trim()) {
    const cleanProjectPath = redactLiveMcpString(rawEvent.projectPath, 1024, { redactPaths: false })
    if (cleanProjectPath && !isSensitiveOrUnsafeLiveMediaPath(cleanProjectPath)) {
      out.projectPath = cleanProjectPath
    }
  }
  if (typeof rawEvent.projectId === 'string' && rawEvent.projectId.trim()) {
    const cleanProjectId = redactLiveMcpString(rawEvent.projectId, 256, { redactPaths: true })
    if (cleanProjectId) out.projectId = cleanProjectId
  }
  if (typeof rawEvent.turnTag === 'string' && rawEvent.turnTag.trim()) {
    const cleanTurnTag = redactLiveMcpString(rawEvent.turnTag, 256, { redactPaths: true })
    if (cleanTurnTag) out.turnTag = cleanTurnTag
  }
  if (typeof rawEvent.botId === 'string' && rawEvent.botId.trim()) {
    const cleanBotId = redactLiveMcpString(rawEvent.botId, 128, { redactPaths: true })
    if (cleanBotId) out.botId = cleanBotId
  }
  if (typeof rawEvent.displayName === 'string' && rawEvent.displayName.trim()) {
    const cleanDisplayName = redactLiveMcpString(rawEvent.displayName, 128, { redactPaths: true })
    if (cleanDisplayName) out.displayName = cleanDisplayName
  }
  if (rawEvent.argsHint !== undefined && rawEvent.argsHint !== null) {
    const hintStr = typeof rawEvent.argsHint === 'string' ? rawEvent.argsHint : JSON.stringify(rawEvent.argsHint)
    const cleanHint = redactLiveMcpString(hintStr, 240, { redactPaths: true })
    if (cleanHint) out.argsHint = cleanHint
  }
  if (rawEvent.summary !== undefined && rawEvent.summary !== null) {
    const sumStr = typeof rawEvent.summary === 'string' ? rawEvent.summary : JSON.stringify(rawEvent.summary)
    const cleanSummary = redactLiveMcpString(sumStr, 400, { redactPaths: true })
    if (cleanSummary) out.summary = cleanSummary
  }
  if (typeof rawEvent.mediaPath === 'string' && rawEvent.mediaPath.trim()) {
    const trimmedMedia = rawEvent.mediaPath.trim().slice(0, 2048)
    if (trimmedMedia && !isSensitiveOrUnsafeLiveMediaPath(trimmedMedia)) {
      const cleanMedia = redactLiveMcpString(trimmedMedia, 2048, { redactPaths: false })
      if (cleanMedia) out.mediaPath = cleanMedia
    }
  }
  if (LIVE_EVENT_MEDIA_KINDS.has(rawEvent.mediaKind)) {
    out.mediaKind = rawEvent.mediaKind
  }
  if (typeof rawEvent.caption === 'string' && rawEvent.caption.trim()) {
    const cleanCaption = redactLiveMcpString(rawEvent.caption, 240, { redactPaths: true })
    if (cleanCaption) out.caption = cleanCaption
  }
  return out
}

export function readLiveMcpEvents(options = {}) {
  const readResult = readStateStoreFileStrict(LIVE_MCP_EVENTS_FILENAME, options)
  if (readResult.oversized) {
    throw new StateStoreSecurityError(
      'STATE_OVERSIZED',
      `STATE_OVERSIZED: live MCP event log "${readResult.targetPath}" exceeds 1 MiB safety limit`
    )
  }
  if (readResult.raw === null) return []
  const events = []
  for (const line of readResult.raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    try {
      const parsed = JSON.parse(trimmed)
      events.push(sanitizeLiveMcpEventRecord(parsed))
    } catch {
      // Skip malformed partial lines without crashing reader
    }
  }
  return events
}

export function emitLiveMcpEvent(rawEvent, options = {}) {
  const cleanEvent = sanitizeLiveMcpEventRecord(rawEvent)
  assertNoCredentialsInStatePayload(cleanEvent, LIVE_MCP_EVENTS_FILENAME)
  const stateDir = resolveVideoStudioStateDir(options)
  const checkParentOrcaDir = !options.stateDir && !(process.env.OVS_STATE_DIR || '').trim()

  let existing = []
  try {
    existing = readLiveMcpEvents(options)
  } catch (err) {
    if (err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED') {
      throw err
    }
    // Reset only when oversized or unreadable corrupt content
    existing = []
  }

  const ring = [...existing, cleanEvent].slice(-MAX_LIVE_MCP_EVENTS_RING)
  while (ring.length > 1) {
    const serializedBytes = Buffer.byteLength(ring.map((e) => JSON.stringify(e)).join('\n') + '\n', 'utf8')
    if (serializedBytes <= MAX_LIVE_MCP_EVENT_LOG_BYTES) break
    ring.shift()
  }
  const serialized = ring.map((e) => JSON.stringify(e)).join('\n') + '\n'
  if (Buffer.byteLength(serialized, 'utf8') > MAX_LIVE_MCP_EVENT_LOG_BYTES) {
    throw new StateStoreSecurityError(
      'STATE_OVERSIZED',
      'STATE_OVERSIZED: single live MCP event exceeds 1 MiB limit'
    )
  }

  assertSafeStateStorePaths(stateDir, LIVE_MCP_EVENTS_FILENAME, {
    createDir: false,
    checkParentOrcaDir,
    platform: options.platform
  })
  const verified = assertSafeStateStorePaths(stateDir, LIVE_MCP_EVENTS_FILENAME, {
    createDir: true,
    checkParentOrcaDir,
    platform: options.platform
  })
  const tmpPath = path.join(
    stateDir,
    `.live-mcp-events.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  )
  assertSafeStateStorePaths(stateDir, LIVE_MCP_EVENTS_FILENAME, {
    createDir: false,
    checkParentOrcaDir,
    tempPath: tmpPath,
    platform: options.platform
  })
  const writeFlags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)
  let fd
  try {
    fd = fs.openSync(tmpPath, writeFlags, 0o600)
    try {
      fs.writeFileSync(fd, serialized, 'utf8')
    } finally {
      fs.closeSync(fd)
    }
    assertSafeStateStorePaths(stateDir, LIVE_MCP_EVENTS_FILENAME, {
      createDir: false,
      checkParentOrcaDir,
      tempPath: tmpPath,
      platform: options.platform
    })
    fs.renameSync(tmpPath, verified.targetPath)
    return cleanEvent
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // ignore cleanup error
    }
    if (err?.code === 'ELOOP' || err?.code === 'EMLINK') {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: refused symlink write on "${verified.targetPath}"`
      )
    }
    throw err
  }
}
