# Item #882: Offline fal model discovery in the Orca plugin

| Scope | Design and verification |
| --- | --- |
| AC-6: nine offline vendor files | Merge Phase C normally and rebuild from Core `16547e678617f38c7b9ff531d0d36f767df27715` with the offline-only entry; verify hashes, exact inventory, size, and forbidden browser APIs. Keep the Manim host probe, MCP tools and regressions. |
| AC-6: browse and manage presets | The custom editor adapter uses Core's local catalog search. The shared modal guards repeated pagination cursors and uses a responsive card grid; the Core router retains unknown pricing instead of treating it as free. Verify the adapter without an external transport. |
| AC-6: model hints and skills | Document all five opt-in endpoints and pricing while preserving local Motion Graphic / AE priority and the project's allowlist. Identify the endpoints as Core Model Gateway routes outside the plugin's built-in generation enum. |
| Plugin AC-7: delivery evidence | Run isolated Orca gates and a Chromium custom editor session; compare the three protected files to `origin/main`. Publish for CI and review against `main`. |
| Snapshot regression | Verify the protected manifest and package bytes in a clean export using SHA-256 baselines, without requiring Git metadata. |
