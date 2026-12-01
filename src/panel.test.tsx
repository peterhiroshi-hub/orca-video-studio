// Components panel tests for `src/panel.tsx` run via `orca plugin test . --json`.
import { afterEach, assert, hostError, mockHost, mount, test, type TestPanel } from 'orca/testing'
import {
  buildExportPlan,
  createDefaultTrialProject,
  getSelectionState,
  promoteTakeState,
  proposeGenerationState,
  updateGradeState,
  type StudioProjectState
} from './bridge-contract'
import * as panel from './panel'

let activePanel: TestPanel | undefined
afterEach(async () => {
  await activePanel?.unmount()
  activePanel = undefined
})

function createStatefulMockHost() {
  let state: StudioProjectState = createDefaultTrialProject({ now: 1764517200000 })
  const seenActors: string[] = []
  return {
    getState: () => state,
    setState: (next: StudioProjectState) => {
      state = next
    },
    seenActors,
    host: mockHost({
      requests: {
        'studio.get_state': () => state,
        'studio.get_selection': () => getSelectionState(state),
        'studio.propose_generation': (input) => {
          seenActors.push(String(input.actor ?? 'undefined'))
          const result = proposeGenerationState(state, input, { now: 1764517210000 })
          if (result.committed) state = result.state
          return result
        },
        'studio.promote_take': (input) => {
          seenActors.push(String(input.actor ?? 'undefined'))
          if (input.expectedRevision !== state.revision) {
            throw hostError(
              'REVISION_CONFLICT',
              `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}`
            )
          }
          const result = promoteTakeState(state, input, { now: 1764517220000 })
          if (result.committed) state = result.state
          return result
        },
        'studio.update_grade': (input) => {
          seenActors.push(String(input.actor ?? 'undefined'))
          if (input.expectedRevision !== state.revision) {
            throw hostError(
              'REVISION_CONFLICT',
              `Expected revision ${input.expectedRevision} does not match current project revision ${state.revision}`
            )
          }
          const result = updateGradeState(state, input, { now: 1764517230000 })
          if (result.committed) state = result.state
          return result
        },
        'studio.export_plan': (input) => {
          seenActors.push(String(input?.actor ?? 'undefined'))
          return buildExportPlan(state, input)
        },
        'studio.resetTrialProject': (input) => {
          seenActors.push(String(input?.actor ?? 'undefined'))
          if (!input?.confirmStandaloneReset) {
            throw hostError('UNAUTHORIZED_APPLY', 'Reset confirmation required')
          }
          state = createDefaultTrialProject({ now: 1764517240000 })
          return state
        }
      }
    })
  }
}

test('dispatches propose-only RPCs with locked actor="orca-plugin", displays proposals, receives workbench stateChanged, exports OTIO, and resets', async () => {
  const harness = createStatefulMockHost()
  activePanel = await mount(panel, { host: harness.host })

  assert.ok(activePanel.find({ text: 'AI Product Launch 15s' }))
  assert.ok(activePanel.find({ text: '24 fps' }))
  assert.ok(activePanel.find({ text: 'rev 1' }))
  assert.ok(activePanel.find({ text: 'Standalone Trial' }))
  assert.ok(activePanel.find({ text: 'V1 Main' }))
  assert.ok(activePanel.find({ text: 'V2 Candidates' }))
  assert.ok(activePanel.find({ text: 'A1 Audio' }))
  assert.ok(activePanel.find({ text: 'S1 Subtitles' }))

  // Enable Flux in addition to default Veo, Kling, Runway and update prompt.
  await activePanel.toggle({ label: 'Flux' })
  await activePanel.type({ label: 'Shot Prompt' }, 'Titanium lens orbit in rain', { replace: true })
  await activePanel.press({ text: 'Generate Takes' })

  // Propose-only generation never mutates committed revision; panel renders proposal preview.
  assert.ok(activePanel.find({ text: /Generation proposal ready/ }))
  assert.ok(activePanel.find({ text: 'rev 1' }))
  assert.ok(activePanel.find({ text: /Flux \(Black Forest Labs\)/ }))

  // Simulate trusted human workbench committing the batch and broadcasting studio.stateChanged.
  const committedBatch = proposeGenerationState(
    harness.getState(),
    {
      prompt: 'Titanium lens orbit in rain',
      models: ['veo', 'kling', 'runway', 'flux'],
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { now: 1764517210000, trustedHostActor: 'human-workbench' }
  )
  harness.setState(committedBatch.state)
  await activePanel.post('studio.stateChanged', {
    state: committedBatch.state,
    reason: 'batch.dispatched'
  })

  const latestBatch = harness.getState().batches[0]
  assert.ok(latestBatch)
  const veoTake = latestBatch.takes.find((t) => t.model === 'veo')
  const fluxTake = latestBatch.takes.find((t) => t.model === 'flux')
  assert.ok(veoTake && fluxTake)

  // Normalized [0, 1] score displayed cleanly.
  assert.ok(veoTake.score >= 0 && veoTake.score <= 1)
  assert.ok(activePanel.find({ text: new RegExp(`Score ${veoTake.score.toFixed(2)}`) }))
  assert.ok(activePanel.find({ text: 'rev 2' }))
  assert.ok(activePanel.find({ testId: `promote-${veoTake.takeId}` }))
  assert.ok(activePanel.find({ testId: `promote-${fluxTake.takeId}` }))

  // Propose promoting Veo take onto V1 Main (propose_only -> queued for workbench approval).
  await activePanel.press({ testId: `promote-${veoTake.takeId}` })
  assert.ok(activePanel.find({ text: /Promotion proposal created/ }))
  assert.ok(activePanel.find({ text: 'rev 2' }))

  // Propose LUT preset via quick button (propose_only -> awaits workbench confirmation).
  await activePanel.press({ testId: 'lut-btn-kodak_2383' })
  assert.ok(activePanel.find({ text: /Grade proposal \(Film Kodak 2383\)/ }))
  assert.ok(activePanel.find({ text: 'rev 2' }))

  // Export OTIO preview via studio.export_plan.
  await activePanel.press({ testId: 'btn-export-otio' })
  assert.ok(activePanel.find({ text: /OTIO v0\.16\.0/ }))
  assert.ok(activePanel.find({ type: 'KeyValue', label: 'OTIO Summary' }))
  const codeView = activePanel.find({ type: 'CodeView', label: 'OpenTimelineIO JSON' })
  assert.ok(codeView)
  assert.match(String(codeView.props.code), /"OTIO_SCHEMA": "Timeline.1"/)

  // Reset trial project (sends confirmStandaloneReset: true + actor: "orca-plugin").
  await activePanel.press({ testId: 'btn-reset' })
  assert.ok(activePanel.find({ text: 'rev 1' }))

  // Every panel RPC strictly used locked actor="orca-plugin".
  assert.ok(harness.seenActors.length >= 5)
  for (const actor of harness.seenActors) {
    assert.equal(actor, 'orca-plugin')
  }

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('recovers cleanly when worker rejects stale expectedRevision with REVISION_CONFLICT', async () => {
  const harness = createStatefulMockHost()
  // Seed a committed batch from trusted workbench so a ready take can be promoted.
  const seeded = proposeGenerationState(
    harness.getState(),
    {
      prompt: 'Conflict test batch',
      models: ['veo', 'kling'],
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { now: 1764517210000, trustedHostActor: 'human-workbench' }
  )
  harness.setState(seeded.state)

  activePanel = await mount(panel, { host: harness.host })
  assert.ok(activePanel.find({ text: 'rev 2' }))
  const veoTake = harness.getState().batches[0].takes.find((t) => t.model === 'veo')
  assert.ok(veoTake)

  // Simulate an out-of-band human workbench commit advancing state to rev 3 before panel clicks Promote.
  const outOfBand = updateGradeState(
    harness.getState(),
    {
      gradePreset: 'teal_orange',
      expectedRevision: 2,
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { trustedHostActor: 'human-workbench' }
  )
  harness.setState(outOfBand.state)

  await activePanel.press({ testId: `promote-${veoTake.takeId}` })

  // Panel surfaces REVISION_CONFLICT warning and refreshes to the latest revision (rev 3).
  assert.ok(activePanel.find({ text: /Revision conflict detected/ }))
  assert.ok(activePanel.find({ text: 'rev 3' }))
  assert.equal(activePanel.find({ testId: 'badge-lut' })?.text, 'Teal & Orange')

  // Worker broadcast also updates panel state live.
  const next = updateGradeState(
    harness.getState(),
    {
      gradePreset: 'bw_contrast',
      expectedRevision: 3,
      actor: 'human-workbench',
      applyMode: 'commit'
    },
    { trustedHostActor: 'human-workbench' }
  )
  harness.setState(next.state)
  await activePanel.post('studio.stateChanged', { state: next.state, reason: 'grade.updated' })
  assert.ok(activePanel.find({ text: 'rev 4' }))
  assert.equal(activePanel.find({ testId: 'badge-lut' })?.text, 'B&W Contrast')

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})
