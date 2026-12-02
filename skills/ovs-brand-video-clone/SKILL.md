---
name: ovs-brand-video-clone
description: 4-phase Orca Bots Group multi-bot brand video replication SOP covering reference breakdown, concurrent visual/audio/AV-sync propose_only proposals, human finishing in Orca customEditor or macOS Desktop app, and frame-locked MP4/OTIO/FCPXML export with ffprobe/ebur128 QC.
---

# OVS Brand Video Clone — 4-Phase Orca Bots Group SOP

Replicate the pacing, shot grammar, visual hierarchy, and audio polish of a reference commercial brand video using coordinated Orca Bots Group workers while preserving 100% human editorial authority.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Every phase succeeds cleanly with zero external MCPs configured using `builtin-story-engine`, `builtin-asset-lock`, `builtin-voice-synth`, and `builtin-av-sync`.
- **Progressive Upgrade (`external_enhanced`)**: Each bot checks `ovs_list_external_connectors` and upgrades headlessly via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`) when optional external adapters (`veo-studio`, `kling-pro`, `runway-gen`, `elevenlabs-tts`, `heygen-lipsync`, `suno-bgm`, `comfyui-headless`) are available, falling back silently to `builtin_baseline` otherwise.
- **UI Discipline**: Zero infinite canvas, zero ComfyUI node-spaghetti graph, `headlessOnly: true` across all bots.

## Bridge Guardrails (`ovs.bridge.v1` v1.1)

- Every bot in the Orca Bots Group operates strictly under locked `actor: "orca-plugin"` and `applyMode: "propose_only"`.
- Every mutating MCP call carries `expectedRevision` read from `ovs_get_state`. Because the Orca custom editor uses `orca.document.session()` entity-ID merging (`clipId`, `trackId`, `lockId`, `batchId`, `takeId`, `profileId`, `syncAnchorId`), concurrent bot proposals merge cleanly without clobbering human timeline edits.

## 4-Phase Multi-Bot Replication SOP

### Phase A: Reference Breakdown & Brand Asset Lock (Lead Director Bot)
1. Call `ovs_get_state` and `ovs_list_external_connectors` to establish baseline `projectId`, `revision`, and active connector tier.
2. Break down the reference brand video into shot beats (opening hook, hero macro, feature proof, packshot CTA), color palette, camera pacing, and audio rhythm.
3. Propose locked brand anchors via `ovs_upsert_asset_lock` (`assetKind: "brand_style"` / `"product"` / `"character"`, `referenceUris`, `colorPalette`, `stylePrompt`, `expectedRevision`, `applyMode: "propose_only"`).

### Phase B: Multi-Bot Concurrent Visual / Audio / AV-Sync Proposals
Fan out three focused specialist bots in parallel, each strictly emitting `propose_only` proposals with `expectedRevision`:
1. **Visual Shot Bot**: Calls `ovs_propose_generation` across selected models (`veo`, `kling`, `runway`, `flux`, `comfyui`) using the Phase A brand asset lock prompt anchors, plus optional `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`).
2. **Audio & Voice Bot**: Calls `ovs_upsert_voice_profile` to lock narrator voice, speaking cadence, `-14.0 LUFS` target, `-12 dB` BGM ducking, and optional `ovs_invoke_external_connector` (`elevenlabs-tts` / `suno-bgm` with `builtin_baseline` fallback).
3. **AV Sync & Pacing Bot**: Calls `ovs_get_selection` and `ovs_propose_av_sync` on `V1` to stage BPM beat-grid cut points, VAD/phoneme lip-sync mode, and loudness/true-peak constraints (`-14.0 LUFS`, `-1.0 dBTP`).

### Phase C: Human Review & Finishing in Orca `customEditor` / macOS Desktop `.app`
1. Human editor opens the project `.ovs.json` / `.otio` file directly inside Orca's native isolated `customEditor` (or the macOS Desktop `.app` workbench).
2. In **Stage 2 (Guided Rough-Cut)**, review all bot proposals side by side, click **Approve Take** (corresponding to `ovs_promote_take`) or **Reshoot**, toggle beat-snap, and adjust subtitles (`S1`) with full `Cmd/Ctrl+Z` Undo/Redo.
3. In **Stage 3 (Pro Finishing & Export)**, tune slider-only LUT/Color/AE controls (`ovs_update_grade` proposals or direct human adjustments) — zero node graphs.

### Phase D: Frame-Locked MP4 + DaVinci OTIO/FCPXML Export & `ffprobe`/`ebur128` QC
1. Call `ovs_export_plan` for each required delivery target:
   - `format: "mp4"` (frame-locked delivery render plan)
   - `format: "otio"` (DaVinci Resolve OpenTimelineIO v0.16.0 timeline)
   - `format: "fcpxml"` (Final Cut Pro / Resolve XML handoff)
2. Run deterministic media QC on rendered MP4 artifacts before delivery sign-off:
   - **`ffprobe` check**: verify exact FPS lock (e.g., `24/1`), resolution, duration tolerance, zero missing audio/video streams, and frame-locked A/V duration alignment.
   - **`ffmpeg` `ebur128` check**: verify integrated loudness within `-14.0 LUFS +/- 1.0 LU` and true peak `<= -1.0 dBTP`.
3. Report final QC pass evidence alongside exported MP4 + OTIO/FCPXML paths.
