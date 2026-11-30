// Components panel tests for `src/panel.tsx` run via `orca plugin test . --json`.
import { afterEach, assert, hostError, mockHost, mount, test, type TestPanel } from 'orca/testing'
import {
  buildOtioSummary,
  createDefaultTrialProject,
  dispatchBatchState,
  promoteTakeState,
  setGradePresetState,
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
  return {
    getState: () => state,
    setState: (next: StudioProjectState) => {
      state = next
    },
    host: mockHost({
      requests: {
        'studio.getState': () => state,
        'studio.dispatchBatch': (input) => {
          const result = dispatchBatchState(state, input, { now: 1764517210000 })
          state = result.state
          return result
        },
        'studio.promoteTake': (input) => {
          if (input.expectedRevision !== state.revision) {
            throw hostError(
              'conflict',
              `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}`
            )
          }
          const result = promoteTakeState(state, input, { now: 1764517220000 })
          state = result.state
          return result
        },
        'studio.setGradePreset': (input) => {
          if (input.expectedRevision !== state.revision) {
            throw hostError(
              'conflict',
              `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}`
            )
          }
          const result = setGradePresetState(state, input, { now: 1764517230000 })
          state = result.state
          return result
        },
        'studio.exportOtioSummary': () => buildOtioSummary(state),
        'studio.resetTrialProject': () => {
          state = createDefaultTrialProject({ now: 1764517240000 })
          return state
        }
      }
    })
  }
}

test('dispatches multi-model batch, promotes take, applies LUT preset, and exports OTIO', async () => {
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

  const latestBatch = harness.getState().batches[0]
  assert.ok(latestBatch)
  const veoTake = latestBatch.takes.find((t) => t.model === 'veo')
  const fluxTake = latestBatch.takes.find((t) => t.model === 'flux')
  assert.ok(veoTake && fluxTake)

  assert.ok(activePanel.find({ text: 'rev 2' }))
  assert.ok(activePanel.find({ testId: `promote-${veoTake.takeId}` }))
  assert.ok(activePanel.find({ testId: `promote-${fluxTake.takeId}` }))
  assert.ok(activePanel.find({ text: /Flux \(Black Forest Labs\)/ }))

  // Promote Veo take onto V1 Main.
  await activePanel.press({ testId: `promote-${veoTake.takeId}` })
  assert.ok(activePanel.find({ text: 'rev 3' }))
  assert.equal(activePanel.find({ testId: `promote-${veoTake.takeId}` })?.disabled, true)

  // Switch LUT preset via quick button.
  await activePanel.press({ testId: 'lut-btn-kodak_2383' })
  assert.ok(activePanel.find({ text: 'rev 4' }))
  assert.equal(activePanel.find({ testId: 'badge-lut' })?.text, 'Film Kodak 2383')

  // Export OTIO preview.
  await activePanel.press({ testId: 'btn-export-otio' })
  assert.ok(activePanel.find({ text: /OTIO v0\.16\.0/ }))
  assert.ok(activePanel.find({ type: 'KeyValue', label: 'OTIO Summary' }))
  const codeView = activePanel.find({ type: 'CodeView', label: 'OpenTimelineIO JSON' })
  assert.ok(codeView)
  assert.match(String(codeView.props.code), /"OTIO_SCHEMA": "Timeline.1"/)

  // Reset trial project.
  await activePanel.press({ testId: 'btn-reset' })
  assert.ok(activePanel.find({ text: 'rev 1' }))

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('recovers cleanly when worker rejects stale expectedRevision with conflict', async () => {
  const harness = createStatefulMockHost()
  activePanel = await mount(panel, { host: harness.host })

  await activePanel.press({ text: 'Generate Takes' })
  assert.ok(activePanel.find({ text: 'rev 2' }))
  const veoTake = harness.getState().batches[0].takes.find((t) => t.model === 'veo')
  assert.ok(veoTake)

  // Simulate an out-of-band MCP bot advancing the state to rev 3 before the panel clicks Promote.
  const outOfBand = setGradePresetState(harness.getState(), {
    gradePreset: 'teal_orange',
    expectedRevision: 2
  })
  harness.setState(outOfBand.state)

  await activePanel.press({ testId: `promote-${veoTake.takeId}` })

  // Panel surfaces conflict warning and refreshes to the latest revision (rev 3).
  assert.ok(activePanel.find({ text: /Revision conflict detected/ }))
  assert.ok(activePanel.find({ text: 'rev 3' }))
  assert.equal(activePanel.find({ testId: 'badge-lut' })?.text, 'Teal & Orange')

  // Worker broadcast also updates panel state live.
  const next = setGradePresetState(harness.getState(), {
    gradePreset: 'bw_contrast',
    expectedRevision: 3
  })
  harness.setState(next.state)
  await activePanel.post('studio.stateChanged', { state: next.state, reason: 'grade.updated' })
  assert.ok(activePanel.find({ text: 'rev 4' }))
  assert.equal(activePanel.find({ testId: 'badge-lut' })?.text, 'B&W Contrast')

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})
