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

| Actor | ApplyMode | External Entrypoints (`src/mcp-server.mjs`, `src/worker.ts`, default `bridge-core.mjs`) | Trusted Internal Host (`bridge-core.mjs` with `{ trustedHostActor: "human-workbench" }`) |
| --- | --- | --- | --- |
| `orca-plugin` (hard-locked host default) | `propose_only` (default) | Validates inputs/revision/anchor, returns `{ ok: true, committed: false, proposal, state }`, zero mutation/persist; or proxies to `/api/bridge/v1/*` with `actor: "orca-plugin"`. | Same non-mutating proposal behavior. |
| `orca-plugin` | `commit` | Immediately rejects with `UNAUTHORIZED_APPLY` (`committed: false`), zero mutation/persist; live bridge 403 propagates directly with defense-in-depth local guard. | Rejected with `UNAUTHORIZED_APPLY` (`committed: false`). |
| `human-workbench` (or any `actor !== "orca-plugin"`) | `propose_only` or `commit` | **Immediately rejected BEFORE any live HTTP request or local state mutation** with `{ ok: false, code: "UNAUTHORIZED_APPLY", committed: false, message }`. Never forwarded to live workbench or `bridge-core.mjs`. | Allowed ONLY when internal trusted host passes explicit `{ trustedHostActor: "human-workbench" }` option (unforgeable via external JSON payload). |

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

## 6. OVS-7 Round 2 Security P1-1 & P2 Hardening Scope Ledger

| # | Item | Behavior Visible to Caller / User | Source | Verdict |
| --- | --- | --- | --- | --- |
| 1 | P1-1 MCP Actor Lock | `src/mcp-server.mjs` hard-locks host identity to `"orca-plugin"`. Any MCP tool call with explicit `actor !== "orca-plugin"` (including `"human-workbench"`) rejects immediately BEFORE any live-bridge HTTP request or local state mutation with `{ ok: false, code: "UNAUTHORIZED_APPLY", committed: false, message: 'MCP callers cannot impersonate actor "human-workbench"; host actor is locked to "orca-plugin".' }`. | OVS-7 R2 P1-1 | done |
| 2 | P1-1 Worker RPC Actor Lock | `src/worker.ts` hard-locks all plugin RPC handlers (`studio.get_state`, `studio.get_selection`, `studio.propose_generation`, `studio.promote_take`, `studio.update_grade`, `studio.export_plan`, `studio.resetTrialProject`) to `"orca-plugin"`. Any `actor !== "orca-plugin"` rejects immediately with `UNAUTHORIZED_APPLY` (`committed: false`) and is never forwarded over HTTP or into `bridge-core.mjs`. `applyMode === "commit"` under `"orca-plugin"` continues rejecting with `UNAUTHORIZED_APPLY` (`committed: false`). `src/panel.tsx` sends `actor: "orca-plugin"` + `applyMode: "propose_only"`. | OVS-7 R2 P1-1 | done |
| 3 | P1-1 Bridge Core Actor Guard | `src/bridge-core.mjs` (`proposeGenerationState`, `promoteTakeState`, `updateGradeState`, `buildExportPlan`) locks host actor to `"orca-plugin"` unless caller passes an internal out-of-band option `{ trustedHostActor: "human-workbench" }`. Any plain payload supplying `actor !== "orca-plugin"` rejects immediately with `UNAUTHORIZED_APPLY` (`committed: false`) and zero mutation to `V1`, grade, or `revision`. | OVS-7 R2 P1-1 | done |
| 4 | P2-1 `studio.resetTrialProject` Guard | `studio.resetTrialProject` RPC requires `{ confirmStandaloneReset: true }` and rejects any reset (both RPC and command) while linked to a live `core-linked` workbench with `UNAUTHORIZED_APPLY` (`committed: false`), preventing unprivileged or live-linked state wipes. | OVS-7 R2 P2-1 | done |
| 5 | P2-2 MCP Safe-Integer Schema Bounds | All `expectedRevision` integer properties in `src/mcp-server.mjs` `TOOLS` `inputSchema` declare `"minimum": 0` and `"maximum": 9007199254740991` (`Number.MAX_SAFE_INTEGER`) while retaining runtime `< Number.MAX_SAFE_INTEGER` validation. | OVS-7 R2 P2-2 | done |
| 6 | P2-3 Structured Live-Bridge Upstream Errors | `src/live-bridge.mjs` surfaces structured diagnostic errors (`{ ok: false, code: "UPSTREAM_ERROR" \| "INVARIANT_VIOLATION", committed: false, upstreamStatus, reason, message }`) on HTTP 5xx, unexpected HTTP errors, or malformed/non-JSON responses instead of silently falling back to standalone trial mode; standalone fallback occurs only when the live bridge is offline / network-unreachable / connection-refused. | OVS-7 R2 P2-3 | done |
