---
name: ovs-cinematic-taste
description: Orca Video Studio cinematic aesthetics, 6-dimension rubric (>= 85 gate), 16:9 safe grid, LUT look discipline, and <= 2-round surgical refinement protocol.
---

# OVS Cinematic Taste & Quality Gate

Apply this skill on every storyboard, edit, motion graphic, color grade, and delivery review.

## Director Taste Ten Commandments
1. **Golden 3s Hook**: Open in <= 0.5s with peak motion or focal subject; never start on static black or slow fade-in titles.
2. **Real Media Only**: 0 `testsrc2`, 0 SMPTE colorbars, 0 synthetic placeholders, 0 unbound `missing` clips.
3. **Zero Black Frames & Zero Prompt Leaks**: Trim all head/tail/cut black frames (`blackFrameRatio === 0`) and strip raw prompt/CFG text from overlays.
4. **16:9 4-Zone Safe Typography Grid**:
   - Zone 1 Hero Headline: `x 8%-48%, y 10%-38%`
   - Zone 2 Telemetry Callout: `x 56%-92%, y 14%-44%`
   - Zone 3 Lower-Third Card: `x 8%-48%, y 62%-76%` (strictly `y <= 78%` when S1 is on)
   - Zone 4 S1 Subtitle Band: `x 10%-90%, y 84%-93%`
5. **Protect Central Clear Zone**: Keep `y 38%-62%` hero subject unobstructed; pairwise overlay intersection area MUST equal `0`.
6. **Cinematic Easing Only**: Use named curves (`cinematicExpoOut`, `whipSnapInOut`, `precisionQuartOut`, `anamorphicDrift`, `impactOvershoot`); avoid raw linear motion.
7. **Cohesive 3D LUT Grade**: Lock one cinematic look (`lut_kodak_2383_print`, `lut_touge_midnight_crimson`, `lut_apple_keynote_clean`, `lut_cyber_anamorphic_cyan`, `lut_bleach_bypass_grit`, or preset 3) across scenes; avoid harsh luma jumps or clipped highlights.
8. **Beat-Locked Cuts & Clean Mix**: Align cuts to musical downbeats, protect dialogue clarity, avoid clipping (`truePeakDbtp < -1.0`).
9. **Complete Story Arc**: Hook -> rising pace/proof -> decisive brand CTA endcard.
10. **Contact-Sheet Proof Before Claim**: Always inspect `ovs_extract_aesthetic_contact_sheet` (`4x3` 1920x1080 + telemetry) before declaring ready.

## 6-Dimension Aesthetic Rubric (100 Points)
- `D1_composition` (20 pts, floor >= 14): Framing, focal clarity, central clear-zone discipline.
- `D2_color_lut` (15 pts, floor >= 10.5): Cohesive LUT tone, skin/highlight roll-off, scene consistency.
- `D3_kinetic_type` (20 pts, floor >= 14): 4-zone editorial layout, zero overlap, cinematic easing.
- `D4_rhythm_av` (15 pts, floor >= 10.5): Beat-synced cut cadence, balanced loudness, zero drift.
- `D5_hook_arc` (15 pts, floor >= 10.5): Golden 3s hook retention and clear CTA payoff.
- `D6_visual_purity` (15 pts, **HARD GATE = 15**): Zero-tolerance veto. Any `testsrc2`, colorbar, missing clip, `blackFrameRatio > 0`, `overlayCollisionCount > 0`, `primitiveCgDetected`, or raw prompt leak forces `D6 = 0`, `gradeTier = "REJECT"`, and `passedReleaseGate = false`.
- **Release Gate**: `totalScore >= 85` AND every dimension `>= 70%` floor AND `purityHardGatePassed === true` (`S >= 90`, `A >= 85`, `B >= 75`, `REJECT < 75` or hard-gate fail).

## 4-Tier Hybrid Cinema Routing & Native-Capability-First Rule
1. **Outcome Redline & Native-Capability-First (原生能力优先)**: Prioritize cinematic quality with zero primitive-geometry hero fakes (`Box/Sphere/Cylinder/Torus` or bare black-background wireframe). If the Agent natively supports viewing video/images or generating media, use its native capability directly without mechanically forcing an external tool; supplement with external AI providers or local tools/code only when native capability is insufficient or when deterministic metrics (e.g. `LUFS`, `blackFrameRatio`, bounding-box collision) are required.
2. **Tier 1 (Primary Real/AI Hero Footage -> `trk_v1`)**: Use real footage or native/authorized AI video generation for photoreal humans, vehicles, and hero products.
3. **Tier 2 (3D Hero Studio Render & 3-Tier Lossless Fallback)**: Use local `$0.00` Blender Metal PBR `.glb` (`level1_local_blender_metal`) -> if missing and paid AI allowed, AI I2V + Alpha HUD (`level2_ai_i2v_plus_alpha_hud`) -> otherwise offline `$0.00` WebGL2 Studio PBR `.glb` (`level3_webgl2_studio_pbr_glb`, RoomEnvironment + ACESFilmic + contact shadow).
4. **Tier 3 (Alpha Transparent 2D HUD -> `trk_v2+`)**: Render HyperFrames/Remotion/2D telemetry strictly with `alpha === 0` transparent background (ProRes 4444 / VP9 Alpha / RGBA PNG) and composite via `overlay=format=auto` within the 4-zone grid (`overlayCollisionCount === 0`); never occlude `trk_v1`.
5. **Tier 4 (Anti-Toy-CG Hard Veto)**: `primitiveCgDetected === true` (`PRIMITIVE_TOY_CG_VETO`) forces `D6_visual_purity = 0`, `passedReleaseGate = false`, and `gradeTier = "REJECT"`.

## Budget-Aware Model Selection & Asset Reuse
Read `budgetSnapshot` & `fitsRemainingBudget` from `ovs_search_provider_models` / `ovs_get_provider_model_schema` before selecting external models:
- **Structured Asset Storage & Reuse**: Pass `registerAsAsset` (`{ kind, name, assetId? }`) on `ovs_invoke_provider_model` to persist outputs under `assets/<category>/` in `.ovs.json`, and pass `assetIds` on follow-up turns for automatic reference injection without re-querying.
- **`$0` Local-Only (`localOnlyMode === true`)**: Use `$0.00` Blender PBR / WebGL2 / local ComfyUI only (`fitsRemainingBudget === false` for paid external models).
- **Tight Budget (`<= $2` remaining)**: Choose lightweight models (`fitsRemainingBudget === true`) + local `$0.00` Blender/motion-graphics; skip costly multi-shot cloud I2V.
- **Standard/High Budget**: Reserve cloud spend for hero I2V shots & core SFX; keep supporting titles/HUDs on `$0.00` local Alpha layers.

## Surgical Refinement Protocol (Circuit Breaker <= 2 Rounds)
1. **Verify**: Run `ovs_extract_aesthetic_contact_sheet` on the rendered candidate.
2. **Pass**: If `passedReleaseGate === true`, surface contact sheet + scores and proceed to delivery.
3. **Surgical Critique (`< 85` or veto)**: Emit targeted `SurgicalCritique` entries (`clipId`, `timecodeRange`, `ownerRoleKey`, `issueZh`, `exactFixPrescriptionZh`).
4. **Local Fix Only**: Re-render or re-grade **only** the violating `clipId`(s) — never regenerate passing scenes.
5. **Re-Verify & Hard Stop (`round <= 2`)**: Re-run `ovs_extract_aesthetic_contact_sheet`. If `round === 2` still fails `< 85`, **STOP auto-refinement immediately** (`shouldAutoRefine === false`) and escalate the best candidate to the creator.
6. **Bounded SIM**: Persist at most 3 high-signal rules per cycle (soft prune 20 / hard cap 50, top-K <= 5 retrieval) with pre-mutation SHA-256 rollback hash.

## Small-Face Anti-Distortion Iron Law
- **Small-Face Guard (< 8% frame height)**: Any exterior, vehicle, wide, or crowd shot where a human face is < 8% of frame height MUST use `heavily tinted dark reflective windshield, interior silhouette only, no visible face`, full dark-visor helmet, or pure silhouette.
- **Close-Up Split & 1:1 Inspection**: Split human emotion into an independent > 25% frame-height close-up; always inspect the first frame & `fullResInspectionFrames` (`fullres_inspect_01..03.png`) at 1:1 native resolution before expensive I2V generation (`faceOrAnatomyArtifactDetected` -> `FACE_OR_ANATOMY_ARTIFACT_VETO`, `D6 = 0`).

## 去 AI 味六禁令 (Anti-AI-Slop MG Craft)
1. 禁紫青/蓝紫霓虹渐变与荧光发光描边：改用暖白 `#F4F2EE`、纯炭黑 `#141416`、1px 瑞士发丝线与单一克制品牌色（`#CBD5E1`/`#D97706`/`#C81E1E`）。
2. 禁厚黑毛玻璃大卡片遮挡实片：改无框或极薄暗角。
3. 禁信息堆砌/花哨进度条/emoji：单镜最多主副 2 层信息，0 emoji。
4. 禁线性/弹簧果冻回弹：强制基线裁切揭示 + 1px 发丝线 + `precisionQuartOut`/`cinematicExpoOut`。
5. 禁死板居中 SaaS 仪表盘排版：强制瑞士网格非对称排版 + 留白 + 字重极反差 + `tabular-nums`。
6. 禁生硬纯白贴纸感：暖白 `#F4F2EE` + Alpha 透明无缝融入底片光影；`aiSlopMgDetected` 触发 `AI_SLOP_MG_VETO`（`D6 = 0`）。

## 执行优先与多轨交付铁律
1. **预算预授权直连工具**：剩余预算 `> $0` 即创作者预授权，直接调 `ovs_search_provider_models` → `ovs_invoke_provider_model`（带 `registerAsAsset`/`assetIds` 与可选 `placeOnTrack` 直接上轨）→ 多轨 `import_local_media`/`upsert_subtitle` 交付可播工程，禁纯文字方案空转或仅在正文贴原始路径。
2. **显式唤醒交接**：协同交接必须显式 `@成员名` 唤醒，禁发被动「等待XX」空消息。
3. **强制可编辑多轨**：默认铺排 `V1` 主画面 + `V2` 透明 HUD + `A1` 配乐 + `A2` 音效 + `S1` 字幕，产媒必经 `placeOnTrack` 或末尾 `ovs-actions` 的 `import_local_media` 自动上轨，禁压扁成单一 MP4 塞入 `trk_v1`。
4. **多时间轴协同 (`ovs_manage_timelines`)**：需衍生版本（竖屏/多语言/备选剪辑）时，调 `ovs_manage_timelines` 创建、切换或复制多条时间轴，保持主轴无损。
5. **本地版本检查点 (`ovs_git_version_control`)**：重大剪辑调色前后调 `ovs_git_version_control` 创建本地 Git 检查点并支持无损回滚；严禁写入任何明文密钥。
