// Hardened Node Git/GitHub sync engine for `ovs_github_sync_action` & `studio.github_sync_action`.
// Ports the exact QA-approved security bar from `IcestoneTech/video-studio-core@8cac2bf7`:
// - `spawn(..., { shell: false })` + `--` end-of-options terminators
// - Isolated subprocess env (strips GH_TOKEN/GITHUB_TOKEN/GIT_SSH*/GIT_PROXY*/GIT_DIR/etc.)
// - Mandatory `-c` config overrides + `--no-gpg-sign --no-verify`
// - Strict default-deny repo-local `.git/config` key allowlist (`SANDBOX_VIOLATION`)
// - Strict single-value `https://github.com/<owner>/<repo>[.git]` allowlist on `remote.*.url`
// - Default `allowNetworkPush = false`
// - `.git` / `.gitattributes` / `.git/info/attributes` symlink & driver audit
// - `.gitignore` `lstatSync` / `O_NOFOLLOW` symlink & dangling symlink defense
// - Pre-commit `> 5 MiB` `MEDIA_BINARY_TOO_LARGE` guard with automatic unstage
// - Zero plaintext token collection + `redactSensitiveText` across all outputs/errors.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { BridgeContractError, redactSensitiveText } from './bridge-core.mjs'
import {
  ProjectDocumentSchema,
  smartMergeProjectDocuments,
  validateProjectInvariants
} from './editor/vendor/core-schema.js'

const PROXY_URL_USERINFO_PATTERN = /\b([a-z][a-z0-9+.-]{1,15}:\/\/)([^\s/@?#'"`<>\\]+)@/gi
const SENSITIVE_KEY_NAMES_SRC =
  '(?:api[_-]?key|fal[_-]?key|ovs[_-]?fal[_-]?key|comfyui[_-]?api[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|token|secret|password|passwd|authorization|cookie|credential|private[_-]?key)'
const KEY_ASSIGN_PREFIX_PATTERN = new RegExp(
  `(?:(?:\\\\?"|')${SENSITIVE_KEY_NAMES_SRC}(?:\\\\?"|')|(?<![A-Za-z0-9_])${SENSITIVE_KEY_NAMES_SRC})\\s*[:=]\\s*`,
  'gi'
)
const SENSITIVE_SCALAR_VALUE_STICKY_PATTERN =
  /\\"(?:[^"\\\r\n]|\\(?!")[^\r\n])*(?:\\")?|"(?:[^"\\\r\n]|\\[^\r\n])*"?|'(?:[^'\\\r\n]|\\[^\r\n])*'?|[^\s,;'"`)}>\]]+/y

function redactKeyValueScalarSecrets(text) {
  if (typeof text !== 'string' || (!text.includes(':') && !text.includes('='))) return text
  KEY_ASSIGN_PREFIX_PATTERN.lastIndex = 0
  let out = ''
  let lastEmit = 0
  let match
  while ((match = KEY_ASSIGN_PREFIX_PATTERN.exec(text)) !== null) {
    const valueStart = match.index + match[0].length
    if (valueStart < lastEmit || valueStart >= text.length) {
      continue
    }
    const ch = text[valueStart]
    // Preserve JSON arrays/objects (e.g. "canonicalTraitTokens": [...]) and already-redacted values.
    if (ch === '[' || ch === '{') {
      KEY_ASSIGN_PREFIX_PATTERN.lastIndex = valueStart + 1
      continue
    }
    if (
      text.startsWith('[REDACTED]', valueStart) ||
      text.startsWith('"[REDACTED]"', valueStart) ||
      text.startsWith("'[REDACTED]'", valueStart) ||
      text.startsWith('\\"[REDACTED]\\"', valueStart) ||
      text.startsWith('Digest ', valueStart)
    ) {
      KEY_ASSIGN_PREFIX_PATTERN.lastIndex = valueStart + 1
      continue
    }
    SENSITIVE_SCALAR_VALUE_STICKY_PATTERN.lastIndex = valueStart
    const valMatch = SENSITIVE_SCALAR_VALUE_STICKY_PATTERN.exec(text)
    if (!valMatch || valMatch[0].length === 0) continue
    const rawVal = valMatch[0]
    const valueEnd = valueStart + rawVal.length
    let replacement = '[REDACTED]'
    if (rawVal.startsWith('\\"')) {
      replacement = '\\"[REDACTED]\\"'
    } else if (rawVal.startsWith('"')) {
      replacement = '"[REDACTED]"'
    } else if (rawVal.startsWith("'")) {
      replacement = "'[REDACTED]'"
    }
    out += text.slice(lastEmit, valueStart) + replacement
    lastEmit = valueEnd
    KEY_ASSIGN_PREFIX_PATTERN.lastIndex = valueEnd
  }
  if (lastEmit === 0) return text
  return out + text.slice(lastEmit)
}

export function redactGitSensitiveText(input) {
  if (typeof input !== 'string' || input.length === 0) return typeof input === 'string' ? '' : ''
  const withUserinfoRedacted = input.replace(PROXY_URL_USERINFO_PATTERN, '$1[REDACTED]@')
  const withKvRedacted = redactKeyValueScalarSecrets(withUserinfoRedacted)
  return redactSensitiveText(withKvRedacted)
}

export const OVS_GITHUB_MAX_MEDIA_FILE_BYTES = 5 * 1024 * 1024
export const GITHUB_AUTH_REQUIRED_GUIDANCE =
  '请先运行 gh auth login 或在 Orca 中连接 GitHub 账号'

export const OVS_GITHUB_DEFAULT_GITIGNORE_ENTRIES = Object.freeze([
  '*.mp4',
  '*.mov',
  '*.mkv',
  '*.avi',
  '*.webm',
  '*.mxf',
  '*.m4v',
  '*.glb',
  '*.wav',
  '*.aiff',
  '*.aif',
  '*.flac',
  '*.mp3',
  '*.m4a',
  '*.caf',
  '*.app/',
  '*.dmg',
  '*.pkg',
  'node_modules/',
  '.DS_Store',
  '.ovs/',
  '*.tmp',
  'secure-vault/',
  '*.enc.json'
])

const DEFAULT_VCS_TIMEOUT_MS = 30_000
const MAX_VCS_OUTPUT_BYTES = 1024 * 1024
const MAX_SANDBOX_SYMLINK_HOPS = 40

const LIGHTWEIGHT_EXPORT_EXTENSIONS = new Set(['.otio', '.fcpxml', '.edl', '.srt', '.vtt'])

const SAFE_VCS_ENV_KEYS = Object.freeze([
  'PATH',
  'HOME',
  'TMPDIR',
  'USER',
  'LOGNAME',
  'LANG',
  'LC_ALL',
  'XDG_CONFIG_HOME',
  'GH_CONFIG_DIR',
  'GIT_AUTHOR_NAME',
  'GIT_AUTHOR_EMAIL',
  'GIT_COMMITTER_NAME',
  'GIT_COMMITTER_EMAIL',
  'SSH_AUTH_SOCK',
  'SYSTEMROOT',
  'COMSPEC'
])

export const MANDATORY_GIT_CONFIG_OVERRIDES = Object.freeze([
  '--no-pager',
  '-c',
  'core.hooksPath=/dev/null',
  '-c',
  'core.sshCommand=',
  '-c',
  'core.askPass=',
  '-c',
  'core.attributesFile=/dev/null',
  '-c',
  'diff.external=',
  '-c',
  'protocol.ext.allow=never',
  '-c',
  'protocol.file.allow=never',
  '-c',
  'credential.helper=',
  '-c',
  'remote.origin.receivePack=',
  '-c',
  'remote.origin.uploadPack=',
  '-c',
  'core.fsmonitor=false',
  '-c',
  'core.pager=cat',
  '-c',
  'commit.gpgsign=false',
  '-c',
  'tag.gpgsign=false',
  '-c',
  'gpg.program=',
  '-c',
  'gpg.openpgp.program=',
  '-c',
  'gpg.x509.program=',
  '-c',
  'gpg.ssh.program=',
  '-c',
  'gpg.ssh.defaultKeyCommand=',
  '-c',
  'core.editor=:',
  '-c',
  'sequence.editor=:'
])

const GITHUB_HTTPS_REMOTE_RE =
  /^https:\/\/github\.com\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+(?:\.git)?$/

const SAFE_LOCAL_GIT_CONFIG_EXACT_KEYS = new Set([
  'core.repositoryformatversion',
  'core.filemode',
  'core.bare',
  'core.logallrefupdates',
  'core.ignorecase',
  'core.precomposeunicode',
  'core.autocrlf',
  'core.safecrlf',
  'core.eol',
  'core.symlinks',
  'core.quotepath',
  'core.longpaths',
  'core.protectntfs',
  'core.protecthfs',
  'core.sharedrepository',
  'init.defaultbranch',
  'user.name',
  'user.email',
  'pull.rebase',
  'pull.ff',
  'push.default',
  'push.autosetupremote',
  'fetch.prune'
])

const REMOTE_URL_KEY_RE = /^remote\.[^.]+\.url$/

const SAFE_LOCAL_GIT_CONFIG_KEY_PATTERNS = [
  REMOTE_URL_KEY_RE,
  /^remote\.[^.]+\.fetch$/,
  /^branch\..+\.(?:remote|merge|vscode-merge-base|github-merge-base)$/,
  /^color\..+$/
]

const DANGEROUS_GITATTRIBUTES_LINE_RE =
  /(?:^|\s)(?:filter|diff|merge|textconv|working-tree-encoding)=/i
const GITHUB_REPO_SLUG_REGEX = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/
const SAFE_GIT_BRANCH_CHAR_REGEX = /^[A-Za-z0-9._/-]+$/
const GITHUB_PR_URL_REGEX =
  /https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/pull\/\d+/

const ALLOWED_ACTION_KEYS = new Set([
  'schemaVersion',
  'bridgeProtocolVersion',
  'expectedRevision',
  'expectedProjectId',
  'action',
  'projectFilePath',
  'repoFullName',
  'visibility',
  'branchName',
  'commitMessage',
  'prTitle',
  'prBody',
  'includeExports',
  'conflictPreference',
  'keepConflictCopyTimeline',
  'fetchRemote',
  'actor',
  'applyMode',
  'reason'
])

const VALID_ACTIONS = new Set([
  'connect_repo',
  'init_backup',
  'commit_version',
  'create_variant_branch',
  'open_review_pr',
  'inspect_binding',
  'pull_remote',
  'sync_smart'
])

function makeSandboxViolation(message, details = {}) {
  return new BridgeContractError('SANDBOX_VIOLATION', redactGitSensitiveText(message), {
    committed: false,
    ...details
  })
}

function getErrnoCode(err) {
  if (err && typeof err === 'object' && typeof err.code === 'string') {
    return err.code
  }
  return undefined
}

export function isValidGitBranchName(branchName) {
  if (typeof branchName !== 'string' || branchName.length === 0 || branchName.length > 128) {
    return false
  }
  if (!SAFE_GIT_BRANCH_CHAR_REGEX.test(branchName)) return false
  if (
    branchName.startsWith('-') ||
    branchName.startsWith('/') ||
    branchName.startsWith('.') ||
    branchName.endsWith('/') ||
    branchName.endsWith('.') ||
    branchName.endsWith('.lock')
  ) {
    return false
  }
  if (
    branchName === '@' ||
    branchName === 'HEAD' ||
    branchName.includes('..') ||
    branchName.includes('//') ||
    branchName.includes('@{')
  ) {
    return false
  }
  for (const seg of branchName.split('/')) {
    if (
      seg.length === 0 ||
      seg === '.' ||
      seg === '..' ||
      seg.startsWith('.') ||
      seg.endsWith('.lock')
    ) {
      return false
    }
  }
  return true
}

export function isValidGitHubRepoSlug(repoFullName) {
  if (typeof repoFullName !== 'string' || !GITHUB_REPO_SLUG_REGEX.test(repoFullName)) {
    return false
  }
  if (repoFullName.includes('..')) return false
  const [owner, repo] = repoFullName.split('/')
  if (!owner || !repo) return false
  if (
    owner === '.' ||
    owner === '..' ||
    repo === '.' ||
    repo === '..' ||
    owner.startsWith('-') ||
    repo.startsWith('-') ||
    owner.startsWith('.') ||
    repo.endsWith('.git')
  ) {
    return false
  }
  return true
}

export function isValidGitCommitMessage(message) {
  if (typeof message !== 'string' || message.includes('\0')) return false
  const trimmed = message.trim()
  return trimmed.length > 0 && trimmed.length <= 4096
}

export function buildMergedGitignoreContent(existingContent = '') {
  const existingLines = existingContent.split(/\r?\n/).map((line) => line.trimEnd())
  const existingSet = new Set(existingLines.map((line) => line.trim()))
  const missingEntries = OVS_GITHUB_DEFAULT_GITIGNORE_ENTRIES.filter(
    (entry) => !existingSet.has(entry)
  )
  const normalizedExisting =
    existingContent.trim().length > 0
      ? existingContent.replace(/\r\n/g, '\n').replace(/\n*$/, '\n')
      : ''
  if (missingEntries.length === 0) {
    return normalizedExisting.length > 0
      ? normalizedExisting
      : `${OVS_GITHUB_DEFAULT_GITIGNORE_ENTRIES.join('\n')}\n`
  }
  const header =
    normalizedExisting.length > 0
      ? `${normalizedExisting}\n# Orca Video Studio media & build exclusions\n`
      : '# Orca Video Studio media & build exclusions\n'
  return `${header}${missingEntries.join('\n')}\n`
}

export function parseGitHubRepoSlugFromRemoteUrl(remoteUrl) {
  if (typeof remoteUrl !== 'string') return undefined
  const trimmed = remoteUrl.trim()
  if (!trimmed) return undefined
  const httpsMatch =
    /^https:\/\/(?:[^@/\s]+@)?github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(
      trimmed
    )
  if (httpsMatch?.[1] && isValidGitHubRepoSlug(httpsMatch[1])) {
    return httpsMatch[1]
  }
  const sshMatch =
    /^(?:git@github\.com:|ssh:\/\/git@github\.com\/)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(
      trimmed
    )
  if (sshMatch?.[1] && isValidGitHubRepoSlug(sshMatch[1])) {
    return sshMatch[1]
  }
  return undefined
}

export function extractGitHubPrUrl(stdout) {
  if (typeof stdout !== 'string') return undefined
  const match = GITHUB_PR_URL_REGEX.exec(stdout)
  return match?.[0]
}

function splitRootAndParts(absPath) {
  const resolved = path.resolve(absPath)
  const winRootMatch = /^([A-Za-z]:[\\/])(.*)$/.exec(resolved)
  if (winRootMatch) {
    return {
      root: winRootMatch[1],
      parts: (winRootMatch[2] || '').split(/[\\/]+/).filter(Boolean)
    }
  }
  return {
    root: '/',
    parts: resolved.split(/[\\/]+/).filter(Boolean)
  }
}

export function resolvePathFollowingSymlinksStrict(targetPath, label = 'filesystem path') {
  if (typeof targetPath !== 'string' || !targetPath.trim() || targetPath.includes('\0')) {
    throw makeSandboxViolation(`Invalid ${label}: "${String(targetPath)}"`)
  }
  const initial = splitRootAndParts(targetPath.trim())
  let built = initial.root
  const queue = [...initial.parts]
  let hops = 0

  while (queue.length > 0) {
    const part = queue.shift()
    if (!part || part === '.') continue
    if (part === '..') {
      built = path.dirname(built)
      continue
    }
    const candidate = path.join(built, part)
    let stats
    try {
      stats = fs.lstatSync(candidate)
    } catch (err) {
      const code = getErrnoCode(err)
      if (code === 'ENOENT' || code === 'ENOTDIR') {
        built = candidate
        for (const remaining of queue) {
          if (!remaining || remaining === '.') continue
          if (remaining === '..') built = path.dirname(built)
          else built = path.join(built, remaining)
        }
        return built
      }
      throw makeSandboxViolation(`Failed to inspect ${label} (${code ?? 'lstat_error'})`)
    }

    if (stats.isSymbolicLink()) {
      hops += 1
      if (hops > MAX_SANDBOX_SYMLINK_HOPS) {
        throw makeSandboxViolation(
          `Path "${targetPath}" exceeded maximum symlink resolution hops (${MAX_SANDBOX_SYMLINK_HOPS}); possible symlink loop`
        )
      }
      let linkTarget
      try {
        linkTarget = fs.readlinkSync(candidate)
      } catch {
        throw makeSandboxViolation(`Failed to read symlink target at "${candidate}"`)
      }
      if (linkTarget.includes('\0')) {
        throw makeSandboxViolation(`Symlink target at "${candidate}" contains a NUL byte`)
      }
      const resolvedLink = path.isAbsolute(linkTarget)
        ? path.resolve(linkTarget)
        : path.resolve(path.dirname(candidate), linkTarget)
      const next = splitRootAndParts(resolvedLink)
      built = next.root
      queue.unshift(...next.parts)
      continue
    }
    built = candidate
  }
  return built
}

export function resolveSandboxPathStrict(candidatePath, allowedRoots, label = 'filesystem path') {
  if (!Array.isArray(allowedRoots) || allowedRoots.length === 0) {
    throw makeSandboxViolation(`No allowedRoots configured for ${label}`)
  }
  const canonicalTarget = resolvePathFollowingSymlinksStrict(candidatePath, label)
  for (const rawRoot of allowedRoots) {
    if (typeof rawRoot !== 'string' || !rawRoot.trim()) continue
    const canonicalRoot = resolvePathFollowingSymlinksStrict(rawRoot, 'allowedRoots entry')
    if (canonicalRoot === path.sep || canonicalRoot === '/') {
      return canonicalTarget
    }
    const rootWithSep = canonicalRoot.endsWith(path.sep)
      ? canonicalRoot
      : `${canonicalRoot}${path.sep}`
    if (canonicalTarget === canonicalRoot || canonicalTarget.startsWith(rootWithSep)) {
      return canonicalTarget
    }
  }
  throw makeSandboxViolation(`${label} "${candidatePath}" resolves outside allowedRoots`)
}

export function buildSafeVcsEnv(customEnv) {
  const source = customEnv ?? process.env
  const out = {}
  for (const key of SAFE_VCS_ENV_KEYS) {
    const val = source[key]
    if (typeof val === 'string') {
      out[key] = val
    }
  }
  out.GIT_TERMINAL_PROMPT = '0'
  out.GIT_ASKPASS = ''
  out.SSH_ASKPASS = ''
  out.GH_PROMPT_DISABLED = '1'
  out.GIT_CONFIG_NOSYSTEM = '1'
  out.GIT_CONFIG_GLOBAL = '/dev/null'
  out.GIT_CONFIG_COUNT = '0'
  return out
}

export function isAllowedLocalGitConfigKey(rawKey) {
  const key = String(rawKey || '').trim().toLowerCase()
  if (!key) return false
  if (SAFE_LOCAL_GIT_CONFIG_EXACT_KEYS.has(key)) return true
  return SAFE_LOCAL_GIT_CONFIG_KEY_PATTERNS.some((pattern) => pattern.test(key))
}

export function isAllowedGitHubHttpsRemoteUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim()
  if (!GITHUB_HTTPS_REMOTE_RE.test(trimmed)) return false
  if (trimmed.includes('..')) return false
  const withoutPrefix = trimmed.slice('https://github.com/'.length)
  const slug = withoutPrefix.endsWith('.git') ? withoutPrefix.slice(0, -4) : withoutPrefix
  return isValidGitHubRepoSlug(slug)
}

function assertAllowedGitHubHttpsRemoteUrl(rawUrl, contextLabel = 'remote.origin.url') {
  const trimmed = String(rawUrl || '').trim()
  if (!isAllowedGitHubHttpsRemoteUrl(trimmed)) {
    throw makeSandboxViolation(
      `Rejected untrusted ${contextLabel}: only canonical https://github.com/<owner>/<repo>[.git] remotes are allowed (got "${trimmed}")`
    )
  }
  return trimmed
}

function readRegularFileNoFollowUtf8(targetPath, repoRoot, label) {
  let stats
  try {
    stats = fs.lstatSync(targetPath)
  } catch (err) {
    const code = getErrnoCode(err)
    if (code === 'ENOENT' || code === 'ENOTDIR') return null
    throw makeSandboxViolation(`Failed to inspect ${label}: ${code ?? 'lstat_error'}`)
  }
  if (stats.isSymbolicLink()) {
    throw makeSandboxViolation(`Untrusted Git repository: ${label} must not be a symlink`)
  }
  if (!stats.isFile()) {
    throw makeSandboxViolation(`Untrusted Git repository: ${label} must be a regular file`)
  }
  const canonicalPath = resolveSandboxPathStrict(targetPath, [repoRoot], label)
  const noFollowFlag = typeof fs.constants?.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0
  const readOnlyFlag = fs.constants?.O_RDONLY ?? 0
  let fd
  try {
    fd = fs.openSync(canonicalPath, readOnlyFlag | noFollowFlag)
  } catch (err) {
    throw makeSandboxViolation(
      `Refusing to open ${label} safely (${getErrnoCode(err) ?? 'open_error'})`
    )
  }
  try {
    return fs.readFileSync(fd, 'utf8')
  } finally {
    fs.closeSync(fd)
  }
}

function assertNonSymlinkIfPresent(targetPath, repoRoot, label, requireDirectory = false) {
  let stats
  try {
    stats = fs.lstatSync(targetPath)
  } catch (err) {
    const code = getErrnoCode(err)
    if (code === 'ENOENT' || code === 'ENOTDIR') return false
    throw makeSandboxViolation(`Failed to inspect ${label}: ${code ?? 'lstat_error'}`)
  }
  if (stats.isSymbolicLink()) {
    throw makeSandboxViolation(`Untrusted Git repository: ${label} must not be a symlink`)
  }
  if (requireDirectory && !stats.isDirectory()) {
    throw makeSandboxViolation(`Untrusted Git repository: ${label} must be a regular directory`)
  }
  resolveSandboxPathStrict(targetPath, [repoRoot], label)
  return true
}

function sanitizeSyncActionResult(result) {
  const binding = {
    ...result.binding,
    ...(result.binding.branch ? { branch: redactGitSensitiveText(result.binding.branch) } : {}),
    ...(result.binding.lastCommitSummary
      ? { lastCommitSummary: redactGitSensitiveText(result.binding.lastCommitSummary) }
      : {}),
    ...(result.binding.authGuidanceText
      ? { authGuidanceText: redactGitSensitiveText(result.binding.authGuidanceText) }
      : {}),
    ...(result.binding.openPrUrl
      ? { openPrUrl: redactGitSensitiveText(result.binding.openPrUrl) }
      : {}),
    ...(Array.isArray(result.binding.pendingChangeSummary)
      ? {
          pendingChangeSummary: result.binding.pendingChangeSummary.map((line) =>
            redactGitSensitiveText(line)
          )
        }
      : {})
  }
  return {
    ...result,
    binding,
    message: redactGitSensitiveText(result.message),
    ...(result.branch ? { branch: redactGitSensitiveText(result.branch) } : {}),
    ...(result.openPrUrl ? { openPrUrl: redactGitSensitiveText(result.openPrUrl) } : {})
  }
}

async function runBinaryStrict(
  binary,
  args,
  { cwd, env, timeoutMs, rawStdout = false, maxOutputBytes = MAX_VCS_OUTPUT_BYTES }
) {
  if (!binary || binary.includes('\0') || args.some((a) => String(a).includes('\0'))) {
    throw makeSandboxViolation('Binary name and arguments must not contain NUL bytes')
  }
  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''
    let settled = false
    let timedOut = false
    let timer = null

    const finish = (res) => {
      if (settled) return
      settled = true
      if (timer) clearTimeout(timer)
      resolve({
        ...res,
        stdout: rawStdout ? res.stdout : redactGitSensitiveText(res.stdout),
        stderr: redactGitSensitiveText(res.stderr),
        ...(res.spawnErrorMessage
          ? { spawnErrorMessage: redactGitSensitiveText(res.spawnErrorMessage) }
          : {})
      })
    }

    const child = spawn(binary, [...args], {
      shell: false,
      cwd,
      env,
      stdio: ['ignore', 'pipe', 'pipe']
    })

    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        timedOut = true
        try {
          child.kill('SIGTERM')
        } catch {
          // ignore
        }
      }, timeoutMs)
    }

    child.stdout?.on('data', (chunk) => {
      if (stdout.length < maxOutputBytes) {
        stdout += String(chunk).slice(0, maxOutputBytes - stdout.length)
      }
    })
    child.stderr?.on('data', (chunk) => {
      if (stderr.length < MAX_VCS_OUTPUT_BYTES) {
        stderr += String(chunk).slice(0, MAX_VCS_OUTPUT_BYTES - stderr.length)
      }
    })
    child.on('error', (err) => {
      finish({
        exitCode: null,
        signal: null,
        stdout,
        stderr,
        spawnErrorCode: getErrnoCode(err),
        spawnErrorMessage: err.message,
        timedOut
      })
    })
    child.on('close', (code, signal) => {
      finish({ exitCode: code, signal, stdout, stderr, timedOut })
    })
  })
}

async function runGitStrict(gitBinary, args, opts) {
  return runBinaryStrict(gitBinary, [...MANDATORY_GIT_CONFIG_OVERRIDES, ...args], opts)
}

async function assertTrustedGitRepository(repoRoot, gitBinary, env, timeoutMs) {
  const dotGitPath = path.join(repoRoot, '.git')
  const hasDotGit = assertNonSymlinkIfPresent(dotGitPath, repoRoot, '.git', true)
  if (!hasDotGit) return

  assertNonSymlinkIfPresent(path.join(repoRoot, '.git', 'config'), repoRoot, '.git/config')
  assertNonSymlinkIfPresent(path.join(repoRoot, '.git', 'info'), repoRoot, '.git/info', true)

  const cfgRes = await runGitStrict(
    gitBinary,
    ['config', '--local', '--no-includes', '--list', '-z'],
    { cwd: repoRoot, env, timeoutMs, rawStdout: true }
  )
  if (cfgRes.exitCode !== 0) {
    throw makeSandboxViolation(
      `Untrusted Git repository: failed to audit local git config (${cfgRes.stderr || cfgRes.stdout || 'config_list_failed'})`
    )
  }

  if (cfgRes.stdout.length > 0) {
    const remoteUrlCounts = new Map()
    for (const entry of cfgRes.stdout.split('\0')) {
      if (!entry) continue
      const sepIdx = entry.indexOf('\n')
      const rawKey = sepIdx >= 0 ? entry.slice(0, sepIdx) : entry
      const rawValue = sepIdx >= 0 ? entry.slice(sepIdx + 1) : ''
      const lowerKey = rawKey.trim().toLowerCase()

      if (!isAllowedLocalGitConfigKey(lowerKey)) {
        throw makeSandboxViolation(
          `Untrusted Git repository: non-allowlisted local git config key "${rawKey}"`
        )
      }

      if (
        lowerKey === 'core.bare' &&
        (sepIdx < 0 || !/^(?:false|no|off|0)$/i.test(rawValue.trim()))
      ) {
        throw makeSandboxViolation('Untrusted Git repository: bare repositories ("core.bare") are forbidden')
      }

      if (REMOTE_URL_KEY_RE.test(lowerKey)) {
        const nextCount = (remoteUrlCounts.get(lowerKey) ?? 0) + 1
        remoteUrlCounts.set(lowerKey, nextCount)
        if (nextCount > 1) {
          throw makeSandboxViolation(
            `Untrusted Git repository: multi-valued "${rawKey}" is forbidden`
          )
        }
        assertAllowedGitHubHttpsRemoteUrl(rawValue, rawKey)
      }
    }
  }

  const attrFiles = [
    { filePath: path.join(repoRoot, '.gitattributes'), label: '.gitattributes' },
    { filePath: path.join(repoRoot, '.git', 'info', 'attributes'), label: '.git/info/attributes' }
  ]
  for (const attrFile of attrFiles) {
    const content = readRegularFileNoFollowUtf8(attrFile.filePath, repoRoot, attrFile.label)
    if (content === null) continue
    for (const rawLine of content.split(/\r?\n/)) {
      const trimmed = rawLine.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      if (DANGEROUS_GITATTRIBUTES_LINE_RE.test(trimmed)) {
        throw makeSandboxViolation(
          `Untrusted Git repository: ${attrFile.label} configures forbidden external filter/diff/merge driver`
        )
      }
    }
  }
}

async function readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs) {
  const cfgRes = await runGitStrict(
    gitBinary,
    ['config', '--local', '--no-includes', '--list', '-z'],
    { cwd: repoRoot, env, timeoutMs, rawStdout: true }
  )
  if (cfgRes.exitCode !== 0) {
    throw makeSandboxViolation(
      `Untrusted Git repository: failed to inspect local remote config (${cfgRes.stderr || cfgRes.stdout || 'config_list_failed'})`
    )
  }

  const originUrls = []
  if (cfgRes.stdout.length > 0) {
    for (const entry of cfgRes.stdout.split('\0')) {
      if (!entry) continue
      const sepIdx = entry.indexOf('\n')
      const rawKey = sepIdx >= 0 ? entry.slice(0, sepIdx) : entry
      const rawValue = sepIdx >= 0 ? entry.slice(sepIdx + 1) : ''
      const lowerKey = rawKey.trim().toLowerCase()
      if (/^remote\..*\.pushurl$/.test(lowerKey)) {
        throw makeSandboxViolation(
          `Untrusted Git repository: non-allowlisted local git config key "${rawKey}"`
        )
      } else if (lowerKey === 'remote.origin.url') {
        originUrls.push(rawValue.trim())
      }
    }
  }

  if (originUrls.length > 1) {
    throw makeSandboxViolation('Untrusted Git repository: multi-valued "remote.origin.url" is forbidden')
  }
  for (const url of originUrls) {
    assertAllowedGitHubHttpsRemoteUrl(url, 'remote.origin.url')
  }

  const [allUrlsRes, allPushUrlsRes] = await Promise.all([
    runGitStrict(gitBinary, ['remote', 'get-url', '--all', '--', 'origin'], {
      cwd: repoRoot,
      env,
      timeoutMs
    }),
    runGitStrict(gitBinary, ['remote', 'get-url', '--push', '--all', '--', 'origin'], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
  ])

  const resolvedUrls =
    allUrlsRes.exitCode === 0
      ? allUrlsRes.stdout.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
      : []
  if (resolvedUrls.length > 1) {
    throw makeSandboxViolation('Untrusted Git repository: multi-valued "remote.origin.url" is forbidden')
  }
  for (const url of resolvedUrls) assertAllowedGitHubHttpsRemoteUrl(url, 'remote.origin.url')

  const resolvedPushUrls =
    allPushUrlsRes.exitCode === 0
      ? allPushUrlsRes.stdout.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
      : []
  if (resolvedPushUrls.length > 1) {
    throw makeSandboxViolation('Untrusted Git repository: multi-valued "remote.origin.pushurl" is forbidden')
  }
  for (const url of resolvedPushUrls) assertAllowedGitHubHttpsRemoteUrl(url, 'remote.origin.pushurl')

  return originUrls[0] ?? resolvedPushUrls[0] ?? resolvedUrls[0]
}

function resolveAuthorizedProjectPaths(projectFilePath, allowedRoots) {
  const canonicalProjectFilePath = resolveSandboxPathStrict(
    projectFilePath,
    allowedRoots,
    'GitHub sync projectFilePath'
  )
  const projectDir = resolveSandboxPathStrict(
    path.dirname(canonicalProjectFilePath),
    allowedRoots,
    'GitHub sync project directory'
  )
  return { canonicalProjectFilePath, projectDir }
}

async function findAuthorizedRepoRoot(projectDir, allowedRoots, gitBinary, env, timeoutMs) {
  if (!fs.existsSync(projectDir)) return null
  const hasLocalDotGit = assertNonSymlinkIfPresent(
    path.join(projectDir, '.git'),
    projectDir,
    '.git',
    true
  )
  if (hasLocalDotGit) {
    await assertTrustedGitRepository(projectDir, gitBinary, env, timeoutMs)
  }
  const res = await runGitStrict(gitBinary, ['rev-parse', '--show-toplevel'], {
    cwd: projectDir,
    env,
    timeoutMs
  })
  if (res.exitCode !== 0) return null
  const rawRoot = res.stdout.trim()
  if (!rawRoot) return null
  let repoRoot
  try {
    repoRoot = resolveSandboxPathStrict(rawRoot, allowedRoots, 'Git repository root')
  } catch {
    return null
  }
  if (!hasLocalDotGit || repoRoot !== projectDir) {
    await assertTrustedGitRepository(repoRoot, gitBinary, env, timeoutMs)
  }
  return repoRoot
}

function parseGitPorcelainZ(raw) {
  if (!raw) return []
  const entries = []
  const parts = raw.split('\0')
  for (let i = 0; i < parts.length; i += 1) {
    const token = parts[i]
    if (!token || token.length < 4) continue
    const status = token.slice(0, 2)
    const filePath = token.slice(3)
    if (filePath.length > 0) entries.push({ status, path: filePath })
    if (status.includes('R') || status.includes('C')) i += 1
  }
  return entries
}

function formatPendingChangeSummary(entries) {
  return entries.map((entry) => redactGitSensitiveText(`${entry.status.trim() || '?'} ${entry.path}`))
}

async function checkGhAuthStatus(ghBinary, cwd, env, timeoutMs) {
  const res = await runBinaryStrict(ghBinary, ['auth', 'status'], { cwd, env, timeoutMs })
  if (res.exitCode === 0) return { authenticated: true, detail: res.stdout.trim() }
  const detail = redactGitSensitiveText(
    res.stderr.trim() || res.stdout.trim() || res.spawnErrorMessage || 'GitHub CLI not authenticated'
  )
  return { authenticated: false, detail }
}

async function inspectRepoGitState(repoRoot, gitBinary, env, timeoutMs) {
  const [branchRes, headShaRes, headSubjRes, remoteRes, statusRes] = await Promise.all([
    runGitStrict(gitBinary, ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['rev-parse', 'HEAD'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['log', '-1', '--format=%s'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['remote', 'get-url', '--', 'origin'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['status', '--porcelain', '-z', '--'], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true
    })
  ])

  let branch =
    branchRes.exitCode === 0 ? redactGitSensitiveText(branchRes.stdout.trim()) || undefined : undefined
  if (!branch) {
    const symRef = await runGitStrict(gitBinary, ['symbolic-ref', '--short', '--', 'HEAD'], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
    if (symRef.exitCode === 0) {
      branch = redactGitSensitiveText(symRef.stdout.trim()) || undefined
    }
  }

  const lastCommitSha =
    headShaRes.exitCode === 0 && /^[0-9a-f]{40}$/i.test(headShaRes.stdout.trim())
      ? headShaRes.stdout.trim()
      : undefined
  const lastCommitSummary =
    headSubjRes.exitCode === 0
      ? redactGitSensitiveText(headSubjRes.stdout.trim()) || undefined
      : undefined
  const originUrl = remoteRes.exitCode === 0 ? remoteRes.stdout.trim() || undefined : undefined
  const repoFullName = originUrl ? parseGitHubRepoSlugFromRemoteUrl(originUrl) : undefined
  const porcelainEntries = statusRes.exitCode === 0 ? parseGitPorcelainZ(statusRes.stdout) : []

  return { branch, lastCommitSha, lastCommitSummary, originUrl, repoFullName, porcelainEntries }
}

export async function inspectGitHubBinding(options) {
  const { projectDir } = resolveAuthorizedProjectPaths(options.projectFilePath, options.allowedRoots)
  const gitBinary = options.gitBinary ?? 'git'
  const ghBinary = options.ghBinary ?? 'gh'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)
  const nowIso = new Date().toISOString()

  const repoRoot = await findAuthorizedRepoRoot(
    projectDir,
    options.allowedRoots,
    gitBinary,
    env,
    timeoutMs
  )
  if (!repoRoot) {
    if (options.requireGitHubAuth) {
      const ghAuth = await checkGhAuthStatus(
        ghBinary,
        fs.existsSync(projectDir) ? projectDir : '/',
        env,
        timeoutMs
      )
      if (!ghAuth.authenticated) {
        return {
          status: 'auth_required',
          authGuidanceText: GITHUB_AUTH_REQUIRED_GUIDANCE,
          managedByBot: true,
          lastSyncedAtIso: nowIso
        }
      }
    }
    return {
      status: 'not_connected',
      managedByBot: true,
      lastSyncedAtIso: nowIso
    }
  }

  const gitState = await inspectRepoGitState(repoRoot, gitBinary, env, timeoutMs)
  const pendingChangeSummary = formatPendingChangeSummary(gitState.porcelainEntries)
  const needsGitHubAuth = Boolean(gitState.repoFullName) || options.requireGitHubAuth === true
  let ghAuthenticated = true
  if (needsGitHubAuth) {
    const ghAuth = await checkGhAuthStatus(ghBinary, repoRoot, env, timeoutMs)
    if (!ghAuth.authenticated) {
      ghAuthenticated = false
      return {
        status: 'auth_required',
        ...(gitState.repoFullName ? { repoFullName: gitState.repoFullName } : {}),
        ...(gitState.branch ? { branch: gitState.branch } : {}),
        ...(gitState.lastCommitSha ? { lastCommitSha: gitState.lastCommitSha } : {}),
        ...(gitState.lastCommitSummary ? { lastCommitSummary: gitState.lastCommitSummary } : {}),
        ...(pendingChangeSummary.length > 0 ? { pendingChangeSummary } : {}),
        authGuidanceText: GITHUB_AUTH_REQUIRED_GUIDANCE,
        managedByBot: true,
        lastSyncedAtIso: nowIso
      }
    }
  }

  if (
    options.fetchRemote === true &&
    ghAuthenticated &&
    gitState.originUrl &&
    gitState.branch &&
    isValidGitBranchName(gitState.branch)
  ) {
    await fetchOriginBranchBounded(
      repoRoot,
      gitState.branch,
      gitBinary,
      ghBinary,
      env,
      timeoutMs
    ).catch(() => ({ ok: false, detail: '' }))
  }

  const aheadBehind =
    gitState.branch && isValidGitBranchName(gitState.branch)
      ? await inspectAheadBehindState(
          repoRoot,
          gitState.branch,
          gitState.lastCommitSha,
          gitBinary,
          env,
          timeoutMs
        )
      : {}

  const hasDirtyOrAhead =
    pendingChangeSummary.length > 0 || (aheadBehind.aheadCount ?? 0) > 0

  return {
    status: hasDirtyOrAhead ? 'dirty_changes' : 'bound_clean',
    ...(gitState.repoFullName ? { repoFullName: gitState.repoFullName } : {}),
    ...(gitState.branch ? { branch: gitState.branch } : {}),
    ...(gitState.lastCommitSha ? { lastCommitSha: gitState.lastCommitSha } : {}),
    ...(gitState.lastCommitSummary ? { lastCommitSummary: gitState.lastCommitSummary } : {}),
    ...(pendingChangeSummary.length > 0 ? { pendingChangeSummary } : {}),
    ...(aheadBehind.remoteHeadSha
      ? {
          aheadCount: aheadBehind.aheadCount ?? 0,
          behindCount: aheadBehind.behindCount ?? 0,
          diverged: aheadBehind.diverged ?? false,
          remoteHeadSha: aheadBehind.remoteHeadSha
        }
      : {}),
    managedByBot: true,
    lastSyncedAtIso: nowIso
  }
}

function ensureGitignore(repoRoot) {
  const gitignorePath = path.join(repoRoot, '.gitignore')
  let existed = false

  try {
    const stats = fs.lstatSync(gitignorePath)
    if (stats.isSymbolicLink()) {
      throw makeSandboxViolation('Refusing to read or write symlinked .gitignore')
    }
    if (!stats.isFile()) {
      throw makeSandboxViolation('.gitignore must be a regular file inside the repository root')
    }
    existed = true
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    const code = getErrnoCode(err)
    if (code !== 'ENOENT') {
      throw makeSandboxViolation(`Failed to inspect .gitignore (${code ?? 'lstat_error'})`)
    }
  }

  const canonicalGitignorePath = resolveSandboxPathStrict(gitignorePath, [repoRoot], '.gitignore path')
  const noFollowFlag = typeof fs.constants?.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0
  const readOnlyFlag = fs.constants?.O_RDONLY ?? 0
  const writeFlags =
    (fs.constants?.O_WRONLY ?? 1) |
    (fs.constants?.O_CREAT ?? 64) |
    (fs.constants?.O_TRUNC ?? 512) |
    noFollowFlag

  let existing = ''
  if (existed) {
    let readFd
    try {
      readFd = fs.openSync(canonicalGitignorePath, readOnlyFlag | noFollowFlag)
    } catch (err) {
      throw makeSandboxViolation(
        `Refusing to read .gitignore safely (${getErrnoCode(err) ?? 'open_error'})`
      )
    }
    try {
      existing = fs.readFileSync(readFd, 'utf8')
    } finally {
      fs.closeSync(readFd)
    }
  }

  const merged = buildMergedGitignoreContent(existing)
  if (!existed || existing !== merged) {
    try {
      const preWriteStats = fs.lstatSync(canonicalGitignorePath)
      if (preWriteStats.isSymbolicLink() || !preWriteStats.isFile()) {
        throw makeSandboxViolation('Refusing to write to symlinked or non-regular .gitignore')
      }
    } catch (err) {
      if (err instanceof BridgeContractError) throw err
      if (getErrnoCode(err) !== 'ENOENT') {
        throw makeSandboxViolation(
          `Failed to verify .gitignore before write (${getErrnoCode(err) ?? 'lstat_error'})`
        )
      }
    }

    let writeFd
    try {
      writeFd = fs.openSync(canonicalGitignorePath, writeFlags, 0o644)
    } catch (err) {
      throw makeSandboxViolation(
        `Refusing to write .gitignore safely (${getErrnoCode(err) ?? 'open_error'})`
      )
    }
    try {
      fs.writeFileSync(writeFd, merged, 'utf8')
    } finally {
      fs.closeSync(writeFd)
    }
  }
  return canonicalGitignorePath
}

function toSafeRepoRelativePath(repoRoot, absFilePath) {
  const rel = path.relative(repoRoot, absFilePath).replace(/\\/g, '/')
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null
  return rel
}

function collectLightweightStagePaths(repoRoot, canonicalProjectFilePath, projectDir, includeExports) {
  const relPaths = new Set()
  const gitignorePath = path.join(repoRoot, '.gitignore')
  if (fs.existsSync(gitignorePath)) {
    const rel = toSafeRepoRelativePath(repoRoot, gitignorePath)
    if (rel) relPaths.add(rel)
  }
  if (fs.existsSync(canonicalProjectFilePath)) {
    const rel = toSafeRepoRelativePath(repoRoot, canonicalProjectFilePath)
    if (rel) relPaths.add(rel)
  }
  if (includeExports && fs.existsSync(projectDir)) {
    for (const entry of fs.readdirSync(projectDir)) {
      const ext = path.extname(entry).toLowerCase()
      if (!LIGHTWEIGHT_EXPORT_EXTENSIONS.has(ext)) continue
      const candidatePath = path.join(projectDir, entry)
      let stats
      try {
        stats = fs.lstatSync(candidatePath)
      } catch {
        continue
      }
      if (stats.isSymbolicLink() || !stats.isFile()) continue
      if (stats.size > OVS_GITHUB_MAX_MEDIA_FILE_BYTES) continue
      const rel = toSafeRepoRelativePath(repoRoot, candidatePath)
      if (rel) relPaths.add(rel)
    }
  }
  return [...relPaths].sort()
}

async function detectOversizedCommitCandidates(
  repoRoot,
  gitBinary,
  env,
  timeoutMs,
  extraRelPaths,
  includeAllUntracked = true
) {
  const candidateRelPaths = new Set(extraRelPaths)
  const [cachedRes, statusRes] = await Promise.all([
    runGitStrict(gitBinary, ['diff', '--cached', '--name-only', '-z', '--'], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true
    }),
    runGitStrict(gitBinary, ['status', '--porcelain', '-z', '--'], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true
    })
  ])

  if (cachedRes.exitCode === 0 && cachedRes.stdout.length > 0) {
    for (const rel of cachedRes.stdout.split('\0')) {
      if (rel.length > 0) candidateRelPaths.add(rel)
    }
  }
  if (statusRes.exitCode === 0 && statusRes.stdout.length > 0) {
    for (const entry of parseGitPorcelainZ(statusRes.stdout)) {
      if (!includeAllUntracked && (entry.status === '??' || entry.status === '!!')) continue
      if (!entry.status.includes('D')) candidateRelPaths.add(entry.path)
    }
  }

  const blocked = []
  for (const rel of [...candidateRelPaths].sort()) {
    const absPath = path.resolve(repoRoot, rel)
    let stats
    try {
      stats = fs.lstatSync(absPath)
    } catch {
      continue
    }
    if (stats.isFile() && stats.size > OVS_GITHUB_MAX_MEDIA_FILE_BYTES) {
      blocked.push({ path: rel, sizeBytes: stats.size })
    }
  }
  return blocked
}

async function unstageBlockedFiles(repoRoot, blockedFiles, gitBinary, env, timeoutMs) {
  const relPaths = blockedFiles.map((f) => f.path).filter(Boolean)
  if (relPaths.length === 0) return
  const resetRes = await runGitStrict(gitBinary, ['reset', '-q', 'HEAD', '--', ...relPaths], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (resetRes.exitCode !== 0) {
    await runGitStrict(
      gitBinary,
      ['rm', '--cached', '-q', '--ignore-unmatch', '--', ...relPaths],
      { cwd: repoRoot, env, timeoutMs }
    )
  }
}

async function runGitCommitStrict(repoRoot, message, gitBinary, env, timeoutMs) {
  const [nameRes, emailRes] = await Promise.all([
    runGitStrict(gitBinary, ['config', '--get', '--', 'user.name'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['config', '--get', '--', 'user.email'], { cwd: repoRoot, env, timeoutMs })
  ])
  const prefixArgs = []
  if (nameRes.exitCode !== 0 || nameRes.stdout.trim().length === 0) {
    prefixArgs.push('-c', 'user.name=Orca Video Studio Bot')
  }
  if (emailRes.exitCode !== 0 || emailRes.stdout.trim().length === 0) {
    prefixArgs.push('-c', 'user.email=bot@orca-video-studio.local')
  }
  return runGitStrict(
    gitBinary,
    [...prefixArgs, 'commit', '--no-gpg-sign', '--no-verify', `--message=${message}`],
    { cwd: repoRoot, env, timeoutMs }
  )
}

function validateStrictRequest(rawRequest) {
  if (!rawRequest || typeof rawRequest !== 'object' || Array.isArray(rawRequest)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'ovs_github_sync_action request must be a JSON object.'
    )
  }
  for (const key of Object.keys(rawRequest)) {
    if (!ALLOWED_ACTION_KEYS.has(key)) {
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Unrecognized or forbidden key "${redactGitSensitiveText(key)}" in ovs_github_sync_action request (plaintext tokens/secrets are strictly forbidden).`
      )
    }
  }
  const action = rawRequest.action
  if (typeof action !== 'string' || !VALID_ACTIONS.has(action)) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Unsupported GitHub sync action "${redactGitSensitiveText(String(action))}".`
    )
  }
  const projectFilePath = rawRequest.projectFilePath
  if (typeof projectFilePath !== 'string' || !projectFilePath.trim()) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'projectFilePath must be a non-empty string.'
    )
  }
  if (
    rawRequest.visibility !== undefined &&
    rawRequest.visibility !== 'private' &&
    rawRequest.visibility !== 'public'
  ) {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'visibility must be "private" or "public".')
  }
  if (
    rawRequest.conflictPreference !== undefined &&
    rawRequest.conflictPreference !== 'prefer_local' &&
    rawRequest.conflictPreference !== 'prefer_remote'
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'conflictPreference must be "prefer_local" or "prefer_remote".'
    )
  }
  if (
    rawRequest.keepConflictCopyTimeline !== undefined &&
    typeof rawRequest.keepConflictCopyTimeline !== 'boolean'
  ) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      'keepConflictCopyTimeline must be a boolean.'
    )
  }
  if (rawRequest.fetchRemote !== undefined && typeof rawRequest.fetchRemote !== 'boolean') {
    throw new BridgeContractError('INVARIANT_VIOLATION', 'fetchRemote must be a boolean.')
  }
  return {
    action,
    projectFilePath: projectFilePath.trim(),
    ...(typeof rawRequest.repoFullName === 'string'
      ? { repoFullName: rawRequest.repoFullName.trim() }
      : {}),
    ...(rawRequest.visibility !== undefined ? { visibility: rawRequest.visibility } : {}),
    ...(typeof rawRequest.branchName === 'string'
      ? { branchName: rawRequest.branchName.trim() }
      : {}),
    ...(typeof rawRequest.commitMessage === 'string'
      ? { commitMessage: rawRequest.commitMessage }
      : {}),
    ...(typeof rawRequest.prTitle === 'string' ? { prTitle: rawRequest.prTitle } : {}),
    ...(typeof rawRequest.prBody === 'string' ? { prBody: rawRequest.prBody } : {}),
    includeExports: rawRequest.includeExports !== false,
    ...(rawRequest.conflictPreference !== undefined
      ? { conflictPreference: rawRequest.conflictPreference }
      : {}),
    ...(rawRequest.keepConflictCopyTimeline !== undefined
      ? { keepConflictCopyTimeline: rawRequest.keepConflictCopyTimeline }
      : {}),
    ...(rawRequest.fetchRemote !== undefined ? { fetchRemote: rawRequest.fetchRemote } : {})
  }
}

async function initializeLocalBackupRepo(
  canonicalProjectFilePath,
  projectDir,
  includeExports,
  commitMessage,
  options
) {
  const gitBinary = options.gitBinary ?? 'git'
  const ghBinary = options.ghBinary ?? 'gh'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)

  if (!fs.existsSync(projectDir)) {
    fs.mkdirSync(projectDir, { recursive: true })
  }

  let repoRoot = await findAuthorizedRepoRoot(
    projectDir,
    options.allowedRoots,
    gitBinary,
    env,
    timeoutMs
  )

  if (!repoRoot) {
    let initRes = await runGitStrict(gitBinary, ['init', '-b', 'main'], {
      cwd: projectDir,
      env,
      timeoutMs
    })
    if (initRes.exitCode !== 0) {
      initRes = await runGitStrict(gitBinary, ['init'], { cwd: projectDir, env, timeoutMs })
      if (initRes.exitCode === 0) {
        await runGitStrict(gitBinary, ['symbolic-ref', '--', 'HEAD', 'refs/heads/main'], {
          cwd: projectDir,
          env,
          timeoutMs
        })
      }
    }
    if (initRes.exitCode !== 0) {
      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: false,
        action: 'init_backup',
        code: 'GIT_COMMAND_FAILED',
        binding: { ...binding, status: 'error' },
        message: `git init failed: ${initRes.stderr || initRes.spawnErrorMessage || 'unknown error'}`
      })
    }
    repoRoot = projectDir
    await assertTrustedGitRepository(repoRoot, gitBinary, env, timeoutMs)
  }

  ensureGitignore(repoRoot)

  const stagePaths = collectLightweightStagePaths(
    repoRoot,
    canonicalProjectFilePath,
    projectDir,
    includeExports
  )

  const blockedFiles = await detectOversizedCommitCandidates(
    repoRoot,
    gitBinary,
    env,
    timeoutMs,
    stagePaths
  )
  if (blockedFiles.length > 0) {
    await unstageBlockedFiles(repoRoot, blockedFiles, gitBinary, env, timeoutMs)
    const binding = await inspectGitHubBinding({
      projectFilePath: canonicalProjectFilePath,
      allowedRoots: options.allowedRoots,
      gitBinary,
      ghBinary,
      env: options.env,
      timeoutMs
    })
    return sanitizeSyncActionResult({
      ok: false,
      action: 'init_backup',
      code: 'MEDIA_BINARY_TOO_LARGE',
      binding,
      blockedFiles,
      message: `Blocked commit: ${blockedFiles.length} binary/media file(s) exceed 5 MiB (${blockedFiles.map((f) => `${f.path} (${f.sizeBytes} bytes)`).join(', ')})`
    })
  }

  if (stagePaths.length > 0) {
    const addRes = await runGitStrict(gitBinary, ['add', '--', ...stagePaths], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
    if (addRes.exitCode !== 0) {
      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: false,
        action: 'init_backup',
        code: 'GIT_COMMAND_FAILED',
        binding: { ...binding, status: 'error' },
        message: `git add failed: ${addRes.stderr || addRes.stdout || 'unknown error'}`
      })
    }
  }

  const stagedDiff = await runGitStrict(gitBinary, ['diff', '--cached', '--quiet', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (stagedDiff.exitCode !== 0) {
    const commitRes = await runGitCommitStrict(repoRoot, commitMessage, gitBinary, env, timeoutMs)
    if (commitRes.exitCode !== 0) {
      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: false,
        action: 'init_backup',
        code: 'GIT_COMMAND_FAILED',
        binding: { ...binding, status: 'error' },
        message: `git commit failed: ${commitRes.stderr || commitRes.stdout || 'unknown error'}`
      })
    }
  }

  const binding = await inspectGitHubBinding({
    projectFilePath: canonicalProjectFilePath,
    allowedRoots: options.allowedRoots,
    gitBinary,
    ghBinary,
    env: options.env,
    timeoutMs
  })

  return sanitizeSyncActionResult({
    ok: true,
    action: 'init_backup',
    binding,
    ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
    ...(binding.branch ? { branch: binding.branch } : {}),
    message: 'Initialized Git backup repository with media .gitignore guard'
  })
}

function buildGitCredentialHelperArgs(ghBinary) {
  return path.isAbsolute(ghBinary) && !/[^A-Za-z0-9_./+-]/.test(ghBinary)
    ? ['-c', `credential.https://github.com.helper=!${ghBinary} auth git-credential`]
    : []
}

function isNonFastForwardPushFailure(text) {
  return /non-fast-forward|fetch first|updates were rejected|failed to push some refs|cannot lock ref/i.test(
    text
  )
}

function writeRegularFileAtomicNoFollow(targetPath, repoRoot, content, label) {
  const canonicalPath = resolveSandboxPathStrict(targetPath, [repoRoot], label)
  try {
    const existingStats = fs.lstatSync(canonicalPath)
    if (existingStats.isSymbolicLink() || !existingStats.isFile()) {
      throw makeSandboxViolation(`Refusing atomic write to symlinked or non-regular ${label}`)
    }
    if (existingStats.nlink !== 1) {
      throw makeSandboxViolation(
        `Refusing atomic write to hardlinked ${label} (nlink=${existingStats.nlink})`
      )
    }
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    if (getErrnoCode(err) !== 'ENOENT') {
      throw makeSandboxViolation(
        `Failed to inspect ${label} before write (${getErrnoCode(err) ?? 'lstat_error'})`
      )
    }
  }

  const parentDir = path.dirname(canonicalPath)
  if (!fs.existsSync(parentDir)) {
    fs.mkdirSync(parentDir, { recursive: true })
  }
  const tmpName = `.ovs-merge-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.tmp`
  const tmpPath = path.join(parentDir, tmpName)
  const noFollowFlag = typeof fs.constants?.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0
  const exclusiveFlags =
    (fs.constants?.O_WRONLY ?? 1) |
    (fs.constants?.O_CREAT ?? 64) |
    (fs.constants?.O_EXCL ?? 128) |
    noFollowFlag

  let fd
  try {
    fd = fs.openSync(tmpPath, exclusiveFlags, 0o644)
  } catch (err) {
    throw makeSandboxViolation(
      `Refusing to create temp file for ${label} (${getErrnoCode(err) ?? 'open_error'})`
    )
  }
  try {
    fs.writeFileSync(fd, content, 'utf8')
  } finally {
    fs.closeSync(fd)
  }

  try {
    const tmpStats = fs.lstatSync(tmpPath)
    if (tmpStats.isSymbolicLink() || !tmpStats.isFile() || tmpStats.nlink !== 1) {
      throw makeSandboxViolation(`Temp file safety check failed for ${label}`)
    }
    fs.renameSync(tmpPath, canonicalPath)
  } catch (err) {
    try {
      fs.rmSync(tmpPath, { force: true })
    } catch {
      // ignore cleanup error
    }
    throw err
  }
  return canonicalPath
}

function parseGitLsTreeLongZ(stdout) {
  const entries = []
  for (const record of stdout.split('\0')) {
    if (!record) continue
    const tabIdx = record.indexOf('\t')
    if (tabIdx <= 0) {
      throw makeSandboxViolation(`Malformed git ls-tree entry: "${record}"`)
    }
    const meta = record.slice(0, tabIdx).trim()
    const relPath = record.slice(tabIdx + 1)
    const parts = meta.split(/\s+/)
    const mode = parts[0] ?? ''
    const objType = parts[1] ?? ''
    const sha = parts[2] ?? ''
    const sizeStr = parts[3] ?? '0'
    if (
      mode === '120000' ||
      mode === '160000' ||
      objType !== 'blob' ||
      (mode !== '100644' && mode !== '100755')
    ) {
      throw makeSandboxViolation(
        `Refusing unsafe Git tree entry (mode=${mode || '?'}, type=${objType || '?'}): "${relPath}"`
      )
    }
    const sizeBytes = Number.parseInt(sizeStr, 10)
    entries.push({
      mode,
      objType,
      sha,
      sizeBytes: Number.isFinite(sizeBytes) && sizeBytes >= 0 ? sizeBytes : 0,
      path: relPath
    })
  }
  return entries
}

function assertSafeRemoteTreePaths(repoRoot, paths) {
  for (const rel of paths) {
    const segments = rel.split('/')
    if (
      segments.some((seg) => {
        const lower = seg.toLowerCase()
        return lower === '.git' || lower === '.gitmodules'
      })
    ) {
      throw makeSandboxViolation(`Refusing remote tree path targeting .git or .gitmodules: "${rel}"`)
    }
  }
  assertSafeRepoRelativePaths(repoRoot, paths)
}

async function auditRemoteTreeBeforeTouch(
  repoRoot,
  remoteHeadSha,
  localHeadSha,
  gitBinary,
  env,
  timeoutMs
) {
  const remoteTreeRes = await runGitStrict(
    gitBinary,
    ['ls-tree', '-r', '-l', '-z', remoteHeadSha, '--'],
    { cwd: repoRoot, env, timeoutMs, rawStdout: true, maxOutputBytes: 8 * 1024 * 1024 }
  )
  if (remoteTreeRes.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: `Failed to inspect remote tree ${remoteHeadSha.slice(0, 7)}: ${remoteTreeRes.stderr || remoteTreeRes.stdout || 'unknown error'}`
    }
  }

  const entries = parseGitLsTreeLongZ(remoteTreeRes.stdout)
  assertSafeRemoteTreePaths(
    repoRoot,
    entries.map((e) => e.path)
  )

  for (const entry of entries) {
    const baseLower = (entry.path.split('/').pop() ?? '').toLowerCase()
    const pathLower = entry.path.toLowerCase()
    if (baseLower === '.gitattributes' || pathLower === '.git/info/attributes') {
      const attrShow = await runGitStrict(
        gitBinary,
        ['show', `${remoteHeadSha}:${entry.path}`],
        { cwd: repoRoot, env, timeoutMs, rawStdout: true }
      )
      if (attrShow.exitCode === 0) {
        for (const rawLine of attrShow.stdout.split(/\r?\n/)) {
          const trimmed = rawLine.trim()
          if (!trimmed || trimmed.startsWith('#')) continue
          if (DANGEROUS_GITATTRIBUTES_LINE_RE.test(trimmed)) {
            throw makeSandboxViolation(
              `Untrusted remote Git repository: ${entry.path} configures forbidden external filter/diff/merge driver`
            )
          }
        }
      }
    }
  }

  const localShaMap = new Map()
  if (localHeadSha) {
    const localTreeRes = await runGitStrict(
      gitBinary,
      ['ls-tree', '-r', '-l', '-z', localHeadSha, '--'],
      { cwd: repoRoot, env, timeoutMs, rawStdout: true, maxOutputBytes: 8 * 1024 * 1024 }
    )
    if (localTreeRes.exitCode === 0 && localTreeRes.stdout.length > 0) {
      for (const localEntry of parseGitLsTreeLongZ(localTreeRes.stdout)) {
        localShaMap.set(localEntry.path, localEntry.sha)
      }
    }
  }

  const blockedFiles = []
  for (const entry of entries) {
    const unchangedFromLocal = localShaMap.get(entry.path) === entry.sha
    if (!unchangedFromLocal && entry.sizeBytes > OVS_GITHUB_MAX_MEDIA_FILE_BYTES) {
      blockedFiles.push({ path: entry.path, sizeBytes: entry.sizeBytes })
    }
  }
  if (blockedFiles.length > 0) {
    return {
      ok: false,
      code: 'MEDIA_BINARY_TOO_LARGE',
      blockedFiles,
      message: `Blocked remote sync: ${blockedFiles.length} remote file(s) exceed the 5 MiB guard (${blockedFiles.map((f) => `${f.path} (${f.sizeBytes} bytes)`).join(', ')})`
    }
  }

  return { ok: true, entries, localShaMap }
}

async function fetchOriginBranchBounded(repoRoot, branch, gitBinary, ghBinary, env, timeoutMs) {
  if (!branch || !isValidGitBranchName(branch)) {
    return { ok: false, detail: 'Invalid branch name for fetch' }
  }
  const liveOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
  if (liveOriginUrl === undefined) {
    return { ok: false, detail: 'No origin remote configured' }
  }
  assertAllowedGitHubHttpsRemoteUrl(liveOriginUrl, 'remote.origin.url')

  const helperArgs = buildGitCredentialHelperArgs(ghBinary)
  const fetchRes = await runGitStrict(
    gitBinary,
    [
      ...helperArgs,
      'fetch',
      '--no-tags',
      '--quiet',
      'origin',
      '--',
      `refs/heads/${branch}:refs/remotes/origin/${branch}`
    ],
    { cwd: repoRoot, env, timeoutMs: Math.min(timeoutMs, 8000) }
  )
  if (fetchRes.exitCode !== 0) {
    return {
      ok: false,
      detail: redactGitSensitiveText(
        fetchRes.stderr || fetchRes.stdout || fetchRes.spawnErrorMessage || 'git fetch failed'
      )
    }
  }
  return { ok: true, detail: '' }
}

async function inspectAheadBehindState(
  repoRoot,
  branch,
  lastCommitSha,
  gitBinary,
  env,
  timeoutMs
) {
  if (!branch || !isValidGitBranchName(branch)) return {}
  const remoteRef = `refs/remotes/origin/${branch}`
  if (remoteRef.startsWith('-')) return {}
  const remoteRevRes = await runGitStrict(
    gitBinary,
    ['rev-parse', '--verify', '--quiet', remoteRef],
    { cwd: repoRoot, env, timeoutMs }
  )
  const remoteHeadSha =
    remoteRevRes.exitCode === 0 && /^[0-9a-f]{40}$/i.test(remoteRevRes.stdout.trim())
      ? remoteRevRes.stdout.trim()
      : undefined
  if (!remoteHeadSha) return {}

  if (!lastCommitSha) {
    return {
      aheadCount: 0,
      behindCount: 1,
      diverged: false,
      remoteHeadSha
    }
  }

  const [countRes, mergeBaseRes] = await Promise.all([
    runGitStrict(
      gitBinary,
      ['rev-list', '--left-right', '--count', `HEAD...${remoteRef}`, '--'],
      { cwd: repoRoot, env, timeoutMs }
    ),
    runGitStrict(gitBinary, ['merge-base', 'HEAD', remoteRef, '--'], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
  ])

  let aheadCount = 0
  let behindCount = 0
  if (countRes.exitCode === 0) {
    const parts = countRes.stdout.trim().split(/\s+/)
    const left = Number.parseInt(parts[0] ?? '0', 10)
    const right = Number.parseInt(parts[1] ?? '0', 10)
    aheadCount = Number.isFinite(left) && left >= 0 ? left : 0
    behindCount = Number.isFinite(right) && right >= 0 ? right : 0
  }

  const mergeBaseSha =
    mergeBaseRes.exitCode === 0 && /^[0-9a-f]{40}$/i.test(mergeBaseRes.stdout.trim())
      ? mergeBaseRes.stdout.trim()
      : undefined

  let diverged = aheadCount > 0 && behindCount > 0
  if (!mergeBaseSha && lastCommitSha !== remoteHeadSha) {
    diverged = true
    aheadCount = Math.max(aheadCount, 1)
    behindCount = Math.max(behindCount, 1)
  }

  return {
    aheadCount,
    behindCount,
    diverged,
    remoteHeadSha,
    ...(mergeBaseSha ? { mergeBaseSha } : {})
  }
}

const FORBIDDEN_PROTOTYPE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function hasForbiddenPrototypeKey(value, seen = new Set()) {
  if (value === null || typeof value !== 'object') return false
  if (seen.has(value)) return false
  seen.add(value)
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      if (hasForbiddenPrototypeKey(value[i], seen)) return true
    }
    return false
  }
  for (const forbidden of FORBIDDEN_PROTOTYPE_KEYS) {
    if (Object.prototype.hasOwnProperty.call(value, forbidden)) return true
  }
  for (const key of Object.getOwnPropertyNames(value)) {
    if (
      Object.prototype.hasOwnProperty.call(value, key) &&
      FORBIDDEN_PROTOTYPE_KEYS.has(key)
    ) {
      return true
    }
    if (hasForbiddenPrototypeKey(value[key], seen)) return true
  }
  return false
}

function parseAndValidateRemoteProjectDocument(rawText) {
  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch (err) {
    return {
      ok: false,
      code: 'INVALID_REMOTE_PROJECT',
      message: `Remote project.ovs.json is not valid JSON: ${err instanceof Error ? err.message : String(err)}`
    }
  }
  if (hasForbiddenPrototypeKey(parsed)) {
    return {
      ok: false,
      code: 'SANDBOX_VIOLATION',
      message: 'Prototype-polluting key detected in remote project.ovs.json'
    }
  }
  const safe = ProjectDocumentSchema.safeParse(parsed)
  if (!safe.success) {
    return {
      ok: false,
      code: 'INVALID_REMOTE_PROJECT',
      message: `Remote project.ovs.json failed schema validation: ${safe.error.issues[0]?.message ?? 'invalid schema'}`
    }
  }
  const inv = validateProjectInvariants(safe.data)
  if (!inv.valid) {
    return {
      ok: false,
      code: 'INVALID_REMOTE_PROJECT',
      message: `Remote project.ovs.json failed invariant validation: ${inv.issues[0]?.message ?? inv.issues[0]?.code ?? 'invalid invariants'}`
    }
  }
  return { ok: true, doc: safe.data }
}

function tryParseValidProjectDocument(rawJson) {
  try {
    const parsed = JSON.parse(rawJson)
    if (hasForbiddenPrototypeKey(parsed)) return null
    const res = ProjectDocumentSchema.safeParse(parsed)
    if (!res.success) return null
    return validateProjectInvariants(res.data).valid ? res.data : null
  } catch {
    return null
  }
}

async function runGitCommitTree2Parent(
  repoRoot,
  treeSha,
  parentLocal,
  parentRemote,
  message,
  gitBinary,
  env,
  timeoutMs
) {
  const [nameRes, emailRes] = await Promise.all([
    runGitStrict(gitBinary, ['config', '--get', '--', 'user.name'], {
      cwd: repoRoot,
      env,
      timeoutMs
    }),
    runGitStrict(gitBinary, ['config', '--get', '--', 'user.email'], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
  ])
  const authorName =
    nameRes.exitCode === 0 && nameRes.stdout.trim().length > 0
      ? nameRes.stdout.trim()
      : 'Orca Video Studio Bot'
  const authorEmail =
    emailRes.exitCode === 0 && emailRes.stdout.trim().length > 0
      ? emailRes.stdout.trim()
      : 'bot@orca-video-studio.local'
  const commitEnv = {
    ...env,
    GIT_AUTHOR_NAME: authorName,
    GIT_AUTHOR_EMAIL: authorEmail,
    GIT_COMMITTER_NAME: authorName,
    GIT_COMMITTER_EMAIL: authorEmail
  }
  const commitTreeRes = await runGitStrict(
    gitBinary,
    ['commit-tree', treeSha, '-p', parentLocal, '-p', parentRemote, '-m', message],
    { cwd: repoRoot, env: commitEnv, timeoutMs }
  )
  if (commitTreeRes.exitCode !== 0 || !/^[0-9a-f]{40}$/i.test(commitTreeRes.stdout.trim())) {
    return {
      ok: false,
      error: commitTreeRes.stderr || commitTreeRes.stdout || 'git commit-tree failed'
    }
  }
  const mergeSha = commitTreeRes.stdout.trim()
  const updateRefRes = await runGitStrict(
    gitBinary,
    ['update-ref', 'HEAD', mergeSha, parentLocal],
    { cwd: repoRoot, env, timeoutMs }
  )
  if (updateRefRes.exitCode !== 0) {
    return {
      ok: false,
      error: updateRefRes.stderr || updateRefRes.stdout || 'git update-ref failed'
    }
  }
  return { ok: true, mergeSha }
}

async function commitDirtyLightweightBeforeSync(
  repoRoot,
  canonicalProjectFilePath,
  projectDir,
  includeExports,
  commitMessage,
  gitBinary,
  env,
  timeoutMs
) {
  const statusPreRes = await runGitStrict(gitBinary, ['status', '--porcelain', '-z', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs,
    rawStdout: true
  })
  if (statusPreRes.exitCode === 0 && statusPreRes.stdout.length === 0) {
    return { ok: true, committed: false }
  }

  ensureGitignore(repoRoot)
  const stagePathSet = new Set(
    collectLightweightStagePaths(repoRoot, canonicalProjectFilePath, projectDir, includeExports)
  )
  const dirtyTrackedRes = await runGitStrict(gitBinary, ['diff', '--name-only', '-z', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs,
    rawStdout: true
  })
  if (dirtyTrackedRes.exitCode === 0 && dirtyTrackedRes.stdout.length > 0) {
    const dirtyTracked = dirtyTrackedRes.stdout.split('\0').filter(Boolean)
    assertSafeRepoRelativePaths(repoRoot, dirtyTracked)
    for (const rel of dirtyTracked) stagePathSet.add(rel)
  }
  const stagePaths = [...stagePathSet].sort()

  const blockedFiles = await detectOversizedCommitCandidates(
    repoRoot,
    gitBinary,
    env,
    timeoutMs,
    stagePaths
  )
  if (blockedFiles.length > 0) {
    await unstageBlockedFiles(repoRoot, blockedFiles, gitBinary, env, timeoutMs)
    return {
      ok: false,
      code: 'MEDIA_BINARY_TOO_LARGE',
      blockedFiles,
      message: `Blocked commit: ${blockedFiles.length} binary/media file(s) exceed 5 MiB`
    }
  }

  if (stagePaths.length > 0) {
    const addRes = await runGitStrict(gitBinary, ['add', '-A', '--', ...stagePaths], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
    if (addRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: `git add failed: ${addRes.stderr || addRes.stdout || 'unknown error'}`
      }
    }
  }

  const stagedDiff = await runGitStrict(gitBinary, ['diff', '--cached', '--quiet', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (stagedDiff.exitCode !== 0) {
    const commitRes = await runGitCommitStrict(repoRoot, commitMessage, gitBinary, env, timeoutMs)
    if (commitRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: `git commit failed: ${commitRes.stderr || commitRes.stdout || 'unknown error'}`
      }
    }
    return { ok: true, committed: true }
  }
  return { ok: true, committed: false }
}

async function preValidateRemoteBeforeTouch({
  repoRoot,
  canonicalProjectFilePath,
  localHeadSha,
  remoteHeadSha,
  mergeBaseSha,
  gitBinary,
  env,
  timeoutMs
}) {
  const auditRes = await auditRemoteTreeBeforeTouch(
    repoRoot,
    remoteHeadSha,
    localHeadSha,
    gitBinary,
    env,
    timeoutMs
  )
  if (!auditRes.ok) return auditRes

  const relProjectPath = toSafeRepoRelativePath(repoRoot, canonicalProjectFilePath)
  const readObjectText = async (sha, relPath) => {
    const res = await runGitStrict(gitBinary, ['show', `${sha}:${relPath}`], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true,
      maxOutputBytes: 16 * 1024 * 1024
    })
    return res.exitCode === 0 ? res.stdout : null
  }

  let remoteRaw = null
  let remoteDoc = null
  let baseRaw = null

  if (relProjectPath) {
    const [fetchedRemoteRaw, fetchedBaseRaw] = await Promise.all([
      readObjectText(remoteHeadSha, relProjectPath),
      mergeBaseSha ? readObjectText(mergeBaseSha, relProjectPath) : Promise.resolve(null)
    ])
    remoteRaw = fetchedRemoteRaw
    baseRaw = fetchedBaseRaw

    if (remoteRaw === null) {
      if (auditRes.entries.some((e) => e.path === relProjectPath)) {
        return {
          ok: false,
          code: 'GIT_COMMAND_FAILED',
          message: `Failed to read remote ${relProjectPath} from ${remoteHeadSha.slice(0, 7)}`
        }
      }
    } else {
      const validated = parseAndValidateRemoteProjectDocument(remoteRaw)
      if (!validated.ok) return validated
      remoteDoc = validated.doc
    }

    if (baseRaw !== null) {
      try {
        const parsedBase = JSON.parse(baseRaw)
        if (hasForbiddenPrototypeKey(parsedBase)) {
          return {
            ok: false,
            code: 'SANDBOX_VIOLATION',
            message: 'Prototype-polluting key detected in merge-base project.ovs.json'
          }
        }
      } catch {
        // Unparseable merge-base falls back to 2-way merge safely.
      }
    }
  }

  return {
    ok: true,
    entries: auditRes.entries,
    localShaMap: auditRes.localShaMap,
    relProjectPath,
    remoteRaw,
    remoteDoc,
    baseRaw
  }
}

async function reconcileRemoteWithSmartMerge({
  repoRoot,
  canonicalProjectFilePath,
  localHeadSha,
  remoteHeadSha,
  mergeBaseSha,
  aheadCount,
  behindCount,
  diverged,
  conflictPreference,
  keepConflictCopyTimeline,
  gitBinary,
  env,
  timeoutMs
}) {
  const preCheck = await preValidateRemoteBeforeTouch({
    repoRoot,
    canonicalProjectFilePath,
    localHeadSha,
    remoteHeadSha,
    ...(mergeBaseSha ? { mergeBaseSha } : {}),
    gitBinary,
    env,
    timeoutMs
  })
  if (!preCheck.ok) return preCheck

  if (aheadCount === 0 && behindCount > 0 && !diverged) {
    const ffRes = await runGitStrict(gitBinary, ['merge', '--ff-only', '--', remoteHeadSha], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
    if (ffRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: `git merge --ff-only failed: ${ffRes.stderr || ffRes.stdout || 'unknown error'}`
      }
    }
    const rawDisk = readRegularFileNoFollowUtf8(
      canonicalProjectFilePath,
      repoRoot,
      'pulled project file'
    )
    const mergedProject = rawDisk ? tryParseValidProjectDocument(rawDisk) : null
    return {
      ok: true,
      ...(mergedProject ? { mergedProject } : {}),
      smartMergeSummary: '已拉取云端最新工程版本。',
      mergeCommitCreated: false
    }
  }

  const { relProjectPath, remoteDoc, baseRaw } = preCheck
  const readObjectText = async (sha, relPath) => {
    const res = await runGitStrict(gitBinary, ['show', `${sha}:${relPath}`], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true,
      maxOutputBytes: 16 * 1024 * 1024
    })
    return res.exitCode === 0 ? res.stdout : null
  }

  let mergedProject
  let smartMergeSummary = '已智能合并云端与本机版本树。'

  if (relProjectPath) {
    const localRaw = await readObjectText(localHeadSha, relProjectPath)
    const diskRaw = readRegularFileNoFollowUtf8(
      canonicalProjectFilePath,
      repoRoot,
      'local project file'
    )
    const localDoc =
      (localRaw ? tryParseValidProjectDocument(localRaw) : null) ??
      (diskRaw ? tryParseValidProjectDocument(diskRaw) : null)
    const baseDoc = baseRaw !== null ? tryParseValidProjectDocument(baseRaw) : null

    if (localDoc && remoteDoc) {
      const mergeRes = smartMergeProjectDocuments({
        base: baseDoc,
        local: localDoc,
        remote: remoteDoc,
        prefer: conflictPreference,
        importConflictingRemoteTimelinesAsCopy: Boolean(keepConflictCopyTimeline),
        nowIso: new Date().toISOString()
      })
      mergedProject = mergeRes.merged
      smartMergeSummary = mergeRes.summaryZh
      writeRegularFileAtomicNoFollow(
        canonicalProjectFilePath,
        repoRoot,
        `${JSON.stringify(mergeRes.merged, null, 2)}\n`,
        'smart-merged project file'
      )
    } else if (localDoc) {
      mergedProject = localDoc
      smartMergeSummary = '已保留本机工程并将云端历史接入版本树。'
    } else if (remoteDoc) {
      mergedProject = remoteDoc
      smartMergeSummary = '已导入云端工程并保留本机版本历史。'
      writeRegularFileAtomicNoFollow(
        canonicalProjectFilePath,
        repoRoot,
        `${JSON.stringify(remoteDoc, null, 2)}\n`,
        'remote project file'
      )
    }
  }

  const pathsToStage = new Set()
  if (relProjectPath && fs.existsSync(canonicalProjectFilePath)) {
    pathsToStage.add(relProjectPath)
  }
  const newRemotePaths = []
  for (const entry of preCheck.entries) {
    if (entry.path === relProjectPath || entry.path === '.gitignore') continue
    if (!preCheck.localShaMap.has(entry.path)) {
      const absTarget = path.resolve(repoRoot, entry.path)
      if (!fs.existsSync(absTarget)) {
        newRemotePaths.push(entry.path)
      }
    }
  }
  if (newRemotePaths.length > 0) {
    const checkoutRes = await runGitStrict(
      gitBinary,
      ['checkout', remoteHeadSha, '--', ...newRemotePaths],
      { cwd: repoRoot, env, timeoutMs }
    )
    if (checkoutRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: `Failed to materialize remote files: ${checkoutRes.stderr || checkoutRes.stdout || 'unknown error'}`
      }
    }
    for (const p of newRemotePaths) pathsToStage.add(p)
  }

  const remoteGitignoreEntry = preCheck.entries.find((e) => e.path === '.gitignore')
  if (remoteGitignoreEntry) {
    const remoteGiRaw = await readObjectText(remoteHeadSha, '.gitignore')
    const gitignorePath = ensureGitignore(repoRoot)
    const localGiRaw = readRegularFileNoFollowUtf8(gitignorePath, repoRoot, '.gitignore') ?? ''
    if (remoteGiRaw) {
      const combinedGi = buildMergedGitignoreContent(`${localGiRaw}\n${remoteGiRaw}`)
      if (combinedGi !== localGiRaw) {
        writeRegularFileAtomicNoFollow(gitignorePath, repoRoot, combinedGi, '.gitignore')
      }
    }
  } else {
    ensureGitignore(repoRoot)
  }
  if (fs.existsSync(path.join(repoRoot, '.gitignore'))) {
    pathsToStage.add('.gitignore')
  }

  if (pathsToStage.size > 0) {
    const addRes = await runGitStrict(
      gitBinary,
      ['add', '--', ...[...pathsToStage].sort()],
      { cwd: repoRoot, env, timeoutMs }
    )
    if (addRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: `git add failed after smart merge: ${addRes.stderr || addRes.stdout || 'unknown error'}`
      }
    }
  }

  const writeTreeRes = await runGitStrict(gitBinary, ['write-tree'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (writeTreeRes.exitCode !== 0 || !/^[0-9a-f]{40}$/i.test(writeTreeRes.stdout.trim())) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: `git write-tree failed: ${writeTreeRes.stderr || writeTreeRes.stdout || 'unknown error'}`
    }
  }

  const mergeRes = await runGitCommitTree2Parent(
    repoRoot,
    writeTreeRes.stdout.trim(),
    localHeadSha,
    remoteHeadSha,
    `merge(ovs): 智能合并云端更新 (${smartMergeSummary})`,
    gitBinary,
    env,
    timeoutMs
  )
  if (!mergeRes.ok) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: mergeRes.error ?? 'Failed to record 2-parent merge commit'
    }
  }

  return {
    ok: true,
    ...(mergedProject ? { mergedProject } : {}),
    smartMergeSummary,
    mergeCommitCreated: true
  }
}

async function pushCurrentBranchStrict(repoRoot, branchName, gitBinary, ghBinary, env, timeoutMs) {
  if (!branchName || !isValidGitBranchName(branchName)) {
    return {
      pushed: false,
      errorCode: 'GIT_COMMAND_FAILED',
      errorMessage: `Invalid branch name for push: "${branchName}"`
    }
  }
  const liveOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
  if (liveOriginUrl === undefined) {
    return { pushed: false, skippedNoOrigin: true }
  }
  assertAllowedGitHubHttpsRemoteUrl(liveOriginUrl, 'remote.origin.url')

  const headCheck = await runGitStrict(gitBinary, ['rev-parse', '--verify', '--quiet', 'HEAD'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (headCheck.exitCode !== 0) {
    return { pushed: false, skippedNoCommits: true }
  }

  const helperArgs = buildGitCredentialHelperArgs(ghBinary)
  const pushRes = await runGitStrict(
    gitBinary,
    [...helperArgs, 'push', '-u', 'origin', '--', branchName],
    { cwd: repoRoot, env, timeoutMs }
  )
  if (pushRes.exitCode !== 0) {
    const rawErr = `${pushRes.stderr || ''}\n${pushRes.stdout || ''}`.trim()
    if (isNonFastForwardPushFailure(rawErr)) {
      return {
        pushed: false,
        errorCode: 'REMOTE_CONFLICT',
        errorMessage:
          '远程仓库已有冲突提交，已安全中止推送（严禁 force-push）。请先拉取合并远端更新，或新建变体分支后再推送。'
      }
    }
    return {
      pushed: false,
      errorCode: 'GIT_COMMAND_FAILED',
      errorMessage: `git push failed: ${pushRes.stderr || pushRes.stdout || pushRes.spawnErrorMessage || 'unknown error'}`
    }
  }
  return { pushed: true }
}

async function tryAutoSmartMergeAndPush({
  repoRoot,
  canonicalProjectFilePath,
  currentBranch,
  conflictPreference,
  keepConflictCopyTimeline,
  gitBinary,
  ghBinary,
  env,
  timeoutMs
}) {
  const fetchRes = await fetchOriginBranchBounded(
    repoRoot,
    currentBranch,
    gitBinary,
    ghBinary,
    env,
    timeoutMs
  )
  if (!fetchRes.ok) return { handled: false }

  const headRes = await runGitStrict(gitBinary, ['rev-parse', '--verify', '--quiet', 'HEAD'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  const localHeadSha = headRes.exitCode === 0 ? headRes.stdout.trim() : undefined
  const ab = await inspectAheadBehindState(
    repoRoot,
    currentBranch,
    localHeadSha,
    gitBinary,
    env,
    timeoutMs
  )
  if (!ab.remoteHeadSha || !localHeadSha || ab.remoteHeadSha === localHeadSha) {
    return { handled: false }
  }

  const reconcileRes = await reconcileRemoteWithSmartMerge({
    repoRoot,
    canonicalProjectFilePath,
    localHeadSha,
    remoteHeadSha: ab.remoteHeadSha,
    ...(ab.mergeBaseSha ? { mergeBaseSha: ab.mergeBaseSha } : {}),
    aheadCount: ab.aheadCount ?? 1,
    behindCount: ab.behindCount ?? 1,
    diverged: Boolean(ab.diverged || ((ab.aheadCount ?? 0) > 0 && (ab.behindCount ?? 0) > 0)),
    conflictPreference,
    keepConflictCopyTimeline,
    gitBinary,
    env,
    timeoutMs
  })
  if (!reconcileRes.ok) {
    return {
      handled: true,
      ok: false,
      code: reconcileRes.code,
      ...(reconcileRes.blockedFiles ? { blockedFiles: reconcileRes.blockedFiles } : {}),
      message: reconcileRes.message
    }
  }
  const retryPush = await pushCurrentBranchStrict(
    repoRoot,
    currentBranch,
    gitBinary,
    ghBinary,
    env,
    timeoutMs
  )
  if (retryPush.errorCode) {
    return {
      handled: true,
      ok: false,
      code: retryPush.errorCode,
      message: retryPush.errorMessage ?? 'git push failed after smart merge'
    }
  }
  return {
    handled: true,
    ok: true,
    ...(reconcileRes.mergedProject ? { mergedProject: reconcileRes.mergedProject } : {}),
    smartMergeSummary: reconcileRes.smartMergeSummary
  }
}

export async function executeGitHubSyncAction(rawRequest, options) {
  const request = validateStrictRequest(rawRequest)
  const { canonicalProjectFilePath, projectDir } = resolveAuthorizedProjectPaths(
    request.projectFilePath,
    options.allowedRoots
  )

  const gitBinary = options.gitBinary ?? 'git'
  const ghBinary = options.ghBinary ?? 'gh'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)

  if (request.action === 'inspect_binding') {
    const binding = await inspectGitHubBinding({
      projectFilePath: canonicalProjectFilePath,
      allowedRoots: options.allowedRoots,
      gitBinary,
      ghBinary,
      env: options.env,
      fetchRemote: Boolean(request.fetchRemote),
      timeoutMs
    })
    return sanitizeSyncActionResult({
      ok: true,
      action: 'inspect_binding',
      binding,
      ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
      ...(binding.branch ? { branch: binding.branch } : {}),
      message: `Inspected GitHub binding status: ${binding.status}`
    })
  }

  switch (request.action) {
    case 'init_backup': {
      const msg = request.commitMessage ?? 'chore(ovs): initialize project backup'
      if (!isValidGitCommitMessage(msg)) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'init_backup',
          code: 'INVALID_COMMIT_MESSAGE',
          binding,
          message: 'Commit message must be non-empty and contain no NUL bytes'
        })
      }
      return initializeLocalBackupRepo(
        canonicalProjectFilePath,
        projectDir,
        request.includeExports,
        msg.trim(),
        options
      )
    }

    case 'connect_repo': {
      if (request.repoFullName !== undefined && !isValidGitHubRepoSlug(request.repoFullName)) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'connect_repo',
          code: 'INVALID_REPO_SLUG',
          binding,
          message: `Invalid GitHub repository slug "${request.repoFullName}"`
        })
      }

      const ghAuth = await checkGhAuthStatus(
        ghBinary,
        fs.existsSync(projectDir) ? projectDir : '/',
        env,
        timeoutMs
      )
      if (!ghAuth.authenticated) {
        return sanitizeSyncActionResult({
          ok: false,
          action: 'connect_repo',
          code: 'AUTH_REQUIRED',
          binding: {
            status: 'auth_required',
            ...(request.repoFullName ? { repoFullName: request.repoFullName } : {}),
            authGuidanceText: GITHUB_AUTH_REQUIRED_GUIDANCE,
            managedByBot: true,
            lastSyncedAtIso: new Date().toISOString()
          },
          message: `${GITHUB_AUTH_REQUIRED_GUIDANCE}${ghAuth.detail ? ` (${ghAuth.detail})` : ''}`
        })
      }

      const initResult = await initializeLocalBackupRepo(
        canonicalProjectFilePath,
        projectDir,
        request.includeExports,
        request.commitMessage?.trim() || 'chore(ovs): initialize project backup',
        options
      )
      if (!initResult.ok) return sanitizeSyncActionResult({ ...initResult, action: 'connect_repo' })

      const repoRoot = await findAuthorizedRepoRoot(
        projectDir,
        options.allowedRoots,
        gitBinary,
        env,
        timeoutMs
      )
      if (!repoRoot) {
        return sanitizeSyncActionResult({
          ok: false,
          action: 'connect_repo',
          code: 'NOT_A_GIT_REPO',
          binding: initResult.binding,
          message: 'Failed to resolve initialized Git repository root'
        })
      }

      const shouldPush = options.allowNetworkPush === true
      let connectMergedProject
      let connectSmartMergeSummary
      if (request.repoFullName) {
        const remoteUrl = assertAllowedGitHubHttpsRemoteUrl(
          `https://github.com/${request.repoFullName}.git`,
          'configured origin remote'
        )
        const existingRemote = await runGitStrict(gitBinary, ['remote', 'get-url', '--', 'origin'], {
          cwd: repoRoot,
          env,
          timeoutMs
        })
        const remoteRes =
          existingRemote.exitCode === 0
            ? await runGitStrict(gitBinary, ['remote', 'set-url', '--', 'origin', remoteUrl], {
                cwd: repoRoot,
                env,
                timeoutMs
              })
            : await runGitStrict(gitBinary, ['remote', 'add', '--', 'origin', remoteUrl], {
                cwd: repoRoot,
                env,
                timeoutMs
              })

        if (remoteRes.exitCode !== 0) {
          return sanitizeSyncActionResult({
            ok: false,
            action: 'connect_repo',
            code: 'GIT_COMMAND_FAILED',
            binding: { ...initResult.binding, status: 'error' },
            message: `Failed to configure origin remote: ${remoteRes.stderr || remoteRes.stdout || 'unknown error'}`
          })
        }

        if (shouldPush) {
          const branchRes = await runGitStrict(gitBinary, ['rev-parse', '--abbrev-ref', 'HEAD'], {
            cwd: repoRoot,
            env,
            timeoutMs
          })
          const currentBranch = branchRes.stdout.trim()
          if (currentBranch && isValidGitBranchName(currentBranch)) {
            const pushResult = await pushCurrentBranchStrict(
              repoRoot,
              currentBranch,
              gitBinary,
              ghBinary,
              env,
              timeoutMs
            )
            if (pushResult.errorCode === 'REMOTE_CONFLICT') {
              const autoMerge = await tryAutoSmartMergeAndPush({
                repoRoot,
                canonicalProjectFilePath,
                currentBranch,
                conflictPreference: request.conflictPreference ?? 'prefer_local',
                keepConflictCopyTimeline: Boolean(request.keepConflictCopyTimeline),
                gitBinary,
                ghBinary,
                env,
                timeoutMs
              })
              if (autoMerge.handled) {
                if (!autoMerge.ok) {
                  const errBinding = await inspectGitHubBinding({
                    projectFilePath: canonicalProjectFilePath,
                    allowedRoots: options.allowedRoots,
                    gitBinary,
                    ghBinary,
                    env: options.env,
                    timeoutMs
                  })
                  return sanitizeSyncActionResult({
                    ok: false,
                    action: 'connect_repo',
                    code: autoMerge.code,
                    binding:
                      autoMerge.code === 'MEDIA_BINARY_TOO_LARGE'
                        ? errBinding
                        : { ...errBinding, status: 'error' },
                    ...(autoMerge.blockedFiles ? { blockedFiles: autoMerge.blockedFiles } : {}),
                    ...(errBinding.lastCommitSha ? { commitSha: errBinding.lastCommitSha } : {}),
                    ...(errBinding.branch ? { branch: errBinding.branch } : {}),
                    message: autoMerge.message
                  })
                }
                connectMergedProject = autoMerge.mergedProject
                connectSmartMergeSummary = autoMerge.smartMergeSummary
              } else {
                const errBinding = await inspectGitHubBinding({
                  projectFilePath: canonicalProjectFilePath,
                  allowedRoots: options.allowedRoots,
                  gitBinary,
                  ghBinary,
                  env: options.env,
                  timeoutMs
                })
                return sanitizeSyncActionResult({
                  ok: false,
                  action: 'connect_repo',
                  code: pushResult.errorCode,
                  binding: { ...errBinding, status: 'error' },
                  ...(errBinding.lastCommitSha ? { commitSha: errBinding.lastCommitSha } : {}),
                  ...(errBinding.branch ? { branch: errBinding.branch } : {}),
                  message: pushResult.errorMessage ?? 'git push failed'
                })
              }
            } else if (pushResult.errorCode) {
              const errBinding = await inspectGitHubBinding({
                projectFilePath: canonicalProjectFilePath,
                allowedRoots: options.allowedRoots,
                gitBinary,
                ghBinary,
                env: options.env,
                timeoutMs
              })
              return sanitizeSyncActionResult({
                ok: false,
                action: 'connect_repo',
                code: pushResult.errorCode,
                binding: { ...errBinding, status: 'error' },
                ...(errBinding.lastCommitSha ? { commitSha: errBinding.lastCommitSha } : {}),
                ...(errBinding.branch ? { branch: errBinding.branch } : {}),
                message: pushResult.errorMessage ?? 'git push failed'
              })
            }
          }
        }
      }

      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: true,
        action: 'connect_repo',
        binding,
        ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
        ...(binding.branch ? { branch: binding.branch } : {}),
        ...(connectMergedProject ? { mergedProject: connectMergedProject } : {}),
        ...(connectSmartMergeSummary ? { smartMergeSummary: connectSmartMergeSummary } : {}),
        message: request.repoFullName
          ? `Connected project repository to GitHub (${request.repoFullName})`
          : 'Connected local project repository'
      })
    }

    case 'commit_version': {
      const msg = request.commitMessage ?? 'chore(ovs): save project version'
      if (!isValidGitCommitMessage(msg)) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'commit_version',
          code: 'INVALID_COMMIT_MESSAGE',
          binding,
          message: 'Commit message must be non-empty and contain no NUL bytes'
        })
      }

      const repoRoot = await findAuthorizedRepoRoot(
        projectDir,
        options.allowedRoots,
        gitBinary,
        env,
        timeoutMs
      )
      if (!repoRoot) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'commit_version',
          code: 'NOT_A_GIT_REPO',
          binding,
          message: 'Project directory is not initialized as a Git repository; run init_backup first'
        })
      }

      const shouldPush = options.allowNetworkPush === true
      if (shouldPush) {
        const preflightOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
        if (preflightOriginUrl !== undefined) {
          assertAllowedGitHubHttpsRemoteUrl(preflightOriginUrl, 'remote.origin.url')
        }
      }

      ensureGitignore(repoRoot)

      const stagePaths = collectLightweightStagePaths(
        repoRoot,
        canonicalProjectFilePath,
        projectDir,
        request.includeExports
      )

      const blockedFiles = await detectOversizedCommitCandidates(
        repoRoot,
        gitBinary,
        env,
        timeoutMs,
        stagePaths
      )
      if (blockedFiles.length > 0) {
        await unstageBlockedFiles(repoRoot, blockedFiles, gitBinary, env, timeoutMs)
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'commit_version',
          code: 'MEDIA_BINARY_TOO_LARGE',
          binding,
          blockedFiles,
          message: `Blocked commit: ${blockedFiles.length} binary/media file(s) exceed 5 MiB (${blockedFiles.map((f) => `${f.path} (${f.sizeBytes} bytes)`).join(', ')})`
        })
      }

      if (stagePaths.length > 0) {
        const addRes = await runGitStrict(gitBinary, ['add', '--', ...stagePaths], {
          cwd: repoRoot,
          env,
          timeoutMs
        })
        if (addRes.exitCode !== 0) {
          const binding = await inspectGitHubBinding({
            projectFilePath: canonicalProjectFilePath,
            allowedRoots: options.allowedRoots,
            gitBinary,
            ghBinary,
            env: options.env,
            timeoutMs
          })
          return sanitizeSyncActionResult({
            ok: false,
            action: 'commit_version',
            code: 'GIT_COMMAND_FAILED',
            binding: { ...binding, status: 'error' },
            message: `git add failed: ${addRes.stderr || addRes.stdout || 'unknown error'}`
          })
        }
      }

      const stagedDiff = await runGitStrict(gitBinary, ['diff', '--cached', '--quiet', '--'], {
        cwd: repoRoot,
        env,
        timeoutMs
      })
      let committedLocally = false
      if (stagedDiff.exitCode !== 0) {
        const commitRes = await runGitCommitStrict(repoRoot, msg.trim(), gitBinary, env, timeoutMs)
        if (commitRes.exitCode !== 0) {
          const binding = await inspectGitHubBinding({
            projectFilePath: canonicalProjectFilePath,
            allowedRoots: options.allowedRoots,
            gitBinary,
            ghBinary,
            env: options.env,
            timeoutMs
          })
          return sanitizeSyncActionResult({
            ok: false,
            action: 'commit_version',
            code: 'GIT_COMMAND_FAILED',
            binding: { ...binding, status: 'error' },
            message: `git commit failed: ${commitRes.stderr || commitRes.stdout || 'unknown error'}`
          })
        }
        committedLocally = true
      } else if (!shouldPush) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'commit_version',
          code: 'NOTHING_TO_COMMIT',
          binding,
          ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
          ...(binding.branch ? { branch: binding.branch } : {}),
          message: 'No staged lightweight project changes to commit'
        })
      }

      let autoMergedProject
      let autoSmartMergeSummary
      if (shouldPush) {
        const liveOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
        if (liveOriginUrl !== undefined) {
          assertAllowedGitHubHttpsRemoteUrl(liveOriginUrl, 'remote.origin.url')
          const branchRes = await runGitStrict(gitBinary, ['rev-parse', '--abbrev-ref', 'HEAD'], {
            cwd: repoRoot,
            env,
            timeoutMs
          })
          const currentBranch = branchRes.stdout.trim()
          let hasAheadOrRemoteWork = committedLocally
          if (!hasAheadOrRemoteWork && currentBranch && isValidGitBranchName(currentBranch)) {
            const headShaRes = await runGitStrict(
              gitBinary,
              ['rev-parse', '--verify', '--quiet', 'HEAD'],
              { cwd: repoRoot, env, timeoutMs }
            )
            const ab = await inspectAheadBehindState(
              repoRoot,
              currentBranch,
              headShaRes.exitCode === 0 ? headShaRes.stdout.trim() : undefined,
              gitBinary,
              env,
              timeoutMs
            )
            hasAheadOrRemoteWork =
              (ab.aheadCount ?? 0) > 0 || (ab.behindCount ?? 0) > 0 || Boolean(ab.diverged)
          }
          if (!hasAheadOrRemoteWork && !committedLocally) {
            const binding = await inspectGitHubBinding({
              projectFilePath: canonicalProjectFilePath,
              allowedRoots: options.allowedRoots,
              gitBinary,
              ghBinary,
              env: options.env,
              timeoutMs
            })
            return sanitizeSyncActionResult({
              ok: false,
              action: 'commit_version',
              code: 'NOTHING_TO_COMMIT',
              binding,
              ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
              ...(binding.branch ? { branch: binding.branch } : {}),
              message: 'No staged lightweight project changes to commit'
            })
          }
          if (currentBranch && isValidGitBranchName(currentBranch)) {
            const pushResult = await pushCurrentBranchStrict(
              repoRoot,
              currentBranch,
              gitBinary,
              ghBinary,
              env,
              timeoutMs
            )
            if (pushResult.errorCode === 'REMOTE_CONFLICT') {
              const autoMerge = await tryAutoSmartMergeAndPush({
                repoRoot,
                canonicalProjectFilePath,
                currentBranch,
                conflictPreference: request.conflictPreference ?? 'prefer_local',
                keepConflictCopyTimeline: Boolean(request.keepConflictCopyTimeline),
                gitBinary,
                ghBinary,
                env,
                timeoutMs
              })
              if (autoMerge.handled) {
                if (!autoMerge.ok) {
                  const binding = await inspectGitHubBinding({
                    projectFilePath: canonicalProjectFilePath,
                    allowedRoots: options.allowedRoots,
                    gitBinary,
                    ghBinary,
                    env: options.env,
                    timeoutMs
                  })
                  return sanitizeSyncActionResult({
                    ok: false,
                    action: 'commit_version',
                    code: autoMerge.code,
                    binding:
                      autoMerge.code === 'MEDIA_BINARY_TOO_LARGE'
                        ? binding
                        : { ...binding, status: 'error' },
                    ...(autoMerge.blockedFiles ? { blockedFiles: autoMerge.blockedFiles } : {}),
                    ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
                    ...(binding.branch ? { branch: binding.branch } : {}),
                    message: autoMerge.message
                  })
                }
                autoMergedProject = autoMerge.mergedProject
                autoSmartMergeSummary = autoMerge.smartMergeSummary
              } else {
                const binding = await inspectGitHubBinding({
                  projectFilePath: canonicalProjectFilePath,
                  allowedRoots: options.allowedRoots,
                  gitBinary,
                  ghBinary,
                  env: options.env,
                  timeoutMs
                })
                return sanitizeSyncActionResult({
                  ok: false,
                  action: 'commit_version',
                  code: pushResult.errorCode,
                  binding: { ...binding, status: 'error' },
                  ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
                  ...(binding.branch ? { branch: binding.branch } : {}),
                  message: pushResult.errorMessage
                })
              }
            } else if (pushResult.errorCode) {
              const binding = await inspectGitHubBinding({
                projectFilePath: canonicalProjectFilePath,
                allowedRoots: options.allowedRoots,
                gitBinary,
                ghBinary,
                env: options.env,
                timeoutMs
              })
              return sanitizeSyncActionResult({
                ok: false,
                action: 'commit_version',
                code: pushResult.errorCode,
                binding: { ...binding, status: 'error' },
                ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
                ...(binding.branch ? { branch: binding.branch } : {}),
                message: `Committed locally (${binding.lastCommitSha ?? 'HEAD'}) but ${pushResult.errorMessage ?? 'git push failed'}`
              })
            }
          }
        } else if (!committedLocally) {
          const binding = await inspectGitHubBinding({
            projectFilePath: canonicalProjectFilePath,
            allowedRoots: options.allowedRoots,
            gitBinary,
            ghBinary,
            env: options.env,
            timeoutMs
          })
          return sanitizeSyncActionResult({
            ok: false,
            action: 'commit_version',
            code: 'NOTHING_TO_COMMIT',
            binding,
            ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
            ...(binding.branch ? { branch: binding.branch } : {}),
            message: 'No staged lightweight project changes to commit'
          })
        }
      }

      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: true,
        action: 'commit_version',
        binding,
        ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
        ...(binding.branch ? { branch: binding.branch } : {}),
        ...(autoMergedProject ? { mergedProject: autoMergedProject } : {}),
        ...(autoSmartMergeSummary ? { smartMergeSummary: autoSmartMergeSummary } : {}),
        message: autoSmartMergeSummary
          ? `${autoSmartMergeSummary} (${binding.lastCommitSha?.slice(0, 7) ?? ''})`
          : `Committed version ${binding.lastCommitSha ?? ''} (${msg.trim()})`
      })
    }

    case 'pull_remote':
    case 'sync_smart': {
      const isSyncSmart = request.action === 'sync_smart'
      const shouldPush = options.allowNetworkPush === true
      const repoRoot = await findAuthorizedRepoRoot(
        projectDir,
        options.allowedRoots,
        gitBinary,
        env,
        timeoutMs
      )
      if (!repoRoot) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: 'NOT_A_GIT_REPO',
          binding,
          message: 'Project directory is not initialized as a Git repository; run init_backup first'
        })
      }

      const liveOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
      if (liveOriginUrl === undefined) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: 'GIT_COMMAND_FAILED',
          binding: { ...binding, status: 'error' },
          message: '尚未绑定 GitHub 远程仓库，请先关联远程仓库后再拉取或同步。'
        })
      }
      assertAllowedGitHubHttpsRemoteUrl(liveOriginUrl, 'remote.origin.url')

      const ghAuth = await checkGhAuthStatus(ghBinary, repoRoot, env, timeoutMs)
      if (!ghAuth.authenticated) {
        const baseBinding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          requireGitHubAuth: true,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: 'AUTH_REQUIRED',
          binding: {
            ...baseBinding,
            status: 'auth_required',
            authGuidanceText: GITHUB_AUTH_REQUIRED_GUIDANCE,
            managedByBot: true,
            lastSyncedAtIso: new Date().toISOString()
          },
          message: `${GITHUB_AUTH_REQUIRED_GUIDANCE}${ghAuth.detail ? ` (${ghAuth.detail})` : ''}`
        })
      }

      let gitState = await inspectRepoGitState(repoRoot, gitBinary, env, timeoutMs)
      const currentBranch = gitState.branch ?? 'main'
      if (!isValidGitBranchName(currentBranch)) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: 'INVALID_BRANCH_NAME',
          binding: { ...binding, status: 'error' },
          message: `Invalid current branch "${currentBranch}"`
        })
      }

      const fetchRes = await fetchOriginBranchBounded(
        repoRoot,
        currentBranch,
        gitBinary,
        ghBinary,
        env,
        timeoutMs
      )
      let ab = await inspectAheadBehindState(
        repoRoot,
        currentBranch,
        gitState.lastCommitSha,
        gitBinary,
        env,
        timeoutMs
      )

      if (!ab.remoteHeadSha && !fetchRes.ok && !isSyncSmart) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: 'GIT_COMMAND_FAILED',
          binding: { ...binding, status: 'error' },
          message: `拉取云端更新失败：${fetchRes.detail || 'remote branch unavailable'}`
        })
      }

      if (ab.remoteHeadSha && ((ab.behindCount ?? 0) > 0 || Boolean(ab.diverged))) {
        const preAudit = await preValidateRemoteBeforeTouch({
          repoRoot,
          canonicalProjectFilePath,
          localHeadSha: gitState.lastCommitSha,
          remoteHeadSha: ab.remoteHeadSha,
          ...(ab.mergeBaseSha ? { mergeBaseSha: ab.mergeBaseSha } : {}),
          gitBinary,
          env,
          timeoutMs
        })
        if (!preAudit.ok) {
          const binding = await inspectGitHubBinding({
            projectFilePath: canonicalProjectFilePath,
            allowedRoots: options.allowedRoots,
            gitBinary,
            ghBinary,
            env: options.env,
            timeoutMs
          })
          return sanitizeSyncActionResult({
            ok: false,
            action: request.action,
            code: preAudit.code,
            binding:
              preAudit.code === 'MEDIA_BINARY_TOO_LARGE'
                ? binding
                : { ...binding, status: 'error' },
            ...(preAudit.blockedFiles ? { blockedFiles: preAudit.blockedFiles } : {}),
            message: preAudit.message
          })
        }
      }

      const preCommit = await commitDirtyLightweightBeforeSync(
        repoRoot,
        canonicalProjectFilePath,
        projectDir,
        request.includeExports,
        request.commitMessage?.trim() || 'chore(ovs): save local changes before sync',
        gitBinary,
        env,
        timeoutMs
      )
      if (!preCommit.ok) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: request.action,
          code: preCommit.code,
          binding:
            preCommit.code === 'MEDIA_BINARY_TOO_LARGE'
              ? binding
              : { ...binding, status: 'error' },
          ...(preCommit.blockedFiles ? { blockedFiles: preCommit.blockedFiles } : {}),
          message: preCommit.message
        })
      }

      if (preCommit.committed) {
        gitState = await inspectRepoGitState(repoRoot, gitBinary, env, timeoutMs)
        ab = await inspectAheadBehindState(
          repoRoot,
          currentBranch,
          gitState.lastCommitSha,
          gitBinary,
          env,
          timeoutMs
        )
      }

      if (!ab.remoteHeadSha) {
        if (isSyncSmart && shouldPush && gitState.lastCommitSha) {
          const pushRes = await pushCurrentBranchStrict(
            repoRoot,
            currentBranch,
            gitBinary,
            ghBinary,
            env,
            timeoutMs
          )
          if (pushRes.errorCode) {
            const binding = await inspectGitHubBinding({
              projectFilePath: canonicalProjectFilePath,
              allowedRoots: options.allowedRoots,
              gitBinary,
              ghBinary,
              env: options.env,
              timeoutMs
            })
            return sanitizeSyncActionResult({
              ok: false,
              action: request.action,
              code: pushRes.errorCode,
              binding: { ...binding, status: 'error' },
              ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
              ...(binding.branch ? { branch: binding.branch } : {}),
              message: pushRes.errorMessage ?? 'git push failed'
            })
          }
        }
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        const rawDisk = readRegularFileNoFollowUtf8(
          canonicalProjectFilePath,
          repoRoot,
          'project file'
        )
        const currentDoc = rawDisk ? tryParseValidProjectDocument(rawDisk) : null
        return sanitizeSyncActionResult({
          ok: true,
          action: request.action,
          binding,
          ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
          ...(binding.branch ? { branch: binding.branch } : {}),
          ...(currentDoc ? { mergedProject: currentDoc } : {}),
          smartMergeSummary: isSyncSmart ? '已同步当前工程到云端。' : '云端暂无更新提交。',
          message: isSyncSmart ? '已同步当前工程到云端。' : '当前已是最新版本。'
        })
      }

      let mergedProject
      let smartMergeSummary
      const needsReconcile = (ab.behindCount ?? 0) > 0 || Boolean(ab.diverged)
      if (needsReconcile && gitState.lastCommitSha) {
        const reconcileRes = await reconcileRemoteWithSmartMerge({
          repoRoot,
          canonicalProjectFilePath,
          localHeadSha: gitState.lastCommitSha,
          remoteHeadSha: ab.remoteHeadSha,
          ...(ab.mergeBaseSha ? { mergeBaseSha: ab.mergeBaseSha } : {}),
          aheadCount: ab.aheadCount ?? 0,
          behindCount: ab.behindCount ?? 0,
          diverged: Boolean(ab.diverged),
          conflictPreference: request.conflictPreference ?? 'prefer_local',
          keepConflictCopyTimeline: Boolean(request.keepConflictCopyTimeline),
          gitBinary,
          env,
          timeoutMs
        })
        if (!reconcileRes.ok) {
          const binding = await inspectGitHubBinding({
            projectFilePath: canonicalProjectFilePath,
            allowedRoots: options.allowedRoots,
            gitBinary,
            ghBinary,
            env: options.env,
            timeoutMs
          })
          return sanitizeSyncActionResult({
            ok: false,
            action: request.action,
            code: reconcileRes.code,
            binding:
              reconcileRes.code === 'MEDIA_BINARY_TOO_LARGE'
                ? binding
                : { ...binding, status: 'error' },
            ...(reconcileRes.blockedFiles ? { blockedFiles: reconcileRes.blockedFiles } : {}),
            message: reconcileRes.message
          })
        }
        mergedProject = reconcileRes.mergedProject
        smartMergeSummary = reconcileRes.smartMergeSummary
      } else {
        const rawDisk = readRegularFileNoFollowUtf8(
          canonicalProjectFilePath,
          repoRoot,
          'project file'
        )
        const currentDoc = rawDisk ? tryParseValidProjectDocument(rawDisk) : null
        if (currentDoc) mergedProject = currentDoc
        smartMergeSummary =
          (ab.aheadCount ?? 0) > 0
            ? '云端无新改动，待推送本机提交。'
            : '当前已与云端保持一致。'
      }

      if (isSyncSmart && shouldPush) {
        const headAfter = await runGitStrict(gitBinary, ['rev-parse', '--verify', '--quiet', 'HEAD'], {
          cwd: repoRoot,
          env,
          timeoutMs
        })
        const postMergeAb = await inspectAheadBehindState(
          repoRoot,
          currentBranch,
          headAfter.exitCode === 0 ? headAfter.stdout.trim() : undefined,
          gitBinary,
          env,
          timeoutMs
        )
        if ((postMergeAb.aheadCount ?? 0) > 0) {
          const pushRes = await pushCurrentBranchStrict(
            repoRoot,
            currentBranch,
            gitBinary,
            ghBinary,
            env,
            timeoutMs
          )
          if (pushRes.errorCode) {
            const binding = await inspectGitHubBinding({
              projectFilePath: canonicalProjectFilePath,
              allowedRoots: options.allowedRoots,
              gitBinary,
              ghBinary,
              env: options.env,
              timeoutMs
            })
            return sanitizeSyncActionResult({
              ok: false,
              action: request.action,
              code: pushRes.errorCode,
              binding: { ...binding, status: 'error' },
              ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
              ...(binding.branch ? { branch: binding.branch } : {}),
              ...(mergedProject ? { mergedProject } : {}),
              ...(smartMergeSummary ? { smartMergeSummary } : {}),
              message: pushRes.errorMessage ?? 'git push failed'
            })
          }
        }
      }

      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: true,
        action: request.action,
        binding,
        ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
        ...(binding.branch ? { branch: binding.branch } : {}),
        ...(mergedProject ? { mergedProject } : {}),
        ...(smartMergeSummary ? { smartMergeSummary } : {}),
        message: smartMergeSummary ?? '同步完成。'
      })
    }

    case 'create_variant_branch': {
      const branchName = request.branchName ?? ''
      if (!isValidGitBranchName(branchName)) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'create_variant_branch',
          code: 'INVALID_BRANCH_NAME',
          binding,
          message: `Invalid Git branch name "${branchName}"`
        })
      }

      const repoRoot = await findAuthorizedRepoRoot(
        projectDir,
        options.allowedRoots,
        gitBinary,
        env,
        timeoutMs
      )
      if (!repoRoot) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'create_variant_branch',
          code: 'NOT_A_GIT_REPO',
          binding,
          message: 'Project directory is not initialized as a Git repository; run init_backup first'
        })
      }

      const checkoutRes = await runGitStrict(gitBinary, ['checkout', '-b', branchName, '--'], {
        cwd: repoRoot,
        env,
        timeoutMs
      })
      if (checkoutRes.exitCode !== 0) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'create_variant_branch',
          code: 'GIT_COMMAND_FAILED',
          binding: { ...binding, status: 'error' },
          message: `git checkout -b failed: ${checkoutRes.stderr || checkoutRes.stdout || 'unknown error'}`
        })
      }

      const binding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: true,
        action: 'create_variant_branch',
        binding,
        branch: branchName,
        ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
        message: `Created and switched to variant branch "${branchName}"`
      })
    }

    case 'open_review_pr': {
      const repoRoot = await findAuthorizedRepoRoot(
        projectDir,
        options.allowedRoots,
        gitBinary,
        env,
        timeoutMs
      )
      const ghAuth = await checkGhAuthStatus(
        ghBinary,
        repoRoot ?? (fs.existsSync(projectDir) ? projectDir : '/'),
        env,
        timeoutMs
      )
      if (!ghAuth.authenticated) {
        const baseBinding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          requireGitHubAuth: true,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'open_review_pr',
          code: 'AUTH_REQUIRED',
          binding: {
            ...baseBinding,
            status: 'auth_required',
            authGuidanceText: GITHUB_AUTH_REQUIRED_GUIDANCE,
            managedByBot: true,
            lastSyncedAtIso: new Date().toISOString()
          },
          message: `${GITHUB_AUTH_REQUIRED_GUIDANCE}${ghAuth.detail ? ` (${ghAuth.detail})` : ''}`
        })
      }

      if (!repoRoot) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'open_review_pr',
          code: 'NOT_A_GIT_REPO',
          binding,
          message: 'Project directory is not initialized as a Git repository; run init_backup first'
        })
      }

      const liveOriginUrl = await readLiveOriginRemoteUrl(repoRoot, gitBinary, env, timeoutMs)
      if (liveOriginUrl !== undefined) {
        assertAllowedGitHubHttpsRemoteUrl(liveOriginUrl, 'remote.origin.url')
      }

      const gitState = await inspectRepoGitState(repoRoot, gitBinary, env, timeoutMs)
      const currentBranch = gitState.branch ?? ''
      if (
        !currentBranch ||
        !isValidGitBranchName(currentBranch) ||
        currentBranch === 'main' ||
        currentBranch === 'master' ||
        currentBranch === 'HEAD'
      ) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'open_review_pr',
          code: 'INVALID_BRANCH_NAME',
          binding,
          message: `Cannot open review PR directly from "${currentBranch || 'detached HEAD'}"; create a variant branch first`
        })
      }

      const prTitle = (request.prTitle ?? `Review: ${currentBranch}`).trim()
      const prBody = (
        request.prBody ?? 'Bot-managed creative review PR generated by Orca Video Studio.'
      ).trim()
      if (!prTitle || prTitle.includes('\0') || prBody.includes('\0')) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'open_review_pr',
          code: 'INVALID_COMMIT_MESSAGE',
          binding,
          message: 'PR title and body must be non-empty and contain no NUL bytes'
        })
      }

      const prRes = await runBinaryStrict(
        ghBinary,
        ['pr', 'create', `--title=${prTitle}`, `--body=${prBody}`, '--'],
        { cwd: repoRoot, env, timeoutMs }
      )
      if (prRes.exitCode !== 0) {
        const binding = await inspectGitHubBinding({
          projectFilePath: canonicalProjectFilePath,
          allowedRoots: options.allowedRoots,
          gitBinary,
          ghBinary,
          env: options.env,
          timeoutMs
        })
        return sanitizeSyncActionResult({
          ok: false,
          action: 'open_review_pr',
          code: 'GH_COMMAND_FAILED',
          binding: { ...binding, status: 'error' },
          message: `gh pr create failed: ${prRes.stderr || prRes.stdout || prRes.spawnErrorMessage || 'unknown error'}`
        })
      }

      const openPrUrl = extractGitHubPrUrl(prRes.stdout)
      const baseBinding = await inspectGitHubBinding({
        projectFilePath: canonicalProjectFilePath,
        allowedRoots: options.allowedRoots,
        gitBinary,
        ghBinary,
        env: options.env,
        timeoutMs
      })
      return sanitizeSyncActionResult({
        ok: true,
        action: 'open_review_pr',
        binding: { ...baseBinding, ...(openPrUrl ? { openPrUrl } : {}) },
        branch: currentBranch,
        ...(openPrUrl ? { openPrUrl } : {}),
        ...(baseBinding.lastCommitSha ? { commitSha: baseBinding.lastCommitSha } : {}),
        message: openPrUrl ? `Opened review PR: ${openPrUrl}` : 'Created review PR via gh CLI'
      })
    }

    default:
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Unsupported GitHub sync action "${request.action}".`
      )
  }
}

const VALID_GIT_SHA_RE = /^[0-9a-f]{7,40}$/

function parseGitLsTreeZ(stdout) {
  const paths = []
  for (const record of stdout.split('\0')) {
    if (!record) continue
    const tabIdx = record.indexOf('\t')
    if (tabIdx <= 0) {
      throw makeSandboxViolation(`Malformed git ls-tree entry: "${record}"`)
    }
    const meta = record.slice(0, tabIdx)
    const relPath = record.slice(tabIdx + 1)
    const [mode, objType] = meta.split(' ')
    if (
      mode === '120000' ||
      mode === '160000' ||
      objType !== 'blob' ||
      (mode !== '100644' && mode !== '100755')
    ) {
      throw makeSandboxViolation(
        `Refusing unsafe Git tree entry (mode=${mode ?? '?'}, type=${objType ?? '?'}): "${relPath}"`
      )
    }
    paths.push(relPath)
  }
  return paths
}

function assertSafeRepoRelativePaths(repoRoot, paths) {
  const rootPrefix = repoRoot.endsWith(path.sep) ? repoRoot : `${repoRoot}${path.sep}`
  for (const rel of paths) {
    const segments = rel.split('/')
    if (
      !rel ||
      rel.startsWith('/') ||
      rel.includes('\\') ||
      rel.includes('\0') ||
      segments.some((seg) => !seg || seg === '.' || seg === '..')
    ) {
      throw makeSandboxViolation(`Unsafe Git tree path "${rel}"`)
    }
    let current = repoRoot
    for (const seg of segments) {
      current = path.join(current, seg)
      if (!current.startsWith(rootPrefix)) {
        throw makeSandboxViolation(`Git path escapes repository root: "${rel}"`)
      }
      try {
        const st = fs.lstatSync(current)
        if (st.isSymbolicLink()) {
          throw makeSandboxViolation(`Refusing symlinked path during rollback: "${rel}"`)
        }
      } catch (err) {
        if (err instanceof BridgeContractError) throw err
        const code = getErrnoCode(err)
        if (code !== 'ENOENT') {
          throw makeSandboxViolation(`Failed to inspect rollback path "${rel}" (${code ?? 'lstat_error'})`)
        }
      }
    }
  }
}

function validateProjectJsonText(rawText) {
  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch {
    return null
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null
  }
  if (parsed.schemaVersion === '1.0.0') {
    const res = ProjectDocumentSchema.safeParse(parsed)
    return res.success ? res.data : null
  }
  if (
    parsed.schemaVersion === 'ovs.bridge.v1' &&
    typeof parsed.projectId === 'string' &&
    Array.isArray(parsed.tracks)
  ) {
    return parsed
  }
  return null
}

export async function listGitVersionHistory(options) {
  const { projectDir } = resolveAuthorizedProjectPaths(options.projectFilePath, options.allowedRoots)
  const gitBinary = options.gitBinary ?? 'git'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)

  const repoRoot = await findAuthorizedRepoRoot(projectDir, options.allowedRoots, gitBinary, env, timeoutMs)
  if (!repoRoot) {
    return { ok: true, isGitRepo: false, commits: [] }
  }

  const [branchRes, headRes] = await Promise.all([
    runGitStrict(gitBinary, ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: repoRoot, env, timeoutMs }),
    runGitStrict(gitBinary, ['rev-parse', '--verify', '--quiet', 'HEAD'], { cwd: repoRoot, env, timeoutMs })
  ])
  const branch =
    branchRes.exitCode === 0 ? redactGitSensitiveText(branchRes.stdout.trim()) || undefined : undefined
  if (headRes.exitCode !== 0 || !headRes.stdout.trim()) {
    return { ok: true, isGitRepo: true, ...(branch ? { branch } : {}), commits: [] }
  }
  const headSha = headRes.stdout.trim()
  const boundedLimit =
    typeof options.limit === 'number' && Number.isFinite(options.limit)
      ? Math.min(Math.max(Math.trunc(options.limit), 1), 100)
      : 20

  const logRes = await runGitStrict(
    gitBinary,
    ['log', '-n', String(boundedLimit), '--format=%H%x1f%h%x1f%aI%x1f%an%x1f%s', '--'],
    { cwd: repoRoot, env, timeoutMs }
  )
  if (logRes.exitCode !== 0) {
    return { ok: true, isGitRepo: true, ...(branch ? { branch } : {}), headSha, commits: [] }
  }

  const commits = []
  for (const line of logRes.stdout.split(/\r?\n/)) {
    if (!line.trim()) continue
    const parts = line.split('\x1f')
    if (parts.length < 5) continue
    const sha = parts[0].trim()
    const shortSha = parts[1].trim()
    const committedAtIso = parts[2].trim()
    const authorName = redactGitSensitiveText(parts[3].trim())
    const subject = redactGitSensitiveText(parts.slice(4).join('\x1f').trim())
    if (!sha) continue
    commits.push({
      sha,
      shortSha,
      committedAtIso,
      authorName,
      subject,
      isHead: sha === headSha,
      isAutoCheckpoint:
        subject.startsWith('自动快照：') || subject.startsWith('回滚前自动保护快照'),
      isRollback: subject.startsWith('回滚至版本 ')
    })
  }

  return {
    ok: true,
    isGitRepo: true,
    ...(branch ? { branch } : {}),
    headSha,
    commits
  }
}

export async function createLocalGitCheckpoint(options) {
  const { canonicalProjectFilePath, projectDir } = resolveAuthorizedProjectPaths(
    options.projectFilePath,
    options.allowedRoots
  )
  const gitBinary = options.gitBinary ?? 'git'
  const ghBinary = options.ghBinary ?? 'gh'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)

  const repoRoot = await findAuthorizedRepoRoot(projectDir, options.allowedRoots, gitBinary, env, timeoutMs)
  if (!repoRoot) {
    return {
      ok: true,
      skipped: true,
      code: 'NOT_A_GIT_REPO',
      message: '当前工程目录尚未初始化 Git 仓库，已跳过自动快照。'
    }
  }

  await assertTrustedGitRepository(repoRoot, gitBinary, env, timeoutMs)
  const msg = (options.message ?? '自动快照：保存当前工程').trim()
  if (!isValidGitCommitMessage(msg) || msg.startsWith('-')) {
    return {
      ok: false,
      code: 'INVALID_COMMIT_MESSAGE',
      message: 'Commit message must be non-empty, not start with "-", and contain no NUL bytes'
    }
  }

  ensureGitignore(repoRoot)
  const stagePathSet = new Set(
    collectLightweightStagePaths(
      repoRoot,
      canonicalProjectFilePath,
      projectDir,
      options.includeExports ?? true
    )
  )

  // Include all modified/deleted already-tracked lightweight non-symlink files so
  // pre-rollback protective checkpoints preserve nested edits & deletions cleanly.
  const dirtyTrackedRes = await runGitStrict(gitBinary, ['diff', '--name-only', '-z', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs,
    rawStdout: true
  })
  if (dirtyTrackedRes.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: redactGitSensitiveText(
        `git diff failed: ${dirtyTrackedRes.stderr || dirtyTrackedRes.stdout || 'unknown error'}`
      )
    }
  }
  const dirtyTrackedPaths = dirtyTrackedRes.stdout.split('\0').filter(Boolean)
  if (dirtyTrackedPaths.length > 0) {
    assertSafeRepoRelativePaths(repoRoot, dirtyTrackedPaths)
    for (const rel of dirtyTrackedPaths) {
      const absPath = path.resolve(repoRoot, rel)
      try {
        const stats = fs.lstatSync(absPath)
        if (stats.isSymbolicLink() || !stats.isFile()) {
          throw makeSandboxViolation(
            `Refusing non-regular or symlinked tracked file in checkpoint: "${rel}"`
          )
        }
      } catch (err) {
        if (err instanceof BridgeContractError) throw err
        if (getErrnoCode(err) !== 'ENOENT') {
          throw makeSandboxViolation(`Failed to inspect dirty tracked file "${rel}"`)
        }
      }
      stagePathSet.add(rel)
    }
  }
  const stagePaths = [...stagePathSet].sort()

  const blockedFiles = await detectOversizedCommitCandidates(
    repoRoot,
    gitBinary,
    env,
    timeoutMs,
    stagePaths,
    false
  )
  if (blockedFiles.length > 0) {
    await unstageBlockedFiles(repoRoot, blockedFiles, gitBinary, env, timeoutMs)
    return {
      ok: false,
      code: 'MEDIA_BINARY_TOO_LARGE',
      blockedFiles,
      message: `Blocked checkpoint: ${blockedFiles.length} binary/media file(s) exceed 5 MiB`
    }
  }

  if (stagePaths.length > 0) {
    const addRes = await runGitStrict(gitBinary, ['add', '-A', '--', ...stagePaths], {
      cwd: repoRoot,
      env,
      timeoutMs
    })
    if (addRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: redactGitSensitiveText(
          `git add failed: ${addRes.stderr || addRes.stdout || 'unknown error'}`
        )
      }
    }
  }

  const stagedDiff = await runGitStrict(gitBinary, ['diff', '--cached', '--quiet', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (stagedDiff.exitCode === 0) {
    const binding = await inspectGitHubBinding({
      projectFilePath: canonicalProjectFilePath,
      allowedRoots: options.allowedRoots,
      gitBinary,
      ghBinary,
      env: options.env,
      timeoutMs
    })
    return {
      ok: true,
      skipped: true,
      noChanges: true,
      ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
      binding,
      message: '当前工作区无新改动，已跳过空快照。'
    }
  }

  const commitRes = await runGitCommitStrict(repoRoot, msg, gitBinary, env, timeoutMs)
  if (commitRes.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: redactGitSensitiveText(
        `git commit failed: ${commitRes.stderr || commitRes.stdout || 'unknown error'}`
      )
    }
  }

  const binding = await inspectGitHubBinding({
    projectFilePath: canonicalProjectFilePath,
    allowedRoots: options.allowedRoots,
    gitBinary,
    ghBinary,
    env: options.env,
    timeoutMs
  })
  return {
    ok: true,
    skipped: false,
    noChanges: false,
    ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
    binding,
    message: redactGitSensitiveText(`已保存 Git 快照：${msg}`)
  }
}

export async function rollbackGitVersion(options) {
  const rawSha = typeof options.targetSha === 'string' ? options.targetSha.trim() : ''
  if (!VALID_GIT_SHA_RE.test(rawSha)) {
    return {
      ok: false,
      code: 'INVALID_TARGET_SHA',
      message: '无效的目标版本 SHA，只允许 7-40 位小写十六进制提交哈希。'
    }
  }

  const { canonicalProjectFilePath, projectDir } = resolveAuthorizedProjectPaths(
    options.projectFilePath,
    options.allowedRoots
  )
  const gitBinary = options.gitBinary ?? 'git'
  const ghBinary = options.ghBinary ?? 'gh'
  const timeoutMs = options.timeoutMs ?? DEFAULT_VCS_TIMEOUT_MS
  const env = buildSafeVcsEnv(options.env)

  const repoRoot = await findAuthorizedRepoRoot(projectDir, options.allowedRoots, gitBinary, env, timeoutMs)
  if (!repoRoot) {
    return {
      ok: false,
      code: 'NOT_A_GIT_REPO',
      message: '当前工程目录尚未初始化 Git 仓库，无法执行回滚。'
    }
  }

  await assertTrustedGitRepository(repoRoot, gitBinary, env, timeoutMs)

  const verifyRes = await runGitStrict(
    gitBinary,
    ['rev-parse', '--verify', '--quiet', `${rawSha}^{commit}`],
    { cwd: repoRoot, env, timeoutMs }
  )
  if (verifyRes.exitCode !== 0 || !verifyRes.stdout.trim()) {
    return {
      ok: false,
      code: 'COMMIT_NOT_FOUND',
      message: `未找到指定提交版本 ${rawSha}。`
    }
  }
  const resolvedSha = verifyRes.stdout.trim()
  const relProjectPath = path.relative(repoRoot, canonicalProjectFilePath).split(path.sep).join('/')

  // Validate target commit project file BEFORE touching working tree (preserve raw stdout for JSON.parse)
  const showRes = await runGitStrict(gitBinary, ['show', `${resolvedSha}:${relProjectPath}`], {
    cwd: repoRoot,
    env,
    timeoutMs,
    rawStdout: true,
    maxOutputBytes: 16 * 1024 * 1024
  })
  if (showRes.exitCode !== 0 || !validateProjectJsonText(showRes.stdout)) {
    return {
      ok: false,
      code: 'INVALID_TARGET_PROJECT',
      message: `目标版本 ${resolvedSha.slice(0, 7)} 中缺少有效的工程文件 (${relProjectPath})。`
    }
  }

  // Inspect HEAD and target trees BEFORE touching working tree (reject mode 120000 / 160000)
  const [preHeadTreeRes, targetTreeRes, subjectRes] = await Promise.all([
    runGitStrict(gitBinary, ['ls-tree', '-r', '-z', 'HEAD'], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true
    }),
    runGitStrict(gitBinary, ['ls-tree', '-r', '-z', resolvedSha], {
      cwd: repoRoot,
      env,
      timeoutMs,
      rawStdout: true
    }),
    runGitStrict(gitBinary, ['log', '-1', '--format=%s', resolvedSha, '--'], { cwd: repoRoot, env, timeoutMs })
  ])
  if (preHeadTreeRes.exitCode !== 0 || targetTreeRes.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: '读取目标版本文件清单失败。'
    }
  }
  const preHeadFiles = parseGitLsTreeZ(preHeadTreeRes.stdout)
  const targetFiles = parseGitLsTreeZ(targetTreeRes.stdout)
  assertSafeRepoRelativePaths(repoRoot, preHeadFiles)
  assertSafeRepoRelativePaths(repoRoot, targetFiles)

  // Protective pre-rollback checkpoint if working tree has dirty tracked edits
  const checkpoint = await createLocalGitCheckpoint({
    projectFilePath: canonicalProjectFilePath,
    allowedRoots: options.allowedRoots,
    message: '回滚前自动保护快照',
    includeExports: options.includeExports,
    gitBinary,
    ghBinary,
    env: options.env,
    timeoutMs
  })
  if (!checkpoint.ok) {
    return {
      ok: false,
      code: checkpoint.code ?? 'CHECKPOINT_FAILED',
      message: checkpoint.message
    }
  }

  const postCheckpointStatus = await runGitStrict(
    gitBinary,
    ['status', '--porcelain', '-z', '--'],
    { cwd: repoRoot, env, timeoutMs, rawStdout: true }
  )
  if (postCheckpointStatus.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: '检查回滚前仓库状态失败。'
    }
  }
  const remainingTrackedDirty = parseGitPorcelainZ(postCheckpointStatus.stdout).filter(
    (entry) => entry.status !== '??' && entry.status !== '!!'
  )
  if (remainingTrackedDirty.length > 0) {
    return {
      ok: false,
      code: 'CHECKPOINT_FAILED',
      message: `回滚前工作区仍存在未提交的已跟踪文件改动 (${remainingTrackedDirty.map((e) => redactGitSensitiveText(e.path)).join(', ')})，已中止回滚以防止数据丢失。`
    }
  }

  const headTreeRes = await runGitStrict(gitBinary, ['ls-tree', '-r', '-z', 'HEAD'], {
    cwd: repoRoot,
    env,
    timeoutMs,
    rawStdout: true
  })
  if (headTreeRes.exitCode !== 0) {
    return {
      ok: false,
      code: 'GIT_COMMAND_FAILED',
      message: '读取当前版本文件清单失败。'
    }
  }
  const headFiles = parseGitLsTreeZ(headTreeRes.stdout)
  assertSafeRepoRelativePaths(repoRoot, headFiles)

  const targetSet = new Set(targetFiles)
  const removedTrackedFiles = headFiles.filter(
    (file) => !targetSet.has(file) && file !== '.gitignore'
  )

  if (targetFiles.length > 0) {
    const checkoutRes = await runGitStrict(
      gitBinary,
      ['checkout', resolvedSha, '--', ...targetFiles],
      { cwd: repoRoot, env, timeoutMs }
    )
    if (checkoutRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: redactGitSensitiveText(
          `还原目标版本文件失败: ${checkoutRes.stderr || checkoutRes.stdout || 'unknown'}`
        )
      }
    }
  }

  if (removedTrackedFiles.length > 0) {
    const rmRes = await runGitStrict(
      gitBinary,
      ['rm', '-q', '--', ...removedTrackedFiles],
      { cwd: repoRoot, env, timeoutMs }
    )
    if (rmRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: redactGitSensitiveText(
          `移除多余已跟踪文件失败: ${rmRes.stderr || rmRes.stdout || 'unknown'}`
        )
      }
    }
  }

  const shortSha = resolvedSha.slice(0, 7)
  const rawSubject = subjectRes.exitCode === 0 ? subjectRes.stdout.trim() : ''
  const cleanSubject = redactGitSensitiveText(rawSubject).replace(/[\r\n\0]+/g, ' ').slice(0, 60)
  const rollbackMsg = `回滚至版本 ${shortSha}${cleanSubject ? `（${cleanSubject}）` : ''}`

  const stagedDiff = await runGitStrict(gitBinary, ['diff', '--cached', '--quiet', '--'], {
    cwd: repoRoot,
    env,
    timeoutMs
  })
  if (stagedDiff.exitCode !== 0) {
    const commitRes = await runGitCommitStrict(repoRoot, rollbackMsg, gitBinary, env, timeoutMs)
    if (commitRes.exitCode !== 0) {
      return {
        ok: false,
        code: 'GIT_COMMAND_FAILED',
        message: redactGitSensitiveText(
          `提交回滚版本失败: ${commitRes.stderr || commitRes.stdout || 'unknown'}`
        )
      }
    }
  }

  const rawRestored = readRegularFileNoFollowUtf8(
    canonicalProjectFilePath,
    repoRoot,
    'restored project file'
  )
  const restoredProject = rawRestored ? validateProjectJsonText(rawRestored) : null
  if (!restoredProject) {
    return {
      ok: false,
      code: 'INVALID_TARGET_PROJECT',
      message: '回滚后工程文件校验失败。'
    }
  }

  const binding = await inspectGitHubBinding({
    projectFilePath: canonicalProjectFilePath,
    allowedRoots: options.allowedRoots,
    gitBinary,
    ghBinary,
    env: options.env,
    timeoutMs
  })

  return {
    ok: true,
    binding,
    ...(binding.lastCommitSha ? { commitSha: binding.lastCommitSha } : {}),
    rolledBackToSha: resolvedSha,
    restoredProject,
    message: `已无损回滚至版本 ${shortSha}，并保留保护快照。`
  }
}

export async function executeGitHubSyncActionFromEnv(rawRequest, fallbackRoots = []) {
  const envRoots = (process.env.OVS_GITHUB_ALLOWED_ROOTS || '')
    .split(path.delimiter)
    .map((s) => s.trim())
    .filter(Boolean)
  const allowedRoots =
    envRoots.length > 0
      ? envRoots
      : [process.cwd(), ...fallbackRoots.filter((r) => typeof r === 'string' && r.trim())]
  return executeGitHubSyncAction(rawRequest, {
    allowedRoots,
    allowNetworkPush: process.env.OVS_GITHUB_ALLOW_NETWORK_PUSH === '1',
    ...(process.env.OVS_GIT_BINARY ? { gitBinary: process.env.OVS_GIT_BINARY } : {}),
    ...(process.env.OVS_GH_BINARY ? { ghBinary: process.env.OVS_GH_BINARY } : {})
  })
}
