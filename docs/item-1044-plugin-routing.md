# Item 1044 — Orca 1.4.310 routing

| Scope | Acceptance check |
| --- | --- |
| AC-1 | Keep the group binding as membership evidence. For explicit Workbench Orca sends, resolve each selected member on its bound host, reject proxy sessions, retry only a definitive group refusal, and read replies from the accepted conversation. |
| AC-2 | Allow slow all-host probes while retaining bounded local fallback. Retry degraded discovery without waiting for cache expiry. |
| AC-4 | Isolate worker fixtures, fence reads as well as renames against displaced lock ownership, and rebuild the offline UI from Core `2c149ae9e1d4aa565337b328c38e2f9efe970111`. |

The worker owns routing and receipts. The editor may request a turn but cannot supply a destination session. Preserve the existing MCP state-only message contract. Verify with fake CLI transcripts and a clean archive; no live team messages.
