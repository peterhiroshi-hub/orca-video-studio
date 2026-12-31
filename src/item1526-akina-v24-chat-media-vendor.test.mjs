import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { VENDOR_PROVENANCE } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1530-akina-v26-core'
const PINNED_CORE_SHA = '0a64904dfa73364a971db843c2ca88d8b9468b50'

const SHARED_CORE_PATH_MAP = {
  'src/mcp-server.mjs': 'apps/desktop/resources/mcp/mcp-server.mjs',
  'src/github-sync.mjs': 'apps/desktop/resources/mcp/github-sync.mjs',
  'src/aesthetic-mcp-core.mjs': 'apps/desktop/resources/mcp/aesthetic-mcp-core.mjs',
  'src/wave3-bridge-core.mjs': 'apps/desktop/resources/mcp/wave3-bridge-core.mjs',
  'src/dual-carrier-runtime.mjs': 'apps/desktop/resources/mcp/dual-carrier-runtime.mjs',
  'src/akina-wave4-local-intel.mjs': 'apps/desktop/resources/mcp/akina-wave4-local-intel.mjs',
  'src/akina-wave5-editing-workflows.mjs': 'apps/desktop/resources/mcp/akina-wave5-editing-workflows.mjs',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'apps/desktop/resources/mcp/akina-wave6-creative-memory-brandkit.mjs',
  'src/akina-wave7-virality-attention.mjs': 'apps/desktop/resources/mcp/akina-wave7-virality-attention.mjs',
  'skills/ovs-cinematic-taste/SKILL.md': 'skills/ovs-cinematic-taste/SKILL.md',
  'skills/ovs-studio-operator/SKILL.md': 'skills/ovs-studio-operator/SKILL.md',
  'skills/ovs-studio-operator/references/mcp-workflow.md': 'skills/ovs-studio-operator/references/mcp-workflow.md',
  'skills/ovs-studio-operator/references/multi-timeline.md': 'skills/ovs-studio-operator/references/multi-timeline.md',
  'skills/ovs-studio-operator/references/media-library.md': 'skills/ovs-studio-operator/references/media-library.md'
}

function collectFilesRecursive(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...collectFilesRecursive(full))
    else if (entry.isFile()) out.push(full)
  }
  return out.sort()
}

test('Item #1526 Akina 2.4 (1): provenance pins Core 0a64904d, 11/11 vendor budgets & offline purity, and chat media self-heal markers', () => {
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const filePath = path.join(VENDOR_DIR, file)
    const buf = fs.readFileSync(filePath)
    assert.equal(buf.length, bytes, `${file} byte count must match provenance.json`)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be strictly < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
    const text = buf.toString('utf8')
    assert.equal(
      /https?:\/\/(?!127\.0\.0\.1|localhost)/i.test(text),
      false,
      `${file} must not contain static external http(s):// fetches`
    )
  }

  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  for (const marker of [
    'chat-md-resolved-media-chip',
    'intermediate-media-unavailable-',
    'ovs-chat-md-resolved-chip',
    'data-media-status'
  ]) {
    assert.ok(componentsJs.includes(marker), `workbench-components.js missing Akina 2.4 marker: ${marker}`)
  }

  const css = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.css'), 'utf8')
  for (const cssMarker of ['.ovs-intermediate-media-unavailable', '.ovs-chat-md-resolved-chip']) {
    assert.ok(css.includes(cssMarker), `workbench-ui.css missing Akina 2.4 marker: ${cssMarker}`)
  }

  const stylesJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui-styles.js'), 'utf8')
  assert.ok(
    stylesJs.includes('.ovs-intermediate-media-unavailable'),
    'workbench-ui-styles.js missing .ovs-intermediate-media-unavailable'
  )

  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  assert.equal(reactVendor.includes('ovs-offline://www.w3.org/2000/svg'), false)
  assert.ok(reactVendor.includes('www.w3.org/2000/svg'))
})

test('Item #1526 Akina 2.4 (2): 14/14 shared parity, 78/78 Core skills, THIRD_PARTY_NOTICES.md & 0 B protected diff', () => {
  if (fs.existsSync(CORE_ROOT)) {
    for (const [pluginRel, coreRel] of Object.entries(SHARED_CORE_PATH_MAP)) {
      const pluginBuf = fs.readFileSync(path.join(REPO_ROOT, pluginRel))
      const coreBuf = fs.readFileSync(path.join(CORE_ROOT, coreRel))
      assert.equal(Buffer.compare(pluginBuf, coreBuf), 0, `Core byte mismatch for ${pluginRel}`)
    }
    const coreSkills = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkills.length, 78)
    for (const cf of coreSkills) {
      const rel = path.relative(CORE_ROOT, cf)
      assert.equal(Buffer.compare(fs.readFileSync(cf), fs.readFileSync(path.join(REPO_ROOT, rel))), 0, rel)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  if (fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    const protectedFiles = [
      'orca-plugin.json',
      'package.json',
      'package-lock.json',
      'README.md',
      'src/bridge-core.mjs',
      'src/universal-providers-mcp-core.mjs',
      'src/worker.ts'
    ]
    const diffOut = execFileSync('git', ['diff', 'origin/main', '--', ...protectedFiles], {
      cwd: REPO_ROOT,
      encoding: 'utf8'
    })
    assert.equal(diffOut, '', 'Protected files must have 0 B diff vs origin/main')
  }
})
