// Orca Video Studio Custom Editor (`contributes.customEditors`, `frame: "isolated"`).
// Offline self-contained ESM, zero external network requests, zero CDN URLs, zero `eval`,
// zero infinite canvas / node-spaghetti graph.
//
// Uses `WorkbenchHostAdapter` (backed by `orca.plugin.request` + `orca.document.session`),
// in-frame `CommandHistory` (Cmd/Ctrl+Z & Cmd/Ctrl+Shift+Z), and Orca `--orca-*` theme tokens.
import {
  AI_MODEL_CATALOG,
  GRADE_PRESET_CATALOG,
  GRADE_PRESET_IDS,
  LOCKED_HOST_ACTOR,
  promoteTakeState,
  updateGradeState,
  type CandidateTake,
  type GradePresetId,
  type ListExternalConnectorsResult,
  type OtioExportSummary,
  type SavedClip
} from '../bridge-contract'
import { bindUndoRedoShortcuts, CommandHistory } from './history'
import { createOrcaWorkbenchHostAdapter, type WorkbenchHostAdapter } from './host-adapter'
import { EDITOR_CSS } from './styles'
import type { EditorGradeControls, OvsEditorDocument } from './sync'

const ASSET_PACK_PRESETS: readonly {
  id: string
  label: string
  assetId: string
  assetKind: 'product' | 'character' | 'brand_style'
  stylePrompt: string
}[] = [
  {
    id: 'brand_titanium_pack',
    label: 'Titanium Hardware Pack (Product Lock)',
    assetId: 'asset_titanium_wearable_01',
    assetKind: 'product',
    stylePrompt: 'matte titanium anodized bezel, crisp studio rim light, neutral shadow floor'
  },
  {
    id: 'spokesperson_studio_pack',
    label: 'Brand Spokesperson Pack (Character Lock)',
    assetId: 'asset_spokesperson_host_01',
    assetKind: 'character',
    stylePrompt: 'consistent presenter wardrobe, warm key light, shallow 50mm depth of field'
  },
  {
    id: 'cyber_commercial_pack',
    label: 'Editorial Brand Identity Pack (Style Lock)',
    assetId: 'asset_brand_style_01',
    assetKind: 'brand_style',
    stylePrompt: 'high-contrast editorial framing, clean geometric typography safe-zones'
  }
]

const VOICE_BGM_PRESETS: readonly {
  id: string
  label: string
  voiceId: string
  bgmStyle: string
}[] = [
  {
    id: 'builtin_warm_narrator',
    label: 'Built-in Warm Narrator + Synth Pulse 120 BPM',
    voiceId: 'builtin-en-warm-01',
    bgmStyle: 'synth_pulse_120bpm'
  },
  {
    id: 'builtin_crisp_launch',
    label: 'Built-in Crisp Launch + Minimal Percussion 128 BPM',
    voiceId: 'builtin-en-launch-02',
    bgmStyle: 'minimal_percussion_128bpm'
  },
  {
    id: 'builtin_bilingual_brand',
    label: 'Built-in Bilingual Presenter + Ambient Bed 104 BPM',
    voiceId: 'builtin-zh-en-brand-03',
    bgmStyle: 'ambient_editorial_104bpm'
  }
]

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | boolean | undefined>,
  ...children: (Node | string | null | undefined)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === false) continue
      if (v === true) {
        node.setAttribute(k, '')
      } else if (k === 'className') {
        node.className = v
      } else {
        node.setAttribute(k, v)
      }
    }
  }
  for (const child of children) {
    if (child === null || child === undefined) continue
    node.append(typeof child === 'string' ? document.createTextNode(child) : child)
  }
  return node
}

function injectStyles(): void {
  if (document.getElementById('ovs-custom-editor-style')) return
  const style = document.createElement('style')
  style.id = 'ovs-custom-editor-style'
  style.textContent = EDITOR_CSS
  document.head.append(style)
}

export async function mountCustomEditor(options?: {
  root?: HTMLElement
  adapter?: WorkbenchHostAdapter
}): Promise<{ dispose: () => void }> {
  injectStyles()
  const root = options?.root ?? document.body
  const adapter = options?.adapter ?? createOrcaWorkbenchHostAdapter()

  let engineMode: 'builtin_baseline' | 'external_enhanced' = 'builtin_baseline'
  let busyMessage: string | null = null
  let noticeText = 'Ready — 0 external MCPs required. Edit directly or review Bot proposals.'
  let exportPreview: OtioExportSummary | null = null
  let colorScheme: 'light' | 'dark' = 'dark'

  let history!: CommandHistory<OvsEditorDocument>

  const syncHandle = await adapter.subscribeProjectSync((externalDoc) => {
    history.replacePresent(externalDoc)
    noticeText = `Merged external update (rev ${externalDoc.state.revision}) without losing local edits.`
    render()
  })

  history = new CommandHistory<OvsEditorDocument>(syncHandle.getCurrent())

  const unbindTheme = adapter.onThemeChange((theme) => {
    colorScheme = theme.colorScheme
    document.documentElement.dataset.ovsTheme = colorScheme
  })

  // Probe built-in vs optional external connector readiness via `orca.plugin.request` (non-blocking).
  void adapter
    .invokeWorker('studio.list_external_connectors', { actor: LOCKED_HOST_ACTOR })
    .then((res: ListExternalConnectorsResult) => {
      engineMode = res.engineMode
      render()
    })
    .catch(() => {
      engineMode = 'builtin_baseline'
    })

  function applyLocalMutation(updater: (doc: OvsEditorDocument) => OvsEditorDocument): void {
    if (syncHandle.isReadOnly()) {
      noticeText = 'Document is read-only.'
      render()
      return
    }
    const next = updater(history.getPresent())
    const committed = history.push(next)
    syncHandle.commitLocalChange(committed)
    render()
  }

  function handleUndo(): void {
    const prev = history.undo()
    if (!prev) return
    syncHandle.commitLocalChange(prev)
    noticeText = 'Undid last edit.'
    render()
  }

  function handleRedo(): void {
    const next = history.redo()
    if (!next) return
    syncHandle.commitLocalChange(next)
    noticeText = 'Redid edit.'
    render()
  }

  const unbindShortcuts = bindUndoRedoShortcuts(window, {
    onUndo: handleUndo,
    onRedo: handleRedo
  })

  async function handleOneClickRoughCut(): Promise<void> {
    const doc = history.getPresent()
    const brief = doc.brief.trim()
    if (!brief) {
      noticeText = 'Enter a short creative brief before generating a rough cut.'
      render()
      return
    }
    busyMessage = 'Generating rough-cut candidate takes...'
    render()
    try {
      const pack =
        ASSET_PACK_PRESETS.find((p) => p.id === doc.assetPackPreset) ?? ASSET_PACK_PRESETS[0]
      const voice =
        VOICE_BGM_PRESETS.find((v) => v.id === doc.voicePreset) ?? VOICE_BGM_PRESETS[0]

      const [genResult, lockResult, voiceResult] = await Promise.all([
        adapter.invokeWorker('studio.propose_generation', {
          prompt: brief,
          models: ['veo', 'kling', 'runway'],
          actor: LOCKED_HOST_ACTOR,
          applyMode: 'propose_only',
          reason: 'Stage 1 One-Click Production rough-cut generation'
        }),
        adapter.invokeWorker('studio.upsert_asset_lock', {
          expectedRevision: doc.state.revision,
          assetId: pack.assetId,
          assetKind: pack.assetKind,
          name: pack.label,
          stylePrompt: pack.stylePrompt,
          strength: 0.88,
          actor: LOCKED_HOST_ACTOR,
          applyMode: 'propose_only'
        }),
        adapter.invokeWorker('studio.upsert_voice_profile', {
          expectedRevision: doc.state.revision,
          name: voice.label,
          voiceId: voice.voiceId,
          provider: engineMode,
          bgmStyle: voice.bgmStyle,
          targetLufs: -14,
          duckingDb: -12,
          actor: LOCKED_HOST_ACTOR,
          applyMode: 'propose_only'
        })
      ])

      applyLocalMutation((cur) => {
        const nextBatches = genResult.batch
          ? [genResult.batch, ...cur.state.batches.filter((b) => b.batchId !== genResult.batch?.batchId)]
          : cur.state.batches
        const nextLocks = [
          ...cur.state.assetLocks.filter((l) => l.lockId !== lockResult.assetLock.lockId),
          lockResult.assetLock
        ]
        const nextVoices = [
          ...cur.state.voiceProfiles.filter((v) => v.profileId !== voiceResult.voiceProfile.profileId),
          voiceResult.voiceProfile
        ]
        const nextProposals = genResult.batch
          ? [
              ...genResult.batch.takes.map((take) => ({
                proposalId: `prop_${take.takeId}`,
                operation: 'promote_take',
                actor: LOCKED_HOST_ACTOR,
                summary: `${AI_MODEL_CATALOG[take.model].label} take (${take.score.toFixed(2)}) — ${take.previewSummary}`,
                status: 'pending' as const,
                createdAt: Date.now(),
                batchId: genResult.batch!.batchId,
                takeId: take.takeId
              })),
              ...cur.pendingProposals
            ]
          : cur.pendingProposals

        return {
          ...cur,
          stage: 2,
          state: {
            ...cur.state,
            revision: cur.state.revision + 1,
            batches: nextBatches,
            assetLocks: nextLocks,
            voiceProfiles: nextVoices,
            updatedAt: Date.now()
          },
          pendingProposals: nextProposals
        }
      })

      noticeText = `Rough cut generated (${genResult.batch?.takes.length ?? 0} candidate takes, asset lock & voice profile staged). Review proposals in Stage 2.`
    } catch (err) {
      noticeText = `Generation failed: ${err instanceof Error ? err.message : String(err)}`
    } finally {
      busyMessage = null
      render()
    }
  }

  function handleApproveTake(batchId: string, take: CandidateTake): void {
    try {
      applyLocalMutation((cur) => {
        const promoted = promoteTakeState(
          cur.state,
          {
            batchId,
            takeId: take.takeId,
            targetTrackId: 'V1',
            expectedRevision: cur.state.revision,
            actor: 'human-workbench',
            applyMode: 'commit'
          },
          { trustedHostActor: 'human-workbench', surface: 'Custom Editor' }
        )
        return {
          ...cur,
          state: promoted.state,
          pendingProposals: cur.pendingProposals.map((p) =>
            p.takeId === take.takeId ? { ...p, status: 'approved' } : p
          )
        }
      })
      noticeText = `Approved ${take.takeId} onto V1 Main (Cmd/Ctrl+Z to undo).`
    } catch (err) {
      noticeText = `Approve failed: ${err instanceof Error ? err.message : String(err)}`
    }
    render()
  }

  async function handleToggleBeatSnap(enabled: boolean): Promise<void> {
    const doc = history.getPresent()
    applyLocalMutation((cur) => ({ ...cur, beatSnapEnabled: enabled }))
    if (!enabled) {
      noticeText = 'Beat-snap disabled.'
      render()
      return
    }
    try {
      const res = await adapter.invokeWorker('studio.propose_av_sync', {
        expectedRevision: doc.state.revision,
        trackId: 'V1',
        beatBpm: 120,
        snapToleranceMs: 40,
        lipSyncMode: engineMode === 'external_enhanced' ? 'external_phoneme' : 'builtin_vad',
        targetLufs: -14,
        truePeakMaxDbtp: -1,
        actor: LOCKED_HOST_ACTOR,
        applyMode: 'propose_only'
      })
      applyLocalMutation((cur) => ({
        ...cur,
        beatSnapEnabled: true,
        state: {
          ...cur.state,
          syncAnchors: [
            ...cur.state.syncAnchors.filter((a) => a.syncAnchorId !== res.syncAnchor.syncAnchorId),
            res.syncAnchor
          ],
          updatedAt: Date.now()
        }
      }))
      noticeText = `Beat-snap locked at ${res.syncAnchor.beatBpm} BPM (${res.syncAnchor.cutPointsSec.length} cut markers, ${res.syncAnchor.targetLufs} LUFS).`
    } catch (err) {
      noticeText = `AV sync proposal failed: ${err instanceof Error ? err.message : String(err)}`
    }
    render()
  }

  function handleUpdateGradePreset(preset: GradePresetId): void {
    try {
      applyLocalMutation((cur) => {
        const updated = updateGradeState(
          cur.state,
          {
            gradePreset: preset,
            lutIntensity: cur.gradeControls.lutIntensity,
            expectedRevision: cur.state.revision,
            actor: 'human-workbench',
            applyMode: 'commit'
          },
          { trustedHostActor: 'human-workbench', surface: 'Custom Editor' }
        )
        return { ...cur, state: updated.state }
      })
      noticeText = `Look LUT updated to ${GRADE_PRESET_CATALOG[preset].label}.`
    } catch (err) {
      noticeText = `Grade update failed: ${err instanceof Error ? err.message : String(err)}`
    }
    render()
  }

  function handleSliderChange(key: keyof EditorGradeControls, value: number): void {
    applyLocalMutation((cur) => {
      const nextControls: EditorGradeControls = { ...cur.gradeControls, [key]: value }
      if (key === 'lutIntensity') {
        const updated = updateGradeState(
          cur.state,
          {
            gradePreset: cur.state.activeGradePreset,
            lutIntensity: value,
            expectedRevision: cur.state.revision,
            actor: 'human-workbench',
            applyMode: 'commit'
          },
          { trustedHostActor: 'human-workbench', surface: 'Custom Editor' }
        )
        return { ...cur, gradeControls: nextControls, state: updated.state }
      }
      return { ...cur, gradeControls: nextControls }
    })
  }

  async function handleExport(format: 'mp4' | 'otio'): Promise<void> {
    busyMessage = format === 'otio' ? 'Generating DaVinci OTIO export...' : 'Preparing MP4 export plan...'
    render()
    try {
      const summary = await adapter.invokeWorker('studio.export_plan', {
        format,
        actor: LOCKED_HOST_ACTOR
      })
      exportPreview = summary
      const ext = format === 'otio' ? 'otio' : 'export-plan.json'
      const saved = await adapter.saveExportArtifact({
        suggestedName: `${summary.projectId}.${ext}`,
        mimeType: 'application/json',
        data: summary.otioJson
      })
      noticeText =
        saved.status === 'saved'
          ? `Saved ${format.toUpperCase()} artifact (${summary.trackCount} tracks · ${summary.clipCount} clips · ${summary.totalDurationSec}s).`
          : `Prepared ${format.toUpperCase()} export plan (${summary.trackCount} tracks · ${summary.clipCount} clips · ${summary.totalDurationSec}s).`
    } catch (err) {
      noticeText = `Export failed: ${err instanceof Error ? err.message : String(err)}`
    } finally {
      busyMessage = null
      render()
    }
  }

  function renderStage1(doc: OvsEditorDocument): HTMLElement {
    const briefArea = el('textarea', {
      className: 'ovs-textarea',
      'data-testid': 'stage1-brief',
      placeholder: 'Describe your commercial product, audience hook, pacing, and call to action...'
    })
    briefArea.value = doc.brief
    briefArea.addEventListener('change', () => {
      applyLocalMutation((cur) => ({ ...cur, brief: briefArea.value }))
    })

    const packSelect = el('select', { className: 'ovs-select', 'data-testid': 'stage1-asset-pack' })
    for (const pack of ASSET_PACK_PRESETS) {
      const opt = el('option', { value: pack.id }, pack.label)
      if (pack.id === doc.assetPackPreset) opt.selected = true
      packSelect.append(opt)
    }
    packSelect.addEventListener('change', () => {
      applyLocalMutation((cur) => ({ ...cur, assetPackPreset: packSelect.value }))
    })

    const voiceSelect = el('select', { className: 'ovs-select', 'data-testid': 'stage1-voice-bgm' })
    for (const preset of VOICE_BGM_PRESETS) {
      const opt = el('option', { value: preset.id }, preset.label)
      if (preset.id === doc.voicePreset) opt.selected = true
      voiceSelect.append(opt)
    }
    voiceSelect.addEventListener('change', () => {
      applyLocalMutation((cur) => ({ ...cur, voicePreset: voiceSelect.value }))
    })

    const lutSelect = el('select', { className: 'ovs-select', 'data-testid': 'stage1-lut-preset' })
    for (const presetId of GRADE_PRESET_IDS) {
      const opt = el('option', { value: presetId }, GRADE_PRESET_CATALOG[presetId].label)
      if (presetId === doc.state.activeGradePreset) opt.selected = true
      lutSelect.append(opt)
    }
    lutSelect.addEventListener('change', () => {
      const val = lutSelect.value as GradePresetId
      if (GRADE_PRESET_IDS.includes(val)) handleUpdateGradePreset(val)
    })

    const generateBtn = el(
      'button',
      {
        className: 'ovs-btn ovs-btn-primary',
        type: 'button',
        'data-testid': 'btn-one-click-generate',
        disabled: busyMessage !== null || syncHandle.isReadOnly()
      },
      busyMessage ? busyMessage : 'Generate Rough Cut (1-Click)'
    )
    generateBtn.addEventListener('click', () => void handleOneClickRoughCut())

    const selectedPack =
      ASSET_PACK_PRESETS.find((p) => p.id === doc.assetPackPreset) ?? ASSET_PACK_PRESETS[0]

    return el(
      'div',
      { className: 'ovs-card', 'data-stage': '1' },
      el(
        'div',
        { className: 'ovs-card-head' },
        el('h2', { className: 'ovs-card-title' }, 'Stage 1 · One-Click Production'),
        el(
          'span',
          { className: 'ovs-muted' },
          '4 focused inputs · <= 2 clicks to rough cut · zero node graph'
        )
      ),
      el(
        'div',
        { className: 'ovs-field' },
        el('label', { className: 'ovs-label' }, '1. Creative Brief'),
        briefArea
      ),
      el(
        'div',
        { className: 'ovs-grid-2' },
        el(
          'div',
          { className: 'ovs-field' },
          el('label', { className: 'ovs-label' }, '2. Asset Consistency Pack'),
          packSelect,
          el(
            'div',
            { className: 'ovs-muted' },
            `Locked visual anchor: ${selectedPack.assetId} (${doc.state.assetLocks.length} active lock(s))`
          )
        ),
        el(
          'div',
          { className: 'ovs-field' },
          el('label', { className: 'ovs-label' }, '3. Voice & BGM Baseline'),
          voiceSelect,
          el(
            'div',
            { className: 'ovs-muted' },
            'Target loudness: -14.0 LUFS · Auto-ducking: -12 dB'
          )
        )
      ),
      el(
        'div',
        { className: 'ovs-grid-2' },
        el(
          'div',
          { className: 'ovs-field' },
          el('label', { className: 'ovs-label' }, '4. Look LUT Preset'),
          lutSelect
        ),
        el(
          'div',
          { className: 'ovs-field' },
          el('label', { className: 'ovs-label' }, 'Action'),
          el('div', { className: 'ovs-actions' }, generateBtn)
        )
      )
    )
  }

  function renderStage2(doc: OvsEditorDocument): HTMLElement {
    const v1Clips = doc.state.tracks.find((t) => t.trackId === 'V1')?.clips ?? []
    const s1Clips = doc.state.tracks.find((t) => t.trackId === 'S1')?.clips ?? []
    const latestBatch = doc.state.batches[0] ?? null

    const strip = el('div', { className: 'ovs-strip' })
    for (const clip of v1Clips) {
      strip.append(
        el(
          'div',
          { className: 'ovs-clip-card' },
          el('strong', undefined, clip.name),
          el(
            'div',
            { className: 'ovs-muted' },
            `${clip.trackId} · ${clip.startSec}s–${clip.startSec + clip.durationSec}s (${clip.durationSec}s)`
          ),
          el(
            'div',
            { className: 'ovs-actions' },
            el('span', { className: 'ovs-badge' }, GRADE_PRESET_CATALOG[clip.gradePreset].label),
            clip.model
              ? el('span', { className: 'ovs-badge ovs-badge-accent' }, AI_MODEL_CATALOG[clip.model].label)
              : null
          )
        )
      )
    }

    const proposalList = el('div', { className: 'ovs-field' })
    if (latestBatch && latestBatch.takes.length > 0) {
      for (const take of latestBatch.takes) {
        const promoted = take.status === 'promoted'
        const approveBtn = el(
          'button',
          {
            className: promoted ? 'ovs-btn' : 'ovs-btn ovs-btn-primary',
            type: 'button',
            disabled: promoted || syncHandle.isReadOnly()
          },
          promoted ? 'Approved on V1' : 'Approve Take'
        )
        approveBtn.addEventListener('click', () => handleApproveTake(latestBatch.batchId, take))

        const reshootBtn = el(
          'button',
          {
            className: 'ovs-btn',
            type: 'button',
            disabled: busyMessage !== null || syncHandle.isReadOnly()
          },
          'Reshoot'
        )
        reshootBtn.addEventListener('click', () => void handleOneClickRoughCut())

        proposalList.append(
          el(
            'div',
            { className: 'ovs-proposal-row' },
            el(
              'div',
              undefined,
              el(
                'div',
                { className: 'ovs-title-row' },
                el('strong', undefined, `${AI_MODEL_CATALOG[take.model].label} · ${take.takeId}`),
                el('span', { className: 'ovs-badge' }, `Score ${take.score.toFixed(2)}`),
                el('span', { className: 'ovs-badge' }, `${take.durationSec}s`)
              ),
              el('div', { className: 'ovs-muted' }, take.previewSummary)
            ),
            el('div', { className: 'ovs-actions' }, approveBtn, reshootBtn)
          )
        )
      }
    } else {
      const triggerBtn = el(
        'button',
        { className: 'ovs-btn ovs-btn-primary', type: 'button', disabled: busyMessage !== null },
        'Generate Candidate Takes'
      )
      triggerBtn.addEventListener('click', () => void handleOneClickRoughCut())
      proposalList.append(
        el(
          'div',
          { className: 'ovs-proposal-row' },
          el(
            'span',
            { className: 'ovs-muted' },
            'No Bot candidate takes in this document yet. Run Stage 1 or trigger a batch here.'
          ),
          triggerBtn
        )
      )
    }

    const beatCheck = el('input', {
      type: 'checkbox',
      checked: doc.beatSnapEnabled,
      disabled: syncHandle.isReadOnly()
    })
    beatCheck.addEventListener('change', () => void handleToggleBeatSnap(beatCheck.checked))

    const subtitleBox = el('div', { className: 'ovs-field' })
    for (const sub of s1Clips) {
      const subInput = el('input', {
        className: 'ovs-input',
        type: 'text',
        value: sub.name,
        disabled: syncHandle.isReadOnly()
      })
      subInput.addEventListener('change', () => {
        const nextText = subInput.value.trim() || sub.name
        applyLocalMutation((cur) => ({
          ...cur,
          state: {
            ...cur.state,
            revision: cur.state.revision + 1,
            tracks: cur.state.tracks.map((tr) =>
              tr.trackId === 'S1'
                ? {
                    ...tr,
                    clips: tr.clips.map((c: SavedClip) =>
                      c.clipId === sub.clipId ? { ...c, name: nextText } : c
                    )
                  }
                : tr
            ),
            updatedAt: Date.now()
          }
        }))
      })
      subtitleBox.append(
        el(
          'div',
          { className: 'ovs-field' },
          el('label', { className: 'ovs-muted' }, `${sub.clipId} (${sub.startSec}s–${sub.startSec + sub.durationSec}s)`),
          subInput
        )
      )
    }

    return el(
      'div',
      { className: 'ovs-field', 'data-stage': '2' },
      el(
        'div',
        { className: 'ovs-card' },
        el(
          'div',
          { className: 'ovs-card-head' },
          el('h2', { className: 'ovs-card-title' }, 'Stage 2 · Guided Rough-Cut Storyboard (V1 Main)'),
          el('span', { className: 'ovs-muted' }, `${v1Clips.length} saved clip(s)`)
        ),
        strip
      ),
      el(
        'div',
        { className: 'ovs-card' },
        el(
          'div',
          { className: 'ovs-card-head' },
          el('h2', { className: 'ovs-card-title' }, 'Bot Proposals Review (propose_only)'),
          el(
            'span',
            { className: 'ovs-muted' },
            `${doc.pendingProposals.filter((p) => p.status === 'pending').length} pending`
          )
        ),
        proposalList
      ),
      el(
        'div',
        { className: 'ovs-grid-2' },
        el(
          'div',
          { className: 'ovs-card' },
          el('h2', { className: 'ovs-card-title' }, 'Beat-Snap & Audio Sync'),
          el(
            'label',
            { className: 'ovs-toggle-row' },
            el('span', undefined, 'Snap cuts to 120 BPM beat grid (-14 LUFS)'),
            beatCheck
          ),
          el(
            'div',
            { className: 'ovs-muted' },
            `${doc.state.syncAnchors.length} AV sync anchor(s) · ${doc.state.voiceProfiles.length} voice profile(s)`
          )
        ),
        el(
          'div',
          { className: 'ovs-card' },
          el('h2', { className: 'ovs-card-title' }, 'Inline Subtitle & Voice Tweaks (S1)'),
          subtitleBox
        )
      )
    )
  }

  function renderStage3(doc: OvsEditorDocument): HTMLElement {
    const timelineBox = el('div', { className: 'ovs-field' })
    const maxSec = Math.max(
      15,
      ...doc.state.tracks.flatMap((t) => t.clips.map((c) => c.startSec + c.durationSec))
    )
    for (const track of doc.state.tracks) {
      const bar = el('div', { className: 'ovs-track-bar' })
      if (track.clips.length === 0) {
        bar.append(el('span', { className: 'ovs-muted' }, 'Empty track'))
      } else {
        for (const clip of track.clips) {
          const pct = Math.max(8, Math.round((clip.durationSec / maxSec) * 100))
          const seg = el('div', { className: 'ovs-track-seg', title: clip.name }, clip.name)
          seg.style.width = `${pct}%`
          bar.append(seg)
        }
      }
      timelineBox.append(
        el(
          'div',
          { className: 'ovs-track-row' },
          el(
            'div',
            { className: 'ovs-card-head' },
            el('strong', undefined, `${track.name} (${track.kind})`),
            el('span', { className: 'ovs-muted' }, `${track.clips.length} clip(s)`)
          ),
          bar
        )
      )
    }

    const sliderSpecs: readonly {
      key: keyof EditorGradeControls
      label: string
      min: number
      max: number
      step: number
    }[] = [
      { key: 'lutIntensity', label: 'LUT Intensity', min: 0, max: 1, step: 0.05 },
      { key: 'exposure', label: 'Exposure (EV)', min: -2, max: 2, step: 0.1 },
      { key: 'contrast', label: 'Contrast', min: -1, max: 1, step: 0.05 },
      { key: 'saturation', label: 'Saturation', min: 0, max: 2, step: 0.05 },
      { key: 'temperature', label: 'Temperature', min: -1, max: 1, step: 0.05 },
      { key: 'vignette', label: 'AE Vignette', min: 0, max: 1, step: 0.05 }
    ]

    const sliders = el('div', { className: 'ovs-field' })
    for (const spec of sliderSpecs) {
      const currentVal = doc.gradeControls[spec.key]
      const valText = el('span', { className: 'ovs-muted' }, currentVal.toFixed(2))
      const input = el('input', {
        type: 'range',
        min: String(spec.min),
        max: String(spec.max),
        step: String(spec.step),
        value: String(currentVal),
        disabled: syncHandle.isReadOnly()
      })
      input.addEventListener('change', () => {
        handleSliderChange(spec.key, Number(input.value))
      })
      sliders.append(
        el(
          'div',
          { className: 'ovs-slider-row' },
          el('label', { className: 'ovs-label' }, spec.label),
          input,
          valText
        )
      )
    }

    const lutButtons = el('div', { className: 'ovs-actions' })
    for (const presetId of GRADE_PRESET_IDS) {
      const active = doc.state.activeGradePreset === presetId
      const btn = el(
        'button',
        {
          className: active ? 'ovs-btn ovs-btn-primary' : 'ovs-btn',
          type: 'button',
          disabled: syncHandle.isReadOnly()
        },
        GRADE_PRESET_CATALOG[presetId].label
      )
      btn.addEventListener('click', () => handleUpdateGradePreset(presetId))
      lutButtons.append(btn)
    }

    const exportMp4Btn = el(
      'button',
      { className: 'ovs-btn ovs-btn-primary', type: 'button', disabled: busyMessage !== null },
      'Export MP4 Plan'
    )
    exportMp4Btn.addEventListener('click', () => void handleExport('mp4'))

    const exportOtioBtn = el(
      'button',
      { className: 'ovs-btn', type: 'button', disabled: busyMessage !== null },
      'Export DaVinci OTIO'
    )
    exportOtioBtn.addEventListener('click', () => void handleExport('otio'))

    const latestSync = doc.state.syncAnchors[doc.state.syncAnchors.length - 1]
    const qcLabel = latestSync
      ? `Audio/Sync QC: ${latestSync.targetLufs} LUFS · ${latestSync.truePeakMaxDbtp} dBTP · ${latestSync.beatBpm} BPM (${latestSync.lipSyncMode})`
      : 'Audio/Sync QC: -14.0 LUFS · -1.0 dBTP · Ready for EBU R128 verification'

    return el(
      'div',
      { className: 'ovs-field', 'data-stage': '3' },
      el(
        'div',
        { className: 'ovs-card' },
        el(
          'div',
          { className: 'ovs-card-head' },
          el('h2', { className: 'ovs-card-title' }, 'Stage 3 · Focused Multi-Track Timeline'),
          el('span', { className: 'ovs-badge ovs-badge-ready' }, qcLabel)
        ),
        timelineBox
      ),
      el(
        'div',
        { className: 'ovs-grid-2' },
        el(
          'div',
          { className: 'ovs-card' },
          el(
            'div',
            { className: 'ovs-card-head' },
            el('h2', { className: 'ovs-card-title' }, 'LUT / Color / AE Controls (Slider-Only)'),
            el('span', { className: 'ovs-muted' }, '0 infinite canvas · 0 node graph')
          ),
          lutButtons,
          sliders
        ),
        el(
          'div',
          { className: 'ovs-card' },
          el('h2', { className: 'ovs-card-title' }, 'Export & NLE Handoff'),
          el(
            'p',
            { className: 'ovs-muted' },
            'Export a frame-locked MP4 render plan or DaVinci Resolve OpenTimelineIO (.otio v0.16.0) timeline directly from Orca.'
          ),
          el('div', { className: 'ovs-actions' }, exportMp4Btn, exportOtioBtn),
          exportPreview
            ? el('pre', { className: 'ovs-code' }, exportPreview.otioJson)
            : el(
                'div',
                { className: 'ovs-muted' },
                'Press Export MP4 Plan or Export DaVinci OTIO to inspect and save the snapshot.'
              )
        )
      )
    )
  }

  function render(): void {
    const doc = history.getPresent()
    const engineBadgeText =
      engineMode === 'external_enhanced'
        ? 'Engine: External Enhanced'
        : 'Engine: Built-in Ready (0 External MCPs Required)'

    const undoBtn = el(
      'button',
      { className: 'ovs-btn', type: 'button', disabled: !history.canUndo() },
      'Undo'
    )
    undoBtn.addEventListener('click', handleUndo)

    const redoBtn = el(
      'button',
      { className: 'ovs-btn', type: 'button', disabled: !history.canRedo() },
      'Redo'
    )
    redoBtn.addEventListener('click', handleRedo)

    const stageDefs: readonly { num: 1 | 2 | 3; title: string; sub: string }[] = [
      { num: 1, title: 'One-Click Production', sub: 'Brief · Asset Pack · Voice · LUT' },
      { num: 2, title: 'Guided Rough-Cut', sub: 'Storyboard · Bot Proposals · Beat-Snap' },
      { num: 3, title: 'Pro Finishing & Export', sub: 'Timeline · Sliders · MP4 / OTIO' }
    ]

    const stepper = el('nav', { className: 'ovs-stepper', 'aria-label': 'Production Stages' })
    for (const st of stageDefs) {
      const btn = el(
        'button',
        {
          className: 'ovs-step-btn',
          type: 'button',
          'aria-current': doc.stage === st.num ? 'step' : undefined
        },
        el('span', { className: 'ovs-step-num' }, String(st.num)),
        el(
          'span',
          { className: 'ovs-step-meta' },
          el('span', { className: 'ovs-step-title' }, st.title),
          el('span', { className: 'ovs-step-sub' }, st.sub)
        )
      )
      btn.addEventListener('click', () => {
        applyLocalMutation((cur) => ({ ...cur, stage: st.num }))
      })
      stepper.append(btn)
    }

    const stageView =
      doc.stage === 1
        ? renderStage1(doc)
        : doc.stage === 2
          ? renderStage2(doc)
          : renderStage3(doc)

    const shell = el(
      'div',
      { className: 'ovs-shell' },
      el(
        'header',
        { className: 'ovs-topbar' },
        el(
          'div',
          { className: 'ovs-title-group' },
          el(
            'div',
            { className: 'ovs-title-row' },
            el('h1', { className: 'ovs-title' }, doc.state.projectName),
            el('span', { className: 'ovs-badge' }, `${doc.state.fps} fps`),
            el('span', { className: 'ovs-badge ovs-badge-accent' }, `rev ${doc.state.revision}`),
            el('span', { className: 'ovs-badge' }, doc.format.toUpperCase())
          ),
          el(
            'div',
            { className: 'ovs-title-row' },
            el('span', { className: 'ovs-badge ovs-badge-ready' }, engineBadgeText),
            el('span', { className: 'ovs-badge' }, `Adapter: ${adapter.hostKind}`)
          )
        ),
        el('div', { className: 'ovs-actions' }, undoBtn, redoBtn)
      ),
      stepper,
      el('div', { className: 'ovs-notice', role: 'status' }, el('span', undefined, noticeText)),
      stageView
    )

    root.replaceChildren(shell)
  }

  render()

  return {
    dispose: () => {
      unbindShortcuts()
      unbindTheme()
      syncHandle.dispose()
    }
  }
}

if (typeof document !== 'undefined' && typeof orca !== 'undefined' && orca.document) {
  void mountCustomEditor()
}
