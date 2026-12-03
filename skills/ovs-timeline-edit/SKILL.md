---
name: ovs-timeline-edit
description: Minimalist DaVinci multi-track timeline editing SOP for Orca Video Studio (video-studio) using ovs_get_active_session, ovs_timeline_inspect, ovs_propose_timeline_edit, ovs_sync_needs_me, ovs_select_shot_model, and Orca Group room tools with 0-MCP builtin_baseline default and external_enhanced upgrade.
---

# OVS Minimalist DaVinci Timeline Editing SOP (`Standard PRD v1.4` §4.9.5)

Execute frame-accurate, commercial-grade multi-track editing inside Orca Video Studio (`video-studio`) without ever guessing clip frame ranges, mutating locked tracks, or bypassing human approval.

## Operating Mode & UI Discipline

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: All timeline inspection, atomic dry-run editing proposals, local Motion Graphic / AE packaging (`$0.00`), and subtitle timing run out-of-the-box with zero external MCP servers installed.
- **Progressive Upgrade (`external_enhanced`)**: Query `ovs_list_external_connectors` and `ovs_select_shot_model` before dispatching paid `fal` hero shots; always prioritize `$0.00` local Motion Graphic / AE for title cards, infographics, and brand endcards, and fall back silently to `builtin_baseline` when external keys or connectors are absent.
- **De-Nested Editor Discipline**: In `orca-plugin` mode (`carrierMode: "orca-plugin"`, `embedBotChat: false`), collaborate in Orca Group while the main `customEditor` devotes 100% width to WebGPU Preview + Minimalist DaVinci Multi-Track Timeline (`V1`/`V2`/`T1`/`A1`/`A2`/`S1`, `A`/`V`/`B`/`N` tools, `S/M/L` track flags) — zero infinite canvas, zero ComfyUI node-spaghetti graph, `headlessOnly: true`.

## Mandatory 5-Step DaVinci Editing Workflow

### Step 1 — Inspect First (Zero Guessing, Zero Copy-Paste)
1. Call `ovs_get_active_session` to resolve the currently focused `.ovs.json` path, `activeProjectRevision`, `defaultResponderBotId`, and `pendingNeedsMeIds` automatically (never ask the creator to copy-paste file paths).
2. Call `ovs_timeline_inspect` (read-only, `<= 80ms`) to read authoritative `revision`, `fps`, `durationFrames`, `playheadFrame`, `selectedClipIds`, `tracks` (including `solo`/`mute`/`locked` and exact `[startFrame, endFrame)` bounds), `subtitles`, `beatMarkers`, `availableMedia`, and `gapsDetected`.
3. Optionally call `ovs_list_studio_bots` to confirm active Orca Group teammates before delegating peer edits via `ovs_send_room_message` / `ovs_post_room_message`.

### Step 2 — Commercial Rhythm & Editing Rules
1. **0–3s Hook Rule**: Open with the highest-impact hero or macro reveal within the first `0–72` frames (`24 fps`) to lock viewer attention.
2. **1.5–3.0s Shot Pacing**: Keep primary `V1` cuts tight (`36–72` frames at `24 fps`) and enforce the hard minimum clip duration invariant (`>= Math.round(0.25 * fps)`, i.e., `>= 6` frames at `24 fps`).
3. **Downbeat Snap**: Align major `V1` transitions to `beatMarkers` (`kind: "downbeat"`) using `snap_to_beats`.
4. **J-Cut / L-Cut Audio Bridges (`6–12` frames)**: Offset audio (`A1`) entrances/exits by `6–12` frames across visual cuts for smooth commercial continuity.
5. **Subtitle Safe Zone (`<= 18` Chinese chars / line)**: Keep `S1` captions concise (`<= 18` Chinese characters per line) with tight, non-overlapping `[startFrame, endFrame)` bounds matching voice cadence.

### Step 3 — Atomic Multi-Op Proposal (`propose_only` + `expectedRevision` + `targetAnchor`)
1. Batch related edits into a single atomic `ovs_propose_timeline_edit` call covering any of the 9 supported ops:
   - `split_clip`, `move_clip`, `trim_clip`, `ripple_delete_clip`, `insert_clip`, `close_gaps`, `snap_to_beats`, `upsert_subtitle_cue`, `toggle_track`.
2. **Hard Security Guardrails**:
   - Always pass `mode: "propose_only"`, `actor: "orca-plugin"`, `applyMode: "propose_only"`, exact `expectedRevision` from Step 1, `botId`, `role`, `targetAnchor` (triggers 4-color live Bot cursor presence), and creator-friendly `actionBubbleZh`.
   - Direct commits (`commit` / `human_confirmed_apply`) are strictly rejected with `403 UNAUTHORIZED_APPLY`.
   - Cross-track kind moves (e.g., video clip onto audio track) are strictly rejected with `400 TRACK_KIND_MISMATCH`.
   - Any invalid frame range or sub-6-frame split/trim rejects with `400 INVALID_FRAME_RANGE` and rolls back the entire batch atomically.

### Step 4 — Mandatory Self-QC Before Reporting Done
1. **0 Locked Track Violations**: Never edit or unlock a track with `locked: true` (rejected with `423 TRACK_LOCKED`); if a required track is locked, inform the creator clearly and only propose edits on unlocked tracks.
2. **0 Unintended Gaps**: Check `simulatedSnapshot.gapsDetected`; if unintentional gaps remain on `V1`/`A1`, append `close_gaps` to the atomic batch.
3. **0 Overlaps & Tight Subtitle Timing**: Verify `selfQc.overlapCount === 0`, `selfQc.outOfBoundsCount === 0`, and every `S1` cue respects `<= 18` Chinese chars/line.
4. Post a concise summary + `turnTrace` + `linkedProposalId` back to the collaboration room via `ovs_post_room_message` so the creator can click `在编辑器中查看 / 分屏对比`.

### Step 5 — Conflict & `Needs Me` Handoff
1. **`409 REVISION_CONFLICT` -> Module 4.6**: If the creator edited the timeline concurrently, re-run `ovs_timeline_inspect` to read the latest `revision` and re-propose cleanly or route to the Module 4.6 Conflict Resolver (never overwrite creator edits).
2. **Destructive `ripple_delete_clip` -> Module 4.7 `Needs Me` / Orca `Needs you`**: Any proposal containing `ripple_delete_clip` automatically returns `requiresNeedsMe: true` with a `NeedsMeDecisionCard` (`orcaNativeNeedsYouSync: true`). Confirm synchronization via `ovs_sync_needs_me` and wait for explicit creator approval (`Cmd/Ctrl+Z` reversible) before any main-track mutation occurs.
