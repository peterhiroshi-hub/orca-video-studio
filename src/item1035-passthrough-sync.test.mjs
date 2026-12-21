import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  buildOvsContextHeader,
  createBlankStudioProject,
  createStandaloneProvider,
  DEFAULT_BUILTIN_OVS_SKILLS,
  splitRoleSoulSections
} from './editor/vendor/core-schema.js'
import { VENDOR_PROVENANCE, WorkbenchStore } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '98382cc82f761064c4e7dcb35598ba8fe33ab96b'
const STRICT_500_KIB = 500 * 1024 // 512,000 B
const STRICT_512_KIB = 512 * 1024 // 524,288 B

test('Item #1035 + #1018 (BO-12): provenance pins Core SHA, 10/10 chunks match SHA-256, and EVERY chunk is strictly < 500 KiB', () => {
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

  for (const requiredChunk of [
    'workbench-components.js',
    'workbench-modals.js',
    'workbench-ui.js',
    'core-schema.js',
    'ovs-engines.js'
  ]) {
    assert.ok(expectedFiles.includes(requiredChunk), `Missing expected vendor chunk ${requiredChunk}`)
  }

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be strictly < 500 KiB (${STRICT_500_KIB} B)`)
    assert.ok(buf.length < STRICT_512_KIB, `${file} (${buf.length} B) must be strictly < 512 KiB (${STRICT_512_KIB} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }
})

test('Item #1035 + #1018 (BO-12): vendor bundles contain 1:1 composer testids, routed popovers/modals in workbench-modals, and clean offline purity', () => {
  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const modalsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  const syncScript = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'sync-workbench-ui.mjs'), 'utf8')

  // 1:1 composer controls & context footer
  for (const testId of [
    'composer-plus-menu-btn',
    'composer-replies-picker',
    'composer-guardrail-btn',
    'composer-model-picker',
    'composer-context-footer'
  ]) {
    assert.ok(componentsJs.includes(testId), `workbench-components.js missing 1:1 composer testid ${testId}`)
  }

  // New modals/popovers routed into workbench-modals.js
  for (const modalTestId of [
    'composer-plus-menu-popover',
    'composer-replies-popover',
    'composer-model-popover',
    'member-session-popover',
    'cost-ledger-panel',
    'team-role-soul-modal',
    'manage-studio-bots-drawer',
    'team-setup-wizard-modal',
    'model-gateway-settings-modal',
    'export-modal',
    'github-sync-popover',
    'orca-bots-popover',
    'plugin-proposals-popover',
    'system-status-popover',
    'settings-section-external-engines'
  ]) {
    assert.ok(modalsJs.includes(modalTestId), `workbench-modals.js missing routed modal/popover testid ${modalTestId}`)
  }

  for (const componentName of [
    'ComposerGuardrailPopover.tsx',
    'ComposerModelPopover.tsx',
    'ComposerPlusPopover.tsx',
    'ComposerRepliesPopover.tsx',
    'MemberSessionPopover.tsx',
    'TeamRoleSoulEditorModal.tsx'
  ]) {
    assert.ok(syncScript.includes(componentName), `scripts/sync-workbench-ui.mjs must explicitly route ${componentName}`)
  }

  // Offline purity across all 10 chunks
  for (const entry of fs.readdirSync(VENDOR_DIR).filter((name) => name.endsWith('.js') || name.endsWith('.css'))) {
    const text = fs.readFileSync(path.join(VENDOR_DIR, entry), 'utf8')
    assert.doesNotMatch(text, /\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/, entry)
    assert.doesNotMatch(text, /\beval\s*\(|\bnew\s+Function\s*\(/, entry)
    assert.doesNotMatch(text, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b/, entry)
    assert.doesNotMatch(text, /\borca\s*\./, entry)
    assert.doesNotMatch(text, /https?:\/\/(?!127\.0\.0\.1|localhost)/i, entry)
    assert.doesNotMatch(
      text,
      /\b(?:WebGLRenderer|troika-three-text|EffectComposer|RenderPass|EffectPass|BloomEffect|GlitchEffect|GodRaysEffect)\b/,
      entry
    )
  }

  // TypeScript ambient declarations stay synced with AgentOrchestrationProvider & StandaloneProvider
  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  assert.ok(dts.includes('interface AgentOrchestrationProvider'))
  assert.ok(dts.includes('function createStandaloneProvider'))
})

test('Item #1035 + #1018 (BO-12): synced core-schema StandaloneProvider executes full offline AgentOrchestrationProvider lifecycle', async () => {
  const store = new WorkbenchStore(createBlankStudioProject({ fps: 24 }))
  try {
    assert.equal(store.getSnapshot().project.settings.fps, 24)
  } finally {
    store.dispose()
  }

  const turns = []
  const provider = createStandaloneProvider({
    environments: [{ id: 'local', label: '本机 (Local)', isLocal: true, reachable: true }],
    engines: [{ agentId: 'codex', displayName: 'Codex', isDefault: true, supportsExplicitModelFlag: true }],
    modelsByAgent: {
      codex: [
        {
          modelId: 'gpt-6.3-astra',
          label: 'GPT-6.3-Astra',
          isDefault: true,
          efforts: ['low', 'medium', 'high', 'xhigh'],
          defaultEffort: 'high',
          effortsKnown: true
        }
      ]
    },
    onSendTurn: ({ session, text, deliveryMode }) => {
      turns.push({ sessionId: session.sessionId, text, deliveryMode })
      return { replyText: `ACK:${deliveryMode}` }
    }
  })

  assert.equal(provider.providerId, 'standalone')
  const envs = await provider.listEnvironments()
  assert.equal(envs[0].id, 'local')
  const engines = await provider.listInstalledEngines('local')
  assert.equal(engines[0].agentId, 'codex')
  const models = await provider.listEngineModels('local', 'codex')
  assert.equal(models[0].modelId, 'gpt-6.3-astra')

  const ensured = await provider.ensureMemberSession({
    environmentId: 'local',
    memberId: 'director-bot',
    agentId: 'codex',
    modelId: 'gpt-6.3-astra',
    effort: 'high'
  })
  assert.equal(ensured.ok, true)

  const renamed = await provider.renameSession('local', ensured.session.sessionId, '片头分镜会话')
  assert.equal(renamed.ok, true)
  const listed = await provider.listMemberSessions('local', 'director-bot')
  assert.equal(listed[0].title, '片头分镜会话')

  const header = buildOvsContextHeader({
    projectPath: '/tmp/demo.ovs.json',
    revision: 3,
    carrier: 'orca-plugin'
  })
  assert.match(header, /rev=3/)
  assert.match(header, /carrier="orca-plugin"/)

  const sent = await provider.sendTurn({
    environmentId: 'local',
    sessionId: ensured.session.sessionId,
    text: '生成片头节奏',
    deliveryMode: 'steer_now',
    projectContextHeader: header
  })
  assert.equal(sent.ok, true)
  assert.equal(sent.replyText, 'ACK:steer_now')
  assert.equal(turns.length, 1)

  const replayed = await provider.sendTurn({
    environmentId: 'local',
    sessionId: ensured.session.sessionId,
    text: '生成片头节奏',
    deliveryMode: 'steer_now',
    retryRequestId: sent.requestId
  })
  assert.equal(replayed.ok, true)
  assert.equal(replayed.replayed, true)
  assert.equal(turns.length, 1)

  const approval = await provider.resolveRuntimeApproval({
    environmentId: 'local',
    kind: 'worker_permission',
    dispatchId: 'disp_1',
    approvalId: 'appr_1',
    decision: 'approve',
    reason: '允许生成片头分镜素材'
  })
  assert.equal(approval.ok, true)

  const skills = await provider.listSkills('local')
  assert.deepEqual(skills, DEFAULT_BUILTIN_OVS_SKILLS)

  const parsedSoul = splitRoleSoulSections('# Role\n\neditable persona\n\n## Red Lines\n- never leak keys\n')
  assert.match(parsedSoul.lockedRedLines, /never leak keys/)
  assert.match(parsedSoul.editableBody, /editable persona/)
  assert.match(parsedSoul.redLinesSha256, /^[0-9a-f]{64}$/)
})

test('Item #1035 + #1018 (BO-12): four protected files remain byte-for-byte unchanged relative to locked baseline', () => {
  const lockedBaselineSha = '3549990ceec9e1c7d210d060b1ca5c8a19000054'
  const expectedProtectedHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }

  for (const [relPath, expectedSha] of Object.entries(expectedProtectedHashes)) {
    const buf = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(createHash('sha256').update(buf).digest('hex'), expectedSha, `${relPath} SHA-256 drifted`)
  }

  if (fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    const changedProtected = execFileSync(
      'git',
      ['diff', '--name-only', lockedBaselineSha, '--', ...Object.keys(expectedProtectedHashes)],
      { cwd: REPO_ROOT, encoding: 'utf8' }
    ).trim()
    assert.equal(changedProtected, '', `Protected files must have 0 B diff against ${lockedBaselineSha}: ${changedProtected}`)
  }
})
