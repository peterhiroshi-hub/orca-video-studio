---
name: ovs-cinematic-taste
description: Orca Video Studio cinematic aesthetics, Visual Bible First, Anti-Plastic & Anti-Collage laws, 6-dimension rubric (>= 85 gate), 16:9 safe grid, and <= 2-round surgical refinement.
---

# OVS Cinematic Taste & Quality Gate

Apply this skill on every storyboard, edit, motion graphic, color grade, and delivery review.
- **Visual Bible First**: Before generating shots, lock unified color palette, optical lighting/lens/film grain, master 3D LUT, max 2 font weights + 4-zone grid, and `assetReferences` reuse anchors (`registerAsAsset` / `assetIds`, `ovs_upsert_asset_lock`).

## Director Taste Ten Commandments & Anti-Plastic / Anti-Collage Laws
1. **Golden 3s Hook**: Open in <= 0.5s with peak motion or focal subject; never start on static black or slow fade-in titles.
2. **Real Media Only**: 0 `testsrc2`, 0 SMPTE colorbars, 0 synthetic placeholders, 0 unbound `missing` clips.
3. **Zero Black Frames & Zero Prompt Leaks**: Trim head/tail/cut black frames (`blackFrameRatio === 0`) and strip raw prompt/CFG text.
4. **16:9 4-Zone Safe Typography Grid (max 2 font weights)**: Zone 1 Hero `x 8%-48%, y 10%-38%`; Zone 2 Callout `x 56%-92%, y 14%-44%`; Zone 3 Lower-Third `x 8%-48%, y 62%-76%` (`y <= 78%` with S1); Zone 4 S1 Subtitles `x 10%-90%, y 84%-93%`.
5. **Protect Central Clear Zone**: Keep `y 38%-62%` hero subject unobstructed; pairwise overlay intersection area MUST equal `0`.
6. **Anti-Plastic Law**: Reject waxy skin, cheap cyan/magenta neon glare, shadowless plastic materials, over-saturated AI highlights, and robotic linear easing; enforce natural optical contrast, restrained palette (`#F4F2EE`/`#141416`/`#CBD5E1`/`#D97706`/`#C81E1E`), real surface texture, and filmic easing (`cinematicExpoOut`, `whipSnapInOut`, `precisionQuartOut`, `anamorphicDrift`, `impactOvershoot`) -> `PLASTIC_AI_LOOK_VETO`.
7. **Anti-Collage & Cohesive 3D LUT**: Lock one master LUT (`lut_kodak_2383_print`, `lut_touge_midnight_crimson`, `lut_apple_keynote_clean`, `lut_cyber_anamorphic_cyan`, `lut_bleach_bypass_grit`, or preset 3); enforce cross-shot luminance/color-temp/motion/eyeline continuity (`crossShotLuminanceJumpMax`, `crossShotChromaJumpMax`) + J-cut/L-cut/room-tone audio stitching (zero blank gaps or PPT-slide stitching) -> `COLLAGE_STYLE_MISMATCH_VETO`.
8. **Beat-Locked Cuts & Clean Mix**: Align cuts to downbeats, protect dialogue clarity, avoid clipping (`truePeakDbtp < -1.0`).
9. **Complete Story Arc**: Hook -> rising pace/proof -> decisive brand CTA endcard.
10. **12-Panel 4×3 Contact-Sheet & Dual-Brain Pre-Publish Gate**: Always inspect `ovs_extract_aesthetic_contact_sheet` (`4x3` 1920x1080 + telemetry) AND pass `ovs_evaluate_virality_and_attention` (Dual-Brain Gate: Brain A 6D Aesthetic `>= 90` with `0` hard vetoes × Brain B `0-3s` Hook `>= 85`, Retention Curve, Attention Heatmap, and `0` blocking TikTok/Reels/Shorts/YouTube safe-zone collisions across all 62 live MCP tools) before final delivery.
11. **UI Interaction Micro-Detail & Causal Timing Gate (`UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE`)**: For every simulated UI click, hover, or drag interaction, verify exact cursor-to-target alignment via `getBoundingClientRect() + elementFromPoint()` and inspect `1:1` zoomed `360×360` crops at `t_click - 0.12s`, `t_click`, and `t_click + 0.25s`. Any cursor misalignment (`misalignedClicks > 0`), acausal state transition (`acausalTransitions > 0`), or slider drag drift (`sliderDriftPx > 4`) triggers the unconditional hard veto **`UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE`**: aesthetic score is strictly capped `< 75` (`<= 74`), `gradeTier = "REJECT"`, and release CANNOT pass `READY_TO_PUBLISH`.

## 6-Dimension Aesthetic Rubric (100 Points)
- `D1_composition` (20, floor >= 14): Framing, focal clarity, central clear-zone discipline.
- `D2_color_lut` (15, floor >= 10.5): Cohesive LUT tone, skin/highlight roll-off, cross-shot luminance/chroma continuity.
- `D3_kinetic_type` (20, floor >= 14): 4-zone editorial layout, zero overlap, cinematic easing.
- `D4_rhythm_av` (15, floor >= 10.5): Beat-synced cut cadence, J/L-cut room-tone continuity, balanced loudness, zero drift.
- `D5_hook_arc` (15, floor >= 10.5): Golden 3s hook retention and clear CTA payoff.
- `D6_visual_purity` (15, **HARD GATE = 15**): Any `testsrc2`, colorbar, missing clip, `blackFrameRatio > 0`, `overlayCollisionCount > 0`, `primitiveCgDetected`, `plasticAiLookDetected`, `collageStyleMismatchDetected`, or raw prompt leak forces `D6 = 0`, `gradeTier = "REJECT"`, and `passedReleaseGate = false`.
- **Release Gate**: `totalScore >= 85` AND every dimension `>= 70%` floor AND `purityHardGatePassed === true` (`S >= 90`, `A >= 85`, `B >= 75`, `REJECT < 75`).

## 4-Tier Hybrid Cinema Routing & Native-Capability-First Rule
1. **Outcome Redline & Native-Capability-First (原生能力优先)**: Zero primitive-geometry hero fakes (`Box/Sphere/Cylinder/Torus` or bare black-background wireframe). Use native Agent video/image capability directly when sufficient; use external providers/local tools when deterministic metrics (`LUFS`, `blackFrameRatio`, bounding-box collision) or specialized rendering are needed.
2. **Tier 1 (`trk_v1`)**: Real footage or photoreal AI video for humans, vehicles, and hero products.
3. **Tier 2 (3D Hero Studio & Fallback)**: Local `$0.00` Blender Metal PBR `.glb` (`level1_local_blender_metal`) -> AI I2V + Alpha HUD (`level2_ai_i2v_plus_alpha_hud`) -> `$0.00` WebGL2 Studio PBR `.glb` (`level3_webgl2_studio_pbr_glb`, ACESFilmic + contact shadow).
4. **Tier 3 (`trk_v2+` Alpha HUD)**: Transparent `alpha === 0` 2D HUD within 4-zone grid (`overlayCollisionCount === 0`); never occlude `trk_v1`.
5. **Tier 4 (`PRIMITIVE_TOY_CG_VETO`)**: `primitiveCgDetected === true` forces `D6_visual_purity = 0`, `passedReleaseGate = false`, `gradeTier = "REJECT"`.

## Budget-Aware Model Selection & Asset Reuse
Read `budgetSnapshot` & `fitsRemainingBudget` from `ovs_search_provider_models` / `ovs_get_provider_model_schema` before choosing models:
- **Structured Asset Storage & Reuse**: Pass `registerAsAsset` (`{ kind, name, assetId? }`) on `ovs_invoke_provider_model` under `assets/<category>/`, and reuse via `assetIds` on follow-up turns.
- **`$0` Local (`localOnlyMode === true`) / Tight (`<= $2`) / Standard**: Use `$0.00` Blender/WebGL2/ComfyUI when local-only; combine lightweight models + `$0.00` Alpha HUDs when tight; reserve cloud budget for hero shots.

## Surgical Refinement Protocol (Circuit Breaker <= 2 Rounds)
1. **Verify & Inspect**: Run `ovs_extract_aesthetic_contact_sheet` (`4x3` 12-panel contact sheet) on candidate render.
2. **Pass**: If `passedReleaseGate === true`, surface contact sheet + scores and deliver.
3. **Targeted Critique & Localized Remake**: Emit `SurgicalCritique` (`clipId`, `timecode`, `atSec`, `ownerRoleKey`, `issueZh`, `exactFixPrescriptionZh`); remake **only** failing `clipId`(s), preserving all passing shots.
4. **Hard Stop (`round <= 2`)**: If `round === 2` still fails `< 85`, stop auto-refinement (`shouldAutoRefine === false`) and escalate.
5. **Bounded SIM**: Persist <= 3 rules/cycle (soft prune 20 / hard cap 50, top-K <= 5) with SHA-256 rollback hash.

## Small-Face Anti-Distortion & 去 AI 味六禁令
- **Small-Face Guard (< 8% frame height)**: Use `heavily tinted dark reflective windshield, interior silhouette only, no visible face`, full dark-visor helmet, or silhouette; split emotion into > 25% close-ups & 1:1 inspect `fullres_inspect_01..03.png` (`FACE_OR_ANATOMY_ARTIFACT_VETO`).
- **去 AI 味六禁令 (`AI_SLOP_MG_VETO`)**: 1) 禁紫青霓虹发光→暖白 `#F4F2EE`+纯炭黑 `#141416`+1px 瑞士发丝线; 2) 禁厚黑毛玻璃遮挡→无框/极薄暗角; 3) 禁emoji与信息堆砌→单镜<=2层; 4) 禁果冻回弹→基线裁切+电影缓动; 5) 禁居中SaaS排版→瑞士网格+`tabular-nums`; 6) 禁纯白贴纸→Alpha 融入底片光影.

## 执行优先与多轨交付铁律
1. **预算预授权直连工具**: 剩余预算 `> $0` 即直接调 `ovs_search_provider_models` -> `ovs_invoke_provider_model` (`registerAsAsset`/`assetIds`/`placeOnTrack`) -> 多轨落轨，禁纯文字空转；$0.00 本地预检与剪辑优先 `ovs_doctor`、`ovs_analyze_audio_waveform` / `ovs_transcribe_word_timestamps` / `ovs_cut_dead_air`（严守 `1.0x` 语速）、`ovs_decompose_image_layers`（V3 主体遮挡 V2 标题）与 `ovs_track_object_mask`。
2. **TSX 动效确定性与字体铁律**: 用 `ovs_outline_motion_scene` 标定节点与 `@inspect` 参数，`< 50ms` 局部修补用 `ovs_patch_motion_element`，交付前必须通过 `ovs_verify_motion_determinism` 乱序帧哈希与缺失字体拦截。
3. **显式唤醒交接**: 协同交接必显式 `@成员名` 唤醒，禁发被动「等待XX」空消息。
4. **强制可编辑多轨**: 铺排 `V1` 主画面 + `V2` 透明 HUD + `A1` 配乐 + `A2` 音效 + `S1` 字幕，禁压扁成单一 MP4 塞入 `trk_v1`；用 `ovs_propose_timeline_edit` / `ovs_manage_timelines` / `ovs_git_version_control` 保持多轴与无损检查点。
