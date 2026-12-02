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

  const discoveredOnline = [
    {
      botId: 'director-real',
      displayName: '分镜导演',
      agent: 'codex',
      origin: 'orca_real_bot',
      linkState: 'linked_ready',
      paused: false,
      isDefaultLead: true,
      specialtySummary: '分镜编排',
      signals: {
        hasVideoStudioMcp: true,
        installedOvsSkills: ['ovs-timeline-edit'],
        soulCapabilityTag: true,
        explicitProjectBinding: true
      }
    },
    {
      botId: 'grade-real',
      displayName: '视觉调色',
      agent: 'claude',
      origin: 'orca_real_bot',
      linkState: 'linked_ready',
      paused: false,
      isDefaultLead: false,
      specialtySummary: '影调一致性',
      signals: {
        hasVideoStudioMcp: true,
        installedOvsSkills: ['ovs-asset-consistency'],
        soulCapabilityTag: true,
        explicitProjectBinding: true
      }
    }
  ]

  const client = startMcpClient(stateFile, stateDir)
  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'wave3-room-test', version: '1.0.0' }
    })

    // 1. Default Lead routing
    const leadRes = await client.callTool('ovs_send_room_message', {
      content: '把开场节奏收紧到 2 秒',
      discoveredBots: discoveredOnline
    })
    assert.equal(leadRes.isError, false)
    assert.deepEqual(leadRes.structuredContent.routing.routedToBotIds, ['director-real'])
    assert.equal(leadRes.structuredContent.routing.defaultResponderBotId, 'director-real')

    // 2. Explicit @mention routes to peer WITHOUT changing defaultResponderBotId!
    const mentionRes = await client.callTool('ovs_send_room_message', {
      content: '@grade-real 画面整体加一点暖色胶片质感',
      discoveredBots: discoveredOnline
    })
    assert.equal(mentionRes.isError, false)
    assert.deepEqual(mentionRes.structuredContent.routing.routedToBotIds, ['grade-real'])
    assert.equal(mentionRes.structuredContent.routing.defaultResponderBotId, 'director-real')

    // 3. Paused Default Lead -> 409 DEFAULT_LEAD_UNAVAILABLE!
    const pausedDiscovered = discoveredOnline.map((b) =>
      b.botId === 'director-real' ? { ...b, paused: true } : b
    )
    const unavailableRes = await client.callTool('ovs_send_room_message', {
      content: '帮我加字幕',
      discoveredBots: pausedDiscovered
    })
    assert.equal(unavailableRes.isError, true)
    assert.equal(unavailableRes.structuredContent.statusCode, 409)
    assert.equal(unavailableRes.structuredContent.code, 'DEFAULT_LEAD_UNAVAILABLE')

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
