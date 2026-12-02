// Static zero-leakage boundary test (Oracle #20) + real Node `.ovs.json` file-backed
// `GenericMcpHostAdapter` session storage verification.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createNodeFileSessionStorage } from './adapters/generic-mcp-node-storage.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')

function walkFiles(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...walkFiles(full))
    } else if (entry.isFile()) {
      out.push(full)
    }
  }
  return out
}

test('Oracle #20 static boundary guard: ZERO direct orca.* global references in src/editor/** (including vendor/**), src/bridge-core.mjs, src/mcp-server.mjs, and skills/**', () => {
  const targets = [
    ...walkFiles(path.join(REPO_ROOT, 'src', 'editor')).filter(
      (f) => !f.endsWith('.test.ts') && !f.endsWith('.json')
    ),
    path.join(REPO_ROOT, 'src', 'bridge-core.mjs'),
    path.join(REPO_ROOT, 'src', 'mcp-server.mjs'),
    path.join(REPO_ROOT, 'src', 'github-sync.mjs'),
    path.join(REPO_ROOT, 'src', 'adapters', 'host-bridge.ts'),
    path.join(REPO_ROOT, 'src', 'adapters', 'generic-mcp-host-adapter.ts'),
    path.join(REPO_ROOT, 'src', 'adapters', 'generic-mcp-node-storage.mjs'),
    ...walkFiles(path.join(REPO_ROOT, 'skills'))
  ]

  assert.ok(targets.length >= 15, `Expected at least 15 boundary-scanned files, got ${targets.length}`)

  // Confirm vendored `@ovs/workbench-ui` chunks are included in the scan
  const vendorJsCount = targets.filter((f) =>
    f.includes(`${path.sep}src${path.sep}editor${path.sep}vendor${path.sep}`) && f.endsWith('.js')
  ).length
  assert.ok(vendorJsCount >= 4, `Expected >= 4 vendored JS chunks scanned, got ${vendorJsCount}`)

  const violations = []
  for (const absFile of targets) {
    const src = fs.readFileSync(absFile, 'utf8')
    const match = src.match(/\borca\s*\./)
    if (match) {
      violations.push({
        file: path.relative(REPO_ROOT, absFile),
        excerpt: match[0]
      })
    }
  }

  assert.deepEqual(
    violations,
    [],
    `Found forbidden direct orca.* global references outside src/adapters/orca-host-adapter.ts: ${JSON.stringify(violations)}`
  )
})

test('Oracle #20 Node `.ovs.json` session driver: atomic save, optimistic expectedRevision conflict, and real fs.watch external change delivery', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-generic-mcp-node-'))
  const projectFile = path.join(tempDir, 'demo-spot.ovs.json')

  try {
    fs.writeFileSync(
      projectFile,
      JSON.stringify({ schemaVersion: '1.0.0', id: 'proj_node_01', revision: 1, name: 'Initial' }, null, 2),
      'utf8'
    )

    const driver = createNodeFileSessionStorage(projectFile, { debounceMs: 40 })
    const loaded = await driver.loadProject()
    assert.equal(loaded.path, projectFile)
    assert.equal(JSON.parse(loaded.text).revision, 1)

    // Save with matching revision succeeds atomically
    const saved = await driver.saveProject(
      JSON.stringify({ schemaVersion: '1.0.0', id: 'proj_node_01', revision: 2, name: 'Local Edit' }, null, 2),
      1
    )
    assert.equal(saved.ok, true)
    assert.equal(saved.revision, 2)

    // Save with stale revision fails cleanly without overwriting disk
    const stale = await driver.saveProject(
      JSON.stringify({ schemaVersion: '1.0.0', id: 'proj_node_01', revision: 3, name: 'Stale' }, null, 2),
      1
    )
    assert.equal(stale.ok, false)
    assert.equal(stale.revision, 2)
    assert.equal(JSON.parse(fs.readFileSync(projectFile, 'utf8')).name, 'Local Edit')

    // External disk edit triggers subscribeExternalChanges
    const observed = []
    const unsub = driver.subscribeExternalChanges((nextText) => {
      observed.push(nextText)
    })

    // Wait past self-write suppression window, then simulate an external Bot write
    await new Promise((r) => setTimeout(r, 200))
    fs.writeFileSync(
      projectFile,
      JSON.stringify({ schemaVersion: '1.0.0', id: 'proj_node_01', revision: 3, name: 'External Bot Edit' }, null, 2),
      'utf8'
    )

    const deadline = Date.now() + 2500
    while (observed.length === 0 && Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 30))
    }
    unsub()

    assert.ok(observed.length >= 1, 'Expected fs.watch to deliver external .ovs.json change')
    assert.equal(JSON.parse(observed[0]).name, 'External Bot Edit')
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
