---
name: ovs-asset-consistency
description: Lock character, product, scene, and brand-style visual anchors across multi-shot AI video generation in the All-in-One Orca Video Studio (video-studio) workbench with real-time botPresence updates, ovs_apply_bot_patch, 0-MCP builtin_baseline fallback, and progressive external_enhanced upgrade.
---

# OVS Asset Consistency Lock Workflow

Keep recurring characters, hero products, lighting palettes, and brand visual identity consistent across every shot in an Orca Video Studio (`video-studio`) All-in-One project without opening any node graph or infinite canvas.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Always works immediately with zero external MCPs configured. Built-in consistency anchoring (`builtin-asset-lock`) preserves `assetId`, `lockId`, `referenceUris`, `colorPalette`, `stylePrompt`, `negativePrompt`, `seed`, and `strength` in the project contract.
- **Progressive Upgrade (`external_enhanced`)**: Call `ovs_list_external_connectors` first. When an external connector such as `comfyui-headless` is configured and reachable, route via `ovs_invoke_external_connector` with `headlessOnly: true` and `forbidMockForProductionOutput: true`; if unreachable or unconfigured, silently fall back to `builtin_baseline` without blocking production.
- **All-in-One UI Discipline**: Zero infinite canvas, zero 3-stage navigation tabs, and zero ComfyUI node-spaghetti graph. All workflows run with `headlessOnly: true`, stream live `botPresence` / `botActions` cursors (`visual-grade-bot`, `director-bot`, `ttlMs: 8000`) onto the All-in-One stage, and surface proposals cleanly inside the Proposal Inbox.

## Bridge Guardrails (`ovs.bridge.v1` v1.2)

- Every MCP call runs under the hard-locked host identity `actor: "orca-plugin"`. Never attempt `actor: "human-workbench"`, `applyMode: "commit"`, or `patch.mode: "human_confirmed_apply"` (rejected with `UNAUTHORIZED_APPLY`).
- Always read fresh `revision` via `ovs_get_state` before mutating calls and pass `expectedRevision` on every proposal to guarantee `REVISION_CONFLICT` protection.
- All asset lock mutations, visual grade adjustments (`ovs_apply_bot_patch`), and shot generations use `applyMode: "propose_only"` so creators review Before/Bot `[分屏对比]` and click `采纳` inside the All-in-One workbench.

## Procedure

1. **Inspect Project & Connector Tier**
   - Call `ovs_get_state` to capture `projectId`, `revision`, and existing `assetLocks`.
   - Call `ovs_list_external_connectors` with `{ capability: "asset_consistency" }` to detect whether `builtin_baseline` or `external_enhanced` is active.
2. **Stream Live Bot Presence & Propose Asset Consistency Lock**
   - Publish `botPresence` / `botActions` targeting `track:V1` or `zone:pro_inspector` (`ttlMs: 8000`) so the creator sees live visual lock progress.
   - Call `ovs_upsert_asset_lock` with `expectedRevision`, `assetId`, `assetKind` (`character` | `product` | `scene` | `brand_style`), `name`, `referenceUris`, `colorPalette`, `stylePrompt`, `negativePrompt`, `seed`, `strength` (`0.75`–`0.95`), `actor: "orca-plugin"`, `applyMode: "propose_only"`.
3. **Optional Headless Enhancement & Full-Parameter Color Lock**
   - When higher reference fidelity is requested, call `ovs_invoke_external_connector` with `{ connectorId: "comfyui-headless", operation: "lock_reference_pack", expectedRevision, headlessOnly: true, forbidMockForProductionOutput: true, applyMode: "propose_only" }`.
   - Propose brand-matched LUT/grade tuning via `ovs_apply_bot_patch` (`patch.mode: "propose_only"`, `gradeParams`, `expectedRevision`) for Before/Bot split comparison.
4. **Generate Multi-Model Shot Takes Using Locked Prompt Anchors**
   - Call `ovs_propose_generation` referencing the locked `stylePrompt` and `expectedRevision` (`applyMode: "propose_only"`).
   - Hand off candidate takes and parameter patches to the creator's Proposal Inbox (`video-studio` custom editor or desktop workbench).
