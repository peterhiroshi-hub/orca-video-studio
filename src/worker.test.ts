// Worker unit & P1 regression tests for `src/worker.ts` run via `orca plugin test . --json`.
import { assert, mockHost, mountWorker, test } from 'orca/testing'
import {
  createDefaultTrialProject,
  dispatchBatchState,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_STORAGE_KEY
} from './bridge-contract'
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

test('P1-1 regression: serializes concurrent mutations at the same expectedRevision without lost updates', async () => {
  const backingStorage: Record<string, unknown> = {}
  const host = mockHost({
    settings: { enableLiveBridge: false, defaultFps: 24 },
    results: {
      // Inject async latency on storage reads/writes to force real interleaving if unserialized.
      'storage.get': async (params: { key: string }) => {
        await new Promise((resolve) => setTimeout(resolve, 15))
        return { value: backingStorage[params.key] ?? null }
      },
      'storage.set': async (params: { key: string; value: unknown }) => {
        await new Promise((resolve) => setTimeout(resolve, 15))
        backingStorage[params.key] = params.value
        return { ok: true }
      }
    }
  })
  const worker = await mountWorker(main, { host })

  const initial = await worker.request('studio.getState')
  assert.equal(initial.revision, 1)

  const [firstGrade, secondGrade] = await Promise.allSettled([
    worker.request('studio.setGradePreset', {
      gradePreset: 'teal_orange',
      expectedRevision: 1
    }),
    worker.request('studio.setGradePreset', {
      gradePreset: 'kodak_2383',
      expectedRevision: 1
    })
  ])

  assert.equal(firstGrade.status, 'fulfilled')
  assert.equal(secondGrade.status, 'rejected')
  assert.equal((secondGrade.reason as { code?: string })?.code, 'conflict')

  const afterGrade = await worker.request('studio.getState')
  assert.equal(afterGrade.revision, 2)
  assert.equal(afterGrade.activeGradePreset, 'teal_orange')

  // Also test two concurrent promoteTake calls targeting two different takes at the same revision.
  const dispatched = await worker.request('studio.dispatchBatch', {
    prompt: 'Concurrent promotion race',
    models: ['veo', 'kling']
  })
  assert.equal(dispatched.state.revision, 3)
  const [promoteA, promoteB] = await Promise.allSettled([
    worker.request('studio.promoteTake', {
      batchId: dispatched.batch.batchId,
      takeId: dispatched.batch.takes[0].takeId,
      targetTrackId: 'V1',
      expectedRevision: 3
    }),
    worker.request('studio.promoteTake', {
      batchId: dispatched.batch.batchId,
      takeId: dispatched.batch.takes[1].takeId,
      targetTrackId: 'V1',
      expectedRevision: 3
    })
  ])

  assert.equal(promoteA.status, 'fulfilled')
  assert.equal(promoteB.status, 'rejected')
  assert.equal((promoteB.reason as { code?: string })?.code, 'conflict')

  const finalState = await worker.request('studio.getState')
  assert.equal(finalState.revision, 4)
  assert.equal(finalState.tracks.find((t) => t.trackId === 'V1')?.clips.length, 4)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('P1-3 regression: rejects duplicate promotion of an already-promoted take at the new revision', async () => {
  const host = mockHost({ settings: { enableLiveBridge: false, defaultFps: 24 } })
  const worker = await mountWorker(main, { host })

  const dispatched = await worker.request('studio.dispatchBatch', {
    prompt: 'Single winner take',
    models: ['veo', 'kling']
  })
  const targetTake = dispatched.batch.takes[0]

  const firstPromote = await worker.request('studio.promoteTake', {
    batchId: dispatched.batch.batchId,
    takeId: targetTake.takeId,
    targetTrackId: 'V1',
    expectedRevision: dispatched.state.revision
  })
  assert.equal(firstPromote.state.revision, 3)
  const originalClipId = firstPromote.clip.clipId

  // Attempt to promote the exact same take again using the NEW revision (3).
  await assert.rejects(
    () =>
      worker.request('studio.promoteTake', {
        batchId: dispatched.batch.batchId,
        takeId: targetTake.takeId,
        targetTrackId: 'V1',
        expectedRevision: 3
      }),
    (err: unknown) => {
      if (!err || typeof err !== 'object') return false
      const e = err as { code?: string; message?: string }
      return e.code === 'conflict' && /take_already_promoted/.test(String(e.message ?? ''))
    }
  )

  const state = await worker.request('studio.getState')
  assert.equal(state.revision, 3)
  const v1Clips = state.tracks.find((t) => t.trackId === 'V1')?.clips ?? []
  assert.equal(v1Clips.length, 4)
  assert.equal(state.batches[0].takes[0].promotedClipId, originalClipId)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('P1-4 regression: rejects malformed live bridge HTTP 200 takes:[{}] without persisting empty candidates', async () => {
  // 1. Direct contract check throws invalid_params on malformed remoteTakes.
  const base = createDefaultTrialProject()
  assert.throws(
    () =>
      dispatchBatchState(
        base,
        { prompt: 'Malformed remote test', models: ['veo'] },
        { mode: 'core-linked', remoteTakes: [{}] }
      ),
    (err: unknown) =>
      Boolean(
        err &&
          typeof err === 'object' &&
          (err as { code?: string }).code === 'invalid_params'
      )
  )

  // 2. Worker live bridge HTTP 200 `{ takes: [{}] }` rejects malformed payload and falls back safely.
  const originalFetch = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input)
    if (url.endsWith('/api/bridge/v1/health')) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      })
    }
    if (url.endsWith('/api/bridge/v1/batches')) {
      return new Response(JSON.stringify({ takes: [{}] }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      })
    }
    return new Response('not found', { status: 404 })
  }) as typeof fetch

  try {
    const host = mockHost({
      settings: {
        workbenchUrl: 'http://127.0.0.1:4173',
        enableLiveBridge: true,
        defaultFps: 24
      }
    })
    const worker = await mountWorker(main, { host })

    const result = await worker.request('studio.dispatchBatch', {
      prompt: 'Live bridge malformed take check',
      models: ['veo', 'flux']
    })

    // Must NOT persist malformed `{}` take; must fall back cleanly to valid standalone takes.
    assert.equal(result.state.bridge.mode, 'standalone')
    assert.equal(result.state.bridge.reachable, false)
    assert.match(result.state.bridge.note, /malformed/i)
    assert.equal(result.batch.mode, 'standalone')
    assert.equal(result.batch.takes.length, 2)
    for (const take of result.batch.takes) {
      assert.equal(take.entityKind, 'candidate_take')
      assert.ok(typeof take.takeId === 'string' && take.takeId.length > 0)
      assert.ok(take.model === 'veo' || take.model === 'flux')
      assert.equal(take.status, 'ready')
      assert.ok(take.previewSummary.length > 0)
    }
    assert.deepEqual(worker.refusals, [])
    await worker.deactivate()
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('P1-5 regression: pre-reset (batchId, takeId) cannot commit a post-reset replacement batch take', async () => {
  const host = mockHost({ settings: { enableLiveBridge: false, defaultFps: 24 } })
  const worker = await mountWorker(main, { host })

  const beforeReset = await worker.request('studio.dispatchBatch', {
    prompt: 'Pre-reset shot',
    models: ['veo']
  })
  const staleBatchId = beforeReset.batch.batchId
  const staleTakeId = beforeReset.batch.takes[0].takeId
  const staleRevision = beforeReset.state.revision
  const preResetProjectId = beforeReset.state.projectId

  const resetState = await worker.request('studio.resetTrialProject')
  assert.notEqual(resetState.projectId, preResetProjectId)
  assert.notEqual(resetState.projectEpoch, beforeReset.state.projectEpoch)
  assert.equal(resetState.revision, 1)

  const replacement = await worker.request('studio.dispatchBatch', {
    prompt: 'Post-reset replacement shot',
    models: ['veo']
  })
  assert.equal(replacement.state.revision, staleRevision)
  assert.notEqual(replacement.batch.batchId, staleBatchId)
  assert.notEqual(replacement.batch.takes[0].takeId, staleTakeId)

  // Executing the stale pre-reset promoteTake must fail with not_found / invalid_params.
  await assert.rejects(
    () =>
      worker.request('studio.promoteTake', {
        batchId: staleBatchId,
        takeId: staleTakeId,
        targetTrackId: 'V1',
        expectedRevision: staleRevision
      }),
    (err: unknown) => {
      if (!err || typeof err !== 'object') return false
      const e = err as { code?: string; message?: string }
      return e.code === 'invalid_params' && /not_found/i.test(String(e.message ?? ''))
    }
  )

  const afterAttempt = await worker.request('studio.getState')
  assert.equal(afterAttempt.revision, staleRevision)
  assert.equal(afterAttempt.batches[0].takes[0].status, 'ready')
  assert.equal(afterAttempt.tracks.find((t) => t.trackId === 'V1')?.clips.length, 3)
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
