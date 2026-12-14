# Item #993 — Orca plugin sync

| Acceptance | Plugin delivery |
| --- | --- |
| AC-4 | Rebuild the offline bundle from pinned Core through both paths and compare every artifact and provenance entry. Keep the production carrier and permissions unchanged. |
| AC-5 | Merge persisted collaboration messages and action receipts for both formats. Apply Core’s history identity rules to concurrent imports. Core supplies the title through the history adapter. |
| AC-6 | Test the vendored action schema and use the bundled UI to verify the chat header, action receipt and proposal at both sizes. |

Run the isolated and dependency-free M1 gates before publishing, then read back CI at the published head.

## Round 1 QA fixes

| Finding | Design and verification |
| --- | --- |
| `993-P1-P1` | Core and Plugin share `~/.orca/video-studio/studio-bots.json`. Plugin preserves `groupBindingByProject` and unknown top-level fields losslessly when authorizing bots or updating a team. A Plugin team change replaces only the target project's binding when discovered group member chats can identify the new group, and removes only that project's stale binding when switching to a non-group team. Exercise both registry writers against Core-shaped data on disk. |
| `993-P1-P2` | Build from the same clean pinned Core checkout by canonical path and symlink; compare all ten output files and verify the nine vendor sizes and digests against provenance and the committed archive. |

## Round 3 seal

| Finding | Design and verification |
| --- | --- |
| `993-P1-P3-R2` | Key discovered groups by host and native ID, using titles only when there is no native ID. Reject ambiguous imports before attaching tools or changing the registry. Verify distinct same-title bindings and round-trip the Desktop registry, including its unknown fields. |
| Core PR #33 | Pin Core `30de15c1d2111a61b8717701b60e622a391baa54` in the sync script, tests and CI; compare canonical and symlink builds with the clean committed archive and enforce the per-chunk ceiling. |
