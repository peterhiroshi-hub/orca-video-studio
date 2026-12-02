# OVS-8 Design Document — Orca Video Studio Plugin

- **Jira Epic:** `OVS-1`
- **Jira Story:** `OVS-8`
- **Repository:** `peterhiroshi-hub/orca-video-studio`
- **Branch:** `feat/ovs-8-orca-plugin-mvp` (base: `origin/main` @ `9ea368e`)
- **Contract Version:** `ovs.bridge.v1`
- **Host / Toolchain Verified:** `macbook-pro-m1`, Orca CLI `1.4.283`, Node `v20.17.0`

---

## 1. Goals & Architectural Boundaries

`orca-video-studio` is the lightweight open-source Orca plugin shell for rapid AI video production trial-and-error inside Orca. Per repository boundaries (`AGENTS.md`), core WebGPU/NLE rendering and commercial billing stay in `IcestoneTech/video-studio-core`; this plugin strictly owns:

1. **Manifest & Capabilities (`orca-plugin.json`)** — `trusted-worker` execution profile with minimal capabilities (`storage:own`, `settings:own`), Orca `components` sidebar panel, palette commands, settings, and local stdio `contributes.mcpServers` registration.
2. **Typed Cross-Repo Bridge Contract (`src/bridge-contract.ts`, `src/protocol.ts`)** — pure deterministic state transitions, optimistic concurrency (`expectedRevision`), `candidate_take` vs `saved_clip` separation, and OpenTimelineIO (`OTIO v0.16.0`) summary export.
3. **Trusted Worker (`src/worker.ts`)** — handles `plugin.request` calls from the sidebar panel, persists project state to `orca.storage`, broadcasts `studio.stateChanged` events to open panels, runs palette commands, and optionally proxies to a running local `video-studio-core` workbench.
4. **Sandboxed Components Sidebar Panel (`src/panel.tsx`)** — uses only Orca `components` primitives and atoms (`atom`/`read`/`set`/`update`/`plugin.request`). Performs zero DOM manipulation and zero external network calls.
5. **Zero-Dependency Stdio MCP Server (`src/mcp-server.mjs`)** — exposes 5 JSON-RPC 2.0 MCP tools so Orca bots can inspect state, dispatch multi-model AI generation batches, promote candidate takes to timeline tracks, apply LUT/grade presets, and export OTIO summaries against an atomically persisted `.ovs/studio-state.json` store.

### Manifest `id` Validation Result

Checked against `orca plugin validate . --json` on Orca `1.4.283` before editing:

- Initial OVS-8 prototype used `"id": "orca-video-studio"` (`pluginKey: "local.orca-video-studio"`), which passed local validation but is blocked by Orca on non-official GitHub installs due to the reserved `orca-` prefix.
- **Updated Decision (PR #5):** Renamed manifest `"id"` and primary panel `"id"` to `"video-studio"` (`pluginKey: "peterhiroshi-hub.video-studio"` / `"local.video-studio"`) while keeping display name `"Orca Video Studio"` and GitHub repository slug `peterhiroshi-hub/orca-video-studio`, unblocking direct `orca plugin install peterhiroshi-hub/orca-video-studio@main`.

---

## 2. Rapid Trial-and-Error Dual-Mode Architecture

```text
+-----------------------------------+       plugin.request / post       +-----------------------------------+
|  Orca Sidebar Panel (sandboxed)   | <-------------------------------> |  Trusted Worker (src/worker.ts)   |
|  src/panel.tsx (ui: "components") |                                   |  - orca.storage (standalone state)|
|  NO DOM / NO external network     |                                   |  - orca.settings (workbenchUrl,   |
+-----------------------------------+                                   |    enableLiveBridge, defaultFps,  |
                                                                        |    preferredModels)               |
+-----------------------------------+       JSON-RPC 2.0 over stdio     |  - optional loopback HTTP bridge  |
|  Orca Agents / Bots               | <-------------------------------> +-----------------+-----------------+
|  via contributes.mcpServers       |                                                     |
|  "video-studio"                   |                                                     | (when enableLiveBridge=true
+-----------------------------------+                                                     |  and loopback server reachable)
                 |                                                                        v
                 v                                                      +-----------------------------------+
   src/mcp-server.mjs (Node >=20)                                       |  video-studio-core Local Workbench|
   - Atomic temp+rename writes to                                       |  default: http://127.0.0.1:4173   |
     .ovs/studio-state.json                                             |  (schema: ovs.bridge.v1)          |
   - Enforces ovs.bridge.v1 contract                                    +-----------------------------------+
```

### 2.1 Standalone Trial Mode (Default, Zero External Dependencies)

- Works out-of-the-box inside Orca with no external backend process running.
- Worker persists `StudioProjectState` under `orca.storage` key `ovs.studioState.v1`.
- MCP server persists `StudioProjectState` to `OVS_STATE_FILE` (default `./.ovs/studio-state.json`) using atomic write (`tmp` + `rename`).
- Ships with a starter commercial spot project (**"AI Product Launch 15s"**, `24 fps`, 4 tracks: `V1 Main`, `V2 Candidates`, `A1 Audio`, `S1 Subtitles`) so Peter and Orca bots can immediately run multi-model shot batches (`Veo`, `Kling`, `Runway`, `Flux`, `ComfyUI`), compare candidate takes, promote takes onto the timeline, switch LUT/grade presets (`Rec.709`, `Teal & Orange`, `Film Kodak 2383`, `B&W Contrast`), and inspect OTIO JSON.

### 2.2 Live Bridge Mode (Optional Local Loopback to `video-studio-core`)

- Controlled by plugin settings:
  - `enableLiveBridge` (`boolean`, default `false`)
  - `workbenchUrl` (`string`, default `"http://127.0.0.1:4173"`)
- **Security & Sandbox Rule:** `src/panel.tsx` NEVER initiates network requests. Only `src/worker.ts` (and optionally `src/mcp-server.mjs`) communicates with `workbenchUrl` when `enableLiveBridge` is enabled and `workbenchUrl` resolves to a local loopback host (`127.0.0.1` or `localhost`).
- **Graceful Fallback:** If `video-studio-core` is unreachable or returns a non-OK response, the worker falls back cleanly to Standalone Trial Mode and sets `bridge.mode = "standalone"`, `bridge.reachable = false`, and an explicit diagnostic `bridge.note` so the panel badge accurately reflects reality (`Standalone Trial` vs `Core Linked`).

---

## 3. Frozen Cross-Repo Producer/Consumer Contract (`ovs.bridge.v1`)

Both `peterhiroshi-hub/orca-video-studio` (plugin worker + panel + MCP server) and `IcestoneTech/video-studio-core` (local workbench engine) share this frozen contract:

### 3.1 Identity & Concurrency Rules

1. **Schema Version:** Every project state payload carries `schemaVersion: "ovs.bridge.v1"`.
2. **Project Epoch & Non-Colliding IDs:** Every project initialization and `resetTrialProject` generates a fresh unique `projectEpoch` and `projectId` (`proj_ai_product_launch_15s_<epoch>`), and every `batchId`/`takeId` embeds `projectEpoch`. Pre-reset `(batchId, takeId)` references cannot collide with post-reset replacement batches even if they reach the same revision number.
3. **Monotonic Revision & Serialization:** `revision` is a positive integer starting at `1` and incremented by `+1` on every committed mutation (`dispatchBatch`, `promoteTake`, `setGradePreset`).
   - `src/worker.ts` serializes all state transitions through an in-process async mutex around read → validate → mutate → `orca.storage.set` → `orca.panels.post`.
   - `src/mcp-server.mjs` serializes cross-process state transitions through an atomic POSIX `wx` lockfile (`<OVS_STATE_FILE>.lock`) with stale-lock recovery around read → validate → mutate → atomic `tmp` + `rename`.
4. **Optimistic Concurrency (`expectedRevision`) & Idempotency:**
   - `promoteTake` and `setGradePreset` MUST include `expectedRevision: number` (and optionally `expectedProjectId`).
   - If `expectedRevision !== state.revision`, the mutation MUST be rejected with error code `"conflict"` (no partial write) and report both `expectedRevision` and `actualRevision`.
   - Promoting a `candidate_take` whose `status === "promoted"` or `promotedClipId !== null` MUST be rejected with `code: "conflict"` and `reason: "take_already_promoted"` — never duplicating clips or overwriting provenance.
5. **Strict Live Bridge Take Validation:** `validateRemoteTakes` in the shared `src/bridge-core.mjs` core (reused by both `src/worker.ts` and `src/mcp-server.mjs` with zero duplicated logic) strictly validates every field of remote live-bridge takes before committing; malformed payloads (e.g. HTTP 200 `{ takes: [{}] }`) are rejected and fall back safely to Standalone Trial Mode instead of persisting broken candidates.
6. **Explicit Entity Separation (`candidate_take` vs `saved_clip`):**
   - **`candidate_take`** (`entityKind: "candidate_take"`): Unadopted AI generation output inside a `GenerationBatch`, uniquely identified by `(batchId, takeId)`. Cannot be exported as timeline media until promoted.
   - **`saved_clip`** (`entityKind: "saved_clip"`): Committed timeline clip inside a `TimelineTrack`, uniquely identified by `(trackId, clipId)`. When created from a take promotion, it retains provenance (`sourceBatchId`, `sourceTakeId`, `model`), while the originating `candidate_take` transitions to `status: "promoted"` with `promotedClipId`.
   - Who may apply choices: Either the human user in the Orca sidebar panel (`trusted-worker`) or an authorized Orca bot via the `video-studio` MCP server, both strictly gated by `expectedRevision`.

### 3.2 Canonical JSON Example (`ovs.bridge.v1`)

```json
{
  "schemaVersion": "ovs.bridge.v1",
  "projectId": "proj_ai_product_launch_15s",
  "projectName": "AI Product Launch 15s",
  "fps": 24,
  "revision": 3,
  "activeGradePreset": "kodak_2383",
  "bridge": {
    "mode": "standalone",
    "workbenchUrl": "http://127.0.0.1:4173",
    "reachable": false,
    "lastCheckedAt": 1764517200000,
    "note": "Standalone trial mode (enableLiveBridge=false)"
  },
  "tracks": [
    {
      "trackId": "V1",
      "name": "V1 Main",
      "kind": "Video",
      "clips": [
        {
          "entityKind": "saved_clip",
          "clipId": "clip_v1_hero_01",
          "trackId": "V1",
          "name": "Hero Product Reveal",
          "startSec": 0,
          "durationSec": 5,
          "gradePreset": "kodak_2383",
          "lutIntensity": 0.85
        },
        {
          "entityKind": "saved_clip",
          "clipId": "clip_v1_take_b1_veo",
          "trackId": "V1",
          "name": "Veo: Macro titanium lens flare",
          "startSec": 5,
          "durationSec": 4,
          "sourceBatchId": "batch_001",
          "sourceTakeId": "take_batch_001_veo",
          "model": "veo",
          "gradePreset": "kodak_2383",
          "lutIntensity": 0.85
        }
      ]
    },
    {
      "trackId": "V2",
      "name": "V2 Candidates",
      "kind": "Video",
      "clips": []
    },
    {
      "trackId": "A1",
      "name": "A1 Audio",
      "kind": "Audio",
      "clips": [
        {
          "entityKind": "saved_clip",
          "clipId": "clip_a1_bed_01",
          "trackId": "A1",
          "name": "Synth Pulse Bed",
          "startSec": 0,
          "durationSec": 15,
          "gradePreset": "rec709",
          "lutIntensity": 1
        }
      ]
    },
    {
      "trackId": "S1",
      "name": "S1 Subtitles",
      "kind": "Subtitle",
      "clips": [
        {
          "entityKind": "saved_clip",
          "clipId": "clip_s1_cta_01",
          "trackId": "S1",
          "name": "CTA: Built in Orca",
          "startSec": 11,
          "durationSec": 4,
          "gradePreset": "rec709",
          "lutIntensity": 1
        }
      ]
    }
  ],
  "batches": [
    {
      "batchId": "batch_001",
      "prompt": "Macro titanium lens flare orbiting a sleek wearable camera",
      "models": ["veo", "kling", "runway"],
      "createdAt": 1764517150000,
      "mode": "standalone",
      "takes": [
        {
          "entityKind": "candidate_take",
          "batchId": "batch_001",
          "takeId": "take_batch_001_veo",
          "model": "veo",
          "prompt": "Macro titanium lens flare orbiting a sleek wearable camera",
          "status": "promoted",
          "durationSec": 4,
          "score": 94,
          "latencyMs": 3120,
          "seed": 48291,
          "previewSummary": "Veo cinematic dolly-in, high specular fidelity",
          "promotedClipId": "clip_v1_take_b1_veo"
        },
        {
          "entityKind": "candidate_take",
          "batchId": "batch_001",
          "takeId": "take_batch_001_kling",
          "model": "kling",
          "prompt": "Macro titanium lens flare orbiting a sleek wearable camera",
          "status": "ready",
          "durationSec": 4,
          "score": 91,
          "latencyMs": 2740,
          "seed": 77104,
          "previewSummary": "Kling dynamic orbit, crisp rim lighting"
        }
      ]
    }
  ],
  "updatedAt": 1764517200000
}
```

### 3.3 Operation Contracts

| Operation | Panel/Worker RPC | MCP Tool | Optimistic Concurrency |
| --- | --- | --- | --- |
| Read state | `studio.getState` | `ovs_get_project_state` | Read-only |
| Dispatch AI batch | `studio.dispatchBatch` | `ovs_dispatch_ai_batch` | Increments `revision` |
| Promote candidate take to timeline | `studio.promoteTake` | `ovs_promote_take_to_timeline` | Requires `expectedRevision` (`conflict` on mismatch) |
| Apply LUT / grade preset | `studio.setGradePreset` | `ovs_apply_lut_or_grade` | Requires `expectedRevision` (`conflict` on mismatch) |
| Export OTIO v0.16+ summary | `studio.exportOtioSummary` | `ovs_export_otio_summary` | Read-only snapshot |
| Reset trial project | `studio.resetTrialProject` | *(worker + palette command)* | Resets to clean `revision: 1` |

---

## 4. Scope Ledger (OVS-8)

| # | Item (observable behaviour / artifact) | Source | Verdict |
| --- | --- | --- | --- |
| 1 | Gate 1 English design doc with dual-mode architecture, frozen `ovs.bridge.v1` JSON contract, `orca-video-studio` validate note, and scope ledger | OVS-8 Deliverable 1 / Gate 1 | done |
| 2 | `orca-plugin.json` upgraded to `engines.orca >=1.4.276`, `trusted-worker`, minimal capabilities (`storage:own`, `settings:own`), panel, commands, settings (`workbenchUrl`, `defaultFps`, `preferredModels`, `enableLiveBridge`), and `contributes.mcpServers` (`video-studio`) | OVS-8 Deliverable 2 | done |
| 3 | `src/bridge-contract.ts` & `src/protocol.ts` implementing typed `ovs.bridge.v1` contract, `candidate_take` vs `saved_clip`, `expectedRevision` guard, pure reducers, and OTIO v0.16+ JSON builder | OVS-8 Deliverable 2 | done |
| 4 | `src/worker.ts` implementing all 6 `studio.*` RPC handlers, palette commands, `orca.storage` persistence, `studio.stateChanged` broadcast, and optional loopback Live Bridge proxy with graceful Standalone fallback | OVS-8 Deliverable 3 | done |
| 5 | `src/panel.tsx` Orca `components` sidebar UI (zero hooks/DOM/network): Header + badges/Reset, Section 1 Multi-Model Batch ("快速抽卡") with model toggles & promote buttons, Section 2 Timeline & LUT Snapshot (`V1`/`V2`/`A1`/`S1` + 4 LUT presets), Section 3 OTIO Export Preview | OVS-8 Deliverable 4 | done |
| 6 | `src/mcp-server.mjs` zero-dep Node stdio MCP JSON-RPC 2.0 server exposing all 5 `ovs_*` tools with atomic JSON persistence and `expectedRevision` conflict enforcement | OVS-8 Deliverable 5 | done |
| 7 | Full test & check coverage: `src/worker.test.ts`, `src/panel.test.tsx`, `src/panel.check.ts` (`fresh`, `with_batch`, `graded`), and stdio MCP integration test (`src/mcp-server.test.mjs`) including stale `expectedRevision` conflict case | OVS-8 Deliverable 5 & 6 | done |
| 8 | All 6 verification commands pass on `macbook-pro-m1` (`types`, `tsc`, `validate`, `test`, `check`, `inspect`), clean pathspec commit on `feat/ovs-8-orca-plugin-mvp`, pushed to `origin`, Draft PR opened against `main` | OVS-8 Deliverable 6 / Stop Condition | done |
