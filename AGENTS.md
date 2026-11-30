# AGENTS.md — Orca Video Studio Plugin

## Execution & Delivery Contract
- Follow `/peter-delivery`, `/peter-delivery-orca`, and Orca `orca-plugin-authoring` constraints (<= 2,000 files, <= 50 MiB total, <= 1 MiB per transpiled file, sandboxed UI without external network).
- Keep this repository strictly focused on the open-source Orca plugin shell, `contributes.mcpServers` Timeline/Node MCP bridge, and lightweight preview panels/editors. Core NLE/WebGPU engine and commercial billing belong in `IcestoneTech/video-studio-core`.
- Primary execution host: `macbook-pro-m1` via `~/.orca/bots/_shared/remote-worker.sh --target macbook-pro-m1 --repo orca-video-studio --base-branch origin/main`.
