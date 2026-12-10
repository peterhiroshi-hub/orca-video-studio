# Item 955: isolate the Worker from browser bundles

The Worker and MCP entry points need the same math scene validation and templates
as the editor. Publish those three named Core exports from the existing
`core-schema.js` chunk and keep the existing browser entry's exports for editor
callers. Do not introduce a separate catalog or change the plugin manifest.

| Acceptance | Verification |
| --- | --- |
| AC-5: Editor uses the pinned Core build | Rebuild twice from clean Core PR #29; verify all nine hashes and strict file limits. |
| AC-8: Worker imports do not require a DOM | Reproduce the crash on the base with `window` set and `document` absent, then run the same boot and audit the transitive module graph. |
| AC-9: Offline collaboration UI degrades gracefully | Exercise attachment selection, empty bot/member state, and the GitHub popover in Chromium at both requested sizes. |
| AC-10: Packaged Worker activates | Exercise a Worker handler in the sandbox regression and run isolated Orca CLI gates, checking actual Worker startup separately from static inspection. |
