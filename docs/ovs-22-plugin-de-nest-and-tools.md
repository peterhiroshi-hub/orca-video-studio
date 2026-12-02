# Gate 1 Design Note & Scope Ledger — Wave 3 Part B (Item #541 / PR #7): De-Nested `orca-plugin` Multi-Track Editor, Pure Config+Display `panel.tsx`, 8 New MCP Tools & `skills/ovs-timeline-edit/SKILL.md`

- **Repository:** `peterhiroshi-hub/orca-video-studio`
- **Branch:** `feat/ovs-22-plugin-de-nest-and-tools` (from `origin/main` `ddbaf02d803bb9b57e3ce74365457295e1b0772f`)
- **Pinned Core Source:** `IcestoneTech/video-studio-core` @ `2fc2bc6a74b6f78d802e7a3e8338eb7c74737d4f`
- **Authoritative Spec:** `Orca-Video-Studio-Standard-PRD-v1.4.md` Modules `4.1`, `4.8`, `4.9`, `4.10` & Binary Acceptance Cases `TC-25`, `TC-29`, `TC-30`, `TC-32`, `TC-33`
- **Hard Manifest Guard:** Strictly preserve `"id": "video-studio"`, primary panel `"id": "video-studio"`, non-`orca-` prefix CI guard, and MCP `SERVER_INFO.name = "video-studio"`.

---

## 1. Architecture & Layer Boundaries

1. **Offline ESM Vendor Bundle (`scripts/sync-workbench-ui.mjs` -> `src/editor/vendor/`)**:
   - Re-bundles `@ovs/workbench-ui` and `@ovs/core-schema` strictly read-only from `IcestoneTech/video-studio-core` @ `2fc2bc6a74b6f78d802e7a3e8338eb7c74737d4f`.
   - Splits chunks cleanly (`react-vendor.js`, `zod-schema.js`, `ovs-engines.js`, `workbench-components.js`, `workbench-ui.js`, `workbench-ui-styles.js`, `workbench-ui.css`) so EVERY single file stays strictly `<= 1,048,576 bytes` (`1 MiB`), total plugin `<= 50 MiB`, files `<= 2,000`.
   - Records exact `sourceCommit`, `pinnedCommit`, byte sizes, and SHA-256 checksums in `src/editor/vendor/provenance.json` and verifies them in CI (`.github/workflows/ci.yml`).
   - Zero `node:*` imports, zero `eval`/`new Function`, zero CSS `@import`, zero external `https://` URLs, and zero direct `orca.` globals in browser/editor/vendor bundles.

2. **De-Nested `customEditor` (`src/editor/main.ts`, `src/editor/host-adapter.ts`, `src/editor/sync.ts`) (`TC-32`, `TC-25`)**:
   - Mounts `<WorkbenchApp carrierMode="orca-plugin" ... />` (`embedBotChat: false` invariant):
     - **Zero** embedded left Bot chat panel or prompt input box in `customEditor`.
     - **100%** stage width dedicated to WebGPU Preview (Before/Bot Split Compare + 4-Color Bot Cursors) + Minimalist DaVinci Multi-Track Timeline (`A`/`V`/`B`/`N`/Trim/Ripple/`S/M/L`/`+V2`/`+A2`/`S1` inline edit) + clean top bar (project status, read-only Orca Group & Default Lead badge, compact `待采纳提案 / Needs Me (N)` drawer, collapsed Pro Inspector, Export).
   - Preserves all PR #4 defensive malformed-doc & null-merge guards and extends lossless `.ovs.json` round-trip & 3-way entity-ID merge to all Wave 1/2/3 fields (`botPresence`, `botActions`, `pendingBotPatches`, `orcaConnection`, `githubBinding`, `autoApprovePolicy`, `conflictSessions`, `conflictAuditLog`, `conflictSnapshots`, `rolledBackAuditIds`, `permissionMode`, `budgetGuard`, `costLedger`, `stepFingerprintCache`, `pendingNeedsMeCards`, `pendingTimelineProposals`, `modelPoolConfig`, `cycleSpentUsd`, `linkedBotIds`, `defaultResponderBotId`, `collaborationRoom`).
   - Atomically syncs `~/.orca/video-studio/active-session.json` (`carrier: "orca_custom_editor"`) via `AgentHostAdapter.panelMessaging.request('studio.sync_active_session', ...)` -> `trusted-worker` whenever `.ovs.json` opens, updates, or gains window focus (`TC-25`).

3. **Pure Config + Display Sidebar Cockpit (`src/panel.tsx`) (`TC-33`)**:
   - Completely removes all legacy generation forms (`Hero Reveal`, `Select Models`, `Grade`, `Shot Prompt`, `Generate Takes`, legacy OTIO form) and guarantees **zero** `<Textarea>` or duplicate Bot chat input boxes.
   - Communicates strictly via `AgentHostAdapter` (`createOrcaPanelHostAdapter` isolated in `src/adapters/orca-host-adapter.ts`; zero direct `orca.` globals in `src/panel.tsx`).
   - Clean 3-section `PluginSidebarCockpitState` cockpit:
     1. **Active Project Entry**: current `.ovs.json` path & revision + 1-click 「打开多轨道编辑器」 / 「新建工程」.
     2. **Orca Group, 3-Signal Studio Bots & Policy Config**: MCP ready status pill (`● MCP Ready`), Ask/Auto permission mode & 3-tier cost cap controls, 3-signal bots (`linked_ready` / `capable_unbound` / default-collapsed `unrelated_hidden` with count), 1-click authorize toggle, Default Lead crown (`★`), and 「提议新建专属 Bot」 (`orca bot create --offer` ONLY — zero silent writes to `~/.orca/bots/`).
     3. **Recent Proposals from Orca Group (Display Only)**: pending & `Needs Me` proposals with 1-click 「在编辑器中查看 / 分屏对比」 jump-to-editor action and zero chat inputs.

4. **8 New MCP Tools & `skills/ovs-timeline-edit/SKILL.md` (`TC-25`, `TC-29`, `TC-30`)**:
   - Retains all 13 existing MCP tools and `8cac2bf7` GitHub sync security guardrails 100% intact.
   - Adds pure browser-safe Wave 3 reducers in `src/wave3-bridge-core.mjs` (re-exported via `src/bridge-core.mjs` & `src/bridge-contract.ts`) and Node-side atomic session + 3-signal CLI discovery in `src/dual-carrier-runtime.mjs` (shared by `src/mcp-server.mjs` and `src/worker.ts`):
     1. `ovs_timeline_inspect` (read-only, `<= 80ms`)
     2. `ovs_propose_timeline_edit` (all 9 ops, `mode: "propose_only"`, `expectedRevision`, `targetAnchor`, `423 TRACK_LOCKED`, `409 REVISION_CONFLICT`, `400 INVALID_FRAME_RANGE` all-or-nothing rollback, min 6-frame invariant, cross-track kind guard, `requiresNeedsMe: true` + `NeedsMeDecisionCard` on `ripple_delete_clip`)
     3. `ovs_get_active_session` (atomic `~/.orca/video-studio/active-session.json`)
     4. `ovs_list_studio_bots` (3-signal discovery: `orca bot list --json` + `<= 4` concurrency `orca bot tools`, `400ms` per-bot, `2s` cache, `<= 1.2s` budget, `shell: false`, `SIGKILL`)
     5. `ovs_send_room_message` (Default Lead + `@mention` peer routing + `409 DEFAULT_LEAD_UNAVAILABLE`)
     6. `ovs_post_room_message` (appends Bot reply + `turnTrace` + proposal/decision links)
     7. `ovs_sync_needs_me` (bidirectional `NeedsMeDecisionCard` sync with `.ovs.json` and `active-session.json`)
     8. `ovs_select_shot_model` (`$0.00` Motion Graphic / AE priority + user `enabledModelIds` `fal` pool routing)
   - Adds `skills/ovs-timeline-edit/SKILL.md` implementing the 5-step DaVinci minimalist editing SOP (`Standard PRD v1.4` §4.9.5) and updates `src/skills-contract.test.mjs` for 6 skills & 21 zero-drift MCP tools.

---

## 2. High-Risk Controls

- **Zero Silent Bot Creation**: `proposeNewStudioBot` strictly invokes `orca bot create --offer --name <safe> --purpose <safe>` with `shell: false`; zero direct writes to `~/.orca/bots/` (verified statically and dynamically).
- **Host Isolation (`Oracle #20`)**: Zero direct `orca.` global references outside `src/adapters/orca-host-adapter.ts` (including `src/panel.tsx`, `src/editor/**`, `src/wave3-bridge-core.mjs`, `src/dual-carrier-runtime.mjs`, `src/mcp-server.mjs`, `skills/**`).
- **Atomic Persistence & Conflict Guards**: Temp-file + `fs.renameSync` for `active-session.json` and `studio-bots.json` with `.bak` corrupt-JSON recovery; `403 UNAUTHORIZED_APPLY`, `409 REVISION_CONFLICT`, `423 TRACK_LOCKED`, `400 INVALID_FRAME_RANGE`, and `409 DEFAULT_LEAD_UNAVAILABLE` enforced deterministically.
- **Size & Sandbox Compliance**: Every file `<= 1 MiB`, total package `<= 50 MiB`, `<= 2,000` files, offline Chromium verification with `externalRequests = 0`, `console.error = 0`, `pageerror = 0`.

---

## 3. Scope Ledger

| # | Observable Deliverable / Acceptance Gate | Source | Verdict |
| --- | --- | --- | --- |
| 1 | Sync offline `@ovs/workbench-ui` vendor bundle from `2fc2bc6a` (`<= 1 MiB`/file, exact SHA-256 provenance) | PRD §4.1, §4.8 | verified |
| 2 | De-nested `customEditor` (`carrierMode: "orca-plugin"`, `embedBotChat: false`, 100% stage width, top-bar Proposals/`Needs Me` drawer) | PRD §4.8, TC-32 | verified |
| 3 | Lossless `.ovs.json` sync + 3-way merge for Wave 1/2/3 fields + atomic `active-session.json` updates on open/save/focus | PRD §4.8, TC-25 | verified |
| 4 | Pure Config+Display `src/panel.tsx` (0 legacy generation forms, 0 chat inputs, 3-section cockpit via `AgentHostAdapter`) | PRD §4.8, TC-33 | verified |
| 5 | All 8 new MCP tools (`ovs_timeline_inspect`, `ovs_propose_timeline_edit`, `ovs_get_active_session`, `ovs_list_studio_bots`, `ovs_send_room_message`, `ovs_post_room_message`, `ovs_sync_needs_me`, `ovs_select_shot_model`) + trusted-worker handlers | PRD §4.8–§4.10, TC-25, TC-29 | verified |
| 6 | `skills/ovs-timeline-edit/SKILL.md` (5-step DaVinci SOP) + 6 skills / 21 MCP tools zero-drift contract test | PRD §4.9.5, TC-30 | verified |
| 7 | M1 full gates (`npm ci`, `orca plugin types/validate/test/check/inspect`, `tsc`, `node --test`) + offline Chromium proof (3 screenshots in `/tmp/ovs-22-plugin-artifacts/`) | M1 Hard Gates | verified |
| 8 | Normal push `feat/ovs-22-plugin-de-nest-and-tools`, PR #7, `orca plugin install ... --json` (`approval_required`), CI green & clean working tree | Release Gate | in_progress |
