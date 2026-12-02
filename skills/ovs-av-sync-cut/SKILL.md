---
name: ovs-av-sync-cut
description: Propose beat-snapped timeline cuts, VAD/phoneme lip-sync anchors, and EBU R128 loudness envelopes in the All-in-One Orca Video Studio (video-studio) workbench using ovs_propose_av_sync and ovs_apply_bot_patch with live botPresence cursors and 0-MCP builtin_baseline fallback.
---

# OVS Audio-Video Sync & Beat-Cut Workflow

Align visual cuts on `V1`/`V2` to BGM beat markers, lock dialogue/lip-sync timing, and enforce broadcast audio QC envelopes (`-14.0 LUFS`, `-1.0 dBTP`) inside the All-in-One `video-studio` workbench.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Uses `builtin-av-sync` with `lipSyncMode: "builtin_vad"`, deterministic BPM bar/beat cut points, and EBU R128 target metadata without requiring any external MCP server.
- **Progressive Upgrade (`external_enhanced`)**: Call `ovs_list_external_connectors` (`capability: "av_sync"`). When `heygen-lipsync` is configured and reachable, upgrade to `lipSyncMode: "external_phoneme"` via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`); otherwise silently fall back to `builtin_baseline`.
- **All-in-One UI Discipline**: Zero infinite canvas, zero 3-stage navigation tabs, and zero node-spaghetti audio graphs (`headlessOnly: true`). Emit live `botPresence` / `botActions` (`audio-beat-bot`, `edit-export-bot`, `ttlMs: 8000`) highlighting `track:A1` and `track:V1`.

## Bridge Guardrails (`ovs.bridge.v1` v1.2)

- Hard-locked `actor: "orca-plugin"` and `applyMode: "propose_only"` on all proposals (`patch.mode: "propose_only"` on `ovs_apply_bot_patch`).
- Always inspect `ovs_get_state` and `ovs_get_selection` before proposing AV sync anchors.
- Never target `take-candidates` or unadopted `candidate_take` IDs (rejected with `ANCHOR_KIND_MISMATCH`); always anchor to committed saved tracks (`V1`, `V2`, `A1`) or promoted `saved_clip` IDs with exact `expectedRevision`.

## Procedure

1. **Inspect Saved Timeline & Selection Anchor**
   - Call `ovs_get_state` to read `revision`, `tracks`, `syncAnchors`, and `voiceProfiles`.
   - Call `ovs_get_selection` to identify the active playhead and `saved_clip` / `saved_range` anchor.
   - Call `ovs_list_external_connectors` (`capability: "av_sync"`) to check `builtin_baseline` vs `external_enhanced`.
2. **Propose Beat-Grid Anchor & Timeline Snap Patch**
   - Update `botPresence` / `botActions` on `track:A1` / `track:V1` (`ttlMs: 8000`).
   - Call `ovs_propose_av_sync` with `expectedRevision`, `trackId: "V1"`, optional `clipId`, `beatBpm` (`40`–`240`), `beatOffsetSec`, `snapToleranceMs` (`<= 50` ms recommended), `cutPointsSec`, `lipSyncMode`, `targetLufs: -14`, `truePeakMaxDbtp: -1`, `actor: "orca-plugin"`, `applyMode: "propose_only"`.
   - Queue beat-snapped clip trim / subtitle alignment edits via `ovs_apply_bot_patch` (`timelineEdits`: `snap_to_beats`, `trim_clip`, `upsert_subtitle`, `mode: "propose_only"`, `expectedRevision`).
3. **Optional External Phoneme Alignment**
   - If `external_enhanced` lip-sync is active, invoke `ovs_invoke_external_connector` (`connectorId: "heygen-lipsync"`, `operation: "align_phonemes"`, `expectedRevision`, `headlessOnly: true`, `forbidMockForProductionOutput: true`, `applyMode: "propose_only"`).
4. **Verify Export Plan**
   - Call `ovs_export_plan` (`format: "otio"` or `"mp4"`) to confirm frame-accurate clip boundaries before creator approval.
