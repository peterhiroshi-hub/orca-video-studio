// Node-side `.ovs.json` file-backed `sessionStorage` driver for `GenericMcpHostAdapter`.
// Kept in a dedicated `.mjs` module so browser/customEditor bundles never import `node:*`.
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

function extractRevision(text, fallback = 0) {
  try {
    const parsed = JSON.parse(text)
    if (
      typeof parsed?.revision === 'number' &&
      Number.isSafeInteger(parsed.revision) &&
      parsed.revision >= 0
    ) {
      return parsed.revision
    }
  } catch {
    // Ignore parse error; return fallback revision
  }
  return fallback
}

export function createNodeFileSessionStorage(filePath, options = {}) {
  const absPath = path.resolve(filePath)
  const debounceMs = typeof options.debounceMs === 'number' ? options.debounceMs : 80
  let lastKnownText = ''
  let lastKnownRevision = 0
  let suppressWatchUntil = 0

  return {
    async loadProject(ref) {
      const target = ref ? path.resolve(ref) : absPath
      const text = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '{}'
      lastKnownText = text
      lastKnownRevision = extractRevision(text, lastKnownRevision)
      return { text, path: target }
    },

    async saveProject(text, expectedRevision) {
      if (fs.existsSync(absPath)) {
        const diskText = fs.readFileSync(absPath, 'utf8')
        const diskRev = extractRevision(diskText, lastKnownRevision)
        if (expectedRevision !== undefined && diskRev !== expectedRevision) {
          lastKnownRevision = diskRev
          return { ok: false, revision: diskRev }
        }
      } else if (expectedRevision !== undefined && expectedRevision !== lastKnownRevision) {
        return { ok: false, revision: lastKnownRevision }
      }

      const dir = path.dirname(absPath)
      fs.mkdirSync(dir, { recursive: true })
      const tmpPath = `${absPath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
      suppressWatchUntil = Date.now() + Math.max(150, debounceMs * 2)
      fs.writeFileSync(tmpPath, text, 'utf8')
      fs.renameSync(tmpPath, absPath)

      lastKnownText = text
      lastKnownRevision = Math.max(extractRevision(text, lastKnownRevision + 1), lastKnownRevision + 1)
      return { ok: true, revision: lastKnownRevision }
    },

    subscribeExternalChanges(cb) {
      const dir = path.dirname(absPath)
      const baseName = path.basename(absPath)
      fs.mkdirSync(dir, { recursive: true })

      let timer = null
      let closed = false
      const watcher = fs.watch(dir, (_eventType, changedName) => {
        if (closed) return
        if (changedName && changedName !== baseName) return
        if (Date.now() < suppressWatchUntil) return
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
          if (closed || Date.now() < suppressWatchUntil) return
          if (!fs.existsSync(absPath)) return
          try {
            const nextText = fs.readFileSync(absPath, 'utf8')
            if (nextText !== lastKnownText) {
              lastKnownText = nextText
              lastKnownRevision = extractRevision(nextText, lastKnownRevision + 1)
              cb(nextText)
            }
          } catch {
            // Retry on next filesystem event if partial write occurred
          }
        }, debounceMs)
      })

      return () => {
        closed = true
        if (timer) clearTimeout(timer)
        watcher.close()
      }
    }
  }
}
