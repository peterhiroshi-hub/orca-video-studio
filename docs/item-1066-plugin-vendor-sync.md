# Item #1066: long-dialog offline sync

Regenerate the nine offline files from Core PR #39 R2
(`4ff925b2a90864aff218ebaf7f56a8699cf10d9a`) using `scripts/sync-workbench-ui.mjs`.
Verify the shipped bytes against both commit pins, the recorded hashes and the
strict 512 KiB limit (also below 518 KiB for components).

| Core boundary | Plugin verification |
| --- | --- |
| WorkbenchApp polling | Working replies renew the idle deadline up to the wall-clock cap; transient failures block on the third strike. |
| Terminal poll outcome | `Orca 对话异常结束` blocks immediately without waiting for three transient failures. |
| WorkbenchApp history | A completed reply from the matching bot removes its pending turn before history merges. |
| Desktop `apps/desktop/src/main/ipcHandlers.ts` | `retainUntil` extends receipt retention in the host. It is outside the sandbox bundle and cannot be verified by a UI-only test. |
