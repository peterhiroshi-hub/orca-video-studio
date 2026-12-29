# Multi-Timeline Manual (`ovs_manage_timelines`)

A single `.ovs.json` project can hold multiple DaVinci-style timelines (e.g. `CN` master cut, `INTL` English cut, `9:16` vertical cut) sharing one media and asset library.

## 1. Supported `ovs_manage_timelines` Actions
All calls operate atomically on the active or specified `.ovs.json` project:
- `list`: Returns `activeTimelineId` and all timelines (`id`, `name`, `trackCount`, `settings`).
- `create`: Creates a new timeline with optional `name`, `width`, `height`, `fps`, and `switchTo` (defaults to switching unless `switchTo: false`).
- `switch`: Switches `activeTimelineId` by `timelineId` (preferred) or unambiguous `name` (rejects ambiguous duplicate names).
- `duplicate`: Clones an existing timeline (`timelineId` or current `activeTimelineId`) with a new `name` and optional `switchTo` — ideal for branching `INTL` or `9:16` from `CN` without mutating the master cut.
- `rename`: Renames `timelineId` (or current `activeTimelineId`) to `name`.
- `delete`: Deletes `timelineId` (protects the last remaining timeline with `LAST_TIMELINE_PROTECTED`).

## 2. Maintaining `CN` and `INTL` Timelines in One Project
1. Keep the primary edit on a clearly named timeline (e.g. `CN 主线 16:9`).
2. Call `ovs_manage_timelines` with `action: "duplicate"`, `name: "INTL 16:9"`, `switchTo: true` to branch an international cut sharing all registered `assets/` and `assetReferences`.
3. On `INTL 16:9`, swap localized voiceover (`A2`), localized subtitles (`S1`), and localized title overlays (`V2`) while leaving `CN 主线 16:9` intact.
4. For vertical social cutdowns, use `action: "create"` or `action: "duplicate"` with `width: 1080, height: 1920, fps: 24`, or call `ovs_reframe_timeline` (`targetAspectRatios: ["9:16", "1:1"]`, `trackingMode: "subject_center"`) to derive non-destructive sibling timelines with safe subtitle/HUD reflow while leaving the source timeline untouched. Product URL campaigns (`ovs_import_product_url` with `createTimelines: true`) also scaffold `#1217`-isolated sibling timelines (`tv_spot`, `product_showcase`, `ugc_review`, `explainer`) without touching `tl_main`.

## 3. Mandatory `activeTimelineId` Verification Before Editing
Top-level `tracks` and `settings` in `.ovs.json` project the currently active timeline. Therefore:
1. **ALWAYS** run `ovs_manage_timelines({ action: "list" })` or `ovs_timeline_inspect` right before calling `ovs_propose_timeline_edit`, `ovs_invoke_provider_model` (`placeOnTrack`), `ovs_apply_transition`, `ovs_apply_motion_graphic`, `ovs_update_grade`, or `ovs_propose_av_sync`.
2. Confirm `activeTimelineId` matches your intended cut (`CN` vs `INTL` vs vertical). If not, call `ovs_manage_timelines({ action: "switch", timelineId: "..." })` first, then re-read `revision` via `ovs_timeline_inspect`.

## 4. Anti-Overwrite Export Per Active Timeline
When delivering multiple timeline cuts:
1. Switch explicitly to timeline A (`ovs_manage_timelines({ action: "switch", timelineId: "<cn_id>" })`), inspect (`ovs_timeline_inspect`), run `ovs_extract_aesthetic_contact_sheet` with a timeline-specific `outputPngPath`, run `ovs_evaluate_virality_and_attention` (`timelineId: "<cn_id>"`) for timeline-isolated Dual-Brain Gate & platform safe-zone verification without touching `tl_main`, and build/verify `ovs_export_plan`.
2. Switch explicitly to timeline B (`ovs_manage_timelines({ action: "switch", timelineId: "<intl_id>" })`), run a distinct `outputPngPath` for `ovs_extract_aesthetic_contact_sheet`, and export to a distinct file name (e.g. `export-cn.mp4` vs `export-intl.mp4`).
3. Never write two timelines to the same output path.
