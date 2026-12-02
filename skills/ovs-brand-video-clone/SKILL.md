---
name: ovs-brand-video-clone
description: 4-phase Orca Bots Group multi-bot brand video replication SOP for the All-in-One video-studio workbench covering live botPresence cursors, ovs_apply_bot_patch full-parameter control, Bot-managed ovs_github_sync_action versioning, and frame-locked MP4/OTIO/FCPXML export with ffprobe/ebur128 QC.
---

# OVS Brand Video Clone — 4-Phase Orca Bots Group SOP (All-in-One)

Replicate the pacing, shot grammar, visual hierarchy, and audio polish of a reference commercial brand video using coordinated Orca Bots Group workers on the All-in-One `video-studio` workbench while preserving 100% human editorial authority.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Every phase succeeds cleanly with zero external MCPs configured using `builtin-story-engine`, `builtin-asset-lock`, `builtin-voice-synth`, and `builtin-av-sync`.
- **Progressive Upgrade (`external_enhanced`)**: Each bot checks `ovs_list_external_connectors` and upgrades headlessly via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`) when optional external adapters (`veo-studio`, `kling-pro`, `runway-gen`, `elevenlabs-tts`, `heygen-lipsync`, `suno-bgm`, `comfyui-headless`) are available, falling back silently to `builtin_baseline` otherwise.
- **All-in-One UI Discipline**: Single-screen 4-zone All-in-One workbench (zero 3-stage tabs, zero infinite canvas, zero ComfyUI node-spaghetti graph, `headlessOnly: true` across all bots). All 4 bots stream live `botPresence` / `botActions` (`ttlMs: 8000`) to `<MultiBotCursorLayer />` while keeping `Pro 检查器（Bots 托管中）` collapsed by default.

## Bridge Guardrails (`ovs.bridge.v1` v1.2)

- Every bot in the Orca Bots Group operates strictly under locked `actor: "orca-plugin"` and `applyMode: "propose_only"` (`patch.mode: "propose_only"` for `ovs_apply_bot_patch`). Direct `commit` or `human_confirmed_apply` rejects with `UNAUTHORIZED_APPLY`.
- Every mutating MCP call carries `expectedRevision` read from `ovs_get_state`. Because the custom editor uses `AgentHostAdapter` entity-ID merging (`clipId`, `trackId`, `lockId`, `batchId`, `takeId`, `profileId`, `syncAnchorId`, `botId`, `patchId`), concurrent bot proposals merge cleanly without clobbering human timeline edits.
- Version snapshots and variant branches are managed exclusively through `ovs_github_sync_action` with zero plaintext tokens, automatic media `.gitignore`, and the `> 5 MiB` binary guard.

## 4-Phase Multi-Bot Replication SOP

### Phase A: Reference Breakdown & Brand Asset Lock (`director-bot` `#4F46E5`)
1. Call `ovs_get_state` and `ovs_list_external_connectors` to establish baseline `projectId`, `revision`, and active connector tier.
2. Publish live `botPresence` on `track:V1` and break down the reference brand video into shot beats (opening hook, hero macro, feature proof, packshot CTA), color palette, camera pacing, and audio rhythm.
3. Propose locked brand anchors via `ovs_upsert_asset_lock` (`assetKind: "brand_style"` / `"product"` / `"character"`, `referenceUris`, `colorPalette`, `stylePrompt`, `expectedRevision`, `applyMode: "propose_only"`).

### Phase B: Multi-Bot Concurrent Visual / Audio / AV-Sync Proposals
Fan out specialist bots in parallel, each streaming `botPresence` / `botActions` and strictly emitting `propose_only` proposals with `expectedRevision`:
1. **`director-bot` & `visual-grade-bot` (`#E11D48`)**: Calls `ovs_propose_generation` across selected models (`veo`, `kling`, `runway`, `flux`, `comfyui`), proposes primary looks via `ovs_update_grade` and full parameter patches via `ovs_apply_bot_patch` (`gradeParams`, `timelineEdits`, `mode: "propose_only"`), plus optional `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`).
2. **`audio-beat-bot` (`#059669`)**: Calls `ovs_upsert_voice_profile` to lock narrator voice, speaking cadence, `-14.0 LUFS` target, `-12 dB` BGM ducking, calls `ovs_get_selection` and `ovs_propose_av_sync` on `V1` for BPM beat-grid cuts and lip-sync (`-14.0 LUFS`, `-1.0 dBTP`), and stages audio/beat patches via `ovs_apply_bot_patch`.
3. **`edit-export-bot` (`#D97706`)**: Prepares caption cues (`upsert_subtitle`), AE motion overlays (`apply_ae_template`), and GitHub version checkpoints via `ovs_github_sync_action` (`init_backup` / `create_variant_branch` / `commit_version`).

### Phase C: Human Review & Before/Bot Split Comparison in All-in-One Workbench
1. Creator opens the `.ovs.json` / `.otio` project directly inside the `video-studio` isolated `customEditor` (or the macOS Desktop `.app` workbench).
2. Watch the 4 colored Bot cursors live, toggle Before/Bot **`[分屏对比]`**, review all proposals in the Proposal Inbox, click **`采纳`** (corresponding to `ovs_promote_take` / `ovs_apply_bot_patch`) or **`重来`** with full `Cmd/Ctrl+Z` Undo/Redo, and optionally expand `Pro 检查器（Bots 托管中）` for direct parameter overrides.

### Phase D: Frame-Locked MP4 + DaVinci OTIO/FCPXML Export, GitHub PR & `ffprobe`/`ebur128` QC
1. Call `ovs_export_plan` for each required delivery target (`format: "mp4"`, `"otio"`, `"fcpxml"`).
2. Snapshot the approved `.ovs.json` + `.otio` + `.srt` deliverables via `ovs_github_sync_action` (`commit_version` / `open_review_pr`).
3. Run deterministic media QC on rendered MP4 artifacts before delivery sign-off:
   - **`ffprobe` check**: verify exact FPS lock (e.g., `24/1`), resolution, duration tolerance, zero missing audio/video streams, and frame-locked A/V duration alignment.
   - **`ffmpeg` `ebur128` check**: verify integrated loudness within `-14.0 LUFS +/- 1.0 LU` and true peak `<= -1.0 dBTP`.
4. Report final QC pass evidence alongside exported MP4 + OTIO/FCPXML paths and GitHub commit/PR metadata.
