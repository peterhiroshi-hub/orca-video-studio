# Item #977: Offline Orca-parity chat and blank projects

| Acceptance | Implementation and verification |
| --- | --- |
| AC-1–AC-4: Live chat and offline Core sync | Consume Core PR #31 through the existing vendor pipeline. Verify all nine chunks against two clean builds and provenance, with each chunk below 512 KiB. |
| AC-7.2 / AC-7.5: Blank startup | Use the Core blank factory for the editor and trial project defaults. Preserve existing files and explicit test fixtures. Check the blank canvas at desktop and narrow sizes. |
| AC-8.3: Mentions and activity | Keep the production editor de-nested. Verify `@everyone` routing in the plugin room and preserve Core activity steps through legacy document edits. Exercise the bundled composer and Markdown in a separate offline preview. |
| AC-6: Portability and publishing | Run isolated and dependency-free archive gates on Apple M1, preserve worker import isolation and protected files, and verify CI on the published PR head. |
