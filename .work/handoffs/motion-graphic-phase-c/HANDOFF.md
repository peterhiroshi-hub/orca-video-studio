# Item #809 Phase C — Plugin Round 1 handoff

- Host: `macbook-pro-m1`; [Plugin PR #15](https://github.com/peterhiroshi-hub/orca-video-studio/pull/15), branch `feat/item-809-phase-c-plugin-manim-connector`.
- Starting Plugin HEAD: `c3d21a1ae754cc930731af5a8fc0a3a1b7fbe6b3`; pinned Core HEAD: `6c55fa164d6ec376d8c1065d33c3fd339a8eb718`.
- Exact published HEAD and hosted CI are recorded in the M1 delivery receipt at `/tmp/item-809-phase-c-r1-evidence/plugin-r1-receipt.md`.

| Finding | Verified behavior |
| --- | --- |
| PC-P1-P1 | Stdio `ovs_get_state` reads live revision 5 while the standalone file is revision 1. Math, transition, motion graphic, AE, 3D and programmatic motion writes return `409 REVISION_CONFLICT` at revision 1 and `501 LIVE_BRIDGE_CAPABILITY_UNAVAILABLE` at revision 5; pinned Core Bridge v1 exposes no write routes for these tools. Live readback remains revision 5 with the same proposals; standalone file bytes are identical. An unreachable selected bridge returns `503 LIVE_BRIDGE_UNAVAILABLE`. Standalone proposals continue to queue for approval. |
| P2 schema | Both discovery tools accept omitted arguments and reject explicit null, arrays and primitives as `400 INVALID_SCHEMA`. |
| P2 rendering | A successful host version probe reports `probeReady: true` while `renderEngine` remains `builtin_offline_math_explainer`, `actualRenderEngine` is `null`, and the proposal's cost routing is `$0.00`. The editor actually renders both tested scenes with its built-in canvas engine. |
| PC-P1-P2 | Two independent builds of all nine offline chunks were byte-identical at the pinned Core SHA. Every file is below 512 KiB; offline and dependency audits passed. `orca-plugin.json`, `package.json` and `package-lock.json` have a zero-byte diff from `origin/main`; `needsReconsent: false`. |

The focused regression suite went from **0/10 passing on the original revision** to **10/10 passing** with the fix. Both full Node runs and both Orca plugin test runs use isolated `HOME` and `TMPDIR`. See the delivery receipt for exact counts, clean snapshot inspection, and hosted CI readback.

## Offline vendor parity

| File | Bytes | SHA-256 (both Core builds) |
| --- | ---: | --- |
| `anime-vendor.js` | 65249 | `4b96150a81421055fe05d19642aba31445adfca80a73cace98c5ccbf9110e23b` |
| `core-schema.js` | 302650 | `724574fc6b86a6e45245b864165063a4f313121816f1b83f5123f83bea68073c` |
| `ovs-engines.js` | 482576 | `3efaf9a54a38379d489d7154d3f74f26df5320f455a4ca613c1787c835e0161f` |
| `react-vendor.js` | 213546 | `ef6011385254253ad2060706bf346c2e81aaaf3fef2f01aa69dbcee9957c44ba` |
| `workbench-components.js` | 431497 | `6296fa6aa0ccc5156305c7de76820ed9d69d59d0bfdbd1ecea7c7ec5a0b68bd2` |
| `workbench-ui.js` | 178990 | `2165cc44fcc3dcad79e00f462233e894058980a8fdc5778487422bba9f214a17` |
| `zod-vendor.js` | 79131 | `a93805e6a1134d055935bad2467f26c0ddb6e5d330edd4939ff029026ed97280` |
| `workbench-ui.css` | 108530 | `8b40479f27e1cd7b8b483aa07b42bbcc287dbf0d8561929cd38171194a0a9517` |
| `workbench-ui-styles.js` | 114673 | `85e1201ae82df734838f24b3a17eec87be018ede689ae78957b62b0e678782e1` |

## M1 Chromium proof

The standalone editor ran at 1280×800 with `embedBotChat=false`; both templates were applied through the Pro drawer. Both runs recorded zero external requests, console/page errors and viewport/app overflow.

| Scene | Non-black overlay pixels, alpha ≥ 200 | Bright foreground pixels, alpha ≥ 200 | Screenshot |
| --- | ---: | ---: | --- |
| Formula derivation | 97,904 | 21,122 (old bundle: 1,976) | [Formula PNG](file:///tmp/item-809-phase-c-r1-evidence/plugin-r1-math-explainer-visible.png) |
| Architecture data flow | 97,904 | 17,458 (old bundle: 13,841) | [Architecture PNG](file:///tmp/item-809-phase-c-r1-evidence/plugin-r1-architecture-explainer-visible.png) |

Bright foreground pixels have at least one RGB channel ≥ 120; the guard requires at least 15,000 such pixels. The [browser report](file:///tmp/item-809-phase-c-r1-evidence/plugin-r1-browser-proof.json) records metrics from the transparent preview overlay.
