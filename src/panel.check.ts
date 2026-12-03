// Named scenarios for `orca plugin check . --json`.
// Each scenario runs the pure Config + Display `src/panel.tsx` paired with `src/worker.ts` on a fresh mock host.
import { defineCheck } from 'orca/testing'
import { createDefaultTrialProject, OVS_STORAGE_KEY } from './bridge-contract'

const baseState = createDefaultTrialProject({
  now: 1764517200000,
  projectEpoch: 'check_fixture',
  projectId: 'proj_ai_product_launch_15s_check_fixture'
})

const withProposalsState = {
  ...baseState,
  activeProjectPath: '/Users/demo/launch-spot.ovs.json',
  permissionMode: 'auto_within_budget' as const,
  budgetGuard: {
    singleStepCapUsd: 2.0,
    sessionCapUsd: 10.0,
    cycleCapUsd: 30.0
  },
  pendingTimelineProposals: [
    {
      proposalId: 'tlprop_check_01',
      expectedRevision: 1,
      botId: 'edit-export-bot',
      role: 'edit-export-bot',
      mode: 'propose_only',
      targetAnchor: 'track:V1',
      actionBubbleZh: '已按 120 BPM 重拍收紧开场剪辑点并闭合空隙',
      operations: [{ op: 'close_gaps', trackId: 'V1' }],
      requiresNeedsMe: false,
      appliedToMainTrack: false,
      selfQc: { valid: true, gapCount: 0, overlapCount: 0, outOfBoundsCount: 0 },
      createdAtIso: '2026-12-02T12:00:00.000Z'
    }
  ],
  pendingNeedsMeCards: [
    {
      decisionId: 'needsme_tl_check_01',
      triggerKind: 'destructive_edit_guard',
      pausedNodeId: 'tlprop_check_02',
      contextSummaryZh: '字幕导出请求波纹删除冗余过渡镜头，尚未写入主轨。',
      questionZh: '是否确认波纹删除镜头并闭合时间线空隙？',
      options: [
        { optionId: 'opt_ok', labelZh: '确认应用', recommended: true, actionType: 'approve_plan' },
        { optionId: 'opt_cancel', labelZh: '取消', recommended: false, actionType: 'cancel' }
      ],
      allowFreeformReply: true,
      orcaNativeNeedsYouSync: true,
      createdAtIso: '2026-12-02T12:01:00.000Z'
    }
  ]
}

export default defineCheck({
  fresh: {},
  with_proposals: {
    storage: {
      [OVS_STORAGE_KEY]: withProposalsState
    }
  }
})
