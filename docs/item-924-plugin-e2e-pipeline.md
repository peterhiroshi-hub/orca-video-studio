# Offline Orca editor for the item #924 desktop pipeline

Consume the nine offline workbench artifacts from Core PR #27 at
`b073c83d3129e5eb470144560105ab3b68494da8`. The Orca editor retains its
existing sandbox permissions and worker protocol.

| Surface | Orca acceptance | Evidence |
| --- | --- | --- |
| Vendor build | Nine reproducible chunks below 512 KiB; no network APIs or external URLs | Two syncs, provenance regression and CI |
| Media import | Timeline control explains the desktop requirement or is disabled | Offline Chromium interaction |
| AI generation | Pro Drawer exposes offline demo state without a queue request or spend | Offline Chromium interaction and host boundary regression |
| Export | Modal offers offline artifacts without executing FFmpeg | Offline Chromium interaction |
| Existing behavior | Compact top bar, hidden embedded bot chat, revision sync, Manim and offline fal discovery preserved | Existing suites and Chromium |
| Plugin package | Manifest and dependency files byte-identical to base; no tracked handoff files | Git diff, runtime gates and exact-head CI |
