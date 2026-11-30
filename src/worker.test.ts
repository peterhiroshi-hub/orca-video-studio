// Worker unit tests for `src/worker.ts` run via `orca plugin test . --json`.
import { assert, mockHost, mountWorker, test } from 'orca/testing'
import { OVS_BRIDGE_SCHEMA_VERSION, OVS_STORAGE_KEY } from './bridge-contract'
import * as main from './worker'

test('loads default trial project, dispatches batch, promotes take, grades, and exports OTIO', async () => {
  const host = mockHost({
    settings: {
      workbenchUrl: 'http://127.0.0.1:4173',
      enableLiveBridge: false,
      defaultFps: 24,
      preferredModels: 'veo,kling,flux'
    }
  })
  const worker = await mountWorker(main, { host })

  const initial = await worker.request('studio.getState')
  assert.equal(initial.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(initial.projectName, 'AI Product Launch 15s')
  assert.equal(initial.revision, 1)
  assert.equal(initial.fps, 24)
  assert.equal(initial.bridge.mode, 'standalone')
  assert.deepEqual(
    initial.tracks.map((t) => t.trackId),
    ['V1', 'V2', 'A1', 'S1']
  )

  const dispatched = await worker.request('studio.dispatchBatch', {
    prompt: 'Orbital shot around sleek wearable camera in neon rain',
    models: ['veo', 'kling', 'comfyui']
  })
  assert.equal(dispatched.state.revision, 2)
  assert.equal(dispatched.batch.takes.length, 3)
  assert.equal(dispatched.batch.takes[0].entityKind, 'candidate_take')
  assert.equal(dispatched.batch.takes[0].status, 'ready')

  // Stale expectedRevision must be rejected with conflict and leave storage unchanged.
  await assert.rejects(
    () =>
      worker.request('studio.promoteTake', {
        batchId: dispatched.batch.batchId,
        takeId: dispatched.batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 1
      }),
    (err: unknown) =>
      Boolean(err && typeof err === 'object' && (err as { code?: string }).code === 'conflict')
  )

  const promoted = await worker.request('studio.promoteTake', {
    batchId: dispatched.batch.batchId,
    takeId: dispatched.batch.takes[0].takeId,
    targetTrackId: 'V1',
    expectedRevision: 2
  })
  assert.equal(promoted.state.revision, 3)
  assert.equal(promoted.clip.entityKind, 'saved_clip')
  assert.equal(promoted.clip.trackId, 'V1')
  assert.equal(promoted.clip.sourceTakeId, dispatched.batch.takes[0].takeId)
  assert.equal(promoted.state.batches[0].takes[0].status, 'promoted')
  assert.equal(promoted.state.batches[0].takes[0].promotedClipId, promoted.clip.clipId)

  // Stale expectedRevision on grade must also fail with conflict.
  await assert.rejects(
    () =>
      worker.request('studio.setGradePreset', {
        gradePreset: 'kodak_2383',
        expectedRevision: 2
      }),
    (err: unknown) =>
      Boolean(err && typeof err === 'object' && (err as { code?: string }).code === 'conflict')
  )

  const graded = await worker.request('studio.setGradePreset', {
    gradePreset: 'kodak_2383',
    expectedRevision: 3
  })
  assert.equal(graded.state.revision, 4)
  assert.equal(graded.state.activeGradePreset, 'kodak_2383')
  const v1Track = graded.state.tracks.find((t) => t.trackId === 'V1')
  assert.ok(v1Track)
  assert.ok(v1Track.clips.every((clip) => clip.gradePreset === 'kodak_2383'))

  const otio = await worker.request('studio.exportOtioSummary')
  assert.equal(otio.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(otio.otioVersion, '0.16.0')
  assert.equal(otio.revision, 4)
  assert.equal(otio.trackCount, 4)
  assert.equal(otio.clipCount, 7)
  const parsedOtio = JSON.parse(otio.otioJson) as {
    OTIO_SCHEMA: string
    metadata: { ovs: { revision: number; activeGradePreset: string } }
  }
  assert.equal(parsedOtio.OTIO_SCHEMA, 'Timeline.1')
  assert.equal(parsedOtio.metadata.ovs.revision, 4)
  assert.equal(parsedOtio.metadata.ovs.activeGradePreset, 'kodak_2383')

  // Broadcasts fired for dispatch, promote, and grade.
  assert.equal(worker.posts.length, 3)
  assert.deepEqual(
    worker.posts.map((p) => p.event),
    ['studio.stateChanged', 'studio.stateChanged', 'studio.stateChanged']
  )
  assert.ok(host.data().storage[OVS_STORAGE_KEY])
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('supports palette commands and project reset', async () => {
  const host = mockHost({
    settings: { defaultFps: 30, enableLiveBridge: false }
  })
  const worker = await mountWorker(main, { host })

  await worker.request('studio.dispatchBatch', {
    prompt: 'Quick product spin',
    models: ['flux']
  })
  const otioCmdOutput = await worker.command('studio.exportOtioSummary')
  assert.equal(typeof otioCmdOutput, 'string')
  assert.match(otioCmdOutput as string, /"OTIO_SCHEMA": "Timeline.1"/)

  const resetSummary = await worker.command('studio.resetTrialProject')
  assert.match(String(resetSummary), /AI Product Launch 15s/)
  const afterReset = await worker.request('studio.getState')
  assert.equal(afterReset.revision, 1)
  assert.equal(afterReset.fps, 30)
  assert.equal(afterReset.batches.length, 0)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('refuses non-loopback workbenchUrl and stays in standalone fallback mode', async () => {
  assert.equal(main.isLoopbackWorkbenchUrl('http://127.0.0.1:4173'), true)
  assert.equal(main.isLoopbackWorkbenchUrl('http://localhost:4173'), true)
  assert.equal(main.isLoopbackWorkbenchUrl('https://example.com'), false)

  const host = mockHost({
    settings: {
      workbenchUrl: 'https://remote.example.com',
      enableLiveBridge: true,
      defaultFps: 24
    }
  })
  const worker = await mountWorker(main, { host })
  const state = await worker.request('studio.getState', { refreshBridge: true })
  assert.equal(state.bridge.mode, 'standalone')
  assert.equal(state.bridge.reachable, false)
  assert.match(state.bridge.note, /non-loopback/i)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})
