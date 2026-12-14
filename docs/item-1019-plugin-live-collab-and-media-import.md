# Item #1019: Plugin live collaboration and media import

The Plugin consumes the pinned Core workbench without adding permissions or changing the carrier. Index contained local bot metadata independently of the multi-host list; use CLI records first and supplement missing IDs from disk. Reuse the existing group discovery and import paths.

| Acceptance area | Verification |
| --- | --- |
| Local roster and group survive a stalled list | Bounded read-only CLI fixture, three real local bots, group import, unsafe metadata rejection and true offline fallback. |
| Offline Core workbench | Compare canonical and symlink builds against provenance and the committed tree; enforce the strict chunk ceiling. |
| Saved project compatibility | Verify revision merging for Core and legacy documents and distinguish persisted data from transient workbench state. |
| Plugin delivery | Isolated M1 and clean archive gates, Worker lifecycle, offline Chromium evidence, and exact-head PR checks. |
