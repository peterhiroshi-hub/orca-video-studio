// Item #1375 Plugin Parity, permissionMode 5-Mode Enum Sync & Dual-TMPDIR Vendor Sync Tests.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  ACTIVE_STUDIO_SESSION_FILENAME,
  readActiveStudioSessionPointer,
  syncActiveSessionFromState,
  validateActiveSessionPointer,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import {
  EXECUTION_PERMISSION_MODES,
  buildActiveSessionPointerFromState
} from './wave3-bridge-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '4e419012403d35826166466b3547b5b765a45346'
const STRICT_512K_BYTES = 512_000

const EXPECTED_FIVE_MODES = [
  'ask_before_generating',
  'generate_without_asking',
  'auto_execute',
  'plan_only',
  'auto_within_budget'
]

const EXPECTED_SYNCED_SHA256 = {
  'src/wave3-bridge-core.mjs': '56352ea024ec05a54233f9a226d6b9bd06a02623e5d1a5ca71ef9d31797bad0c',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/mcp-server.mjs': 'bbd53d7cc7de269ce43ac986693928d1f6c1998aaadbb3be81c46f9d300b3e50',
  'src/aesthetic-mcp-core.mjs': 'b8aab4e5d1e0b4fcd5501ee62e1e2335ed8fc0fef5533aa0a16c1771b5729a25',
  'skills/ovs-cinematic-taste/SKILL.md': 'acb443496e8ccb1557f5f0dfc70d1b37a8400a6d29bfa19b46f1744f7326c562',
  'skills/ovs-studio-operator/references/media-library.md':
    '582e7544292cedbd06d7a063cde32921b2d54ad4fc7c18a27752eb419b122bf0'
}

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

function extractModuleBlock(dtsSource, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dtsSource.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1375 (1): EXECUTION_PERMISSION_MODES exposes all 5 canonical modes in wave3-bridge-core and vendor-types.d.ts', () => {
  assert.equal(EXECUTION_PERMISSION_MODES.length, 5)
  assert.deepEqual([...EXECUTION_PERMISSION_MODES], EXPECTED_FIVE_MODES)

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const mode of EXPECTED_FIVE_MODES) {
    assert.ok(dts.includes(`'${mode}'`), `vendor-types.d.ts must include ExecutionPermissionMode '${mode}'`)
  }
})

test('Item #1375 (2): dual-carrier-runtime accepts all 5 permissionMode values in active-studio-session.json with 0 .bak quarantine files', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1375-perm-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  for (const mode of EXPECTED_FIVE_MODES) {
    const stateDir = path.join(tempRoot, `state-${mode}`)
    fs.mkdirSync(stateDir, { recursive: true })

    const pointer = buildActiveSessionPointerFromState(
      {
        revision: 7,
        permissionMode: mode,
        collaborationRoom: {
          defaultResponderBotId: 'director-bot',
          linkedStudioBots: ['director-bot']
        }
      },
      {
        activeProjectPath: '/tmp/project.ovs.json',
        carrier: 'desktop_app',
        nowIso: '2026-12-29T04:00:00.000Z'
      }
    )
    assert.equal(pointer.permissionMode, mode)
    assert.ok(validateActiveSessionPointer(pointer), `validateActiveSessionPointer must accept '${mode}'`)

    // Persist directly to active-studio-session.json and read back via dual-carrier-runtime
    const writeRes = writeActiveStudioSessionPointer(pointer, {
      stateDir,
      separateLiveProjectPointer: true
    })
    assert.equal(path.basename(writeRes.filePath), ACTIVE_STUDIO_SESSION_FILENAME)
    assert.equal(writeRes.pointer.permissionMode, mode)

    const readSeparate = readActiveStudioSessionPointer({
      stateDir,
      separateLiveProjectPointer: true
    })
    assert.equal(readSeparate?.permissionMode, mode)

    const readCombined = readActiveStudioSessionPointer({ stateDir })
    assert.equal(readCombined?.permissionMode, mode)

    // Also test syncActiveSessionFromState round-trip for each mode
    const syncRes = syncActiveSessionFromState(
      { revision: 8, permissionMode: mode },
      {
        stateDir,
        carrier: 'desktop_app',
        separateLiveProjectPointer: true,
        nowIso: '2026-12-29T04:01:00.000Z'
      }
    )
    assert.equal(syncRes.pointer.permissionMode, mode)
    assert.equal(
      readActiveStudioSessionPointer({ stateDir, separateLiveProjectPointer: true })?.permissionMode,
      mode
    )

    const files = fs.readdirSync(stateDir)
    const bakFiles = files.filter((name) => name.endsWith('.bak'))
    assert.deepEqual(bakFiles, [], `Mode '${mode}' must create 0 .bak quarantine files, got ${JSON.stringify(bakFiles)}`)
  }
})

test('Item #1375 (3): unknown/prototype/non-string permissionMode values remain safely rejected', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1375-invalid-perm-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const invalidModes = ['invalid_mode', '__proto__', 'constructor', 'toString', '', 42, null, undefined, {}, []]

  for (const [idx, badMode] of invalidModes.entries()) {
    const fallbackPointer = buildActiveSessionPointerFromState(
      { revision: 1, permissionMode: badMode },
      { nowIso: '2026-12-29T04:00:00.000Z' }
    )
    assert.equal(
      fallbackPointer.permissionMode,
      'ask_before_generating',
      `buildActiveSessionPointerFromState must fall back safely for invalid mode #${idx}`
    )

    const rawCandidate = {
      schemaVersion: 1,
      activeProjectPath: '/tmp/project.ovs.json',
      activeProjectRevision: 1,
      carrier: 'desktop_app',
      defaultResponderBotId: null,
      linkedStudioBots: [],
      permissionMode: badMode,
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-29T04:00:00.000Z'
    }

    assert.equal(
      validateActiveSessionPointer(rawCandidate),
      null,
      `validateActiveSessionPointer must reject invalid mode #${idx}`
    )
    assert.throws(
      () => writeActiveStudioSessionPointer(rawCandidate, { stateDir: path.join(tempRoot, `w-${idx}`), separateLiveProjectPointer: true }),
      /Invalid ActiveStudioSessionPointer payload/
    )

    // When a malformed permissionMode is written directly on disk, read quarantines it cleanly to .bak and returns null
    const stateDir = path.join(tempRoot, `disk-${idx}`)
    fs.mkdirSync(stateDir, { recursive: true })
    const filePath = path.join(stateDir, ACTIVE_STUDIO_SESSION_FILENAME)
    fs.writeFileSync(filePath, JSON.stringify(rawCandidate, null, 2), 'utf8')
    const loaded = readActiveStudioSessionPointer({ stateDir, separateLiveProjectPointer: true })
    assert.equal(loaded, null)
    const files = fs.readdirSync(stateDir)
    assert.ok(files.includes(`${ACTIVE_STUDIO_SESSION_FILENAME}.bak`))
  }
})

test('Item #1375 (4): 6/6 Core SHA-256 parity, 11/11 vendor chunks < 512,000 B pinned to 4e419012, and 0 ghost exports / 0 duplicates', () => {
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SYNCED_SHA256)) {
    assert.equal(sha256File(path.join(REPO_ROOT, relPath)), expectedSha, `SHA-256 mismatch for ${relPath}`)
  }

  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(workbenchUiBundle.VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < STRICT_512K_BYTES, `${file} (${buf.length} B) must be < ${STRICT_512K_BYTES} B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const [specifier, bundle] of [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.deepEqual(
      valueExports.filter((name) => !(name in bundle)),
      [],
      `Ghost value exports in ${specifier}`
    )
    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.equal(new Set(allDecls).size, allDecls.length, `Duplicate declarations in ${specifier}`)
  }
})
