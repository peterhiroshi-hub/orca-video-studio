# Orca Video Studio Plugin

Open-source Orca plugin shell for AI video production (`ovs.bridge.v1`), combining:

- **Sidebar Components Panel (`src/panel.tsx`)** — Sandboxed Orca `components` cockpit with multi-model AI shot batching (`Veo`, `Kling`, `Runway`, `Flux`, `ComfyUI`), `candidate_take` → `saved_clip` promotion, `V1`/`V2`/`A1`/`S1` timeline & 3D LUT controls (`Rec.709`, `Teal & Orange`, `Film Kodak 2383`, `B&W Contrast`), and OpenTimelineIO (`OTIO v0.16.0`) export preview.
- **Shared Pure Contract (`src/bridge-core.mjs`, `src/bridge-contract.ts`)** — Single zero-dependency reducer & validator module reused directly by the worker, sidebar panel, and stdio MCP server (zero duplicated domain logic), enforcing `expectedRevision`, `take_already_promoted`, strict remote take validation, and per-reset `projectEpoch` isolation.
- **Trusted Worker (`src/worker.ts`)** — Serializes mutations via an async mutex, persists project state to `orca.storage`, reads plugin settings (`workbenchUrl`, `enableLiveBridge`, `defaultFps`, `preferredModels`), broadcasts `studio.stateChanged` to open panels, and optionally proxies batches to a local loopback `video-studio-core` workbench with strict payload validation and graceful Standalone Trial fallback.
- **Zero-Dependency Stdio MCP Server (`src/mcp-server.mjs`)** — Registered via `contributes.mcpServers` (`video-studio`), exposing 5 JSON-RPC 2.0 tools (`ovs_get_project_state`, `ovs_dispatch_ai_batch`, `ovs_promote_take_to_timeline`, `ovs_apply_lut_or_grade`, `ovs_export_otio_summary`) protected by an inter-process exclusive lockfile and atomic JSON persistence.

See [`docs/design-ovs-8-orca-plugin.md`](docs/design-ovs-8-orca-plugin.md) for the architecture and frozen `ovs.bridge.v1` contract.

## Verify Locally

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
