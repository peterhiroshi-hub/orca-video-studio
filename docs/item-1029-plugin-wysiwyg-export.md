# Item #1029: Offline preview and export

Use Core PR #35 as the single source for the preview, export modal and director
instructions. Expose the same context formatter through the headless schema
entry so Worker tests can exercise it without loading the editor.

| Scope | Acceptance |
| --- | --- |
| AC-4 director context | Direct real recordings to local media replacement and discourage oversized overlays; keep the 3 KiB context bound. |
| AC-5 editor | Measure storyboard, lower third and S1 separately. Warn on unbound media and respect the plugin's export capabilities. |
| Round 1 export guard | Pin Core `b344ec75decb81e2c16ea193c558ff8511089d7d`. Require draft consent across tracks; distinguish silent storyboard-only output from mixed output that retains real footage. |
| Offline delivery | Compare canonical and symlink builds, verify nine chunk hashes and sizes, exercise merge and Worker isolation from a clean archive. |
