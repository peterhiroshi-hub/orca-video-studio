# OVS-18 Final Assembly Design Note: Offline Embedding of Real `@ovs/workbench-ui` in Orca Custom Editor

## 1. Objective & Provenance

Replace the PR #3 placeholder custom editor DOM shell in `peterhiroshi-hub/orca-video-studio` with the **real compiled `@ovs/workbench-ui` `<WorkbenchApp />`** built from pinned `IcestoneTech/video-studio-core` commit `af9a1674c984e3dd8b6fb84794d6d5798359f022` (read-only), while preserving 100% of Orca `1.4.283` offline plugin constraints, PR #3 security/protocol guardrails, and lossless `.ovs.json` bidirectional interoperability with `apps/desktop` (`OVS-19`).

Target PR: **PR #4** (`feat/ovs-18-workbench-ui-embed` → `feat/ovs-17-18-custom-editor-skills`).

---

## 2. Offline Vite/Rollup Chunking Architecture (`scripts/sync-workbench-ui.mjs`)

Orca `1.4.283` loads `contributes.customEditors` (`entry: "src/editor/main.ts"`, `frame: "isolated"`) inside a network-isolated frame with no runtime bundler and strict package limits:
- Total files `<= 2,000`, total package size `<= 50 MiB`;
- Every single file strictly `<= 1,048,576 B` (1 MiB) — our chunk budget enforces `< 500 KiB` per emitted asset;
- Zero symlinks, zero tracked `node_modules`/`.orca`/`.ovs`, zero `node:*` imports, zero `eval(` / `new Function(`, zero external runtime URLs or CDN/font fetches.

`scripts/sync-workbench-ui.mjs` reads `video-studio-core` read-only at pinned SHA `af9a1674c984e3dd8b6fb84794d6d5798359f022`, compiles an entry wrapper around `@ovs/workbench-ui` + `react-dom/client` using Vite/Rollup in `NODE_ENV=production` mode with `minify: "esbuild"` and deterministic `manualChunks`, and emits offline self-contained ESM chunks under `src/editor/vendor/`:

| Output File | Contents | Budget Target | Measured Size |
| --- | --- | --- | --- |
| `src/editor/vendor/react-vendor.js` | `react`, `react-dom`, `scheduler` (production build) | `< 300 KiB` | `213,546 B` (`209 KiB`) |
| `src/editor/vendor/zod-schema.js` | `zod` + `@ovs/core-schema` | `< 250 KiB` | `157,480 B` (`154 KiB`) |
| `src/editor/vendor/ovs-engines.js` | `@ovs/connector-sdk`, `@ovs/timeline-engine`, `@ovs/ai-providers`, `@ovs/webgpu-compositor`, `@ovs/export-interop`, `@ovs/ae-bridge`, `@ovs/consistency-engine`, `@ovs/audio-consistency` | `< 400 KiB` | `371,973 B` (`363 KiB`) |
| `src/editor/vendor/workbench-ui.js` | `@ovs/workbench-ui` components (`WorkbenchApp`, `WorkbenchStore`, stage panels) + `mountWorkbenchUi()` helper | `< 250 KiB` | `221,125 B` (`216 KiB`) |
| `src/editor/vendor/workbench-ui.css` | Verbatim `@ovs/workbench-ui/styles.css` (0 external URLs / fonts) | `< 64 KiB` | `25,230 B` (`25 KiB`) |
| `src/editor/vendor/workbench-ui-styles.js` | ESM string export of `WORKBENCH_UI_CSS` for zero-fetch `<style>` injection in Orca's generated editor page | `< 64 KiB` | `26,684 B` (`26 KiB`) |
| `src/editor/vendor/workbench-ui.d.ts` | Standalone TypeScript declarations for offline `tsc --noEmit` (no external package deps) | `< 16 KiB` | `~6 KiB` |
| `src/editor/vendor/provenance.json` | Pinned `video-studio-core` SHA (`af9a1674c984e3dd8b6fb84794d6d5798359f022`), chunk byte counts & SHA-256 digests | `< 4 KiB` | `~1.1 KiB` |

**Offline Purity Post-Processing & Assertions (in `scripts/sync-workbench-ui.mjs`):**
1. External endpoint defaults embedded inside `@ovs/ai-providers`, `@ovs/audio-consistency`, `@ovs/consistency-engine`, and `@ovs/timeline-engine` (e.g., `https://generativelanguage.googleapis.com`, `https://api.klingai.com`, `https://api.elevenlabs.io/mcp`, etc.) and React's error-decoder doc URL string are rewritten at bundle time to offline non-network tokens (`ovs-offline://...`) so the committed offline bundle has **zero external `http(s)://` URLs anywhere** and cannot accidentally attempt a remote fetch from inside Orca's isolated frame (live provider calls belong in the host worker/bridge, never the browser frame).
2. The sync script asserts: every emitted file `< 512 KiB`, zero `node:*` imports, zero `eval(` / `new Function(`, zero non-loopback `http(s)://` strings, and zero modifications to `video-studio-core`.

---

## 3. Mounting Real `<WorkbenchApp>` & Orca `1.4.283` Adapter Seam

- `src/editor/main.ts` stays the manifest `customEditors[0].entry` (`frame: "isolated"`).
- On startup, `mountCustomEditor()`:
  1. Injects `WORKBENCH_UI_CSS` (from `./vendor/workbench-ui-styles.js`) followed by Orca `--orca-*` theme override CSS (`src/editor/styles.ts`) so `@ovs/workbench-ui` inherits Orca's live light/dark palette and font variables (`--orca-background`, `--orca-card`, `--orca-foreground`, `--orca-primary`, `--orca-border`, etc.).
  2. Starts `orca.document.session({ decode, encode, merge })` via `src/editor/sync.ts`.
  3. Builds a `WorkbenchHostAdapter` (`hostKind: "orca-custom-editor"`) via `createWorkbenchUiHostAdapter()` in `src/editor/host-adapter.ts`:
     - `invokeWorker(method, input, timeoutMs?)` delegates exclusively to **`orca.plugin.request(method, input, ...)`** (never `orca.panels.request`).
     - `subscribeProjectSync(cb)` bridges external `session.onReplace(...)` document updates directly into `WorkbenchStore.applyExternalProjectDocument(doc)`.
     - `saveExportArtifact(req)` invokes `orca.files?.saveAs(...)`.
     - `onThemeChange(cb)` bridges `orca.on("theme", (t) => cb(t.colorScheme))`.
  4. Instantiates `WorkbenchStore` with the decoded `ProjectDocument`, subscribes to local store commits (feeding them back to `session.change(...)` without echo loops), binds `Cmd/Ctrl+Z` & `Cmd/Ctrl+Shift+Z` to `store.undo()` / `store.redo()`, and mounts `<WorkbenchApp store={store} hostAdapter={uiAdapter} initialStage={...} initialTheme={...} />` via `mountWorkbenchUi(...)`.
  5. Renders the real 3-stage minimalist workflow: **`1. One-Click` → `2. AI Rough-Cut` → `3. Pro Finishing`**, with **0 infinite canvas** and **0 ComfyUI node-spaghetti UI**.

---

## 4. Lossless Bidirectional `.ovs.json` Interop (`OVS-18` ↔ `OVS-19` Desktop)

`src/editor/sync.ts` supports three formats transparently:

1. **Full `video-studio-core` `ProjectDocument` `.ovs.json` (`schemaVersion: "1.0.0"`, `format: "core-project"`)**:
   - Used by `apps/desktop` (`OVS-19`) and `apps/workbench`.
   - `decodeEditorContent()` validates/preserves the complete `ProjectDocument` (`id`, `name`, `revision`, `settings`, `tracks`, `clips`, `takes`, `markers`, `subtitleCues`, `beatMarkers`, `nodeGraphs`, `luts`, `generationBatches`, `exportManifests`, `playhead`, `selectedClipId`, `createdAt`, `updatedAt`, plus all Phase 2 fields: `assetReferences`, `consistencyLocks`, `voiceProfiles`, `audioMixSpec`, `avSyncAnchors`, `referenceBreakdown`, `brandReplicationBrief`) and any additive unknown top-level keys (`coreExtras`).
   - `encodeEditorDocument()` serializes the full `ProjectDocument` cleanly back to `.ovs.json` with **0 lost fields** and no unwanted `editorMeta` pollution.
   - `mergeEditorDocuments(base, outside, mine)` performs true 3-way entity-ID merge across `tracks`, `clips`, `takes`, `markers`, `subtitleCues`, `beatMarkers`, `nodeGraphs`, `luts`, `generationBatches`, `variants`, `exportManifests`, `assetReferences`, `consistencyLocks`, `voiceProfiles`, and `avSyncAnchors`, plus `mergeScalar` for scalar/object properties (`name`, `settings`, `playhead`, `selectedClipId`, `audioMixSpec`, `referenceBreakdown`, `brandReplicationBrief`) and `Math.max` for `revision`.
2. **`ovs.bridge.v1` `.ovs.json` / `.ovs` (`format: "ovs"`, e.g. `assets/templates/blank-project.ovs.json`)**:
   - Retains 100% backward compatibility with all PR #3 sync/merge behavior; converts losslessly to/from `ProjectDocument` for `<WorkbenchApp>` editing while preserving `ovs.bridge.v1` on disk.
3. **OpenTimelineIO `.otio` (`OTIO_SCHEMA: "Timeline.1"`, `format: "otio"`)**:
   - Retains 100% of PR #3 OTIO decode/encode/merge while displaying and editing in `<WorkbenchApp>`.

---

## 5. Binary Scope Ledger

| # | Observable Requirement / Behavior | Source | Verdict |
| --- | --- | --- | --- |
| 1 | `docs/ovs-18-workbench-ui-embed.md` Gate 1 Design Note & Scope Ledger written before code. | Delivery Gate 1 | done |
| 2 | Reproducible `scripts/sync-workbench-ui.mjs` bundles real `@ovs/workbench-ui` from pinned `video-studio-core` SHA `af9a1674c984e3dd8b6fb84794d6d5798359f022` (read-only) with Rollup/Vite `manualChunks` (`< 500 KiB` per file, 0 `node:*`, 0 `eval`, 0 external runtime URLs). | OVS-18; Orca limits | done |
| 3 | `src/editor/main.ts` mounts real `<WorkbenchApp hostAdapter={...} />` (`hostKind: "orca-custom-editor"`) with `@ovs/workbench-ui` CSS + Orca `--orca-*` theme overrides and `orca.on("theme", ...)`, rendering all 3 minimalist stages with 0 infinite canvas / 0 node-spaghetti graph. | OVS-18; Oracles #18, #19, #20 | done |
| 4 | `WorkbenchHostAdapter.invokeWorker` calls `orca.plugin.request` (never `orca.panels.request`) and document sync uses `orca.document.session({ decode, encode, merge })`. | OVS-18; Orca 1.4.283 | done |
| 5 | Bidirectional lossless `.ovs.json` interop with `apps/desktop` (`OVS-19`): full `ProjectDocument` (`schemaVersion: "1.0.0"`, including `assetReferences`, `consistencyLocks`, `voiceProfiles`, `audioMixSpec`, `avSyncAnchors`, `referenceBreakdown`, `brandReplicationBrief`, `tracks`, `clips`, `takes`, `nodeGraphs`, `luts`) round-trips open → merge → save with 0 lost fields, covered by automated tests. | OVS-18; Oracle #23 | done |
| 6 | All PR #3 tests, 5 workflow skills, 11 MCP tools, security guardrails (`actor`, `applyMode`, redaction, `MAX_SAFE_REVISION_SCHEMA`), and `engines.orca >= 1.4.283` remain 100% intact and green. | OVS-17/18 Regression Guard | done |
| 7 | `.github/workflows/ci.yml` guards scan `src/editor` and `src/editor/vendor` for zero external runtime URLs, zero `eval(` / `new Function(`, zero `orca.panels.request`, zero symlinks, and `<= 1 MiB` per file. | OVS-18; CI Gate | done |
| 8 | All M1 Orca CLI gates pass (`node --check`, `orca plugin types`, `tsc --noEmit`, `orca plugin validate`, `orca plugin test`, `node --test`, `orca plugin check`, `orca plugin inspect`). | M1 Gate | done |
| 9 | Real offline headless Chromium/Playwright verification of bundled customEditor across all 3 stages (`0 console.error`, `0 pageerror`, `0` external network requests, `0` infinite canvas DOM) with PNG screenshots under `/tmp/ovs-18-artifacts/`. | OVS-18; Oracle #24 | done |
| 10 | Committed cleanly by pathspec, pushed to `feat/ovs-18-workbench-ui-embed`, PR #4 opened targeting `feat/ovs-17-18-custom-editor-skills`, GitHub Actions CI `success`, `MERGEABLE / CLEAN`. | Delivery Gate 12 | done |
