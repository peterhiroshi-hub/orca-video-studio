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

## Round 1 QA

| Acceptance | Design and verification |
| --- | --- |
| Live authority | Use the Core Bridge v1 revision gate before opening the local state store. Test equal and diverged local revisions against the live revision. |
| T1 round-trip | Carry track flags and lock metadata through the Core projection; reconcile rendered clips by ID while retaining ordinary bridge entries. |
| Cold rejection | Read a snapshot before acquiring the state lock and recheck it before writing. Confirm rejection leaves no `.ovs` directory. |
| Offline vendor | Compare two builds across all nine files at the clean Core QA pin. Allow only known external-engine metadata in the vendor license check. |
| Responsive editor | Give the project title room to wrap while keeping the existing controls. Check title dimensions and Settings in offline Chromium. |
