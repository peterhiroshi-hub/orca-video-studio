# Item 979: Plugin chat-to-timeline sync

| Scope | Acceptance evidence |
| --- | --- |
| AC-5: Consume pinned Core artifacts offline | Two identical nine-file vendor builds, provenance and CI pins, strict per-chunk size and headless import checks |
| AC-5: Keep the existing plugin permission and carrier contract | Protected-file diff, archived plugin inspection, de-nested editor screenshots |
| AC-6: Preserve timeline changes and execution receipts | Concurrent Core and legacy save/reload regressions; preserve fields within the same turn and execution batch |
| AC-6: Open blank without Demo content and render chat-created edits offline | Production startup and bundled action/undo/proposal previews at both viewport sizes |

Keep execution receipts append-only across conflicts. Merge edits at the
existing entity boundaries and carry storyboard data through the legacy
projection where the legacy timeline cannot represent it directly.

## Round 1 QA acceptance

| Finding | Save/reload or build check |
| --- | --- |
| 979-P1-P1 | Merge disjoint LUT node parameters in Core and legacy files. |
| 979-P1-P2 | Carry LUT catalog entries through the legacy projection and merge by ID alongside storyboard edits. |
| 979-P1-P3 | Merge disjoint Core subtitle style properties against the baseline. |
| 979-P1-P4 | Compare both Core builds (canonical path and `/tmp` symlink), all nine chunks and provenance; verify the clean archive and the offline viewport screenshots. |
