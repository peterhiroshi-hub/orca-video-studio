# Item #1019: Plugin live collaboration and media import

The Plugin consumes the pinned Core workbench without adding permissions or changing the carrier. Index contained local bot metadata independently of the multi-host list; use CLI records first and supplement missing IDs from disk. Reuse the existing group discovery and import paths.

| Acceptance area | Verification |
| --- | --- |
| Local roster and group survive a stalled list | Bounded read-only CLI fixture, three real local bots, group import, unsafe metadata rejection and true offline fallback. |
| Offline Core workbench | Compare canonical and symlink builds against provenance and the committed tree; enforce the strict chunk ceiling. |
| Saved project compatibility | Verify revision merging for Core and legacy documents and distinguish persisted data from transient workbench state. |
| Plugin delivery | Isolated M1 and clean archive gates, Worker lifecycle, offline Chromium evidence, and exact-head PR checks. |

## Round 1 QA

| Finding | Design and acceptance |
| --- | --- |
| `1019-P1-P1` | Keep the room-routing lookup allowance independent of the local roster; retain the short panel/group fallback. Route to a paired lead returned after 900 ms with an unrelated local bot present, and retain local fallback if the room lookup expires. |
| `1019-P2-P1` | Reject leading-dot IDs in the bot ID validator and exercise both hidden directory names and hidden IDs stored in visible directories. |
| `1019-P1-P2` | Pin the reviewed Core revision and compare two offline builds (canonical path and temporary symlink), provenance, and the committed bytes. |
| `1019-P2-P2` | Measure the podcast button at the narrow editor width and the authorization button in the initial narrow sidebar viewport without scrolling it into view. |
