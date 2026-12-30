---
name: ovs-studio-operator
description: Orca Video Studio operator manual and onboarding index covering active-session targeting, media asset library, multi-timeline switching, lossless Git rollback, and 3-primitive open AI model workflows.
---

# OVS Studio Operator Manual

Use this skill as the primary operator index whenever operating on an Orca Video Studio project.

## 1. Active-Session Targeting (Always Do First)
1. Call `ovs_get_active_session` to read `~/.orca/video-studio/active-session.json` (`activeProjectPath`, `activeProjectRevision`, `carrier`, `defaultResponderBotId`, `linkedStudioBots`, `permissionMode`, `pendingNeedsMeIds`).
2. Call `ovs_timeline_inspect` (or `ovs_get_state`) to inspect `activeTimelineId`, `revision`, `settings` (`width`, `height`, `fps`), `tracks`, `availableMedia`, and `assetLocks`.
3. Call `ovs_list_studio_bots` when routing tasks across bound team bots (`ovs_send_room_message`, `ovs_post_room_message`, explicit `@member` handoffs).

## 2. Quick-Action Decision Tree & Manuals
Read the focused reference manual (or MCP resource `ovs://manuals/*`) matching your task:
- **Media Library, Assets & Track Placement** -> `references/media-library.md` (`ovs://manuals/media-library`)
  - Query `assetLocks` / `availableMedia`, persist generated assets via `registerAsAsset`, reuse across shots via `assetIds`, place onto `V1`/`V2`/`A1`/`A2`/`S1` via `placeOnTrack`, or import workspace-local renders via `ovs_import_rendered_clip`.
- **Multi-Timeline Management (`CN` / `INTL` / Variants)** -> `references/multi-timeline.md` (`ovs://manuals/multi-timeline`)
  - Use `ovs_manage_timelines` (`list`, `create`, `switch`, `duplicate`, `rename`, `delete`), verify `activeTimelineId` before every edit, and export per active timeline without overwriting outputs.
- **Git Version Control & Lossless Rollback** -> `references/git-version-control.md` (`ovs://manuals/git-version-control`)
  - Use `ovs_git_version_control` (`history`, `checkpoint`, `rollback`) before/after major AI edits; use `ovs_github_sync_action` only when creator-authorized remote sync is requested.
- **Open AI Model Discovery, Budget & Approval Boundaries** -> `references/mcp-workflow.md` (`ovs://manuals/mcp-workflow`)
  - Follow the 3-primitive workflow: `ovs_search_provider_models` -> `ovs_get_provider_model_schema` -> `ovs_invoke_provider_model`, honoring `budgetSnapshot`, `fitsRemainingBudget`, and `ovs_sync_needs_me`. Intermediate progress, generated media paths, and `Needs Me` decisions surface automatically in the Video Studio Bot chat stream.
- **Editing, Motion, Transitions, Grade & Aesthetic QC**:
  - Timeline edits: `ovs_propose_timeline_edit` (`split_clip`, `move_clip`, `trim_clip`, `ripple_delete_clip`, `insert_clip`, `close_gaps`, `snap_to_beats`, `upsert_subtitle_cue`, `toggle_track`).
  - Transitions & local `$0.00` motion: `ovs_list_transitions`, `ovs_apply_transition`, `ovs_apply_motion_graphic`, `ovs_apply_ae_template`, `ovs_list_3d_motion`, `ovs_apply_3d_motion`, `ovs_list_programmatic_motion`, `ovs_apply_programmatic_motion`, `ovs_probe_manim_connector`, `ovs_list_math_explainer_templates`, `ovs_apply_math_explainer`, `ovs_probe_external_video_engines`.
  - Wave 4 `$0.00` local intel (audio/layers/TSX/doctor): `ovs_doctor`, `ovs_analyze_audio_waveform`, `ovs_transcribe_word_timestamps`, `ovs_cut_dead_air`, `ovs_decompose_image_layers`, `ovs_track_object_mask`, `ovs_outline_motion_scene`, `ovs_patch_motion_element`, `ovs_verify_motion_determinism`.
  - Wave 5 Editing Room, Workflows, Reframe & Foley (`$0.00` local default + Price-First gate): `ovs_surgical_edit_shot`, `ovs_list_workflows`, `ovs_get_workflow_schema`, `ovs_estimate_workflow_cost`, `ovs_run_workflow`, `ovs_reframe_timeline`, `ovs_score_timeline_sfx`.
  - Wave 6 Shared Creative Memory, BrandKit DAG, 4K Covers & SSRF URL-to-Campaign: `ovs_manage_shared_creative_memory`, `ovs_manage_brandkit`, `ovs_generate_cover_variants`, `ovs_import_product_url`.
  - Wave 7 Dual-Brain Pre-Publish Virality & Attention Gate (62 total live MCP tools): `ovs_evaluate_virality_and_attention` (Brain A 6D Aesthetic × Brain B `0-3s` Hook Strength, Per-Second Retention Curve, Attention Heatmap PNG/JSON, and TikTok/Reels/Shorts/YouTube 16:9 Safe-Zone Collision Gate).
  - Grade, AV sync, QC & export: `ovs_update_grade`, `ovs_propose_av_sync`, `ovs_upsert_voice_profile`, `ovs_promote_take`, `ovs_extract_aesthetic_contact_sheet`, `ovs_manage_aesthetic_sim`, `ovs_export_plan`.

## 3. Strict Safety Redlines
- **NEVER fabricate file paths, URLs, clip IDs, or revision numbers**: obtain real paths and `expectedRevision` from `ovs_get_active_session` and `ovs_timeline_inspect` / `ovs_get_state`.
- **ALWAYS use real MCP tools**: never hand-edit `.ovs.json` to bypass revision locks, approval gates, or path validation.
- **NEVER run `git reset --hard`, `git push --force`, or `git clean -fd`**, and **NEVER delete master media** (`*.mp4`, `*.mov`, `*.mxf`, `*.wav`, raw camera/audio assets).
- **NEVER leak plaintext secrets**: never write API keys, tokens, passwords, or credential URLs into `SOUL.md`, `.ovs.json`, Git commits, or tool parameters.
- **NEVER directly access Orca internal SQLite databases or `bot.json`**.
