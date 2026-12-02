---
name: ovs-asset-consistency
description: Lock character, product, scene, and brand-style visual anchors across multi-shot AI video generation using Orca Video Studio MCP tools with 0-MCP builtin_baseline fallback and progressive external_enhanced upgrade.
---

# OVS Asset Consistency Lock Workflow

Keep recurring characters, hero products, lighting palettes, and brand visual identity consistent across every shot in an Orca Video Studio project without opening any node graph or infinite canvas.

## Operating Mode & Zero-Config Default

- **0-MCP Out-of-the-Box Default (`builtin_baseline`)**: Always works immediately with zero external MCPs configured. Built-in consistency anchoring (`builtin-asset-lock`) preserves `assetId`, `lockId`, `referenceUris`, `colorPalette`, `stylePrompt`, `negativePrompt`, `seed`, and `strength` in the project contract.
- **Progressive Upgrade (`external_enhanced`)**: Call `ovs_list_external_connectors` first. When an external connector such as `comfyui-headless` is configured and reachable, route via `ovs_invoke_external_connector` with `headlessOnly: true` and `forbidMockForProductionOutput: true`; if unreachable or unconfigured, silently fall back to `builtin_baseline` without blocking production.
- **UI Discipline**: Zero infinite canvas and zero ComfyUI node-spaghetti graph. All workflows run with `headlessOnly: true` and surface only clean Asset Consistency Pack cards and numeric strength sliders inside the Orca custom editor.

## Bridge Guardrails (`ovs.bridge.v1` v1.1)

- Every MCP call runs under the hard-locked host identity `actor: "orca-plugin"`. Never attempt `actor: "human-workbench"` or `applyMode: "commit"`.
- Always read fresh `revision` via `ovs_get_state` before mutating calls and pass `expectedRevision` on every proposal to guarantee `REVISION_CONFLICT` protection.
- All asset lock mutations and shot generations use `applyMode: "propose_only"` so human reviewers approve final timeline promotion in the Orca custom editor or desktop workbench.

## Procedure

1. **Inspect Project & Connector Tier**
   - Call `ovs_get_state` to capture `projectId`, `revision`, and existing `assetLocks`.
   - Call `ovs_list_external_connectors` with `{ capability: "asset_consistency" }` to detect whether `builtin_baseline` or `external_enhanced` is active.
2. **Propose Asset Consistency Lock**
   - Call `ovs_upsert_asset_lock` with:
     - `expectedRevision` (exact revision from `ovs_get_state`)
     - `assetId`, `assetKind` (`character` | `product` | `scene` | `brand_style`), `name`
     - `referenceUris`, `colorPalette`, `stylePrompt`, `negativePrompt`, `seed`, and `strength` (`0.75`–`0.95`)
     - `actor: "orca-plugin"`, `applyMode: "propose_only"`
3. **Optional Headless Enhancement Pass**
   - If higher reference fidelity is requested, call `ovs_invoke_external_connector` with `{ connectorId: "comfyui-headless", operation: "lock_reference_pack", expectedRevision, headlessOnly: true, forbidMockForProductionOutput: true, applyMode: "propose_only" }`. If `comfyui-headless` is not configured, the bridge automatically routes to `builtin-asset-lock` (`builtin_baseline`).
4. **Generate Multi-Model Shot Takes Using Locked Prompt Anchors**
   - Call `ovs_propose_generation` referencing the locked `stylePrompt` and `expectedRevision` (`applyMode: "propose_only"`).
   - Hand off candidate takes to the human reviewer in the Orca custom editor to approve or reshoot.
