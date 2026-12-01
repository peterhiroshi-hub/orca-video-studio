// Worker unit & OVS-7 Round 1 contract alignment regression tests for `src/worker.ts`.
// Run via `orca plugin test . --json`.
import { assert, mockHost, mountWorker, test } from 'orca/testing'
import {
  createDefaultTrialProject,
  DEFAULT_WORKBENCH_URL,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_CORE_SCHEMA_VERSION,
  OVS_STORAGE_KEY,
  proposeGenerationState,
  type StudioProjectState
} from './bridge-contract'
import { startMockLiveBridgeServer } from './mock-live-bridge.mjs'
import * as main from './worker'

function assertCompleteOvsBridgeV1State(state: StudioProjectState) {
  assert.equal(state.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(state.coreSchemaVersion, OVS_CORE_SCHEMA_VERSION)
  assert.ok(typeof state.projectId === 'string' && state.projectId.length > 0)
  assert.ok(typeof state.projectEpoch === 'string' && state.projectEpoch.length > 0)
  assert.ok(typeof state.projectName === 'string' && state.projectName.length > 0)
  assert.ok(typeof state.fps === 'number' && state.fps > 0)
  assert.ok(
    Number.isSafeInteger(state.revision) &&
      state.revision >= 0 &&
      state.revision < Number.MAX_SAFE_INTEGER
  )
  assert.ok(['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast'].includes(state.activeGradePreset))
  assert.ok(state.bridge && ['core-linked', 'standalone'].includes(state.bridge.mode))
  assert.ok(typeof state.bridge.workbenchUrl === 'string' && state.bridge.workbenchUrl.length > 0)
  assert.equal(typeof state.bridge.reachable, 'boolean')
  assert.ok(Number.isInteger(state.bridge.lastCheckedAt) && state.bridge.lastCheckedAt >= 0)
  assert.equal(typeof state.bridge.note, 'string')
  assert.ok(
    state.playhead &&
      Number.isSafeInteger(state.playhead.value) &&
      typeof state.playhead.rate === 'number' &&
      state.playhead.rate > 0
  )
  assert.ok(state.selectionAnchor === null || typeof state.selectionAnchor.anchorKind === 'string')
  assert.ok(Array.isArray(state.tracks) && state.tracks.length >= 4)
  for (const track of state.tracks) {
    assert.ok(typeof track.id === 'string' && track.id.length > 0)
    assert.ok(typeof track.trackId === 'string' && track.trackId.length > 0)
    assert.ok(typeof track.coreTrackId === 'string' && track.coreTrackId.length > 0)
    assert.ok(['Video', 'Audio', 'Subtitle'].includes(track.kind))
    assert.deepEqual(
      track.clipIds,
      track.clips.map((c) => c.clipId)
    )
    for (const clip of track.clips) {
      assert.equal(clip.entityKind, 'saved_clip')
      assert.ok(clip.lutIntensity >= 0 && clip.lutIntensity <= 1)
      assert.ok('modelName' in clip)
    }
  }
  assert.ok(Array.isArray(state.batches))
  for (const batch of state.batches) {
    assert.ok(typeof batch.batchId === 'string' && batch.batchId.length > 0)
    assert.ok(typeof batch.status === 'string' && batch.status.length > 0)
    assert.ok(['core-linked', 'standalone'].includes(batch.mode))
    assert.ok(Array.isArray(batch.providers) && batch.providers.length > 0)
    for (const take of batch.takes) {
      assert.equal(take.entityKind, 'candidate_take')
      assert.ok(typeof take.variantId === 'string' && take.variantId.length > 0)
      assert.ok(typeof take.providerId === 'string' && take.providerId.length > 0)
      assert.ok(take.score >= 0 && take.score <= 1, `take.score ${take.score} must be in [0, 1]`)
    }
  }
  assert.ok(state.activeTakes && typeof state.activeTakes === 'object')
  assert.ok(Number.isInteger(state.updatedAt) && state.updatedAt >= 0)
}

test('Finding #7/#8/#9: all 6 Worker RPC names, full OvsBridgeV1State fields, normalized [0,1] scores, and default port 5178', async () => {
  assert.equal(DEFAULT_WORKBENCH_URL, 'http://127.0.0.1:5178')
  const host = mockHost({
    settings: {
      workbenchUrl: 'http://127.0.0.1:5178',
      enableLiveBridge: false,
      defaultFps: 24,
      preferredModels: 'veo,kling,flux'
    }
  })
  const worker = await mountWorker(main, { host })

  const initial = await worker.request('studio.get_state')
  assertCompleteOvsBridgeV1State(initial)
  assert.equal(initial.projectName, 'AI Product Launch 15s')
  assert.equal(initial.revision, 1)
  assert.equal(initial.bridge.workbenchUrl, 'http://127.0.0.1:5178')
  assert.deepEqual(
    initial.tracks.map((t) => t.trackId),
    ['V1', 'V2', 'A1', 'S1']
  )

  const selection = await worker.request('studio.get_selection')
  assert.equal(selection.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(selection.coreSchemaVersion, OVS_CORE_SCHEMA_VERSION)
  assert.equal(selection.selectionAnchor?.anchorKind, 'saved_clip')
  assert.deepEqual(selection.playhead, { value: 0, rate: 24 })

  // Default actor="orca-plugin", applyMode="propose_only" MUST NOT mutate state or bump revision!
  const proposed = await worker.request('studio.propose_generation', {
    prompt: 'Proposal-only shot',
    models: ['veo', 'kling']
  })
  assert.equal(proposed.ok, true)
  assert.equal(proposed.committed, false)
  assert.ok(proposed.proposal)
  assert.equal(proposed.state.revision, 1)
  assert.equal(proposed.state.batches.length, 0)
  for (const take of proposed.batch?.takes ?? []) {
    assert.ok(take.score >= 0 && take.score <= 1)
  }

  // Explicit human-workbench commit creates batch and bumps revision to 2.
  const dispatched = await worker.request('studio.propose_generation', {
    prompt: 'Orbital shot around sleek wearable camera in neon rain',
    models: ['veo', 'kling', 'comfyui'],
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(dispatched.ok, true)
  assert.equal(dispatched.committed, true)
  assertCompleteOvsBridgeV1State(dispatched.state)
  assert.equal(dispatched.state.revision, 2)
  assert.equal(dispatched.batch?.takes.length, 3)
  for (const take of dispatched.batch!.takes) {
    assert.ok(take.score >= 0 && take.score <= 1, `Score ${take.score} must be in [0, 1]`)
    assert.ok(take.variantId.length > 0)
    assert.equal(take.providerId, take.model)
  }

  // Default promote_take (orca-plugin + propose_only) returns proposal without mutating V1 or revision.
  const promoteProposal = await worker.request('studio.promote_take', {
    batchId: dispatched.batch!.batchId,
    takeId: dispatched.batch!.takes[0].takeId,
    targetTrackId: 'V1',
    expectedRevision: 2
  })
  assert.equal(promoteProposal.ok, true)
  assert.equal(promoteProposal.committed, false)
  assert.ok(promoteProposal.proposal)
  assert.equal(promoteProposal.state.revision, 2)
  assert.equal(promoteProposal.state.tracks.find((t) => t.trackId === 'V1')?.clips.length, 3)

  // Stale expectedRevision returns REVISION_CONFLICT with currentRevision.
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: dispatched.batch!.batchId,
        takeId: dispatched.batch!.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; currentRevision?: number }
      return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 2
    }
  )

  // Explicit human-workbench commit promotes take onto V1 and bumps revision to 3.
  const promoted = await worker.request('studio.promote_take', {
    batchId: dispatched.batch!.batchId,
    takeId: dispatched.batch!.takes[0].takeId,
    targetTrackId: 'V1',
    expectedRevision: 2,
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(promoted.committed, true)
  assertCompleteOvsBridgeV1State(promoted.state)
  assert.equal(promoted.state.revision, 3)
  assert.equal(promoted.clip?.entityKind, 'saved_clip')
  assert.equal(promoted.clip?.trackId, 'V1')
  assert.equal(promoted.state.activeTakes[promoted.clip!.clipId], dispatched.batch!.takes[0].takeId)

  // Stale expectedRevision on update_grade returns REVISION_CONFLICT + currentRevision.
  await assert.rejects(
    () =>
      worker.request('studio.update_grade', {
        gradePreset: 'kodak_2383',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; currentRevision?: number }
      return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 3
    }
  )

  const graded = await worker.request('studio.update_grade', {
    gradePreset: 'kodak_2383',
    expectedRevision: 3,
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(graded.committed, true)
  assert.equal(graded.state.revision, 4)
  assert.equal(graded.state.activeGradePreset, 'kodak_2383')

  const plan = await worker.request('studio.export_plan', {
    format: 'otio',
    expectedRevision: 4
  })
  assert.equal(plan.ok, true)
  assert.equal(plan.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(plan.coreSchemaVersion, OVS_CORE_SCHEMA_VERSION)
  assert.equal(plan.otioVersion, '0.16.0')
  assert.equal(plan.revision, 4)
  assert.equal(plan.clipCount, 7)

  assert.equal(worker.posts.length, 3)
  assert.ok(host.data().storage[OVS_STORAGE_KEY])
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('Finding #5 [P0 Guardrail Bypass]: actor="orca-plugin" + applyMode="commit" immediately rejects with UNAUTHORIZED_APPLY and zero mutation', async () => {
  const host = mockHost({ settings: { enableLiveBridge: false, defaultFps: 24 } })
  const worker = await mountWorker(main, { host })

  // Seed one committed batch via human-workbench so we have a ready candidate take.
  const seeded = await worker.request('studio.propose_generation', {
    prompt: 'Guardrail test batch',
    models: ['veo', 'kling'],
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(seeded.state.revision, 2)
  const batch = seeded.batch!
  const v1Before = seeded.state.tracks.find((t) => t.trackId === 'V1')!.clips.length

  // 1. orca-plugin + commit on studio.promote_take MUST reject immediately with UNAUTHORIZED_APPLY.
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 2. orca-plugin + commit on studio.propose_generation MUST reject immediately.
  await assert.rejects(
    () =>
      worker.request('studio.propose_generation', {
        prompt: 'Unauthorized direct batch commit',
        models: ['veo'],
        actor: 'orca-plugin',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 3. orca-plugin + commit on studio.update_grade MUST reject immediately.
  await assert.rejects(
    () =>
      worker.request('studio.update_grade', {
        gradePreset: 'teal_orange',
        expectedRevision: 2,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // Verify V1 untouched, take still ready, revision still 2, grade still rec709, no extra broadcast.
  const after = await worker.request('studio.get_state')
  assert.equal(after.revision, 2)
  assert.equal(after.activeGradePreset, 'rec709')
  assert.equal(after.tracks.find((t) => t.trackId === 'V1')!.clips.length, v1Before)
  assert.equal(after.batches[0].takes[0].status, 'ready')
  assert.equal(after.batches[0].takes[0].promotedClipId, null)
  assert.equal(worker.posts.length, 1)
  await worker.deactivate()
})

test('Finding #6 & P2: ANCHOR_KIND_MISMATCH on duplicate promote/take-candidates, UNSUPPORTED_PROTOCOL_VERSION, and safe-revision bound (< MAX_SAFE_INTEGER)', async () => {
  const host = mockHost({ settings: { enableLiveBridge: false, defaultFps: 24 } })
  const worker = await mountWorker(main, { host })

  const dispatched = await worker.request('studio.propose_generation', {
    prompt: 'Single winner take',
    models: ['veo', 'kling'],
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  const targetTake = dispatched.batch!.takes[0]

  // Targeting take-candidates track -> ANCHOR_KIND_MISMATCH.
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: dispatched.batch!.batchId,
        takeId: targetTake.takeId,
        targetTrackId: 'take-candidates',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => (err as { code?: string })?.code === 'ANCHOR_KIND_MISMATCH'
  )

  // Unsupported schemaVersion -> UNSUPPORTED_PROTOCOL_VERSION.
  await assert.rejects(
    () =>
      worker.request('studio.get_state', {
        schemaVersion: 'ovs.bridge.v99'
      }),
    (err: unknown) => (err as { code?: string })?.code === 'UNSUPPORTED_PROTOCOL_VERSION'
  )

  // P2 Safe revision bound: expectedRevision >= Number.MAX_SAFE_INTEGER or negative -> INVARIANT_VIOLATION.
  for (const badRev of [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER + 1, -1, 1.5, Number.NaN]) {
    await assert.rejects(
      () =>
        worker.request('studio.update_grade', {
          gradePreset: 'teal_orange',
          expectedRevision: badRev,
          actor: 'human-workbench',
          applyMode: 'commit'
        }),
      (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
    )
  }

  // First promote succeeds (rev 3).
  const firstPromote = await worker.request('studio.promote_take', {
    batchId: dispatched.batch!.batchId,
    takeId: targetTake.takeId,
    targetTrackId: 'V1',
    expectedRevision: 2,
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(firstPromote.state.revision, 3)

  // Duplicate promotion at NEW revision (3) -> ANCHOR_KIND_MISMATCH!
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: dispatched.batch!.batchId,
        takeId: targetTake.takeId,
        targetTrackId: 'V1',
        expectedRevision: 3,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => (err as { code?: string })?.code === 'ANCHOR_KIND_MISMATCH'
  )

  const state = await worker.request('studio.get_state')
  assert.equal(state.revision, 3)
  assert.equal(state.tracks.find((t) => t.trackId === 'V1')?.clips.length, 4)
  await worker.deactivate()
})

test('P1-1 regression: serializes concurrent mutations at the same expectedRevision without lost updates', async () => {
  const backingStorage: Record<string, unknown> = {}
  const host = mockHost({
    settings: { enableLiveBridge: false, defaultFps: 24 },
    results: {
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

  const initial = await worker.request('studio.get_state')
  assert.equal(initial.revision, 1)

  const [firstGrade, secondGrade] = await Promise.allSettled([
    worker.request('studio.update_grade', {
      gradePreset: 'teal_orange',
      expectedRevision: 1,
      actor: 'human-workbench',
      applyMode: 'commit'
    }),
    worker.request('studio.update_grade', {
      gradePreset: 'kodak_2383',
      expectedRevision: 1,
      actor: 'human-workbench',
      applyMode: 'commit'
    })
  ])

  assert.equal(firstGrade.status, 'fulfilled')
  assert.equal(secondGrade.status, 'rejected')
  assert.equal((secondGrade.reason as { code?: string })?.code, 'REVISION_CONFLICT')
  assert.equal((secondGrade.reason as { currentRevision?: number })?.currentRevision, 2)

  const afterGrade = await worker.request('studio.get_state')
  assert.equal(afterGrade.revision, 2)
  assert.equal(afterGrade.activeGradePreset, 'teal_orange')
  await worker.deactivate()
})

test('Finding #8 & P1-4 regression: rejects out-of-range score (>1) and malformed HTTP 200 takes:[{}] without persisting empty candidates', async () => {
  const base = createDefaultTrialProject()
  // Score 94 (legacy [72,99]) MUST be rejected with INVARIANT_VIOLATION!
  assert.throws(
    () =>
      proposeGenerationState(
        base,
        {
          prompt: 'Legacy score rejection',
          models: ['veo'],
          actor: 'human-workbench',
          applyMode: 'commit'
        },
        {
          mode: 'core-linked',
          remoteTakes: [
            {
              takeId: 't1',
              model: 'veo',
              status: 'ready',
              prompt: 'p',
              durationSec: 4,
              score: 94,
              latencyMs: 1000,
              seed: 1,
              previewSummary: 'bad score'
            }
          ]
        }
      ),
    (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
  )

  // Live bridge HTTP 200 `{ takes: [{}] }` rejects malformed payload and falls back safely.
  const originalFetch = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input)
    if (url.endsWith('/api/bridge/v1/health')) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      })
    }
    if (url.endsWith('/api/bridge/v1/propose_generation')) {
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
        workbenchUrl: 'http://127.0.0.1:5178',
        enableLiveBridge: true,
        defaultFps: 24
      }
    })
    const worker = await mountWorker(main, { host })

    const result = await worker.request('studio.propose_generation', {
      prompt: 'Live bridge malformed take check',
      models: ['veo', 'flux'],
      actor: 'human-workbench',
      applyMode: 'commit'
    })

    assert.equal(result.state.bridge.mode, 'standalone')
    assert.equal(result.state.bridge.reachable, false)
    assert.match(result.state.bridge.note, /malformed/i)
    assert.equal(result.batch?.takes.length, 2)
    for (const take of result.batch!.takes) {
      assert.ok(take.score >= 0 && take.score <= 1)
    }
    await worker.deactivate()
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('Finding #10: live HTTP bridge proxies all /api/bridge/v1/* routes and propagates 403/409/422 directly without silent standalone fallback', async () => {
  const liveServer = await startMockLiveBridgeServer()
  try {
    const host = mockHost({
      settings: {
        workbenchUrl: liveServer.url,
        enableLiveBridge: true,
        defaultFps: 24
      }
    })
    const worker = await mountWorker(main, { host })

    // 1. GET /api/bridge/v1/state
    const liveState = await worker.request('studio.get_state', { refreshBridge: true })
    assert.equal(liveState.projectId, 'proj_live_core_01')
    assert.equal(liveState.bridge.mode, 'core-linked')
    assert.equal(liveState.bridge.reachable, true)

    // 2. GET /api/bridge/v1/selection
    const sel = await worker.request('studio.get_selection')
    assert.equal(sel.projectId, 'proj_live_core_01')
    assert.equal(sel.selectionAnchor?.anchorKind, 'saved_clip')

    // 3. POST /api/bridge/v1/propose_generation (propose_only)
    const propGen = await worker.request('studio.propose_generation', {
      prompt: 'Live bridge proposal',
      models: ['veo']
    })
    assert.equal(propGen.committed, false)
    assert.ok(propGen.proposal)

    // 4. POST /api/bridge/v1/promote_take with orca-plugin + commit -> HTTP 403 UNAUTHORIZED_APPLY propagated!
    await assert.rejects(
      () =>
        worker.request('studio.promote_take', {
          batchId: 'batch_live_1',
          takeId: 'take_1',
          expectedRevision: 1,
          actor: 'orca-plugin',
          applyMode: 'commit'
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean }
        return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
      }
    )

    // 5. POST /api/bridge/v1/promote_take with stale revision -> HTTP 409 REVISION_CONFLICT + currentRevision propagated!
    await assert.rejects(
      () =>
        worker.request('studio.promote_take', {
          batchId: 'batch_live_1',
          takeId: 'take_1',
          expectedRevision: 99,
          actor: 'orca-plugin',
          applyMode: 'propose_only'
        }),
      (err: unknown) => {
        const e = err as { code?: string; currentRevision?: number }
        return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 1
      }
    )

    // 6. POST /api/bridge/v1/promote_take targeting take-candidates -> HTTP 422 ANCHOR_KIND_MISMATCH propagated!
    await assert.rejects(
      () =>
        worker.request('studio.promote_take', {
          batchId: 'batch_live_1',
          takeId: 'take_1',
          targetTrackId: 'take-candidates',
          expectedRevision: 1,
          actor: 'orca-plugin',
          applyMode: 'propose_only'
        }),
      (err: unknown) => (err as { code?: string })?.code === 'ANCHOR_KIND_MISMATCH'
    )

    // 7. POST /api/bridge/v1/update_grade (propose_only) + HTTP 409 conflict
    const gradeProp = await worker.request('studio.update_grade', {
      gradePreset: 'teal_orange',
      expectedRevision: 1
    })
    assert.equal(gradeProp.committed, false)
    await assert.rejects(
      () =>
        worker.request('studio.update_grade', {
          gradePreset: 'teal_orange',
          expectedRevision: 42
        }),
      (err: unknown) => {
        const e = err as { code?: string; currentRevision?: number }
        return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 1
      }
    )

    // 8. POST /api/bridge/v1/export_plan
    const plan = await worker.request('studio.export_plan', { format: 'otio', expectedRevision: 1 })
    assert.equal(plan.projectId, 'proj_live_core_01')
    assert.equal(plan.format, 'otio')

    const routesHit = new Set(liveServer.calls.map((c) => `${c.method} ${c.url}`))
    assert.ok(routesHit.has('GET /api/bridge/v1/state'))
    assert.ok(routesHit.has('GET /api/bridge/v1/selection'))
    assert.ok(routesHit.has('POST /api/bridge/v1/propose_generation'))
    assert.ok(routesHit.has('POST /api/bridge/v1/promote_take'))
    assert.ok(routesHit.has('POST /api/bridge/v1/update_grade'))
    assert.ok(routesHit.has('POST /api/bridge/v1/export_plan'))

    await worker.deactivate()
  } finally {
    await liveServer.close()
  }
})

test('P1-5 regression: pre-reset (batchId, takeId) cannot commit a post-reset replacement batch take', async () => {
  const host = mockHost({ settings: { enableLiveBridge: false, defaultFps: 24 } })
  const worker = await mountWorker(main, { host })

  const beforeReset = await worker.request('studio.propose_generation', {
    prompt: 'Pre-reset shot',
    models: ['veo'],
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  const staleBatchId = beforeReset.batch!.batchId
  const staleTakeId = beforeReset.batch!.takes[0].takeId
  const staleRevision = beforeReset.state.revision

  const resetState = await worker.request('studio.resetTrialProject')
  assert.notEqual(resetState.projectId, beforeReset.state.projectId)
  assert.equal(resetState.revision, 1)

  const replacement = await worker.request('studio.propose_generation', {
    prompt: 'Post-reset replacement shot',
    models: ['veo'],
    actor: 'human-workbench',
    applyMode: 'commit'
  })
  assert.equal(replacement.state.revision, staleRevision)
  assert.notEqual(replacement.batch!.batchId, staleBatchId)

  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: staleBatchId,
        takeId: staleTakeId,
        targetTrackId: 'V1',
        expectedRevision: staleRevision,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
  )

  await worker.deactivate()
})

test('supports palette commands, project reset, and refuses non-loopback workbenchUrl (5178 default)', async () => {
  assert.equal(main.isLoopbackWorkbenchUrl('http://127.0.0.1:5178'), true)
  assert.equal(main.isLoopbackWorkbenchUrl('http://localhost:5178'), true)
  assert.equal(main.isLoopbackWorkbenchUrl('http://[::1]:5178'), true)
  assert.equal(main.isLoopbackWorkbenchUrl('https://example.com'), false)

  const host = mockHost({
    settings: {
      workbenchUrl: 'https://remote.example.com',
      enableLiveBridge: true,
      defaultFps: 30
    }
  })
  const worker = await mountWorker(main, { host })
  const state = await worker.request('studio.get_state', { refreshBridge: true })
  assert.equal(state.bridge.mode, 'standalone')
  assert.equal(state.bridge.reachable, false)
  assert.match(state.bridge.note, /non-loopback/i)

  const otioCmdOutput = await worker.command('studio.exportOtioSummary')
  assert.equal(typeof otioCmdOutput, 'string')
  assert.match(otioCmdOutput as string, /"OTIO_SCHEMA": "Timeline.1"/)

  const resetSummary = await worker.command('studio.resetTrialProject')
  assert.match(String(resetSummary), /AI Product Launch 15s/)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})
