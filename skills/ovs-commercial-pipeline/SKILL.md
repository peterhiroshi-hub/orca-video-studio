---
name: ovs-commercial-pipeline
description: End-to-end All-in-One Bots-Driven commercial video production orchestrator in Orca Video Studio (video-studio) with live 4-Bot botPresence cursors, ovs_apply_bot_patch full-parameter control, Bot-managed ovs_github_sync_action versioning, 0-MCP builtin_baseline default, and progressive external_enhanced upgrade.
---

# OVS Commercial Pipeline Orchestrator (All-in-One Bots-Driven)

Orchestrate a full commercial spot end-to-end on the single-screen All-in-One Bots-Driven Workbench (`video-studio`) with live multi-Bot cursors (`botPresence` / `botActions`), Before/Bot `[分屏对比]`, one-click Proposal Inbox approval, and Bot-managed GitHub versioning.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Runs the entire 4-Bot pipeline with zero external MCPs installed (`builtin-story-engine`, `builtin-asset-lock`, `builtin-voice-synth`, `builtin-av-sync`). Never block or show fatal errors when optional external connectors are absent.
- **Progressive Upgrade (`external_enhanced`)**: Query `ovs_list_external_connectors` at pipeline start. Any configured and reachable external connector (`veo-studio`, `kling-pro`, `runway-gen`, `elevenlabs-tts`, `heygen-lipsync`, `suno-bgm`, `comfyui-headless`) is invoked headlessly via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`), with silent automatic fallback to `builtin_baseline` when unavailable.
- **All-in-One UI Discipline**: Single-screen 4-zone All-in-One workbench (left Bots Team Hub + Proposal Inbox, center WebGPU Preview with `[分屏对比]`, bottom `V1/T1/A1/S1` timeline, right collapsed-by-default `Pro 检查器（Bots 托管中）`) — zero 3-stage navigation tabs, zero infinite canvas, zero ComfyUI node-spaghetti graph, `headlessOnly: true`.

## Bridge Guardrails (`ovs.bridge.v1` v1.2)

- All agent/plugin MCP tool calls use hard-locked `actor: "orca-plugin"` and `applyMode: "propose_only"` (`patch.mode: "propose_only"` on `ovs_apply_bot_patch`). Direct `commit` or `human_confirmed_apply` rejects with `UNAUTHORIZED_APPLY`.
- Always pass exact `expectedRevision` from `ovs_get_state`; on `REVISION_CONFLICT`, re-read `ovs_get_state` and re-propose cleanly without overwriting human edits.
- Never directly commit onto `V1` or alter committed clips without creator confirmation in the Proposal Inbox (`Cmd/Ctrl+Z` reversible).
- Never pass plaintext GitHub tokens/PATs in any parameter or log; use `ovs_github_sync_action` backed by local `gh auth login`.

## All-in-One 4-Bot Orchestration Flow

### 1. Director & Asset Anchoring (`director-bot` `#4F46E5`, `track:V1`)
1. Call `ovs_get_state` and `ovs_list_external_connectors`.
2. Publish live `botPresence` / `botActions` (`ttlMs: 8000`) and stage visual/audio anchors concurrently with `expectedRevision` and `applyMode: "propose_only"`:
   - `ovs_upsert_asset_lock` (product/character/brand identity lock)
   - `ovs_upsert_voice_profile` (narrator timbre, `-14 LUFS`, `-12 dB` ducking)
   - `ovs_propose_generation` (multi-model shot batch across `veo`, `kling`, `runway`, `flux`, `comfyui`)
3. For paid video through the Core model gateway, HappyWan 4.0 is opt-in per project endpoint: `alibaba/happy-wan/{text-to-video,image-to-video,reference-to-video,edit-video,extend-video}`. It costs `$0.05/$0.10/$0.20` per second at `480p/720p/1080p` and supports up to 45s shots on supported operations, up to 70-way reference, and native audio. Respect the user's exact allowlist and use `$0.00` local Motion Graphic / AE first for graphic shots.

### 2. Visual Grade, Audio Beat & Timeline Proposals (`visual-grade-bot` `#E11D48`, `audio-beat-bot` `#059669`)
1. Inspect candidate takes in `ovs_get_state` and current anchor in `ovs_get_selection`.
2. Propose top-scoring candidate takes via `ovs_promote_take` (`expectedRevision`, `targetTrackId: "V1"`, `applyMode: "propose_only"`).
3. Propose beat-snapped rhythm & lip-sync via `ovs_propose_av_sync` (`expectedRevision`, `beatBpm`, `lipSyncMode`, `applyMode: "propose_only"`).
4. Submit unified full-parameter patches via `ovs_apply_bot_patch` (`gradeParams`, `audioMixParams`, `timelineEdits`: `replace_clip` / `trim_clip` / `snap_to_beats` / `upsert_subtitle` / `apply_ae_template`, `mode: "propose_only"`, `expectedRevision`) and `ovs_update_grade` for Before/Bot `[分屏对比]`.
5. Stage `$0.00` local MIT transitions, 2D/3D Motion Graphics & Motion Canvas templates before paid AI renders: inspect presets via `ovs_list_transitions`, `ovs_list_3d_motion`, and `ovs_list_programmatic_motion`; apply curated MIT `gl-transitions` (`xfade`/`acrossfade` parity) via `ovs_apply_transition`, 8 `Anime.js v4` Straight-Alpha templates via `ovs_apply_motion_graphic`, hardened Bodymovin Lottie JSON / `.lottie` ZIP templates via `ovs_apply_ae_template`, 4 commercial 3D + `pmndrs/postprocessing` presets via `ovs_apply_3d_motion`, and 4 declarative MIT `Motion Canvas` programmatic templates via `ovs_apply_programmatic_motion` — honoring `423 TRACK_LOCKED` and `409 REVISION_CONFLICT` guardrails.
6. Optional progressive enhancement: call `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`, `applyMode: "propose_only"`).

### 3. Export Delivery & Bot-Managed GitHub Versioning (`edit-export-bot` `#D97706`, `track:S1`)
1. Generate final delivery artifacts via `ovs_export_plan` (`format: "mp4"` for frame-locked render plan and `format: "otio"` or `"fcpxml"` for DaVinci Resolve / NLE handoff).
2. Back up lightweight `.ovs.json` / `.otio` / `.srt` project versions via `ovs_github_sync_action` (`init_backup`, `commit_version`, `create_variant_branch`, `open_review_pr`) — auto-excluding media binaries (`> 5 MiB` guard) and guiding `gh auth login` if unauthenticated.
3. Direct the creator to click `采纳` in the Proposal Inbox or expand `Pro 检查器（Bots 托管中）` for optional manual overrides.
