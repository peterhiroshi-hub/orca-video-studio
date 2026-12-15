// Worker unit & OVS-7 Round 1/2 contract alignment and security regression tests for `src/worker.ts`.
// Run via `orca plugin test . --json`.
import { assert, hostError, mockHost, mountWorker, test } from 'orca/testing'
import {
  buildExportPlan,
  createDefaultTrialProject,
  DEFAULT_WORKBENCH_URL,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_CORE_SCHEMA_VERSION,
  OVS_STORAGE_KEY,
  promoteTakeState,
  proposeGenerationState,
  updateGradeState,
  type StudioProjectState
} from './bridge-contract'
import {
  buildTestDotLottieZipBase64,
  createEditorLaunchTestEnv,
  createTinyValidPngAsset,
  runMcpToolSequence,
  startMockLiveBridgeServer
} from './mock-live-bridge.mjs'
import { readActiveStudioSessionPointer } from './dual-carrier-runtime.mjs'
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

function seedCommittedBatchState(
  prompt = 'Orbital shot around sleek wearable camera in neon rain',
  models: ('veo' | 'kling' | 'runway' | 'flux' | 'comfyui')[] = ['veo', 'kling', 'comfyui']
) {
  const base = createDefaultTrialProject({ now: 1764517200000 })
  return proposeGenerationState(
    base,
    {
      prompt,
      models,
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { now: 1764517210000, trustedHostActor: 'human-workbench' }
  )
}

test('Finding #7/#8/#9: all 6 Worker RPC names, full OvsBridgeV1State fields, normalized [0,1] scores, and default port 5178', async () => {
  assert.equal(DEFAULT_WORKBENCH_URL, 'http://127.0.0.1:5178')
  const seeded = seedCommittedBatchState()
  const host = mockHost({
    settings: {
      workbenchUrl: 'http://127.0.0.1:5178',
      enableLiveBridge: false,
      defaultFps: 24,
      preferredModels: 'veo,kling,flux'
    },
    storage: {
      [OVS_STORAGE_KEY]: seeded.state
    }
  })
  const worker = await mountWorker(main, { host })

  const initial = await worker.request('studio.get_state')
  assertCompleteOvsBridgeV1State(initial)
  assert.equal(initial.projectName, 'AI Product Launch 15s')
  assert.equal(initial.revision, 2)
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
  assert.equal(proposed.state.revision, 2)
  assert.equal(proposed.state.batches.length, 1)
  for (const take of proposed.batch?.takes ?? []) {
    assert.ok(take.score >= 0 && take.score <= 1)
    assert.ok(take.variantId.length > 0)
    assert.equal(take.providerId, take.model)
  }

  // Default promote_take (orca-plugin + propose_only) returns proposal without mutating V1 or revision.
  const batch = seeded.batch!
  const promoteProposal = await worker.request('studio.promote_take', {
    batchId: batch.batchId,
    takeId: batch.takes[0].takeId,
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
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 1
      }),
    (err: unknown) => {
      const e = err as { code?: string; currentRevision?: number }
      return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 2
    }
  )

  // Stale expectedRevision on update_grade returns REVISION_CONFLICT + currentRevision.
  await assert.rejects(
    () =>
      worker.request('studio.update_grade', {
        gradePreset: 'kodak_2383',
        expectedRevision: 1
      }),
    (err: unknown) => {
      const e = err as { code?: string; currentRevision?: number }
      return e?.code === 'REVISION_CONFLICT' && e?.currentRevision === 2
    }
  )

  const gradeProposal = await worker.request('studio.update_grade', {
    gradePreset: 'kodak_2383',
    expectedRevision: 2
  })
  assert.equal(gradeProposal.ok, true)
  assert.equal(gradeProposal.committed, false)
  assert.ok(gradeProposal.proposal)
  assert.equal(gradeProposal.state.revision, 2)

  const plan = await worker.request('studio.export_plan', {
    format: 'otio',
    expectedRevision: 2
  })
  assert.equal(plan.ok, true)
  assert.equal(plan.schemaVersion, OVS_BRIDGE_SCHEMA_VERSION)
  assert.equal(plan.coreSchemaVersion, OVS_CORE_SCHEMA_VERSION)
  assert.equal(plan.otioVersion, '0.16.0')
  assert.equal(plan.revision, 2)
  assert.equal(plan.clipCount, 6)

  assert.equal(worker.posts.length, 0)
  assert.ok(host.data().storage[OVS_STORAGE_KEY])
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('P1-1 Security & Finding #5: hard-locks actor="orca-plugin", rejects actor="human-workbench" spoofing and orca-plugin commit across Worker RPC, live bridge, and bridge-core with ZERO mutation', async () => {
  const seeded = seedCommittedBatchState('Guardrail test batch', ['veo', 'kling'])
  const batch = seeded.batch!
  const v1Before = seeded.state.tracks.find((t) => t.trackId === 'V1')!.clips.length

  const host = mockHost({
    settings: { enableLiveBridge: false, defaultFps: 24 },
    storage: { [OVS_STORAGE_KEY]: seeded.state }
  })
  const worker = await mountWorker(main, { host })

  // 1. actor="human-workbench" + applyMode="commit" spoofing on studio.promote_take -> UNAUTHORIZED_APPLY!
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean; message?: string }
      return (
        e?.code === 'UNAUTHORIZED_APPLY' &&
        e?.committed === false &&
        /cannot impersonate actor "human-workbench"/i.test(e?.message ?? '')
      )
    }
  )

  // 2. actor="human-workbench" + applyMode="commit" spoofing on studio.update_grade -> UNAUTHORIZED_APPLY!
  await assert.rejects(
    () =>
      worker.request('studio.update_grade', {
        gradePreset: 'teal_orange',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 3. actor="human-workbench" spoofing on studio.propose_generation, studio.export_plan, studio.get_state, studio.get_selection -> UNAUTHORIZED_APPLY!
  await assert.rejects(
    () =>
      worker.request('studio.propose_generation', {
        prompt: 'Spoofed generation commit',
        models: ['veo'],
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  await assert.rejects(
    () => worker.request('studio.export_plan', { format: 'otio', actor: 'human-workbench' }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  await assert.rejects(
    () => worker.request('studio.get_state', { actor: 'human-workbench' }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  await assert.rejects(
    () => worker.request('studio.get_selection', { actor: 'human-workbench' }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 4. actor="orca-plugin" + applyMode="commit" MUST still reject immediately with UNAUTHORIZED_APPLY!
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

  // Verify V1 untouched, take still ready, revision still 2, grade still rec709, zero broadcasts.
  const after = await worker.request('studio.get_state')
  assert.equal(after.revision, 2)
  assert.equal(after.activeGradePreset, 'rec709')
  assert.equal(after.tracks.find((t) => t.trackId === 'V1')!.clips.length, v1Before)
  assert.equal(after.batches[0].takes[0].status, 'ready')
  assert.equal(after.batches[0].takes[0].promotedClipId, null)
  assert.equal(worker.posts.length, 0)
  await worker.deactivate()

  // 5. Direct bridge-core.mjs calls WITHOUT { trustedHostActor: 'human-workbench' } MUST reject actor spoofing!
  assert.throws(
    () =>
      proposeGenerationState(seeded.state, {
        prompt: 'Spoofed direct bridge-core call',
        models: ['veo'],
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  assert.throws(
    () =>
      promoteTakeState(seeded.state, {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  assert.throws(
    () =>
      updateGradeState(seeded.state, {
        gradePreset: 'kodak_2383',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )
  assert.throws(
    () => buildExportPlan(seeded.state, { format: 'otio', actor: 'human-workbench' }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 6. Live bridge mode: actor="human-workbench" MUST reject BEFORE making ANY HTTP request!
  const liveServer = await startMockLiveBridgeServer()
  try {
    const liveHost = mockHost({
      settings: {
        workbenchUrl: liveServer.url,
        enableLiveBridge: true,
        defaultFps: 24
      }
    })
    const liveWorker = await mountWorker(main, { host: liveHost })
    await assert.rejects(
      () =>
        liveWorker.request('studio.promote_take', {
          batchId: 'batch_live_1',
          takeId: 'take_1',
          expectedRevision: 1,
          actor: 'human-workbench',
          applyMode: 'commit'
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean }
        return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
      }
    )
    await assert.rejects(
      () =>
        liveWorker.request('studio.update_grade', {
          gradePreset: 'teal_orange',
          expectedRevision: 1,
          actor: 'human-workbench',
          applyMode: 'commit'
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean }
        return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
      }
    )
    assert.equal(
      liveServer.calls.length,
      0,
      'Actor spoofing MUST reject before issuing any live HTTP request'
    )
    await liveWorker.deactivate()
  } finally {
    await liveServer.close()
  }
})

test('Finding #6 & P2: ANCHOR_KIND_MISMATCH on duplicate promote/take-candidates, UNSUPPORTED_PROTOCOL_VERSION, and safe-revision bound (< MAX_SAFE_INTEGER)', async () => {
  const seeded = seedCommittedBatchState('Single winner take', ['veo', 'kling'])
  const targetTake = seeded.batch!.takes[0]
  const promotedFixture = promoteTakeState(
    seeded.state,
    {
      batchId: seeded.batch!.batchId,
      takeId: targetTake.takeId,
      targetTrackId: 'V1',
      expectedRevision: 2,
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { now: 1764517220000, trustedHostActor: 'human-workbench' }
  )

  const host = mockHost({
    settings: { enableLiveBridge: false, defaultFps: 24 },
    storage: { [OVS_STORAGE_KEY]: promotedFixture.state }
  })
  const worker = await mountWorker(main, { host })

  // Targeting take-candidates track -> ANCHOR_KIND_MISMATCH.
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: seeded.batch!.batchId,
        takeId: seeded.batch!.takes[1].takeId,
        targetTrackId: 'take-candidates',
        expectedRevision: 3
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
          expectedRevision: badRev
        }),
      (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
    )
  }

  // Duplicate promotion of already-promoted take at rev 3 -> ANCHOR_KIND_MISMATCH!
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: seeded.batch!.batchId,
        takeId: targetTake.takeId,
        targetTrackId: 'V1',
        expectedRevision: 3
      }),
    (err: unknown) => (err as { code?: string })?.code === 'ANCHOR_KIND_MISMATCH'
  )

  const state = await worker.request('studio.get_state')
  assert.equal(state.revision, 3)
  assert.equal(state.tracks.find((t) => t.trackId === 'V1')?.clips.length, 4)
  await worker.deactivate()
})

test('P1-1 mutex regression: serializes concurrent worker RPCs cleanly without storage races', async () => {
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

  const [first, second] = await Promise.all([
    worker.request('studio.get_state'),
    worker.request('studio.resetTrialProject', { confirmStandaloneReset: true })
  ])

  assert.equal(first.revision, 1)
  assert.equal(second.revision, 1)
  assert.notEqual(first.projectId, second.projectId)

  const after = await worker.request('studio.get_state')
  assert.equal(after.projectId, second.projectId)
  await worker.deactivate()
})

test('Finding #8 & P2-3 regression: rejects out-of-range score (>1), HTTP 500, malformed JSON, and malformed HTTP 200 takes:[{}] with structured UPSTREAM_ERROR / INVARIANT_VIOLATION instead of silent fallback', async () => {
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
          trustedHostActor: 'human-workbench',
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

  const originalFetch = globalThis.fetch
  let mode: 'malformed_takes' | 'http_500' | 'non_json' | 'offline' = 'malformed_takes'
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input)
    if (mode === 'offline') {
      throw new TypeError('fetch failed: ECONNREFUSED')
    }
    if (mode === 'http_500') {
      return new Response(JSON.stringify({ message: 'Core GPU worker crashed' }), {
        status: 500,
        headers: { 'content-type': 'application/json' }
      })
    }
    if (mode === 'non_json') {
      return new Response('<html><body>502 Bad Gateway</body></html>', {
        status: 200,
        headers: { 'content-type': 'text/html' }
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

    // 1. HTTP 200 `{ takes: [{}] }` -> structured INVARIANT_VIOLATION (never silent fallback).
    mode = 'malformed_takes'
    await assert.rejects(
      () =>
        worker.request('studio.propose_generation', {
          prompt: 'Live bridge malformed take check',
          models: ['veo', 'flux']
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean; upstreamStatus?: number }
        return e?.code === 'INVARIANT_VIOLATION' && e?.committed === false && e?.upstreamStatus === 200
      }
    )

    // 2. Upstream HTTP 500 -> structured UPSTREAM_ERROR with upstreamStatus: 500 (never silent fallback).
    mode = 'http_500'
    await assert.rejects(
      () =>
        worker.request('studio.update_grade', {
          gradePreset: 'teal_orange',
          expectedRevision: 1
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean; upstreamStatus?: number; message?: string }
        return (
          e?.code === 'UPSTREAM_ERROR' &&
          e?.committed === false &&
          e?.upstreamStatus === 500 &&
          /Core GPU worker crashed/.test(e?.message ?? '')
        )
      }
    )

    // 3. Upstream HTTP 200 malformed/non-JSON body -> structured UPSTREAM_ERROR with upstreamStatus: 200.
    mode = 'non_json'
    await assert.rejects(
      () => worker.request('studio.get_state'),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean; upstreamStatus?: number }
        return e?.code === 'UPSTREAM_ERROR' && e?.committed === false && e?.upstreamStatus === 200
      }
    )

    // 4. Connection refused / offline -> falls back cleanly to standalone mode.
    mode = 'offline'
    const offlineState = await worker.request('studio.get_state')
    assert.equal(offlineState.bridge.mode, 'standalone')
    assert.equal(offlineState.bridge.reachable, false)
    assert.match(offlineState.bridge.note, /offline/i)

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

    // Every proxied POST payload MUST have actor === "orca-plugin".
    for (const call of liveServer.calls) {
      if (call.method === 'POST' && call.body && typeof call.body === 'object') {
        assert.equal((call.body as Record<string, unknown>).actor, 'orca-plugin')
      }
    }

    await worker.deactivate()
  } finally {
    await liveServer.close()
  }
})

test('P1-5 & P2-1 regression: studio.resetTrialProject requires confirmStandaloneReset, forbids core-linked wipes, and isolates post-reset epoch', async () => {
  const beforeReset = seedCommittedBatchState('Pre-reset shot', ['veo'])
  const staleBatchId = beforeReset.batch!.batchId
  const staleTakeId = beforeReset.batch!.takes[0].takeId

  const host = mockHost({
    settings: { enableLiveBridge: false, defaultFps: 24 },
    storage: { [OVS_STORAGE_KEY]: beforeReset.state }
  })
  const worker = await mountWorker(main, { host })

  // 1. Calling studio.resetTrialProject without confirmStandaloneReset=true rejects with UNAUTHORIZED_APPLY!
  await assert.rejects(
    () => worker.request('studio.resetTrialProject'),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean; reason?: string }
      return (
        e?.code === 'UNAUTHORIZED_APPLY' &&
        e?.committed === false &&
        e?.reason === 'reset_confirmation_required'
      )
    }
  )

  // 2. Spoofing actor="human-workbench" on studio.resetTrialProject rejects with UNAUTHORIZED_APPLY!
  await assert.rejects(
    () =>
      worker.request('studio.resetTrialProject', {
        actor: 'human-workbench',
        confirmStandaloneReset: true
      }),
    (err: unknown) => {
      const e = err as { code?: string; committed?: boolean }
      return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
    }
  )

  // 3. Confirmed reset in standalone trial mode succeeds and rotates projectEpoch/projectId.
  const resetState = await worker.request('studio.resetTrialProject', {
    confirmStandaloneReset: true
  })
  assert.notEqual(resetState.projectId, beforeReset.state.projectId)
  assert.equal(resetState.revision, 1)
  assert.equal(resetState.projectName, '未命名工程')
  assert.deepEqual(resetState.tracks.flatMap((track) => track.clips), [])

  // Stale (batchId, takeId) from pre-reset epoch MUST reject with INVARIANT_VIOLATION.
  await assert.rejects(
    () =>
      worker.request('studio.promote_take', {
        batchId: staleBatchId,
        takeId: staleTakeId,
        targetTrackId: 'V1',
        expectedRevision: 1
      }),
    (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
  )

  await worker.deactivate()

  // 4. While core-linked to a live workbench, BOTH RPC and command studio.resetTrialProject MUST reject!
  const liveServer = await startMockLiveBridgeServer()
  try {
    const liveHost = mockHost({
      settings: {
        workbenchUrl: liveServer.url,
        enableLiveBridge: true,
        defaultFps: 24
      }
    })
    const liveWorker = await mountWorker(main, { host: liveHost })
    const liveState = await liveWorker.request('studio.get_state', { refreshBridge: true })
    assert.equal(liveState.bridge.mode, 'core-linked')

    await assert.rejects(
      () =>
        liveWorker.request('studio.resetTrialProject', {
          confirmStandaloneReset: true
        }),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean; reason?: string }
        return (
          e?.code === 'UNAUTHORIZED_APPLY' &&
          e?.committed === false &&
          e?.reason === 'core_linked_reset_forbidden'
        )
      }
    )

    await assert.rejects(
      () => liveWorker.command('studio.resetTrialProject'),
      (err: unknown) => {
        const e = err as { code?: string; committed?: boolean; reason?: string }
        return (
          e?.code === 'UNAUTHORIZED_APPLY' &&
          e?.committed === false &&
          e?.reason === 'core_linked_reset_forbidden'
        )
      }
    )

    const stillLive = await liveWorker.request('studio.get_state')
    assert.equal(stillLive.projectId, 'proj_live_core_01')
    await liveWorker.deactivate()
  } finally {
    await liveServer.close()
  }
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
  assert.match(String(resetSummary), /未命名工程/)
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})

test('OVS-17/18 v1.1 Worker RPCs: 5 additive tools, locked actor="orca-plugin", propose_only, progressive fallback, secret redaction, and live bridge', async () => {
  const host = mockHost({
    settings: {
      workbenchUrl: 'http://127.0.0.1:5178',
      enableLiveBridge: false,
      defaultFps: 24
    }
  })
  const worker = await mountWorker(main, { host })

  try {
    const initial = await worker.request('studio.get_state')
    assert.equal(initial.revision, 1)

    // 1. studio.list_external_connectors -> 0-MCP builtin_baseline ready, zero secrets
    const connList = await worker.request('studio.list_external_connectors')
    assert.equal(connList.ok, true)
    assert.equal(connList.engineMode, 'builtin_baseline')
    assert.equal(connList.zeroExternalMcpReady, true)
    assert.ok(connList.connectors.some((c) => c.tier === 'builtin_baseline' && c.status === 'ready'))
    assert.ok(
      connList.connectors.some((c) => c.connectorId === 'elevenlabs-tts' && c.headlessOnly === true)
    )

    // 2. studio.upsert_asset_lock -> propose_only succeeds without bumping revision
    const assetProposal = await worker.request('studio.upsert_asset_lock', {
      expectedRevision: initial.revision,
      assetId: 'asset_titanium_01',
      assetKind: 'product',
      name: 'Titanium Product Lock',
      colorPalette: ['#181B22', '#3B82F6'],
      strength: 0.9
    })
    assert.equal(assetProposal.ok, true)
    assert.equal(assetProposal.committed, false)
    assert.equal(assetProposal.assetLock.assetId, 'asset_titanium_01')
    assert.equal(assetProposal.state.revision, 1)

    // 3. studio.upsert_voice_profile -> propose_only succeeds without bumping revision
    const voiceProposal = await worker.request('studio.upsert_voice_profile', {
      expectedRevision: initial.revision,
      name: 'Brand Narrator',
      voiceId: 'builtin-en-warm-01',
      targetLufs: -14,
      duckingDb: -12
    })
    assert.equal(voiceProposal.ok, true)
    assert.equal(voiceProposal.committed, false)
    assert.equal(voiceProposal.voiceProfile.provider, 'builtin_baseline')
    assert.equal(voiceProposal.state.revision, 1)

    // 4. studio.propose_av_sync -> propose_only succeeds & rejects take-candidates with ANCHOR_KIND_MISMATCH
    const syncProposal = await worker.request('studio.propose_av_sync', {
      expectedRevision: initial.revision,
      trackId: 'V1',
      beatBpm: 120,
      lipSyncMode: 'builtin_vad'
    })
    assert.equal(syncProposal.ok, true)
    assert.equal(syncProposal.committed, false)
    assert.ok(syncProposal.syncAnchor.cutPointsSec.length > 0)

    await assert.rejects(
      () =>
        worker.request('studio.propose_av_sync', {
          expectedRevision: initial.revision,
          trackId: 'take-candidates'
        }),
      (err: unknown) => (err as { code?: string })?.code === 'ANCHOR_KIND_MISMATCH'
    )

    // 5. studio.invoke_external_connector -> silent fallback external_enhanced -> builtin_baseline + secret redaction + forbidMockForProductionOutput
    const invProposal = await worker.request('studio.invoke_external_connector', {
      expectedRevision: initial.revision,
      connectorId: 'elevenlabs-tts',
      operation: 'synthesize_voice',
      params: {
        script: 'Launch faster with Orca Video Studio',
        apiKey: 'sk-super-secret-value-123456',
        authorization: 'Bearer tok_abc123'
      }
    })
    assert.equal(invProposal.ok, true)
    assert.equal(invProposal.committed, false)
    assert.equal(invProposal.execution.routedTier, 'builtin_baseline')
    assert.equal(invProposal.execution.routedConnectorId, 'builtin-voice-synth')
    assert.equal(invProposal.execution.fallbackApplied, true)
    assert.equal(invProposal.execution.headlessOnly, true)
    assert.equal(invProposal.execution.forbidMockForProductionOutput, true)
    assert.equal(invProposal.execution.sanitizedParams.apiKey, '[REDACTED]')
    assert.equal(invProposal.execution.sanitizedParams.authorization, '[REDACTED]')

    await assert.rejects(
      () =>
        worker.request('studio.invoke_external_connector', {
          expectedRevision: initial.revision,
          connectorId: 'elevenlabs-tts',
          operation: 'synthesize_voice',
          forbidMockForProductionOutput: false
        }),
      (err: unknown) => (err as { code?: string })?.code === 'INVARIANT_VIOLATION'
    )

    // 6. Actor impersonation & orca-plugin commit rejected across all mutating v1.1 RPCs with ZERO revision bump
    for (const [rpcName, payload] of [
      [
        'studio.upsert_asset_lock',
        { expectedRevision: 1, assetId: 'a1', name: 'Lock', actor: 'human-workbench' }
      ],
      [
        'studio.upsert_asset_lock',
        { expectedRevision: 1, assetId: 'a1', name: 'Lock', actor: 'orca-plugin', applyMode: 'commit' }
      ],
      [
        'studio.upsert_voice_profile',
        { expectedRevision: 1, name: 'VO', voiceId: 'v1', actor: 'human-workbench' }
      ],
      [
        'studio.upsert_voice_profile',
        { expectedRevision: 1, name: 'VO', voiceId: 'v1', actor: 'orca-plugin', applyMode: 'commit' }
      ],
      [
        'studio.propose_av_sync',
        { expectedRevision: 1, trackId: 'V1', actor: 'human-workbench' }
      ],
      [
        'studio.propose_av_sync',
        { expectedRevision: 1, trackId: 'V1', actor: 'orca-plugin', applyMode: 'commit' }
      ],
      [
        'studio.invoke_external_connector',
        { expectedRevision: 1, connectorId: 'elevenlabs-tts', operation: 'run', actor: 'human-workbench' }
      ],
      [
        'studio.invoke_external_connector',
        {
          expectedRevision: 1,
          connectorId: 'elevenlabs-tts',
          operation: 'run',
          actor: 'orca-plugin',
          applyMode: 'commit'
        }
      ]
    ] as const) {
      await assert.rejects(
        () => worker.request(rpcName as never, payload as never),
        (err: unknown) =>
          (err as { code?: string; committed?: boolean })?.code === 'UNAUTHORIZED_APPLY' &&
          (err as { committed?: boolean })?.committed === false
      )
    }

    // 7. Stale expectedRevision rejected with REVISION_CONFLICT
    await assert.rejects(
      () =>
        worker.request('studio.upsert_asset_lock', {
          expectedRevision: 99,
          assetId: 'a1',
          name: 'Stale Lock'
        }),
      (err: unknown) =>
        (err as { code?: string; currentRevision?: number })?.code === 'REVISION_CONFLICT' &&
        (err as { currentRevision?: number })?.currentRevision === 1
    )

    const after = await worker.request('studio.get_state')
    assert.equal(after.revision, 1)
    assert.deepEqual(worker.refusals, [])
  } finally {
    await worker.deactivate()
  }

  // 8. Live bridge proxying for v1.1 routes
  const liveServer = await startMockLiveBridgeServer({
    configuredConnectorIds: ['veo-studio', 'elevenlabs-tts']
  })
  try {
    const liveWorker = await mountWorker(main, {
      host: mockHost({
        settings: {
          workbenchUrl: liveServer.url,
          enableLiveBridge: true,
          defaultFps: 24
        }
      })
    })
    const liveConns = await liveWorker.request('studio.list_external_connectors')
    assert.equal(liveConns.engineMode, 'external_enhanced')
    const liveInv = await liveWorker.request('studio.invoke_external_connector', {
      expectedRevision: 1,
      connectorId: 'elevenlabs-tts',
      operation: 'synthesize_voice'
    })
    assert.equal(liveInv.execution.routedTier, 'external_enhanced')
    assert.equal(liveInv.execution.fallbackApplied, false)
    await liveWorker.deactivate()
  } finally {
    await liveServer.close()
  }
})

test('R1 P1-4 & P1-2 regression: exotic actor values return UNAUTHORIZED_APPLY + committed:false without TypeError, and error/proposal payloads redact secrets', async () => {
  const host = mockHost({
    settings: {
      workbenchUrl: 'http://127.0.0.1:5178',
      enableLiveBridge: false,
      defaultFps: 24
    }
  })
  const worker = await mountWorker(main, { host })

  try {
    const nullProtoActor = Object.create(null)
    const throwingPrimitiveActor = {
      [Symbol.toPrimitive]() {
        throw new Error('boom')
      }
    }
    const exoticActors: unknown[] = [{ toString: 'x' }, nullProtoActor, throwingPrimitiveActor]

    for (const exoticActor of exoticActors) {
      assert.throws(
        () =>
          proposeGenerationState(createDefaultTrialProject(), {
            prompt: 'Exotic actor guardrail check',
            models: ['veo'],
            actor: exoticActor as never,
            applyMode: 'commit'
          }),
        (err: unknown) => {
          const e = err as { code?: string; committed?: boolean }
          return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
        }
      )

      await assert.rejects(
        () =>
          worker.request('studio.promote_take', {
            batchId: 'b1',
            takeId: 't1',
            expectedRevision: 1,
            actor: exoticActor as never,
            applyMode: 'commit'
          }),
        (err: unknown) => {
          const e = err as { code?: string; committed?: boolean }
          return e?.code === 'UNAUTHORIZED_APPLY' && e?.committed === false
        }
      )
    }

    // Secret redaction in proposal.reason and BridgeContractError.toPayload()
    const secretReason =
      'debug sk-live-secret-1234567890 ghp_abcdefghijklmnopqrstuvwxyz123456 Bearer secret-token-9999 apiKey=raw-key-007'
    const prop = await worker.request('studio.update_grade', {
      gradePreset: 'teal_orange',
      expectedRevision: 1,
      reason: secretReason
    })
    const propText = JSON.stringify(prop)
    assert.equal(propText.includes('sk-live-secret-1234567890'), false)
    assert.equal(propText.includes('ghp_abcdefghijklmnopqrstuvwxyz123456'), false)
    assert.equal(propText.includes('Bearer secret-token-9999'), false)
    assert.equal(propText.includes('raw-key-007'), false)

    const err = new main.BridgeContractError(
      'INVARIANT_VIOLATION',
      `Failed with sk-live-secret-1234567890 and Bearer secret-token-9999`,
      { reason: 'ghp_abcdefghijklmnopqrstuvwxyz123456' }
    )
    const payloadText = JSON.stringify(err.toPayload())
    assert.equal(payloadText.includes('sk-live-secret-1234567890'), false)
    assert.equal(payloadText.includes('Bearer secret-token-9999'), false)
    assert.equal(payloadText.includes('ghp_abcdefghijklmnopqrstuvwxyz123456'), false)
  } finally {
    await worker.deactivate()
  }
})

// ============================================================================
// P0 Hotfix #654 Part 1: Real `.ovs.json` Disk Creation, Dual-Path Native Launch,
// Fail-Honest Contract, and Symlink/Sandbox Security Regression Tests
// ============================================================================

test('Hotfix #654 Path 1: focused local workspace persists real .ovs.json (no overwrite), syncs active-session.json, calls workspace.open + editor.open, and create_project yields unique filenames', async () => {
  const env = createEditorLaunchTestEnv('ovs-654-path1-')
  try {
    const openedCalls: Array<{ method: string; params: unknown }> = []
    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-local-1',
          branch: 'main',
          displayName: 'Local Video Repo',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-local-1',
              kind: 'worktree',
              name: 'Local Video Repo',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        }),
        'workspace.open': (params: unknown) => {
          openedCalls.push({ method: 'workspace.open', params })
          return { opened: true }
        },
        'editor.open': (params: unknown) => {
          openedCalls.push({ method: 'editor.open', params })
          return { opened: true }
        }
      }
    })

    const worker = await mountWorker(main, { host })
    try {
      // 1. studio.open_editor creates real .ovs.json inside focused workspace & launches editor.open
      const openRes = await worker.request('studio.open_editor', {
        projectPath: 'projects/launch-spot.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(openRes.ok, true)
      assert.equal(openRes.editorOpen, true)
      assert.equal(openRes.launchPath, 'workspace_editor_open')
      assert.ok(openRes.activeProjectPath && env.exists(openRes.activeProjectPath))
      assert.equal(
        openRes.activeProjectPath,
        env.realpath(env.join(env.workspaceDir, 'projects', 'launch-spot.ovs.json'))
      )

      const diskDoc = JSON.parse(env.readText(openRes.activeProjectPath)) as Record<string, unknown>
      assert.equal(diskDoc.schemaVersion, 'ovs.bridge.v1')
      assert.ok(Array.isArray(diskDoc.tracks) && diskDoc.tracks.length >= 4)

      // active-session.json holds the REAL absolute path
      const ptr = readActiveStudioSessionPointer({ stateDir: env.stateDir })
      assert.ok(ptr)
      assert.equal(ptr?.activeProjectPath, openRes.activeProjectPath)
      assert.equal(ptr?.carrier, 'orca_custom_editor')

      // Host calls: workspace.open + editor.open with exact workspaceId & relative path
      assert.deepEqual(openedCalls[0], {
        method: 'workspace.open',
        params: { workspaceId: 'ws-local-1' }
      })
      assert.deepEqual(openedCalls[1], {
        method: 'editor.open',
        params: { workspaceId: 'ws-local-1', path: 'projects/launch-spot.ovs.json' }
      })

      const cockpit = await worker.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      assert.equal(cockpit.editorOpen, true)
      assert.equal(cockpit.activeProjectPath, openRes.activeProjectPath)

      // 2. studio.open_editor MUST NOT overwrite an existing .ovs.json with user edits!
      const customMarker = 'USER_CUSTOM_EDIT_DO_NOT_OVERWRITE_654'
      env.writeText(
        openRes.activeProjectPath,
        JSON.stringify({ ...diskDoc, projectName: customMarker, revision: 9 }, null, 2)
      )
      const reopenRes = await worker.request('studio.open_editor', {
        projectPath: openRes.activeProjectPath,
        actor: 'orca-plugin'
      })
      assert.equal(reopenRes.ok, true)
      assert.equal(reopenRes.editorOpen, true)
      const afterReopen = JSON.parse(env.readText(openRes.activeProjectPath)) as Record<string, unknown>
      assert.equal(afterReopen.projectName, customMarker)
      assert.equal(afterReopen.revision, 9)

      // 3. studio.create_project generates unique non-colliding filenames on disk!
      const created1 = await worker.request('studio.create_project', {
        projectName: 'Brand Launch Spot',
        actor: 'orca-plugin'
      })
      const created2 = await worker.request('studio.create_project', {
        projectName: 'Brand Launch Spot',
        actor: 'orca-plugin'
      })
      assert.equal(created1.ok, true)
      assert.equal(created1.editorOpen, true)
      assert.deepEqual(created1.state.tracks.flatMap((track) => track.clips), [])
      assert.equal(created2.ok, true)
      assert.equal(created2.editorOpen, true)
      assert.ok(created1.activeProjectPath && env.exists(created1.activeProjectPath))
      assert.ok(created2.activeProjectPath && env.exists(created2.activeProjectPath))
      assert.notEqual(created1.activeProjectPath, created2.activeProjectPath)

      // 4. studio.focus_editor_proposal invokes real native launch
      const callsBeforeFocus = openedCalls.length
      const focusRes = await worker.request('studio.focus_editor_proposal', {
        proposalId: 'tlprop_focus_01',
        targetAnchor: 'track:V1',
        actor: 'orca-plugin'
      })
      assert.equal(focusRes.ok, true)
      assert.equal(focusRes.editorOpen, true)
      assert.equal(focusRes.openedSplitCompare, true)
      assert.ok(openedCalls.length > callsBeforeFocus)
      assert.deepEqual(worker.refusals, [])
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('Hotfix #654 Path 2: fallback when no focused local workspace writes under OVS_STATE_DIR/projects and invokes orca plugin open --editor via execFile (shell:false)', async () => {
  const env = createEditorLaunchTestEnv('ovs-654-path2-')
  try {
    const argvLogPath = env.join(env.tempRoot, 'captured-argv.json')
    env.writeMockOrcaCli(`#!/usr/bin/env node
import fs from 'node:fs'
const args = process.argv.slice(2)
fs.writeFileSync(${JSON.stringify(argvLogPath)}, JSON.stringify(args), 'utf8')
if (args[0] === 'plugin' && args[1] === 'open' && args[2] === 'peterhiroshi-hub.video-studio' && args[3] === '--editor' && args[5] === '--json') {
  console.log(JSON.stringify({ ok: true, result: { opened: true, path: args[4] } }))
  process.exit(0)
}
console.log(JSON.stringify({ ok: false, error: { code: 'bad_args', message: 'unexpected args' } }))
process.exit(1)
`)

    // No focused local workspace (e.g. Bot Chat / Group view)
    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => null,
        'workspace.list': () => ({ workspaces: [], truncated: false })
      }
    })

    const worker = await mountWorker(main, { host })
    try {
      const openRes = await worker.request('studio.open_editor', {
        projectPath: 'projects/group-chat-spot.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(openRes.ok, true)
      assert.equal(openRes.editorOpen, true)
      assert.equal(openRes.launchPath, 'cli_plugin_open_editor')
      assert.ok(openRes.activeProjectPath && env.exists(openRes.activeProjectPath))
      assert.equal(
        openRes.activeProjectPath,
        env.realpath(env.join(env.stateDir, 'projects', 'group-chat-spot.ovs.json'))
      )

      const capturedArgv = JSON.parse(env.readText(argvLogPath)) as string[]
      assert.deepEqual(capturedArgv, [
        'plugin',
        'open',
        'peterhiroshi-hub.video-studio',
        '--editor',
        openRes.activeProjectPath,
        '--json'
      ])

      const ptr = readActiveStudioSessionPointer({ stateDir: env.stateDir })
      assert.equal(ptr?.activeProjectPath, openRes.activeProjectPath)
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('Hotfix #654 Fail-Honest: capability_denied, no_workspace, CLI non-zero/ok:false, and sync_active_session without editorMounted NEVER set editorOpenState=true', async () => {
  const env = createEditorLaunchTestEnv('ovs-654-failhonest-')
  try {
    // Case 1: Path 1 editor.open throws capability_denied -> Fail-Honest + Chinese re-approval guidance
    const hostCapDenied = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-local-1',
          branch: 'main',
          displayName: 'Local Repo',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-local-1',
              kind: 'worktree',
              name: 'Local Repo',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        }),
        'workspace.open': () => ({ opened: true }),
        'editor.open': () => {
          throw hostError('capability_denied', 'workspace:write approval required')
        }
      }
    })

    const worker1 = await mountWorker(main, { host: hostCapDenied })
    try {
      const res = await worker1.request('studio.open_editor', {
        projectPath: 'projects/cap-denied.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(res.ok, false)
      assert.equal(res.editorOpen, false)
      assert.equal(res.errorCode, 'capability_denied')
      assert.ok(res.activeProjectPath && env.exists(res.activeProjectPath))
      assert.match(res.messageZh, /重新批准|权限/)

      const cockpit = await worker1.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      assert.equal(cockpit.editorOpen, false)

      const focusFail = await worker1.request('studio.focus_editor_proposal', {
        proposalId: 'tlprop_denied',
        targetAnchor: 'track:V1',
        actor: 'orca-plugin'
      })
      assert.equal(focusFail.ok, false)
      assert.equal(focusFail.editorOpen, false)
      assert.equal(focusFail.openedSplitCompare, false)
      assert.equal(focusFail.errorCode, 'capability_denied')

      // studio.sync_active_session without editorMounted:true MUST NOT flip editorOpenState to true!
      await worker1.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: res.activeProjectPath,
          activeProjectRevision: 1,
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-03T00:00:00.000Z'
        },
        actor: 'orca-plugin'
      })
      const cockpitStillClosed = await worker1.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      assert.equal(cockpitStillClosed.editorOpen, false)

      // studio.sync_active_session WITH editorMounted:true honestly marks editorOpen = true!
      await worker1.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: res.activeProjectPath,
          activeProjectRevision: 1,
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-03T00:00:01.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })
      const cockpitMounted = await worker1.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      assert.equal(cockpitMounted.editorOpen, true)
    } finally {
      await worker1.deactivate()
    }

    // Case 2: Path 2 CLI non-zero exit with no_workspace (e.g. headless orca serve)
    env.writeMockOrcaCli(`#!/usr/bin/env node
console.log(JSON.stringify({ ok: false, error: { code: 'no_workspace', message: 'headless serve has no desktop window' } }))
process.exit(1)
`)
    const hostNoWs = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => null,
        'workspace.list': () => ({ workspaces: [], truncated: false })
      }
    })
    const worker2 = await mountWorker(main, { host: hostNoWs })
    try {
      const cliFail = await worker2.request('studio.open_editor', {
        projectPath: 'projects/headless.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(cliFail.ok, false)
      assert.equal(cliFail.editorOpen, false)
      assert.equal(cliFail.errorCode, 'no_workspace')
      assert.ok(cliFail.activeProjectPath && env.exists(cliFail.activeProjectPath))
      assert.equal((await worker2.request('studio.get_cockpit_state', { actor: 'orca-plugin' })).editorOpen, false)

      // Case 3: Path 2 CLI exits 0 but returns { ok: false } -> MUST still fail honestly!
      env.writeMockOrcaCli(`#!/usr/bin/env node
console.log(JSON.stringify({ ok: false, opened: false, code: 'unavailable' }))
process.exit(0)
`)
      const cliOkFalse = await worker2.request('studio.create_project', {
        projectName: 'Headless Spot',
        actor: 'orca-plugin'
      })
      assert.equal(cliOkFalse.ok, false)
      assert.equal(cliOkFalse.editorOpen, false)
      assert.equal(cliOkFalse.errorCode, 'unavailable')
      assert.equal((await worker2.request('studio.get_cockpit_state', { actor: 'orca-plugin' })).editorOpen, false)
    } finally {
      await worker2.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('Hotfix #654 Security: rejects symlink & out-of-sandbox traversal on BOTH Path 1 workspace write and Path 2 OVS_STATE_DIR/projects write', async () => {
  const env = createEditorLaunchTestEnv('ovs-654-security-')
  try {
    // Path 1: workspace with symlinked subdir & symlinked file pointing outside
    env.symlink(env.outsideDir, env.join(env.workspaceDir, 'evil-link-dir'))
    const outsideTarget = env.join(env.outsideDir, 'secret-target.ovs.json')
    env.writeText(outsideTarget, '{"sentinel":"do-not-touch"}')
    env.mkdir(env.join(env.workspaceDir, 'projects'))
    env.symlink(outsideTarget, env.join(env.workspaceDir, 'projects', 'symlink-file.ovs.json'))

    const hostWs = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-sec',
          branch: 'main',
          displayName: 'Sec Repo',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-sec',
              kind: 'worktree',
              name: 'Sec Repo',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        }),
        'workspace.open': () => ({ opened: true }),
        'editor.open': () => ({ opened: true })
      }
    })

    const worker1 = await mountWorker(main, { host: hostWs })
    try {
      // Traversal ../
      const travRes = await worker1.request('studio.open_editor', {
        projectPath: '../../outside/escape.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(travRes.ok, false)
      assert.equal(travRes.editorOpen, false)
      assert.equal(travRes.errorCode, 'SANDBOX_VIOLATION')

      // Out-of-sandbox absolute path
      const absOutRes = await worker1.request('studio.open_editor', {
        projectPath: env.join(env.outsideDir, 'escape-abs.ovs.json'),
        actor: 'orca-plugin'
      })
      assert.equal(absOutRes.ok, false)
      assert.equal(absOutRes.editorOpen, false)
      assert.equal(absOutRes.errorCode, 'SANDBOX_VIOLATION')
      assert.equal(env.exists(env.join(env.outsideDir, 'escape-abs.ovs.json')), false)

      // Symlinked subdir inside workspace
      const symDirRes = await worker1.request('studio.open_editor', {
        projectPath: 'evil-link-dir/escaped.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(symDirRes.ok, false)
      assert.equal(symDirRes.editorOpen, false)
      assert.equal(symDirRes.errorCode, 'STATE_SYMLINK_BLOCKED')
      assert.equal(env.exists(env.join(env.outsideDir, 'escaped.ovs.json')), false)

      // Symlinked target file inside workspace
      const symFileRes = await worker1.request('studio.open_editor', {
        projectPath: 'projects/symlink-file.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(symFileRes.ok, false)
      assert.equal(symFileRes.editorOpen, false)
      assert.equal(symFileRes.errorCode, 'STATE_SYMLINK_BLOCKED')
    } finally {
      await worker1.deactivate()
    }

    // Path 2: symlinked OVS_STATE_DIR/projects -> outsideDir MUST be blocked with zero outside write!
    env.symlink(env.outsideDir, env.join(env.stateDir, 'projects'))
    const hostNoWs = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      results: {
        'workspace.readContext': () => null,
        'workspace.list': () => ({ workspaces: [], truncated: false })
      }
    })
    const worker2 = await mountWorker(main, { host: hostNoWs })
    try {
      const p2SymRes = await worker2.request('studio.open_editor', {
        projectPath: 'projects/p2-escape.ovs.json',
        actor: 'orca-plugin'
      })
      assert.equal(p2SymRes.ok, false)
      assert.equal(p2SymRes.editorOpen, false)
      assert.equal(p2SymRes.errorCode, 'STATE_SYMLINK_BLOCKED')
      assert.equal(env.exists(env.join(env.outsideDir, 'p2-escape.ovs.json')), false)
    } finally {
      await worker2.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('OVS-25 Worker RPCs: studio.team.* (detectMode, listGroups, importGroup, provisionTemplate, refreshProvisioning) & #654 P2 authorize_studio_bot displayName', async () => {
  const env = createEditorLaunchTestEnv('ovs-25-worker-')
  try {
    const UUID_LEAD = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
    const UUID_COLOR = 'a1234567-89ab-4cde-8f01-23456789abcd'
    const UUID_OTHER = 'b2345678-9abc-4def-9012-3456789abcde'

    env.writeMockOrcaCli(`#!/usr/bin/env node
const args = process.argv.slice(2)
if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') {
  process.exit(1)
}
if (args[0] === 'bot' && args[1] === 'list') {
  console.log(JSON.stringify({
    ok: true,
    result: {
      bots: [
        { id: '${UUID_LEAD}', name: 'VideoStudio 制片导演', agent: 'claude', purpose: 'VideoStudio 分镜统筹', server: { name: "Peter's Mac mini" } },
        { id: '${UUID_COLOR}', name: 'VideoStudio 调色师', agent: 'gemini', purpose: 'VideoStudio 调色质检', server: { name: "Peter's Mac mini" } },
        { id: '${UUID_OTHER}', name: '日程提醒助手', agent: 'codex', purpose: '日常日历与邮件提醒' }
      ]
    }
  }))
  process.exit(0)
}
if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
  const ref = args[3] || ''
  if (ref.includes('制片导演') || ref === '${UUID_LEAD}') {
    console.log(JSON.stringify({ tools: ['video-studio:ovs_timeline_inspect'] }))
  } else {
    console.log(JSON.stringify({ tools: [] }))
  }
  process.exit(0)
}
if (args[0] === 'bot' && args[1] === 'tools' && args[2] === 'add') {
  console.log(JSON.stringify({ ok: true }))
  process.exit(0)
}
if (args[0] === 'bot' && args[1] === 'create' && args[2] === '--offer') {
  process.exit(99)
}
process.exit(1)
`)

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write']
    })
    const worker = await mountWorker(main, { host })
    try {
      // 1. studio.team.detectMode returns Mode B & all 3 PRD v1.5 templates
      const modeOut = await worker.request('studio.team.detectMode', { actor: 'orca-plugin' })
      assert.equal(modeOut.mode, 'safe_bridge_guided')
      assert.deepEqual(
        modeOut.templates.map((t) => t.templateId),
        ['ai-ad-4bot-crew', 'short-form-2bot-duo', 'brand-polish-3bot-trio']
      )

      // 2. studio.team.listGroups lists capable bundle (both VideoStudio bots incl. paired Mac mini host) + folded unrelated bundle cleanly
      const listOut = await worker.request('studio.team.listGroups', { actor: 'orca-plugin' })
      assert.equal(listOut.mode, 'safe_bridge_guided')
      assert.equal(listOut.groups.length, 2)
      assert.equal(listOut.groups[0].members.length, 2)
      assert.equal(listOut.groups[0].members[0].hasVideoStudioMcp, true)
      assert.equal(listOut.groups[0].members[0].hostLabel, "Peter's Mac mini")
      assert.equal(listOut.groups[0].members[1].hasVideoStudioMcp, false)
      assert.equal(listOut.groups[0].members[1].hostLabel, "Peter's Mac mini")
      assert.equal(listOut.groups[1].members.length, 1)
      assert.equal(listOut.groups[1].members[0].hasVideoStudioMcp, false)
      assert.equal(listOut.groups[1].members[0].hostLabel, '本机')

      // 3. studio.team.importGroup rejects ../ with 400 INVALID_CLI_BOT_REF
      await assert.rejects(
        () =>
          worker.request('studio.team.importGroup', {
            groupId: '../evil',
            actor: 'orca-plugin'
          }),
        /INVALID_CLI_BOT_REF/
      )

      // 4. studio.team.importGroup succeeds, attaches missing MCP, updates linkedGroupLabel, no UUID in messageZh
      const imported = await worker.request('studio.team.importGroup', {
        groupId: 'orca-studio-capable-bundle',
        groupName: '广告 2 人协作群',
        memberBotIds: [UUID_LEAD, UUID_COLOR],
        defaultResponderBotId: UUID_LEAD,
        attachMissingMcp: true,
        actor: 'orca-plugin'
      })
      assert.equal(imported.modeUsed, 'safe_bridge_guided')
      assert.equal(imported.defaultResponderBotId, UUID_LEAD)
      assert.match(imported.messageZh, /VideoStudio 制片导演/)
      assert.equal(/[0-9a-f]{8}-[0-9a-f]{4}-/i.test(imported.messageZh), false)

      const cockpit = await worker.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      assert.equal(cockpit.linkedGroupLabel, '广告 2 人协作群')

      // 5. studio.team.provisionTemplate & refreshProvisioning via official --offer
      const provisioned = await worker.request('studio.team.provisionTemplate', {
        templateId: 'short-form-2bot-duo',
        groupName: '极速短片双人组',
        actor: 'orca-plugin'
      })
      assert.equal(provisioned.modeUsed, 'safe_bridge_guided')
      assert.equal(provisioned.memberStatuses.length, 2)
      assert.ok(provisioned.guidedGroupSetupPayload?.starterPromptZh.includes('极速短片双人组'))

      const refreshed = await worker.request('studio.team.refreshProvisioning', {
        templateId: 'short-form-2bot-duo',
        groupName: '极速短片双人组',
        actor: 'orca-plugin'
      })
      assert.equal(refreshed.modeUsed, 'safe_bridge_guided')
      assert.equal(refreshed.memberStatuses.length, 2)

      // 6. #654 P2: studio.authorize_studio_bot uses human-readable displayName in messageZh
      const authRes = await worker.request('studio.authorize_studio_bot', {
        botId: UUID_LEAD,
        displayName: 'VideoStudio 制片导演',
        action: 'bind',
        actor: 'orca-plugin'
      })
      assert.match(authRes.messageZh, /VideoStudio 制片导演/)
      assert.equal(/[0-9a-f]{8}-[0-9a-f]{4}-/i.test(authRes.messageZh), false)
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('P1-P9-1 strict validation: all 5 studio.team.* Worker RPCs reject unknown keys, own proto keys, non-plain payloads, nested proto/invalid records, and groupName > 128 with 400 invalid_params while valid <= 128 payloads pass', async () => {
  const env = createEditorLaunchTestEnv('ovs-25-p1-p9-1-')
  try {
    const UUID_LEAD = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
    const cliLogPath = env.join(env.tempRoot, 'cli-invocations.log')

    // Keep the real CLI subprocess boundary without paying Node startup inside short probe budgets.
    env.writeMockOrcaCli(`#!/bin/sh
printf '%s\\n' "$*" >> "\${0%/*}/cli-invocations.log"
case "$1 $2 $3" in
  'bot list --json')
    printf '%s\\n' '{"ok":true,"result":{"bots":[{"id":"${UUID_LEAD}","name":"VideoStudio 制片导演","agent":"claude","purpose":"VideoStudio 分镜统筹"}]}}' ;;
  'bot tools --bot')
    printf '%s\\n' '{"tools":["video-studio:ovs_timeline_inspect"]}' ;;
  'bot create --offer')
    printf '%s\\n' '{"ok":true,"status":"offered"}' ;;
  *) exit 1 ;;
esac
`)

    const isInvalidParams400 = (err: unknown): boolean => {
      const e = err as { statusCode?: number; code?: string; message?: string }
      return e?.statusCode === 400 && e?.code === 'invalid_params'
    }

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write']
    })
    const worker = await mountWorker(main, { host })
    try {
      const callRaw = (method: string, payload: unknown) =>
        (worker.request as unknown as (m: string, p?: unknown) => Promise<unknown>)(method, payload)

      const allFiveRpcs = [
        { method: 'studio.team.detectMode', base: { actor: 'orca-plugin' } },
        { method: 'studio.team.listGroups', base: { actor: 'orca-plugin' } },
        {
          method: 'studio.team.importGroup',
          base: { groupId: 'orca-studio-capable-bundle', actor: 'orca-plugin' }
        },
        {
          method: 'studio.team.provisionTemplate',
          base: { templateId: 'short-form-2bot-duo', actor: 'orca-plugin' }
        },
        {
          method: 'studio.team.refreshProvisioning',
          base: { templateId: 'short-form-2bot-duo', actor: 'orca-plugin' }
        }
      ] as const

      // 1. Unknown extra keys -> 400 invalid_params on ALL 5 RPCs
      for (const rpc of allFiveRpcs) {
        await assert.rejects(
          () => callRaw(rpc.method, { ...rpc.base, unknownExtraKey: 'reject-me' }),
          isInvalidParams400
        )
      }

      // 2. Own-property __proto__, constructor, prototype (JSON.parse + Object.defineProperty non-enumerable) -> 400 invalid_params on ALL 5 RPCs
      for (const rpc of allFiveRpcs) {
        const jsonProtoPayload = Object.assign(JSON.parse('{"__proto__":{"polluted":true}}'), rpc.base)
        await assert.rejects(() => callRaw(rpc.method, jsonProtoPayload), isInvalidParams400)

        for (const protoKey of ['__proto__', 'constructor', 'prototype'] as const) {
          const nonEnumPayload: Record<string, unknown> = { ...rpc.base }
          Object.defineProperty(nonEnumPayload, protoKey, {
            value: { evil: true },
            enumerable: false,
            configurable: true
          })
          await assert.rejects(() => callRaw(rpc.method, nonEnumPayload), isInvalidParams400)

          const enumPayload: Record<string, unknown> = { ...rpc.base }
          Object.defineProperty(enumPayload, protoKey, {
            value: { evil: true },
            enumerable: true,
            configurable: true
          })
          await assert.rejects(() => callRaw(rpc.method, enumPayload), isInvalidParams400)
        }
      }

      // 3. Non-plain-object top-level payloads -> 400 invalid_params on ALL 5 RPCs
      const nonPlainPayloads: unknown[] = [[], 'bad', 123, true, null, new Date(), new Map()]
      for (const rpc of allFiveRpcs) {
        for (const badPayload of nonPlainPayloads) {
          await assert.rejects(() => callRaw(rpc.method, badPayload), isInvalidParams400)
        }
      }

      // Required-object RPCs must also reject `undefined`
      for (const requiredMethod of [
        'studio.team.importGroup',
        'studio.team.provisionTemplate',
        'studio.team.refreshProvisioning'
      ] as const) {
        await assert.rejects(() => callRaw(requiredMethod, undefined), isInvalidParams400)
      }

      // 4. Nested record & object strict guards (memberNameOverrides, customNames, memberRequests)
      await assert.rejects(
        () =>
          callRaw('studio.team.provisionTemplate', {
            templateId: 'short-form-2bot-duo',
            customNames: { 'script-edit-lead': 'x' },
            actor: 'orca-plugin'
          }),
        isInvalidParams400
      )
      await assert.rejects(
        () =>
          callRaw('studio.team.refreshProvisioning', {
            templateId: 'short-form-2bot-duo',
            customNames: { 'script-edit-lead': 'x' },
            actor: 'orca-plugin'
          }),
        isInvalidParams400
      )

      const nestedProtoRecord = JSON.parse('{"__proto__":{"polluted":true}}')
      const nestedNonEnumProtoRecord: Record<string, unknown> = {}
      Object.defineProperty(nestedNonEnumProtoRecord, 'constructor', {
        value: 'evil',
        enumerable: false,
        configurable: true
      })
      const nestedPrototypeRecord: Record<string, unknown> = {}
      Object.defineProperty(nestedPrototypeRecord, 'prototype', {
        value: 'evil',
        enumerable: true,
        configurable: true
      })

      for (const badOverrides of [
        nestedProtoRecord,
        nestedNonEnumProtoRecord,
        nestedPrototypeRecord,
        [],
        null,
        'bad',
        123,
        new Date(),
        new Map()
      ]) {
        await assert.rejects(
          () =>
            callRaw('studio.team.provisionTemplate', {
              templateId: 'short-form-2bot-duo',
              memberNameOverrides: badOverrides,
              actor: 'orca-plugin'
            }),
          isInvalidParams400
        )
      }

      const memberReqWithProto = Object.assign(JSON.parse('{"__proto__":{}}'), {
        roleKey: 'script-edit-lead',
        requestedName: '主创'
      })
      const memberReqWithNonEnumCtor: Record<string, unknown> = {
        roleKey: 'script-edit-lead',
        requestedName: '主创'
      }
      Object.defineProperty(memberReqWithNonEnumCtor, 'constructor', {
        value: {},
        enumerable: false,
        configurable: true
      })
      for (const badRequests of [
        'not-an-array',
        {},
        null,
        [null],
        [[]],
        ['bad'],
        [new Date()],
        [{ roleKey: 'script-edit-lead', requestedName: '主创', extraNestedKey: true }],
        [memberReqWithProto],
        [memberReqWithNonEnumCtor]
      ]) {
        await assert.rejects(
          () =>
            callRaw('studio.team.refreshProvisioning', {
              templateId: 'short-form-2bot-duo',
              memberRequests: badRequests,
              actor: 'orca-plugin'
            }),
          isInvalidParams400
        )
      }

      // 5. groupName > 128 chars (129 chars), empty/whitespace, and non-string -> 400 invalid_params on importGroup / provisionTemplate / refreshProvisioning
      const groupName129 = 'g'.repeat(129)
      for (const badGroupName of [groupName129, '', '   ', 123, null]) {
        await assert.rejects(
          () =>
            callRaw('studio.team.importGroup', {
              groupId: 'orca-studio-capable-bundle',
              groupName: badGroupName,
              actor: 'orca-plugin'
            }),
          isInvalidParams400
        )
        await assert.rejects(
          () =>
            callRaw('studio.team.provisionTemplate', {
              templateId: 'short-form-2bot-duo',
              groupName: badGroupName,
              actor: 'orca-plugin'
            }),
          isInvalidParams400
        )
        await assert.rejects(
          () =>
            callRaw('studio.team.refreshProvisioning', {
              templateId: 'short-form-2bot-duo',
              groupName: badGroupName,
              actor: 'orca-plugin'
            }),
          isInvalidParams400
        )
      }

      // Fail-closed guarantee: ZERO CLI invocations occurred for any rejected payload above!
      assert.equal(env.exists(cliLogPath), false, 'Rejected RPC payloads must never invoke Orca CLI')

      // 6. Positive boundary checks: undefined / {} on detectMode & listGroups, and exact 128-char groupName on all 3 mutating RPCs PASS cleanly!
      const modeUndef = await worker.request('studio.team.detectMode', undefined)
      assert.equal(modeUndef.mode, 'safe_bridge_guided')
      const modeEmpty = await worker.request('studio.team.detectMode', {})
      assert.equal(modeEmpty.mode, 'safe_bridge_guided')

      const listUndef = await worker.request('studio.team.listGroups', undefined)
      assert.equal(listUndef.mode, 'safe_bridge_guided')
      const listEmpty = await worker.request('studio.team.listGroups', {})
      assert.equal(listEmpty.groups.length, 1)

      const groupName128 = 'a'.repeat(128)
      const imported128 = await worker.request('studio.team.importGroup', {
        groupId: 'orca-studio-capable-bundle',
        groupName: groupName128,
        actor: 'orca-plugin'
      })
      assert.equal(imported128.groupName, groupName128)

      const provisioned128 = await worker.request('studio.team.provisionTemplate', {
        templateId: 'short-form-2bot-duo',
        groupName: groupName128,
        memberNameOverrides: { 'script-edit-lead': '主创导演' },
        actor: 'orca-plugin'
      })
      assert.equal(provisioned128.groupName, groupName128)
      assert.equal(provisioned128.ok, true)
      assert.equal(provisioned128.mode, 'bot_chat_handoff')
      assert.equal(provisioned128.cardPoppedInOrca, false)
      assert.equal(
        provisioned128.memberStatuses.some((s) => s.state === 'declined_or_failed'),
        false
      )

      const proposedBot = await worker.request('studio.propose_new_studio_bot', {
        name: 'VideoStudio 剪辑师',
        purpose: '负责多轨卡点精剪与节奏微调',
        actor: 'orca-plugin'
      })
      assert.equal(proposedBot.ok, true)
      assert.equal(proposedBot.mode, 'bot_chat_handoff')
      assert.equal(proposedBot.cardPoppedInOrca, false)
      assert.equal(proposedBot.invokedOfferCli, false)
      assert.ok(proposedBot.botPromptText.includes('VideoStudio 剪辑师'))
      assert.equal(proposedBot.messageZh.includes('已在 Orca 中弹出'), false)

      const refreshed128 = await worker.request('studio.team.refreshProvisioning', {
        templateId: 'short-form-2bot-duo',
        groupName: groupName128,
        memberRequests: [
          { roleKey: 'script-edit-lead', requestedName: '主创导演', isDefaultLead: true }
        ],
        actor: 'orca-plugin'
      })
      assert.equal(refreshed128.groupName, groupName128)
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('Item #701 Worker RPC: studio.clipboard.writeText enforces P1-P9-1 strict plain-object validation (400 invalid_params) and studio.team.listGroups exposes real Orca Groups + availableBots', async () => {
  const env = createEditorLaunchTestEnv('item701-worker-')
  try {
    const bots = [
      { id: 'local-vs-1', name: 'VideoStudio 本地导演', agent: 'claude', specialty: 'VideoStudio 分镜', chats: { count: 2, home: true } },
      { id: 'local-vs-2', name: 'VideoStudio 本地剪辑', agent: 'codex', specialty: 'VideoStudio 剪辑', chats: { count: 2, home: true } }
    ]
    env.writeMockOrcaCli(`#!/bin/sh
case "$1 $2 $3" in
  'bot list --json')
    printf '%s\\n' '${JSON.stringify({ ok: true, result: { bots } })}' ;;
  'bot tools --bot')
    printf '%s\\n' '{"tools":[{"server":"video-studio","name":"ovs_timeline_inspect"}]}' ;;
  'bot chats --bot')
    case "$4" in local-vs-1|local-vs-2) ;; *) exit 1 ;; esac
    printf '{"ok":true,"result":{"chats":[{"id":"bot-home-%s","title":"Home","home":true,"closed":false},{"id":"bot-group-member-%s","title":"videostudio-group","home":false,"closed":false}]}}\\n' "$4" "$4" ;;
  *) exit 1 ;;
esac
`)

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write']
    })
    const worker = await mountWorker(main, { host })
    const callRaw = (method: string, payload?: unknown) =>
      (worker.request as unknown as (m: string, p?: unknown) => Promise<unknown>)(method, payload)

    try {
      const assertInvalidParams = async (payload: unknown, label: string) => {
        await assert.rejects(
          () => callRaw('studio.clipboard.writeText', payload),
          (err: unknown) => {
            const e = err as { statusCode?: number; code?: string }
            assert.equal(e?.statusCode, 400, `Expected 400 for ${label}`)
            assert.equal(e?.code, 'invalid_params', `Expected invalid_params for ${label}`)
            return true
          }
        )
      }

      // 1. Non-plain objects, undefined, primitives, arrays -> 400 invalid_params
      await assertInvalidParams(undefined, 'undefined')
      await assertInvalidParams(null, 'null')
      await assertInvalidParams([], 'array')
      await assertInvalidParams('hello', 'string')
      await assertInvalidParams(42, 'number')
      await assertInvalidParams(new Date(), 'Date')
      await assertInvalidParams(new Map(), 'Map')

      // 2. Unknown keys (including actor/schemaVersion) & Symbol keys -> 400 invalid_params
      await assertInvalidParams({ text: 'ok', extra: 1 }, 'unknown extra key')
      await assertInvalidParams({ text: 'ok', actor: 'orca-plugin' }, 'unknown actor key')
      await assertInvalidParams({ text: 'ok', [Symbol('x')]: 1 }, 'symbol key')

      // 3. Own-property __proto__ / constructor / prototype -> 400 invalid_params
      const ownProto = JSON.parse('{"text":"ok","__proto__":{"polluted":true}}')
      await assertInvalidParams(ownProto, 'own __proto__')
      await assertInvalidParams({ text: 'ok', constructor: 'evil' }, 'own constructor')
      await assertInvalidParams({ text: 'ok', prototype: {} }, 'own prototype')

      // 4. Empty string, non-string, and >65536 chars -> 400 invalid_params
      await assertInvalidParams({}, 'missing text')
      await assertInvalidParams({ text: '' }, 'empty text')
      await assertInvalidParams({ text: 123 }, 'numeric text')
      await assertInvalidParams({ text: 'a'.repeat(65537) }, '>65536 chars')

      // 5. Valid payload returns honest boolean ok (true on darwin via pbcopy, UNSUPPORTED_PLATFORM elsewhere)
      const clipRes = await worker.request('studio.clipboard.writeText', {
        text: 'OVS_ITEM701_WORKER_RPC_TEST'
      })
      assert.equal(typeof clipRes.ok, 'boolean')
      const runtimePlatform = (globalThis as { process?: { platform?: string } }).process?.platform
      if (runtimePlatform === 'darwin') {
        assert.equal(clipRes.ok, true)
      } else {
        assert.equal(clipRes.ok, false)
        assert.equal(clipRes.error, 'UNSUPPORTED_PLATFORM')
      }

      // 6. studio.team.listGroups exposes real Orca Group (`videostudio-group`) + availableBots
      const listRes = await worker.request('studio.team.listGroups', { actor: 'orca-plugin' })
      assert.equal(listRes.groups.length, 1)
      assert.equal(listRes.groups[0].name, 'videostudio-group')
      assert.equal(listRes.groups[0].groupKind, 'orca_group')
      assert.equal(listRes.groups[0].hostLabel, '本机')
      assert.equal(listRes.groups[0].members.length, 2)
      assert.equal(listRes.availableBots?.length, 2)

      // 7. studio.team.importGroup strictly binds ONLY checked memberBotIds
      const imported = await worker.request('studio.team.importGroup', {
        groupId: listRes.groups[0].groupId,
        groupName: listRes.groups[0].name,
        memberBotIds: ['local-vs-1'],
        defaultResponderBotId: 'local-vs-1',
        actor: 'orca-plugin'
      })
      assert.deepEqual(imported.linkedBotIds, ['local-vs-1'])
      assert.equal(imported.defaultResponderBotId, 'local-vs-1')
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.cleanup()
  }
})

test('1044 worker: a group refusal redirects the same tagged turn and reads only the accepted session', async () => {
  const env = createEditorLaunchTestEnv('ovs-1044-')
  env.writeMockOrcaCli(`#!/usr/bin/env node
import fs from 'node:fs'
const args = process.argv.slice(2)
const opt = key => args[args.indexOf(key) + 1]
const ok = result => console.log(JSON.stringify({ ok: true, result }))
const record = process.env.HOME + '/turn'
switch (args.slice(0, 2).join(' ')) {
  case 'bot list': ok({ bots: [{ id: 'lead', name: 'Video Studio Lead' }] }); break
  case 'bot tools': ok({ tools: ['video-studio:ovs_timeline_inspect'] }); break
  case 'bot chats': ok({ chats: [
    { id: 'bot-group-member-a1111111-1111-4111-8111-111111111111', title: 'Film' },
    { id: 'old', title: 'Video Studio' }, { id: 'direct', home: true }
  ] }); break
  case 'agent send':
    if (opt('--id') === 'orca_session_id:old') {
      fs.writeFileSync(record, opt('--text'))
      console.error('Agent belongs to a bot group.')
      process.exit(1)
    }
    if (opt('--id') !== 'orca_session_id:direct' || fs.readFileSync(record, 'utf8') !== opt('--text')) process.exit(2)
    ok({ receipt: { requestId: 'req1' } }); break
  case 'agent wait': ok({ status: 'done', outcome: 'success' }); break
  case 'agent read':
    if (args[2] !== 'orca_session_id:direct') process.exit(2)
    ok({ entries: [
      { kind: 'message', role: 'user', text: fs.readFileSync(record, 'utf8') },
      { kind: 'message', role: 'assistant', text: 'Cut ready' }
    ] }); break
  default: process.exit(1)
}
`)
  const host = mockHost({ capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'] })
  const worker = await mountWorker(main, { host })
  try {
    const actor = 'orca-plugin'
    const { groups } = await worker.request('studio.team.listGroups', { actor })
    await worker.request('studio.team.importGroup', { actor, groupId: groups[0].groupId })
    const sent = await worker.request('studio.send_room_message', {
      actor, content: 'Review cut', requireOrca: true, explicitMentions: ['lead']
    })
    const targets = sent.dispatchedTargets as { chatId: string }[]
    assert.equal(targets?.[0]?.chatId, 'direct', JSON.stringify(sent))
    const result = await worker.request('studio.poll_room_replies', { actor, targets })
    assert.equal(result.replies[0].replyText, 'Cut ready')
    const { projectId } = await worker.request('studio.get_state', { actor, refreshBridge: false })
    const history = await worker.request('studio.sync_group_history', { actor, projectId })
    assert.equal(history.groupTitle, 'Film')
    assert.equal(history.messages.length, 1)
  } finally {
    await worker.deactivate()
    env.cleanup()
  }
})

test('Item #809 R1 P1-P1: worker surfaces pendingMotionProposals from shared MCP state file in studio.get_cockpit_state and applies/rejects via strict studio.review_motion_proposal RPC', async () => {
  const { readSharedMcpStateFileSafe, writeSharedMcpStateFileAtomicSafe } = await import(
    './dual-carrier-runtime.mjs'
  )
  const { applyTransitionState, applyMotionGraphicState, applyAeTemplateState } = await import(
    './motion-transitions-core.mjs'
  )

  const env = createEditorLaunchTestEnv('ovs-worker-r1-p1-')
  const stateFile = env.join(env.stateDir, 'studio-state.json')
  const nodeEnv = (globalThis as { process?: { env: Record<string, string | undefined> } }).process
    ?.env
  const prevStateFileEnv = nodeEnv?.OVS_STATE_FILE
  if (nodeEnv) nodeEnv.OVS_STATE_FILE = stateFile

  try {
    // Seed shared MCP state file with 3 pendingMotionProposals (transition + motion_graphic + ae_template)
    const baseState = createDefaultTrialProject({ fps: 24, projectId: 'proj_worker_r1_p1' })
    const v1ClipId = baseState.tracks.find((t) => t.trackId === 'V1')!.clips[0].clipId

    const trRes = applyTransitionState(baseState as unknown as Record<string, unknown>, {
      clipId: v1ClipId,
      edge: 'in',
      presetId: 'crosszoom',
      durationSec: 0.55,
      expectedRevision: baseState.revision
    })
    assert.equal(trRes.ok, true)
    const trState = trRes.state as Record<string, unknown>

    const mgRes = applyMotionGraphicState(trState, {
      clipId: v1ClipId,
      templateId: 'kpi_counter_bar',
      params: { title: '转化率', kpiValue: 250, accentColor: '#38BDF8' },
      expectedRevision: trState.revision as number
    })
    assert.equal(mgRes.ok, true)
    const mgState = mgRes.state as Record<string, unknown>

    const aeRes = applyAeTemplateState(
      mgState,
      {
        clipId: v1ClipId,
        templateId: 'ae_worker_hero',
        textOverrides: { headline: 'WORKER E2E' },
        expectedRevision: mgState.revision as number
      },
      {
        ok: true,
        format: 'lottie_json',
        activeAnimationId: null,
        summary: { name: 'Worker Hero', width: 1920, height: 1080, fps: 24, durationSec: 3, layerCount: 1, assetCount: 0 },
        lottieDocument: {
          v: '5.12.2',
          nm: 'Worker Hero',
          fr: 24,
          ip: 0,
          op: 72,
          w: 1920,
          h: 1080,
          assets: [],
          layers: [{ ty: 4, nm: 'Accent' }]
        }
      }
    )
    assert.equal(aeRes.ok, true)
    writeSharedMcpStateFileAtomicSafe(aeRes.state)

    const trProposalId = String(trRes.proposalId)
    const mgProposalId = String(mgRes.proposalId)
    const aeProposalId = String(aeRes.proposalId)

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      settings: { enableLiveBridge: false, defaultFps: 24 }
    })
    const worker = await mountWorker(main, { host })

    try {
      // 1. Cockpit state visibly surfaces all 3 pending motion proposals (zero raw tokens)
      const cockpit = await worker.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      const proposals = cockpit.recentProposals as Array<Record<string, unknown>>
      assert.equal(proposals.length, 3)
      assert.ok(proposals.some((p) => p.proposalId === trProposalId && p.kind === 'transition'))
      assert.ok(proposals.some((p) => p.proposalId === mgProposalId && p.kind === 'motion_graphic'))
      assert.ok(proposals.some((p) => p.proposalId === aeProposalId && p.kind === 'ae_template'))

      // 2. P1-P9-1 strict RPC validation rejects unknown keys & prototype keys
      await assert.rejects(
        () =>
          worker.request('studio.review_motion_proposal', {
            proposalId: trProposalId,
            decision: 'approve',
            actor: 'orca-plugin',
            unknownKey: true
          } as never),
        /未允许的参数键|invalid_params/i
      )
      await assert.rejects(
        () =>
          worker.request(
            'studio.review_motion_proposal',
            JSON.parse(
              `{"proposalId":"${trProposalId}","decision":"approve","actor":"orca-plugin","__proto__":{"pwn":true}}`
            )
          ),
        /禁止的原型属性键|invalid_params/i
      )

      // 3. Approve transition proposal -> mutates real project state, bumps revision, updates disk stateFile
      const approvedTr = await worker.request('studio.review_motion_proposal', {
        proposalId: trProposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(approvedTr.ok, true)
      assert.equal(approvedTr.committed, true)
      assert.equal(approvedTr.revision, baseState.revision + 1)

      // 4. Approve AE proposal -> writes reconstructable lottiePayload onto real clip
      const approvedAe = await worker.request('studio.review_motion_proposal', {
        proposalId: aeProposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(approvedAe.ok, true)
      assert.equal(approvedAe.committed, true)

      // 5. Reject motion graphic proposal -> removes from queue without applying commercialMotion
      const rejectedMg = await worker.request('studio.review_motion_proposal', {
        proposalId: mgProposalId,
        decision: 'reject',
        actor: 'orca-plugin'
      })
      assert.equal(rejectedMg.ok, true)
      assert.equal(rejectedMg.committed, false)

      // 6. Verify final persisted state in BOTH worker storage and shared OVS_STATE_FILE
      const finalState = await worker.request('studio.get_state', { actor: 'orca-plugin' })
      const finalClip = finalState.tracks.find((t) => t.trackId === 'V1')!.clips[0]
      assert.equal(finalClip.transitionIn?.presetId, 'crosszoom')
      const finalAe = finalClip.metadata?.aeTemplate as Record<string, unknown> | undefined
      assert.equal(finalAe?.templateId, 'ae_worker_hero')
      assert.equal((finalAe?.lottiePayload as Record<string, unknown> | undefined)?.nm, 'Worker Hero')
      assert.equal(finalClip.metadata?.commercialMotion, undefined)
      assert.equal((finalState.pendingMotionProposals ?? []).length, 0)

      const diskFinal = readSharedMcpStateFileSafe()?.rawState as Record<string, unknown>
      assert.equal((diskFinal.pendingMotionProposals as unknown[]).length, 0)
      const diskTracks = diskFinal.tracks as Array<{ clips: Array<{ transitionIn?: { presetId?: string } }> }>
      assert.equal(diskTracks[0].clips[0].transitionIn?.presetId, 'crosszoom')
    } finally {
      await worker.deactivate()
    }
  } finally {
    if (nodeEnv) {
      if (prevStateFileEnv === undefined) delete nodeEnv.OVS_STATE_FILE
      else nodeEnv.OVS_STATE_FILE = prevStateFileEnv
    }
    env.cleanup()
  }
})

function seedMotionWorkspace(env: ReturnType<typeof createEditorLaunchTestEnv>) {
  const stateDir = env.join(env.workspaceDir, '.ovs')
  env.mkdir(stateDir)
  env.writeText(env.join(stateDir, 'studio-state.json'), JSON.stringify(createDefaultTrialProject()))
}

test('Item #809 R2-P1-P1a: default runtime (OVS_STATE_FILE unset & unrelated Worker CWD) resolves <workspaceRoot>/.ovs/studio-state.json via workspace:read so MCP proposals are immediately visible to Worker & Panel', async () => {
  const env = createEditorLaunchTestEnv('ovs-worker-r2-p1a-')
  const unrelatedCwd = env.join(env.tempRoot, 'unrelated-worker-cwd')
  env.mkdir(unrelatedCwd)

  const nodeEnv = (globalThis as { process?: { env: Record<string, string | undefined> } }).process
    ?.env
  const prevStateFileEnv = nodeEnv?.OVS_STATE_FILE
  const prevStateDirEnv = nodeEnv?.OVS_STATE_DIR
  const originalCwd = env.getCwd()

  try {
    // Completely unset OVS_STATE_FILE & OVS_STATE_DIR and point Worker process.cwd() to unrelated dir
    if (nodeEnv) {
      delete nodeEnv.OVS_STATE_FILE
      delete nodeEnv.OVS_STATE_DIR
    }
    env.chdir(unrelatedCwd)
    seedMotionWorkspace(env)

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      settings: { enableLiveBridge: false, defaultFps: 24 },
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-r2-p1a',
          branch: 'main',
          displayName: 'R2 P1a Workspace',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-r2-p1a',
              kind: 'worktree',
              name: 'R2 P1a Workspace',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        })
      }
    })

    const worker = await mountWorker(main, { host })
    try {
      // Prime Worker state first (with OVS_STATE_FILE unset and unrelated CWD)
      const beforeList = await worker.request('studio.list_motion_proposals', { actor: 'orca-plugin' })
      assert.equal(beforeList.ok, true)
      assert.equal(beforeList.proposals.length, 0)

      // Spawn real MCP server in <workspaceRoot> with OVS_STATE_FILE completely unset
      const mcpResults = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined, OVS_STATE_DIR: undefined },
        calls: [
          { name: 'ovs_get_state', args: {} },
          {
            name: 'ovs_apply_transition',
            args: {
              clipId: 'clip_v1_intro_01',
              edge: 'in',
              presetId: 'crosszoom',
              durationSec: 0.6,
              expectedRevision: 1,
              actor: 'orca-plugin'
            }
          }
        ]
      })

      const applyRes = mcpResults[1]?.structuredContent as Record<string, unknown> | undefined
      assert.equal(mcpResults[1]?.isError, false)
      assert.ok(applyRes?.proposalId, 'Expected MCP to create pending motion proposal')
      const proposalId = String(applyRes?.proposalId)
      assert.equal(
        env.exists(env.join(env.workspaceDir, '.ovs', 'studio-state.json')),
        true,
        'MCP should write <workspaceRoot>/.ovs/studio-state.json'
      )

      // Worker immediately sees the proposal from <workspaceRoot>/.ovs/studio-state.json despite unset OVS_STATE_FILE and unrelated CWD!
      const listed = await worker.request('studio.list_motion_proposals', { actor: 'orca-plugin' })
      assert.equal(listed.ok, true)
      assert.equal(listed.proposals.length, 1)
      assert.equal(listed.proposals[0].proposalId, proposalId)

      const cockpit = await worker.request('studio.get_cockpit_state', { actor: 'orca-plugin' })
      const cockpitProposals = cockpit.recentProposals as Array<Record<string, unknown>>
      assert.ok(
        cockpitProposals.some((p) => p.proposalId === proposalId && p.kind === 'transition'),
        'Panel cockpit MUST immediately surface MCP proposal written to <workspaceRoot>/.ovs/studio-state.json'
      )

      // Bidirectional write-back: approving clears pendingMotionProposals in <workspaceRoot>/.ovs/studio-state.json
      const approved = await worker.request('studio.motion.resolveProposal', {
        proposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(approved.ok, true)
      assert.equal(approved.committed, true)

      const diskAfter = JSON.parse(
        env.readText(env.join(env.workspaceDir, '.ovs', 'studio-state.json'))
      ) as Record<string, unknown>
      assert.equal((diskAfter.pendingMotionProposals as unknown[]).length, 0)
    } finally {
      await worker.deactivate()
    }
  } finally {
    env.chdir(originalCwd)
    if (nodeEnv) {
      if (prevStateFileEnv === undefined) delete nodeEnv.OVS_STATE_FILE
      else nodeEnv.OVS_STATE_FILE = prevStateFileEnv
      if (prevStateDirEnv === undefined) delete nodeEnv.OVS_STATE_DIR
      else nodeEnv.OVS_STATE_DIR = prevStateDirEnv
    }
    env.cleanup()
  }
})

test('Item #809 R2-P1-P1b: studio.motion.resolveProposal (approve) atomically writes back to sandbox-validated active .ovs.json preserving 100% of Core fields and broadcasts motion.proposal_approved', async () => {
  const env = createEditorLaunchTestEnv('ovs-worker-r2-p1b-')
  const nodeEnv = (globalThis as { process?: { env: Record<string, string | undefined> } }).process
    ?.env
  const prevStateFileEnv = nodeEnv?.OVS_STATE_FILE

  try {
    if (nodeEnv) delete nodeEnv.OVS_STATE_FILE

    // 1. Write a rich .ovs.json project file on disk with full Core fields + custom metadata
    const projectFile = env.join(env.workspaceDir, 'projects', 'rich-core.ovs.json')
    const richProject = {
      schemaVersion: '1.0.0',
      id: 'proj_r2_p1b_rich',
      name: 'Rich Core Launch Spot',
      revision: 4,
      settings: {
        fps: 24,
        width: 1920,
        height: 1080,
        sampleRate: 48000,
        colorSpace: 'Rec.709'
      },
      assets: [
        { id: 'asset_hero_01', uri: 'media/hero.mp4', kind: 'video', sha256: 'abc123' }
      ],
      nodeGraph: {
        nodes: [{ id: 'n_grade', type: 'color_lut', params: { lut: 'kodak_2383' } }],
        edges: [{ from: 'n_in', to: 'n_grade' }]
      },
      tracks: [
        {
          id: 'V1',
          name: 'Video Main',
          kind: 'video',
          muted: false,
          solo: false,
          locked: false,
          clips: [
            {
              id: 'clip_v1_intro_01',
              name: 'Hero Shot 01',
              assetId: 'asset_hero_01',
              metadata: {
                cameraLens: '35mm-anamorphic',
                customOwner: 'director-bot'
              }
            }
          ]
        }
      ],
      clips: [{ id: 'aux_clip_ref', note: 'preserve top-level clips array' }],
      botCursors: [{ botId: 'director-bot', x: 0.42, y: 0.58 }],
      customMetadata: {
        brandGuideline: 'Icestone-2026',
        nestedArray: [1, { keep: true }]
      },
      updatedAt: '2026-12-07T00:00:00.000Z'
    }
    env.writeText(projectFile, `${JSON.stringify(richProject, null, 2)}\n`)
    seedMotionWorkspace(env)

    // 2. MCP submits transition + commercial motion + PNG-bearing .lottie AE proposals into <workspaceRoot>/.ovs/studio-state.json
    const pngAsset = createTinyValidPngAsset()
    const pngZipB64 = buildTestDotLottieZipBase64([
      {
        name: 'manifest.json',
        data: JSON.stringify({ version: '1.0', activeAnimationId: 'badge', animations: [{ id: 'badge' }] }),
        deflate: true
      },
      {
        name: 'animations/badge.json',
        data: JSON.stringify({
          v: '5.12.2',
          nm: 'Rich Core PNG Badge',
          fr: 24,
          ip: 0,
          op: 72,
          w: 1920,
          h: 1080,
          assets: [{ id: 'img_0', w: 1, h: 1, u: 'images/', p: 'logo.png', e: 0 }],
          layers: [{ ty: 4, nm: 'Badge Layer', ip: 0, op: 72, shapes: [] }]
        }),
        deflate: true
      },
      {
        name: 'images/logo.png',
        base64: pngAsset.base64,
        deflate: false
      }
    ])

    const mcpResults = await runMcpToolSequence({
      cwd: env.workspaceDir,
      env: { OVS_STATE_FILE: undefined },
      calls: [
        { name: 'ovs_get_state', args: {} },
        {
          name: 'ovs_apply_transition',
          args: {
            clipId: 'clip_v1_intro_01',
            edge: 'in',
            presetId: 'crosszoom',
            durationSec: 0.55,
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        },
        {
          name: 'ovs_apply_motion_graphic',
          args: {
            clipId: 'clip_v1_intro_01',
            templateId: 'kpi_counter_bar',
            params: { title: '转化率', kpiValue: 320, accentColor: '#38BDF8' },
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        },
        {
          name: 'ovs_apply_ae_template',
          args: {
            clipId: 'clip_v1_intro_01',
            dotLottieBase64: pngZipB64,
            templateId: 'ae_rich_core_png',
            textOverrides: { headline: 'CORE DISK WRITE' },
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        }
      ]
    })

    const trProposalId = String(mcpResults[1]?.structuredContent?.proposalId)
    const mgProposalId = String(mcpResults[2]?.structuredContent?.proposalId)
    const aeProposalId = String(mcpResults[3]?.structuredContent?.proposalId)
    assert.ok(trProposalId && mgProposalId && aeProposalId)

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      settings: { enableLiveBridge: false, defaultFps: 24 },
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-r2-p1b',
          branch: 'main',
          displayName: 'R2 P1b Workspace',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-r2-p1b',
              kind: 'worktree',
              name: 'R2 P1b Workspace',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        })
      }
    })

    const worker = await mountWorker(main, { host })
    try {
      // Bind active .ovs.json project path via sync_active_session
      await worker.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: projectFile,
          activeProjectRevision: 4,
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-07T00:00:00.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })

      // Approve all 3 proposals via studio.motion.resolveProposal
      const resTr = await worker.request('studio.motion.resolveProposal', {
        proposalId: trProposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(resTr.ok, true)
      assert.equal(resTr.committed, true)

      const resMg = await worker.request('studio.motion.resolveProposal', {
        proposalId: mgProposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(resMg.ok, true)
      assert.equal(resMg.committed, true)

      const resAe = await worker.request('studio.motion.resolveProposal', {
        proposalId: aeProposalId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(resAe.ok, true)
      assert.equal(resAe.committed, true)

      // Assert Worker broadcast 'motion.proposal_approved' with applied mutation details
      const approvedPosts = worker.posts.filter((p) => p.event === 'motion.proposal_approved')
      assert.equal(approvedPosts.length, 3, 'Expected 3 motion.proposal_approved broadcasts')
      assert.equal(
        (approvedPosts[0].payload as Record<string, unknown>)?.proposalId,
        trProposalId
      )
      assert.equal(
        (approvedPosts[0].payload as Record<string, unknown>)?.projectFileUpdated,
        true
      )

      // Read active .ovs.json DIRECTLY from disk and verify mutations + 100% Core field retention!
      const diskDoc = JSON.parse(env.readText(projectFile)) as Record<string, unknown>
      assert.equal(diskDoc.schemaVersion, '1.0.0')
      assert.equal(diskDoc.id, 'proj_r2_p1b_rich')
      assert.equal(diskDoc.name, 'Rich Core Launch Spot')
      assert.deepEqual(diskDoc.settings, richProject.settings)
      assert.deepEqual(diskDoc.assets, richProject.assets)
      assert.deepEqual(diskDoc.nodeGraph, richProject.nodeGraph)
      assert.deepEqual(diskDoc.clips, richProject.clips)
      assert.deepEqual(diskDoc.botCursors, richProject.botCursors)
      assert.deepEqual(diskDoc.customMetadata, richProject.customMetadata)

      const diskTracks = diskDoc.tracks as Array<{ clips: Array<Record<string, unknown>> }>
      const diskClip = diskTracks[0].clips[0]
      assert.equal((diskClip.transitionIn as Record<string, unknown>)?.presetId, 'crosszoom')
      const diskMeta = diskClip.metadata as Record<string, unknown>
      // Pre-existing clip metadata MUST be preserved 100%
      assert.equal(diskMeta.cameraLens, '35mm-anamorphic')
      assert.equal(diskMeta.customOwner, 'director-bot')
      // Approved commercialMotion persisted
      const diskMotion = diskMeta.commercialMotion as Record<string, unknown>
      assert.equal(diskMotion?.templateId, 'kpi_counter_bar')
      assert.equal((diskMotion?.params as Record<string, unknown>)?.kpiValue, 320)
      // Approved aeTemplate with reconstructable lottiePayload & embedded PNG persisted
      const diskAe = diskMeta.aeTemplate as Record<string, unknown>
      assert.equal(diskAe?.templateId, 'ae_rich_core_png')
      assert.equal((diskAe?.lottiePayload as Record<string, unknown>)?.nm, 'Rich Core PNG Badge')
      const diskPng = (diskAe?.embeddedAssets as Record<string, Record<string, unknown>>)?.['images/logo.png']
      assert.ok(diskPng, 'Expected embedded PNG asset persisted in .ovs.json')
      assert.equal(diskPng.sha256, pngAsset.sha256)
      assert.equal(env.sha256Base64(String(diskPng.base64)), pngAsset.sha256)

      // Security check: activeProjectPath outside workspace sandbox (symlink escape) MUST NOT be modified!
      const outsideProject = env.join(env.outsideDir, 'secret.ovs.json')
      const outsideOriginalText = `${JSON.stringify(richProject, null, 2)}\n`
      env.writeText(outsideProject, outsideOriginalText)
      const escapeLink = env.join(env.workspaceDir, 'projects', 'escape-link.ovs.json')
      env.symlink(outsideProject, escapeLink)

      await worker.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: escapeLink,
          activeProjectRevision: 4,
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-07T00:00:01.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })

      const secMcp = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined },
        calls: [
          {
            name: 'ovs_apply_transition',
            args: {
              clipId: 'clip_v1_intro_01',
              edge: 'out',
              presetId: 'fadeblack',
              durationSec: 0.5,
              expectedRevision: Number(resAe.revision),
              actor: 'orca-plugin'
            }
          }
        ]
      })
      const secPropId = String(secMcp[0]?.structuredContent?.proposalId)
      const secApprove = await worker.request('studio.motion.resolveProposal', {
        proposalId: secPropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(secApprove.ok, true)
      assert.equal(secApprove.projectFileUpdated, false)
      assert.equal(secApprove.writebackBlocked, true)
      assert.equal(secApprove.writebackReason, 'SYMLINK_BLOCKED')
      assert.equal(typeof secApprove.writebackWarningZh, 'string')
      assert.ok(String(secApprove.writebackWarningZh).includes('符号链接'))
      assert.equal(env.readText(outsideProject), outsideOriginalText, 'Symlink escape target MUST NOT be modified')
    } finally {
      await worker.deactivate()
    }
  } finally {
    if (nodeEnv) {
      if (prevStateFileEnv === undefined) delete nodeEnv.OVS_STATE_FILE
      else nodeEnv.OVS_STATE_FILE = prevStateFileEnv
    }
    env.cleanup()
  }
})

test('Item #809 Phase B + C: oversized approvals pull the document, sandbox guards block unsafe writes, and 3D, Motion Canvas and math scenes preserve Core fields', async () => {
  const env = createEditorLaunchTestEnv('ovs-item809-pb-worker-')
  const nodeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
  const prevStateFileEnv = nodeEnv?.OVS_STATE_FILE
  if (nodeEnv) delete nodeEnv.OVS_STATE_FILE

  try {
    const projectFile = env.join(env.workspaceDir, 'projects', 'phase-b-large.ovs.json')
    const richProject = {
      schemaVersion: '1.0.0',
      id: 'proj_pb_large_01',
      name: 'Phase B Large Spot',
      revision: 1,
      settings: { width: 1920, height: 1080, fps: 24, sampleRate: 48000, colorSpace: 'rec709' },
      assets: [{ id: 'asset_hero_pb', uri: 'file:///workspace/media/hero.mov', kind: 'video' }],
      nodeGraph: { id: 'ng_pb', nodes: [{ id: 'n_color', type: 'lut3d' }], edges: [] },
      tracks: [
        {
          id: 'track-v1',
          name: 'V1 Primary',
          kind: 'video',
          muted: false,
          solo: false,
          locked: false,
          clips: [
            {
              id: 'clip_v1_intro_01',
              name: 'Hero Shot 01',
              metadata: {
                cameraLens: '50mm-master-prime'
              }
            }
          ]
        }
      ],
      botCursors: [{ botId: 'director-bot', x: 0.25, y: 0.75 }],
      customMetadata: { campaign: 'PhaseB-2026' },
      updatedAt: '2026-12-07T00:00:00.000Z'
    }
    env.writeText(projectFile, `${JSON.stringify(richProject, null, 2)}\n`)
    seedMotionWorkspace(env)

    // Construct a valid > 200 KiB (~260 KiB) Bodymovin Lottie JSON payload
    const largeLayers = Array.from({ length: 180 }, (_, idx) => ({
      ty: 4,
      nm: `Kinetic_Vector_Layer_${idx}`,
      ip: 0,
      op: 72,
      shapes: [
        {
          ty: 'gr',
          nm: `Group_${idx}_${'A'.repeat(1300)}`,
          it: []
        }
      ]
    }))
    const largeLottieDoc = {
      v: '5.12.2',
      nm: 'Large 260KiB Broadcast Test Badge',
      fr: 24,
      ip: 0,
      op: 72,
      w: 1920,
      h: 1080,
      assets: [],
      layers: largeLayers
    }
    const rawLottieBytes = new TextEncoder().encode(JSON.stringify(largeLottieDoc)).byteLength
    assert.ok(rawLottieBytes > 200 * 1024, `Expected test Lottie payload > 200 KiB, got ${rawLottieBytes} B`)

    // Stage >200 KiB AE proposal + Phase B 3D Motion + Programmatic Motion proposals via MCP
    const mcpResults = await runMcpToolSequence({
      cwd: env.workspaceDir,
      env: { OVS_STATE_FILE: undefined },
      calls: [
        { name: 'ovs_get_state', args: {} },
        {
          name: 'ovs_apply_ae_template',
          args: {
            clipId: 'clip_v1_intro_01',
            templateId: 'ae_large_260k',
            lottieJson: largeLottieDoc,
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        },
        {
          name: 'ovs_apply_3d_motion',
          args: {
            clipId: 'clip_v1_intro_01',
            presetId: 'hero_kinetic_3d_bloom',
            headline: 'PHASE B 3D',
            postprocessing: {
              bloom: { enabled: true, intensity: 1.9, luminanceThreshold: 0.25, radius: 0.8 },
              godRays: { enabled: true, density: 0.9, decay: 0.92, weight: 0.4, exposure: 0.6 }
            },
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        },
        {
          name: 'ovs_apply_programmatic_motion',
          args: {
            clipId: 'clip_v1_intro_01',
            templateId: 'animated_kpi_chart',
            params: {
              title: 'Q4 REVENUE',
              bpm: 124,
              chartStyle: 'line'
            },
            expectedRevision: 1,
            actor: 'orca-plugin'
          }
        }
      ]
    })

    const largeAePropId = String(mcpResults[1]?.structuredContent?.proposalId)
    const m3dPropId = String(mcpResults[2]?.structuredContent?.proposalId)
    const mcPropId = String(mcpResults[3]?.structuredContent?.proposalId)
    assert.ok(largeAePropId.startsWith('aeprop_'))
    assert.ok(m3dPropId.startsWith('m3dprop_'))
    assert.ok(mcPropId.startsWith('mcprop_'))

    const host = mockHost({
      capabilities: ['storage:own', 'settings:own', 'workspace:read', 'workspace:write'],
      settings: { enableLiveBridge: false, defaultFps: 24 },
      results: {
        'workspace.readContext': () => ({
          workspaceId: 'ws-pb-large',
          branch: 'main',
          displayName: 'Phase B Large Workspace',
          terminals: []
        }),
        'workspace.list': () => ({
          workspaces: [
            {
              id: 'ws-pb-large',
              kind: 'worktree',
              name: 'Phase B Large Workspace',
              path: env.workspaceDir,
              branch: 'main',
              hostId: 'local'
            }
          ],
          truncated: false
        })
      }
    })
    const worker = await mountWorker(main, { host })
    try {
      await worker.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: projectFile,
          activeProjectRevision: 1,
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-07T00:00:00.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })

      // 1. Approve >200 KiB AE Lottie proposal -> lightweight <200 KiB broadcast with requiresDocumentPull=true
      const resLarge = await worker.request('studio.motion.resolveProposal', {
        proposalId: largeAePropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(resLarge.ok, true)
      assert.equal(resLarge.committed, true)
      assert.equal(resLarge.projectFileUpdated, true)

      const approvedPosts = worker.posts.filter((p) => p.event === 'motion.proposal_approved')
      assert.equal(approvedPosts.length, 1)
      const largeBroadcast = approvedPosts[0].payload as Record<string, unknown>
      const broadcastBytes = new TextEncoder().encode(JSON.stringify(largeBroadcast)).byteLength
      assert.ok(
        broadcastBytes < 200 * 1024,
        `Expected lightweight broadcast strictly < 200 KiB, got ${broadcastBytes} B`
      )
      assert.equal(largeBroadcast.requiresDocumentPull, true)
      assert.equal(largeBroadcast.proposalId, largeAePropId)
      assert.equal(largeBroadcast.projectPath, projectFile)
      assert.equal(typeof largeBroadcast.revision, 'number')
      assert.ok(
        typeof largeBroadcast.payloadBytes === 'number' && largeBroadcast.payloadBytes > 200 * 1024,
        'Expected payloadBytes > 204800'
      )
      assert.equal(largeBroadcast.proposal, undefined, 'Oversized proposal must NOT be embedded in broadcast')
      assert.equal(largeBroadcast.state, undefined, 'Oversized state must NOT be embedded in broadcast')

      // Also verify every studio.stateChanged post stayed strictly <= 200 KiB
      for (const post of worker.posts.filter((p) => p.event === 'studio.stateChanged')) {
        const postBytes = new TextEncoder().encode(JSON.stringify(post.payload)).byteLength
        assert.ok(postBytes <= 200 * 1024, `studio.stateChanged post exceeded 200 KiB: ${postBytes} B`)
      }

      // 2. Approve Phase B 3D Motion & Programmatic Motion proposals -> atomic .ovs.json writeback
      const res3d = await worker.request('studio.motion.resolveProposal', {
        proposalId: m3dPropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(res3d.ok, true)
      assert.equal(res3d.projectFileUpdated, true)

      const resMc = await worker.request('studio.motion.resolveProposal', {
        proposalId: mcPropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(resMc.ok, true)
      assert.equal(resMc.projectFileUpdated, true)

      // Verify disk .ovs.json has full >200 KiB Lottie + Phase B motion3D/postprocessing/programmaticMotion + 100% Core fields
      const diskDoc = JSON.parse(env.readText(projectFile)) as Record<string, unknown>
      assert.deepEqual(diskDoc.assets, richProject.assets)
      assert.deepEqual(diskDoc.nodeGraph, richProject.nodeGraph)
      assert.deepEqual(diskDoc.botCursors, richProject.botCursors)
      assert.deepEqual(diskDoc.customMetadata, richProject.customMetadata)
      const diskClip = (diskDoc.tracks as Array<{ clips: Array<Record<string, unknown>> }>)[0].clips[0]
      assert.equal((diskClip.motion3D as Record<string, unknown>)?.presetId, 'hero_kinetic_3d_bloom')
      assert.equal((diskClip.motion3D as Record<string, unknown>)?.headline, 'PHASE B 3D')
      assert.equal(
        ((diskClip.postprocessing as Record<string, Record<string, unknown>>)?.bloom)?.intensity,
        1.9
      )
      const diskMeta = diskClip.metadata as Record<string, Record<string, unknown>>
      assert.equal(diskMeta.cameraLens, '50mm-master-prime')
      assert.equal(diskMeta.aeTemplate?.templateId, 'ae_large_260k')
      assert.equal(
        ((diskMeta.aeTemplate?.lottiePayload as Record<string, unknown>)?.layers as unknown[])?.length,
        180
      )
      assert.equal(diskMeta.programmaticMotion?.templateId, 'animated_kpi_chart')
      assert.equal(diskMeta.programmaticMotion?.engine, 'motion-canvas-core')
      assert.equal((diskMeta.programmaticMotion?.params as Record<string, unknown>)?.bpm, 124)

      // An approved math scene on the same Lottie-heavy clip must use the document pull.
      const [mathResult] = await runMcpToolSequence({
        cwd: env.outsideDir,
        env: { OVS_STATE_FILE: undefined, OVS_WORKSPACE_ROOT: env.workspaceDir },
        calls: [{
          name: 'ovs_apply_math_explainer',
          args: {
            clipId: 'clip_v1_intro_01',
            templateId: 'architecture_data_flow',
            params: { title: 'Local architecture', preferManim: false },
            expectedRevision: Number(resMc.revision)
          }
        }]
      })
      const mathId = String(mathResult.structuredContent?.proposalId)
      assert.match(mathId, /^mathprop_/)
      const listed = await worker.request('studio.list_motion_proposals', { actor: 'orca-plugin' })
      assert.ok(listed.proposals.some((p) => p.proposalId === mathId))
      const mathApproval = await worker.request('studio.motion.resolveProposal', {
        proposalId: mathId,
        decision: 'approve',
        expectedRevision: Number(resMc.revision)
      })
      assert.equal(mathApproval.projectFileUpdated, true)
      const mathBroadcast = worker.posts.filter((p) => p.event === 'motion.proposal_approved').at(-1)!
      const mathNotice = mathBroadcast.payload as Record<string, unknown>
      assert.equal(mathNotice.requiresDocumentPull, true)
      assert.equal(mathNotice.revision, mathApproval.revision)
      assert.ok(new TextEncoder().encode(JSON.stringify(mathNotice)).byteLength < 200 * 1024)

      const mathDoc = JSON.parse(env.readText(projectFile))
      const { mathExplainer, ...unchangedClip } = mathDoc.tracks[0].clips[0]
      assert.deepEqual(mathExplainer, (mathResult.structuredContent?.proposal as Record<string, unknown>).mathExplainer)
      assert.deepEqual(unchangedClip, diskClip)
      mathDoc.tracks[0].clips[0] = diskClip
      mathDoc.revision = diskDoc.revision
      mathDoc.updatedAt = diskDoc.updatedAt
      assert.deepEqual(mathDoc, diskDoc)

      // 3. Outside-workspace regular file writeback blocked -> structured OUTSIDE_WORKSPACE_SANDBOX metadata
      const outsideProject = env.join(env.outsideDir, 'outside-regular.ovs.json')
      env.writeText(outsideProject, `${JSON.stringify(richProject, null, 2)}\n`)
      await worker.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: outsideProject,
          activeProjectRevision: Number(mathApproval.revision),
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-07T00:00:05.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })
      const outMcp = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined },
        calls: [
          {
            name: 'ovs_apply_3d_motion',
            args: {
              clipId: 'clip_v1_intro_01',
              presetId: 'metric_wall_vignette',
              expectedRevision: Number(mathApproval.revision),
              actor: 'orca-plugin'
            }
          }
        ]
      })
      const outRes = await worker.request('studio.motion.resolveProposal', {
        proposalId: String(outMcp[0]?.structuredContent?.proposalId),
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(outRes.ok, true)
      assert.equal(outRes.projectFileUpdated, false)
      assert.equal(outRes.writebackBlocked, true)
      assert.equal(outRes.writebackReason, 'OUTSIDE_WORKSPACE_SANDBOX')
      assert.ok(String(outRes.writebackWarningZh).includes('工作区之外'))

      // 4. P2 Clean Sweep: >200 KiB approved payload + blocked disk writeback (OUTSIDE_WORKSPACE_SANDBOX & SYMLINK_BLOCKED)
      // MUST NOT emit an invalid `requiresDocumentPull: true` pull-only broadcast; instead skip it and surface an honest structured warning!
      const largeBlockedMcp = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined },
        calls: [
          {
            name: 'ovs_apply_ae_template',
            args: {
              clipId: 'clip_v1_intro_01',
              templateId: 'ae_large_blocked_outside',
              lottieJson: largeLottieDoc,
              expectedRevision: Number(outRes.revision),
              actor: 'orca-plugin'
            }
          }
        ]
      })
      const largeOutsidePropId = String(largeBlockedMcp[0]?.structuredContent?.proposalId)
      const postsBeforeOutside = worker.posts.filter((p) => p.event === 'motion.proposal_approved').length
      const largeOutsideRes = await worker.request('studio.motion.resolveProposal', {
        proposalId: largeOutsidePropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(largeOutsideRes.ok, true)
      assert.equal(largeOutsideRes.committed, true)
      assert.equal(largeOutsideRes.projectFileUpdated, false)
      assert.equal(largeOutsideRes.writebackBlocked, true)
      assert.equal(largeOutsideRes.writebackReason, 'OUTSIDE_WORKSPACE_SANDBOX')
      assert.equal(largeOutsideRes.pullBroadcastSkipped, true)
      assert.equal(largeOutsideRes.pullBroadcastSkipReason, 'WRITEBACK_BLOCKED_OVERSIZED_PAYLOAD')
      assert.equal(largeOutsideRes.requiresDocumentPull, false)
      assert.ok(typeof largeOutsideRes.syncWarningZh === 'string' && largeOutsideRes.syncWarningZh.includes('200 KiB'))
      assert.ok(String(largeOutsideRes.writebackWarningZh).includes('工作区之外'))
      const postsAfterOutside = worker.posts.filter((p) => p.event === 'motion.proposal_approved')
      assert.equal(
        postsAfterOutside.length,
        postsBeforeOutside,
        'Oversized payload with OUTSIDE_WORKSPACE_SANDBOX blocked writeback MUST NOT emit invalid requiresDocumentPull=true broadcast'
      )

      // Also verify SYMLINK_BLOCKED + >200 KiB payload skips invalid pull-only broadcast
      const symlinkEscape = env.join(env.workspaceDir, 'projects', 'large-symlink-escape.ovs.json')
      const outsideSymlinkTarget = env.join(env.outsideDir, 'large-symlink-target.ovs.json')
      const originalTargetText = `${JSON.stringify(richProject, null, 2)}\n`
      env.writeText(outsideSymlinkTarget, originalTargetText)
      env.symlink(outsideSymlinkTarget, symlinkEscape)

      await worker.request('studio.sync_active_session', {
        pointer: {
          schemaVersion: 1,
          activeProjectPath: symlinkEscape,
          activeProjectRevision: Number(largeOutsideRes.revision),
          carrier: 'orca_custom_editor',
          defaultResponderBotId: null,
          linkedStudioBots: [],
          permissionMode: 'ask_before_generating',
          pendingNeedsMeIds: [],
          updatedAtIso: '2026-12-07T00:00:10.000Z'
        },
        editorMounted: true,
        actor: 'orca-plugin'
      })
      const largeSymlinkMcp = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined },
        calls: [
          {
            name: 'ovs_apply_ae_template',
            args: {
              clipId: 'clip_v1_intro_01',
              templateId: 'ae_large_blocked_symlink',
              lottieJson: largeLottieDoc,
              expectedRevision: Number(largeOutsideRes.revision),
              actor: 'orca-plugin'
            }
          }
        ]
      })
      const largeSymlinkPropId = String(largeSymlinkMcp[0]?.structuredContent?.proposalId)
      const postsBeforeSymlink = worker.posts.filter((p) => p.event === 'motion.proposal_approved').length
      const largeSymlinkRes = await worker.request('studio.motion.resolveProposal', {
        proposalId: largeSymlinkPropId,
        decision: 'approve',
        actor: 'orca-plugin'
      })
      assert.equal(largeSymlinkRes.ok, true)
      assert.equal(largeSymlinkRes.committed, true)
      assert.equal(largeSymlinkRes.projectFileUpdated, false)
      assert.equal(largeSymlinkRes.writebackBlocked, true)
      assert.equal(largeSymlinkRes.writebackReason, 'SYMLINK_BLOCKED')
      assert.equal(largeSymlinkRes.pullBroadcastSkipped, true)
      assert.equal(largeSymlinkRes.pullBroadcastSkipReason, 'WRITEBACK_BLOCKED_OVERSIZED_PAYLOAD')
      assert.equal(largeSymlinkRes.requiresDocumentPull, false)
      assert.ok(typeof largeSymlinkRes.syncWarningZh === 'string' && largeSymlinkRes.syncWarningZh.includes('200 KiB'))
      assert.ok(String(largeSymlinkRes.writebackWarningZh).includes('符号链接'))
      assert.equal(env.readText(outsideSymlinkTarget), originalTargetText, 'Symlink target MUST remain untouched')
      const postsAfterSymlink = worker.posts.filter((p) => p.event === 'motion.proposal_approved')
      assert.equal(
        postsAfterSymlink.length,
        postsBeforeSymlink,
        'Oversized payload with SYMLINK_BLOCKED writeback MUST NOT emit invalid requiresDocumentPull=true broadcast'
      )

      const [clearMath] = await runMcpToolSequence({
        cwd: env.workspaceDir,
        env: { OVS_STATE_FILE: undefined },
        calls: [{
          name: 'ovs_apply_math_explainer',
          args: {
            clipId: 'clip_v1_intro_01',
            clear: true,
            expectedRevision: Number(largeSymlinkRes.revision)
          }
        }]
      })
      const blockedMath = await worker.request('studio.motion.resolveProposal', {
        proposalId: String(clearMath.structuredContent?.proposalId),
        decision: 'approve',
        expectedRevision: Number(largeSymlinkRes.revision)
      })
      assert.equal(blockedMath.committed, true)
      assert.equal(blockedMath.projectFileUpdated, false)
      assert.equal(blockedMath.writebackReason, 'SYMLINK_BLOCKED')
      assert.equal(blockedMath.pullBroadcastSkipped, true)
      assert.equal(env.readText(outsideSymlinkTarget), originalTargetText)
      const resolved = await worker.request('studio.get_state')
      assert.equal(resolved.tracks[0].clips[0].mathExplainer, undefined)
    } finally {
      await worker.deactivate()
    }
  } finally {
    if (nodeEnv) {
      if (prevStateFileEnv === undefined) delete nodeEnv.OVS_STATE_FILE
      else nodeEnv.OVS_STATE_FILE = prevStateFileEnv
    }
    env.cleanup()
  }
})
