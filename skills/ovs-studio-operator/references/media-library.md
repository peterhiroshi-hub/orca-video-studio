# Media Library, Structured Assets & Track Placement

Use this manual when inspecting project media, registering reusable character/product/scene references, reusing assets across shots, or placing clips onto multi-track timelines.

## 1. Querying Project Media & Asset References
1. Call `ovs_get_active_session` to resolve `activeProjectPath`.
2. Call `ovs_timeline_inspect` to read `availableMedia` and current `tracks` (`V1`/`V2`/`A1`/`A2`/`S1`) on the active timeline, and `ovs_manage_timelines` (`action: "list"`) when auditing cross-cut media usage across timelines.
3. Call `ovs_get_state` to inspect `assetLocks`, `saved_clips`, `candidate_takes`, `voiceProfiles`, and `syncAnchors`.
4. To pin a consistency lock explicitly on an existing asset, call `ovs_upsert_asset_lock` (and `ovs_upsert_voice_profile` for voice consistency). For cross-project Soul/SKU/BrandKit inheritance without re-uploading, use `ovs_manage_shared_creative_memory`, `ovs_manage_brandkit`, `ovs_generate_cover_variants`, and `ovs_import_product_url`. For pre-publish virality heatmaps (`assets/virality/attention-heatmap-*.png`) and Dual-Brain Gate reports registered in `assetReferences` without mutating `tl_main`, call `ovs_evaluate_virality_and_attention`.

### Workbench Zero-Reflow Overlay Resource Library (Human UI)
- In the Studio desktop workbench, creators inspect the unified deduplicated project index (`assetReferences`, `<project>/assets/`, `<project>/renders/`, `<project>/previews/`, all `project.timelines`, and authorized local imports) inside the default-collapsed zero-reflow overlay drawer via the floating edge toggle or **`Cmd+Shift+L`** (`Ctrl+Shift+L`), and press **`Esc`** to close Lightbox previews or the drawer (click outside auto-closes unless pinned).
- Creators can filter by category, search/sort, preview media through `ovs-media://` URLs, reveal verified non-symlink files in Finder, place items onto semantic `V1`/`V2`/`A1`/`A2` tracks, or save any item into `.ovs.json` (`assetReferences`) so bots can immediately reuse it via `assetIds` or `ovs_upsert_asset_lock`.

## 2. Structured Registration (`registerAsAsset`)
When generating new hero media via `ovs_invoke_provider_model`, pass `registerAsAsset` so the generated output is persisted under `<project>/assets/<category>/` and idempotently registered in `.ovs.json` (`assetReferences`):
- `kind`: `"character"` | `"product_sku"` | `"scene"` | `"brand_palette"` | `"lut_preset"` | `"3d_model"` | `"3d"` | `"audio"`
- `name`: human-readable asset name (e.g. `"Lead Presenter"`, `"Hero Bottle SKU"`)
- Optional fields:
  - `assetId`: stable ID for cross-shot reuse and updates (`replaceExisting: true` when intentionally updating)
  - `description`: concise visual description
  - `canonicalTraitTokens`: consistency trait tokens (e.g. `["matte-black", "amber-label"]`)
  - `seedAnchor`: integer seed anchor
  - `framingAnchor`: `"close_up"` | `"medium"` | `"wide"` | `"product_hero"`

## 3. Cross-Shot Reuse (`assetIds`)
On follow-up `ovs_invoke_provider_model` calls (e.g. I2V, new angles, product scenes):
- Pass `assetIds: ["<assetId>"]` instead of re-uploading or guessing file paths.
- The MCP runtime resolves the registered reference URIs and automatically injects them into the model's OpenAPI 3.0 reference fields strictly after preflight, budget, and approval checks (never overwriting explicit caller fields).

## 4. Safe Path Authorization & Track Placement (`placeOnTrack`)
Only workspace-contained, non-symlink files are accepted by Studio tools (`403` / `SANDBOX_VIOLATION` on path escapes or symlinks).

### Direct Placement After AI Generation
Pass `placeOnTrack` on `ovs_invoke_provider_model`:
- `enabled: true`
- `targetTrack`: semantic target track — `"V1"` (primary footage), `"V2"` (alpha HUD / overlay / B-roll), `"A1"` (music bed), `"A2"` (SFX / dialogue), or `"S1"` (subtitles)
- `startSec`: exact timeline start time in seconds (`>= 0`)
- `title`: optional clip label
- `replaceTrack`: set `true` only when intentionally replacing an entire track's content

### Local Renders, Layer/Mask Assets & Manual Timeline Placement
1. Verify workspace-local external engine outputs (HyperFrames / Remotion / Blender / Manim) with `ovs_probe_external_video_engines` and import via `ovs_import_rendered_clip` (`filePath`, `engineId`, `expectedRevision`, `targetTrack: "T1" | "V1"`).
2. Decompose stills into `2..9` RGBA layers under `assets/layers/` via `ovs_decompose_image_layers` and track video masks under `assets/masks/` via `ovs_track_object_mask` (auto-registered in `assetReferences` for depth-occluded `V1`/`V2`/`V3` compositing).
3. Promote approved candidate takes via `ovs_promote_take` (host-locked `applyMode: "propose_only"` when human confirmation is required), or append non-destructive Editing Room takes (`0 B` master media mutation) via `ovs_surgical_edit_shot`.
4. Perform frame-exact placement, trims, splits, beat snapping, `1.0x` dead-air removal (`ovs_cut_dead_air` + `ovs_analyze_audio_waveform` + `ovs_transcribe_word_timestamps`), frame-locked foley/SFX (`ovs_score_timeline_sfx` on `A_SFX`/`A_BGM`), or subtitles with `ovs_propose_timeline_edit` (`insert_clip`, `move_clip`, `split_clip`, `trim_clip`, `snap_to_beats`, `upsert_subtitle_cue`) using the latest `expectedRevision` from `ovs_timeline_inspect`.
