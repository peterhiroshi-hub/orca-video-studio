import { execFile } from 'node:child_process'
import { accessSync, constants, lstatSync, realpathSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const runFile = promisify(execFile)
const skillRoots = ['.agents/skills', '.orca/skills', '.claude/skills', '.gemini/config/skills']
const fallbackMessageZh = '未就绪时可继续使用 $0.00 内置离线动效、3D、程序化动效和公式动画。'
const engines = [
  {
    engineId: 'hyperframes', displayName: 'HyperFrames', license: 'Apache-2.0',
    licenseKind: 'apache-2.0', recommended: true,
    licenseSummaryZh: 'Apache-2.0 开源协议，个人与商用均可免费使用（推荐优先）',
    installHintCommand: 'npx skills add heygen-com/hyperframes'
  },
  {
    engineId: 'remotion', displayName: 'Remotion', license: 'BYO Source-Available',
    licenseKind: 'byo-source-available', recommended: false,
    licenseSummaryZh: 'BYO 源码可用许可：<= 3 人团队或个人免费，>= 4 人团队或商用自动化需官方商业授权',
    installHintCommand: 'npx skills add remotion-dev/skills'
  }
]

function strictlyInside(root, candidate) {
  const relative = path.relative(root, candidate)
  return relative !== '' && relative !== '..' &&
    !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)
}

function findSkillDirs(roots, names) {
  const matches = new Set()
  for (const configured of roots) {
    let root
    try {
      root = realpathSync(configured)
      if (!lstatSync(root).isDirectory()) continue
    } catch {
      continue
    }
    for (const name of names) {
      try {
        const dir = path.join(root, name)
        if (!lstatSync(dir).isDirectory() || realpathSync(dir) !== dir) continue
        const skill = path.join(dir, 'SKILL.md')
        if (!lstatSync(skill).isFile()) continue
        const canonical = realpathSync(skill)
        if (canonical === skill && strictlyInside(root, canonical)) matches.add(dir)
      } catch {
        // Missing or inaccessible candidates are normal.
      }
    }
  }
  return [...matches]
}

function canonicalWorkspace(workspaceRoot) {
  try {
    return realpathSync(workspaceRoot)
  } catch {
    return path.resolve(workspaceRoot)
  }
}

function safePathDirs(workspace) {
  const dirs = new Set()
  for (const entry of (process.env.PATH ?? '').split(path.delimiter)) {
    if (!path.isAbsolute(entry) || entry.split(/[\\/]/).some((part) => part === '.' || part === '..')) continue
    try {
      const dir = realpathSync(entry)
      const stat = statSync(dir)
      if (dir === workspace || strictlyInside(workspace, dir)) continue
      if (stat.isDirectory() && !(stat.mode & 0o002) && !dir.includes(path.delimiter)) dirs.add(dir)
    } catch {
      // Stale PATH entries are normal.
    }
  }
  return [...dirs]
}

function findExecutable(name, dirs, workspace) {
  for (const dir of dirs) {
    for (const basename of process.platform === 'win32' ? [name, `${name}.exe`] : [name]) {
      try {
        const binary = realpathSync(path.join(dir, basename))
        if (strictlyInside(workspace, binary) || /^npx(?:-cli\.js|\.(?:cmd|exe|ps1))?$/i.test(path.basename(binary))) continue
        if (!lstatSync(binary).isFile()) continue
        accessSync(binary, constants.X_OK)
        return { binary, displayPath: path.join(dir, basename) }
      } catch {
        // Continue to the next trusted PATH directory.
      }
    }
  }
  return null
}

function subprocessOptions(binary, dirs, timeout) {
  return {
    shell: false,
    cwd: path.parse(binary).root,
    timeout,
    killSignal: 'SIGKILL',
    maxBuffer: 1024 * 1024,
    env: { PATH: dirs.join(path.delimiter), LC_ALL: 'C' }
  }
}

export async function probeExternalCodeVideoEngines(workspaceRoot) {
  const override = process.env.OVS_EXTERNAL_SKILL_DIRS
  const searchedSkillRoots = override === undefined
    ? skillRoots.map((dir) => path.join(homedir(), dir))
    : override.split(path.delimiter).filter((dir) => path.isAbsolute(dir))
  const workspace = canonicalWorkspace(workspaceRoot)
  const dirs = safePathDirs(workspace)
  const statuses = await Promise.all(engines.map(async (engine) => {
    const matchedSkillDirs = findSkillDirs(searchedSkillRoots,
      engine.engineId === 'hyperframes' ? ['hyperframes', 'hyperframe'] : ['remotion'])
    const cli = findExecutable(engine.engineId, dirs, workspace)
    let cliBinary = null
    if (cli) {
      try {
        await runFile(cli.binary, ['--version'], subprocessOptions(cli.binary, dirs, 3000))
        cliBinary = cli.displayPath
      } catch {
        // A version command that fails or times out is not available.
      }
    }
    const skillInstalled = matchedSkillDirs.length > 0
    const cliAvailable = cliBinary !== null
    return { ...engine, skillInstalled, cliAvailable, ready: skillInstalled && cliAvailable,
      matchedSkillDirs, cliBinary, fallbackMessageZh }
  }))
  return { probedAt: new Date().toISOString(), searchedSkillRoots, engines: statuses,
    estimatedCostUsd: 0, fallbackMessageZh }
}

const mediaFormats = {
  '.mp4': ['video', 'video/mp4', 'mov,mp4,m4a,3gp,3g2,mj2'],
  '.mov': ['video', 'video/quicktime', 'mov,mp4,m4a,3gp,3g2,mj2'],
  '.m4v': ['video', 'video/x-m4v', 'mov,mp4,m4a,3gp,3g2,mj2,m4v'],
  '.webm': ['video', 'video/webm', 'matroska,webm'],
  '.mkv': ['video', 'video/x-matroska', 'matroska,webm'],
  '.png': ['image', 'image/png', 'png_pipe'],
  '.jpg': ['image', 'image/jpeg', 'jpeg_pipe'],
  '.jpeg': ['image', 'image/jpeg', 'jpeg_pipe'],
  '.webp': ['image', 'image/webp', 'webp_pipe'],
  '.wav': ['audio', 'audio/wav', 'wav'],
  '.mp3': ['audio', 'audio/mpeg', 'mp3'],
  '.m4a': ['audio', 'audio/mp4', 'mov,mp4,m4a,3gp,3g2,mj2'],
  '.aac': ['audio', 'audio/aac', 'aac'],
  '.ogg': ['audio', 'audio/ogg', 'ogg']
}

const failure = (statusCode, code, messageZh) => ({ ok: false, statusCode, code, messageZh })
const invalidPath = () => failure(422, 'INVALID_MEDIA_PATH', '素材必须是当前工作区内支持的常规文件，不能使用符号链接或路径模式。')
const invalidMedia = () => failure(422, 'INVALID_MEDIA', '此文件无法解码为有效的本地媒体，或缺少有效的时长、尺寸或音频流。')
const unavailable = () => failure(503, 'FFPROBE_UNAVAILABLE', '未找到可用的本机 ffprobe；请安装 FFmpeg 后重试。')
const positiveNumber = (value) => Number.isFinite(Number(value)) && Number(value) > 0

export async function verifyRenderedMedia(filePath, workspaceRoot) {
  if (!filePath.trim() || /[\u0000-\u001f\u007f%*?[\]{}]/.test(filePath) ||
      filePath.split(/[\\/]/).includes('..') || path.basename(filePath).startsWith('-')) return invalidPath()
  const format = mediaFormats[path.extname(filePath).toLowerCase()]
  if (!format) return invalidPath()
  const [kind, mimeType, demuxers] = format

  let root, candidate, canonical, initial
  try {
    root = realpathSync(workspaceRoot)
    candidate = path.resolve(workspaceRoot, filePath)
    initial = lstatSync(candidate)
    if (!initial.isFile() || initial.size === 0) return invalidPath()
    canonical = realpathSync(candidate)
    if (!strictlyInside(root, canonical) || path.basename(canonical).startsWith('-')) return invalidPath()
  } catch {
    return invalidPath()
  }

  const dirs = safePathDirs(root)
  const ffprobe = findExecutable('ffprobe', dirs, root)
  if (!ffprobe) return unavailable()
  try {
    // FFprobe calls its allowed-demuxer option "format_whitelist". The file-only
    // protocol list also blocks external data, network and nested protocol URLs.
    const { stdout, stderr } = await runFile(ffprobe.binary, [
      '-v', 'error', '-format_whitelist', demuxers, '-protocol_whitelist', 'file',
      '-count_frames', '-show_format', '-show_streams', '-of', 'json', canonical
    ], subprocessOptions(ffprobe.binary, dirs, 5000))
    const current = lstatSync(candidate)
    if (!current.isFile() || realpathSync(candidate) !== canonical ||
        current.dev !== initial.dev || current.ino !== initial.ino ||
        current.size !== initial.size || current.mtimeMs !== initial.mtimeMs ||
        current.ctimeMs !== initial.ctimeMs) return invalidPath()
    if (stderr.trim()) return invalidMedia()
    const report = JSON.parse(stdout)
    const streams = Array.isArray(report.streams) ? report.streams : []
    const decodable = (stream) => positiveNumber(stream.nb_read_frames) &&
      typeof stream.codec_name === 'string' && stream.codec_name !== '' && stream.codec_name !== 'unknown'
    const audio = streams.find((s) => s.codec_type === 'audio' && decodable(s) &&
      positiveNumber(s.sample_rate) && positiveNumber(s.channels))
    const video = streams.find((s) => s.codec_type === 'video' && s.disposition?.attached_pic !== 1 &&
      decodable(s) && positiveNumber(s.width) && positiveNumber(s.height))
    const primary = kind === 'audio' ? audio : video
    if (!primary) return invalidMedia()
    const duration = [primary.duration, report.format?.duration].find(positiveNumber)
    if (kind !== 'image' && duration === undefined) return invalidMedia()
    return {
      ok: true,
      mediaRef: { uri: canonical, kind, mimeType },
      metadata: {
        durationSeconds: kind === 'image' ? 1 : Number(duration),
        width: kind === 'audio' ? null : primary.width,
        height: kind === 'audio' ? null : primary.height,
        codecName: primary.codec_name,
        hasAudio: Boolean(audio)
      }
    }
  } catch (err) {
    return err?.code === 'ENOENT' ? unavailable() : invalidMedia()
  }
}
