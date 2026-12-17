import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import test from 'node:test'
import { createBlankStudioProject } from './editor/vendor/core-schema.js'
import {
  isBotPresenceActive,
  WorkbenchStore
} from './editor/vendor/workbench-ui.js'

const VENDOR_DIR = new URL('./editor/vendor/', import.meta.url)
const PINNED_CORE_SHA = 'e0c0dd6a294051e983c555079727534be8aac969'
const PROACTIVE_CHUNK_LIMIT = 505 * 1024
const COMPONENT_MODAL_LIMIT = 500 * 1024

test('Item #1068 AC-4 & AC-5: provenance pins Core SHA, lists 10 chunks with exact SHA-256, every chunk < 505 KiB, and workbench-components/modals < 500 KiB', () => {
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', VENDOR_DIR), 'utf8'))
  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...provenance.files.map((entry) => entry.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)
  assert.ok(expectedFiles.includes('workbench-modals.js'))
  assert.ok(expectedFiles.includes('workbench-components.js'))

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(new URL(file, VENDOR_DIR))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < 524_288, `${file} (${buf.length} B) must be < 524,288 B`)
    assert.ok(buf.length < PROACTIVE_CHUNK_LIMIT, `${file} (${buf.length} B) must be < 505 KiB (${PROACTIVE_CHUNK_LIMIT} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const componentsBytes = fs.statSync(new URL('workbench-components.js', VENDOR_DIR)).size
  const modalsBytes = fs.statSync(new URL('workbench-modals.js', VENDOR_DIR)).size
  assert.ok(componentsBytes < COMPONENT_MODAL_LIMIT, `workbench-components.js (${componentsBytes} B) must be < 500 KiB`)
  assert.ok(modalsBytes < COMPONENT_MODAL_LIMIT, `workbench-modals.js (${modalsBytes} B) must be < 500 KiB`)
})

test('Item #1068 AC-3: isBotPresenceActive rejects idle, accepts active non-stale statuses, non-UI tools yield 0 cursors, and zero glide drift symbols exist', () => {
  const nowMs = Date.now()
  const freshIso = new Date(nowMs).toISOString()

  assert.equal(
    isBotPresenceActive({
      botId: 'director-bot',
      role: 'director-bot',
      displayNameZh: '分镜导演',
      colorHex: '#4F46E5',
      status: 'idle',
      targetAnchor: 'track:V1',
      actionBubbleZh: '待命',
      updatedAtIso: freshIso,
      ttlMs: 8000
    }, nowMs),
    false
  )

  for (const status of ['editing', 'writing', 'reviewing', 'planning', 'working']) {
    assert.equal(
      isBotPresenceActive({
        botId: 'director-bot',
        role: 'director-bot',
        displayNameZh: '分镜导演',
        colorHex: '#4F46E5',
        status,
        targetAnchor: 'track:V1',
        actionBubbleZh: '处理中',
        updatedAtIso: freshIso,
        ttlMs: 8000
      }, nowMs),
      true,
      `Expected status=${status} to be active`
    )
  }

  const forbiddenGlideSymbols = [
    'workingGlideTimer',
    'scheduleWorkingGlide',
    'ROLE_GLIDE_ANCHORS',
    'ROLE_GLIDE_OFFSETS'
  ]
  for (const entry of fs.readdirSync(VENDOR_DIR).filter((name) => name.endsWith('.js'))) {
    const code = fs.readFileSync(new URL(entry, VENDOR_DIR), 'utf8')
    for (const sym of forbiddenGlideSymbols) {
      assert.equal(code.includes(sym), false, `Forbidden glide symbol ${sym} found in ${entry}`)
    }
  }

  const store = new WorkbenchStore(createBlankStudioProject({ fps: 24 }))
  try {
    const nonUiTools = ['read_file', 'run_command', 'search_web', 'orchestration', 'grep', 'bash']
    store.appendCollaborationMessages(
      nonUiTools.map((toolName, index) => ({
        messageId: `msg_non_ui_${index}`,
        senderType: 'bot',
        senderId: `bot_${index}`,
        senderName: `Bot ${index}`,
        content: `Running ${toolName}`,
        mentions: [],
        routedToBotIds: [`bot_${index}`],
        sourceCarrier: 'desktop-standalone',
        createdAtIso: freshIso,
        turnTrace: {
          turnId: `turn_non_ui_${index}`,
          state: 'working',
          toolCalls: [{ callId: `tc_${index}`, toolName, argsPreview: '', outputSummary: 'running', durationMs: 0, status: 'running' }],
          activitySteps: [{ stepId: `step_${index}`, kind: 'tool', label: toolName, toolName, state: 'running' }]
        }
      })),
      [],
      false
    )
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])

    store.appendCollaborationMessages([
      {
        messageId: 'msg_ui_grade',
        senderType: 'bot',
        senderId: 'visual-grade-bot',
        senderName: '调色师',
        content: '正在调色',
        mentions: [],
        routedToBotIds: ['visual-grade-bot'],
        sourceCarrier: 'desktop-standalone',
        createdAtIso: freshIso,
        turnTrace: {
          turnId: 'turn_ui_grade',
          state: 'working',
          toolCalls: [{ callId: 'tc_grade', toolName: 'update_color_grade', argsPreview: '', outputSummary: 'running', durationMs: 0, status: 'running' }],
          activitySteps: [{ stepId: 'step_grade', kind: 'tool', label: '调色', toolName: 'update_color_grade', state: 'running' }]
        }
      }
    ], [], false)
    const active = store.getSnapshot().ephemeralBotPresence
    assert.equal(active.length, 1)
    assert.equal(active[0].status, 'working')
    assert.equal(active[0].targetAnchor, 'zone:pro_inspector')

    store.updateCollaborationMessageTurnState('msg_ui_grade', 'done', { recordHistory: false })
    assert.deepEqual(store.getSnapshot().ephemeralBotPresence, [])
  } finally {
    store.dispose()
  }
})

test('Item #1068 AC-2: bundled UI chunks contain transparent Orca CLI write-boundary notice copy in zh-CN and en-US', () => {
  const componentsJs = fs.readFileSync(new URL('workbench-components.js', VENDOR_DIR), 'utf8')
  const modalsJs = fs.readFileSync(new URL('workbench-modals.js', VENDOR_DIR), 'utf8')

  assert.match(componentsJs, /orca-group-boundary-note/)
  assert.match(componentsJs, /会同步同群侧聊实时进度；受限于 Orca CLI 边界/)
  assert.match(componentsJs, /Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries/)
  assert.match(componentsJs, /cannot write directly into Orca's native Group room window from outside/)

  assert.match(modalsJs, /orca-popover-group-boundary-note/)
  assert.match(modalsJs, /会同步同群侧聊实时进度；受限于 Orca CLI 边界/)
  assert.match(modalsJs, /Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries/)
})
