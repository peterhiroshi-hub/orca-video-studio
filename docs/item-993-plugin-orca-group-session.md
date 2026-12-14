# Item #993 — Orca plugin sync

| Acceptance | Plugin delivery |
| --- | --- |
| AC-4 | Rebuild the offline bundle from pinned Core through both paths and compare every artifact and provenance entry. Keep the production carrier and permissions unchanged. |
| AC-5 | Merge persisted collaboration messages and action receipts for both formats. Apply Core’s history identity rules to concurrent imports. Core keeps native group bindings in its separate bot registry and supplies the title through the history adapter. |
| AC-6 | Test the vendored action schema and use the bundled UI to verify the chat header, action receipt and proposal at both sizes. |

Run the isolated and dependency-free M1 gates before publishing, then read back CI at the published head.
