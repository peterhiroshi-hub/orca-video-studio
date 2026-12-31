# Git Version Control & Lossless Rollback (`ovs_git_version_control`)

Use local Git checkpoints to make every major AI generation, timeline restructure, and color grade cleanly reversible without touching raw master media.

## 1. Core `ovs_git_version_control` Actions
- **`history`** (`limit`, default `15`, clamped `1..50`):
  - Returns `{ isGitRepo, commits }` (`sha`, `subject`, `dateIso`) for the project repository.
- **`checkpoint`** (`message`):
  - Stages tracked `.ovs.json` / `.otio` / project metadata changes obeying `.gitignore`.
  - Automatically skips clean trees (`noChanges` / `created: false`) without creating empty commits.
  - Enforces strict `<= 5 MiB` binary file limits and never commits ignored raw media.
- **`rollback`** (`targetSha`):
  - Requires a valid 7–40 hex commit SHA (`targetSha`).
  - Executes **lossless linear-forward rollback**:
    1. Automatically creates a protective pre-rollback snapshot of any dirty tracked files so uncommitted edits are never lost.
    2. Restores tracked project state from `targetSha` and creates a new forward rollback commit on the current branch.
    3. Rejects historical mode `120000` symlinks or `160000` gitlinks (`SANDBOX_VIOLATION`) before materializing.
    4. Leaves untracked/gitignored master media (`*.mp4`, `*.mov`, `*.mxf`, `*.wav`, etc.) 100% untouched byte-for-byte.
    5. Supports double-rollback: if you rolled back too far, call `ovs_git_version_control` with `action: "history"` to find the protective pre-rollback commit SHA and roll back to it.

## 2. Recommended Checkpoint Cadence
1. Before a major batch of `ovs_propose_timeline_edit` or `ovs_invoke_provider_model` (`placeOnTrack`) changes, call `ovs_git_version_control({ action: "checkpoint", message: "Before timeline restructure" })`.
2. After reaching a passing aesthetic review (`ovs_extract_aesthetic_contact_sheet`), record a milestone checkpoint.
3. For remote GitHub backup, cloud pull/smart-merge, or PR creation (only when authorized by the creator), use `ovs_github_sync_action` (`init_backup`, `connect_repo`, `commit_version`, `pull_remote`, `sync_smart`, `create_variant_branch`, `open_review_pr`, `inspect_binding`).
   - `pull_remote` and `sync_smart` support optional `conflictPreference` (`"prefer_local" | "prefer_remote"`) and `keepConflictCopyTimeline` (`boolean`), perform mandatory remote tree pre-audits (rejecting symlinks `120000`, gitlinks `160000`, dangerous `.gitattributes`, and `> 5 MiB` blobs BEFORE touching the worktree), run schema-aware `smartMergeProjectDocuments` (`ProjectDocument`), and create clean 2-parent non-force merge commits without `git reset --hard` or conflict markers.

## 3. Strict Git & Media Redlines
- **NEVER run `git reset --hard`**, **`git push --force`**, or **`git clean -fd`** — destructive history rewrites and force pushes are strictly forbidden.
- **NEVER delete raw media masters** (camera originals, ProRes/MXF/WAV files, or `assets/`).
- **NEVER commit `> 5 MiB` binary files** into Git history.
- **NEVER commit or pass plaintext tokens** (`ghp_*`, `github_pat_*`, `sk-*`, proxy credentials, or private keys) in commit messages, `.ovs.json`, or `SOUL.md`.
