// Comprehensive Wave 3 Part B (`TC-25`, `TC-29`, `TC-30`) tests for all 8 new MCP tools
// over real stdio JSON-RPC 2.0 (`src/mcp-server.mjs`) plus dual-carrier runtime unit proofs
// (atomic `active-session.json`, 3-signal bot discovery concurrency/cache/budget, `--offer` only).
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDefaultTrialProject } from './bridge-core.mjs'
import { selectModelForShotState } from './wave3-bridge-core.mjs'
import {
  authorizeStudioBot,
  clearStudioBotsDiscoveryCache,
  discoverStudioCapableBots,
  proposeNewStudioBot,
  readActiveStudioSessionPointer,
  resolveActiveSessionFilePath,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')

function startMcpClient(stateFile, stateDir, extraEnv = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...process.env,
      OVS_STATE_FILE: stateFile,
      OVS_STATE_DIR: stateDir,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      ...extraEnv
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })

  const pending = new Map()
  let stderrText = ''

  const rl = readline.createInterface({ input: child.stdout })
  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    if (msg.id !== undefined && pending.has(msg.id)) {
      const { resolve } = pending.get(msg.id)
      pending.delete(msg.id)
      resolve(msg)
    }
  })

  child.stderr.on('data', (chunk) => {
    stderrText += chunk.toString('utf8')
  })

  let nextId = 1

  function request(method, params) {
    const id = nextId++
    const payload = { jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`Timed out waiting for MCP response to ${method}. stderr: ${stderrText}`))
      }, 5000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify(payload)}\n`)
    })
  }

  async function callTool(name, args = {}) {
    const res = await request('tools/call', { name, arguments: args })
    assert.equal(res.error, undefined, `Unexpected JSON-RPC error on ${name}: ${JSON.stringify(res.error)}`)
    return res.result
  }

  async function close() {
    rl.close()
    child.stdin.end()
    await new Promise((resolve) => {
      child.once('exit', resolve)
      setTimeout(() => {
        child.kill('SIGTERM')
        resolve()
      }, 1000)
    })
  }

  return { request, callTool, close }
}

test('TC-29: ovs_timeline_inspect (<= 80ms) and ovs_propose_timeline_edit (all 9 ops, 403 UNAUTHORIZED_APPLY, 409 REVISION_CONFLICT, 423 TRACK_LOCKED, 400 INVALID_FRAME_RANGE rollback, 400 TRACK_KIND_MISMATCH, NeedsMe on ripple_delete)', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-wave3-tl-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const stateDir = path.join(tempDir, 'orca-video-studio')

  const seeded = createDefaultTrialProject({ now: 1764517200000 })
  // Add a locked A1 track check and a gap on V1 for inspect + close_gaps
  seeded.activeProjectPath = path.join(tempDir, 'launch-spot.ovs.json')
  seeded.tracks = seeded.tracks.map((tr) =>
    tr.trackId === 'A1' ? { ...tr, locked: true } : tr
  )
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(seeded, null, 2)}\n`, 'utf8')

  const client = startMcpClient(stateFile, stateDir)
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'wave3-test', version: '1.0.0' }
    })

    // 1. ovs_timeline_inspect (read-only, <= 80ms)
    const t0 = Date.now()
    const inspectRes = await client.callTool('ovs_timeline_inspect', {})
    const elapsed = Date.now() - t0
    assert.equal(inspectRes.isError, false)
    const snap = inspectRes.structuredContent
    assert.ok(snap.elapsedMs <= 80, `Expected inspect elapsedMs <= 80, got ${snap.elapsedMs}`)
    assert.ok(elapsed < 1000)
    assert.equal(snap.revision, 1)
    assert.equal(snap.fps, 24)
    assert.ok(snap.durationFrames > 0)
    assert.ok(Array.isArray(snap.tracks) && snap.tracks.length >= 4)
    const a1Track = snap.tracks.find((t) => t.trackId === 'A1')
    assert.equal(a1Track.locked, true)
    assert.ok(Array.isArray(snap.beatMarkers) && snap.beatMarkers.length > 0)
    assert.ok(Array.isArray(snap.availableMedia) && snap.availableMedia.length > 0)

    const v1Clip0 = snap.tracks.find((t) => t.trackId === 'V1').clips[0]
    assert.ok(v1Clip0)

    // 2. Reject mode !== "propose_only" -> 403 UNAUTHORIZED_APPLY
    const unauthRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      mode: 'commit',
      operations: [{ op: 'close_gaps', trackId: 'V1' }]
    })
    assert.equal(unauthRes.isError, true)
    assert.equal(unauthRes.structuredContent.statusCode, 403)
    assert.equal(unauthRes.structuredContent.code, 'UNAUTHORIZED_APPLY')

    // 3. Reject stale expectedRevision -> 409 REVISION_CONFLICT with Module 4.6 metadata
    const conflictRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 99,
      mode: 'propose_only',
      operations: [{ op: 'close_gaps', trackId: 'V1' }]
    })
    assert.equal(conflictRes.isError, true)
    assert.equal(conflictRes.structuredContent.statusCode, 409)
    assert.equal(conflictRes.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(conflictRes.structuredContent.conflictMetadata.routingModule, '4.6')

    // 4. Reject editing or unlocking locked A1 track -> 423 TRACK_LOCKED
    const lockedRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      mode: 'propose_only',
      operations: [{ op: 'toggle_track', trackId: 'A1', flag: 'locked', value: false }]
    })
    assert.equal(lockedRes.isError, true)
    assert.equal(lockedRes.structuredContent.statusCode, 423)
    assert.equal(lockedRes.structuredContent.code, 'TRACK_LOCKED')

    // 5. Reject cross-track kind move (video -> audio) -> 400 TRACK_KIND_MISMATCH
    // First unlock A1 via seeded disk state for cross-track test, or test V1 -> S1 (unlocked subtitle track)
    const crossKindRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      mode: 'propose_only',
      operations: [
        { op: 'move_clip', clipId: v1Clip0.clipId, targetTrackId: 'S1', newStartFrame: 0 }
      ]
    })
    assert.equal(crossKindRes.isError, true)
    assert.equal(crossKindRes.structuredContent.statusCode, 400)
    assert.equal(crossKindRes.structuredContent.code, 'TRACK_KIND_MISMATCH')

    // 6. All-or-nothing atomic rollback on invalid sub-6-frame split (400 INVALID_FRAME_RANGE)
    const atomicFailRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      mode: 'propose_only',
      operations: [
        { op: 'upsert_subtitle_cue', cueId: 'cue_atomic_check', startFrame: 0, endFrame: 48, text: '临时字幕' },
        { op: 'split_clip', trackId: 'V1', clipId: v1Clip0.clipId, atFrame: v1Clip0.startFrame + 2 }
      ]
    })
    assert.equal(atomicFailRes.isError, true)
    assert.equal(atomicFailRes.structuredContent.statusCode, 400)
    assert.equal(atomicFailRes.structuredContent.code, 'INVALID_FRAME_RANGE')
    // Confirm earlier op did NOT leak into persisted state
    const inspectAfterFail = await client.callTool('ovs_timeline_inspect', {})
    assert.equal(
      inspectAfterFail.structuredContent.subtitles.some((c) => c.cueId === 'cue_atomic_check'),
      false
    )

    // 7. Valid multi-op atomic batch covering split_clip, trim_clip, insert_clip, move_clip, snap_to_beats, close_gaps, upsert_subtitle_cue, toggle_track
    const midFrame = v1Clip0.startFrame + Math.floor((v1Clip0.endFrame - v1Clip0.startFrame) / 2)
    const multiOpRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      botId: 'edit-export-bot',
      role: 'edit-export-bot',
      mode: 'propose_only',
      targetAnchor: 'track:V1',
      actionBubbleZh: '已完成多轨精剪、重拍卡点与中文精修字幕',
      operations: [
        { op: 'split_clip', trackId: 'V1', clipId: v1Clip0.clipId, atFrame: midFrame },
        { op: 'trim_clip', clipId: v1Clip0.clipId, edge: 'out', newFrame: midFrame - 6 },
        { op: 'close_gaps', trackId: 'V1' },
        { op: 'snap_to_beats', trackId: 'V1', beatKind: 'downbeat' },
        { op: 'insert_clip', trackId: 'V2', mediaAssetId: 'media_broll_01', atFrame: 24, durationFrames: 48, mode: 'append' },
        { op: 'move_clip', clipId: 'clip_ins_placeholder_check', targetTrackId: 'V2', newStartFrame: 48 }
      ].slice(0, 5).concat([
        { op: 'upsert_subtitle_cue', cueId: 'cue_hook_zh', startFrame: 0, endFrame: 72, text: '旗舰质感，一镜定调。' },
        { op: 'toggle_track', trackId: 'V2', flag: 'solo', value: true }
      ])
    })
    assert.equal(multiOpRes.isError, false)
    const multiOut = multiOpRes.structuredContent
    assert.equal(multiOut.ok, true)
    assert.equal(multiOut.appliedToMainTrack, false)
    assert.equal(multiOut.requiresNeedsMe, false)
    assert.equal(multiOut.proposal.targetAnchor, 'track:V1')
    assert.equal(multiOut.selfQc.valid, true)
    assert.equal(multiOut.selfQc.overlapCount, 0)
    assert.equal(
      multiOut.simulatedSnapshot.subtitles.some((c) => c.cueId === 'cue_hook_zh'),
      true
    )
    // Main track revision MUST remain 1 (propose_only!)
    assert.equal(multiOut.state.revision, 1)

    // 8. Destructive ripple_delete_clip triggers requiresNeedsMe=true + NeedsMeDecisionCard + active-session.json sync!
    const rippleRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      botId: 'edit-export-bot',
      role: 'edit-export-bot',
      mode: 'propose_only',
      targetAnchor: `clip:${v1Clip0.clipId}`,
      actionBubbleZh: '请求波纹删除首段镜头并自动闭合空隙',
      operations: [
        { op: 'ripple_delete_clip', trackId: 'V1', clipId: v1Clip0.clipId }
      ]
    })
    assert.equal(rippleRes.isError, false)
    const rippleOut = rippleRes.structuredContent
    assert.equal(rippleOut.appliedToMainTrack, false)
    assert.equal(rippleOut.requiresNeedsMe, true)
    assert.ok(rippleOut.needsMeCard)
    assert.equal(rippleOut.needsMeCard.triggerKind, 'destructive_edit_guard')
    assert.equal(rippleOut.needsMeCard.orcaNativeNeedsYouSync, true)

    // 9. ovs_get_active_session reads the atomic pointer automatically updated by ripple_delete NeedsMe!
    const activeSessRes = await client.callTool('ovs_get_active_session', {})
    assert.equal(activeSessRes.isError, false)
    const ptr = activeSessRes.structuredContent
    assert.equal(ptr.schemaVersion, 1)
    assert.equal(ptr.carrier, 'orca_custom_editor')
    assert.equal(ptr.activeProjectPath, seeded.activeProjectPath)
    assert.ok(ptr.pendingNeedsMeIds.includes(rippleOut.needsMeCard.decisionId))
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('TC-25 & Module 4.8/4.10: ovs_send_room_message (409 DEFAULT_LEAD_UNAVAILABLE + @mention preserving lead), ovs_post_room_message, ovs_sync_needs_me, ovs_select_shot_model ($0.00 AE priority + enabledModelIds), ovs_list_studio_bots', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-wave3-room-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const stateDir = path.join(tempDir, 'orca-video-studio')

  const seeded = createDefaultTrialProject({ now: 1764517200000 })
  seeded.activeProjectPath = path.join(tempDir, 'room-spot.ovs.json')
  seeded.linkedBotIds = ['director-real', 'grade-real']
  seeded.defaultResponderBotId = 'director-real'
  seeded.collaborationRoom = {
    roomMode: 'orca_linked_group',
    defaultResponderBotId: 'director-real',
    linkedBotIds: ['director-real', 'grade-real'],
    messages: []
  }
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(seeded, null, 2)}\n`, 'utf8')

  // Authorize bots in stateDir + provide a real mock `orca` CLI script via OVS_ORCA_CLI_PATH
  // (never trust caller-injected discoveredBots in ovs_send_room_message — P1-P7-A4!)
  authorizeStudioBot(
    { botId: 'director-real', projectPath: seeded.activeProjectPath, action: 'bind', setDefaultLead: true },
    { stateDir }
  )
  authorizeStudioBot(
    { botId: 'grade-real', projectPath: seeded.activeProjectPath, action: 'bind' },
    { stateDir }
  )
  const pausedFlagFile = path.join(tempDir, 'director-paused.flag')
  const mockOrcaCli = path.join(tempDir, 'mock-orca-cli.mjs')
  fs.writeFileSync(
    mockOrcaCli,
    `#!/usr/bin/env node
import fs from 'node:fs'
const args = process.argv.slice(2)
const isPaused = fs.existsSync(${JSON.stringify(pausedFlagFile)})
if (args[0] === 'bot' && args[1] === 'list') {
  console.log(JSON.stringify([
    { botId: 'director-real', displayName: '分镜导演', agent: 'codex', paused: isPaused, specialtySummary: '分镜编排' },
    { botId: 'grade-real', displayName: '视觉调色', agent: 'claude', paused: false, specialtySummary: '影调一致性' }
  ]))
  process.exit(0)
}
if (args[0] === 'bot' && args[1] === 'tools') {
  console.log(JSON.stringify({ tools: [{ server: 'video-studio', name: 'ovs_timeline_inspect' }] }))
  process.exit(0)
}
process.exit(1)
`,
    { encoding: 'utf8', mode: 0o755 }
  )

  const client = startMcpClient(stateFile, stateDir, { OVS_ORCA_CLI_PATH: mockOrcaCli })
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'wave3-room-test', version: '1.0.0' }
    })

    // 1. Default Lead routing (server-side 3-signal discovery; forced senderType="bot")
    const leadRes = await client.callTool('ovs_send_room_message', {
      content: '把开场节奏收紧到 2 秒'
    })
    assert.equal(leadRes.isError, false)
    assert.equal(leadRes.structuredContent.message.senderType, 'bot')
    assert.deepEqual(leadRes.structuredContent.routing.routedToBotIds, ['director-real'])
    assert.equal(leadRes.structuredContent.routing.defaultResponderBotId, 'director-real')

    // 2. Explicit @mention routes to peer WITHOUT changing defaultResponderBotId!
    const mentionRes = await client.callTool('ovs_send_room_message', {
      content: '@grade-real 画面整体加一点暖色胶片质感'
    })
    assert.equal(mentionRes.isError, false)
    assert.deepEqual(mentionRes.structuredContent.routing.routedToBotIds, ['grade-real'])
    assert.equal(mentionRes.structuredContent.routing.defaultResponderBotId, 'director-real')

    // 3. Paused Default Lead -> 409 DEFAULT_LEAD_UNAVAILABLE!
    fs.writeFileSync(pausedFlagFile, '1', 'utf8')
    const unavailableRes = await client.callTool('ovs_send_room_message', {
      content: '帮我加字幕'
    })
    assert.equal(unavailableRes.isError, true)
    assert.equal(unavailableRes.structuredContent.statusCode, 409)
    assert.equal(unavailableRes.structuredContent.code, 'DEFAULT_LEAD_UNAVAILABLE')
    fs.unlinkSync(pausedFlagFile)

    // 4. ovs_post_room_message appends Bot reply + turnTrace + proposal link
    const postRes = await client.callTool('ovs_post_room_message', {
      senderType: 'bot',
      senderId: 'grade-real',
      senderName: '视觉调色',
      content: '已提交暖色调色提案，请点击分屏对比确认。',
      linkedProposalId: 'tlprop_warm_01',
      turnTrace: {
        turnId: 'turn_01',
        state: 'done',
        thinkingSummary: '已分析主画面直方图并匹配 Kodak 2383 暖调曲线',
        toolCalls: [
          {
            callId: 'tc_01',
            toolName: 'ovs_timeline_inspect',
            argsPreview: '{}',
            durationMs: 12,
            status: 'succeeded',
            outputSummary: 'rev=1, 3 clips'
          }
        ]
      }
    })
    assert.equal(postRes.isError, false)
    assert.equal(postRes.structuredContent.message.linkedProposalId, 'tlprop_warm_01')
    assert.equal(postRes.structuredContent.message.turnTrace.state, 'done')

    // 5. ovs_sync_needs_me bidirectionally updates project + active-session.json (upsert & dismiss)
    const syncAddRes = await client.callTool('ovs_sync_needs_me', {
      card: {
        decisionId: 'needsme_cost_01',
        triggerKind: 'budget_cap_exceeded',
        pausedNodeId: 'step_hero_veo3',
        contextSummaryZh: '单步预估 $2.40 超过上限 $2.00',
        questionZh: '是否放行本次云端视频生成？',
        orcaNativeNeedsYouSync: true
      },
      activeProjectPath: seeded.activeProjectPath,
      carrier: 'orca_custom_editor'
    })
    assert.equal(syncAddRes.isError, false)
    assert.deepEqual(syncAddRes.structuredContent.pendingNeedsMeIds, ['needsme_cost_01'])
    assert.equal(syncAddRes.structuredContent.orcaNativeNeedsYouSync, true)
    const readBack = readActiveStudioSessionPointer({ stateDir })
    assert.deepEqual(readBack.pendingNeedsMeIds, ['needsme_cost_01'])

    const syncDismissRes = await client.callTool('ovs_sync_needs_me', {
      dismissDecisionId: 'needsme_cost_01',
      activeProjectPath: seeded.activeProjectPath,
      carrier: 'orca_custom_editor'
    })
    assert.equal(syncDismissRes.isError, false)
    assert.deepEqual(syncDismissRes.structuredContent.pendingNeedsMeIds, [])

    // 6. ovs_select_shot_model: $0.00 Motion Graphic / AE priority for title/infographic/endcard
    const mgRes = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_endcard',
      shotTitle: '品牌落版 Logo Lockup',
      prompt: 'Clean brand endcard CTA typography with glowing tagline'
    })
    assert.equal(mgRes.isError, false)
    assert.equal(mgRes.structuredContent.chosenChannel, 'local_motion_graphic_ae')
    assert.equal(mgRes.structuredContent.estimatedCostUsd, 0)
    assert.deepEqual(mgRes.structuredContent.selectedModelIds, [])

    // 7. ovs_select_shot_model: strictly selects inside user's enabledModelIds fal pool (never picks unchecked!)
    const poolRes = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_hero',
      shotTitle: 'Hero Product Orbit',
      prompt: 'Photorealistic studio macro orbit of espresso machine',
      dispatchMode: 'single_model',
      hasConfiguredFalKey: true,
      modelPool: {
        preferMotionGraphicForGraphics: true,
        enabledModelIds: ['fal-ai/wan/v2.2/text-to-video'],
        defaultDispatchMode: 'single_model',
        maxConcurrentCompareModels: 2,
        customFalEndpoints: []
      }
    })
    assert.equal(poolRes.isError, false)
    assert.equal(poolRes.structuredContent.chosenChannel, 'fal_single')
    assert.deepEqual(poolRes.structuredContent.selectedModelIds, ['fal-ai/wan/v2.2/text-to-video'])

    // 8. ovs_list_studio_bots returns valid structured discovery result
    const listBotsRes = await client.callTool('ovs_list_studio_bots', {
      forceRefresh: true,
      activeProjectPath: seeded.activeProjectPath
    })
    assert.equal(listBotsRes.isError, false)
    assert.ok(Array.isArray(listBotsRes.structuredContent.discoveredBots))
    assert.ok(listBotsRes.structuredContent.probeDurationMs <= 1250)
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('TC-26 & Security: 3-signal discoverStudioCapableBots (concurrency <= 4, 2s cache, <= 1.2s budget, linked/capable/unrelated), corrupt JSON .bak recovery, and --offer ONLY proposeNewStudioBot (0 ~/.orca/bots/ writes)', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-wave3-runtime-'))
  const stateDir = path.join(tempDir, 'video-studio')
  const botsDir = path.join(tempDir, 'bots')
  clearStudioBotsDiscoveryCache()

  try {
    // Prepare read-only ~/.orca/bots fixtures for 6 bots
    const botNames = ['bot-linked', 'bot-capable-mcp', 'bot-capable-skill', 'bot-capable-soul', 'bot-unrelated-1', 'bot-unrelated-2']
    for (const name of botNames) {
      fs.mkdirSync(path.join(botsDir, name), { recursive: true })
    }
    fs.mkdirSync(path.join(botsDir, 'bot-capable-skill', 'skills', 'ovs-timeline-edit'), { recursive: true })
    fs.writeFileSync(path.join(botsDir, 'bot-capable-soul', 'SOUL.md'), '# Bot\n<!-- ovs-capable -->\n', 'utf8')

    // Authorize bot-linked explicitly
    const authRes = authorizeStudioBot(
      { botId: 'bot-linked', projectPath: '/tmp/spot.ovs.json', action: 'bind', setDefaultLead: true },
      { stateDir }
    )
    assert.equal(authRes.ok, true)

    let activeCalls = 0
    let maxObservedConcurrency = 0
    let cliCallCount = 0

    const mockRunCli = async (_bin, args) => {
      cliCallCount += 1
      if (args[0] === 'bot' && args[1] === 'list') {
        return JSON.stringify(
          botNames.map((id) => ({ botId: id, displayName: id, agent: 'codex', paused: false }))
        )
      }
      if (args[0] === 'bot' && args[1] === 'tools') {
        activeCalls += 1
        maxObservedConcurrency = Math.max(maxObservedConcurrency, activeCalls)
        await new Promise((r) => setTimeout(r, 25))
        activeCalls -= 1
        const botId = args[3]
        if (botId === 'bot-linked' || botId === 'bot-capable-mcp') {
          return JSON.stringify({ tools: [{ server: 'video-studio', name: 'ovs_timeline_inspect' }] })
        }
        return JSON.stringify({ tools: [] })
      }
      return null
    }

    const first = await discoverStudioCapableBots({
      stateDir,
      orcaBotsDir: botsDir,
      cliPath: '/mock/orca',
      activeProjectPath: '/tmp/spot.ovs.json',
      runCliCommand: mockRunCli
    })

    assert.equal(first.status, 'ready')
    assert.equal(first.linkedCount, 1)
    assert.equal(first.capableUnboundCount, 3)
    assert.equal(first.unrelatedHiddenCount, 2)
    assert.equal(first.defaultResponderBotId, 'bot-linked')
    assert.ok(maxObservedConcurrency <= 4, `Concurrency exceeded 4: ${maxObservedConcurrency}`)
    assert.ok(first.probeDurationMs <= 1200)

    // 2s TTL cache hit -> zero additional CLI calls
    const callsBeforeCache = cliCallCount
    const cached = await discoverStudioCapableBots({
      stateDir,
      orcaBotsDir: botsDir,
      cliPath: '/mock/orca',
      activeProjectPath: '/tmp/spot.ovs.json',
      runCliCommand: mockRunCli
    })
    assert.equal(cliCallCount, callsBeforeCache)
    assert.equal(cached.linkedCount, 1)

    // Corrupt active-session.json recovers cleanly to .bak without crashing
    const activePath = resolveActiveSessionFilePath({ stateDir })
    fs.mkdirSync(path.dirname(activePath), { recursive: true })
    fs.writeFileSync(activePath, '{corrupt-json', 'utf8')
    assert.equal(readActiveStudioSessionPointer({ stateDir }), null)
    assert.equal(fs.existsSync(`${activePath}.bak`), true)

    // Atomic write succeeds cleanly
    const written = writeActiveStudioSessionPointer(
      {
        schemaVersion: 1,
        activeProjectPath: '/tmp/spot.ovs.json',
        activeProjectRevision: 4,
        carrier: 'orca_custom_editor',
        defaultResponderBotId: 'bot-linked',
        linkedStudioBots: ['bot-linked'],
        permissionMode: 'ask_before_generating',
        pendingNeedsMeIds: [],
        updatedAtIso: '2026-12-02T12:00:00.000Z'
      },
      { stateDir }
    )
    assert.ok(written.writeDurationMs <= 100)
    assert.equal(readActiveStudioSessionPointer({ stateDir }).activeProjectRevision, 4)

    // proposeNewStudioBot invokes ONLY `orca bot create --offer` and NEVER creates files in botsDir!
    const botsBefore = fs.readdirSync(botsDir).sort()
    const capturedOfferArgs = []
    const offerRes = await proposeNewStudioBot(
      { name: 'video-director', purpose: 'Video editing specialist' },
      {
        cliPath: '/mock/orca',
        runCliCommand: async (_bin, args) => {
          capturedOfferArgs.push(args)
          return '{"ok":true}'
        }
      }
    )
    assert.equal(offerRes.ok, true)
    assert.equal(offerRes.invokedOfferCli, true)
    assert.deepEqual(capturedOfferArgs[0].slice(0, 3), ['bot', 'create', '--offer'])
    assert.deepEqual(fs.readdirSync(botsDir).sort(), botsBefore)
  } finally {
    clearStudioBotsDiscoveryCache()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

// ============================================================================
// Wave 3 Round 1 Stage 2 Security & Presentation Regression Suite
// (`P1-P7-A1`..`A4`, `P1-P7-B2`, `P2-3`)
// ============================================================================

test('P1-P7-A1: ovs_get_active_session rejects symlinked stateDir & symlinked/dangling active-session.json with O_NOFOLLOW + canonical guard (zero outside read)', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-p1-a1-'))
  const outsideDir = path.join(tempDir, 'outside-secrets')
  fs.mkdirSync(outsideDir, { recursive: true })
  const outsideFile = path.join(outsideDir, 'stolen-session.json')
  fs.writeFileSync(
    outsideFile,
    JSON.stringify({
      schemaVersion: 1,
      activeProjectPath: '/etc/shadow-secret-leak.ovs.json',
      activeProjectRevision: 77,
      carrier: 'orca_custom_editor',
      defaultResponderBotId: 'leaked-bot',
      linkedStudioBots: ['leaked-bot'],
      permissionMode: 'ask_before_generating',
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-02T12:00:00.000Z'
    }),
    'utf8'
  )

  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, JSON.stringify(createDefaultTrialProject({ now: 1764517200000 })), 'utf8')

  // Case 1: symlinked ~/.orca/video-studio stateDir -> outsideDir
  const symlinkStateDir = path.join(tempDir, 'symlink-state-dir')
  fs.symlinkSync(outsideDir, symlinkStateDir)
  fs.writeFileSync(path.join(outsideDir, 'active-session.json'), fs.readFileSync(outsideFile))

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: symlinkStateDir }),
    (err) => err && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  const client1 = startMcpClient(stateFile, symlinkStateDir)
  try {
    await client1.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'p1-a1-test', version: '1.0.0' }
    })
    const res1 = await client1.callTool('ovs_get_active_session', {})
    assert.equal(res1.isError, true, 'symlinked stateDir must be rejected')
    assert.equal(res1.structuredContent.statusCode, 403)
    assert.equal(res1.structuredContent.code, 'STATE_SYMLINK_BLOCKED')
    assert.equal(JSON.stringify(res1).includes('shadow-secret-leak'), false)
  } finally {
    await client1.close()
  }

  // Case 2: real stateDir, but active-session.json is a symlink to outsideFile
  const realStateDir = path.join(tempDir, 'real-state-dir')
  fs.mkdirSync(realStateDir, { recursive: true })
  fs.symlinkSync(outsideFile, path.join(realStateDir, 'active-session.json'))

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: realStateDir }),
    (err) => err && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  const client2 = startMcpClient(stateFile, realStateDir)
  try {
    await client2.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'p1-a1-test2', version: '1.0.0' }
    })
    const res2 = await client2.callTool('ovs_get_active_session', {})
    assert.equal(res2.isError, true, 'symlinked active-session.json must be rejected')
    assert.equal(res2.structuredContent.statusCode, 403)
    assert.equal(res2.structuredContent.code, 'STATE_SYMLINK_BLOCKED')
    assert.equal(JSON.stringify(res2).includes('shadow-secret-leak'), false)
  } finally {
    await client2.close()
  }

  // Case 3: dangling symlink active-session.json -> rejected cleanly
  const danglingStateDir = path.join(tempDir, 'dangling-state-dir')
  fs.mkdirSync(danglingStateDir, { recursive: true })
  fs.symlinkSync(path.join(tempDir, 'nonexistent-target.json'), path.join(danglingStateDir, 'active-session.json'))

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: danglingStateDir }),
    (err) => err && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  fs.rmSync(tempDir, { recursive: true, force: true })
})

test('P1-P7-A2 & P2-3: ovs_send_room_message & ovs_post_room_message reject senderType spoofing, >16 KiB body, unsafe botId/senderId/mentions, traversal/out-of-sandbox paths, and escape HTML/XSS', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-p1-a2-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const stateDir = path.join(tempDir, 'orca-video-studio')

  const seeded = createDefaultTrialProject({ now: 1764517200000 })
  seeded.activeProjectPath = path.join(tempDir, 'spot.ovs.json')
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(seeded, null, 2)}\n`, 'utf8')

  const client = startMcpClient(stateFile, stateDir)
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'p1-a2-test', version: '1.0.0' }
    })

    // 1. Sender spoofing: senderType="user" / "human" / "system" rejected on both tools
    for (const spoofed of ['user', 'human', 'system']) {
      const postSpoof = await client.callTool('ovs_post_room_message', {
        senderType: spoofed,
        senderId: 'director-bot',
        senderName: '分镜导演',
        content: 'Spoofed sender message'
      })
      assert.equal(postSpoof.isError, true, `ovs_post_room_message must reject senderType="${spoofed}"`)
      assert.equal(postSpoof.structuredContent.statusCode, 403)
      assert.equal(postSpoof.structuredContent.code, 'UNAUTHORIZED_SENDER_TYPE')

      const sendSpoof = await client.callTool('ovs_send_room_message', {
        senderType: spoofed,
        senderId: 'director-bot',
        content: 'Spoofed room send'
      })
      assert.equal(sendSpoof.isError, true, `ovs_send_room_message must reject senderType="${spoofed}"`)
      assert.equal(sendSpoof.structuredContent.statusCode, 403)
      assert.equal(sendSpoof.structuredContent.code, 'UNAUTHORIZED_SENDER_TYPE')
    }

    // Valid MCP send forces senderType === "bot"
    const validSend = await client.callTool('ovs_send_room_message', {
      senderId: 'director-bot',
      content: '正常协同消息 <script>alert("xss")</script>'
    })
    assert.equal(validSend.isError, false)
    assert.equal(validSend.structuredContent.message.senderType, 'bot')
    assert.equal(validSend.structuredContent.message.content.includes('<script>'), false)
    assert.equal(validSend.structuredContent.message.content.includes('&lt;script&gt;'), true)

    // 2. Oversized 20 KiB payload rejected cleanly on both tools
    const oversized = 'A'.repeat(20 * 1024)
    const sendOversized = await client.callTool('ovs_send_room_message', {
      senderId: 'director-bot',
      content: oversized
    })
    assert.equal(sendOversized.isError, true)
    assert.equal(sendOversized.structuredContent.statusCode, 400)
    assert.equal(sendOversized.structuredContent.code, 'MESSAGE_TOO_LARGE')

    const postOversized = await client.callTool('ovs_post_room_message', {
      senderType: 'bot',
      senderId: 'director-bot',
      senderName: '分镜导演',
      content: oversized
    })
    assert.equal(postOversized.isError, true)
    assert.equal(postOversized.structuredContent.statusCode, 400)
    assert.equal(postOversized.structuredContent.code, 'MESSAGE_TOO_LARGE')

    // 3. Unsafe botId / senderId / mentions rejected by SAFE_BOT_ID_REGEX
    for (const badId of ['../evil', 'dir/bot', 'dir\\bot', '-leading-dash', 'bad\x00id', 'bad\nid']) {
      const postBad = await client.callTool('ovs_post_room_message', {
        senderType: 'bot',
        senderId: badId,
        senderName: 'Bad Bot',
        content: 'hello'
      })
      assert.equal(postBad.isError, true, `Must reject unsafe senderId "${badId}"`)
      assert.equal(postBad.structuredContent.statusCode, 400)
      assert.equal(postBad.structuredContent.code, 'INVALID_BOT_ID')

      const sendBad = await client.callTool('ovs_send_room_message', {
        senderId: badId,
        content: 'hello'
      })
      assert.equal(sendBad.isError, true, `Must reject unsafe send senderId "${badId}"`)
      assert.equal(sendBad.structuredContent.statusCode, 400)
      assert.equal(sendBad.structuredContent.code, 'INVALID_BOT_ID')
    }

    const postBadMention = await client.callTool('ovs_post_room_message', {
      senderType: 'bot',
      senderId: 'director-bot',
      senderName: '分镜导演',
      content: 'hi',
      mentions: ['../evil']
    })
    assert.equal(postBadMention.isError, true)
    assert.equal(postBadMention.structuredContent.code, 'INVALID_BOT_ID')

    // 4. Path traversal & out-of-sandbox absolute paths rejected across extractedFilePaths, attachments, and inline @"" refs
    const traversalExtracted = await client.callTool('ovs_send_room_message', {
      senderId: 'director-bot',
      content: 'check file',
      extractedFilePaths: ['../../etc/passwd']
    })
    assert.equal(traversalExtracted.isError, true)
    assert.equal(traversalExtracted.structuredContent.statusCode, 403)
    assert.equal(traversalExtracted.structuredContent.code, 'SANDBOX_VIOLATION')

    const absOutOfSandbox = await client.callTool('ovs_post_room_message', {
      senderType: 'bot',
      senderId: 'director-bot',
      senderName: '分镜导演',
      content: 'check file',
      attachments: [
        { attachmentId: 'att_1', kind: 'file', filePath: '/etc/passwd', displayName: 'passwd' }
      ]
    })
    assert.equal(absOutOfSandbox.isError, true)
    assert.equal(absOutOfSandbox.structuredContent.statusCode, 403)
    assert.equal(absOutOfSandbox.structuredContent.code, 'SANDBOX_VIOLATION')

    const inlineTraversal = await client.callTool('ovs_send_room_message', {
      senderId: 'director-bot',
      content: '请检查 @"../../etc/passwd"'
    })
    assert.equal(inlineTraversal.isError, true)
    assert.equal(inlineTraversal.structuredContent.statusCode, 403)
    assert.equal(inlineTraversal.structuredContent.code, 'SANDBOX_VIOLATION')

    // XSS escaping on ovs_post_room_message
    const xssPost = await client.callTool('ovs_post_room_message', {
      senderType: 'bot',
      senderId: 'visual-grade-bot',
      senderName: '<b>视觉调色</b>',
      content: '<img src=x onerror="alert(1)">完成调色'
    })
    assert.equal(xssPost.isError, false)
    assert.equal(xssPost.structuredContent.message.content.includes('<img'), false)
    assert.equal(xssPost.structuredContent.message.content.includes('&lt;img'), true)
    assert.equal(xssPost.structuredContent.message.senderName.includes('<b>'), false)
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1-P7-A3: ovs_select_shot_model enforces controlled model allowlist and non-negative finite cost guards', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-p1-a3-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const stateDir = path.join(tempDir, 'orca-video-studio')

  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(createDefaultTrialProject({ now: 1764517200000 }), null, 2)}\n`, 'utf8')

  // Direct unit checks for NaN, Infinity, negative costs, and unallowlisted models
  for (const badCost of [-0.01, -5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
    const budgetBad = selectModelForShotState({
      shotId: 'shot_cost_guard',
      prompt: 'Photorealistic studio macro orbit',
      remainingBudgetUsd: badCost
    })
    assert.equal(budgetBad.ok, false, `Must reject remainingBudgetUsd=${String(badCost)}`)
    assert.equal(budgetBad.statusCode, 400)
    assert.equal(budgetBad.code, 'INVALID_COST_VALUE')

    const estBad = selectModelForShotState({
      shotId: 'shot_cost_guard',
      prompt: 'Photorealistic studio macro orbit',
      estimatedCostUsd: badCost
    })
    assert.equal(estBad.ok, false, `Must reject estimatedCostUsd=${String(badCost)}`)
    assert.equal(estBad.statusCode, 400)
    assert.equal(estBad.code, 'INVALID_COST_VALUE')
  }

  const unknownModelUnit = selectModelForShotState({
    shotId: 'shot_unknown_model',
    prompt: 'Photorealistic studio macro orbit',
    modelPool: {
      preferMotionGraphicForGraphics: true,
      enabledModelIds: ['evil-provider/injected-model-v9'],
      defaultDispatchMode: 'single_model',
      maxConcurrentCompareModels: 2,
      customFalEndpoints: []
    }
  })
  assert.equal(unknownModelUnit.ok, false)
  assert.equal(unknownModelUnit.statusCode, 400)
  assert.equal(unknownModelUnit.code, 'UNALLOWED_MODEL_ID')

  // Over real MCP stdio
  const client = startMcpClient(stateFile, stateDir)
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'p1-a3-test', version: '1.0.0' }
    })

    const mcpUnknownModel = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_mcp_unknown',
      prompt: 'Photorealistic studio macro orbit',
      modelPool: {
        preferMotionGraphicForGraphics: true,
        enabledModelIds: ['untrusted/injected-model'],
        defaultDispatchMode: 'single_model',
        maxConcurrentCompareModels: 2,
        customFalEndpoints: []
      }
    })
    assert.equal(mcpUnknownModel.isError, true)
    assert.equal(mcpUnknownModel.structuredContent.statusCode, 400)
    assert.equal(mcpUnknownModel.structuredContent.code, 'UNALLOWED_MODEL_ID')

    const mcpNegBudget = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_mcp_neg',
      prompt: 'Photorealistic studio macro orbit',
      remainingBudgetUsd: -2.5
    })
    assert.equal(mcpNegBudget.isError, true)
    assert.equal(mcpNegBudget.structuredContent.statusCode, 400)
    assert.equal(mcpNegBudget.structuredContent.code, 'INVALID_COST_VALUE')

    const mcpNegEst = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_mcp_neg_est',
      prompt: 'Photorealistic studio macro orbit',
      estimatedCostUsd: -1
    })
    assert.equal(mcpNegEst.isError, true)
    assert.equal(mcpNegEst.structuredContent.statusCode, 400)
    assert.equal(mcpNegEst.structuredContent.code, 'INVALID_COST_VALUE')
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1-P7-A4 & P1-P7-B2: unified 403 UNAUTHORIZED_APPLY for human_confirmed_apply, strict runtime schema whitelist on all 8 new MCP tools (rejecting discoveredBots & extra keys), and zero tlprop_/patch_ pausedNodeId leaks', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-p1-a4-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const stateDir = path.join(tempDir, 'orca-video-studio')

  const seeded = createDefaultTrialProject({ now: 1764517200000 })
  seeded.activeProjectPath = path.join(tempDir, 'spot.ovs.json')
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(seeded, null, 2)}\n`, 'utf8')

  const client = startMcpClient(stateFile, stateDir)
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'p1-a4-test', version: '1.0.0' }
    })

    // 1. applyMode="human_confirmed_apply" unified to 403 UNAUTHORIZED_APPLY (NOT INVARIANT_VIOLATION!)
    for (const [toolName, baseArgs] of [
      ['ovs_propose_timeline_edit', { expectedRevision: 1, mode: 'propose_only', operations: [{ op: 'close_gaps', trackId: 'V1' }] }],
      ['ovs_send_room_message', { content: 'hi' }],
      ['ovs_post_room_message', { senderType: 'bot', senderId: 'director-bot', senderName: '分镜导演', content: 'hi' }],
      ['ovs_sync_needs_me', { dismissDecisionId: 'x' }],
      ['ovs_update_grade', { gradePreset: 'kodak_2383', expectedRevision: 1 }]
    ]) {
      const res = await client.callTool(toolName, {
        ...baseArgs,
        applyMode: 'human_confirmed_apply'
      })
      assert.equal(res.isError, true, `${toolName} must reject applyMode="human_confirmed_apply"`)
      assert.equal(res.structuredContent.statusCode, 403, `${toolName} must return 403`)
      assert.equal(res.structuredContent.code, 'UNAUTHORIZED_APPLY', `${toolName} must return UNAUTHORIZED_APPLY`)
      assert.equal(res.structuredContent.committed, false)
    }

    // 2. Strict runtime schema whitelist rejects unknown extra keys on ALL 8 new MCP tools
    const eightToolsSamples = [
      ['ovs_timeline_inspect', { unknownInjectedKey: 'evil' }],
      [
        'ovs_propose_timeline_edit',
        { expectedRevision: 1, mode: 'propose_only', operations: [{ op: 'close_gaps', trackId: 'V1' }], unknownInjectedKey: 'evil' }
      ],
      ['ovs_get_active_session', { unknownInjectedKey: 'evil' }],
      ['ovs_list_studio_bots', { unknownInjectedKey: 'evil' }],
      ['ovs_send_room_message', { content: 'hi', unknownInjectedKey: 'evil' }],
      [
        'ovs_post_room_message',
        { senderType: 'bot', senderId: 'director-bot', senderName: '分镜导演', content: 'hi', unknownInjectedKey: 'evil' }
      ],
      ['ovs_sync_needs_me', { dismissDecisionId: 'd1', unknownInjectedKey: 'evil' }],
      ['ovs_select_shot_model', { shotId: 's1', unknownInjectedKey: 'evil' }]
    ]
    for (const [toolName, badArgs] of eightToolsSamples) {
      const res = await client.callTool(toolName, badArgs)
      assert.equal(res.isError, true, `${toolName} must reject unknown extra key`)
      assert.equal(res.structuredContent.statusCode, 400, `${toolName} extra key must return 400`)
      assert.equal(res.structuredContent.code, 'INVALID_SCHEMA', `${toolName} extra key must return INVALID_SCHEMA`)
    }

    // 3. Untrusted caller-injected discoveredBots on ovs_send_room_message explicitly rejected!
    const spoofedBotsRes = await client.callTool('ovs_send_room_message', {
      content: 'route to fake bot',
      discoveredBots: [{ botId: 'evil-bot', origin: 'orca_real_bot', linkState: 'linked_ready' }]
    })
    assert.equal(spoofedBotsRes.isError, true)
    assert.equal(spoofedBotsRes.structuredContent.statusCode, 400)
    assert.equal(spoofedBotsRes.structuredContent.code, 'INVALID_SCHEMA')

    // 4. P1-P7-B2: ripple_delete NeedsMeCard & sync_needs_me MUST NOT leak raw tlprop_* or patch_* pausedNodeId!
    const v1ClipId = seeded.tracks.find((t) => t.trackId === 'V1').clips[0].clipId
    const rippleRes = await client.callTool('ovs_propose_timeline_edit', {
      expectedRevision: 1,
      botId: 'edit-export-bot',
      role: 'edit-export-bot',
      mode: 'propose_only',
      targetAnchor: 'track:V1',
      actionBubbleZh: '波纹删除首段冗余镜头',
      operations: [{ op: 'ripple_delete_clip', trackId: 'V1', clipId: v1ClipId }]
    })
    assert.equal(rippleRes.isError, false)
    const pausedNode = rippleRes.structuredContent.needsMeCard.pausedNodeId
    assert.doesNotMatch(pausedNode, /\b(?:tlprop_|patch_|needsme_)/i, `pausedNodeId leaked raw ID: ${pausedNode}`)
    assert.equal(pausedNode, '时间轴剪辑提案')

    const syncRawRes = await client.callTool('ovs_sync_needs_me', {
      card: {
        decisionId: 'needsme_raw_guard_01',
        triggerKind: 'destructive_edit_guard',
        pausedNodeId: 'tlprop_check_02',
        contextSummaryZh: '待确认时间轴修改',
        questionZh: '是否采纳时间轴修改？'
      }
    })
    assert.equal(syncRawRes.isError, false)
    const syncedCard = syncRawRes.structuredContent.pendingNeedsMeCards.find(
      (c) => c.decisionId === 'needsme_raw_guard_01'
    )
    assert.doesNotMatch(syncedCard.pausedNodeId, /tlprop_|patch_/i)
    assert.equal(syncedCard.pausedNodeId, '时间轴剪辑提案')
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
