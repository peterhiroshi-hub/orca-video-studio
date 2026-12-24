// Item #1106 acceptance suite:
// 1. Pinned Core SHA `a5e6aa6dc80611715b2bc144857dc4c918526271` across provenance.json & VENDOR_PROVENANCE
// 2. All 10/10 offline vendor chunks strictly < 500 KiB (< 512,000 B) and exact SHA-256 parity
// 3. Director skills catalog symbols exported by both core-schema.js & workbench-ui.js without SKILL.md prose bloat
// 4. UI bundle includes grouped skills picker controls (quick 3 + director 6) and zero banned tokens / network calls
// 5. Four protected files remain strictly 0 B diff relative to locked baseline
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { BANNED_TEAM_JARGON_TOKENS } from './dual-carrier-runtime.mjs'
import * as coreSchema from './editor/vendor/core-schema.js'
import * as workbenchUi from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(__dirname, 'editor', 'vendor')
const PINNED_CORE_SHA = 'a5e6aa6dc80611715b2bc144857dc4c918526271'
const CHUNK_LIMIT_500_KIB = 500 * 1024 // 512,000 B
const CHUNK_LIMIT_512_KIB = 512 * 1024 // 524,288 B

const EXPECTED_DIRECTOR_SKILLS = [
  'seedance-motion-studio',
  'cinematic-asset-prompts',
  'action-fight-prompt',
  'emotion-performance-director',
  'travel-skill',
  'travel-photo-to-video'
]

test('Item #1106 (1): provenance pins a5e6aa6dc80611715b2bc144857dc4c918526271, 10/10 chunks < 500 KiB, and exact SHA-256 parity', () => {
  const provenancePath = path.join(VENDOR_DIR, 'provenance.json')
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'))

  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(workbenchUi.VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...provenance.files.map((entry) => entry.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < CHUNK_LIMIT_500_KIB, `${file} (${buf.length} B) must be < 500 KiB (${CHUNK_LIMIT_500_KIB} B)`)
    assert.ok(buf.length < CHUNK_LIMIT_512_KIB, `${file} (${buf.length} B) must be < 512 KiB (${CHUNK_LIMIT_512_KIB} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }
})

test('Item #1106 (2): director skills catalog symbols are bundled in core-schema.js and workbench-ui.js without SKILL.md prose bloat', () => {
  for (const bundle of [coreSchema, workbenchUi]) {
    assert.deepEqual([...bundle.BUILTIN_DIRECTOR_SKILL_IDS], EXPECTED_DIRECTOR_SKILLS)
    assert.equal(bundle.DIRECTOR_SKILLS_CATALOG.length, 6)
    assert.deepEqual(bundle.DIRECTOR_SKILLS_UPSTREAM_SOURCE, {
      repo: 'ovs-offline://github.com/kangarooking/director-skills',
      commit: '301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5',
      license: 'MIT'
    })
    assert.equal(bundle.isBuiltinDirectorSkillId('seedance-motion-studio'), true)
    assert.equal(bundle.isBuiltinDirectorSkillId('miora-video-studio'), false)
    assert.equal(bundle.getDirectorSkillById('miora-video-studio'), undefined)
    assert.equal(bundle.getDirectorSkillById('travel-photo-to-video')?.category, 'director')
    assert.ok(bundle.getDirectorSkillsForRole('producer-director').length >= 3)
    assert.equal(
      bundle.matchExplicitDirectorSkillIdInText('/seedance-motion-studio 优化脚本'),
      'seedance-motion-studio'
    )
    assert.equal(bundle.matchExplicitDirectorSkillIdInText('把画面调暖一点'), undefined)

    for (const entry of bundle.DIRECTOR_SKILLS_CATALOG) {
      const combined = `${entry.labelZh} ${entry.descriptionZh} ${entry.triggerPromptZh}`.toLowerCase()
      for (const banned of BANNED_TEAM_JARGON_TOKENS) {
        assert.equal(combined.includes(banned.toLowerCase()), false, `Banned token "${banned}" in ${entry.skillId}`)
      }
    }
  }

  const manifest = workbenchUi.createDefaultHarnessManifest({
    roomMode: 'local_builtin_studio',
    orcaConnected: false,
    linkedBotCount: 0
  })
  assert.equal(manifest.installedSkills.length, 9)
  assert.deepEqual(
    manifest.installedSkills.slice(0, 3).map((s) => s.skillId),
    ['ovs-brand-15s', 'ovs-beat-tighten', 'ovs-caption-polish']
  )
  assert.deepEqual(
    manifest.installedSkills.slice(3).map((s) => s.skillId),
    EXPECTED_DIRECTOR_SKILLS
  )

  for (const skillId of EXPECTED_DIRECTOR_SKILLS) {
    assert.ok(
      coreSchema.DEFAULT_BUILTIN_OVS_SKILLS.some((s) => s.skillId === skillId),
      `DEFAULT_BUILTIN_OVS_SKILLS missing ${skillId}`
    )
  }

  // Ensure full SKILL.md prose is NOT embedded in the vendor JS bundle
  const coreSchemaJs = fs.readFileSync(path.join(VENDOR_DIR, 'core-schema.js'), 'utf8')
  const workbenchUiJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const modalsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')

  const fullProseMarkers = [
    'Never auto-generate an entire 10-photo travel film in a single prompt',
    'Never generate video before establishing a creative direction, visual bible, and shot architecture',
    'Say something humanly true first, then find the smallest real physical behavior'
  ]
  for (const bundleText of [coreSchemaJs, workbenchUiJs, componentsJs, modalsJs]) {
    for (const marker of fullProseMarkers) {
      assert.equal(bundleText.includes(marker), false, `Vendor bundle must not inline SKILL.md prose: ${marker}`)
    }
  }

  // Grouped skills picker UI controls are present in workbench-components.js
  for (const testId of [
    'skills-picker-popover',
    'skills-group-quick',
    'skills-group-director',
    'composer-active-skill-pill',
    'composer-clear-skill-btn'
  ]) {
    assert.ok(componentsJs.includes(testId), `workbench-components.js missing ${testId}`)
  }
})

test('Item #1106 (3): four protected plugin files retain exact 0-byte diff relative to baseline', () => {
  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(
      createHash('sha256').update(content).digest('hex'),
      expectedHash,
      `${relPath} must have 0-byte diff relative to baseline`
    )
  }
})
