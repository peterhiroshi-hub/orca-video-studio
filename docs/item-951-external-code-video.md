# Item #951 — External rendered media bridge

The Node MCP server probes explicitly named local skills and executables, and verifies
workspace-local rendered files before queuing an import. The existing sidebar approval
channel owns insertion, revision/lock rechecks, and editor and project-file synchronization.
T1 creates an unadopted candidate; V1 appends a saved clip.

| Acceptance | Evidence |
| --- | --- |
| AC-3: Probe, verified proposal, human approval, skill and Manim compatibility | Stdio and approval regressions with real media |
| AC-4: Pinned, offline editor and package-license boundary | Two Core builds, nine chunk digests and package scan |
| AC-5: Reject malformed, escaped, locked and stale writes | Isolated regression suite with byte-for-byte state checks |
| AC-6: Settings and plugin delivery | Offline Chromium snapshots, Orca gates and exact-head CI |
