import { execFile } from 'node:child_process'
import path from 'node:path'

const PROBE_TIMEOUT_MS = 1500

// Only the host environment can select a binary. MCP arguments never reach execFile.
export function probeManimConnector() {
  const override = process.env.OVS_MANIM_BINARY?.trim()
  const binary = override || 'manim'
  const checkedAt = new Date().toISOString()
  const report = (available, version, reason, binaryPath = binary) => ({
    available,
    healthy: version !== null,
    probeReady: version !== null,
    renderEngine: 'builtin_offline_math_explainer',
    actualRenderEngine: null,
    version,
    binaryPath,
    reason,
    checkedAt,
    silentBuiltinFallback: true,
    upgradedFromBuiltin: false
  })
  if (override && (!path.isAbsolute(override) || override.length > 512 || /[\x00-\x1f\x7f]/.test(override))) {
    return Promise.resolve(report(false, null, 'Invalid host Manim binary path; built-in $0.00 engine remains active', null))
  }

  return new Promise((resolve) => {
    execFile(binary, ['--version'], {
      shell: false,
      timeout: PROBE_TIMEOUT_MS,
      killSignal: 'SIGKILL',
      maxBuffer: 256 * 1024,
      env: { PATH: process.env.PATH, HOME: process.env.HOME, LANG: 'C' }
    }, (error, stdout, stderr) => {
      if (error?.code === 'ENOENT') {
        resolve(report(false, null, 'Host Manim binary not found; built-in $0.00 engine remains active', null))
      } else if (error) {
        const reason = error.killed ? 'Manim version probe timed out' : 'Manim version probe failed'
        resolve(report(false, null, `${reason}; built-in $0.00 engine remains active`))
      } else {
        const version = `${stdout}\n${stderr}`.match(/\b(?:v)?(\d+\.\d+(?:\.\d+)?(?:[-.+][\w.+-]+)?)\b/i)?.[1]
        resolve(version && version.length <= 120
          ? report(true, version, `Manim ${version} ready`)
          : report(true, null, 'Manim returned no recognizable version; built-in $0.00 engine remains active'))
      }
    })
  })
}
