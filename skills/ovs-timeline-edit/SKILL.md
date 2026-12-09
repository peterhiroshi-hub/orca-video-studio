---
name: ovs-timeline-edit
description: Minimalist DaVinci multi-track timeline editing SOP for Orca Video Studio (video-studio) using ovs_get_active_session, ovs_timeline_inspect, ovs_propose_timeline_edit, ovs_sync_needs_me, ovs_select_shot_model, and Orca Group room tools with 0-MCP builtin_baseline default and external_enhanced upgrade.
---

# OVS Minimalist DaVinci Timeline Editing SOP (`Standard PRD v1.4` §4.9.5)

Execute frame-accurate, commercial-grade multi-track editing inside Orca Video Studio (`video-studio`) without ever guessing clip frame ranges, mutating locked tracks, or bypassing human approval.

## Operating Mode & UI Discipline

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: All timeline inspection, atomic dry-run editing proposals, local Motion Graphic / AE packaging (`$0.00`), and subtitle timing run out-of-the-box with zero external MCP servers installed.
- **Progressive Upgrade (`external_enhanced`)**: Query `ovs_list_external_connectors` and `ovs_select_shot_model` before dispatching paid `fal` hero shots; always prioritize `$0.00` local Motion Graphic / AE for title cards, infographics, and brand endcards, and fall back silently to `builtin_baseline` when external keys or connectors are absent.
- **Optional HappyWan 4.0 in the model pool**: The offline plugin catalog lists `alibaba/happy-wan/{text-to-video,image-to-video,reference-to-video,edit-video,extend-video}`. Consider these through the Core model gateway only after the user enables the exact endpoint in the project allowlist. Budget `$0.05/$0.10/$0.20` per second at `480p/720p/1080p`; the family supports up to 45s shots on supported operations, up to 70-way multimodal reference, and native audio. Adding a preset only changes the model pool.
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

## Motion Graphics, Transitions & AE/Lottie Packaging (Item #809 Phase A)

1. **Discover Curated Catalog First (`ovs_list_transitions`)**:
   - Query `ovs_list_transitions` to inspect the 14 curated MIT `gl-transitions` presets (`fade`, `fadeblack`, `fadewhite`, `wipeleft`, `wiperight`, `wipeup`, `wipedown`, `slideleft`, `slideright`, `circleopen`, `circleclose`, `pixelize`, `radial`, `crosszoom`), their 1:1 native FFmpeg `xfade` / `acrossfade` export parity, and the 8 commercial `Anime.js v4` (MIT) `$0.00` local Motion Graphic templates.
   - Strict 100% MIT / Apache-2.0 / Zlib compliance: NEVER request or inject proprietary/GPL engines.
2. **Apply / Clear MIT Transitions (`ovs_apply_transition`)**:
   - Pass `clipId`, `edge: "in" | "out"`, `presetId` (or `clear: true`), validated `durationSec` (`0 < durationSec <= min(30, clipDurationSec)`), `easing`, `expectedRevision`, `actor: "orca-plugin"`, and `applyMode: "propose_only"`.
   - Live WebGPU WGSL / Canvas2D preview matches final native FFmpeg `xfade` + `acrossfade` export 1:1.
3. **Apply `$0.00` Local Commercial Motion Graphics (`ovs_apply_motion_graphic`)**:
   - Prioritize `$0.00` local `Anime.js v4` Straight-Alpha templates (`kinetic_title`, `glass_lower_third`, `product_callout_pin`, `kpi_counter_bar`, `social_hook_badge`, `geometric_wipe_card`, `bold_cta_endcard`, `beat_caption_highlight`) for titles, callouts, KPI bars, social hooks, and CTA endcards instead of paid generative video models.
   - Pass strict declarative `params` only (`title`, `subtitle`, `accentColor`, `kpiValue`, `captionWords`, etc.) — arbitrary JS/HTML is strictly rejected (`400 UNSAFE_MOTION_PARAM`).
4. **Apply Upgraded AE / Lottie & `.lottie` Templates (`ovs_apply_ae_template`)**:
   - Supports Bodymovin Lottie JSON (`lottieJson`) and hardened `.lottie` ZIP archives (`dotLottieBase64` or sandboxed `templatePath`) rendered locally via ThorVG local-WASM / Straight-Alpha TS fallback (`$0.00`, zero external CDN URLs).
   - Enforces strict zip-slip (`..`, `\`, `/`, symlinks) and zip-bomb (`<= 10 MiB` archive, `<= 128` entries, `<= 32 MiB` uncompressed, `<= 100:1` ratio) security guards plus `textOverrides` / `paramOverrides`.
5. **Track Lock (`423 TRACK_LOCKED`) & Revision Conflict Etiquette**:
   - In standalone mode, motion writes enforce `423 TRACK_LOCKED` on locked tracks and `409 REVISION_CONFLICT` on stale revisions, then queue valid changes for human approval. Never bypass locks; re-read state via `ovs_get_state` and coordinate unlocked tracks with the creator.
   - With the Core Live Bridge selected, transition, motion graphic, AE, 3D, programmatic motion and math writes check the same live revision as `ovs_get_state`. Stale writes return `409 REVISION_CONFLICT`; a current revision returns `501 LIVE_BRIDGE_CAPABILITY_UNAVAILABLE` because Core Bridge v1 has no motion write endpoints. Use the workbench editor for these changes. If live state cannot be reached, writes return `503 LIVE_BRIDGE_UNAVAILABLE`. None of these results writes to the standalone file.

## 3D Motion, Postprocessing & Programmatic Motion Canvas (Item #809 Phase B)

1. **Discover & Apply `$0.00` Local 3D Motion + Postprocessing (`ovs_list_3d_motion`, `ovs_apply_3d_motion`)**:
   - Query `ovs_list_3d_motion` to inspect the 4 commercial MIT/Zlib/OFL-1.1 3D presets (`hero_kinetic_3d_bloom`, `product_showcase_orbit_dof`, `glitch_tech_bumper_grain`, `metric_wall_vignette`) and the 6 `pmndrs/postprocessing` effects (`bloom`, `glitch`, `noise`, `depthOfField`, `vignette`, `godRays`).
   - Propose 3D motion & postprocessing overlays via `ovs_apply_3d_motion` (`clipId`, `presetId`, optional declarative `headline`/`subtitle`/`accentColor`/`cameraOrbitDeg`/`fov`/`fontScale`/`durationSec` and `postprocessing`, or `clear: true`), always passing `expectedRevision`, `actor: "orca-plugin"`, and `applyMode: "propose_only"`.
   - Zero arbitrary GLSL/JS/HTML injection; strictly `$0.00` local priority before paid AI video models.
2. **Discover & Apply `$0.00` Local Programmatic Generator Motion (`ovs_list_programmatic_motion`, `ovs_apply_programmatic_motion`)**:
   - Query `ovs_list_programmatic_motion` to inspect the 4 commercial MIT `Motion Canvas` deterministic generator templates (`beat_explainer_sequence`, `animated_kpi_chart`, `workflow_step_flow`, `code_terminal_reveal`).
   - Propose programmatic motion overlays via `ovs_apply_programmatic_motion` (`clipId`, `templateId`, strict declarative `params` ONLY — zero `eval`, zero `new Function`, or `clear: true`), always honoring `expectedRevision`, `423 TRACK_LOCKED`, `409 REVISION_CONFLICT`, and `$0.00` local cost routing.

3. **Explain formulas and architecture with `$0.00` local motion.**
   - Use `ovs_probe_manim_connector` to check the host binary. `probeReady` reports whether `manim --version` succeeded. `renderEngine` identifies the plugin editor's built-in offline engine; `actualRenderEngine: null` means the probe or proposal did not render a scene. A healthy probe does not change the plugin's `$0.00` render path.
   - Use `ovs_list_math_explainer_templates` for bilingual descriptions, defaults and parameter specs for `formula_derivation`, `vector_coordinate_transform`, `architecture_data_flow`, and `algorithm_matrix_steps`.
   - In standalone mode, call `ovs_apply_math_explainer` with `clipId`, the current `expectedRevision`, `templateId`, and declarative `params`, or use `clear: true` without a template or params to propose removal. `params.preferManim` preserves a scene preference and does not start a Manim render. Do not send Python, shell, or LaTeX file or macro commands; invalid scenes return `400 INVALID_SCHEMA`. Refresh on `409 REVISION_CONFLICT`, respect `423 TRACK_LOCKED`, and direct the human to the sidebar to approve or reject the proposal. In live mode, use the workbench editor as described above.
