# Orca Video Studio Plugin

Open-source Orca plugin shell for AI video production (`ovs.bridge.v1`), combining:

- **Sidebar Components Panel (`src/panel.tsx`)** — Sandboxed Orca `components` cockpit with multi-model AI shot batching (`Veo`, `Kling`, `Runway`, `Flux`, `ComfyUI`), `candidate_take` → `saved_clip` promotion, `V1`/`V2`/`A1`/`S1` timeline & 3D LUT controls (`Rec.709`, `Teal & Orange`, `Film Kodak 2383`, `B&W Contrast`), and OpenTimelineIO (`OTIO v0.16.0`) export preview.
- **Trusted Worker (`src/worker.ts`)** — Persists project state to `orca.storage`, reads plugin settings (`workbenchUrl`, `enableLiveBridge`, `defaultFps`, `preferredModels`), enforces `expectedRevision` optimistic concurrency, broadcasts `studio.stateChanged` to open panels, and optionally proxies batches to a local loopback `video-studio-core` workbench with graceful Standalone Trial fallback.
- **Zero-Dependency Stdio MCP Server (`src/mcp-server.mjs`)** — Registered via `contributes.mcpServers` (`video-studio`), exposing 5 JSON-RPC 2.0 tools (`ovs_get_project_state`, `ovs_dispatch_ai_batch`, `ovs_promote_take_to_timeline`, `ovs_apply_lut_or_grade`, `ovs_export_otio_summary`) backed by atomic JSON persistence.

See [`docs/design-ovs-8-orca-plugin.md`](docs/design-ovs-8-orca-plugin.md) for the architecture and frozen `ovs.bridge.v1` contract.

## Verify Locally

```sh
orca plugin types . --json
npx tsc -p .
orca plugin validate . --json
orca plugin test . --json
node --test src/mcp-server.test.mjs
orca plugin check . --json
orca plugin inspect . --json
```
