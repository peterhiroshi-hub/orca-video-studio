// Item #1169 P1 plugin vendor sync regression suite:
// 1. Pinned Core SHA `0f856a6e3ae74490500f57e522583cf5623cfabd`, 10/10 chunks < 500 KiB (`< 512,000 B`), exact SHA-256 parity
// 2. Synced `core-schema.js` exports `ProviderBalanceSnapshotSchema` & `ProviderBalanceStatusSchema` (rejecting extra secret keys)
// 3. Synced `workbench-modals.js` includes `vault-provider-balance`, `vault-refresh-balance-btn`, `guardrail-provider-balance`, and `guardrail-refresh-balance-btn`

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  ProviderBalanceSnapshotSchema,
  ProviderBalanceStatusSchema
} from './editor/vendor/core-schema.js'
import { VENDOR_PROVENANCE } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '0f856a6e3ae74490500f57e522583cf5623cfabd'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

test('Item #1169 (1): provenance pins 0f856a6e3ae74490500f57e522583cf5623cfabd and all 10 vendor chunks are < 500 KiB with exact SHA-256', () => {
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
    assert.ok(
      buf.length < STRICT_500_KIB,
      `${file} (${buf.length} B) must be strictly < 500 KiB (${STRICT_500_KIB} B)`
    )
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }
})

test('Item #1169 (2): synced core-schema.js exports ProviderBalanceStatusSchema & ProviderBalanceSnapshotSchema and rejects extra secret keys', () => {
  for (const status of [
    'available',
    'permission_required',
    'unsupported',
    'invalid_key',
    'network_error',
    'unavailable'
  ]) {
    const parsed = ProviderBalanceStatusSchema.safeParse(status)
    assert.equal(parsed.success, true, `Expected valid status ${status}`)
  }
  assert.equal(ProviderBalanceStatusSchema.safeParse('unknown_status').success, false)

  const validSnapshot = ProviderBalanceSnapshotSchema.safeParse({
    providerId: 'fal',
    status: 'available',
    amount: 42.5,
    unit: 'usd',
    currency: 'USD',
    approxUsd: 42.5,
    formattedLabel: '$42.50',
    hintZh: '余额正常',
    checkedAtIso: '2026-12-21T00:00:00.000Z'
  })
  assert.equal(validSnapshot.success, true)

  for (const secretKey of ['rawApiKey', 'encryptedBlobBase64', 'secret', 'apiKey', 'token']) {
    const rejected = ProviderBalanceSnapshotSchema.safeParse({
      providerId: 'fal',
      status: 'available',
      formattedLabel: '$42.50',
      checkedAtIso: '2026-12-21T00:00:00.000Z',
      [secretKey]: 'sk-should-be-rejected'
    })
    assert.equal(rejected.success, false, `ProviderBalanceSnapshotSchema must reject extra key ${secretKey}`)
  }
})

test('Item #1169 (3): synced workbench-modals.js includes vault & guardrail provider balance testids and vendor-types.d.ts stays aligned', () => {
  const modalsText = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  for (const marker of [
    'vault-provider-balance',
    'vault-refresh-balance-btn',
    'guardrail-provider-balance',
    'guardrail-refresh-balance-btn'
  ]) {
    assert.ok(modalsText.includes(marker), `workbench-modals.js must include ${marker}`)
  }

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const symbol of [
    'ProviderBalanceStatus',
    'ProviderBalanceSnapshot',
    'ProviderBalanceStatusSchema',
    'ProviderBalanceSnapshotSchema',
    'VaultSecretFetchBalanceResult',
    'fetchVaultProviderBalance'
  ]) {
    assert.ok(dts.includes(symbol), `vendor-types.d.ts must declare ${symbol}`)
  }

  const hostAdapterSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'host-adapter.ts'), 'utf8')
  assert.doesNotMatch(hostAdapterSrc, /\bfetchVaultProviderBalance\s*[:(]/)
  assert.doesNotMatch(hostAdapterSrc, /\blistVaultSecrets\s*[:(]/)
  assert.doesNotMatch(hostAdapterSrc, /\bupsertVaultSecret\s*[:(]/)
})
