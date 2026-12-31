// Item #1217 DaVinci Multi-Timeline + Pillars 6/6B/7/8 — plugin vendor sync regression suite:
// 1. Pinned Core SHA `8c4bec6beb2e55b50112e6093a7c1cd97cdab3ae`, 11/11 vendor files, 10/10 chunks < 512,000 B (< 500 KiB), 0 B protected diff
// 2. Synced vendor JS/CSS includes `timeline-tab-bar`, `TimelineSequence`, `reconcileOrphanedWorkingTurns`,
//    `project-switcher-popover`, and `github-version-history` markers
// 3. Multi-timeline pure helpers + `WorkbenchStore` multi-timeline atomic undo/redo + `reconcileOrphanedWorkingTurns`
// 4. `50` MCP tools (incl. `ovs_manage_timelines`, `ovs_git_version_control`, & Wave 4 tools), zero ghost exports, and zero duplicate declarations in `src/editor/vendor-types.d.ts`

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { TOOLS } from './mcp-server.mjs'

const {
  TimelineSequenceSchema,
  createBlankStudioProject,
  createRationalTime,
  createTimelineInProject,
  deleteTimelineInProject,
  duplicateTimelineInProject,
  getActiveTimelineId,
  getProjectTimelines,
  importTimelinesIntoProject,
  renameTimelineInProject,
  switchTimelineInProject,
  syncActiveTimelineSnapshot
} = coreSchemaBundle
const { VENDOR_PROVENANCE, WorkbenchStore } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '8c4bec6beb2e55b50112e6093a7c1cd97cdab3ae'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

function extractModuleBlock(dts, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dts.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`, 'm'))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1217 (1): provenance pins 8c4bec6beb2e55b50112e6093a7c1cd97cdab3ae, 11/11 vendor files, 10/10 chunks < 512,000 B, and 0 B protected diff', () => {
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

test('Item #1217 (2): bundled vendor JS includes multi-timeline, topbar switcher, Git rollback, and turn reconciliation markers', () => {
  const coreSchemaCode = fs.readFileSync(path.join(VENDOR_DIR, 'core-schema.js'), 'utf8')
  const uiCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const componentsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const modalsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')

  assert.ok(componentsCode.includes('timeline-tab-bar'), 'workbench-components.js must include timeline-tab-bar')
  assert.ok(coreSchemaCode.includes('TimelineSequence'), 'core-schema.js must include TimelineSequence')
  assert.ok(uiCode.includes('TimelineSequence'), 'workbench-ui.js must include TimelineSequence')
  assert.ok(uiCode.includes('reconcileOrphanedWorkingTurns'), 'workbench-ui.js must include reconcileOrphanedWorkingTurns')
  assert.ok(modalsCode.includes('project-switcher-popover'), 'workbench-modals.js must include project-switcher-popover')
  assert.ok(modalsCode.includes('github-version-history'), 'workbench-modals.js must include github-version-history')
})

test('Item #1217 (3): multi-timeline helpers, WorkbenchStore atomic undo/redo, and reconcileOrphanedWorkingTurns work cleanly', () => {
  const project = createBlankStudioProject({ name: 'Main Cut', fps: 24, width: 1920, height: 1080 })
  assert.equal(getActiveTimelineId(project), 'tl_main')
  assert.equal(getProjectTimelines(project).length, 1)

  const withSecond = createTimelineInProject(project, {
    id: 'tl_vertical',
    name: '9:16 Vertical',
    settings: { width: 1080, height: 1920 }
  })
  assert.equal(getActiveTimelineId(withSecond), 'tl_vertical')
  assert.equal(withSecond.settings.width, 1080)
  assert.equal(withSecond.settings.height, 1920)
  assert.equal(getProjectTimelines(withSecond).length, 2)
  assert.ok(TimelineSequenceSchema.safeParse(withSecond.timelines[1]).success)

  const duplicated = duplicateTimelineInProject(withSecond, 'tl_vertical', { id: 'tl_vert_copy', name: 'Vertical B' })
  assert.equal(getProjectTimelines(duplicated).length, 3)
  assert.equal(getActiveTimelineId(duplicated), 'tl_vert_copy')

  const renamed = renameTimelineInProject(duplicated, 'tl_vert_copy', 'Vertical C')
  assert.equal(getProjectTimelines(renamed).find((t) => t.id === 'tl_vert_copy')?.name, 'Vertical C')

  const switched = switchTimelineInProject(renamed, 'tl_main')
  assert.equal(getActiveTimelineId(switched), 'tl_main')
  assert.equal(switched.settings.width, 1920)

  const deleted = deleteTimelineInProject(switched, 'tl_vert_copy')
  assert.equal(getProjectTimelines(deleted).length, 2)

  const external = createBlankStudioProject({ name: 'External Cut', fps: 30, width: 1280, height: 720 })
  const imported = importTimelinesIntoProject(deleted, external, { namePrefix: '[Ext]' })
  assert.equal(getProjectTimelines(imported).length, 3)

  const synced = syncActiveTimelineSnapshot(imported)
  assert.equal(synced.timelines.length, 3)

  // Verify WorkbenchStore multi-timeline + atomic undo/redo + reconcileOrphanedWorkingTurns
  const store = new WorkbenchStore({
    ...project,
    collaborationRoom: {
      roomMode: 'orca_linked_group',
      defaultResponderBotId: 'director-bot',
      linkedBotIds: ['director-bot'],
      messages: [
        {
          messageId: 'msg_orphan',
          senderType: 'bot',
          senderId: 'director-bot',
          senderName: 'Director',
          content: '已发送给「Director」，正在处理…',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'orca-plugin',
          createdAtIso: '2026-12-22T00:00:00.000Z',
          turnTrace: {
            turnId: 'turn_orphan',
            state: 'working',
            orcaChatId: 'chat_dead',
            startedAtMs: 1_000,
            toolCalls: [
              {
                callId: 'call_1',
                toolName: 'ovs_get_state',
                argsPreview: '{}',
                durationMs: 10,
                status: 'running',
                outputSummary: ''
              }
            ]
          }
        }
      ]
    }
  })

  try {
    assert.equal(store.createTimeline({ id: 'tl_reel', name: 'Reel 2', settings: { width: 1080, height: 1920 } }), true)
    assert.equal(store.getSnapshot().project.activeTimelineId, 'tl_reel')
    store.scrubPlayhead(createRationalTime(24, 24))
    assert.equal(store.switchTimeline('tl_main'), true)
    assert.equal(store.getSnapshot().project.activeTimelineId, 'tl_main')
    assert.equal(store.undo(), true)
    assert.equal(store.getSnapshot().project.activeTimelineId, 'tl_reel')
    assert.equal(store.redo(), true)
    assert.equal(store.getSnapshot().project.activeTimelineId, 'tl_main')

    const reconciled = store.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: new Set(),
      activeWorkingChatIds: new Set(),
      nowMs: 120_000
    })
    assert.equal(reconciled, 1)
    const msg = store.getSnapshot().project.collaborationRoom?.messages[0]
    assert.equal(msg?.turnTrace?.state, 'interrupted')
    assert.equal(msg?.turnTrace?.toolCalls[0]?.status, 'interrupted')
  } finally {
    store.dispose?.()
  }

  // Ensure all 9 pure helpers are identically exported from workbench-ui.js as well
  for (const helperName of [
    'TimelineSequenceSchema',
    'getActiveTimelineId',
    'getProjectTimelines',
    'syncActiveTimelineSnapshot',
    'createTimelineInProject',
    'duplicateTimelineInProject',
    'switchTimelineInProject',
    'renameTimelineInProject',
    'deleteTimelineInProject',
    'importTimelinesIntoProject'
  ]) {
    assert.ok(helperName in workbenchUiBundle, `workbench-ui.js must export ${helperName}`)
    assert.ok(helperName in coreSchemaBundle, `core-schema.js must export ${helperName}`)
  }
})

test('Item #1217 (4): 62 MCP tools and vendor-types.d.ts has zero ghost exports and zero duplicates', () => {
  assert.equal(TOOLS.length, 62, `Expected exact 62 MCP tools, got ${TOOLS.length}`)

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  assert.equal(dts.includes('cancelWorkingTurn'), false, 'cancelWorkingTurn does not exist in Core and must not be in vendor-types.d.ts')

  for (const symbol of [
    'TimelineSequence',
    'TimelineSequenceSchema',
    'timelines',
    'activeTimelineId',
    'getActiveTimelineId',
    'getProjectTimelines',
    'syncActiveTimelineSnapshot',
    'createTimelineInProject',
    'duplicateTimelineInProject',
    'switchTimelineInProject',
    'renameTimelineInProject',
    'deleteTimelineInProject',
    'importTimelinesIntoProject',
    'reconcileOrphanedWorkingTurns',
    'setActivePendingMessageIds',
    'sanitizeProjectForSave',
    'importProjectAsTimelineDialog',
    'listGitHubAccountRepos',
    'openExternalGitHubUrl',
    'listGitVersionHistory',
    'rollbackGitVersion',
    'createGitCheckpoint',
    'listLocalProjects',
    'openLocalProjectByPath',
    'GitHubAccountContextResult',
    'GitVersionHistoryResult',
    'GitRollbackResult',
    'CreateGitCheckpointResult',
    'LocalProjectSummary',
    'OpenKnownProjectResult'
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
