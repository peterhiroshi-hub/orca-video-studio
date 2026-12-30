import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import test from 'node:test'
import { createBlankStudioProject } from './editor/vendor/core-schema.js'
import {
  createInitialProject,
  isBotPresenceActive,
  WorkbenchStore
} from './editor/vendor/workbench-ui.js'
import { WORKBENCH_UI_CSS } from './editor/vendor/workbench-ui-styles.js'

const VENDOR_DIR = new URL('./editor/vendor/', import.meta.url)
const PINNED_CORE_SHA = 'bf36c0021b58f2396e1f3abe7a5cd36c85209193'

test('Item #1039 pins all ten offline vendor chunks < 505 KiB (components & modals < 500 KiB) with choreography CSS rules', () => {
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', VENDOR_DIR), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.deepEqual(fs.readdirSync(VENDOR_DIR).sort(),
    [...provenance.files.map(({ file }) => file), 'provenance.json'].sort())
  assert.ok(fs.statSync(new URL('workbench-components.js', VENDOR_DIR)).size < 500 * 1024)
  assert.ok(fs.statSync(new URL('workbench-modals.js', VENDOR_DIR)).size < 500 * 1024)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(new URL(file, VENDOR_DIR))
    assert.equal(buf.length, bytes, file)
    assert.ok(buf.length < 524_288, `${file} must remain strictly < 524,288 B`)
    assert.ok(buf.length < 505 * 1024, `${file} must remain strictly < 505 KiB`)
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
  assert.ok(/\.failures=0,[\w$]+&&\(([\w$]+)\.expiresAt=Math\.min\(\1\.maxWallClockAt,Date\.now\(\)\+[\w$]+\)/.test(ui))
  assert.ok(/\+\+([\w$]+)\.failures<3\)return;\1\.blocked=!0/.test(ui))
  const mergeIdx = ui.lastIndexOf('.mergeOrcaGroupHistory(')
  const historyBeforeMerge = ui.slice(0, mergeIdx).slice(-300)
  const historyAfterMerge = ui.slice(mergeIdx, mergeIdx + 600)
  assert.match(historyBeforeMerge, /\.turnTrace\?\.state==="working"/)
  assert.match(historyAfterMerge, /\.findConvergedCollaborationMessage\(([\w$]+),[\w$]+\.target\.turnTag\)/)
  assert.match(historyAfterMerge, /\.delete\([\w$]+\)/)
})

function makeUiToolWorkingMessage(messageId, botId, senderName, toolName, label, createdAtIso) {
  return {
    messageId,
    senderType: 'bot',
    senderId: botId,
    senderName,
    content: label,
    mentions: [],
    routedToBotIds: [botId],
    sourceCarrier: 'desktop-standalone',
    createdAtIso,
    turnTrace: {
      turnId: `turn_${messageId}`,
      state: 'working',
      toolCalls: [{ callId: `tc_${messageId}`, toolName, argsPreview: '', outputSummary: label, durationMs: 0, status: 'running' }],
      activitySteps: [{ stepId: `s_${messageId}`, kind: 'tool', label, toolName, state: 'running' }]
    }
  }
}

test('Item #1039 / #1068 AC-3 WorkbenchStore rejects idle & non-UI status cursors, synthesizes UI-only cursors without timer drift, and triggers staggered drop choreography', () => {
  const base = createBlankStudioProject({ fps: 24 })
  const store = new WorkbenchStore(base)
  const nowMs = Date.now()
  const nowIso = new Date(nowMs).toISOString()

  try {
    // 0. isBotPresenceActive rejects idle and vendor bundles contain zero glide drift symbols
    assert.equal(
      isBotPresenceActive({
        botId: 'director-bot',
        role: 'director-bot',
        displayNameZh: '分镜导演',
        colorHex: '#4F46E5',
        status: 'idle',
        targetAnchor: 'track:V1',
        actionBubbleZh: '待命',
        updatedAtIso: nowIso,
        ttlMs: 8000
      }, nowMs),
      false
    )
    const uiBundle = fs.readFileSync(new URL('workbench-ui.js', VENDOR_DIR), 'utf8')
    for (const forbidden of ['workingGlideTimer', 'scheduleWorkingGlide', 'ROLE_GLIDE_ANCHORS', 'ROLE_GLIDE_OFFSETS']) {
      assert.equal(uiBundle.includes(forbidden), false, `workbench-ui.js must not contain ${forbidden}`)
    }

    // 1. Idle/ready/offline AND plain teamLiveStatus working bots never fabricate synthetic cursors
    store.setTeamLiveStatus([
      { botId: 'director-bot', state: 'ready', activeSummary: '待命' },
      { botId: 'visual-grade-bot', state: 'idle' },
      { botId: 'audio-beat-bot', state: 'offline' }
    ])
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])
    store.setTeamLiveStatus([
      { botId: 'director-bot', state: 'working', activeSummary: '构思镜头' },
      { botId: 'visual-grade-bot', state: 'working', activeSummary: '正在调色' }
    ])
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])

    // 2. Active UI-editing tool calls synthesize distinct-color ephemeral cursors without touching project.botPresence
    store.appendCollaborationMessages([
      makeUiToolWorkingMessage('msg_dir', 'director-bot', '分镜导演', 'add_shot_clip', '构思镜头', nowIso),
      makeUiToolWorkingMessage('msg_grade', 'visual-grade-bot', '视觉调色', 'update_color_grade', '正在调色', nowIso),
      makeUiToolWorkingMessage('msg_sub', 'edit-export-bot', '字幕导出', 'upsert_subtitle', '写入字幕', nowIso)
    ], [], false)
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
    assert.ok(workingSnap.ephemeralBotPresence.every((entry) => entry.status === 'working'))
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
  const nowIso = new Date().toISOString()

  try {
    // 1. Two bots sharing a role on active UI-editing tools still get distinct botIds, display names, and colors
    store.appendCollaborationMessages([
      makeUiToolWorkingMessage('msg_alpha', 'custom-director-alpha', '分镜导演', 'add_shot_clip', '分镜 A', nowIso),
      makeUiToolWorkingMessage('msg_beta', 'custom-director-beta', '分镜导演', 'add_shot_clip', '分镜 B', nowIso)
    ], [], false)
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
