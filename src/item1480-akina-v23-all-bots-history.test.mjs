import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  createStandaloneProvider,
  isStrictCliIdentifier,
  ReadMemberSessionHistoryInputSchema,
  ReadMemberSessionHistoryResultSchema
} from './editor/vendor/core-schema.js'
import { VENDOR_PROVENANCE, WorkbenchStore, createInitialProject } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1480-r3-core'
const PINNED_CORE_SHA = '40df313b2c9d13acc59dd3f1945e1c963bfa718f'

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

test('Item #1480 Akina 2.3 (1): vendor bundles expose all-bots filter bar, session switcher markers, Core 40df313b pin & < 512,000 B budgets', () => {
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be strictly < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  for (const marker of [
    'bots-history-filter-bar',
    'bots-filter-all-btn',
    'bots-single-bot-session-bar',
    'inline-session-switcher-btn',
    'back-to-unified-stream-btn',
    'quick-mention-bot-btn',
    'team-live-pill-'
  ]) {
    assert.ok(componentsJs.includes(marker), `workbench-components.js missing Akina 2.3 marker: ${marker}`)
  }

  const modalsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  for (const marker of ['session-member-tabs', 'session-member-tab-', 'session-inspect-']) {
    assert.ok(modalsJs.includes(marker), `workbench-modals.js missing Akina 2.3 marker: ${marker}`)
  }

  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  assert.equal(reactVendor.includes('ovs-offline://www.w3.org/2000/svg'), false)

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  assert.ok(dts.includes('readMemberSessionHistory?:'))
  assert.ok(dts.includes('interface ReadMemberSessionHistoryResult'))
  assert.ok(dts.includes('orcaChatTitle?: string'))
})

test('Item #1480 Akina 2.3 (2): StandaloneProvider readMemberSessionHistory enforces member ownership & WorkbenchStore preserves orcaChatTitle', async () => {
  const parsedInput = ReadMemberSessionHistoryInputSchema.parse({
    environmentId: 'local',
    memberId: 'director-bot',
    sessionId: 'sess-alpha',
    limit: 20
  })
  assert.equal(parsedInput.memberId, 'director-bot')

  const provider = createStandaloneProvider({
    environments: [{ id: 'local', label: '本机 (Local)', isLocal: true, reachable: true }],
    engines: [{ agentId: 'codex', displayName: 'Codex', isDefault: true, supportsExplicitModelFlag: true }]
  })

  const ensured = await provider.ensureMemberSession({
    environmentId: 'local',
    memberId: 'director-bot',
    sessionTitle: '分镜审片会话'
  })
  assert.equal(ensured.ok, true)

  await provider.sendTurn({
    environmentId: 'local',
    sessionId: ensured.session.sessionId,
    text: '检查片头三秒构图与色调',
    deliveryMode: 'queue'
  })

  const unowned = await provider.readMemberSessionHistory({
    environmentId: 'local',
    memberId: 'audio-beat-bot',
    sessionId: ensured.session.sessionId
  })
  assert.equal(unowned.ok, false)
  assert.deepEqual(unowned.messages, [])

  const owned = await provider.readMemberSessionHistory({
    environmentId: 'local',
    memberId: 'director-bot',
    sessionId: ensured.session.sessionId,
    limit: 10
  })
  const validated = ReadMemberSessionHistoryResultSchema.parse(owned)
  assert.equal(validated.ok, true)
  assert.equal(validated.sessionTitle, '分镜审片会话')
  assert.equal(validated.messages.length, 1)
  assert.equal(validated.messages[0].readOnlySideChat, true)

  // CORE-P2-01 regression: single orca_session_id: prefix is accepted when allowed,
  // while double-prefixed orca_session_id:orca_session_id:sess-1 must be rejected.
  assert.equal(isStrictCliIdentifier('sess-1'), true)
  assert.equal(isStrictCliIdentifier('orca_session_id:sess-1', { allowSessionPrefix: true }), true)
  assert.equal(
    isStrictCliIdentifier('orca_session_id:orca_session_id:sess-1', { allowSessionPrefix: true }),
    false
  )
  assert.equal(
    ReadMemberSessionHistoryInputSchema.safeParse({
      environmentId: 'local',
      memberId: 'director-bot',
      sessionId: 'orca_session_id:sess-1'
    }).success,
    true
  )
  assert.equal(
    ReadMemberSessionHistoryInputSchema.safeParse({
      environmentId: 'local',
      memberId: 'director-bot',
      sessionId: 'orca_session_id:orca_session_id:sess-1'
    }).success,
    false
  )

  const store = new WorkbenchStore(createInitialProject('Akina 2.3 Test'))
  try {
    store.mergeOrcaGroupHistory([
      {
        messageId: 'msg_1480_trace',
        senderType: 'bot',
        senderId: 'director-bot',
        senderName: '分镜导演',
        content: '已完成片头节拍对齐',
        mentions: [],
        routedToBotIds: ['director-bot'],
        sourceCarrier: 'orca-plugin',
        orcaChatId: 'chat_dir_1',
        turnTrace: {
          turnId: 'turn_1480_1',
          state: 'done',
          toolCalls: [],
          orcaChatId: 'chat_dir_1',
          orcaChatTitle: '分镜导演 · 主会话'
        },
        createdAtIso: '2026-12-30T12:00:00.000Z'
      }
    ])
    const msgs = store.getSnapshot().project.collaborationRoom?.messages ?? []
    const found = msgs.find((m) => m.messageId === 'msg_1480_trace')
    assert.equal(found?.turnTrace?.orcaChatTitle, '分镜导演 · 主会话')
  } finally {
    store.dispose()
  }
})

test('Item #1480 Akina 2.3 (3): 14/14 shared parity, 78/78 skills, THIRD_PARTY_NOTICES.md & 0 B protected diff', () => {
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
