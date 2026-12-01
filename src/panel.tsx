// Orca Video Studio sidebar cockpit (`ui: "components"`).
// Strictly sandboxed: uses only Orca UI primitives, atoms, and `plugin.request`/`plugin.on`.
// No DOM access, no hooks, and no external network calls.
import {
  atom,
  Badge,
  Box,
  Button,
  Callout,
  Card,
  Checkbox,
  CodeView,
  EmptyState,
  Heading,
  KeyValue,
  plugin,
  read,
  Row,
  Select,
  Separator,
  set,
  Spinner,
  Stack,
  Text,
  Textarea,
  update,
  type PanelContext
} from 'orca'
import {
  AI_MODEL_CATALOG,
  AI_MODEL_IDS,
  GRADE_PRESET_CATALOG,
  GRADE_PRESET_IDS,
  LOCKED_HOST_ACTOR,
  type AiModelId,
  type GenerationBatch,
  type GradePresetId,
  type OtioExportSummary,
  type SavedClip,
  type StudioProjectState
} from './bridge-contract'
import './protocol'

const PROMPT_PRESETS: readonly { id: string; label: string; prompt: string }[] = [
  {
    id: 'hero',
    label: 'Hero Reveal',
    prompt: 'Cinematic macro dolly-in revealing a matte titanium AI wearable under studio rim lighting'
  },
  {
    id: 'neon',
    label: 'Neon Tracking',
    prompt: 'High-speed night street tracking shot with rain reflections and warm amber highlights'
  },
  {
    id: 'macro',
    label: 'Macro Product',
    prompt: 'Slow 360-degree studio orbit over precision anodized hardware with soft lens flare'
  }
]

const SEQUENCE_SCOPE = '__sequence__'

const projectState = atom<StudioProjectState | null>(null)
const proposedBatch = atom<GenerationBatch | null>(null)
const promptDraft = atom('promptDraft', PROMPT_PRESETS[0].prompt, { persist: 'plugin' })
const selectedModels = atom<AiModelId[]>('selectedModels', ['veo', 'kling', 'runway'], {
  persist: 'plugin'
})
const targetTrack = atom<'V1' | 'V2'>('targetTrack', 'V1', { persist: 'plugin' })
const gradeScope = atom<string>(SEQUENCE_SCOPE)
const otioSummary = atom<OtioExportSummary | null>(null)
const busyAction = atom<string | null>(null)
const notice = atom<{ tone: 'success' | 'danger' | 'warning' | 'neutral'; title: string; text: string } | null>(
  null
)

function formatErrorMessage(err: unknown): { title: string; text: string; tone: 'danger' | 'warning' } {
  if (err && typeof err === 'object') {
    const code = 'code' in err ? String((err as { code?: unknown }).code ?? '') : ''
    const message =
      'message' in err && typeof (err as { message?: unknown }).message === 'string'
        ? (err as { message: string }).message
        : 'Request failed.'
    if (code === 'REVISION_CONFLICT') {
      return {
        tone: 'warning',
        title: 'Revision conflict detected',
        text: `${message} Reloading latest project state.`
      }
    }
    if (code === 'ANCHOR_KIND_MISMATCH') {
      return {
        tone: 'warning',
        title: 'Invalid promotion or anchor target',
        text: message
      }
    }
    if (code === 'UNAUTHORIZED_APPLY') {
      return {
        tone: 'danger',
        title: 'Unauthorized direct commit (UNAUTHORIZED_APPLY)',
        text: message
      }
    }
    return {
      tone: 'danger',
      title: code ? `Action failed (${code})` : 'Action failed',
      text: message
    }
  }
  return { tone: 'danger', title: 'Action failed', text: String(err) }
}

async function refreshState(refreshBridge = false): Promise<void> {
  try {
    const next = await plugin.request('studio.get_state', { refreshBridge })
    set(projectState, next)
  } catch (err) {
    set(notice, formatErrorMessage(err))
  }
}

function toggleModel(modelId: AiModelId, checked: boolean): void {
  update(selectedModels, (current) => {
    const exists = current.includes(modelId)
    if (checked && !exists) return [...current, modelId]
    if (!checked && exists) return current.filter((m) => m !== modelId)
    return current
  })
}

async function handleDispatchBatch(): Promise<void> {
  const prompt = read(promptDraft).trim()
  const models = read(selectedModels)
  const current = read(projectState)
  if (!prompt || models.length === 0) {
    set(notice, {
      tone: 'warning',
      title: 'Missing batch input',
      text: 'Enter a prompt and select at least one AI model.'
    })
    return
  }
  set(busyAction, 'dispatch')
  set(notice, null)
  try {
    const result = await plugin.request('studio.propose_generation', {
      prompt,
      models,
      expectedRevision: current?.revision,
      expectedProjectId: current?.projectId,
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only'
    })
    set(projectState, result.state)
    if (result.committed && result.batch) {
      set(proposedBatch, null)
      set(notice, {
        tone: 'success',
        title: `Batch ${result.batch.batchId} ready`,
        text: `Generated ${result.batch.takes.length} candidate take(s) in ${result.batch.mode} mode (rev ${result.state.revision}).`
      })
    } else {
      if (result.batch) {
        set(proposedBatch, result.batch)
      }
      set(notice, {
        tone: 'neutral',
        title: 'Generation proposal ready',
        text: `Proposal prepared at rev ${result.state.revision} (awaiting workbench confirmation).`
      })
    }
  } catch (err) {
    const formatted = formatErrorMessage(err)
    set(notice, formatted)
    if (formatted.tone === 'warning') {
      await refreshState(false)
    }
  } finally {
    set(busyAction, null)
  }
}

async function handlePromoteTake(batchId: string, takeId: string): Promise<void> {
  const current = read(projectState)
  if (!current) return
  set(busyAction, `promote:${takeId}`)
  set(notice, null)
  try {
    const trackId = read(targetTrack)
    const result = await plugin.request('studio.promote_take', {
      batchId,
      takeId,
      targetTrackId: trackId,
      expectedRevision: current.revision,
      expectedProjectId: current.projectId,
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only'
    })
    set(projectState, result.state)
    set(otioSummary, null)
    if (result.committed && result.clip) {
      set(notice, {
        tone: 'success',
        title: `Promoted to ${result.clip.trackId}`,
        text: `Added saved clip "${result.clip.name}" at ${result.clip.startSec}s (rev ${result.state.revision}).`
      })
    } else {
      set(notice, {
        tone: 'neutral',
        title: 'Promotion proposal created',
        text: `Take ${takeId} queued for workbench approval at rev ${result.state.revision}.`
      })
    }
  } catch (err) {
    const formatted = formatErrorMessage(err)
    set(notice, formatted)
    if (formatted.tone === 'warning') {
      await refreshState(false)
    }
  } finally {
    set(busyAction, null)
  }
}

async function handleApplyGrade(gradePreset: GradePresetId): Promise<void> {
  const current = read(projectState)
  if (!current) return
  const scope = read(gradeScope)
  const targetClipId = scope === SEQUENCE_SCOPE ? null : scope
  set(busyAction, `grade:${gradePreset}`)
  set(notice, null)
  try {
    const result = await plugin.request('studio.update_grade', {
      gradePreset,
      expectedRevision: current.revision,
      expectedProjectId: current.projectId,
      targetClipId,
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only'
    })
    set(projectState, result.state)
    set(otioSummary, null)
    const presetLabel = GRADE_PRESET_CATALOG[gradePreset].label
    if (result.committed) {
      set(notice, {
        tone: 'success',
        title: `Applied ${presetLabel}`,
        text: targetClipId
          ? `Updated clip ${targetClipId} to ${presetLabel} (rev ${result.state.revision}).`
          : `Updated sequence LUT to ${presetLabel} (rev ${result.state.revision}).`
      })
    } else {
      set(notice, {
        tone: 'neutral',
        title: `Grade proposal (${presetLabel})`,
        text: `Grade update proposed at rev ${result.state.revision} (awaiting workbench confirmation).`
      })
    }
  } catch (err) {
    const formatted = formatErrorMessage(err)
    set(notice, formatted)
    if (formatted.tone === 'warning') {
      await refreshState(false)
    }
  } finally {
    set(busyAction, null)
  }
}

async function handleExportOtio(): Promise<void> {
  set(busyAction, 'otio')
  set(notice, null)
  try {
    const summary = await plugin.request('studio.export_plan', {
      format: 'otio',
      actor: LOCKED_HOST_ACTOR
    })
    set(otioSummary, summary)
    set(notice, {
      tone: 'success',
      title: 'OTIO snapshot generated',
      text: `OTIO v${summary.otioVersion} · ${summary.trackCount} tracks · ${summary.clipCount} clips · ${summary.totalDurationSec}s.`
    })
  } catch (err) {
    set(notice, formatErrorMessage(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleResetProject(): Promise<void> {
  set(busyAction, 'reset')
  set(notice, null)
  try {
    const fresh = await plugin.request('studio.resetTrialProject', {
      actor: LOCKED_HOST_ACTOR,
      confirmStandaloneReset: true
    })
    set(projectState, fresh)
    set(proposedBatch, null)
    set(gradeScope, SEQUENCE_SCOPE)
    set(otioSummary, null)
    set(notice, {
      tone: 'neutral',
      title: 'Trial project reset',
      text: `Restored "${fresh.projectName}" at rev ${fresh.revision}.`
    })
  } catch (err) {
    set(notice, formatErrorMessage(err))
  } finally {
    set(busyAction, null)
  }
}

export function setup(ctx: PanelContext): void {
  ctx.subscriptions.push(
    plugin.on('studio.stateChanged', (payload) => {
      set(projectState, payload.state)
      if (payload.state.batches.length > 0) {
        set(proposedBatch, null)
      }
    })
  )
  void refreshState(false)
}

function listVideoClips(state: StudioProjectState): SavedClip[] {
  const clips: SavedClip[] = []
  for (const track of state.tracks) {
    if (track.kind === 'Video') {
      for (const clip of track.clips) {
        clips.push(clip)
      }
    }
  }
  return clips
}

export default function Panel() {
  const state = read(projectState)
  const pendingProposalBatch = read(proposedBatch)
  const prompt = read(promptDraft)
  const models = read(selectedModels)
  const trackChoice = read(targetTrack)
  const currentScope = read(gradeScope)
  const otio = read(otioSummary)
  const busy = read(busyAction)
  const currentNotice = read(notice)

  if (!state) {
    return (
      <Stack gap="md">
        <Heading level={2}>Orca Video Studio</Heading>
        <Spinner label="Loading studio project..." />
      </Stack>
    )
  }

  const isCoreLinked = state.bridge.mode === 'core-linked' && state.bridge.reachable
  const isProposalOnlyBatch = state.batches.length === 0 && pendingProposalBatch !== null
  const latestBatch = state.batches.length > 0 ? state.batches[0] : pendingProposalBatch
  const videoClips = listVideoClips(state)
  const validScope =
    currentScope === SEQUENCE_SCOPE || videoClips.some((clip) => clip.clipId === currentScope)
      ? currentScope
      : SEQUENCE_SCOPE

  const scopeOptions = [
    { value: SEQUENCE_SCOPE, label: 'Entire Video Sequence' },
    ...videoClips.map((clip) => ({
      value: clip.clipId,
      label: `${clip.trackId}: ${clip.name}`
    }))
  ]

  const presetOptions = GRADE_PRESET_IDS.map((presetId) => ({
    value: presetId,
    label: GRADE_PRESET_CATALOG[presetId].label
  }))

  return (
    <Stack gap="md">
      {/* Header */}
      <Stack gap="xs">
        <Row justify="between" align="center" wrap>
          <Heading level={2}>{state.projectName}</Heading>
          <Button
            key="btn-reset"
            variant="outline"
            size="xs"
            icon="refresh"
            disabled={busy !== null || isCoreLinked}
            onPress={handleResetProject}
          >
            Reset
          </Button>
        </Row>
        <Row gap="xs" wrap align="center">
          <Badge key="badge-fps" tone="neutral">
            {`${state.fps} fps`}
          </Badge>
          <Badge key="badge-rev" tone="accent">
            {`rev ${state.revision}`}
          </Badge>
          <Badge key="badge-mode" tone={isCoreLinked ? 'success' : 'neutral'}>
            {isCoreLinked ? 'Core Linked' : 'Standalone Trial'}
          </Badge>
          <Badge key="badge-lut" tone="neutral">
            {GRADE_PRESET_CATALOG[state.activeGradePreset].label}
          </Badge>
        </Row>
      </Stack>

      {currentNotice ? (
        <Callout key="status-callout" tone={currentNotice.tone} title={currentNotice.title}>
          <Text size="xs">{currentNotice.text}</Text>
        </Callout>
      ) : null}

      {/* Section 1: AI Multi-Model Shot Batch */}
      <Card
        title="AI Multi-Model Shot Batch (快速抽卡)"
        description="Dispatch concurrent candidate takes across models, then promote winners to timeline."
      >
        <Stack gap="sm">
          <Row gap="xs" wrap>
            {PROMPT_PRESETS.map((preset) => (
              <Button
                key={`prompt-preset-${preset.id}`}
                variant="ghost"
                size="xs"
                disabled={busy !== null}
                onPress={() => set(promptDraft, preset.prompt)}
              >
                {preset.label}
              </Button>
            ))}
          </Row>

          <Textarea
            key="input-prompt"
            label="Shot Prompt"
            value={prompt}
            placeholder="Describe camera motion, lighting, and subject..."
            rows={2}
            disabled={busy !== null}
            onChange={(value) => set(promptDraft, value)}
            onSubmit={() => void handleDispatchBatch()}
          />

          <Stack gap="xs">
            <Text size="xs" weight="medium" muted>
              Models
            </Text>
            <Row gap="sm" wrap>
              {AI_MODEL_IDS.map((modelId) => (
                <Checkbox
                  key={`model-${modelId}`}
                  label={AI_MODEL_CATALOG[modelId].label}
                  checked={models.includes(modelId)}
                  disabled={busy !== null}
                  onChange={(checked) => toggleModel(modelId, checked)}
                />
              ))}
            </Row>
          </Stack>

          <Row gap="sm" align="end" justify="between" wrap>
            <Select
              key="select-target-track"
              label="Target Track"
              value={trackChoice}
              options={[
                { value: 'V1', label: 'V1 Main' },
                { value: 'V2', label: 'V2 Candidates' }
              ]}
              disabled={busy !== null}
              onChange={(value) => {
                if (value === 'V1' || value === 'V2') set(targetTrack, value)
              }}
            />
            <Button
              key="btn-generate-takes"
              variant="solid"
              tone="accent"
              size="sm"
              icon="zap"
              disabled={busy !== null || !prompt.trim() || models.length === 0}
              onPress={handleDispatchBatch}
            >
              {busy === 'dispatch' ? 'Generating...' : 'Generate Takes'}
            </Button>
          </Row>

          <Separator />

          {latestBatch ? (
            <Stack gap="xs">
              <Row justify="between" align="center">
                <Text size="xs" weight="semibold">
                  {`Latest Batch: ${latestBatch.batchId}`}
                </Text>
                <Text size="xs" muted>
                  {`${latestBatch.takes.length} takes · ${state.batches.length} total batch(es)`}
                </Text>
              </Row>
              {latestBatch.takes.map((take) => {
                const promoted = take.status === 'promoted'
                return (
                  <Box
                    key={`take-${take.takeId}`}
                    padding="sm"
                    gap="xs"
                    border={promoted ? 'success' : true}
                    radius="md"
                    background="card"
                  >
                    <Row justify="between" align="center" wrap>
                      <Row gap="xs" align="center">
                        <Badge tone="accent">{AI_MODEL_CATALOG[take.model].label}</Badge>
                        <Badge tone={promoted ? 'success' : 'warning'}>
                          {promoted ? 'promoted' : take.entityKind}
                        </Badge>
                      </Row>
                      <Text size="xs" muted>
                        {`Score ${take.score.toFixed(2)} · ${(take.latencyMs / 1000).toFixed(1)}s · ${take.durationSec}s`}
                      </Text>
                    </Row>
                    <Text size="xs" muted>
                      {take.previewSummary}
                    </Text>
                    <Row justify="between" align="center">
                      <Text size="xs" muted>
                        {`Seed ${take.seed}`}
                      </Text>
                      <Button
                        key={`promote-${take.takeId}`}
                        variant={promoted ? 'ghost' : 'outline'}
                        tone={promoted ? 'success' : 'accent'}
                        size="xs"
                        icon={promoted ? 'check' : 'add'}
                        disabled={promoted || isProposalOnlyBatch || busy !== null}
                        onPress={() => void handlePromoteTake(latestBatch.batchId, take.takeId)}
                      >
                        {promoted
                          ? 'Promoted'
                          : isProposalOnlyBatch
                            ? 'Awaiting Workbench'
                            : 'Propose Promote'}
                      </Button>
                    </Row>
                  </Box>
                )
              })}
            </Stack>
          ) : (
            <EmptyState
              title="No candidate takes yet"
              description="Choose models above and press Generate Takes to run a multi-model shot batch."
              icon="zap"
            />
          )}
        </Stack>
      </Card>

      {/* Section 2: Timeline & LUT Snapshot */}
      <Card
        title="Timeline & LUT Snapshot"
        description="Committed saved_clip tracks and primary 3D LUT color presets."
      >
        <Stack gap="sm">
          <Select
            key="select-grade-scope"
            label="Grade Scope"
            value={validScope}
            options={scopeOptions}
            disabled={busy !== null}
            onChange={(value) => set(gradeScope, value)}
          />

          <Select
            key="select-grade-preset"
            label="LUT / Grade Preset"
            value={state.activeGradePreset}
            options={presetOptions}
            disabled={busy !== null}
            onChange={(value) => {
              if (
                value === 'rec709' ||
                value === 'teal_orange' ||
                value === 'kodak_2383' ||
                value === 'bw_contrast'
              ) {
                void handleApplyGrade(value)
              }
            }}
          />

          <Row gap="xs" wrap>
            {GRADE_PRESET_IDS.map((presetId) => {
              const active = state.activeGradePreset === presetId && validScope === SEQUENCE_SCOPE
              return (
                <Button
                  key={`lut-btn-${presetId}`}
                  variant={active ? 'solid' : 'outline'}
                  tone={active ? 'accent' : 'neutral'}
                  size="xs"
                  disabled={busy !== null}
                  onPress={() => void handleApplyGrade(presetId)}
                >
                  {GRADE_PRESET_CATALOG[presetId].label}
                </Button>
              )
            })}
          </Row>

          <Separator />

          <Stack gap="xs">
            {state.tracks.map((track) => {
              const trackDuration = track.clips.reduce(
                (maxEnd, clip) => Math.max(maxEnd, clip.startSec + clip.durationSec),
                0
              )
              return (
                <Box
                  key={`track-${track.trackId}`}
                  padding="sm"
                  gap="xs"
                  border={true}
                  radius="sm"
                  background="muted"
                >
                  <Row justify="between" align="center">
                    <Text size="sm" weight="semibold">
                      {track.name}
                    </Text>
                    <Badge tone="neutral">
                      {`${track.clips.length} clip(s) · ${trackDuration}s`}
                    </Badge>
                  </Row>
                  {track.clips.length === 0 ? (
                    <Text size="xs" muted>
                      No saved clips on this track yet.
                    </Text>
                  ) : (
                    <Stack gap="xs">
                      {track.clips.map((clip) => (
                        <Row key={`clip-${clip.clipId}`} justify="between" align="center" wrap>
                          <Stack gap="none">
                            <Text size="xs" weight="medium">
                              {clip.name}
                            </Text>
                            <Text size="xs" muted>
                              {`${clip.startSec}s–${clip.startSec + clip.durationSec}s (${clip.durationSec}s)`}
                            </Text>
                          </Stack>
                          <Row gap="xs" align="center">
                            {clip.model ? (
                              <Badge tone="accent">{AI_MODEL_CATALOG[clip.model].label}</Badge>
                            ) : null}
                            {track.kind === 'Video' ? (
                              <Badge tone="neutral">
                                {GRADE_PRESET_CATALOG[clip.gradePreset].label}
                              </Badge>
                            ) : null}
                          </Row>
                        </Row>
                      ))}
                    </Stack>
                  )}
                </Box>
              )
            })}
          </Stack>
        </Stack>
      </Card>

      {/* Section 3: OTIO Export Preview */}
      <Card
        title="OTIO Export Preview"
        description="Inspect the OpenTimelineIO v0.16+ JSON snapshot for handoff to video-studio-core or NLEs."
      >
        <Stack gap="sm">
          <Row justify="between" align="center">
            <Text size="xs" muted>
              {otio
                ? `Snapshot at rev ${otio.revision}${otio.revision !== state.revision ? ' (outdated)' : ''}`
                : 'Ready to serialize committed timeline tracks.'}
            </Text>
            <Button
              key="btn-export-otio"
              variant="outline"
              size="xs"
              icon="code"
              disabled={busy !== null}
              onPress={handleExportOtio}
            >
              {busy === 'otio' ? 'Exporting...' : 'Generate OTIO Preview'}
            </Button>
          </Row>

          {otio ? (
            <Stack gap="xs">
              <KeyValue
                label="OTIO Summary"
                items={[
                  { label: 'OTIO Version', value: otio.otioVersion, code: true },
                  { label: 'Revision', value: otio.revision, tone: 'accent' },
                  { label: 'Tracks', value: otio.trackCount },
                  { label: 'Committed Clips', value: otio.clipCount },
                  { label: 'Total Duration', value: `${otio.totalDurationSec}s` }
                ]}
              />
              <CodeView
                code={otio.otioJson}
                language="json"
                label="OpenTimelineIO JSON"
                maxHeight="md"
                wrap
              />
            </Stack>
          ) : null}
        </Stack>
      </Card>
    </Stack>
  )
}
