# Item #977: Offline Orca-parity chat and blank projects

| Acceptance | Implementation and verification |
| --- | --- |
| AC-1–AC-4: Live chat and offline Core sync | Consume Core PR #31 through the existing vendor pipeline. Verify all nine chunks against two clean builds and provenance, with each chunk below 512 KiB. |
| AC-7.2 / AC-7.5: Blank startup | Use the Core blank factory for the editor and trial project defaults. Preserve existing files and explicit test fixtures. Check the blank canvas at desktop and narrow sizes. |
| AC-8.3: Mentions and activity | Keep the production editor de-nested. Verify `@everyone` routing in the plugin room and preserve Core activity steps through legacy document edits. Exercise the bundled composer and Markdown in a separate offline preview. |
| AC-6: Portability and publishing | Run isolated and dependency-free archive gates on Apple M1, preserve worker import isolation and protected files, and verify CI on the published PR head. |

## Round 1 QA fixes

| Finding | Acceptance |
| --- | --- |
| 977-P1-P1 | Both document formats preserve independent room and message edits on save/reload. Merge turn trace fields against the common baseline and preserve message identity by ID. |
| 977-P1-P2 | Resolve Core's physical path before building; reject a missing schema transform or headless export before publishing vendor output. Verify with a `/tmp` symlink and a deliberately missing export. |
| 977-P1-P3 | The nine offline assets match across two builds from the reviewed Core commit, provenance, and the published Plugin commit. |
| 977-P2-P1 / P2 | Cold-start MCP state retains its schema, playhead, revision, and track structure; an empty timeline reports no duration or synthetic beats. |
| 977-P2-P3 | Group RPC fixtures avoid Node startup costs inside production CLI probe deadlines. Verify with three isolated Orca runs. |
