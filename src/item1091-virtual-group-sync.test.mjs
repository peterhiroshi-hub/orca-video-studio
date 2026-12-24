import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { findForbiddenVendorPackage } from '../scripts/offline-vendor-license.mjs'
import { VENDOR_PROVENANCE } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '13a4ec20665d9cb2633d5841544c208776f1384e'
const BASELINE_PLUGIN_SHA = '910568a4c34989365372aa8b51a647e8fe82df3b'
const STRICT_500_KIB = 500 * 1024 // 512,000 B
const STRICT_512_KIB = 512 * 1024 // 524,288 B

const PROTECTED_FILE_HASHES = {
  'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
  'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
  'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
  'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
}

test(`Item #1091: provenance pins Core SHA ${PINNED_CORE_SHA.slice(0, 8)}, 10/10 chunks strictly < 500 KiB (< 524,288 B), and exact SHA-256 match`, () => {
  const provenancePath = path.join(VENDOR_DIR, 'provenance.json')
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'))

  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...provenance.files.map((entry) => entry.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_512_KIB, `${file} (${buf.length} B) must be < 524,288 B`)
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be < 500 KiB (${STRICT_500_KIB} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)

    const text = buf.toString('utf8')
    assert.doesNotMatch(
      text,
      /["']node:|\beval\s*\(|\bnew\s+Function\s*\(|https:\/\/|http:\/\/(?!127\.0\.0\.1|localhost)|\bfetch\s*\(|\b(?:XMLHttpRequest|WebSocket)\b/i,
      `${file} contains forbidden runtime/network pattern`
    )
    assert.equal(findForbiddenVendorPackage(text, file), undefined, `${file} contains forbidden vendor package`)
  }
})

test('Item #1091: bundled offline vendor contains virtual-group-stop-relay-btn and studio_room_history symbols', () => {
  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const coreSchemaJs = fs.readFileSync(path.join(VENDOR_DIR, 'core-schema.js'), 'utf8')

  assert.ok(
    componentsJs.includes('virtual-group-stop-relay-btn'),
    'Expected workbench-components.js to bundle virtual-group-stop-relay-btn'
  )
  assert.ok(
    coreSchemaJs.includes('studio_room_history'),
    'Expected core-schema.js to bundle studio_room_history'
  )
})

test('Item #1091: 0 B diff on all 4 protected files relative to locked baseline 910568a4', () => {
  const hasBaselineGit = (() => {
    if (!fs.existsSync(path.join(REPO_ROOT, '.git'))) return false
    try {
      execFileSync('git', ['cat-file', '-e', `${BASELINE_PLUGIN_SHA}^{commit}`], {
        cwd: REPO_ROOT,
        stdio: 'ignore'
      })
      return true
    } catch {
      return false
    }
  })()

  for (const [relPath, expectedSha256] of Object.entries(PROTECTED_FILE_HASHES)) {
    const absPath = path.join(REPO_ROOT, relPath)
    const buf = fs.readFileSync(absPath)
    const actualSha256 = createHash('sha256').update(buf).digest('hex')
    assert.equal(actualSha256, expectedSha256, `${relPath} SHA-256 drifted from baseline ${BASELINE_PLUGIN_SHA}`)

    if (hasBaselineGit) {
      const diff = execFileSync('git', ['diff', '--raw', BASELINE_PLUGIN_SHA, '--', relPath], {
        cwd: REPO_ROOT,
        encoding: 'utf8'
      }).trim()
      assert.equal(diff, '', `${relPath} must have 0 B diff against ${BASELINE_PLUGIN_SHA}`)
    }
  }
})
