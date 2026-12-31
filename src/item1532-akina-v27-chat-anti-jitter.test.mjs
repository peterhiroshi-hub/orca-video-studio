import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'

const { createInitialProject, normalizeSessionChatId } = coreSchemaBundle
const { VENDOR_PROVENANCE, WorkbenchStore } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1532-akina-v27-core'
const PINNED_CORE_SHA = '07f5080f38efa0cab70fb66f95d59f1a5133fc11'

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

test('Item #1532 Akina 2.7 (1): provenance pins Core 07f5080f, all vendor chunks < 512,000 B, and offline purity holds', () => {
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
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be strictly < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)

    const text = buf.toString('utf8')
    assert.equal(
      /https?:\/\/(?!127\.0\.0\.1|localhost)/i.test(text),
      false,
      `${file} must not contain external network/CDN URLs`
    )
    assert.equal(/\beval\s*\(|\bnew\s+Function\s*\(/.test(text), false, `${file} must not contain eval/new Function`)
    assert.equal(/\borca\s*\./.test(text), false, `${file} must not contain direct orca.* globals`)
  }
})

test('Item #1532 Akina 2.7 (2): vendored core-schema.js exports normalizeSessionChatId and handles chat:/orca_session_id: prefixes', () => {
  assert.equal(typeof normalizeSessionChatId, 'function')
  assert.equal(normalizeSessionChatId('chat:Conv-ABC-123'), 'conv-abc-123')
  assert.equal(normalizeSessionChatId('orca_session_id:Conv-ABC-123'), 'conv-abc-123')
  assert.equal(normalizeSessionChatId('  orca_session_id:chat:XYZ_99  '), 'xyz_99')
  assert.equal(normalizeSessionChatId('CHAT:ORCA_SESSION_ID:MixedCase'), 'mixedcase')
  assert.equal(normalizeSessionChatId(''), '')
  assert.equal(normalizeSessionChatId(null), '')
  assert.equal(normalizeSessionChatId(undefined), '')
})

test('Item #1532 Akina 2.7 (3): vendored UI CSS/components expose anti-jitter markers and WorkbenchStore suppresses oscillation', async () => {
  const css = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.css'), 'utf8')
  assert.match(css, /overflow-anchor:\s*auto/)
  assert.ok(css.includes('tabular-nums'), 'workbench-ui.css missing tabular-nums')
  assert.ok(css.includes('.ovs-chat-jump-to-latest'), 'workbench-ui.css missing .ovs-chat-jump-to-latest')
  assert.ok(css.includes('.ovs-live-elapsed'), 'workbench-ui.css missing .ovs-live-elapsed')

  const stylesJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui-styles.js'), 'utf8')
  assert.match(stylesJs, /overflow-anchor:\s*auto/)
  assert.ok(stylesJs.includes('tabular-nums'), 'workbench-ui-styles.js missing tabular-nums')

  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  for (const marker of [
    'chat-jump-to-latest-btn',
    'ovs-chat-jump-to-latest',
    'live-elapsed-suffix',
    'ovs-live-elapsed'
  ]) {
    assert.ok(componentsJs.includes(marker), `workbench-components.js missing #1532 marker: ${marker}`)
  }

  // WorkbenchStore live-status semantic dedupe & chat-ID prefix reconciliation anti-oscillation
  const store = new WorkbenchStore(createInitialProject())
  let notifications = 0
  const unsub = store.subscribe(() => {
    notifications += 1
  })
  try {
    store.setTeamLiveStatus([
      {
        botId: 'director-bot',
        state: 'working',
        activeChatId: 'chat:conv-1',
        activeChatIds: ['chat:conv-1', 'orca_session_id:conv-2'],
        activeSessionCount: 2
      }
    ])
    assert.equal(notifications, 1)

    // Semantically identical update (same bot/state/chats) must not re-emit
    store.setTeamLiveStatus([
      {
        botId: 'director-bot',
        state: 'working',
        activeChatId: 'chat:conv-1',
        activeChatIds: ['chat:conv-1', 'orca_session_id:conv-2'],
        activeSessionCount: 2
      }
    ])
    assert.equal(notifications, 1)

    // Changing activeChatIds must emit
    store.setTeamLiveStatus([
      {
        botId: 'director-bot',
        state: 'working',
        activeChatId: 'chat:conv-1',
        activeChatIds: ['chat:conv-1'],
        activeSessionCount: 1
      }
    ])
    assert.equal(notifications, 2)
  } finally {
    unsub()
  }

  // Inject a working message bound to `chat:conv-live` and verify normalized ID prevents false orphan interruption
  const nowIso = new Date().toISOString()
  const makeLiveMsg = (extraTrace = {}) => ({
    messageId: 'msg-1532-live',
    senderType: 'bot',
    senderId: 'director-bot',
    senderName: 'Director',
    content: 'Working on shot...',
    mentions: [],
    routedToBotIds: [],
    sourceCarrier: 'orca-plugin',
    createdAtIso: nowIso,
    orcaChatId: 'chat:conv-live',
    readOnlySideChat: true,
    turnTrace: {
      turnId: 'turn-1532-live',
      state: 'working',
      startedAtMs: Date.now() - 1000,
      orcaChatId: 'chat:conv-live',
      thinkingSummary: 'Inspecting cuts',
      toolCalls: [],
      activitySteps: [
        {
          stepId: 's_1',
          kind: 'tool',
          label: 'Align beats',
          toolName: 'align_beats',
          state: 'running'
        }
      ],
      ...extraTrace
    }
  })

  await store.mergeOrcaGroupHistory([makeLiveMsg()], { proposeActions: false })
  const baseRevision = store.getSnapshot().project.revision

  // Identical repeated poll must produce 0 revision bumps
  await store.mergeOrcaGroupHistory([makeLiveMsg()], { proposeActions: false })
  assert.equal(store.getSnapshot().project.revision, baseRevision)

  const kept = store.reconcileOrphanedWorkingTurns({
    activePendingMessageIds: new Set(),
    activeWorkingChatIds: new Set(['orca_session_id:CONV-LIVE'])
  })
  assert.equal(kept, 0, 'Normalized activeWorkingChatIds must match chat: vs orca_session_id:')
  const stillWorking = store
    .getSnapshot()
    .project.collaborationRoom?.messages.find((m) => m.messageId === 'msg-1532-live')
  assert.equal(stillWorking?.turnTrace?.state, 'working')

  // Once genuinely missing from activeWorkingChatIds, it transitions to interrupted
  const interruptedCount = store.reconcileOrphanedWorkingTurns({
    activePendingMessageIds: new Set(),
    activeWorkingChatIds: new Set()
  })
  assert.equal(interruptedCount, 1)
  const afterInterrupt = store
    .getSnapshot()
    .project.collaborationRoom?.messages.find((m) => m.messageId === 'msg-1532-live')
  assert.equal(afterInterrupt?.turnTrace?.state, 'interrupted')

  // Re-delivering the identical stale working snapshot without confirmed live chat must not flip back to working
  await store.mergeOrcaGroupHistory([makeLiveMsg()], { proposeActions: false })
  const afterStaleReplay = store
    .getSnapshot()
    .project.collaborationRoom?.messages.find((m) => m.messageId === 'msg-1532-live')
  assert.equal(afterStaleReplay?.turnTrace?.state, 'interrupted')
})

test('Item #1532 Akina 2.7 (4): 14/14 shared parity, 78/78 Core skills, THIRD_PARTY_NOTICES.md & 0 B protected diff', () => {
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
