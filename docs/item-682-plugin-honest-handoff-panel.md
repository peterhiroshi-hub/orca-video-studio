# Item #682 (Plugin Stage 2) — Honest Bot Handoff, Fast M4 Paired Discovery, Minimalist Sidebar Section 2 & Vendor Sync

## 1. Scope & Architecture

This change aligns `peterhiroshi-hub/orca-video-studio` with pinned `IcestoneTech/video-studio-core` PR #20 HEAD (`5f052caeb5a9e3919c7d02f8705109caceea3f6b`):

1. **Byte-for-Byte Offline Vendor Sync (`5f052caeb5a9e3919c7d02f8705109caceea3f6b`)**:
   - Re-bundles all 8 offline chunks under `src/editor/vendor/` from read-only `IcestoneTech/video-studio-core@5f052caeb5a9e3919c7d02f8705109caceea3f6b` via `scripts/sync-workbench-ui.mjs`.
   - Updates `src/editor/vendor/provenance.json`, `scripts/sync-workbench-ui.mjs`, `src/editor/vendor-types.d.ts`, `src/editor/main.ts`, `src/editor/sync.test.ts`, and `.github/workflows/ci.yml` (`EXPECTED_CORE_SHA`).
   - Preserves strict plugin budgets (`<= 2,000` files, `<= 50 MiB` total, every single file `< 1 MiB`, `0` stray `.d.ts` files inside `src/editor/vendor/`, `0` external network URLs, `0` `eval`/`new Function`, `0` `node:*` imports).

2. **Honest Bot-Chat Handoff + M4 `< 400ms` Paired-Host Discovery (`src/dual-carrier-runtime.mjs`, `src/worker.ts`)**:
   - `proposeNewStudioBot` and `provisionTeamFromTemplate` NEVER spawn `orca bot create --offer` outside an interactive bot chat, NEVER hardcode fake success on CLI failure, NEVER return `"已在 Orca 中弹出"` when `cardPoppedInOrca !== true`, and NEVER produce false `declined_or_failed` (`已拒绝·可重试`) states.
   - Both return the structured honest handoff contract (`ok: true`, `mode: 'bot_chat_handoff'`, `cardPoppedInOrca: false`, `botPromptText`, `targetHintZh`, `offerCommands`) with natural Chinese prompts validated via `sanitizeSafeCliBotRef` / `assertSafeCliBotRef` (zero secrets, zero CLI flag jargon in `botPromptText`).
   - `parseBotListJson` parses `server?: { name?: string; on?: string }` into `hostLabel` (`server.name || server.on || '本机'`) and `isRemoteHost`.
   - Enhanced Signal 3 (`role_declaration`) matches BOTH local `~/.orca/bots/<slug>/SOUL.md` (with `lstatSync`/`realpathSync`/`O_NOFOLLOW`/`<= 64 KiB` guards) AND `name` / `displayName` / `specialty` / `purpose` / `description` against VideoStudio markers (`videostudio`, `video studio`, `orca video studio`, `video-studio-core`, `orca-video-studio`, `视频工作台`, `分镜`, `剪辑`, `调色`, `成片`).
   - Selective `orca bot tools` probing runs ONLY for bound or Signal 2/3 candidate bots with bounded concurrency `<= 3`, skipping 20+ unrelated bots so discovery completes in `< 400ms`.
   - Strictly preserves all `P1-P9-1` strict plain-object / own-property prototype / unknown-key / `groupName <= 128` RPC validations across all 5 `studio.team.*` Worker RPCs (`400 invalid_params`).

3. **Minimalist Zero-Jargon Sidebar Section 2 (`src/panel.tsx`)**:
   - Pure Config + Display sidebar (`0` embedded bot chat rooms, `0` legacy generation forms).
   - Zero occurrences of engineering jargon (`--offer`, `Mode A`, `Mode B`, `安全桥接`, `无 SQLite 直写`, `SQLite`, `~/.orca/bots/`, `safe_bridge_guided`, `native_host_cli`).
   - Displays VideoStudio-capable bots with clear host badge (`Mac mini` / `server.name` vs `本机`) and keeps unrelated bots collapsed by default.
   - Collapses custom member-name inputs by default inside `自定义成员名称 ▸`.
   - Streamlines template creation to 3 compact preset cards + role capsules, 1 primary button (`一键复制建队指令`) with honest non-green info banner + collapsed `展开指令` disclosure + compact status chips (`待在 Orca 中确认创建` / `已创建并绑定`, zero red `已拒绝·可重试` cards), and follow-up `已完成创建 · 刷新并绑定`.
   - Streamlines single-bot creation to `一键复制创建指令` with honest non-green info banner (strict `danger` tone when `ok === false`, never green fake-popup `"已在 Orca 中弹出"`).

## 2. Security & Plugin-Boundary Redlines

- Zero access-control bypasses; never forge `ORCA_AGENT_SESSION_ID` or `callerSessionId`.
- Zero writes to `~/.orca/bots/`; zero reads/writes to Orca private SQLite.
- Zero `shell: true` subprocess invocations.
- Keep `"id": "video-studio"`, `"workspace:read"`, `"workspace:write"` in `orca-plugin.json`.
- Commit strictly by explicit pathspec; zero untracked temporary files; never force-push or merge into `main`.

## 3. Scope Ledger

| # | Observable Behavior / Requirement | Source | Verdict |
| --- | --- | --- | --- |
| 1 | Byte-for-byte vendor sync from pinned Core PR #20 `5f052caeb5a9e3919c7d02f8705109caceea3f6b` + SHA-256 provenance verification | Checklist §1 | done |
| 2 | Honest `bot_chat_handoff` in `proposeNewStudioBot` & `provisionTeamFromTemplate` (0 `--offer` spawns, `cardPoppedInOrca: false`, 0 false `declined_or_failed`, 0 `"已在 Orca 中弹出"`) | Checklist §2 | done |
| 3 | Fast M4 `< 400ms` selective discovery (`<= 3` concurrency, skip unrelated bots) + `server -> hostLabel/isRemoteHost` + enhanced Signal 3 metadata markers | Checklist §2 | done |
| 4 | Preserve 100% of `P1-P9-1` strict validations on all 5 `studio.team.*` Worker RPCs (`400 invalid_params`) | Redline §2 | done |
| 5 | Minimalist zero-jargon Sidebar Section 2 (`panel.tsx`) with host badges, collapsed `自定义成员名称 ▸`, `一键复制建队指令`, `展开指令`, `已完成创建 · 刷新并绑定`, `一键复制创建指令`, non-green info banners | Checklist §3 | done |
| 6 | TDD Red -> Green test coverage + all M1 gates (`tsc`, `node --test`, `orca plugin validate/test/check/inspect`) + green GitHub Actions PR CI | Checklist §4 | done |
