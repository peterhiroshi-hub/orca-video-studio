---
name: ovs-commercial-pipeline
description: End-to-end 3-stage commercial video production orchestrator (One-Click Production -> Guided Rough-Cut -> Pro Finishing & Export) in Orca Video Studio with 0-MCP builtin_baseline default and progressive external_enhanced upgrade.
---

# OVS Commercial Pipeline Orchestrator

Orchestrate a full commercial spot from a 4-field creative brief to an AI rough cut and finishing export plan in three minimalist stages.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Runs the entire 3-stage pipeline with zero external MCPs installed (`builtin-story-engine`, `builtin-asset-lock`, `builtin-voice-synth`, `builtin-av-sync`). Never block or show fatal errors when optional external connectors are absent.
- **Progressive Upgrade (`external_enhanced`)**: Query `ovs_list_external_connectors` at pipeline start. Any configured and reachable external connector (`veo-studio`, `kling-pro`, `runway-gen`, `elevenlabs-tts`, `heygen-lipsync`, `suno-bgm`, `comfyui-headless`) is invoked headlessly via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`), with silent automatic fallback to `builtin_baseline` when unavailable.
- **UI Discipline**: Strictly 3-stage minimalist workbench — zero infinite canvas, zero ComfyUI node-spaghetti graph, `headlessOnly: true`.

## Bridge Guardrails (`ovs.bridge.v1` v1.1)

- All agent/plugin MCP tool calls use hard-locked `actor: "orca-plugin"` and `applyMode: "propose_only"`.
- Always pass exact `expectedRevision` from `ovs_get_state`; on `REVISION_CONFLICT`, re-read `ovs_get_state` and re-propose cleanly without overwriting human edits.
- Never directly commit onto `V1` or alter committed clips without human review in the Orca custom editor or desktop workbench.

## 3-Stage Orchestration Flow

### Stage 1: One-Click Production (<= 4 Inputs)
1. Call `ovs_get_state` and `ovs_list_external_connectors`.
2. Collect or confirm the 4 first-fold inputs: **Creative Brief**, **Asset Consistency Pack**, **Voice/BGM preset**, and **Look LUT preset**.
3. Stage visual & audio anchors concurrently with `expectedRevision` and `applyMode: "propose_only"`:
   - `ovs_upsert_asset_lock` (product/character/brand identity lock)
   - `ovs_upsert_voice_profile` (narrator timbre, `-14 LUFS`, `-12 dB` ducking)
   - `ovs_propose_generation` (multi-model shot batch across `veo`, `kling`, `runway`, `flux`, `comfyui`)

### Stage 2: Guided Rough-Cut Review
1. Inspect candidate takes in `ovs_get_state` and current anchor in `ovs_get_selection`.
2. Propose top-scoring candidate takes for human promotion via `ovs_promote_take` (`expectedRevision`, `targetTrackId: "V1"`, `applyMode: "propose_only"`).
3. Propose beat-snapped rhythm & lip-sync via `ovs_propose_av_sync` (`expectedRevision`, `beatBpm`, `lipSyncMode`, `applyMode: "propose_only"`).
4. Optional progressive enhancement: call `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`, `applyMode: "propose_only"`).

### Stage 3: Pro Finishing & Export
1. Propose primary LUT / color look via `ovs_update_grade` (`gradePreset`: `rec709` | `teal_orange` | `kodak_2383` | `bw_contrast`, `lutIntensity`, `expectedRevision`, `applyMode: "propose_only"`).
2. Generate final delivery artifacts via `ovs_export_plan` (`format: "mp4"` for frame-locked render plan and `format: "otio"` or `"fcpxml"` for DaVinci Resolve / NLE handoff).
3. Direct the human reviewer to confirm final export inside the Orca custom editor (`Stage 3`) or desktop workbench.
