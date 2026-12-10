---
name: ovs-external-code-video
description: Render code-driven media locally with a shared HyperFrames or Remotion Skill and submit a verified human-review proposal to Orca Video Studio.
---

# External code video

Use a finite local timeline (zero infinite canvas). Keep rendering `headlessOnly: true`.

1. Call `ovs_probe_external_video_engines` with `{}`. It only checks local Skills
   and CLI versions. If neither engine is ready, use the `$0.00` offline
   `builtin_baseline`: `ovs_apply_motion_graphic`, `ovs_apply_3d_motion`,
   `ovs_apply_programmatic_motion`, or `ovs_apply_math_explainer`.
2. For the `external_enhanced` path, use the installed global HyperFrames Skill
   (Apache-2.0, preferred) or your own licensed Remotion Skill (BYO:
   teams of up to 3 may use the free license; teams of 4 or more and commercial
   automation require an official Remotion license). Render an actual `.mp4` or
   `.mov` inside the current workspace, for example `.ovs/renders/intro.mp4`.
3. Read the latest `revision` with `ovs_get_state`. Call `ovs_import_rendered_clip`
   with the rendered `filePath`, `engineId`, `expectedRevision`, and
   `applyMode: "propose_only"`. Use `targetTrack: "T1"` for a candidate take
   (default) or `"V1"` for a saved main-track clip. A human reviews and approves
   the proposal from the sidebar. For a stale revision, refresh and use the
   conflict response's `currentRevision` when it reflects a newer saved project.
