// Named scenarios for `orca plugin check . --json`.
// Each scenario runs `src/panel.tsx` paired with `src/worker.ts` on a fresh mock host.
import { defineCheck } from 'orca/testing'
import {
  createDefaultTrialProject,
  OVS_STORAGE_KEY,
  promoteTakeState,
  proposeGenerationState,
  updateGradeState
} from './bridge-contract'

const baseState = createDefaultTrialProject({
  now: 1764517200000,
  projectEpoch: 'check_fixture',
  projectId: 'proj_ai_product_launch_15s_check_fixture'
})
const withBatchResult = proposeGenerationState(
  baseState,
  {
    prompt: 'Cinematic macro dolly-in revealing a matte titanium AI wearable',
    models: ['veo', 'kling', 'runway'],
    actor: 'human-workbench',
    applyMode: 'commit'
  },
  { now: 1764517210000 }
)
const firstBatch = withBatchResult.batch!
const promotedResult = promoteTakeState(
  withBatchResult.state,
  {
    batchId: firstBatch.batchId,
    takeId: firstBatch.takes[0].takeId,
    targetTrackId: 'V1',
    expectedRevision: withBatchResult.state.revision,
    actor: 'human-workbench',
    applyMode: 'commit'
  },
  { now: 1764517220000 }
)
const gradedResult = updateGradeState(
  promotedResult.state,
  {
    gradePreset: 'kodak_2383',
    expectedRevision: promotedResult.state.revision,
    actor: 'human-workbench',
    applyMode: 'commit'
  },
  { now: 1764517230000 }
)

export default defineCheck({
  fresh: {},
  with_batch: {
    storage: {
      [OVS_STORAGE_KEY]: withBatchResult.state
    }
  },
  graded: {
    storage: {
      [OVS_STORAGE_KEY]: gradedResult.state
    }
  }
})
