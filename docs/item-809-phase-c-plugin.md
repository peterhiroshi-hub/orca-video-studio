# Item #809 Phase C — Plugin integration

Core reference: `04dee307bee69a1406a82e9e76d24e386f3ad41c`.

| Criterion | Observable result | Verification |
| --- | --- | --- |
| AC-2 (P2-PB-2) | Editor rejects older inline approvals before changing state or invalidating pulls. | Editor approval-race regression |
| AC-4 | Bots can probe Manim, discover all four Core templates, and propose a validated scene for human approval. The editor and disk retain the same scene, including explicit removal. | MCP stdio, Worker approval/writeback, editor roundtrip and merge |
| AC-5 | Pro drawer exposes connector readiness and lets authors apply math scenes locally with no host dependency. | Offline Chromium at both required sizes |
| Plugin AC-6 | Plugin gates pass under isolated home/temp directories; PR remains open for review with green CI. | M1 CLI results and exact-head CI |
| AC-7 | Nine reproducible offline chunks match the pinned Core build and fit the strict per-file budget. Plugin consent inputs remain byte-identical. | Rebuild, SHA-256 comparison and manifest diff |

Use the Core schema and catalog from the generated browser-safe bundle. Keep
the process probe on Node, using fixed arguments and a bounded deadline.
Persist bot changes through the existing proposal/revision fence, then reuse
the Worker’s sandboxed atomic project writeback and editor approval transport.
