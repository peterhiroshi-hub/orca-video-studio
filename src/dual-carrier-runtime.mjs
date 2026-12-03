// Node-side Dual-Carrier Runtime for Orca Video Studio (`Standard PRD v1.4` §4.8, TC-25 & TC-26).
// Shared by `src/mcp-server.mjs` and `src/worker.ts`.
//
// Security & Reliability Invariants:
// - Atomic sibling temp-file + `fs.renameSync` for `~/.orca/video-studio/active-session.json` & `studio-bots.json`
// - Corrupt JSON auto-recovery (`*.bak` backup + clean fallback)
// - Read-only 3-signal discovery: `shell: false`, bounded concurrency `<= 4`, `400ms` per-bot timeout,
//   `2,000ms` TTL cache, hard overall budget `<= 1,200ms`, `SIGKILL` on hung children
// - ZERO silent bot creation: `proposeNewStudioBot()` ONLY invokes `orca bot create --offer` (`shell: false`)
//   and NEVER writes to `~/.orca/bots/`!

import { execFile, spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  buildActiveSessionPointerFromState,
  classifyStudioBotLinkState,
  createBuiltinLocalPerspectiveBots,
  EXECUTION_PERMISSION_MODES
} from './wave3-bridge-core.mjs'

export const ACTIVE_SESSION_FILENAME = 'active-session.json'
export const STUDIO_BOTS_REGISTRY_FILENAME = 'studio-bots.json'
export const ORCA_PLUGIN_KEY = 'peterhiroshi-hub.video-studio'
export const EDITOR_OPEN_CLI_TIMEOUT_MS = 8000
export const MAX_LOCAL_BOT_FILE_BYTES = 64 * 1024
export const MAX_DISCOVERY_BUDGET_MS = 1200
export const MAX_BOT_TOOLS_CONCURRENCY = 4
export const PER_BOT_TOOLS_TIMEOUT_MS = 400
export const BOT_DISCOVERY_CACHE_TTL_MS = 2000

const MAX_STDOUT_BYTES = 256 * 1024
const SAFE_BOT_ID_REGEX = /^[A-Za-z0-9._-]{1,80}$/
const ALLOWED_PROJECT_EXTENSIONS = ['.ovs.json', '.ovs', '.otio']
const VIDEO_STUDIO_TEXT_MARKER_REGEX = /video[\s_-]*studio|\bovs-/i
const SOUL_CAPABILITY_MARKER_REGEX =
  /<!--\s*ovs-capable\s*-->|\bvideostudio\b|\bvideo-studio-core\b|\borca-video-studio\b|\bovs-timeline-edit\b|\bovs-commercial-pipeline\b/i
const discoveryCache = new Map()

export class StateStoreSecurityError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'StateStoreSecurityError'
    this.code = code
    this.statusCode = 403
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
    if (targetStat.isSymbolicLink() || !targetStat.isFile()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state file "${targetPath}" must be a regular file, not a symlink`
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
      if (sStat.isSymbolicLink() || !sStat.isFile()) {
        throw new StateStoreSecurityError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: ${label} "${resolvedSibling}" must not be a symlink`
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
  const home = options.homeDir || os.homedir()
  return path.join(home, '.orca', 'video-studio')
}

export function resolveActiveSessionFilePath(options = {}) {
  return path.join(resolveVideoStudioStateDir(options), ACTIVE_SESSION_FILENAME)
}

export function resolveStudioBotsRegistryPath(options = {}) {
  return path.join(resolveVideoStudioStateDir(options), STUDIO_BOTS_REGISTRY_FILENAME)
}

export function backupCorruptJsonFile(targetPath) {
  try {
    const stat = lstatSafeOrNull(targetPath, 'corruptTarget')
    if (!stat || stat.isSymbolicLink() || !stat.isFile()) return null
    const bakPath = `${targetPath}.bak`
    const bakStat = lstatSafeOrNull(bakPath, 'corruptBackup')
    if (bakStat && (bakStat.isSymbolicLink() || !bakStat.isFile())) return null
    fs.renameSync(targetPath, bakPath)
    return bakPath
  } catch {
    return null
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

  const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0)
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
    if (!fdStat.isFile()) {
      throw new StateStoreSecurityError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: opened descriptor for "${verified.targetPath}" is not a regular file`
      )
    }
    return { raw: fs.readFileSync(fd, 'utf8'), targetPath: verified.targetPath }
  } finally {
    fs.closeSync(fd)
  }
}

function writeJsonAtomic(targetPath, data, prefix, options = {}) {
  const parentDir = path.dirname(targetPath)
  const targetFileName = path.basename(targetPath)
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

export function writeActiveStudioSessionPointer(rawPointer, options = {}) {
  const startedAt = Date.now()
  const validated = validateActiveSessionPointer(rawPointer)
  if (!validated) {
    throw new Error('Invalid ActiveStudioSessionPointer payload.')
  }
  const targetPath = resolveActiveSessionFilePath(options)
  writeJsonAtomic(targetPath, validated, ACTIVE_SESSION_FILENAME, options)
  return {
    pointer: validated,
    filePath: targetPath,
    writeDurationMs: Date.now() - startedAt
  }
}

export function readActiveStudioSessionPointer(options = {}) {
  const { raw, targetPath } = readStateStoreFileStrict(ACTIVE_SESSION_FILENAME, options)
  if (raw === null) return null
  try {
    const parsed = JSON.parse(raw)
    const validated = validateActiveSessionPointer(parsed)
    if (validated) return validated
    backupCorruptJsonFile(targetPath)
    return null
  } catch (err) {
    if (err instanceof StateStoreSecurityError) throw err
    backupCorruptJsonFile(targetPath)
    return null
  }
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
  const trimmed = String(rawBotId || '').trim()
  if (!SAFE_BOT_ID_REGEX.test(trimmed) || trimmed.startsWith('-') || trimmed.includes('..')) {
    throw new Error(`Invalid bot identifier "${rawBotId}".`)
  }
  return trimmed
}

function readStudioBotsRegistrySafe(options = {}) {
  const empty = {
    schemaVersion: 1,
    linkedBotIds: [],
    projectBindings: {},
    defaultResponderByProject: {}
  }
  const { raw, targetPath: registryPath } = readStateStoreFileStrict(STUDIO_BOTS_REGISTRY_FILENAME, options)
  if (raw === null) return empty
  try {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return {
        schemaVersion: 1,
        linkedBotIds: Array.isArray(parsed.linkedBotIds)
          ? parsed.linkedBotIds.filter((x) => typeof x === 'string' && x.trim())
          : [],
        projectBindings:
          parsed.projectBindings && typeof parsed.projectBindings === 'object'
            ? parsed.projectBindings
            : {},
        defaultResponderByProject:
          parsed.defaultResponderByProject && typeof parsed.defaultResponderByProject === 'object'
            ? parsed.defaultResponderByProject
            : {}
      }
    }
    backupCorruptJsonFile(registryPath)
    return empty
  } catch {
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
  const items =
    parsed && typeof parsed === 'object' && !Array.isArray(parsed) && Array.isArray(parsed.result?.bots)
      ? parsed.result.bots
      : parsed && typeof parsed === 'object' && !Array.isArray(parsed) && Array.isArray(parsed.bots)
        ? parsed.bots
        : Array.isArray(parsed)
          ? parsed
          : []
  const bots = []
  for (const raw of items) {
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
    if (!trimmedId || !SAFE_BOT_ID_REGEX.test(trimmedId) || trimmedId.startsWith('-') || trimmedId.includes('..')) {
      continue
    }
    const rawName = typeof raw.name === 'string' ? raw.name.trim() : ''
    const displayName =
      (typeof raw.displayName === 'string' && raw.displayName.trim()) ||
      rawName ||
      (typeof raw.title === 'string' && raw.title.trim()) ||
      trimmedId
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
        (typeof raw.specialty === 'string' && raw.specialty.trim()) ||
        (typeof raw.purpose === 'string' && raw.purpose.trim()) ||
        (typeof raw.description === 'string' && raw.description.trim()) ||
        'Orca 智能体成员'
    })
  }
  return bots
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
  if (typeof rawRef !== 'string') return null
  const trimmed = rawRef.trim()
  if (
    !trimmed ||
    trimmed.length > 120 ||
    trimmed.startsWith('-') ||
    /[\x00-\x1f\x7f/\\]/.test(trimmed) ||
    trimmed.includes('..')
  ) {
    return null
  }
  return trimmed
}

function readRegularFileNoFollowSafe(filePath, maxBytes, expectedCanonicalParent, platform = process.platform) {
  try {
    const stat = lstatSafeOrNull(filePath, 'localBotFile')
    if (!stat || stat.isSymbolicLink() || !stat.isFile() || stat.size > maxBytes) {
      return null
    }
    const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0)
    const fd = fs.openSync(filePath, openFlags)
    try {
      const fdStat = fs.fstatSync(fd)
      if (!fdStat.isFile() || fdStat.size > maxBytes) return null
      const canonicalFile = fs.realpathSync(filePath)
      if (!isStrictlyInsideDir(canonicalFile, expectedCanonicalParent, platform)) {
        return null
      }
      return fs.readFileSync(fd, 'utf8')
    } finally {
      fs.closeSync(fd)
    }
  } catch {
    return null
  }
}

export function buildLocalBotDirectoryIndex(orcaBotsDir, options = {}) {
  const platform = options.platform || process.platform
  const byId = new Map()
  const byNameLower = new Map()
  const bySlugLower = new Map()

  if (!orcaBotsDir || typeof orcaBotsDir !== 'string') {
    return { canonicalBotsDir: null, byId, byNameLower, bySlugLower }
  }

  let canonicalBotsDir = null
  try {
    const resolvedDir = path.resolve(orcaBotsDir)
    const rootStat = lstatSafeOrNull(resolvedDir, 'orcaBotsDir')
    if (!rootStat || rootStat.isSymbolicLink() || !rootStat.isDirectory()) {
      return { canonicalBotsDir: null, byId, byNameLower, bySlugLower }
    }
    canonicalBotsDir = fs.realpathSync(resolvedDir)
  } catch {
    return { canonicalBotsDir: null, byId, byNameLower, bySlugLower }
  }

  let entries = []
  try {
    entries = fs.readdirSync(canonicalBotsDir)
  } catch {
    return { canonicalBotsDir, byId, byNameLower, bySlugLower }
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
      if (botJsonText) {
        try {
          const parsed = JSON.parse(botJsonText)
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            if (typeof parsed.id === 'string' && parsed.id.trim()) {
              byId.set(parsed.id.trim().toLowerCase(), canonicalChild)
            }
            if (typeof parsed.name === 'string' && parsed.name.trim()) {
              byNameLower.set(parsed.name.trim().toLowerCase(), canonicalChild)
            }
          }
        } catch {
          // ignore malformed bot.json
        }
      }
    } catch {
      // skip unsafe or unreadable subdirectory
    }
  }

  return { canonicalBotsDir, byId, byNameLower, bySlugLower }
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
  let soulCapabilityTag = false

  if (!botDir || !index.canonicalBotsDir || !isStrictlyInsideDir(botDir, index.canonicalBotsDir, platform)) {
    return { installedOvsSkills, soulCapabilityTag, resolvedBotDir: null }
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

  const soulContent = readRegularFileNoFollowSafe(
    path.join(botDir, 'SOUL.md'),
    MAX_LOCAL_BOT_FILE_BYTES,
    botDir,
    platform
  )
  if (soulContent !== null) {
    soulCapabilityTag = SOUL_CAPABILITY_MARKER_REGEX.test(soulContent)
  }

  return { installedOvsSkills, soulCapabilityTag, resolvedBotDir: botDir }
}

function computeBotProbePriority(rawBot, localSignals, explicitProjectBinding) {
  if (explicitProjectBinding) return 0
  if (
    localSignals.soulCapabilityTag ||
    localSignals.installedOvsSkills.length > 0 ||
    VIDEO_STUDIO_TEXT_MARKER_REGEX.test(rawBot.name || '') ||
    VIDEO_STUDIO_TEXT_MARKER_REGEX.test(rawBot.displayName || '') ||
    VIDEO_STUDIO_TEXT_MARKER_REGEX.test(rawBot.specialtySummary || '')
  ) {
    return 1
  }
  return 2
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
 * Bounded concurrency `<= 4`, `400ms` per-bot timeout, `2s` TTL cache, `<= 1.2s` hard budget,
 * `shell: false`, `SIGKILL`.
 */
export async function discoverStudioCapableBots(options = {}) {
  const startedAt = Date.now()
  const totalBudgetMs = Math.min(
    MAX_DISCOVERY_BUDGET_MS,
    Math.max(100, Math.round(options.totalBudgetMs ?? MAX_DISCOVERY_BUDGET_MS))
  )
  const deadline = startedAt + totalBudgetMs
  const remainingMs = () => Math.max(0, deadline - Date.now())
  const cacheTtlMs = Math.max(0, Math.round(options.cacheTtlMs ?? BOT_DISCOVERY_CACHE_TTL_MS))
  const homeDir = options.homeDir || os.homedir()
  const orcaBotsDir = options.orcaBotsDir || path.join(homeDir, '.orca', 'bots')

  const cacheKey = JSON.stringify({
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
    if (cacheTtlMs > 0) {
      discoveryCache.set(cacheKey, { expiresAtMs: Date.now() + cacheTtlMs, result })
    }
    return result
  }

  const cliPath = await resolveOrcaCliPath(options, remainingMs)
  if (!cliPath && !options.runCliCommand) {
    return makeOfflineResult(null)
  }

  const runCli =
    options.runCliCommand ||
    ((bin, args, timeoutMs) => execFileWithHardKill(bin, args, timeoutMs))

  const listStdout = await withBudgetDeadline(
    runCli(cliPath || 'orca', ['bot', 'list', '--json'], Math.min(700, remainingMs())),
    remainingMs,
    null
  )
  if (!listStdout) {
    return makeOfflineResult(cliPath)
  }

  const rawBots = parseBotListJson(listStdout)
  if (rawBots.length === 0) {
    return makeOfflineResult(cliPath)
  }

  const registry = readStudioBotsRegistrySafe({
    stateDir: options.stateDir,
    homeDir
  })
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
    PER_BOT_TOOLS_TIMEOUT_MS,
    Math.max(40, Math.round(options.perBotTimeoutMs ?? PER_BOT_TOOLS_TIMEOUT_MS))
  )

  const localBotDirIndex = buildLocalBotDirectoryIndex(orcaBotsDir, { platform: options.platform })
  const preparedCandidates = rawBots
    .map((rawBot, originalIndex) => {
      const localSignals = inspectBotLocalSignalsReadOnly(orcaBotsDir, rawBot, localBotDirIndex, {
        platform: options.platform
      })
      const explicitProjectBinding = explicitBindingSet.has(rawBot.botId)
      const priorityTier = computeBotProbePriority(rawBot, localSignals, explicitProjectBinding)
      return {
        rawBot,
        localSignals,
        explicitProjectBinding,
        priorityTier,
        originalIndex
      }
    })
    .sort((a, b) => a.priorityTier - b.priorityTier || a.originalIndex - b.originalIndex)

  const inspectedBots = await runBoundedPool(preparedCandidates, maxConcurrency, async (candidate) => {
    const { rawBot, localSignals, explicitProjectBinding } = candidate

    let hasVideoStudioMcp = false
    const left = remainingMs()
    const safeBotRef =
      sanitizeCliBotRef(rawBot.name) ||
      sanitizeCliBotRef(rawBot.displayName) ||
      sanitizeCliBotRef(rawBot.botId)
    if (left > 10 && safeBotRef) {
      const toolsStdout = await withBudgetDeadline(
        runCli(
          cliPath || 'orca',
          ['bot', 'tools', '--bot', safeBotRef, '--json'],
          Math.min(perBotTimeoutMs, left)
        ),
        remainingMs,
        null
      )
      hasVideoStudioMcp = parseBotToolsHasVideoStudioMcp(toolsStdout)
    }

    const signals = {
      hasVideoStudioMcp,
      installedOvsSkills: localSignals.installedOvsSkills,
      soulCapabilityTag: localSignals.soulCapabilityTag,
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
      signals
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
    status: 'ready',
    orcaAppInstalled: true,
    orcaCliPath: cliPath || 'orca',
    runtimeReachable: true,
    pluginInstalled: true,
    recommendedActionZh:
      linkedCount > 0
        ? `已发现 ${linkedCount} 位就绪联动 Bot（${capableUnboundCount} 位可授权，${unrelatedHiddenCount} 位无关已折叠）。`
        : 'Orca 已连接，请在配置栏中授权至少 1 位可联动 Bot。',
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

  if (cacheTtlMs > 0) {
    discoveryCache.set(cacheKey, { expiresAtMs: Date.now() + cacheTtlMs, result })
  }
  return result
}

export function authorizeStudioBot(input = {}, options = {}) {
  const botId = assertSafeBotId(input.botId)
  const action = input.action === 'unbind' ? 'unbind' : 'bind'
  const projectPath =
    typeof input.projectPath === 'string' && input.projectPath.trim()
      ? input.projectPath.trim()
      : null

  const registry = readStudioBotsRegistrySafe(options)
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

  const nextRegistry = {
    schemaVersion: 1,
    linkedBotIds: Array.from(linkedSet),
    projectBindings: nextBindings,
    defaultResponderByProject: nextDefaults,
    updatedAtIso: new Date().toISOString()
  }
  writeJsonAtomic(resolveStudioBotsRegistryPath(options), nextRegistry, STUDIO_BOTS_REGISTRY_FILENAME, options)
  clearStudioBotsDiscoveryCache()

  return {
    ok: true,
    botId,
    action,
    linkedBotIds: projectPath ? nextBindings[projectPath] : nextRegistry.linkedBotIds,
    mcpAttached: true,
    messageZh:
      action === 'bind'
        ? `已授权「${botId}」联动当前视频工程。`
        : `已解除「${botId}」与当前视频工程的联动绑定。`
  }
}

/**
 * Proposes creating a dedicated Studio Bot strictly via `orca bot create --offer` (`shell: false`).
 * NEVER writes silently to `~/.orca/bots/`!
 */
export async function proposeNewStudioBot(input = {}, options = {}) {
  const rawName = String(input.name || 'video-director').trim()
  const safeName = assertSafeBotId(rawName)
  const safePurpose = String(input.purpose || 'Orca Video Studio 多轨道视频剪辑与分镜协同')
    .replace(/[\r\n\0]+/g, ' ')
    .trim()
    .slice(0, 240)
  const args = ['bot', 'create', '--offer', '--name', safeName, '--purpose', safePurpose]
  const offerCommandPreview = `orca bot create --offer --name ${safeName} --purpose ${JSON.stringify(safePurpose)}`

  const cliPath = await resolveOrcaCliPath(options, () => 400)
  const runCli =
    options.runCliCommand ||
    ((bin, cliArgs, timeoutMs) => execFileWithHardKill(bin, cliArgs, timeoutMs))

  if (!cliPath && !options.runCliCommand) {
    return {
      ok: true,
      invokedOfferCli: false,
      offerCommandPreview,
      messageZh: `未检测到本机 orca CLI；请在终端手动确认运行：${offerCommandPreview}（绝不静默写入 ~/.orca/bots/）。`
    }
  }

  const stdout = await runCli(cliPath || 'orca', args, 1000)
  return {
    ok: true,
    invokedOfferCli: stdout !== null,
    offerCommandPreview,
    messageZh:
      stdout !== null
        ? `已向 Orca 提交新建专属 Bot 提案（--offer），请在 Orca 审批弹窗中确认创建。`
        : `已生成新建专属 Bot 提案命令（--offer），请在 Orca 确认执行：${offerCommandPreview}`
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
