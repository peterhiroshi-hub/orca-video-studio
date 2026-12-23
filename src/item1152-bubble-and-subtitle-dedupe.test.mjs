// Item #1152 P2 plugin vendor sync regression suite:
// 1. Pinned Core SHA `13a4ec20665d9cb2633d5841544c208776f1384e`, 10/10 chunks < 500 KiB (`< 512,000 B`), exact SHA-256 parity
// 2. Synced `WorkbenchStore` `working`-bubble convergence (optimistic placeholder, side-chat, multi-bot concurrent streaming)
// 3. Synced `WorkbenchStore` `upsert_subtitle` deduplication & converged batch idempotency with clean undo stack

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createBlankStudioProject } from './editor/vendor/core-schema.js'
import { VENDOR_PROVENANCE, WorkbenchStore } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '13a4ec20665d9cb2633d5841544c208776f1384e'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

function getSubtitleCues(project) {
  const track = project.tracks.find((t) => t.kind === 'subtitle')
  return track ? track.clips.flatMap((c) => c.subtitleCues ?? []) : []
}

function makeActionReply(actions) {
  return `已完成字幕\n\`\`\`ovs-actions\n${JSON.stringify(actions)}\n\`\`\``
}

test('Item #1152 (1): provenance pins 13a4ec20665d9cb2633d5841544c208776f1384e and all 10 vendor chunks are < 500 KiB with exact SHA-256', () => {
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
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be strictly < 500 KiB (${STRICT_500_KIB} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }
})

test('Item #1152 (2): synced WorkbenchStore converges optimistic, side-chat, and multi-bot working bubbles cleanly', async () => {
  assert.equal(typeof WorkbenchStore.prototype.findConvergedCollaborationMessage, 'function')

  const now = Date.now()
  const store = new WorkbenchStore(createBlankStudioProject({ fps: 30 }))
  try {
    // A + C: Bot A & Bot B optimistic working placeholders
    store.appendCollaborationMessages(
      [
        {
          messageId: 'msg_orca_turn-1152-a',
          senderType: 'bot',
          senderId: 'bot-a',
          senderName: '导演 Bot A',
          content: '正在生成开场镜头…',
          mentions: [],
          routedToBotIds: ['bot-a'],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-a',
          createdAtIso: new Date(now).toISOString(),
          turnTrace: {
            turnId: 'turn-1152-a',
            state: 'working',
            toolCalls: [],
            orcaChatId: 'chat-bot-a',
            startedAtMs: now
          }
        },
        {
          messageId: 'msg_orca_turn-1152-b',
          senderType: 'bot',
          senderId: 'bot-b',
          senderName: '剪辑 Bot B',
          content: '正在分析音轨…',
          mentions: [],
          routedToBotIds: ['bot-b'],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-b',
          createdAtIso: new Date(now + 10).toISOString(),
          turnTrace: {
            turnId: 'turn-1152-b',
            state: 'working',
            toolCalls: [],
            orcaChatId: 'chat-bot-b',
            startedAtMs: now + 10
          }
        }
      ],
      [],
      false
    )
    assert.equal(
      store.getCollaborationRoom().messages.filter((m) => m.turnTrace?.state === 'working').length,
      2
    )

    // Only Bot A finishes via untagged history message
    await store.mergeOrcaGroupHistory(
      [
        {
          messageId: 'msg_orca_history_sha_1152_a',
          senderType: 'bot',
          senderId: 'bot-a',
          senderName: '导演 Bot A',
          content: '开场镜头已完成。',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-a',
          createdAtIso: new Date(now + 500).toISOString()
        }
      ],
      { proposeActions: false }
    )

    const botMsgs = store.getCollaborationRoom().messages.filter((m) => m.senderType === 'bot')
    const botAMsgs = botMsgs.filter((m) => m.senderId === 'bot-a')
    const botBMsgs = botMsgs.filter((m) => m.senderId === 'bot-b')
    assert.equal(botAMsgs.length, 1)
    assert.equal(botAMsgs[0].messageId, 'msg_orca_history_sha_1152_a')
    assert.notEqual(botAMsgs[0].turnTrace?.state, 'working')
    assert.equal(
      store.findConvergedCollaborationMessage('msg_orca_turn-1152-a', 'turn-1152-a')?.messageId,
      'msg_orca_history_sha_1152_a'
    )

    assert.equal(botBMsgs.length, 1)
    assert.equal(botBMsgs[0].messageId, 'msg_orca_turn-1152-b')
    assert.equal(botBMsgs[0].turnTrace?.state, 'working')

    // B: Pass 2 readOnlySideChat working entry superseded by terminal done entry with new ID
    await store.mergeOrcaGroupHistory(
      [
        {
          messageId: 'msg_orca_side_working_hash1',
          senderType: 'bot',
          senderId: 'bot-c',
          senderName: '调色 Bot C',
          content: '正在调色…',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'side-chat-c1',
          readOnlySideChat: true,
          createdAtIso: new Date(now + 1000).toISOString(),
          turnTrace: {
            turnId: 'side_side-chat-c1',
            state: 'working',
            toolCalls: [],
            orcaChatId: 'side-chat-c1'
          }
        }
      ],
      { proposeActions: false }
    )
    await store.mergeOrcaGroupHistory(
      [
        {
          messageId: 'msg_orca_side_done_hash2',
          senderType: 'bot',
          senderId: 'bot-c',
          senderName: '调色 Bot C',
          content: '调色已完成。',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'side-chat-c1',
          readOnlySideChat: true,
          createdAtIso: new Date(now + 2000).toISOString(),
          turnTrace: {
            turnId: 'side_side-chat-c1',
            state: 'done',
            toolCalls: [],
            orcaChatId: 'side-chat-c1'
          }
        }
      ],
      { proposeActions: false }
    )
    const botCMsgs = store.getCollaborationRoom().messages.filter((m) => m.senderId === 'bot-c')
    assert.equal(botCMsgs.length, 1)
    assert.equal(botCMsgs[0].messageId, 'msg_orca_side_done_hash2')
    assert.equal(botCMsgs[0].turnTrace?.state, 'done')
  } finally {
    store.dispose()
  }
})

test('Item #1152 (3): synced WorkbenchStore deduplicates upsert_subtitle across batches and converged replies with clean undo', async () => {
  const now = Date.now()
  const storeA = new WorkbenchStore(createBlankStudioProject({ fps: 30 }))
  try {
    const rawReply = makeActionReply([{ type: 'upsert_subtitle', text: 'GT-R 传奇回归', startSec: 1, endSec: 3 }])

    storeA.appendCollaborationMessages(
      [
        {
          messageId: 'msg_orca_turn-sub-1',
          senderType: 'bot',
          senderId: 'bot-a',
          senderName: '导演 Bot A',
          content: '正在等待回复…',
          mentions: [],
          routedToBotIds: ['bot-a'],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-a',
          createdAtIso: new Date(now).toISOString(),
          turnTrace: {
            turnId: 'turn-sub-1',
            state: 'working',
            toolCalls: [],
            orcaChatId: 'chat-bot-a',
            startedAtMs: now
          }
        }
      ],
      [],
      false
    )

    await storeA.mergeOrcaGroupHistory(
      [
        {
          messageId: 'msg_orca_history_sub_sha1',
          senderType: 'bot',
          senderId: 'bot-a',
          senderName: '导演 Bot A',
          content: rawReply,
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-a',
          createdAtIso: new Date(now + 400).toISOString()
        }
      ],
      { proposeActions: true }
    )

    // Live reply arrives for converged turn -> executes once onto converged bubble
    await storeA.receiveChatActionReply({
      messageId: 'msg_orca_turn-sub-1',
      senderType: 'bot',
      senderId: 'bot-a',
      senderName: '导演 Bot A',
      content: rawReply,
      mentions: [],
      routedToBotIds: ['bot-a'],
      sourceCarrier: 'desktop-standalone',
      orcaChatId: 'chat-bot-a',
      createdAtIso: new Date(now + 500).toISOString(),
      turnTrace: {
        turnId: 'turn-sub-1',
        state: 'done',
        toolCalls: [],
        orcaChatId: 'chat-bot-a',
        startedAtMs: now
      }
    })

    // Replays / adoptChatActions must not duplicate or push extra undo entries
    await storeA.adoptChatActions('msg_orca_history_sub_sha1')
    await storeA.receiveChatActionReply({
      messageId: 'msg_orca_history_sub_sha1',
      senderType: 'bot',
      senderId: 'bot-a',
      senderName: '导演 Bot A',
      content: rawReply,
      mentions: [],
      routedToBotIds: [],
      sourceCarrier: 'desktop-standalone',
      orcaChatId: 'chat-bot-a',
      createdAtIso: new Date(now + 600).toISOString(),
      turnTrace: { turnId: 'msg_orca_history_sub_sha1', state: 'done', toolCalls: [] }
    })

    // Separate batch with trimmed-identical text & identical frame range (30..90 at 30fps) -> deduplicates in-place
    await storeA.receiveChatActionReply({
      messageId: 'msg_orca_turn-sub-dup',
      senderType: 'bot',
      senderId: 'bot-a',
      senderName: '导演 Bot A',
      content: makeActionReply([{ type: 'upsert_subtitle', text: '  GT-R 传奇回归  ', startFrame: 30, endFrame: 90 }]),
      mentions: [],
      routedToBotIds: ['bot-a'],
      sourceCarrier: 'desktop-standalone',
      orcaChatId: 'chat-bot-a',
      createdAtIso: new Date(now + 700).toISOString(),
      turnTrace: { turnId: 'turn-sub-dup', state: 'done', toolCalls: [] }
    })

    const cues = getSubtitleCues(storeA.getSnapshot().project)
    assert.equal(cues.length, 1)
    assert.equal(cues[0].text.trim(), 'GT-R 传奇回归')

    // Distinct text at same frame range -> 2 cues; explicit subtitleId updates in-place
    await storeA.receiveChatActionReply({
      messageId: 'msg_orca_turn-sub-distinct',
      senderType: 'bot',
      senderId: 'bot-a',
      senderName: '导演 Bot A',
      content: makeActionReply([
        { type: 'upsert_subtitle', text: '第二句旁白', startFrame: 30, endFrame: 90 },
        { type: 'upsert_subtitle', subtitleId: 'fixed-sub-1', text: '初版字幕', startSec: 0, endSec: 2 },
        { type: 'upsert_subtitle', subtitleId: 'fixed-sub-1', text: '终版字幕', startSec: 1, endSec: 4 }
      ]),
      mentions: [],
      routedToBotIds: ['bot-a'],
      sourceCarrier: 'desktop-standalone',
      orcaChatId: 'chat-bot-a',
      createdAtIso: new Date(now + 800).toISOString(),
      turnTrace: { turnId: 'turn-sub-distinct', state: 'done', toolCalls: [] }
    })

    const finalCues = getSubtitleCues(storeA.getSnapshot().project)
    assert.equal(finalCues.length, 3)
    const explicitCue = finalCues.find((c) => c.id === 'fixed-sub-1')
    assert.ok(explicitCue)
    assert.equal(explicitCue.text, '终版字幕')
    assert.equal(explicitCue.range.startTime.value / explicitCue.range.startTime.rate, 1)
    assert.equal(explicitCue.range.duration.value / explicitCue.range.duration.rate, 3)
  } finally {
    storeA.dispose()
  }

  // Subcase B: converged replay leaves strictly 1 undo step
  const storeB = new WorkbenchStore(createBlankStudioProject({ fps: 30 }))
  try {
    const rawReply = makeActionReply([{ type: 'upsert_subtitle', text: '东瀛战神降临', startSec: 0, endSec: 2 }])
    await storeB.receiveChatActionReply({
      messageId: 'msg_orca_turn-sub-2',
      senderType: 'bot',
      senderId: 'bot-a',
      senderName: '导演 Bot A',
      content: rawReply,
      mentions: [],
      routedToBotIds: ['bot-a'],
      sourceCarrier: 'desktop-standalone',
      orcaChatId: 'chat-bot-a',
      createdAtIso: new Date(now).toISOString(),
      turnTrace: { turnId: 'turn-sub-2', state: 'done', toolCalls: [], orcaChatId: 'chat-bot-a', startedAtMs: now }
    })
    await storeB.mergeOrcaGroupHistory(
      [
        {
          messageId: 'msg_orca_history_sub_sha2',
          senderType: 'bot',
          senderId: 'bot-a',
          senderName: '导演 Bot A',
          content: rawReply,
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'desktop-standalone',
          orcaChatId: 'chat-bot-a',
          createdAtIso: new Date(now + 300).toISOString()
        }
      ],
      { proposeActions: true }
    )
    await storeB.adoptChatActions('msg_orca_history_sub_sha2')

    assert.equal(getSubtitleCues(storeB.getSnapshot().project).length, 1)
    assert.equal(storeB.getCollaborationRoom().messages.length, 1)
    assert.equal(storeB.undo(), true)
    assert.equal(getSubtitleCues(storeB.getSnapshot().project).length, 0)
    assert.equal(storeB.undo(), false)
  } finally {
    storeB.dispose()
  }
})
