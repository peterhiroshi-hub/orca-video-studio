---
name: ovs-audio-voice-lock
description: Configure and lock commercial narrator voice profiles, BGM beds, auto-ducking, and EBU R128 loudness targets (-14 LUFS) using Orca Video Studio MCP tools with 0-MCP builtin_baseline fallback and progressive external_enhanced upgrade.
---

# OVS Audio & Voice Lock Workflow

Standardize narrator timbre, language, speaking rate, BGM ducking, and broadcast loudness across every scene in an Orca Video Studio project.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Works out of the box with zero external MCPs configured using `builtin-voice-synth` for voice/BGM profile staging, `-14.0 LUFS` loudness targets, and `-12 dB` auto-ducking.
- **Progressive Upgrade (`external_enhanced`)**: Call `ovs_list_external_connectors` (`capability: "voice_bgm"`). If `elevenlabs-tts` or `suno-bgm` is configured and reachable, invoke via `ovs_invoke_external_connector` (`headlessOnly: true`, `forbidMockForProductionOutput: true`); otherwise silently fall back to `builtin_baseline` with zero blocking errors.
- **UI Discipline**: Zero infinite canvas and zero node-spaghetti routing graphs (`headlessOnly: true`). Surface only concise Voice/BGM selectors and numeric loudness controls.

## Bridge Guardrails (`ovs.bridge.v1` v1.1)

- Hard-locked `actor: "orca-plugin"` and `applyMode: "propose_only"` on all mutating calls.
- Always fetch `revision` from `ovs_get_state` first and pass `expectedRevision` on `ovs_upsert_voice_profile` and `ovs_invoke_external_connector`.
- Never embed raw API keys or bearer tokens in connector parameters; any sensitive keys are redacted before logging or persistence.

## Procedure

1. **Read Project Audio Tracks & Connector Status**
   - Call `ovs_get_state` to inspect `revision`, `tracks` (`A1`, `S1`), and existing `voiceProfiles`.
   - Call `ovs_list_external_connectors` with `{ capability: "voice_bgm" }` to determine `builtin_baseline` vs `external_enhanced`.
2. **Propose Voice & BGM Lock Profile**
   - Call `ovs_upsert_voice_profile` with:
     - `expectedRevision`
     - `name`, `voiceId`, `language`, `emotionStyle`, `speakingRate` (`0.85`–`1.15`)
     - `targetLufs: -14`, `duckingDb: -12`, `bgmStyle`
     - `provider` (`"builtin_baseline"` or `"external_enhanced"`)
     - `actor: "orca-plugin"`, `applyMode: "propose_only"`
3. **Optional Progressive Voice / BGM Generation**
   - When an external voice or BGM engine is requested, call `ovs_invoke_external_connector` (`connectorId: "elevenlabs-tts"` or `"suno-bgm"`, `expectedRevision`, `headlessOnly: true`, `forbidMockForProductionOutput: true`, `applyMode: "propose_only"`). Unconfigured connectors silently route to `builtin-voice-synth` (`builtin_baseline`).
4. **Verify Loudness & Hand Off to AV Sync**
   - Confirm `-14.0 LUFS` and `-12 dB` ducking parameters are captured in the proposal and hand off to `ovs_propose_av_sync` for beat-locked pacing.
