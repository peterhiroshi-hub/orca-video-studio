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

import { spawn } from 'node:child_process'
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
export const MAX_DISCOVERY_BUDGET_MS = 1200
export const MAX_BOT_TOOLS_CONCURRENCY = 4
export const PER_BOT_TOOLS_TIMEOUT_MS = 400
export const BOT_DISCOVERY_CACHE_TTL_MS = 2000

const MAX_STDOUT_BYTES = 256 * 1024
const SAFE_BOT_ID_REGEX = /^[A-Za-z0-9._-]{1,80}$/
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

function parseBotListJson(stdout) {
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    return []
  }
  const items = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray(parsed.bots)
      ? parsed.bots
      : parsed && typeof parsed === 'object' && Array.isArray(parsed.result?.bots)
        ? parsed.result.bots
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
    if (!trimmedId || !SAFE_BOT_ID_REGEX.test(trimmedId) || trimmedId.startsWith('-')) continue
    bots.push({
      botId: trimmedId,
      displayName:
        (typeof raw.displayName === 'string' && raw.displayName.trim()) ||
        (typeof raw.title === 'string' && raw.title.trim()) ||
        trimmedId,
      agent:
        (typeof raw.agent === 'string' && raw.agent.trim()) ||
        (typeof raw.model === 'string' && raw.model.trim()) ||
        'orca-agent',
      paused: raw.paused === true || raw.status === 'paused' || raw.state === 'paused',
      specialtySummary:
        (typeof raw.specialtySummary === 'string' && raw.specialtySummary.trim()) ||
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

function inspectBotLocalSignalsReadOnly(orcaBotsDir, botId) {
  const botDir = path.join(orcaBotsDir, botId)
  const installedOvsSkills = []
  let soulCapabilityTag = false
  try {
    const skillsDir = path.join(botDir, 'skills')
    if (fs.existsSync(skillsDir)) {
      for (const entry of fs.readdirSync(skillsDir)) {
        if (entry.toLowerCase().startsWith('ovs-')) installedOvsSkills.push(entry)
      }
    }
  } catch {
    // read-only fallback
  }
  try {
    const soulPath = path.join(botDir, 'SOUL.md')
    if (fs.existsSync(soulPath)) {
      const stat = fs.statSync(soulPath)
      if (stat.isFile() && stat.size <= 256 * 1024) {
        const content = fs.readFileSync(soulPath, 'utf8')
        soulCapabilityTag = /<!--\s*ovs-capable\s*-->/i.test(content)
      }
    }
  } catch {
    // read-only fallback
  }
  return { installedOvsSkills, soulCapabilityTag }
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

  const inspectedBots = await runBoundedPool(rawBots, maxConcurrency, async (rawBot) => {
    const localSignals = inspectBotLocalSignalsReadOnly(orcaBotsDir, rawBot.botId)
    const explicitProjectBinding = explicitBindingSet.has(rawBot.botId)

    let hasVideoStudioMcp = false
    const left = remainingMs()
    if (left > 10) {
      const toolsStdout = await withBudgetDeadline(
        runCli(
          cliPath || 'orca',
          ['bot', 'tools', '--bot', rawBot.botId, '--json'],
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
