# Design Note — OVS-25 Stage 2 (Plugin): Sidebar Section 2 Pure Config Team Provisioning Wizard (`TeamProvisioningAdapter`), Vendor Sync & `#654` P2 Hardening

## 1. Objective & Authoritative Specification

OVS-25 Stage 2 (`peterhiroshi-hub/orca-video-studio`) implements **`Orca-Video-Studio-Standard-PRD-v1.5.md` Modules `4.11`, `5.1.3`, `TC-38`–`TC-41`, and Appendix `6.6`** branched cleanly from `origin/main` (`8cc1a8bbd66333facdb5d9c13745b11112db37e6`).

It delivers:
1. **Offline Vendor Sync (`eb211af5d9947ff3c0dde619d7c34da786564b94`)**: Re-bundles all 8 offline chunks under `src/editor/vendor/` from verified `IcestoneTech/video-studio-core@eb211af5d9947ff3c0dde619d7c34da786564b94`, updates `src/editor/vendor/provenance.json`, `scripts/sync-workbench-ui.mjs`, `src/editor/vendor-types.d.ts`, `src/editor/sync.test.ts`, and `.github/workflows/ci.yml` (`EXPECTED_CORE_SHA`) while preserving `< 512 KiB` per chunk (`< 1 MiB` hard limit), `0` stray `.d.ts` files inside `src/editor/vendor/`, `0` external URLs, `0` `eval`/`new Function`, and `0` `node:*` imports.
2. **`#654` Plugin P2 Hardening (`src/dual-carrier-runtime.mjs`)**:
   - Replaces legacy CLI bot ref filtering with strict `sanitizeSafeCliBotRef` / `assertSafeCliBotRef` rejecting `/`, `\`, `..`, leading `-`, ASCII control characters, and shell metacharacters with structured `TeamProvisioningError` (`statusCode: 400`, `code: 'INVALID_CLI_BOT_REF'`).
   - Updates `authorizeStudioBot()` to resolve human-readable `displayName` (from caller input, `studio-bots.json` metadata, discovery cache, or read-only `~/.orca/bots/` `bot.json` index) so `messageZh` always displays `displayName` instead of raw UUID `botId`.
3. **Dual-Mode `TeamProvisioningAdapter` + Worker RPCs (`src/dual-carrier-runtime.mjs`, `src/worker.ts`, `src/protocol.ts`)**:
   - Exports all 3 PRD v1.5 preset video team templates (`ai-ad-4bot-crew`, `short-form-2bot-duo`, `brand-polish-3bot-trio`) and `createTeamProvisioningAdapter(...)`.
   - **Mode A (`native_host_cli`)**: Auto-detects native `orca bot group --help` / injected `nativeGroupApi` (`<= 500ms`, `shell: false`, `SIGKILL`, cached).
   - **Mode B (`safe_bridge_guided`)**: Runs out-of-the-box on Orca `>= 1.4.283` using strictly official public CLI (`orca bot list --json`, `orca bot tools` / `add`, `orca bot create --offer`, `shell: false`) with ZERO private SQLite access and ZERO silent writes to `~/.orca/bots/`.
   - Exposes 5 typed worker RPCs strictly through `AgentHostAdapter` (`studio.team.detectMode`, `studio.team.listGroups`, `studio.team.importGroup`, `studio.team.provisionTemplate`, `studio.team.refreshProvisioning`), atomically updating `studio-bots.json` & `active-session.json` with `lstatSync` + `O_NOFOLLOW` + canonical `~/.orca/video-studio` containment + credential guard.
4. **Sidebar Section 2 Pure Config + Display Wizard (`src/panel.tsx`) — Strict `TC-41` Compliance**:
   - Adds **「引入已有 Orca Group」** and **「从模板创建团队」** triggers and expandable 2-tab Config + Display wizard strictly inside Sidebar Section 2 (`Orca Group、3 信号可联动 Bots 与策略配置`).
   - Preserves `0` embedded Bot chat panels / prompt inputs in both `src/panel.tsx` and `customEditor` (`carrierMode: "orca-plugin"`, `embedBotChat: false`), `0` direct `orca.` globals outside `src/adapters/orca-host-adapter.ts` / `src/adapters/orca-worker-workspace-bridge.ts`, and `0` raw UUID / internal ID leaks in rendered labels or `messageZh`.

## 2. Security Iron Rules & Hard Redlines

- **Manifest & Limits**: Preserve `"id": "video-studio"`, `"workspace:read"`, `"workspace:write"`, `<= 2,000` files, `<= 50 MiB` total, `< 1 MiB` per file.
- **Zero Orca Private SQLite Access**: No SQLite drivers or `.db`/`.sqlite` reads/writes anywhere in the repository.
- **Zero Silent `~/.orca/bots/` Writes**: Missing bots are requested strictly via official `orca bot create --offer` (`shell: false`).
- **Strict Input & State Guards**: `sanitizeSafeCliBotRef` rejects `/`, `\`, `..`, leading `-`, control chars, shell metachars (`400 INVALID_CLI_BOT_REF`); `writeJsonAtomic` enforces `lstatSync` + `O_NOFOLLOW` + canonical directory checks + credential guard before writing `studio-bots.json` or `active-session.json`.
- **Host Boundary**: `0` direct `orca.` globals outside `src/adapters/orca-host-adapter.ts` and `src/adapters/orca-worker-workspace-bridge.ts`.

## 3. Scope Ledger

| # | Behavior / Requirement | Source | Verdict |
| --- | --- | --- | --- |
| 1 | Sync all 8 offline vendor chunks from `IcestoneTech/video-studio-core@eb211af5d9947ff3c0dde619d7c34da786564b94`, update `provenance.json`, `sync-workbench-ui.mjs`, `vendor-types.d.ts`, `sync.test.ts`, and CI `EXPECTED_CORE_SHA` | Step 1 | done |
| 2 | `#654` P2 hardening: `authorizeStudioBot()` uses human-readable `displayName` in `messageZh`; `sanitizeSafeCliBotRef` strictly rejects `/`, `\`, `..`, leading `-`, control & shell metachars with `400 INVALID_CLI_BOT_REF` | Step 2, TC-41 | done |
| 3 | Dual-mode `TeamProvisioningAdapter` (`native_host_cli` + `safe_bridge_guided`), 3 PRD v1.5 preset templates, idempotent `--offer` dedupe, partial-decline retry, MCP attach, atomic state writes with credential guard, 0 SQLite, 0 `~/.orca/bots/` writes | Step 2, TC-38–TC-40 | done |
| 4 | 5 worker RPC handlers (`studio.team.detectMode`, `studio.team.listGroups`, `studio.team.importGroup`, `studio.team.provisionTemplate`, `studio.team.refreshProvisioning`) via `AgentHostAdapter` + `src/protocol.ts` | Step 2 | done |
| 5 | Sidebar Section 2 expandable 2-tab pure Config + Display wizard (`引入已有 Orca Group` & `从模板创建团队`), Mode A/B badge, 3-signal readiness, Default Lead, `--offer` approval tracker, Mode B guided setup copy, `前往 Orca 原生 Group 开工`, 0 embedded chat, 0 raw UUID leaks | Step 3, TC-41 | done |
| 6 | Full M1 gates (`tsc`, `node --test`, `orca plugin validate/test/check/inspect`), offline Chromium 2 screenshots (`externalRequests = 0`, `consoleErrors = 0`, `pageErrors = 0`, `embeddedChatCount = 0`, `rawUuidLeaks = []`), clean PR to `main` & green CI | Step 4 | done |
