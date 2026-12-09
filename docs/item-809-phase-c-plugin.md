# Item #809 Phase C — Plugin integration

Core reference: `6c55fa164d6ec376d8c1065d33c3fd339a8eb718`.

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

## Round 1 review fixes

| Finding | Expected behavior | Verification |
| --- | --- | --- |
| PC-P1-P1 | Live state is authoritative for transition, motion graphic, AE, 3D, programmatic motion and math writes. Core Bridge v1 has no endpoint for these proposals: reject stale live revisions with `409`, and return a capability error at the current revision. Standalone mode continues to queue local proposals for approval. | Live revision 5 vs. local revision 1, same live state on readback, local file byte-identical |
| PC-P1-P2 | The browser editor uses Core's 8-bit alpha fix in the nine pinned offline chunks. | Independent pinned rebuild, SHA-256 parity and Chromium formula/architecture pixel checks |
| P2 schema | Optional empty arguments may be omitted; explicit non-object arguments fail. | Stdio tool errors for null, arrays and primitives |
| P2 render routing | A ready host probe does not imply a Manim render. The editor uses the built-in engine; probe and proposal calls do not render a scene. | Absent and healthy probe fixtures with engine and render-result assertions |
