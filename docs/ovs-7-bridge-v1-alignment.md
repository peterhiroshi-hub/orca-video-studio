# OVS-7 Round 1 Contract Alignment (`ovs.bridge.v1`)

## 1. Objective & Canonical Reference

Align `peterhiroshi-hub/orca-video-studio` 100% with the frozen `ovs.bridge.v1` contract in `IcestoneTech/video-studio-core` (`packages/core-schema/src/bridge.ts`, `coreSchemaVersion: "1.0.0"`) and resolve all 6 QA Round 1 P0/P1 findings plus the P2 safe-revision boundary.

## 2. Scope Ledger

| # | Finding | Behavior Visible to Caller / User | Source | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Finding #5 [P0 Guardrail Bypass] | Any request with `actor: "orca-plugin"` and `applyMode: "commit"` on `propose_generation`, `promote_take`, or `update_grade` is rejected immediately with `{ ok: false, code: "UNAUTHORIZED_APPLY", committed: false, message }`. Never mutates `saved_clip` / `V1`, never marks takes promoted, never bumps `revision`, and never persists state. Default `actor` is `"orca-plugin"` and default `applyMode` is `"propose_only"` (non-mutating proposal response `{ ok: true, committed: false, proposal, state }`). Only explicit `"human-workbench"` + `"commit"` commits mutations. | QA R1 Finding #5; `bridge.ts` | done |
| 2 | Finding #6 [P1 Error Code Alignment] | All bridge errors use strictly `BridgeErrorCodeSchema`: `"REVISION_CONFLICT"` (with `currentRevision`), `"ANCHOR_KIND_MISMATCH"` (duplicate promotion of `promoted`/`discarded` take, `take-candidates` or invalid anchor kind), `"UNAUTHORIZED_APPLY"` (with `committed: false`), `"INVARIANT_VIOLATION"`, and `"UNSUPPORTED_PROTOCOL_VERSION"`. Legacy `"conflict"` / `"stale_revision"` / `actualRevision` removed. | QA R1 Finding #6; `BridgeErrorCodeSchema` | done |
| 3 | Finding #7 [P1 Operation Name Alignment] | MCP tools renamed to `ovs_get_state`, `ovs_get_selection`, `ovs_propose_generation`, `ovs_promote_take`, `ovs_update_grade`, `ovs_export_plan`. Worker RPC methods renamed to `studio.get_state`, `studio.get_selection`, `studio.propose_generation`, `studio.promote_take`, `studio.update_grade`, `studio.export_plan`. Existing commands (`studio.openSidebar`, `studio.resetTrialProject`, `studio.exportOtioSummary`) and `panel.tsx` updated cleanly. | QA R1 Finding #7; `OvsBridgeV1OperationSchema` | done |
| 4 | Finding #8 [P1 `CandidateTake.score` Normalization] | All generated and validated `CandidateTake.score` values are strictly normalized in `[0, 1]` (2–3 decimal places, e.g. `0.72`–`0.99`). Values outside `[0, 1]` (including legacy `[72, 99]`) are rejected with `INVARIANT_VIOLATION`. | QA R1 Finding #8; `OvsBridgeV1CandidateTakeSchema` | done |
| 5 | Finding #9 [P1 Complete `OvsBridgeV1State` Fields] | Emitted state includes all required `OvsBridgeV1StateSchema` fields: `coreSchemaVersion: "1.0.0"`, `playhead` (`RationalTime`), `selectionAnchor` (`saved_clip` \| `saved_range` \| `candidate_take` \| `null`), `activeTakes`, per-track `id`/`coreTrackId`/`clipIds`, per-clip `modelName`, per-batch `status`/`providers`/`targetTrackId`/`targetClipId`, and per-take `variantId`/`providerId`/`modelName`/`assetUri`. | QA R1 Finding #9; `OvsBridgeV1StateSchema` | done |
| 6 | Finding #10 [P1 Live Bridge Port & HTTP Routes + P2 Safe Revision Bound] | Default `workbenchUrl` changed to `http://127.0.0.1:5178`. Safe revision invariant enforced everywhere (`Number.isSafeInteger(rev) && rev >= 0 && rev < Number.MAX_SAFE_INTEGER`). Real loopback-guarded HTTP proxying implemented in both `src/worker.ts` and `src/mcp-server.mjs` for all 7 `/api/bridge/v1/*` routes (`health`, `state`, `selection`, `propose_generation`, `promote_take`, `update_grade`, `export_plan`), propagating HTTP 400/403/409/422 structured errors directly without silent standalone fallback. | QA R1 Finding #10 + P2; `SafeRevisionSchema` | done |

## 3. Actor x ApplyMode Matrix

| Actor | ApplyMode | Standalone / Local Reducer | Live Bridge Proxy |
| --- | --- | --- | --- |
| `orca-plugin` (default) | `propose_only` (default) | Validates inputs, returns `{ ok: true, committed: false, proposal, state }`, zero mutation/persist. | Proxies request to `/api/bridge/v1/*`; propagates structured errors. |
| `orca-plugin` | `commit` | Immediately rejects with `UNAUTHORIZED_APPLY` (`committed: false`), zero mutation/persist. | Proxies to live bridge (which returns HTTP 403 `UNAUTHORIZED_APPLY`) and propagates directly; never falls back to standalone. |
| `human-workbench` | `propose_only` | Validates inputs, returns `{ ok: true, committed: false, proposal, state }`, zero mutation/persist. | Proxies to `/api/bridge/v1/*`. |
| `human-workbench` | `commit` | Validates inputs/revision/anchor, commits state, bumps `revision` (`< Number.MAX_SAFE_INTEGER`), persists & broadcasts. | Proxies to `/api/bridge/v1/*`; propagates 400/403/409/422 directly. |

## 4. Operation & Route Mapping

| MCP Tool (`src/mcp-server.mjs`) | Worker RPC (`src/worker.ts`, `src/protocol.ts`) | Live Bridge HTTP Route (`127.0.0.1:5178`) |
| --- | --- | --- |
| `ovs_get_state` | `studio.get_state` | `GET /api/bridge/v1/state` (plus `GET /api/bridge/v1/health`) |
| `ovs_get_selection` | `studio.get_selection` | `GET /api/bridge/v1/selection` |
| `ovs_propose_generation` | `studio.propose_generation` | `POST /api/bridge/v1/propose_generation` |
| `ovs_promote_take` | `studio.promote_take` | `POST /api/bridge/v1/promote_take` |
| `ovs_update_grade` | `studio.update_grade` | `POST /api/bridge/v1/update_grade` |
| `ovs_export_plan` | `studio.export_plan` | `POST /api/bridge/v1/export_plan` |

## 5. Sandbox & Plugin Constraints

- `src/bridge-core.mjs` remains 100% pure with zero network or filesystem imports so `src/panel.tsx` (sandboxed `ui: "components"`) never pulls network primitives.
- `src/live-bridge.mjs` encapsulates loopback-only HTTP proxying (`127.0.0.1`, `localhost`, `[::1]`) and is imported exclusively by `src/worker.ts` and `src/mcp-server.mjs`.
- Repository stays strictly within Orca plugin budgets (<= 2,000 files, <= 50 MiB total, <= 1 MiB per file, zero symlinks).
