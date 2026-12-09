import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const vendor = new URL('./editor/vendor/', import.meta.url)
const pinnedCore = 'cf2b74b0e3fc644012520bbd9efa15091ede158d'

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
      /["']node:|\beval\s*\(|\bnew\s+Function\s*\(|https:\/\/|http:\/\/(?!127\.0\.0\.1:\d+["'/])|\bfetch\s*\(|\b(?:XMLHttpRequest|WebSocket|gsap|remotion|frei0r)\b/i,
      file)
  }
})

test('Item #882 preserves plugin consent and package files byte for byte', () => {
  const base = '8430c3a9fd53f112065bbdac72574479fe858706'
  for (const file of ['orca-plugin.json', 'package.json', 'package-lock.json']) {
    const original = execFileSync('git', ['show', `${base}:${file}`], { cwd: repo })
    assert.deepEqual(fs.readFileSync(new URL(`../${file}`, import.meta.url)), original, file)
  }
})
