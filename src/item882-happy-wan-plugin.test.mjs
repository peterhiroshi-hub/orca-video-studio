import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import test from 'node:test'
import { findForbiddenVendorPackage } from '../scripts/offline-vendor-license.mjs'

const vendor = new URL('./editor/vendor/', import.meta.url)
const pinnedCore = 'baa459ab240a6b8beb9acc69fb91865377b48008'

test('Item #882 ships exactly nine pinned, offline vendor files under 512 KiB', () => {
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', vendor), 'utf8'))
  assert.equal(provenance.sourceCommit, pinnedCore)
  assert.equal(provenance.pinnedCommit, pinnedCore)
  assert.equal(provenance.files.length, 9)
  assert.deepEqual(fs.readdirSync(vendor).sort(), [
    'provenance.json', ...provenance.files.map(({ file }) => file)
  ].sort())

  for (const { file, bytes, sha256 } of provenance.files) {
    assert.match(file, /^[\w-]+\.(js|css)$/)
    const content = fs.readFileSync(new URL(file, vendor))
    assert.equal(content.length, bytes, file)
    assert.ok(bytes < 524_288, file)
    assert.equal(createHash('sha256').update(content).digest('hex'), sha256, file)
    assert.doesNotMatch(content.toString(),
      /["']node:|\beval\s*\(|\bnew\s+Function\s*\(|https:\/\/|http:\/\/(?!127\.0\.0\.1:\d+["'/])|\bfetch\s*\(|\b(?:XMLHttpRequest|WebSocket)\b/i,
      file)
    assert.equal(findForbiddenVendorPackage(content.toString(), file), undefined, file)
  }
})

test('Item #882 preserves plugin consent and package files byte for byte', () => {
  // Phase C main baselines, recorded as hashes so exported snapshots can enforce them too.
  const protectedFiles = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6'
  }
  for (const [file, sha256] of Object.entries(protectedFiles)) {
    const content = fs.readFileSync(new URL(`../${file}`, import.meta.url))
    assert.equal(createHash('sha256').update(content).digest('hex'), sha256, file)
  }
})
