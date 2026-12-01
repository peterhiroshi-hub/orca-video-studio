# OVS-17 & OVS-18 Design Note: Orca 1.4.283 `customEditors`, `newFiles`, `ovs.bridge.v1.1` & 5 Workflow Skills

## 1. Objective & Canonical References

Deliver Phase 2 Lane B (`OVS-17` + `OVS-18`) for `peterhiroshi-hub/orca-video-studio` targeting Orca `1.4.283`:
1. Native Orca `contributes.customEditors` (`.ovs.json`, `.ovs`, `.otio`) + `contributes.newFiles` (blank `.ovs.json` template) with offline self-contained ESM 3-stage UI, `orca.document.session()` conflict-free entity-ID merge, `CommandHistory` Undo/Redo, and `WorkbenchHostAdapter` seam.
2. Additive `ovs.bridge.v1` v1.1 alignment (5 new MCP tools + 5 worker RPC handlers + live bridge routes) preserving 100% of `actor = "orca-plugin"` lock, `propose_only` enforcement, `expectedRevision` conflict checks, and safe-integer bounds.
3. 5 standardized workflow skills (`skills/<name>/SKILL.md`) covering 0-MCP `builtin_baseline` default + progressive `external_enhanced` upgrade, zero infinite canvas (`headlessOnly: true`), and `src/skills-contract.test.mjs` zero-drift verification against `src/mcp-server.mjs`.

All Orca `1.4.283` manifest fields and frame/worker APIs were verified directly against `orca skills get orca-plugin-authoring` (`references/manifest.md`, `references/workflow.md`, `references/recipes.md`, `references/host-api.md`, `references/testing.md`) and `.orca/types/orca-frame/index.d.ts`.

---

## 2. Architecture & Contracts

### 2.1 Manifest (`orca-plugin.json`, `engines.orca: ">=1.4.276"`)

| Contribution | Configuration (Verified against Orca 1.4.283 `manifest.md`) |
| --- | --- |
| `contributes.customEditors` | `id: "ovs-project-editor"`, `title: "Orca Video Studio"`, `extensions: [".ovs.json", ".ovs", ".otio"]`, `entry: "src/editor/main.ts"`, `priority: "default"`, `contentKind: "text"`, `frame: "isolated"` |
| `contributes.newFiles` | `id: "new-ovs-project"`, `title: "Orca Video Studio Project (.ovs.json)"`, `extension: ".ovs.json"`, `template: "assets/templates/blank-project.ovs.json"` |
| `contributes.panels` | Retains sidebar cockpit `id: "orca-video-studio"` (`entry: "src/panel.tsx"`, `ui: "components"`) |
| `contributes.mcpServers` | Retains stdio MCP server `name: "video-studio"` (`command: "node"`, `args: ["src/mcp-server.mjs"]`) |

### 2.2 Frame ↔ Worker RPC, Conflict-Free Document Sync & `WorkbenchHostAdapter` Seam

- **Frame ↔ Worker RPC**: Custom editor frame calls `orca.plugin.request(name, input)` (never `orca.panels.request`). Components sidebar panel calls `plugin.request(name, input)`. Trusted worker (`src/worker.ts`) registers every RPC handler via `orca.panels.handle(name, handler)` and broadcasts state updates via `orca.panels.post("studio.stateChanged", ...)`.
- **Theme calibration**: Custom editor styles exclusively from Orca CSS variables (`--orca-background`, `--orca-foreground`, `--orca-card`, `--orca-primary`, `--orca-secondary`, `--orca-muted`, `--orca-muted-foreground`, `--orca-accent`, `--orca-border`, `--orca-input`, `--orca-radius`, `--orca-font-sans`, `--orca-font-mono`) and listens to `orca.on("theme", ...)`.
- **Conflict-Free Document Sync (`src/editor/sync.ts`)**: Uses `orca.document.session<OvsEditorDocument>({ decode, encode, merge })`:
  - Supports `.ovs.json` / `.ovs` (`ovs.bridge.v1` JSON) and `.otio` (`Timeline.1` JSON, round-tripped cleanly via OTIO decode/encode).
  - 3-way **entity-ID merge** across `trackId`, `clipId`, `batchId`, `takeId`, `assetId`/`lockId`, `profileId`, and `syncAnchorId` (never by array index). Concurrent external bot `propose_only` additions (new candidate takes, asset lock proposals, voice profile proposals, AV sync proposals) merge cleanly alongside human timeline/grade edits without clobbering either side.
  - In-frame `CommandHistory` (`src/editor/history.ts`) supports `Cmd/Ctrl+Z` (Undo) and `Cmd/Ctrl+Shift+Z` / `Ctrl+Y` (Redo) since Orca keeps no undo stack for custom editors.
- **`WorkbenchHostAdapter` Seam (`src/editor/host-adapter.ts`)**:
  - Typed interface with `hostKind: "orca-custom-editor" | "desktop-electron"`, `invokeWorker`, `subscribeProjectSync`, `saveExportArtifact`, `onThemeChange`.
  - `createOrcaWorkbenchHostAdapter` implements the seam on top of `orca.plugin.request`, `orca.document.session`, `orca.files?.saveAs`, and `orca.on("theme", ...)`, allowing future `@ovs/workbench-ui` drop-in without architectural rewrites.
- **3-Stage Minimalist Custom Editor UI (`src/editor/main.ts` + `src/editor/ui.ts`)**:
  - Offline self-contained ESM transpiled directly by Orca (`<= 1 MiB` per file, 0 CDN URLs, 0 external network requests, 0 `eval`, 0 infinite canvas / 0 ComfyUI node-spaghetti graph).
  - **Stage 1: One-Click Production** — `<= 4` first-fold inputs (Brief, Asset Consistency Pack card, Voice/BGM preset, Look LUT preset), `<= 2` clicks to trigger rough-cut generation, non-blocking engine badge (`Engine: Built-in Ready (0 External MCPs Required)` / `External Enhanced`).
  - **Stage 2: Guided Rough-Cut** — Focused storyboard clip strip, Bot Proposals review (Approve Take / Reshoot), beat-snap toggle, inline voice/subtitle tweaks.
  - **Stage 3: Pro Finishing & Export** — Multi-track timeline summary, slider-only LUT/Color/AE parameter controls (zero node graph), Audio/Sync QC badge, Export MP4 plan & DaVinci OTIO actions.

### 2.3 `ovs.bridge.v1` v1.1 Additive Tools & Security Guardrails

| MCP Tool (`src/mcp-server.mjs`) | Worker RPC (`src/worker.ts`) | Live Bridge Route (`127.0.0.1:5178`) | Mutating? | Guardrails |
| --- | --- | --- | --- | --- |
| `ovs_upsert_asset_lock` | `studio.upsert_asset_lock` | `POST /api/bridge/v1/upsert_asset_lock` | Yes | Locked `actor="orca-plugin"`, `propose_only` enforced, `expectedRevision` safe-int + conflict check |
| `ovs_upsert_voice_profile` | `studio.upsert_voice_profile` | `POST /api/bridge/v1/upsert_voice_profile` | Yes | Locked `actor="orca-plugin"`, `propose_only` enforced, `expectedRevision` safe-int + conflict check |
| `ovs_propose_av_sync` | `studio.propose_av_sync` | `POST /api/bridge/v1/propose_av_sync` | Yes | Locked `actor="orca-plugin"`, `propose_only` enforced, `expectedRevision` + `ANCHOR_KIND_MISMATCH` on `take-candidates` |
| `ovs_list_external_connectors` | `studio.list_external_connectors` | `GET /api/bridge/v1/external_connectors` | Read-only | Locked `actor="orca-plugin"`, sanitized output (zero secrets), shows `builtin_baseline` ready + optional `external_enhanced` |
| `ovs_invoke_external_connector` | `studio.invoke_external_connector` | `POST /api/bridge/v1/invoke_external_connector` | Yes | Locked `actor="orca-plugin"`, `propose_only` enforced, `expectedRevision` check, `forbidMockForProductionOutput: true`, `headlessOnly: true`, secret redaction, silent fallback `external_enhanced` → `builtin_baseline` |

All 6 Phase 1 tools (`ovs_get_state`, `ovs_get_selection`, `ovs_propose_generation`, `ovs_promote_take`, `ovs_update_grade`, `ovs_export_plan`) and tests remain 100% intact.

### 2.4 Standardized Workflow Skills (`OVS-17` & `OVS-19`)

5 skills under `skills/<name>/SKILL.md`:
1. `skills/ovs-asset-consistency/SKILL.md`
2. `skills/ovs-audio-voice-lock/SKILL.md`
3. `skills/ovs-av-sync-cut/SKILL.md`
4. `skills/ovs-commercial-pipeline/SKILL.md`
5. `skills/ovs-brand-video-clone/SKILL.md` (4-phase Orca Bots Group multi-bot brand video replication SOP)

`src/skills-contract.test.mjs` validates YAML frontmatter, zero-drift `ovs_*` MCP tool membership against `TOOLS` exported by `src/mcp-server.mjs`, `builtin_baseline` 0-MCP default + `external_enhanced` progressive upgrade, `propose_only` + `expectedRevision` guardrails, and `headlessOnly: true` / zero infinite canvas constraints.

---

## 3. Binary Scope Ledger

| # | Item (Behaviour Visible to User / Caller) | Source | Verdict |
| --- | --- | --- | --- |
| 1 | `orca-plugin.json` registers `contributes.customEditors` for `.ovs.json`, `.ovs`, `.otio` (`priority: "default"`, `contentKind: "text"`, `frame: "isolated"`) and `contributes.newFiles` with valid `assets/templates/blank-project.ovs.json`. | OVS-18; Orca 1.4.283 `manifest.md` | done |
| 2 | Custom editor frame uses `orca.plugin.request()` (never `orca.panels.request`), `--orca-*` CSS variables + `orca.on("theme", ...)`, and zero external network/CDN/`eval`. | OVS-18; PRD §4.4 | done |
| 3 | `orca.document.session({ decode, encode, merge })` merges `.ovs.json`/`.ovs`/`.otio` by entity ID (`clipId`, `trackId`, `assetId`/`lockId`, `batchId`, `takeId`, `profileId`, `syncAnchorId`) without losing concurrent bot proposals or human edits; `CommandHistory` supports Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z. | OVS-18; PRD §4.4 | done |
| 4 | Typed `WorkbenchHostAdapter` interface (`orca-custom-editor` \| `desktop-electron`) implemented on `orca.plugin.request` + `orca.document.session` for future `@ovs/workbench-ui` drop-in. | OVS-18; PRD §4.4 | done |
| 5 | 3-Stage Minimalist Custom Editor UI: Stage 1 One-Click Production (`<= 4` fields, `<= 2` clicks, 0-MCP baseline badge), Stage 2 Guided Rough-Cut (storyboard strip, Bot Proposals approve/reshoot, beat-snap, voice/subtitle tweaks), Stage 3 Pro Finishing & Export (timeline summary, slider-only LUT/Color/AE controls, Audio/Sync QC badge, Export MP4 / DaVinci OTIO, 0 infinite canvas / 0 node graph). | OVS-18; PRD §4.5 | done |
| 6 | Automated custom editor tests with `orca/testing` `mockEditorHost` verifying initial load, conflict-free merge (`replace` / `conflictNext` / `flush`), Undo/Redo, and `orca.plugin.request` ↔ `orca.panels.handle` round-trip. | OVS-18; Orca `testing.md` | done |
| 7 | `ovs.bridge.v1` v1.1 adds all 5 MCP tools (`ovs_upsert_asset_lock`, `ovs_upsert_voice_profile`, `ovs_propose_av_sync`, `ovs_list_external_connectors`, `ovs_invoke_external_connector`) and 5 worker RPCs (`studio.*`) with locked `actor="orca-plugin"`, `propose_only` enforcement, `expectedRevision` conflict + safe-int bounds, secret redaction, `forbidMockForProductionOutput: true`, and `external_enhanced` → `builtin_baseline` silent fallback. | OVS-17/18; PRD §4.6 | done |
| 8 | All 5 workflow skills created under `skills/*/SKILL.md` with valid frontmatter, 0-MCP `builtin_baseline` fallback, `external_enhanced` upgrade, `propose_only` + `expectedRevision`, `headlessOnly: true`, zero infinite canvas, and 4-phase Orca Bots Group SOP in `ovs-brand-video-clone`. | OVS-17/19; PRD §4.8 | done |
| 9 | `src/skills-contract.test.mjs` verifies zero-drift `ovs_*` tool membership against `src/mcp-server.mjs` and required skill guardrails; wired into `.github/workflows/ci.yml` along with customEditors/newFiles manifest & plugin budget checks. | OVS-17/18; Oracles #15–#24 | done |
| 10 | All M1 gates pass (`node --check`, `orca plugin types`, `tsc --noEmit`, `orca plugin validate`, `orca plugin test`, `node --test`, `orca plugin check`, `orca plugin inspect`, and `orca plugin shot`), PR #3 opened and CI green. | OVS-17/18 Delivery Gate | done |
