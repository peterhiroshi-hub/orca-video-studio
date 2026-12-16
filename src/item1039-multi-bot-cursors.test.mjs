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
const PINNED_CORE_SHA = 'f39e65f5c4cc86e9de0073a8b37b047ab09aeec4'

test('Item #1039 pins all nine offline vendor chunks < 524,288 B with choreography CSS rules', () => {
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', VENDOR_DIR), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 9)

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
