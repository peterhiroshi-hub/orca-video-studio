# Gate 1 Design Note & Scope Ledger — OVS-20 Plugin Assembly + Pluggable `AgentHostAdapter`

- **Repository:** `peterhiroshi-hub/orca-video-studio`
- **Branch:** `feat/ovs-20-all-in-one-host-adapter` (from `origin/main` `c6f6555544f7b0b85f340665c410f64f6526d17c`)
- **Pinned Core Source:** `IcestoneTech/video-studio-core` @ `8cac2bf7f4fa843f5fce3602a9cc872c8f15167b`
- **Authoritative Spec:** `PRD-OVS-20 v2.1` (§4.1–§4.7, Oracles `#1`–`#20`) & `orca-plugin-authoring` compliance
- **Hard Manifest Guard:** Preserve `"id": "video-studio"`, primary panel `"id": "video-studio"`, and MCP `SERVER_INFO.name = "video-studio"` (zero `orca-` reserved prefix).

---

## 1. Architecture & Layer Separation (Oracle `#20`)

1. **Platform-Agnostic Outer Host Contract (`src/adapters/host-bridge.ts`)**
   - Exports `AgentHostAdapter` and type alias `StudioHostBridge = AgentHostAdapter` across all 6 capability domains (`sessionStorage`, `panelMessaging`, `botDirectory`, `commandInvocation`, `fileOpenSave`, `presenceTransport`), plus `HostBridgeEnvelope` and `BotPresenceState` types compatible with `@ovs/core-schema`.
   - Zero `orca.*` globals and zero `node:*` imports.

2. **Exclusive Orca Host Adapter (`src/adapters/orca-host-adapter.ts`)**
   - The single module in the plugin permitted to call `orca.*` runtime APIs (`orca.document.session`, `orca.plugin.request`, `orca.panels.handle`, `orca.files`, `orca.on('theme', ...)`, `orca.commands`).
   - Provides `createOrcaHostAdapter` (isolated customEditor frame) and `createOrcaWorkerHostAdapter` (trusted-worker panel handler delegation).
   - `src/editor/**`, `src/bridge-core.mjs`, `src/mcp-server.mjs`, and `skills/**` contain zero direct `orca.` global references, enforced by an automated static boundary test.

3. **Full Reference `GenericMcpHostAdapter` (`src/adapters/generic-mcp-host-adapter.ts` + `src/adapters/generic-mcp-node-storage.mjs`)**
   - Browser-safe core implementing all 6 `AgentHostAdapter` domains via pluggable MCP/HTTP JSON-RPC request dispatchers and in-memory or injected session storage.
   - Companion Node `.mjs` helper providing real `.ovs.json` file-backed `sessionStorage` with atomic write, revision guard, and `fs.watch` external change notifications without leaking `node:*` into browser bundles.

---

## 2. Offline All-in-One `@ovs/workbench-ui` Assembly (`8cac2bf7`)

1. Update `scripts/sync-workbench-ui.mjs` to bundle `@ovs/workbench-ui` and `@ovs/core-schema` strictly from verified `8cac2bf7f4fa843f5fce3602a9cc872c8f15167b`, keeping every single vendor chunk comfortably below `1,048,576` bytes (`<= 512 KiB` budget) with zero `node:*` imports, zero `eval`/`new Function`, zero external network URLs, and zero CSS `@import`.
2. Record exact `sourceCommit` / `pinnedCommit`, byte sizes, and SHA-256 checksums for every vendored file in `src/editor/vendor/provenance.json`, verified in CI.
3. Update `src/editor/main.ts`, `src/editor/index.ts`, `src/editor/host-adapter.ts`, and `src/editor/sync.ts`:
   - Mount the All-in-One Bots-Driven Workbench (`0` 3-stage tabs, single-row top bar `<= 56px`, `<= 6` controls, `zh-CN` default, `0` banned jargon tokens, `<MultiBotCursorLayer />`, Before/Bot `[分屏对比]`, collapsed `Pro 检查器（Bots 托管中）`).
   - Wire `Orca Bots` popover (`probeOrcaHost()` returns `status: "ready"` inside Orca via `AgentHostAdapter`) and `GitHub` popover (`runGitHubAction` / `inspectGitHubBinding` via `AgentHostAdapter.panelMessaging.request(...)` -> `trusted-worker`).
   - Preserve PR #4 Round 1 defensive malformed-`1.0.0` validation and add lossless bidirectional sync + 3-way entity-ID merge for `botPresence`, `botActions`, `pendingBotPatches`, `orcaConnection`, and `githubBinding`.

---

## 3. MCP Tools (`ovs_apply_bot_patch` & `ovs_github_sync_action`), Trusted Worker & 5 Skills

1. **`ovs_apply_bot_patch` / `studio.apply_bot_patch`**:
   - Validates `BotDrivenParameterPatch` (`gradeParams`, `audioMixParams`, `timelineEdits`: `replace_clip`, `trim_clip`, `snap_to_beats`, `upsert_subtitle`, `apply_ae_template`).
   - Enforces `expectedRevision` (`REVISION_CONFLICT`) and blocks `actor: "orca-plugin"` direct `commit` or `patch.mode: "human_confirmed_apply"` (`UNAUTHORIZED_APPLY`, `committed: false`).
2. **`ovs_github_sync_action` / `studio.github_sync_action`** (`src/github-sync.mjs`):
   - Ports the exact QA-approved `video-studio-core` @ `8cac2bf7` security engine (`shell: false`, `--`, isolated Git/GH env, mandatory `-c` overrides, `--no-gpg-sign --no-verify`, strict default-deny repo-local `.git/config` allowlist, single-value canonical `https://github.com/<owner>/<repo>[.git]` allowlist, `allowNetworkPush = false` default, `.git`/`.gitattributes`/`.git/info/attributes` symlink/driver checks, `lstatSync`/`O_NOFOLLOW` `.gitignore` guard, `> 5 MiB` `MEDIA_BINARY_TOO_LARGE` auto-unstage, `redactSensitiveText`, deterministic `auth_required` without collecting plaintext tokens).
3. **5 Workflow Skills (`skills/*/SKILL.md`)**:
   - Update all 5 skills (`ovs-asset-consistency`, `ovs-audio-voice-lock`, `ovs-av-sync-cut`, `ovs-commercial-pipeline`, `ovs-brand-video-clone`) to align with the All-in-One workbench, `botPresence` / `botActions` live cursor updates, `ovs_apply_bot_patch`, `ovs_github_sync_action`, and plugin key `video-studio`, with zero drift verified by `src/skills-contract.test.mjs`.

---

## 4. Scope Ledger

| # | Observable Deliverable / Acceptance Gate | Source | Verdict |
| --- | --- | --- | --- |
| 1 | `src/adapters/host-bridge.ts` (`AgentHostAdapter` / `StudioHostBridge` 6 domains) | PRD §4.7.1, Oracle #20 | verified |
| 2 | `src/adapters/orca-host-adapter.ts` exclusive `orca.*` adapter | PRD §4.7.1, Oracle #20 | verified |
| 3 | `src/adapters/generic-mcp-host-adapter.ts` + Node `.ovs.json` storage driver | PRD §4.7.1, Oracle #20 | verified |
| 4 | Shared contract test suite (`OrcaHostAdapter` + `GenericMcpHostAdapter`) + 0 `orca.` static boundary test | Oracle #20 | verified |
| 5 | Re-bundled offline `@ovs/workbench-ui` from `8cac2bf7` (`<= 1 MiB`/file, SHA-256 provenance) | PRD §4.1–§4.6 | verified |
| 6 | All-in-One `customEditor` integration + lossless `.ovs.json` sync (`botPresence`/`botActions`/`orcaConnection`/`githubBinding`) + PR #4 R1 hardening | Oracles #1–#3, #6–#12, #16–#17 | verified |
| 7 | `ovs_apply_bot_patch` & hardened `ovs_github_sync_action` in `bridge-core`, `mcp-server`, `worker` + adversarial security tests | Oracles #4–#5, #13–#15 | verified |
| 8 | 5 workflow skills synced with All-in-One + 13 MCP tools zero-drift test | PRD §4.1–§4.4 | verified |
| 9 | M1 `orca plugin validate`/`types`/`test`/`check`/`inspect` + `tsc` + offline Chromium proof (3 screenshots) | M1 Hard Gates | verified |
| 10 | PR #6 opened on `feat/ovs-20-all-in-one-host-adapter`, CI green, `install --json` returns `approval_required` (not `plugin_blocked`) | Release Gate | in_progress |
