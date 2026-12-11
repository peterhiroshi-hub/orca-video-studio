# Orca Video Studio Plugin

Open-source Orca plugin shell for AI video production (`ovs.bridge.v1`), combining:

- **Sidebar Components Panel (`src/panel.tsx`)** — Sandboxed Orca `components` cockpit with multi-model AI shot batching (`Veo`, `Kling`, `Runway`, `Flux`, `ComfyUI`), `candidate_take` → `saved_clip` promotion, `V1`/`V2`/`A1`/`S1` timeline & 3D LUT controls (`Rec.709`, `Teal & Orange`, `Film Kodak 2383`, `B&W Contrast`), and OpenTimelineIO (`OTIO v0.16.0`) export preview.
- **Shared Pure Contract (`src/bridge-core.mjs`, `src/bridge-contract.ts`)** — Single zero-dependency reducer & validator module reused directly by the worker, sidebar panel, and stdio MCP server (zero duplicated domain logic), aligned 100% with `video-studio-core` `ovs.bridge.v1` (`coreSchemaVersion: "1.0.0"`), enforcing `UNAUTHORIZED_APPLY` (forbidding direct `commit` from `orca-plugin`), `REVISION_CONFLICT` (`currentRevision`), `ANCHOR_KIND_MISMATCH`, safe-integer revisions (`< Number.MAX_SAFE_INTEGER`), normalized `[0, 1]` take scores, and per-reset `projectEpoch` isolation.
- **Trusted Worker (`src/worker.ts`, `src/live-bridge.mjs`)** — Serializes mutations via an async mutex, persists project state to `orca.storage`, reads plugin settings (`workbenchUrl` defaulting to `http://127.0.0.1:5178`, `enableLiveBridge`, `defaultFps`, `preferredModels`), exposes `studio.get_state`, `studio.get_selection`, `studio.propose_generation`, `studio.promote_take`, `studio.update_grade`, and `studio.export_plan`, broadcasts `studio.stateChanged` to open panels, and proxies `/api/bridge/v1/*` to a local loopback `video-studio-core` workbench while propagating HTTP 400/403/409/422 errors without silent fallback.
- **Zero-Dependency Stdio MCP Server (`src/mcp-server.mjs`)** — Registered via `contributes.mcpServers` (`video-studio`), exposing 6 JSON-RPC 2.0 tools (`ovs_get_state`, `ovs_get_selection`, `ovs_propose_generation`, `ovs_promote_take`, `ovs_update_grade`, `ovs_export_plan`) defaulting to `actor: "orca-plugin"` and `applyMode: "propose_only"`, supporting loopback-guarded `/api/bridge/v1/*` live proxying and inter-process atomic file-locked standalone persistence.

See [`docs/ovs-7-bridge-v1-alignment.md`](docs/ovs-7-bridge-v1-alignment.md) and [`docs/design-ovs-8-orca-plugin.md`](docs/design-ovs-8-orca-plugin.md) for the architecture and frozen `ovs.bridge.v1` contract.

## Verify Locally

Portable plugin tests run without `node_modules` on Node.js 22 or later. Node.js 20 lacks `--experimental-strip-types`.

> **Note (Orca `1.4.283` bundle inspection hygiene):** Orca `1.4.283` does not honor `.orcaignore` during `orca plugin inspect`, and rejects any symlink inside the plugin folder (including `node_modules/.bin/tsc`). Install pinned TypeScript only for the type-check step (or into a temporary `--prefix`), then ensure `node_modules/` is absent before running `orca plugin inspect`.

```sh
orca plugin types . --json
npm ci --ignore-scripts --prefer-offline
./node_modules/.bin/tsc -p .
rm -rf node_modules

orca plugin validate . --json
orca plugin test . --json
node --test src/mcp-server.test.mjs
orca plugin check . --json
orca plugin inspect . --json
```
