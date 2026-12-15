# Item 1044 — Orca 1.4.310 routing

| Scope | Acceptance check |
| --- | --- |
| AC-1 | Keep the group binding as membership evidence. For explicit Workbench Orca sends, resolve each selected member on its bound host, reject proxy sessions, retry only a definitive group refusal, and read replies from the accepted conversation. |
| AC-2 | Allow slow all-host probes while retaining bounded local fallback. Retry degraded discovery without waiting for cache expiry. |
| AC-4 | Isolate worker fixtures, fence reads as well as renames against displaced lock ownership, and rebuild the offline UI from Core `2fae202eb28e354f46c483d01b07a3c4f75d9f9a`. |

The worker owns routing and receipts. The editor may request a turn but cannot supply a destination session. Preserve the existing MCP state-only message contract. Verify with fake CLI transcripts and a clean archive; no live team messages.

## Round 1 checks

- P1-P1: search 30, 100, then 250 entries, retaining the last valid window on an older CLI's limit refusal. Require the receipt marker.
- P1-P2: isolate wait/read failures by member after receipt validation; sync only verified replies.
- P2-P1: display partial rosters but retry discovery immediately when a host is unreachable.
- P1-P3: compare the nine offline chunks and provenance across both temporary directory aliases and the committed archive.
