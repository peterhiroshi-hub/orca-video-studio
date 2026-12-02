// Automated Orca 1.4.283 Custom Editor tests using `orca/testing` (`mockEditorHost` + `mountWorker`).
// Verifies:
// 1. Initial load & round-trip of `.ovs.json` template and `.otio` Timeline documents;
// 2. Conflict-free entity-ID merge via `orca.document.session()` (`replace`, `conflictNext`, `flush`);
// 3. In-frame `CommandHistory` Undo/Redo (`Cmd/Ctrl+Z`, `Cmd/Ctrl+Shift+Z`) & external merge retention;
// 4. `WorkbenchHostAdapter` round-trip over `orca.plugin.request` <-> `orca.panels.handle` + theme events.
import { assert, mockEditorHost, mountWorker, test } from 'orca/testing'
import {
  buildOtioSummary,
  createDefaultTrialProject,
  LOCKED_HOST_ACTOR,
  proposeAvSyncState,
  proposeGenerationState,
  updateGradeState,
  upsertAssetLockState,
  upsertVoiceProfileState
} from '../bridge-contract'
import * as workerMain from '../worker'
import { CommandHistory } from './history'
import { createOrcaWorkbenchHostAdapter } from './host-adapter'
import {
  decodeEditorContent,
  encodeEditorDocument,
  mergeEditorDocuments,
  startEditorSession,
  type OvsEditorDocument
} from './sync'

test('OVS-18 customEditor: loads .ovs.json and round-trips .otio via orca.document.session()', async () => {
  const initialState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_init',
    projectId: 'proj_custom_editor_01'
  })
  const host = mockEditorHost({ text: JSON.stringify(initialState, null, 2) })
  try {
    const session = await startEditorSession()
    assert.equal(session.value.format, 'ovs')
    assert.equal(session.value.state.projectId, 'proj_custom_editor_01')
    assert.equal(session.value.state.tracks.length, 4)
    assert.equal(session.readOnly, false)

    // Verify .otio decode & encode round-trip preserves tracks, clips, and OVS metadata
    const otioSummary = buildOtioSummary(initialState)
    const decodedOtio = decodeEditorContent({ kind: 'text', text: otioSummary.otioJson })
    assert.equal(decodedOtio.format, 'otio')
    assert.equal(decodedOtio.state.projectId, 'proj_custom_editor_01')
    assert.equal(decodedOtio.state.tracks.length, 4)
    assert.equal(decodedOtio.state.tracks[0].clips.length, 3)

    const reencoded = encodeEditorDocument(decodedOtio)
    assert.equal(reencoded.kind, 'text')
    const parsedOtio = JSON.parse(reencoded.text)
    assert.equal(parsedOtio.OTIO_SCHEMA, 'Timeline.1')
    assert.equal(parsedOtio.metadata.ovs.projectId, 'proj_custom_editor_01')

    session.dispose()
  } finally {
    host.dispose()
  }
})

test('OVS-18 customEditor: conflict-free entity-ID merge preserves human timeline edits AND concurrent bot proposals', async () => {
  const baseState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_merge',
    projectId: 'proj_merge_01'
  })
  const host = mockEditorHost({ text: JSON.stringify(baseState, null, 2) })
  const replacedSnapshots: OvsEditorDocument[] = []

  try {
    const session = await startEditorSession({ debounceMs: 10 })
    session.onReplace((next) => replacedSnapshots.push(next))

    // Human edits grade preset + clip duration on V1 locally
    const humanGraded = updateGradeState(
      session.value.state,
      {
        gradePreset: 'kodak_2383',
        expectedRevision: session.value.state.revision,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517210000, trustedHostActor: 'human-workbench' }
    )
    const humanTracks = humanGraded.state.tracks.map((tr) =>
      tr.trackId === 'V1'
        ? {
            ...tr,
            clips: tr.clips.map((c) =>
              c.clipId === 'clip_v1_intro_01' ? { ...c, name: 'Human Trimmed Intro', durationSec: 4.5 } : c
            )
          }
        : tr
    )
    const humanDoc: OvsEditorDocument = {
      ...session.value,
      stage: 2,
      state: {
        ...humanGraded.state,
        tracks: humanTracks
      }
    }

    // External Bot writes new candidate takes, asset lock, voice profile, and AV sync anchor while human edit waits
    const botBatch = proposeGenerationState(
      baseState,
      {
        prompt: 'Brand macro reveal take',
        models: ['veo', 'kling'],
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517220000, trustedHostActor: 'human-workbench' }
    )
    const botLock = upsertAssetLockState(
      botBatch.state,
      {
        expectedRevision: botBatch.state.revision,
        assetId: 'asset_hero_watch',
        assetKind: 'product',
        name: 'Hero Watch Lock',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517221000, trustedHostActor: 'human-workbench' }
    )
    const botVoice = upsertVoiceProfileState(
      botLock.state,
      {
        expectedRevision: botLock.state.revision,
        name: 'Warm Commercial VO',
        voiceId: 'builtin-en-warm-01',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517222000, trustedHostActor: 'human-workbench' }
    )
    const botSync = proposeAvSyncState(
      botVoice.state,
      {
        expectedRevision: botVoice.state.revision,
        trackId: 'V1',
        beatBpm: 124,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517223000, trustedHostActor: 'human-workbench' }
    )

    session.change(humanDoc)
    host.conflictNext(JSON.stringify(botSync.state, null, 2))
    await host.flush()

    const merged = JSON.parse(host.text ?? '{}')
    // Human edits preserved
    assert.equal(merged.activeGradePreset, 'kodak_2383')
    const mergedIntro = merged.tracks[0].clips.find(
      (c: { clipId: string }) => c.clipId === 'clip_v1_intro_01'
    )
    assert.equal(mergedIntro.name, 'Human Trimmed Intro')
    assert.equal(mergedIntro.durationSec, 4.5)
    // External bot proposals merged cleanly by ID
    assert.equal(merged.batches.length, 1)
    assert.equal(merged.batches[0].takes.length, 2)
    assert.equal(merged.assetLocks.length, 1)
    assert.equal(merged.assetLocks[0].assetId, 'asset_hero_watch')
    assert.equal(merged.voiceProfiles.length, 1)
    assert.equal(merged.syncAnchors.length, 1)
    assert.equal(merged.syncAnchors[0].beatBpm, 124)
    // Conflict triggered refusal followed by successful merged resend
    assert.ok(host.edits.some((e) => e.refused === 'conflict'))
    assert.ok(host.edits.some((e) => e.refused === undefined))
    assert.ok(replacedSnapshots.length >= 1)

    // Also test non-conflicting outside replace when local editor is idle
    const botSecondLock = upsertAssetLockState(
      botSync.state,
      {
        expectedRevision: botSync.state.revision,
        assetId: 'asset_logo_pack',
        assetKind: 'brand_style',
        name: 'Logo Pack',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517229000, trustedHostActor: 'human-workbench' }
    )
    host.replace(JSON.stringify(botSecondLock.state, null, 2))
    await host.flush()
    assert.equal(session.value.state.assetLocks.length, 2)

    session.dispose()
  } finally {
    host.dispose()
  }
})

test('OVS-18 customEditor: CommandHistory supports Undo/Redo and retains history across external merges', () => {
  const initialDoc = decodeEditorContent({
    kind: 'text',
    text: JSON.stringify(createDefaultTrialProject({ now: 0 }))
  })
  const history = new CommandHistory<OvsEditorDocument>(initialDoc)
  assert.equal(history.canUndo(), false)
  assert.equal(history.canRedo(), false)

  const step1 = history.push({ ...initialDoc, brief: 'First commercial brief', stage: 2 })
  const step2 = history.push({ ...step1, brief: 'Second refined brief', stage: 3 })
  assert.equal(history.canUndo(), true)
  assert.equal(step2.stage, 3)

  const undone1 = history.undo()
  assert.ok(undone1)
  assert.equal(undone1.brief, 'First commercial brief')
  assert.equal(undone1.stage, 2)
  assert.equal(history.canRedo(), true)

  const redone = history.redo()
  assert.ok(redone)
  assert.equal(redone.brief, 'Second refined brief')
  assert.equal(redone.stage, 3)

  // External merge updates present without erasing undo stack
  history.replacePresent({ ...redone, beatSnapEnabled: false })
  assert.equal(history.getPresent().beatSnapEnabled, false)
  assert.equal(history.canUndo(), true)
})

test('OVS-18 customEditor: WorkbenchHostAdapter bridges orca.plugin.request <-> orca.panels.handle and theme events', async () => {
  const worker = await mountWorker(workerMain)
  const initialState = createDefaultTrialProject({ now: 1764517200000 })
  const host = mockEditorHost({ text: JSON.stringify(initialState, null, 2) }, { colorScheme: 'dark' })

  // Wire mockEditorHost's `orca.plugin.request` directly to the real mounted trusted-worker (`orca.panels.handle`)
  const bridgedFrameApi = {
    ...host.orca,
    plugin: {
      ...host.orca.plugin,
      request: (name: string, input?: unknown) =>
        worker.request(name as never, input as never, { panel: 'ovs-project-editor' })
    }
  }

  try {
    const adapter = createOrcaWorkbenchHostAdapter({
      frameApi: bridgedFrameApi as typeof host.orca
    })
    assert.equal(adapter.hostKind, 'orca-custom-editor')

    // 1. Subscribe project sync through adapter & calibrate theme listener (`orca.on('theme', ...)`)
    const sync = await adapter.subscribeProjectSync(() => {})
    assert.equal(sync.getCurrent().state.projectId, initialState.projectId)

    const observedThemes: string[] = []
    const unsubTheme = adapter.onThemeChange((t) => observedThemes.push(t.colorScheme))
    host.setTheme('light')
    await new Promise((r) => setTimeout(r, 0))
    assert.deepEqual(observedThemes, ['light'])
    unsubTheme()

    // 2. Round-trip RPCs via `orca.plugin.request` -> `src/worker.ts` `orca.panels.handle`
    const connectors = await adapter.invokeWorker('studio.list_external_connectors', {
      actor: LOCKED_HOST_ACTOR
    })
    assert.equal(connectors.ok, true)
    assert.equal(connectors.engineMode, 'builtin_baseline')
    assert.equal(connectors.zeroExternalMcpReady, true)

    const state = await adapter.invokeWorker('studio.get_state', { actor: LOCKED_HOST_ACTOR })
    const lockRes = await adapter.invokeWorker('studio.upsert_asset_lock', {
      expectedRevision: state.revision,
      assetId: 'asset_adapter_test',
      assetKind: 'product',
      name: 'Adapter Test Asset',
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only'
    })
    assert.equal(lockRes.ok, true)
    assert.equal(lockRes.committed, false)
    assert.equal(lockRes.assetLock.assetId, 'asset_adapter_test')

    // 3. Commit local edit through adapter and flush to mockEditorHost
    sync.commitLocalChange({ ...sync.getCurrent(), brief: 'Updated via WorkbenchHostAdapter' })
    await sync.flush()
    assert.equal(JSON.parse(host.text ?? '{}').editorMeta.brief, 'Updated via WorkbenchHostAdapter')
    sync.dispose()
    assert.deepEqual(worker.refusals, [])
  } finally {
    host.dispose()
    await worker.deactivate()
  }
})

test('R1 P2-2 regression: three-way mergeScalar preserves untouched remote & local edits for playhead, selectionAnchor, bridge, fps, and clip sourceTakeId', () => {
  const baseState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_3way',
    projectId: 'proj_3way_merge'
  })
  const baseDoc = decodeEditorContent({
    kind: 'text',
    text: JSON.stringify(baseState)
  })

  // Case A: Local edits ONLY projectName and clip duration; Remote concurrently updates playhead, selectionAnchor, bridge, fps, and clip sourceTakeId.
  const localDocA: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      projectName: 'Local Renamed Spot',
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01' ? { ...c, durationSec: 5.5 } : c
              )
            }
          : tr
      )
    }
  }

  const remoteSelectionAnchor = {
    anchorKind: 'saved_clip' as const,
    trackId: 'V1',
    clipId: 'clip_v1_hero_02',
    timelineRange: {
      startTime: { value: 96, rate: 30 },
      duration: { value: 180, rate: 30 }
    }
  }
  const remoteBridge = {
    ...baseDoc.state.bridge,
    mode: 'core-linked' as const,
    reachable: true,
    note: 'Connected to live workbench'
  }
  const remoteDocA: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      fps: 30,
      playhead: { value: 120, rate: 30 },
      selectionAnchor: remoteSelectionAnchor,
      bridge: remoteBridge,
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01'
                  ? { ...c, sourceTakeId: 'take_remote_veo_01', sourceBatchId: 'batch_remote_01' }
                  : c
              )
            }
          : tr
      )
    }
  }

  const mergedA = mergeEditorDocuments(baseDoc, remoteDocA, localDocA)
  assert.equal(mergedA.state.projectName, 'Local Renamed Spot')
  assert.equal(mergedA.state.fps, 30, 'Untouched local fps must NOT clobber remote fps update')
  assert.deepEqual(
    mergedA.state.playhead,
    { value: 120, rate: 30 },
    'Untouched local playhead must NOT clobber remote playhead update'
  )
  assert.deepEqual(
    mergedA.state.selectionAnchor,
    remoteSelectionAnchor,
    'Untouched local selectionAnchor must NOT clobber remote selectionAnchor update'
  )
  assert.deepEqual(
    mergedA.state.bridge,
    remoteBridge,
    'Untouched local bridge must NOT clobber remote bridge update'
  )
  const mergedIntroA = mergedA.state.tracks[0].clips.find((c) => c.clipId === 'clip_v1_intro_01')!
  assert.equal(mergedIntroA.durationSec, 5.5)
  assert.equal(
    mergedIntroA.sourceTakeId,
    'take_remote_veo_01',
    'Untouched local sourceTakeId must NOT clobber remote sourceTakeId update'
  )
  assert.equal(mergedA.state.activeTakes.clip_v1_intro_01, 'take_remote_veo_01')

  // Case B: Local intentionally edits playhead, selectionAnchor, bridge, fps, and sourceTakeId; Remote only edits projectName.
  const localSelectionAnchor = {
    anchorKind: 'saved_range' as const,
    trackId: 'V1',
    timelineRange: {
      startTime: { value: 24, rate: 60 },
      duration: { value: 120, rate: 60 }
    }
  }
  const localBridge = {
    ...baseDoc.state.bridge,
    note: 'Local bridge override'
  }
  const localDocB: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      fps: 60,
      playhead: { value: 48, rate: 60 },
      selectionAnchor: localSelectionAnchor,
      bridge: localBridge,
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01' ? { ...c, sourceTakeId: 'take_local_kling_02' } : c
              )
            }
          : tr
      )
    }
  }
  const remoteDocB: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      projectName: 'Remote Renamed Spot'
    }
  }

  const mergedB = mergeEditorDocuments(baseDoc, remoteDocB, localDocB)
  assert.equal(mergedB.state.projectName, 'Remote Renamed Spot')
  assert.equal(mergedB.state.fps, 60)
  assert.deepEqual(mergedB.state.playhead, { value: 48, rate: 60 })
  assert.deepEqual(mergedB.state.selectionAnchor, localSelectionAnchor)
  assert.deepEqual(mergedB.state.bridge, localBridge)
  const mergedIntroB = mergedB.state.tracks[0].clips.find((c) => c.clipId === 'clip_v1_intro_01')!
  assert.equal(mergedIntroB.sourceTakeId, 'take_local_kling_02')
  assert.equal(mergedB.state.activeTakes.clip_v1_intro_01, 'take_local_kling_02')
})
