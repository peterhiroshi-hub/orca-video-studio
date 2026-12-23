// Item #1194 P0 Preview Smoothness & Fast Loading — plugin vendor sync regression suite:
// 1. Pinned Core SHA `b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b`, 11/11 vendor files, 10/10 chunks < 512,000 B (< 500 KiB), 0 B protected diff
// 2. Synced `workbench-components.js` & `workbench-ui.js` include zero-copy 960x540, LRU decoder pool, lookahead, batch URL & proxy markers
// 3. Synced `WorkbenchStore` playhead isolation (`subscribePlayhead` / `getPlayhead` / `scrubPlayhead`) without full-tree subscribe churn
// 4. Zero ghost exports & zero duplicate declarations in `src/editor/vendor-types.d.ts`

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'

const { createBlankStudioProject, createRationalTime } = coreSchemaBundle
const { VENDOR_PROVENANCE, WorkbenchStore } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = 'b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

function extractModuleBlock(dts, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dts.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`, 'm'))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1194 (1): provenance pins b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b, 11/11 vendor files, 10/10 chunks < 512,000 B, and 0 B protected diff', () => {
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
  assert.equal(actualFiles.length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(
      buf.length < STRICT_500_KIB,
      `${file} (${buf.length} B) must be strictly < 500 KiB (${STRICT_500_KIB} B)`
    )
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(createHash('sha256').update(content).digest('hex'), expectedHash, `${relPath} must keep 0-byte diff`)
  }

  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  const skillLines = fs.readFileSync(skillPath, 'utf8').split(/\r?\n/).length
  assert.ok(skillLines <= 80, `SKILL.md must stay <= 80 lines (got ${skillLines})`)
})

test('Item #1194 (2): synced vendor UI includes zero-copy 960x540, LRU decoder pool, lookahead, and batch URL / proxy markers', () => {
  const uiCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const componentsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')

  for (const marker of [
    '__OVS_PREVIEW_PERF__',
    'zeroCopyDrawCount',
    'rgbaFallbackDrawCount',
    'getImageDataCallCount',
    'overlayZeroCopyDrawCount',
    'notReadyFlashCount',
    'cutTransitionLatenciesMs',
    'poolHits',
    'poolMisses',
    'videoPoolSize',
    'audioPoolSize',
    'data-ovs-preview-media-host',
    'data-ovs-preview-role',
    'lookahead'
  ]) {
    assert.ok(componentsCode.includes(marker), `workbench-components.js must include ${marker}`)
  }

  for (const marker of ['resolveMediaPlaybackUrlsBatch', 'onPreviewProxyReady', 'subscribePlayhead', 'getPlayhead']) {
    assert.ok(uiCode.includes(marker), `workbench-ui.js must include ${marker}`)
  }
})

test('Item #1194 (3): synced WorkbenchStore isolates scrubPlayhead notifications to subscribePlayhead without triggering subscribe', () => {
  const project = createBlankStudioProject({ fps: 30, width: 1280, height: 720 })
  const store = new WorkbenchStore(project)

  assert.equal(typeof store.subscribePlayhead, 'function')
  assert.equal(typeof store.getPlayhead, 'function')
  assert.equal(typeof store.scrubPlayhead, 'function')

  let fullTreeCalls = 0
  let playheadCalls = 0
  const unsubFull = store.subscribe(() => {
    fullTreeCalls += 1
  })
  const unsubPlayhead = store.subscribePlayhead(() => {
    playheadCalls += 1
  })

  try {
    store.scrubPlayhead(createRationalTime(45, 30))
    assert.equal(store.getPlayhead().value, 45)
    assert.equal(store.getPlayhead().rate, 30)
    assert.equal(playheadCalls, 1, 'scrubPlayhead must notify subscribePlayhead listeners')
    assert.equal(fullTreeCalls, 0, 'scrubPlayhead must NOT trigger full-tree subscribe listeners')
  } finally {
    unsubFull()
    unsubPlayhead()
    store.dispose?.()
  }
})

test('Item #1194 (4): vendor-types.d.ts aligns with Item #1194 host/store contracts with zero ghost exports and zero duplicates', () => {
  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')

  assert.equal(dts.includes('KNOWN_SELECTABLE_SKILL_IDS'), false, 'KNOWN_SELECTABLE_SKILL_IDS must NOT exist in vendor-types.d.ts')
  assert.equal(dts.includes('KnownSelectableSkillIdSchema'), false, 'KnownSelectableSkillIdSchema must NOT exist in vendor-types.d.ts')

  for (const symbol of [
    'PreviewProxyReadyEvent',
    'resolveMediaPlaybackUrlsBatch',
    'onPreviewProxyReady',
    'subscribePlayhead',
    'getPlayhead'
  ]) {
    assert.ok(dts.includes(symbol), `vendor-types.d.ts must declare ${symbol}`)
  }

  const bundles = [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]

  for (const [specifier, bundle] of bundles) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (match) => match[1]
    )
    assert.ok(valueExports.length > 0, `Expected value exports in ${specifier}`)
    const missing = valueExports.filter((name) => !(name in bundle))
    assert.deepEqual(missing, [], `Ghost value exports in ${specifier}: ${JSON.stringify(missing)}`)

    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (match) => match[1]
    )
    const seen = new Set()
    const duplicates = []
    for (const name of allDecls) {
      if (seen.has(name)) duplicates.push(name)
      seen.add(name)
    }
    assert.deepEqual(duplicates, [], `Duplicate export declarations in ${specifier}: ${JSON.stringify(duplicates)}`)
  }
})
