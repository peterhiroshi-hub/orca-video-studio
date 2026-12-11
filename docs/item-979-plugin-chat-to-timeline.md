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
