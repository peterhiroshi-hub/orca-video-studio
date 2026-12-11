# Item #964: Core vendor sync and installed-plugin test portability

| Acceptance | Implementation and verification |
| --- | --- |
| AC-4: Offline Core UI | Build twice from clean Core PR #30 at `b2aa14edee64018bb931f238b72607952a4f939f`; compare all nine chunks with provenance and enforce the strict 512 KiB cap. |
| AC-4: Editor and conversation behavior | Keep the plugin carrier's embedded chat disabled; check both editor viewports and exercise the same vendor's unbound chat without a bot reply or proposed edit. |
| AC-6: Installed-plugin test portability | Preserve the headless runtime checks and lex literal dependencies from both Worker/MCP roots, including lazy imports the runtime never calls. Verify rejection with a temporary transitive import fixture and run Node and Orca tests from a tracked snapshot with no installed dependencies. |
| Release boundaries | Verify unchanged manifest and package files, a clean Orca check, and exact-head PR CI. Store local evidence outside the Git index. |
