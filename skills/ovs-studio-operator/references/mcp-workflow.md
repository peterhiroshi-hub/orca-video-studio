# Full MCP & Dynamic Open Model Workflow

Follow this end-to-end MCP workflow to discover models dynamically, respect budget guards, honor `Need Me` approval boundaries, and deliver verified multi-track edits.

## 1. Session & Project Bootstrap
1. `ovs_get_active_session`: target `~/.orca/video-studio/active-session.json` (`activeProjectPath`, `permissionMode`, `pendingNeedsMeIds`, `defaultResponderBotId`).
2. `ovs_timeline_inspect`: inspect `activeTimelineId`, `revision`, `settings`, `tracks`, `availableMedia`.
3. `ovs_get_state`: inspect `assetLocks`, `candidate_takes`, `saved_clips`, `voiceProfiles`, `syncAnchors`.

## 2. 3-Primitive Open Model Selection Workflow
Never hardcode unverified model schemas or bypass pricing/budget checks:
- **Discover (`$0.00` read-only)**: Call `ovs_search_provider_models` (`providerId: "fal" | "comfyui" | "higgsfield"`, `q`, `modality`, `limit`, `durationSeconds`; `higgsfield` is an optional disabled-by-default adapter exposing 8 models and returning `424 PROVIDER_REQUIRED` when unconfigured). Inspect `budgetSnapshot` and `fitsRemainingBudget` in the result.
- **Wave 6 Creative Memory, BrandKit DAG, 4K Covers & SSRF URL Import**:
  - Cross-project Soul/SKU/BrandKit persistence (`OVS_STATE_DIR/creative-memory`): `ovs_manage_shared_creative_memory` (`list`, `get`, `upsert_soul_character`, `upsert_product_sku`, `delete`, `inherit_into_project`).
  - Dependency-DAG SVG BrandKit (`assets/brandkit/state.json` + 3 Akina geometric SVG logo candidates + strict SVG sanitizer): `ovs_manage_brandkit` (`get_status`, `init_or_update`, `approve_slot`, `generate_svg_logo_candidates`, `export_brand_assets`).
  - Real-keyframe `1080p` / `4k` PNG covers (`16:9`, `9:16`, `1:1`, `4:5`) + safe-zone check: `ovs_generate_cover_variants`.
  - SSRF-hardened HTTPS product URL importer (`403 SSRF_BLOCKED` on private/loopback/IMDS/CIDR/IPv6-mapped/non-443/credentialed URLs, `8s`/`2MiB` cap) + optional `#1217` campaign timelines: `ovs_import_product_url`.
2. **Inspect Schema (`$0.00` read-only, 15m LRU cached)**: Before calling any unfamiliar `modelId`, ALWAYS call `ovs_get_provider_model_schema` (`providerId`, `modelId`, `durationSeconds`) to read exact required fields, enums, `localFileFields`, real-time pricing, `budgetSnapshot`, and `fitsRemainingBudget`.
3. **Invoke (`$0.00` preflight + guarded execution)**: Call `ovs_invoke_provider_model` (`providerId`, `modelId`, `input`, optional `dryRunQuoteOnly`, `assetIds`, `registerAsAsset`, `placeOnTrack`).
   - Also available when routing curated shot classes or multi-model candidate takes: `ovs_select_shot_model` and `ovs_propose_generation` (strictly `applyMode: "propose_only"`).

## 3. Budget Guard Tiers (`budgetSnapshot` & `fitsRemainingBudget`) & First-Class Workflows
- **First-Class Workflows & Price-First Cost Gate**:
  - Discover the 6 high-level workflows via `ovs_list_workflows` and inspect stage DAG + `cost_params` via `ovs_get_workflow_schema`.
  - For any `cloud_paid` or `> $0` workflow/surgical edit, ALWAYS call `ovs_estimate_workflow_cost` first to mint an HMAC-bound `costEstimateToken` before calling `ovs_run_workflow` or `ovs_surgical_edit_shot` (`provider: "cloud_provider"`).
  - Run `$0.00` local workflows (`draw_to_video`, `multi_aspect_reframe`, `cut_locked_sfx`) directly via `ovs_run_workflow` (`executionTier: "local_zero_cost"`), `ovs_surgical_edit_shot` (`provider: "local_ffmpeg"`), `ovs_reframe_timeline`, and `ovs_score_timeline_sfx`.
- **`$0` Local-Only (`localOnlyMode === true` or `fitsRemainingBudget === false`)**:
  - Do NOT invoke paid external models.
  - Use `$0.00` local engines: `ovs_doctor` (preflight), `ovs_analyze_audio_waveform` / `ovs_transcribe_word_timestamps` / `ovs_cut_dead_air` (`1.0x` dead-air cut), `ovs_decompose_image_layers` / `ovs_track_object_mask`, `ovs_outline_motion_scene` / `ovs_patch_motion_element` / `ovs_verify_motion_determinism`, `ovs_apply_motion_graphic`, `ovs_apply_ae_template`, `ovs_list_3d_motion` / `ovs_apply_3d_motion`, `ovs_list_programmatic_motion` / `ovs_apply_programmatic_motion`, `ovs_probe_manim_connector` / `ovs_list_math_explainer_templates` / `ovs_apply_math_explainer`, `ovs_list_transitions` / `ovs_apply_transition`, `ovs_probe_external_video_engines` / `ovs_import_rendered_clip`, or local ComfyUI.
- **Tight Budget (`fitsRemainingBudget === true`, low remaining balance)**:
  - Choose lightweight models from `ovs_search_provider_models` for still keyframes (`image`) and keep titles/HUDs on `$0.00` local layers.
- **Standard / High Budget**:
  - Reserve cloud budget for hero I2V shots (`registerAsAsset` + `assetIds`) and core audio; keep supporting motion graphics `$0.00` local.

## 4. `Need Me` & Approval Boundaries (`ovs_sync_needs_me`)
Pause and surface a structured `Need Me` card via `ovs_sync_needs_me` whenever:
- `ovs_invoke_provider_model` returns `NEEDS_APPROVAL` (e.g. `pricingUnknown`, budget cap exceeded, or `requirePerCallApproval=true`). Never forge or reuse an `approvalToken`.
- `ovs_propose_timeline_edit` performs `ripple_delete_clip` or runs with `mode: "propose_only"`.
- A bot config/prompt update (`ovs_apply_bot_patch`) or external connector call (`ovs_list_external_connectors` / `ovs_invoke_external_connector`) requires creator confirmation.
- During multi-step generation/editing, keep `ovs_post_room_message` / `ovs_invoke_provider_model` / `ovs_import_rendered_clip` / `ovs_extract_aesthetic_contact_sheet` progress and concrete output media paths visible for live chat gallery preview and timeline insertion.

## 5. Multi-Bot Coordination, Dual-Brain Pre-Publish Gate & Quality Verification
- Check active team members with `ovs_list_studio_bots`; route peer handoffs explicitly via `ovs_send_room_message` / `ovs_post_room_message`.
- Before declaring a cut ready across the 62 live MCP tools, run `ovs_extract_aesthetic_contact_sheet` (`4x3` contact sheet + objective blackframe/LUFS/collision telemetry) AND run `ovs_evaluate_virality_and_attention` (`analysisMode: "local_zero_cost"` `$0.00` default; `cloud_brain_activity` requires valid Price-First `costEstimateToken`) to verify the Dual-Brain Pre-Publish Gate (`READY_TO_PUBLISH`: Brain A 6D Aesthetic `>= aestheticFloor` with `0` hard vetoes × Brain B `0-3s` Hook `>= hookFloor`, Per-Second Retention Curve, Attention Heatmap `<projectRoot>/assets/virality/attention-heatmap-<timelineId>.png`, and `0` blocking Platform Safe-Zone collisions across `tiktok`, `instagram_reels`, `youtube_shorts`, `youtube_16_9`).
- **UI Interaction Audit (`interactionAudit`, 62/62 MCP tools)**: Both `ovs_manage_aesthetic_sim` and `ovs_evaluate_virality_and_attention` accept optional `interactionAudit` (`{ misalignedClicks?: number, acausalTransitions?: number, sliderDriftPx?: number, clickCropChecksVerified?: boolean, evidenceFindings?: string[] }`). Any `misalignedClicks > 0 || acausalTransitions > 0 || sliderDriftPx > 4` triggers the hard veto **`UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE`** (`aestheticScore <= 74`, `passed: false`, `BLOCKED_DUAL_BRAIN_GATE`), with actionable fixes requiring `getBoundingClientRect() + elementFromPoint()` alignment and `1:1` `360×360` click-crop inspection (`t_click - 0.12s`, `t_click`, `t_click + 0.25s`).
- Adjust color/AV via `ovs_update_grade` and `ovs_propose_av_sync`, record bounded lessons with `ovs_manage_aesthetic_sim`, checkpoint with `ovs_git_version_control` (or sync/pull/smart-merge remote versions via `ovs_github_sync_action` with `pull_remote` / `sync_smart`), and prepare `ovs_export_plan`.
