import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import test from 'node:test'
import { createBlankStudioProject } from './editor/vendor/core-schema.js'
import {
  createInitialProject,
  WorkbenchStore
} from './editor/vendor/workbench-ui.js'
import { WORKBENCH_UI_CSS } from './editor/vendor/workbench-ui-styles.js'

const VENDOR_DIR = new URL('./editor/vendor/', import.meta.url)
const PINNED_CORE_SHA = '4ff925b2a90864aff218ebaf7f56a8699cf10d9a'

test('Item #1039 pins all nine offline vendor chunks < 524,288 B with choreography CSS rules', () => {
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', VENDOR_DIR), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 9)
  assert.deepEqual(fs.readdirSync(VENDOR_DIR).sort(),
    [...provenance.files.map(({ file }) => file), 'provenance.json'].sort())
  assert.ok(fs.statSync(new URL('workbench-components.js', VENDOR_DIR)).size < 518 * 1024)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(new URL(file, VENDOR_DIR))
    assert.equal(buf.length, bytes, file)
    assert.ok(buf.length < 524_288, `${file} must remain strictly < 524,288 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, file)
  }

  assert.match(WORKBENCH_UI_CSS, /\.ovs-choreo-enter\b/)
  assert.match(WORKBENCH_UI_CSS, /\.bot-cursor-status-idle\b/)
  assert.match(WORKBENCH_UI_CSS, /prefers-reduced-motion:\s*reduce/)
})

test('Item #1066 renews working turns, tolerates transient failures and clears completed turns on history sync', () => {
  const bundle = fs.readFileSync(new URL('workbench-ui.js', VENDOR_DIR), 'utf8')
  assert.ok(bundle.includes('|Orca 对话异常结束|'), 'abnormal outcomes must match the terminal poll error pattern')
  // Match stable properties rather than minified local names.
  const ui = bundle.replace(/\s+/g, '')
  assert.ok(/\.failures=0,\w+&&\((\w+)\.expiresAt=Math\.min\(\1\.maxWallClockAt,Date\.now\(\)\+\w+\)/.test(ui))
  assert.ok(/\+\+(\w+)\.failures<3\)return;\1\.blocked=!0/.test(ui))
  const history = ui.slice(0, ui.lastIndexOf('.mergeOrcaGroupHistory(')).slice(-600)
  assert.match(history, /\.turnTrace\.state!=="done"\)continue/)
  assert.match(history, /\.target\.botId!==\w+\.senderId\|\|\(\w+\.delete\((\w+)\),\w+\.updateCollaborationMessageTurnState\(\1,"done"/)
})

test('Item #1039 WorkbenchStore synthesizes ephemeral multi-bot cursors and staggered choreography without polluting persisted botPresence or revision', () => {
  const base = createBlankStudioProject({ fps: 24 })
  const store = new WorkbenchStore(base)

  try {
    // 1. Idle/ready/offline bots never fabricate synthetic cursors
    store.setTeamLiveStatus([
      { botId: 'director-bot', state: 'ready', activeSummary: '待命' },
      { botId: 'visual-grade-bot', state: 'idle' },
      { botId: 'audio-beat-bot', state: 'offline' }
    ])
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])

    // 2. Working bots synthesize distinct-color ephemeral cursors without touching project.botPresence
    const revBeforeWorking = store.getSnapshot().project.revision
    store.setTeamLiveStatus([
      { botId: 'director-bot', state: 'working', activeSummary: '构思镜头' },
      { botId: 'visual-grade-bot', state: 'working', activeSummary: '正在调色' },
      { botId: 'edit-export-bot', state: 'working', activeSummary: '写入字幕' }
    ])
    const workingSnap = store.getSnapshot()
    assert.equal(workingSnap.project.revision, revBeforeWorking)
    assert.equal(workingSnap.project.botPresence, undefined)
    assert.ok(workingSnap.ephemeralBotPresence.length >= 3)
    assert.equal(
      new Set(workingSnap.ephemeralBotPresence.map((entry) => entry.colorHex)).size,
      workingSnap.ephemeralBotPresence.length
    )

    // 3. External timeline drop diff triggers staggered choreoEnteringTargets and cleanly cancels
    const incoming = createInitialProject({ id: base.id, fps: 24 })
    incoming.revision = revBeforeWorking + 1
    store.mergeExternalProjectDocument(incoming)
    const choreoSnap = store.getSnapshot()
    assert.ok(Object.keys(choreoSnap.choreoEnteringTargets).length >= 1)
    assert.equal(choreoSnap.project.botPresence?.length ?? 0, 0)

    store.cancelChoreography()
    assert.deepEqual(store.getSnapshot().choreoEnteringTargets, {})
  } finally {
    store.dispose()
  }
})

test('Item #1039 R1 synced vendor bundle preserves distinct custom-bot cursors, pause toggle, project switch reset, and safe dispose', () => {
  const projectA = createBlankStudioProject({ id: 'proj_r1_a', fps: 24 })
  const store = new WorkbenchStore(projectA)

  try {
    // 1. Two bots sharing a role still get distinct botIds, display names, and colors
    store.setTeamLiveStatus([
      { botId: 'custom-director-alpha', role: 'director', state: 'working', activeSummary: '分镜 A' },
      { botId: 'custom-director-beta', role: 'director', state: 'working', activeSummary: '分镜 B' }
    ])
    const snap = store.getSnapshot()
    assert.equal(snap.ephemeralBotPresence.length, 2)
    assert.equal(new Set(snap.ephemeralBotPresence.map((entry) => entry.botId)).size, 2)
    assert.equal(new Set(snap.ephemeralBotPresence.map((entry) => entry.displayNameZh)).size, 2)
    assert.equal(new Set(snap.ephemeralBotPresence.map((entry) => entry.colorHex)).size, 2)

    // 2. setCursorsPaused(true) freezes choreography timers while preserving active cursors, then resumes cleanly
    store.setCursorsPaused(true)
    assert.equal(store.getSnapshot().ephemeralBotPresence.length, 2)
    store.setCursorsPaused(false)
    assert.equal(store.getSnapshot().ephemeralBotPresence.length, 2)

    // 3. Switching project ID clears stale team live cursors
    const projectB = createInitialProject({ id: 'proj_r1_b', fps: 24 })
    store.applyExternalProjectDocument(projectB)
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])
  } finally {
    store.dispose()
    store.cancelChoreography()
    store.setCursorsPaused(true)
  }
})
