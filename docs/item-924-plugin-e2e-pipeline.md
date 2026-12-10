# Offline Orca editor for the item #924 desktop pipeline

Consume the nine offline workbench artifacts from Core PR #27 at
`8b69f1434fee599eeee6e6a0728f4eb5d6abd3bb`. The Orca editor retains its
existing sandbox permissions and worker protocol.

| Surface | Orca acceptance | Evidence |
| --- | --- | --- |
| Vendor build | Nine reproducible chunks below 512 KiB; no network APIs or external URLs | Two syncs, provenance regression and CI |
| Media import | Timeline control explains the desktop requirement or is disabled | Offline Chromium interaction |
| AI generation and model settings | Chinese desktop-only guidance for cloud generation and the OS keychain, without unavailable actions | Offline Chromium interaction and host boundary regression |
| Export | The offline MP4/MOV plan has Chinese guidance and dark selectors and does not execute FFmpeg | Offline Chromium interaction |
| Room routing | Fresh bot discovery tolerates slow CLI startup; interactive bot listing retains its existing time budget | Slow CLI regression and repeated full Node suites |
| Existing behavior | Compact top bar, hidden embedded bot chat, revision sync, Manim and offline fal discovery preserved | Existing suites and Chromium |
| Plugin package | Manifest and dependency files byte-identical to base; no tracked handoff files | Git diff, runtime gates and exact-head CI |
