# Item #882: Offline fal model discovery in the Orca plugin

| Scope | Design and verification |
| --- | --- |
| AC-6: nine offline vendor files | Rebuild from Core `cf2b74b0e3fc644012520bbd9efa15091ede158d` with the offline-only entry; verify hashes, exact inventory, size, and forbidden browser APIs. |
| AC-6: browse and manage presets | The custom editor adapter uses Core's local catalog search. The shared modal owns pagination, filters, capability badges, and allowlist toggles. Verify the adapter and the custom editor without an external transport. |
| AC-6: model hints and skills | Document all five opt-in endpoints and pricing while preserving local Motion Graphic / AE priority and the project's allowlist. Keep the existing MCP proposal contract. |
| Plugin AC-7: delivery evidence | Run isolated Orca gates and a Chromium custom editor session; compare the three protected files to `origin/main`. Publish for CI and review against `main`. |
