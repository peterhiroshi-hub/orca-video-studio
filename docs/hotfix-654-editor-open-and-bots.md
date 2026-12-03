# P0 Hotfix #654 (Scope A): Real `ovs-project-editor` Launch & Real `orca bot list --json` Discovery

## Problem Summary
1. **Fake Editor Open on Virtual Paths (P0)**:
   - `studio.open_editor`, `studio.create_project`, and `studio.focus_editor_proposal` in `src/worker.ts` previously flipped an in-memory `editorOpenState = true` on virtual paths like `projects/<id>.ovs.json` without creating a real `.ovs.json` file on disk or invoking Orca's native editor open APIs.
   - `orca-plugin.json` lacked `workspace:read` and `workspace:write` capabilities required for `workspace.readContext`, `workspace.list`, `workspace.open`, and `editor.open`.
   - `src/panel.tsx` unconditionally displayed `"已打开多轨道编辑器"` / `"主编辑器已打开"` even when editor open failed.
2. **Broken Real `orca bot list --json` & `~/.orca/bots/*` Discovery (P1)**:
   - `parseBotListJson` in `src/dual-carrier-runtime.mjs` dropped `raw.name` (degrading `displayName` to UUID) and dropped `raw.specialty` (degrading `specialtySummary` to generic text).
   - `inspectBotLocalSignalsReadOnly` looked up `~/.orca/bots/<uuid>` instead of scanning direct subdirectories' `bot.json` to map UUIDs and display names to real slug directories (e.g. `~/.orca/bots/videostudio-leader/`), and only checked `<!-- ovs-capable -->` in `SOUL.md` instead of also recognizing VideoStudio identity markers.
   - `discoverStudioCapableBots` probed bots in unsorted order and passed raw UUID instead of validated bot name to `orca bot tools --bot <name> --json`, causing real `VideoStudio *` bots among ~19 unrelated bots to miss the 1.2 s probe budget and collapse into `unrelated_hidden`.

## Scope Ledger

| # | Behavior Visible to the User | Source | Planned Verification |
| --- | --- | --- | --- |
| 1 | `orca-plugin.json` declares `workspace:read` and `workspace:write` while preserving `"id": "video-studio"` and all existing metadata | Hotfix #654 Part 1.1 | `orca plugin validate . --json`, CI manifest checks |
| 2 | `studio.open_editor` / `studio.create_project` / `studio.focus_editor_proposal` persist schema-valid `.ovs.json` on disk (round-trip clean with `src/editor/sync.ts`), never overwrite existing files on `open_editor`, and create non-colliding filenames on `create_project` | Hotfix #654 Part 1.2 | `worker.test.ts` + `sync.test.ts` round-trip tests |
| 3 | Path 1 (focused local workspace): queries `workspace.readContext` & `workspace.list` via `OrcaHostAdapter` helper, verifies symlink/canonical sandbox containment (`lstatSync` + `O_NOFOLLOW` + `realpathSync`), syncs real abs path to `active-session.json`, calls `workspace.open` + `editor.open`, succeeds only on `{ opened: true }` | Hotfix #654 Part 1.2 | `worker.test.ts` Path 1 & symlink/traversal tests |
| 4 | Path 2 (fallback when no focused local workspace or project outside opened workspaces): persists under `~/.orca/video-studio/projects/<safe>.ovs.json` with symlink/`O_NOFOLLOW`/canonical guards, syncs `active-session.json`, invokes `orca plugin open peterhiroshi-hub.video-studio --editor <absPath> --json` via `execFile` (`shell: false`, `<= 8000ms` timeout, `SIGKILL`), succeeds only on exit `0` + `ok: true` + `opened !== false` | Hotfix #654 Part 1.2 | `worker.test.ts` & `wave3-mcp-tools.test.mjs` Path 2 tests |
| 5 | Fail-Honest contract: `editorOpenState` stays `false` on any failure (`capability_denied`, `no_workspace`, CLI failure/timeout, symlink violation), returning `{ ok: false, editorOpen: false, errorCode, activeProjectPath, messageZh }`; `studio.sync_active_session` only sets `editorOpenState = true` when `editorMounted: true`; `panel.tsx` renders warning/danger Callout and never claims editor opened | Hotfix #654 Part 1.3 | `worker.test.ts` + `panel.test.tsx` Fail-Honest tests |
| 6 | Real `orca bot list --json` unwraps `result.bots`, preserves `id`, `name` -> `displayName`, `specialty` -> `specialtySummary`; scans `~/.orca/bots/*/bot.json` safely (`lstatSync` + `O_NOFOLLOW` + 64 KiB cap) to map UUID/name/slug -> real dir; recognizes `<!-- ovs-capable -->` and VideoStudio markers in `SOUL.md` | Hotfix #654 Part 2 | `wave3-mcp-tools.test.mjs` 19+4 fixture test |
| 7 | Priority probing sorts bound -> VideoStudio-signal -> unrelated before `runBoundedPool` and passes validated bot name (`shell: false`) to `orca bot tools --bot <name> --json`, classifying all 4 `VideoStudio *` bots as `capable_unbound`/`linked_ready` while 19 unrelated bots remain folded | Hotfix #654 Part 2 | `wave3-mcp-tools.test.mjs` 19+4 fixture test |
| 8 | Zero static boundary violations (`0` direct `orca.` outside `orca-host-adapter.ts`), zero `shell: true`, zero `~/.orca/bots/` writes, vendor `provenance.json` checksums intact, all M1 plugin gates & GitHub CI green | Redlines & Gates | `host-boundary.test.mjs`, `tsc`, `orca plugin validate/test/check/inspect`, GitHub Actions CI |

## Security & Architecture Notes
- All Orca host calls (`workspace.readContext`, `workspace.list`, `workspace.open`, `editor.open`) are encapsulated inside `createOrcaWorkerWorkspaceBridge` in `src/adapters/orca-host-adapter.ts`, keeping `0` direct `orca.*` references in platform-agnostic modules.
- All disk writes for `.ovs.json` project files enforce `lstatSync` non-symlink checks on every path component, exclusive `O_WRONLY | O_CREAT | O_EXCL | O_NOFOLLOW` creation (preventing overwrites and symlink races), and post-open `realpathSync` containment checks inside the canonical workspace root or canonical `~/.orca/video-studio/projects`.
- `orca plugin open` uses `child_process.execFile` strictly with `shell: false`, validated absolute path (rejecting leading `-`, control characters, traversal, and out-of-sandbox paths), `timeout <= 8000`, and `killSignal: 'SIGKILL'`.
