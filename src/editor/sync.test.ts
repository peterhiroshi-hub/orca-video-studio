// Automated Orca 1.4.283 Custom Editor tests using `orca/testing` (`mockEditorHost` + `mountWorker`).
// Verifies:
// 1. Initial load & round-trip of `.ovs.json` template and `.otio` Timeline documents;
// 2. Conflict-free entity-ID merge via `orca.document.session()` (`replace`, `conflictNext`, `flush`);
// 3. In-frame `CommandHistory` Undo/Redo (`Cmd/Ctrl+Z`, `Cmd/Ctrl+Shift+Z`) & external merge retention;
// 4. `WorkbenchHostAdapter` round-trip over `orca.plugin.request` <-> `orca.panels.handle` + theme events.
import { assert, mockEditorHost, mountWorker, test } from 'orca/testing'
import type { AgentHostAdapter } from '../adapters/host-bridge'
import {
  buildOtioSummary,
  createBlankTrialProject,
  createDefaultTrialProject,
  LOCKED_HOST_ACTOR,
  proposeAvSyncState,
  proposeGenerationState,
  updateGradeState,
  upsertAssetLockState,
  upsertVoiceProfileState
} from '../bridge-contract'
import * as workerMain from '../worker'
import { CommandHistory } from './history'
import { createOrcaWorkbenchHostAdapter, createWorkbenchUiHostAdapter } from './host-adapter'
import { applyApprovedMotionProposalToCoreProject, buildActiveSessionPointer } from './main'
import {
  applyCoreProjectToEditorDocument,
  decodeEditorContent,
  editorDocumentToCoreProject,
  encodeEditorDocument,
  mergeEditorDocuments,
  startEditorSession,
  type OvsEditorDocument
} from './sync'
import {
  createInitialProject,
  createRationalTime,
  createStudioHostCapabilities,
  createTimeRange,
  MathExplainerSceneSchema,
  ProjectDocumentSchema,
  validateProjectInvariants,
  VENDOR_PROVENANCE,
  WorkbenchStore,
  type CollaborationRoomMessage,
  type CoreProjectDocument
} from './vendor/workbench-ui.js'
import {
  createBlankStudioProject,
  createTimelineInProject,
  deleteTimelineInProject,
  getActiveTimelineId,
  OvsChatActionSchema,
  parseOvsActionsFromReply,
  switchTimelineInProject
} from './vendor/core-schema.js'

test('Item #977: an empty editor session starts with an untitled, clip-free Core document', () => {
  const doc = decodeEditorContent({ kind: 'text', text: '' })
  const project = editorDocumentToCoreProject(doc)
  assert.equal(project.name, '未命名工程')
  assert.deepEqual(project.tracks.flatMap((track) => track.clips), [])
  assert.deepEqual(project.generationBatches, [])
  assert.equal(project.selectedClipId, null)
})

test('Item #977: plugin room activity steps survive a legacy editor save and reload', () => {
  const state = {
    ...createDefaultTrialProject(),
    collaborationRoom: {
      roomMode: 'orca_linked_group', defaultResponderBotId: 'review', linkedBotIds: ['review'],
      starterPromptZh: '', messages: [{
        messageId: 'msg_review', senderType: 'bot', senderId: 'review', senderName: 'Review Bot',
        content: '## Review\n**Done**', mentions: [], routedToBotIds: ['review'],
        sourceCarrier: 'orca-plugin', createdAtIso: '2026-12-10T00:00:00.000Z',
        turnTrace: {
          turnId: 'turn_review', state: 'done', toolCalls: [],
          activitySteps: [{ stepId: 'step_1', kind: 'tool', label: 'Review', state: 'completed' }]
        }
      }]
    }
  }
  const doc = decodeEditorContent({ kind: 'text', text: JSON.stringify(state) })
  const project = editorDocumentToCoreProject(doc)
  const steps = state.collaborationRoom.messages[0].turnTrace.activitySteps
  assert.deepEqual(project.collaborationRoom?.messages[0].turnTrace?.activitySteps, steps)
  const saved = encodeEditorDocument(applyCoreProjectToEditorDocument(doc, project, 'one_click'))
  const reopened = editorDocumentToCoreProject(decodeEditorContent(saved))
  assert.deepEqual(reopened.collaborationRoom?.messages[0].turnTrace?.activitySteps, steps)
})

const qaRoomMessage = {
  messageId: 'turn-message', senderType: 'bot', senderId: 'review', senderName: 'Review',
  content: 'In progress', mentions: [], routedToBotIds: ['review'], sourceCarrier: 'orca-plugin',
  createdAtIso: '2026-12-10T00:00:00.000Z'
} satisfies CollaborationRoomMessage

const qaCoreBlank = decodeEditorContent({ kind: 'text', text: '' })
const qaBlankProject = editorDocumentToCoreProject(qaCoreBlank)
const qaCustomLut = {
  ...qaBlankProject.luts[0], id: 'qa-custom-lut', title: 'QA imported LUT',
  data: Array.from({ length: 24 }, (_, index) => index / 24)
}
const qaLocalLut = { ...qaCustomLut, id: 'qa-local-lut', title: 'Local imported LUT' }
const qaTime = { value: 0, rate: 24 }
const qaRange = { startTime: qaTime, duration: { value: 24, rate: 24 } }

function qaLutParams(graphs: CoreProjectDocument['nodeGraphs']) {
  const nodes = graphs[0].nodes as Array<{ kind: string; params: { lutId?: string; intensity?: number } }>
  return nodes.find((node) => node.kind === 'lut_3d')?.params
}

function qaLutDocument(format: 'ovs' | 'core-project', options: {
  lutId?: string
  intensity?: number
  luts?: CoreProjectDocument['luts']
  notes?: string
} = {}) {
  const { lutId = 'lut_rec709_clean', intensity = 1, luts = qaBlankProject.luts, notes = 'Base notes' } = options
  const blank = format === 'core-project' ? qaCoreBlank
    : decodeEditorContent({ kind: 'text', text: JSON.stringify(createBlankTrialProject()) })
  const project = ProjectDocumentSchema.parse({
    ...qaBlankProject,
    luts,
    nodeGraphs: qaBlankProject.nodeGraphs.map((graph) => ({
      ...graph,
      nodes: (graph.nodes as Array<{ kind: string }>).map((node) => node.kind === 'lut_3d'
        ? { ...node, params: { lutId, intensity } } : node)
    })),
    tracks: qaBlankProject.tracks.map((track) => track.kind !== 'video' ? track : {
      ...track,
      clips: [{
        id: 'qa-storyboard', name: 'Opening shot', timelineStart: qaTime, sourceRange: qaRange,
        nodeGraphId: qaBlankProject.nodeGraphs[0].id,
        mediaRef: { kind: 'missing', uri: 'ovs://storyboard/qa-storyboard' },
        metadata: { storyboard: true, notes }
      }]
    })
  })
  return applyCoreProjectToEditorDocument(blank, project, 'one_click')
}

for (const format of ['core-project', 'ovs'] as const) {
  test(`979-P1-P1: ${format} merges a concurrent LUT selection and intensity`, () => {
    const luts = [...qaBlankProject.luts, qaCustomLut]
    const merged = mergeEditorDocuments(
      qaLutDocument(format, { luts }),
      qaLutDocument(format, { luts, lutId: qaCustomLut.id }),
      qaLutDocument(format, { luts, intensity: 0.37 })
    )
    const reopened = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
    assert.deepEqual(qaLutParams(reopened.nodeGraphs), { lutId: qaCustomLut.id, intensity: 0.37 })
  })
}

test('979-P1-P2: legacy save/reload merges imported LUT payloads and retains storyboard notes', () => {
  const reopen = (doc: OvsEditorDocument) => decodeEditorContent(encodeEditorDocument(doc))
  const merged = mergeEditorDocuments(
    reopen(qaLutDocument('ovs')),
    reopen(qaLutDocument('ovs', { lutId: qaCustomLut.id, luts: [...qaBlankProject.luts, qaCustomLut] })),
    reopen(qaLutDocument('ovs', { notes: 'Local notes', luts: [...qaBlankProject.luts, qaLocalLut] }))
  )
  const project = editorDocumentToCoreProject(reopen(merged))
  assert.equal(qaLutParams(project.nodeGraphs)?.lutId, qaCustomLut.id)
  assert.deepEqual(project.luts.find((lut) => lut.id === qaCustomLut.id), qaCustomLut)
  assert.deepEqual(project.luts.find((lut) => lut.id === qaLocalLut.id), qaLocalLut)
  assert.deepEqual(project.tracks.find((track) => track.kind === 'video')?.clips[0]?.metadata, {
    storyboard: true, notes: 'Local notes'
  })
})

test('979-P1-P3: Core save/reload merges concurrent size and color changes on the same subtitle style', () => {
  function document(fontSize: number, color: string) {
    const project = ProjectDocumentSchema.parse({
      ...qaBlankProject,
      tracks: qaBlankProject.tracks.map((track) => track.kind !== 'subtitle' ? track : {
        ...track,
        clips: [{
          id: 'qa-subtitle', name: 'Subtitles', timelineStart: qaTime, sourceRange: qaRange,
          mediaRef: { kind: 'missing', uri: 'ovs://subtitles/qa-subtitle' },
          subtitleCues: [{ id: 'qa-cue', range: qaRange, text: 'Opening', style: { fontSize, color } }]
        }]
      })
    })
    return applyCoreProjectToEditorDocument(qaCoreBlank, project, 'one_click')
  }
  const merged = mergeEditorDocuments(
    document(24, '#FFFFFF'), document(42, '#FFFFFF'), document(24, '#00FF00')
  )
  const project = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
  const cue = project.tracks.find((track) => track.kind === 'subtitle')?.clips[0]?.subtitleCues?.[0]
  assert.deepEqual(cue?.style, { fontSize: 42, color: '#00FF00', position: 'bottom' })
})

const qaLocalTrace = {
  activitySteps: [{ stepId: 'step_1', kind: 'tool', label: 'Inspect', state: 'running' }],
  startedAtMs: 1000
} satisfies Partial<NonNullable<CollaborationRoomMessage['turnTrace']>>
const qaExternalTrace = { completedAtMs: 2000, agentStatusDetail: 'Timeline checked' }

function decodeQaRoom(format: 'ovs' | 'core-project', messages: CollaborationRoomMessage[], title = 'Baseline') {
  const collaborationRoom = {
    roomMode: 'orca_linked_group',
    defaultResponderBotId: 'review',
    linkedBotIds: ['review'],
    messages
  }
  const raw = format === 'ovs'
    ? { ...createDefaultTrialProject(), projectName: title, collaborationRoom }
    : { ...createInitialProject(), name: title, collaborationRoom }
  const doc = decodeEditorContent({ kind: 'text', text: JSON.stringify(raw) })
  assert.equal(doc.format, format)
  return doc
}

test('977-P1-P1: legacy title edit preserves external room messages on save and reload', () => {
  const remoteMessage = {
    ...qaRoomMessage,
    turnTrace: { turnId: 'turn', state: 'done', toolCalls: [], ...qaLocalTrace, ...qaExternalTrace }
  } satisfies CollaborationRoomMessage
  const merged = mergeEditorDocuments(
    decodeQaRoom('ovs', []),
    decodeQaRoom('ovs', [remoteMessage]),
    decodeQaRoom('ovs', [], 'Local title')
  )
  const reopened = decodeEditorContent(encodeEditorDocument(merged))
  assert.equal(reopened.state.projectName, 'Local title')
  assert.deepEqual(editorDocumentToCoreProject(reopened).collaborationRoom?.messages, [remoteMessage])
})

for (const format of ['ovs', 'core-project'] as const) {
  test(`Item #993: ${format} deduplicates concurrent Orca history against a live receipt`, () => {
    const actionExecution = {
      batchKey: 'live-batch', appliedCount: 1, skippedCount: 1, proposalCount: 1,
      summaryZh: '已同步时间轴', status: 'applied' as const, warnings: ['Skipped missing clip']
    }
    const live = {
      ...qaRoomMessage, content: 'Grade ready', linkedProposalId: 'proposal', linkedDecisionId: 'decision',
      turnTrace: { turnId: 'live-turn', state: 'done', toolCalls: [], ...qaExternalTrace, actionExecution }
    } satisfies CollaborationRoomMessage
    const history = {
      ...qaRoomMessage, messageId: 'msg_orca_history_grade', content: 'Grade  ready',
      routedToBotIds: [], sourceCarrier: 'desktop-standalone'
    } satisfies CollaborationRoomMessage
    const distinct = { ...history, messageId: 'msg_orca_history_intro', content: 'Intro ready' }
    const base = decodeQaRoom(format, [])
    const outside = decodeQaRoom(format, [history, distinct])
    const mine = decodeQaRoom(format, [live])

    for (const [first, second] of [[outside, mine], [mine, outside]]) {
      const reopened = editorDocumentToCoreProject(
        decodeEditorContent(encodeEditorDocument(mergeEditorDocuments(base, first, second)))
      )
      const room = reopened.collaborationRoom
      assert.equal(room?.roomMode, 'orca_linked_group')
      assert.equal(room?.defaultResponderBotId, 'review')
      assert.deepEqual(room?.linkedBotIds, ['review'])
      assert.deepEqual(room?.messages.find(({ messageId }) => messageId === live.messageId), live)
      assert.deepEqual(room?.messages.find(({ messageId }) => messageId === distinct.messageId), distinct)
      assert.equal(room?.messages.length, 2)
      assert.deepEqual(reopened.tracks, editorDocumentToCoreProject(base).tracks)
      assert.deepEqual(reopened.nodeGraphs, editorDocumentToCoreProject(base).nodeGraphs)
    }
  })

  test(`Item #979: ${format} unions execution receipts across concurrent saves and reload`, () => {
    function document(keys: string[]) {
      const collaborationRoom = {
        roomMode: 'local_builtin_studio', defaultResponderBotId: null,
        linkedBotIds: [], messages: [], executedActionBatchKeys: keys
      }
      const raw = format === 'ovs'
        ? { ...createDefaultTrialProject(), collaborationRoom }
        : { ...createInitialProject(), collaborationRoom }
      return decodeEditorContent({ kind: 'text', text: JSON.stringify(raw) })
    }
    const merged = mergeEditorDocuments(
      document(['prior']), document(['shared', 'external']), document(['prior', 'local', 'shared'])
    )
    const reopened = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
    assert.deepEqual(
      reopened.collaborationRoom?.executedActionBatchKeys?.sort(),
      ['external', 'local', 'prior', 'shared']
    )
  })

  test(`Item #979: ${format} merges execution fields alongside same-turn activity`, () => {
    const initial = {
      batchKey: 'turn-batch', appliedCount: 1, skippedCount: 0, proposalCount: 0,
      summaryZh: '已同步时间轴', status: 'applied' as const
    }
    type Trace = NonNullable<CollaborationRoomMessage['turnTrace']>
    function document(actionExecution: Trace['actionExecution'], activity: Partial<Trace>) {
      return decodeQaRoom(format, [{
        ...qaRoomMessage, turnTrace: {
          turnId: 'turn', state: 'done', toolCalls: [], ...activity, actionExecution
        }
      }])
    }
    const merged = mergeEditorDocuments(
      document(initial, {}),
      document({ ...initial, warnings: ['External warning'] }, qaExternalTrace),
      document({ ...initial, status: 'undone' }, qaLocalTrace)
    )
    const reopened = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
    assert.deepEqual(reopened.collaborationRoom?.messages[0].turnTrace, {
      turnId: 'turn', state: 'done', toolCalls: [], ...qaLocalTrace, ...qaExternalTrace,
      actionExecution: { ...initial, status: 'undone', warnings: ['External warning'] }
    })
  })

  test(`Item #1019: ${format} preserves new media requests and completed authorizations through save/reload`, () => {
    const prior = {
      requestId: 'a1111111-1111-4111-8111-111111111111', fileName: 'prior.mp4',
      filePath: '/fixture/prior.mp4', parentDir: '/fixture', sizeBytes: 42, mediaKind: 'video' as const
    }
    const incoming = {
      ...prior, requestId: 'b2222222-2222-4222-8222-222222222222',
      fileName: 'incoming.mp4', filePath: '/fixture/incoming.mp4', targetTrack: 'video-1', startFrame: 24
    }
    function document(requests: (typeof incoming | typeof prior)[], appliedCount: number) {
      return decodeQaRoom(format, [{
        ...qaRoomMessage,
        turnTrace: {
          turnId: 'media-turn', state: 'done', toolCalls: [],
          actionExecution: {
            batchKey: 'media-turn-batch', appliedCount, skippedCount: 0, proposalCount: requests.length,
            summaryZh: '渲染文件', status: 'proposed', pendingMediaAuthorizations: requests
          }
        }
      }])
    }
    const base = document([prior], 0)
    const outside = document([prior, incoming], 0)
    const mine = document([], 1)
    for (const merged of [mergeEditorDocuments(base, outside, mine), mergeEditorDocuments(base, mine, outside)]) {
      const reopened = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
      const execution = reopened.collaborationRoom?.messages[0].turnTrace?.actionExecution
      assert.deepEqual(execution?.pendingMediaAuthorizations, [incoming])
      assert.equal(execution?.proposalCount, 1)
      assert.equal(execution?.appliedCount, 1)
    }
  })

  test(`Item #979: ${format} saves concurrent storyboard edits, grade and subtitle style without Demo clips`, () => {
    const blank = decodeEditorContent(format === 'ovs'
      ? { kind: 'text', text: JSON.stringify(createBlankTrialProject()) }
      : { kind: 'text', text: '' })
    assert.equal(blank.format, format)
    const original = editorDocumentToCoreProject(blank)
    assert.deepEqual(original.tracks.flatMap((track) => track.clips), [])

    function document(prompt: string, notes: string, exposure = 0, text = 'Intro', fontSize = 24, contrast = 1) {
      const time = { value: 0, rate: 24 }
      const range = { startTime: time, duration: { value: 24, rate: 24 } }
      const project = ProjectDocumentSchema.parse({
        ...original,
        tracks: original.tracks.map((track) => ({
          ...track,
          clips: track.kind === 'video' ? [{
            id: 'storyboard-shot', name: 'Opening shot', timelineStart: time, sourceRange: range,
            nodeGraphId: original.nodeGraphs[0]?.id, mediaRef: { kind: 'missing', uri: 'ovs://storyboard/storyboard-shot' },
            metadata: { storyboard: true, prompt, notes, colorTag: 'blue' }
          }] : track.kind === 'subtitle' ? [{
            id: 'storyboard-subtitles', name: 'Subtitles', timelineStart: time, sourceRange: range,
            mediaRef: { kind: 'missing', uri: 'ovs://subtitles/storyboard-subtitles' },
            subtitleCues: [{ id: 'opening-cue', range, text, style: { fontSize } }]
          }] : []
        })),
        nodeGraphs: original.nodeGraphs.map((graph) => ({
          ...graph,
          nodes: (graph.nodes as Array<{ kind: string; params: object }>).map((node) =>
            node.kind === 'color_grade' ? { ...node, params: { ...node.params, exposure, contrast } } : node)
        }))
      })
      return applyCoreProjectToEditorDocument(blank, project, 'one_click')
    }

    const base = document('Base prompt', 'Base notes')
    if (format === 'ovs') delete base.state.nodeGraphs
    const merged = mergeEditorDocuments(
      base,
      document('External prompt', 'Base notes', -1, 'Intro', 48),
      document('Base prompt', 'Local notes', 0, 'Local subtitle', 24, 1.2)
    )
    const reopened = editorDocumentToCoreProject(decodeEditorContent(encodeEditorDocument(merged)))
    const video = reopened.tracks.find((track) => track.kind === 'video')?.clips
    assert.deepEqual(video?.map((clip) => clip.id), ['storyboard-shot'])
    assert.deepEqual(video?.[0].metadata, {
      storyboard: true, prompt: 'External prompt', notes: 'Local notes', colorTag: 'blue'
    })
    assert.equal(video?.[0].mediaRef.kind, 'missing')
    const cues = reopened.tracks.find((track) => track.kind === 'subtitle')?.clips.flatMap((clip) => clip.subtitleCues)
    assert.equal(cues?.length, 1)
    assert.equal(cues[0].text, 'Local subtitle')
    assert.deepEqual(cues[0].style, { fontSize: 48, color: '#FFFFFF', position: 'bottom' })
    const grade = (reopened.nodeGraphs[0]?.nodes as Array<{ kind: string; params: { exposure: number; contrast: number } }>)
      .find((node) => node.kind === 'color_grade')
    assert.equal(grade?.params.exposure, -1)
    assert.equal(grade?.params.contrast, 1.2)
  })

  test(`977-P1-P1: ${format} merges disjoint fields on the same turn across save and reload`, () => {
    const trace: NonNullable<CollaborationRoomMessage['turnTrace']> = {
      turnId: 'turn', state: 'working', toolCalls: [], thinkingSummary: 'Reviewing'
    }
    const toolCalls: typeof trace.toolCalls = [{
      callId: 'inspect', toolName: 'ovs_timeline_inspect', argsPreview: '{}',
      durationMs: 5, status: 'succeeded', outputSummary: 'Inspected'
    }]
    const base = decodeQaRoom(format, [{ ...qaRoomMessage, turnTrace: trace }])
    const remoteContent = 'Review complete'
    const outside = decodeQaRoom(format, [{
      ...qaRoomMessage, content: remoteContent,
      turnTrace: { ...trace, state: 'done', toolCalls, ...qaExternalTrace }
    }, { ...qaRoomMessage, messageId: 'external-addition' }])
    const mine = decodeQaRoom(format, [{
      ...qaRoomMessage,
      turnTrace: { ...trace, ...qaLocalTrace, thinkingSummary: 'Checked the cut' }
    }])
    const reopened = decodeEditorContent(encodeEditorDocument(mergeEditorDocuments(base, outside, mine)))
    const room = editorDocumentToCoreProject(reopened).collaborationRoom
    assert.deepEqual(room?.messages.find((message) => message.messageId === qaRoomMessage.messageId)?.turnTrace, {
      ...trace, state: 'done', toolCalls, ...qaLocalTrace, ...qaExternalTrace,
      thinkingSummary: 'Checked the cut'
    })
    assert.deepEqual(room?.messages.map((message) => message.messageId), ['turn-message', 'external-addition'])
    assert.equal(room?.messages[0].content, remoteContent)
  })
}

test('Item #993: vendored action parser accepts the color-grade envelope without replaying imported history', () => {
  const grade = { type: 'update_color_grade', temperature: 12, warmth: 12 }
  const reply = (payload: unknown) => `Grade ready\n\`\`\`ovs-actions\n${JSON.stringify(payload)}\n\`\`\``
  assert.equal(OvsChatActionSchema.safeParse(grade).success, true)
  assert.equal(OvsChatActionSchema.safeParse({ ...grade, warmth: 101 }).success, false)
  const parsed = parseOvsActionsFromReply(reply({ actions: [grade] }))
  assert.deepEqual(parsed, parseOvsActionsFromReply(reply([grade])))
  assert.deepEqual(parsed.actions, [grade])

  const project = editorDocumentToCoreProject(decodeQaRoom('core-project', []))
  const store = new WorkbenchStore(project)
  const imported = {
    ...qaRoomMessage, messageId: 'msg_orca_history_warmth',
    sourceCarrier: 'desktop-standalone' as const, content: reply({ actions: [grade] }),
    turnTrace: { turnId: 'old-turn', state: 'done' as const, toolCalls: [] }
  }
  store.mergeOrcaGroupHistory([imported, imported])
  const saved = store.getSnapshot().project
  assert.deepEqual(saved.nodeGraphs, project.nodeGraphs)
  assert.deepEqual(saved.tracks, project.tracks)
  assert.equal(saved.collaborationRoom?.executedActionBatchKeys, undefined)
  const messages = saved.collaborationRoom?.messages
  assert.equal(messages?.length, 1)
  assert.equal(messages?.[0].messageId, imported.messageId)
  assert.equal(messages?.[0].content, 'Grade ready')
  assert.equal(messages?.[0].turnTrace, undefined)
})

test('Item #951: approved V1 and T1 renders survive the legacy editor save/reload path', () => {
  const state = createDefaultTrialProject()
  const prop = {
    kind: 'rendered_clip', projectId: state.projectId, label: 'Reviewed Render',
    mediaRef: { uri: '/workspace/render.mp4', kind: 'video', mimeType: 'video/mp4' },
    metadata: { externalEngineId: 'hyperframes', durationSeconds: 0.5, codecName: 'mpeg4' },
    createdAtIso: '2026-12-10T00:00:00.000Z'
  }
  let doc = decodeEditorContent({ kind: 'text', text: JSON.stringify(state) })
  for (const trackId of ['V1', 'T1']) {
    const clipId = `render_${trackId}`
    const current = editorDocumentToCoreProject(doc)
    const applied = applyApprovedMotionProposalToCoreProject(current, {
      proposalId: `renderprop_${trackId}`, revision: current.revision + 1,
      operation: 'import_rendered_clip', clipId, trackId,
      proposal: { ...prop, clipId, trackId }
    })
    if (!applied) throw new Error('Import approval did not reach the editor')
    doc = decodeEditorContent(encodeEditorDocument(applyCoreProjectToEditorDocument(doc, applied, 'one_click')))
    const reloaded = editorDocumentToCoreProject(doc)
    const clip = reloaded.tracks.find((track) => track.kind === (trackId === 'T1' ? 'take-candidates' : 'video'))
      ?.clips.find((entry) => entry.id === clipId)
    assert.deepEqual(clip?.mediaRef, prop.mediaRef)
    assert.deepEqual(clip?.metadata, prop.metadata)
    assert.equal(clip?.takes.length, trackId === 'T1' ? 1 : 0)
    assert.equal(clip?.activeTakeId, null)
  }
})

test('Item #951: no-op editor sync retains an empty T1 and its owner-only lock', () => {
  const state = createDefaultTrialProject()
  state.tracks.push({
    id: 'T1', trackId: 'T1', coreTrackId: 'trk_takes', name: 'Candidates', kind: 'Video',
    locked: false, lockedBy: 'director-bot', clips: [], clipIds: []
  })
  const doc = decodeEditorContent({ kind: 'text', text: JSON.stringify(state) })
  const core = editorDocumentToCoreProject(doc)
  const saved = decodeEditorContent(encodeEditorDocument(applyCoreProjectToEditorDocument(doc, core, 'one_click')))
  const track = saved.state.tracks.find((entry) => entry.trackId === 'T1')
  assert.equal(track?.locked, false)
  assert.equal(track?.lockedBy, 'director-bot')
  assert.deepEqual(track?.clips, [])
})

test('Item #951: editor sync retains T1 metadata, ordinary entries and rendered entries', () => {
  const state = createDefaultTrialProject()
  const ordinary = {
    ...state.tracks[0].clips[0], entityKind: 'candidate_take' as const,
    clipId: 'ordinary_take', trackId: 'T1', sourceBatchId: 'batch_01', sourceTakeId: 'take_01',
    metadata: { reviewer: 'director-bot' }
  }
  const rendered = {
    ...ordinary, clipId: 'rendered_take', sourceBatchId: null, sourceTakeId: null,
    startSec: 5, durationSec: 1,
    mediaRef: { uri: '/workspace/render.mp4', kind: 'video' as const, mimeType: 'video/mp4' },
    metadata: { externalEngineId: 'hyperframes', durationSeconds: 1 }
  }
  const track = {
    id: 'T1', trackId: 'T1', coreTrackId: 'trk_takes', kind: 'Video' as const,
    name: 'Review candidates', muted: true, solo: true, locked: true,
    lockedBy: 'director-bot', lockState: 'locked', metadata: { reviewGroup: 'Editors' },
    clips: [ordinary, rendered], clipIds: [ordinary.clipId, rendered.clipId]
  }
  state.tracks.push(track)
  const doc = decodeEditorContent({ kind: 'text', text: JSON.stringify(state) })
  const core = editorDocumentToCoreProject(doc)
  const coreTrack = core.tracks.find((entry) => entry.kind === 'take-candidates')!
  assert.deepEqual(coreTrack.metadata, {
    reviewGroup: 'Editors', lockedBy: 'director-bot', lockState: 'locked'
  })
  const saved = decodeEditorContent(encodeEditorDocument(applyCoreProjectToEditorDocument(doc, core, 'one_click')))
  const written = saved.state.tracks.find((entry) => entry.trackId === 'T1')!
  assert.equal(written.name, track.name)
  assert.equal(written.muted, true)
  assert.equal(written.solo, true)
  assert.equal(written.locked, true)
  assert.equal(written.lockedBy, 'director-bot')
  assert.equal(written.lockState, 'locked')
  assert.deepEqual(written.metadata, coreTrack.metadata)
  assert.deepEqual(written.clipIds, track.clipIds)
  assert.deepEqual(written.clips[0], ordinary)
  assert.deepEqual(written.clips[1]?.mediaRef, rendered.mediaRef)
  assert.deepEqual(written.clips[1]?.metadata, rendered.metadata)
})

test('OVS-18 customEditor: loads .ovs.json and round-trips .otio via orca.document.session()', async () => {
  const initialState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_init',
    projectId: 'proj_custom_editor_01'
  })
  const host = mockEditorHost({ text: JSON.stringify(initialState, null, 2) })
  try {
    const session = await startEditorSession()
    assert.equal(session.value.format, 'ovs')
    assert.equal(session.value.state.projectId, 'proj_custom_editor_01')
    assert.equal(session.value.state.tracks.length, 4)
    assert.equal(session.readOnly, false)

    // Verify .otio decode & encode round-trip preserves tracks, clips, and OVS metadata
    const otioSummary = buildOtioSummary(initialState)
    const decodedOtio = decodeEditorContent({ kind: 'text', text: otioSummary.otioJson })
    assert.equal(decodedOtio.format, 'otio')
    assert.equal(decodedOtio.state.projectId, 'proj_custom_editor_01')
    assert.equal(decodedOtio.state.tracks.length, 4)
    assert.equal(decodedOtio.state.tracks[0].clips.length, 3)

    const reencoded = encodeEditorDocument(decodedOtio)
    assert.equal(reencoded.kind, 'text')
    const parsedOtio = JSON.parse(reencoded.text)
    assert.equal(parsedOtio.OTIO_SCHEMA, 'Timeline.1')
    assert.equal(parsedOtio.metadata.ovs.projectId, 'proj_custom_editor_01')

    session.dispose()
  } finally {
    host.dispose()
  }
})

test('OVS-18 customEditor: conflict-free entity-ID merge preserves human timeline edits AND concurrent bot proposals', async () => {
  const baseState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_merge',
    projectId: 'proj_merge_01'
  })
  const host = mockEditorHost({ text: JSON.stringify(baseState, null, 2) })
  const replacedSnapshots: OvsEditorDocument[] = []

  try {
    const session = await startEditorSession({ debounceMs: 10 })
    session.onReplace((next) => replacedSnapshots.push(next))

    // Human edits grade preset + clip duration on V1 locally
    const humanGraded = updateGradeState(
      session.value.state,
      {
        gradePreset: 'kodak_2383',
        expectedRevision: session.value.state.revision,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517210000, trustedHostActor: 'human-workbench' }
    )
    const humanTracks = humanGraded.state.tracks.map((tr) =>
      tr.trackId === 'V1'
        ? {
            ...tr,
            clips: tr.clips.map((c) =>
              c.clipId === 'clip_v1_intro_01' ? { ...c, name: 'Human Trimmed Intro', durationSec: 4.5 } : c
            )
          }
        : tr
    )
    const humanDoc: OvsEditorDocument = {
      ...session.value,
      stage: 2,
      state: {
        ...humanGraded.state,
        tracks: humanTracks
      }
    }

    // External Bot writes new candidate takes, asset lock, voice profile, and AV sync anchor while human edit waits
    const botBatch = proposeGenerationState(
      baseState,
      {
        prompt: 'Brand macro reveal take',
        models: ['veo', 'kling'],
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517220000, trustedHostActor: 'human-workbench' }
    )
    const botLock = upsertAssetLockState(
      botBatch.state,
      {
        expectedRevision: botBatch.state.revision,
        assetId: 'asset_hero_watch',
        assetKind: 'product',
        name: 'Hero Watch Lock',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517221000, trustedHostActor: 'human-workbench' }
    )
    const botVoice = upsertVoiceProfileState(
      botLock.state,
      {
        expectedRevision: botLock.state.revision,
        name: 'Warm Commercial VO',
        voiceId: 'builtin-en-warm-01',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517222000, trustedHostActor: 'human-workbench' }
    )
    const botSync = proposeAvSyncState(
      botVoice.state,
      {
        expectedRevision: botVoice.state.revision,
        trackId: 'V1',
        beatBpm: 124,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517223000, trustedHostActor: 'human-workbench' }
    )

    session.change(humanDoc)
    host.conflictNext(JSON.stringify(botSync.state, null, 2))
    await host.flush()

    const merged = JSON.parse(host.text ?? '{}')
    // Human edits preserved
    assert.equal(merged.activeGradePreset, 'kodak_2383')
    const mergedIntro = merged.tracks[0].clips.find(
      (c: { clipId: string }) => c.clipId === 'clip_v1_intro_01'
    )
    assert.equal(mergedIntro.name, 'Human Trimmed Intro')
    assert.equal(mergedIntro.durationSec, 4.5)
    // External bot proposals merged cleanly by ID
    assert.equal(merged.batches.length, 1)
    assert.equal(merged.batches[0].takes.length, 2)
    assert.equal(merged.assetLocks.length, 1)
    assert.equal(merged.assetLocks[0].assetId, 'asset_hero_watch')
    assert.equal(merged.voiceProfiles.length, 1)
    assert.equal(merged.syncAnchors.length, 1)
    assert.equal(merged.syncAnchors[0].beatBpm, 124)
    // Conflict triggered refusal followed by successful merged resend
    assert.ok(host.edits.some((e) => e.refused === 'conflict'))
    assert.ok(host.edits.some((e) => e.refused === undefined))
    assert.ok(replacedSnapshots.length >= 1)

    // Also test non-conflicting outside replace when local editor is idle
    const botSecondLock = upsertAssetLockState(
      botSync.state,
      {
        expectedRevision: botSync.state.revision,
        assetId: 'asset_logo_pack',
        assetKind: 'brand_style',
        name: 'Logo Pack',
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { now: 1764517229000, trustedHostActor: 'human-workbench' }
    )
    host.replace(JSON.stringify(botSecondLock.state, null, 2))
    await host.flush()
    assert.equal(session.value.state.assetLocks.length, 2)

    session.dispose()
  } finally {
    host.dispose()
  }
})

test('OVS-18 customEditor: CommandHistory supports Undo/Redo and retains history across external merges', () => {
  const initialDoc = decodeEditorContent({
    kind: 'text',
    text: JSON.stringify(createDefaultTrialProject({ now: 0 }))
  })
  const history = new CommandHistory<OvsEditorDocument>(initialDoc)
  assert.equal(history.canUndo(), false)
  assert.equal(history.canRedo(), false)

  const step1 = history.push({ ...initialDoc, brief: 'First commercial brief', stage: 2 })
  const step2 = history.push({ ...step1, brief: 'Second refined brief', stage: 3 })
  assert.equal(history.canUndo(), true)
  assert.equal(step2.stage, 3)

  const undone1 = history.undo()
  assert.ok(undone1)
  assert.equal(undone1.brief, 'First commercial brief')
  assert.equal(undone1.stage, 2)
  assert.equal(history.canRedo(), true)

  const redone = history.redo()
  assert.ok(redone)
  assert.equal(redone.brief, 'Second refined brief')
  assert.equal(redone.stage, 3)

  // External merge updates present without erasing undo stack
  history.replacePresent({ ...redone, beatSnapEnabled: false })
  assert.equal(history.getPresent().beatSnapEnabled, false)
  assert.equal(history.canUndo(), true)
})

test('OVS-18 customEditor: WorkbenchHostAdapter bridges orca.plugin.request <-> orca.panels.handle and theme events', async () => {
  const worker = await mountWorker(workerMain)
  const initialState = createDefaultTrialProject({ now: 1764517200000 })
  const host = mockEditorHost({ text: JSON.stringify(initialState, null, 2) }, { colorScheme: 'dark' })

  // Wire mockEditorHost's `orca.plugin.request` directly to the real mounted trusted-worker (`orca.panels.handle`)
  const bridgedFrameApi = {
    ...host.orca,
    plugin: {
      ...host.orca.plugin,
      request: (name: string, input?: unknown) =>
        worker.request(name as never, input as never, { panel: 'ovs-project-editor' })
    }
  }

  try {
    const adapter = createOrcaWorkbenchHostAdapter({
      frameApi: bridgedFrameApi as typeof host.orca
    })
    assert.equal(adapter.hostKind, 'orca-custom-editor')

    // 1. Subscribe project sync through adapter & calibrate theme listener (`orca.on('theme', ...)`)
    const sync = await adapter.subscribeProjectSync(() => {})
    assert.equal(sync.getCurrent().state.projectId, initialState.projectId)

    const observedThemes: string[] = []
    const unsubTheme = adapter.onThemeChange((t) => observedThemes.push(t.colorScheme))
    host.setTheme('light')
    await new Promise((r) => setTimeout(r, 0))
    assert.deepEqual(observedThemes, ['light'])
    unsubTheme()

    // 2. Round-trip RPCs via `orca.plugin.request` -> `src/worker.ts` `orca.panels.handle`
    const connectors = await adapter.invokeWorker('studio.list_external_connectors', {
      actor: LOCKED_HOST_ACTOR
    })
    assert.equal(connectors.ok, true)
    assert.equal(connectors.engineMode, 'builtin_baseline')
    assert.equal(connectors.zeroExternalMcpReady, true)

    const state = await adapter.invokeWorker('studio.get_state', { actor: LOCKED_HOST_ACTOR })
    const lockRes = await adapter.invokeWorker('studio.upsert_asset_lock', {
      expectedRevision: state.revision,
      assetId: 'asset_adapter_test',
      assetKind: 'product',
      name: 'Adapter Test Asset',
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only'
    })
    assert.equal(lockRes.ok, true)
    assert.equal(lockRes.committed, false)
    assert.equal(lockRes.assetLock.assetId, 'asset_adapter_test')

    // 3. Commit local edit through adapter and flush to mockEditorHost
    sync.commitLocalChange({ ...sync.getCurrent(), brief: 'Updated via WorkbenchHostAdapter' })
    await sync.flush()
    assert.equal(JSON.parse(host.text ?? '{}').editorMeta.brief, 'Updated via WorkbenchHostAdapter')
    sync.dispose()
    assert.deepEqual(worker.refusals, [])
  } finally {
    host.dispose()
    await worker.deactivate()
  }
})

test('R1 P2-2 regression: three-way mergeScalar preserves untouched remote & local edits for playhead, selectionAnchor, bridge, fps, and clip sourceTakeId', () => {
  const baseState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'ed_3way',
    projectId: 'proj_3way_merge'
  })
  const baseDoc = decodeEditorContent({
    kind: 'text',
    text: JSON.stringify(baseState)
  })

  // Case A: Local edits ONLY projectName and clip duration; Remote concurrently updates playhead, selectionAnchor, bridge, fps, and clip sourceTakeId.
  const localDocA: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      projectName: 'Local Renamed Spot',
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01' ? { ...c, durationSec: 5.5 } : c
              )
            }
          : tr
      )
    }
  }

  const remoteSelectionAnchor = {
    anchorKind: 'saved_clip' as const,
    trackId: 'V1',
    clipId: 'clip_v1_hero_02',
    timelineRange: {
      startTime: { value: 96, rate: 30 },
      duration: { value: 180, rate: 30 }
    }
  }
  const remoteBridge = {
    ...baseDoc.state.bridge,
    mode: 'core-linked' as const,
    reachable: true,
    note: 'Connected to live workbench'
  }
  const remoteDocA: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      fps: 30,
      playhead: { value: 120, rate: 30 },
      selectionAnchor: remoteSelectionAnchor,
      bridge: remoteBridge,
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01'
                  ? { ...c, sourceTakeId: 'take_remote_veo_01', sourceBatchId: 'batch_remote_01' }
                  : c
              )
            }
          : tr
      )
    }
  }

  const mergedA = mergeEditorDocuments(baseDoc, remoteDocA, localDocA)
  assert.equal(mergedA.state.projectName, 'Local Renamed Spot')
  assert.equal(mergedA.state.fps, 30, 'Untouched local fps must NOT clobber remote fps update')
  assert.deepEqual(
    mergedA.state.playhead,
    { value: 120, rate: 30 },
    'Untouched local playhead must NOT clobber remote playhead update'
  )
  assert.deepEqual(
    mergedA.state.selectionAnchor,
    remoteSelectionAnchor,
    'Untouched local selectionAnchor must NOT clobber remote selectionAnchor update'
  )
  assert.deepEqual(
    mergedA.state.bridge,
    remoteBridge,
    'Untouched local bridge must NOT clobber remote bridge update'
  )
  const mergedIntroA = mergedA.state.tracks[0].clips.find((c) => c.clipId === 'clip_v1_intro_01')!
  assert.equal(mergedIntroA.durationSec, 5.5)
  assert.equal(
    mergedIntroA.sourceTakeId,
    'take_remote_veo_01',
    'Untouched local sourceTakeId must NOT clobber remote sourceTakeId update'
  )
  assert.equal(mergedA.state.activeTakes.clip_v1_intro_01, 'take_remote_veo_01')

  // Case B: Local intentionally edits playhead, selectionAnchor, bridge, fps, and sourceTakeId; Remote only edits projectName.
  const localSelectionAnchor = {
    anchorKind: 'saved_range' as const,
    trackId: 'V1',
    timelineRange: {
      startTime: { value: 24, rate: 60 },
      duration: { value: 120, rate: 60 }
    }
  }
  const localBridge = {
    ...baseDoc.state.bridge,
    note: 'Local bridge override'
  }
  const localDocB: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      fps: 60,
      playhead: { value: 48, rate: 60 },
      selectionAnchor: localSelectionAnchor,
      bridge: localBridge,
      tracks: baseDoc.state.tracks.map((tr) =>
        tr.trackId === 'V1'
          ? {
              ...tr,
              clips: tr.clips.map((c) =>
                c.clipId === 'clip_v1_intro_01' ? { ...c, sourceTakeId: 'take_local_kling_02' } : c
              )
            }
          : tr
      )
    }
  }
  const remoteDocB: OvsEditorDocument = {
    ...baseDoc,
    state: {
      ...baseDoc.state,
      projectName: 'Remote Renamed Spot'
    }
  }

  const mergedB = mergeEditorDocuments(baseDoc, remoteDocB, localDocB)
  assert.equal(mergedB.state.projectName, 'Remote Renamed Spot')
  assert.equal(mergedB.state.fps, 60)
  assert.deepEqual(mergedB.state.playhead, { value: 48, rate: 60 })
  assert.deepEqual(mergedB.state.selectionAnchor, localSelectionAnchor)
  assert.deepEqual(mergedB.state.bridge, localBridge)
  const mergedIntroB = mergedB.state.tracks[0].clips.find((c) => c.clipId === 'clip_v1_intro_01')!
  assert.equal(mergedIntroB.sourceTakeId, 'take_local_kling_02')
  assert.equal(mergedB.state.activeTakes.clip_v1_intro_01, 'take_local_kling_02')
})

function createDesktopBrandEspressoProject(): CoreProjectDocument {
  const base = createInitialProject({
    id: 'proj_brand_espresso_demo',
    name: 'Brand Espresso Launch — 15s Desktop Demo',
    fps: 24,
    timestamp: '2026-12-01T12:00:00.000Z'
  })
  return ProjectDocumentSchema.parse({
    ...base,
    assetReferences: [
      {
        id: 'asset_espresso_machine_sku',
        kind: 'product_sku',
        name: 'Brushed Steel Espresso Machine SKU',
        description: 'Matte black body with walnut portafilter handle and copper pressure gauge',
        canonicalTraitTokens: ['matte black body', 'walnut portafilter', 'copper pressure gauge'],
        referenceUris: ['ovs://assets/espresso-hero-01.png'],
        brandHexColors: ['#1C1917', '#B45309', '#F5F5F4'],
        lutId: 'lut_rec709_clean',
        seedAnchor: 7071,
        framingAnchor: 'product_hero'
      }
    ],
    consistencyLocks: [
      {
        id: 'lock_espresso_sku_project',
        assetId: 'asset_espresso_machine_sku',
        scope: 'project',
        strength: 'strict',
        weight: 0.92,
        enabled: true
      }
    ],
    voiceProfiles: [
      {
        id: 'voice_espresso_barista_en',
        displayName: 'Warm Barista Narrator (EN)',
        tier: 'builtin_baseline',
        connectorId: 'ovs.audio-consistency.builtin',
        externalVoiceId: 'builtin-en-warm-barista',
        language: 'en-US',
        speakingRate: 1.0,
        emotion: 'warm',
        pitchSemitones: -0.5,
        locked: true
      }
    ],
    audioMixSpec: {
      sampleRateHz: 48000,
      targetLufs: -14,
      truePeakDbtp: -1.0,
      loudnessRangeLu: 6.5,
      ducking: {
        enabled: true,
        dialogueTrackIds: ['trk_a1'],
        bgmTrackIds: ['trk_a1'],
        attenuationDb: -12,
        attackMs: 18,
        releaseMs: 140,
        thresholdDb: -24
      }
    },
    avSyncAnchors: [
      {
        id: 'sync_beat_hook_01',
        kind: 'beat_cut',
        videoTrackId: 'trk_v1',
        videoClipId: 'clip_hero',
        audioTrackId: 'trk_a1',
        audioClipId: 'clip_bgm_01',
        videoTime: { value: 96, rate: 24 },
        audioTime: { value: 96, rate: 24 },
        toleranceMs: 41.67,
        provenance: {
          tier: 'builtin_baseline',
          connectorId: 'ovs.av-sync.builtin',
          measuredDriftMs: 2.1
        }
      }
    ],
    referenceBreakdown: {
      id: 'brk_espresso_ref_01',
      sourceVideoUri: 'ovs://references/luxury-espresso-benchmark.mp4',
      durationSec: 15,
      fps: 24,
      aspectRatio: '16:9',
      estimatedBpm: 120,
      dominantPaletteHex: ['#1C1917', '#B45309', '#F5F5F4'],
      recommendedLutId: 'lut_rec709_clean',
      shots: [
        {
          shotIndex: 0,
          startSec: 0,
          durationSec: 4,
          framing: 'close_up',
          cameraMotion: 'push_in',
          visualSummary: 'Crema pour macro close-up',
          voiceoverLine: 'Crafted for every morning ritual.',
          onScreenText: 'CREMA PRECISION',
          cutOnBeat: true
        },
        {
          shotIndex: 1,
          startSec: 4,
          durationSec: 6,
          framing: 'product_hero',
          cameraMotion: 'orbit',
          visualSummary: 'Espresso chassis hero orbit',
          voiceoverLine: 'Thermal stability locked to 0.1 degrees.',
          onScreenText: 'PID THERMAL LOCK',
          cutOnBeat: true
        }
      ]
    },
    brandReplicationBrief: {
      breakdownId: 'brk_espresso_ref_01',
      targetBrandName: 'Aurelia Espresso',
      targetAssetIds: ['asset_espresso_machine_sku'],
      targetVoiceProfileId: 'voice_espresso_barista_en',
      targetLufs: -14,
      executionMode: 'auto_progressive'
    }
  })
}

test('OVS-18 <-> OVS-19 desktop interop: full ProjectDocument .ovs.json opens, merges concurrent updates, and round-trips with 0 lost fields', async () => {
  const desktopProject = createDesktopBrandEspressoProject()
  const rawWithDesktopMeta = {
    ...desktopProject,
    desktopWorkspaceNote: 'preserved-from-ovs-19'
  }
  const host = mockEditorHost({ text: JSON.stringify(rawWithDesktopMeta, null, 2) })

  try {
    const session = await startEditorSession({ debounceMs: 10 })
    assert.equal(session.value.format, 'core-project')
    assert.ok(session.value.coreProject)

    // 1. Exact lossless decode -> encode round-trip check
    const roundTrippedText = encodeEditorDocument(session.value)
    assert.equal(roundTrippedText.kind, 'text')
    const roundTrippedObj = JSON.parse(roundTrippedText.text)
    assert.deepEqual(roundTrippedObj, rawWithDesktopMeta)
    assert.equal(validateProjectInvariants(ProjectDocumentSchema.parse(roundTrippedObj)).valid, true)

    // 2. Concurrent edit conflict: local human updates clip name + brandReplicationBrief targetBrandName;
    //    external Bot/desktop adds a second assetReference, consistencyLock, voiceProfile, and avSyncAnchor.
    const localCore: CoreProjectDocument = {
      ...session.value.coreProject,
      revision: session.value.coreProject.revision + 1,
      tracks: session.value.coreProject.tracks.map((t) =>
        t.id === 'trk_v1'
          ? {
              ...t,
              clips: t.clips.map((c) =>
                c.id === 'clip_hook' ? { ...c, name: '01 Hook — Espresso Crema Push' } : c
              )
            }
          : t
      ),
      brandReplicationBrief: {
        ...session.value.coreProject.brandReplicationBrief!,
        targetBrandName: 'Aurelia Espresso Pro'
      }
    }
    const localDoc = applyCoreProjectToEditorDocument(session.value, localCore, 'rough_cut')

    const externalCore: CoreProjectDocument = {
      ...desktopProject,
      revision: desktopProject.revision + 2,
      assetReferences: [
        ...(desktopProject.assetReferences ?? []),
        {
          id: 'asset_barista_hands_char',
          kind: 'character',
          name: 'Barista Hands Anchor',
          description: 'Consistent barista wardrobe and natural warm tungsten lighting',
          canonicalTraitTokens: ['linen apron', 'warm tungsten key light'],
          referenceUris: ['ovs://assets/barista-hands.png']
        }
      ],
      consistencyLocks: [
        ...(desktopProject.consistencyLocks ?? []),
        {
          id: 'lock_barista_clip',
          assetId: 'asset_barista_hands_char',
          scope: 'clip',
          targetId: 'clip_hero',
          strength: 'guided',
          weight: 0.78,
          enabled: true
        }
      ],
      voiceProfiles: [
        ...(desktopProject.voiceProfiles ?? []),
        {
          id: 'voice_espresso_zh',
          displayName: 'Warm Barista Narrator (ZH)',
          tier: 'builtin_baseline',
          connectorId: 'ovs.audio-consistency.builtin',
          externalVoiceId: 'builtin-zh-warm-barista',
          language: 'zh-CN',
          speakingRate: 1.0,
          emotion: 'warm',
          pitchSemitones: 0,
          locked: true
        }
      ],
      avSyncAnchors: [
        ...(desktopProject.avSyncAnchors ?? []),
        {
          id: 'sync_beat_cta_02',
          kind: 'beat_cut',
          videoTrackId: 'trk_v1',
          videoClipId: 'clip_cta',
          audioTrackId: 'trk_a1',
          audioClipId: 'clip_bgm_01',
          videoTime: { value: 240, rate: 24 },
          audioTime: { value: 240, rate: 24 },
          toleranceMs: 41.67,
          provenance: {
            tier: 'builtin_baseline',
            connectorId: 'ovs.av-sync.builtin',
            measuredDriftMs: 1.4
          }
        }
      ]
    }

    session.change(localDoc)
    host.conflictNext(JSON.stringify({ ...externalCore, desktopWorkspaceNote: 'preserved-from-ovs-19' }, null, 2))
    await host.flush()

    const mergedRaw = JSON.parse(host.text ?? '{}')
    const mergedValidated = ProjectDocumentSchema.parse(mergedRaw)
    assert.equal(validateProjectInvariants(mergedValidated).valid, true)
    assert.equal(mergedRaw.desktopWorkspaceNote, 'preserved-from-ovs-19')

    // Local human changes preserved
    const mergedHookClip = mergedValidated.tracks
      .find((t) => t.id === 'trk_v1')!
      .clips.find((c) => c.id === 'clip_hook')!
    assert.equal(mergedHookClip.name, '01 Hook — Espresso Crema Push')
    assert.equal(mergedValidated.brandReplicationBrief?.targetBrandName, 'Aurelia Espresso Pro')

    // External Bot/desktop Phase 2 fields merged losslessly by ID
    assert.equal(mergedValidated.assetReferences?.length, 2)
    assert.equal(mergedValidated.consistencyLocks?.length, 2)
    assert.equal(mergedValidated.voiceProfiles?.length, 2)
    assert.equal(mergedValidated.avSyncAnchors?.length, 2)
    assert.deepEqual(mergedValidated.audioMixSpec, desktopProject.audioMixSpec)
    assert.deepEqual(mergedValidated.referenceBreakdown, desktopProject.referenceBreakdown)
    assert.equal(mergedValidated.nodeGraphs.length, desktopProject.nodeGraphs.length)
    assert.equal(mergedValidated.luts.length, desktopProject.luts.length)

    session.dispose()
  } finally {
    host.dispose()
  }
})

test('Item #882 custom editor searches the local fal catalog without network or worker RPC', async () => {
  const host = mockEditorHost({ text: '{}' })
  const originalFetch = globalThis.fetch
  const originalXhr = Object.getOwnPropertyDescriptor(globalThis, 'XMLHttpRequest')
  const requests: string[] = []
  function rejectNetwork(api: string): never {
    requests.push(api)
    throw new Error(`Unexpected catalog transport: ${api}`)
  }
  globalThis.fetch = () => rejectNetwork('fetch')
  Object.defineProperty(globalThis, 'XMLHttpRequest', {
    configurable: true,
    value: function () { rejectNetwork('XMLHttpRequest') }
  })
  try {
    const adapter = createWorkbenchUiHostAdapter({
      frameApi: {
        ...host.orca,
        plugin: { ...host.orca.plugin, request: () => rejectNetwork('worker RPC') }
      },
      subscribeExternalCoreProject: () => () => {}
    })
    assert.equal(adapter.hostKind, 'orca-custom-editor')
    const search = adapter.searchFalModels!
    const all = await search({ limit: 100 })
    assert.equal(all.source, 'offline_preset_catalog')
    assert.equal(all.models.length, 13)
    assert.equal(all.pricingAvailable, false)
    assert.match(all.notice ?? '', /内置模型/)
    const first = await search({ modality: 'video', q: '  HAPPY-WAN  ', limit: 2 })
    assert.equal(first.source, 'offline_preset_catalog')
    assert.equal(first.hasMore, true)
    assert.equal(first.models.length, 2)
    const rest = await search({ modality: 'video', q: 'happy-wan', cursor: first.nextCursor ?? undefined })
    assert.equal(rest.hasMore, false)
    const happyWan = [...first.models, ...rest.models]
    assert.equal(happyWan.every(model => model.modality === 'video' && model.source === all.source), true)
    assert.deepEqual(happyWan.map(model => model.endpointId).sort(), [
      'alibaba/happy-wan/edit-video',
      'alibaba/happy-wan/extend-video',
      'alibaba/happy-wan/image-to-video',
      'alibaba/happy-wan/reference-to-video',
      'alibaba/happy-wan/text-to-video'
    ])
    assert.deepEqual((await search({ modality: 'image', q: 'happy-wan' })).models, [])
    assert.deepEqual(requests, [])
  } finally {
    globalThis.fetch = originalFetch
    if (originalXhr) Object.defineProperty(globalThis, 'XMLHttpRequest', originalXhr)
    else Reflect.deleteProperty(globalThis, 'XMLHttpRequest')
    host.dispose()
  }
})

test('Item #924 desktop-only actions are guarded without invoking the sandbox worker', async () => {
  const host = mockEditorHost({ text: '{}' })
  const requests: string[] = []
  const importHints: string[] = []
  try {
    const adapter = createWorkbenchUiHostAdapter({
      frameApi: {
        ...host.orca,
        plugin: {
          ...host.orca.plugin,
          request: async (method: string) => {
            requests.push(method)
            throw new Error('Unexpected worker request')
          }
        }
      },
      subscribeExternalCoreProject: () => () => {},
      onMediaImportUnavailable: (hint: string) => importHints.push(hint)
    })
    assert.deepEqual(await adapter.importMediaFiles(), [])
    assert.match(importHints.join(''), /桌面端/)
    for (const capability of [
      'hasConfiguredFalKey',
      'resolveMediaPlaybackUrl',
      'falQuote',
      'falRunQueue',
      'listVaultSecrets',
      'upsertVaultSecret',
      'runLocalFfmpegExport',
      'cancelLocalFfmpegExport',
      'onLocalFfmpegExportProgress',
      'revealExportedFile'
    ]) {
      assert.equal(capability in adapter, false)
    }
    assert.deepEqual(requests, [])
  } finally {
    host.dispose()
  }
})

test('OVS-22 / Item #795 / Item #809 real @ovs/workbench-ui vendor bundle: pinned Core provenance, WorkbenchStore sync, and AgentHostAdapter wiring', async () => {
  assert.equal(VENDOR_PROVENANCE.coreRepo, 'IcestoneTech/video-studio-core')
  assert.equal(VENDOR_PROVENANCE.coreCommit, '0f856a6e3ae74490500f57e522583cf5623cfabd')
  assert.equal(VENDOR_PROVENANCE.packageName, '@ovs/workbench-ui')

  const worker = await mountWorker(workerMain)
  const desktopProject = createDesktopBrandEspressoProject()
  const host = mockEditorHost({ text: JSON.stringify(desktopProject, null, 2) }, { colorScheme: 'dark' })

  const bridgedFrameApi = {
    ...host.orca,
    plugin: {
      ...host.orca.plugin,
      request: (name: string, input?: unknown) =>
        worker.request(name as never, input as never, { panel: 'ovs-project-editor' })
    }
  }

  try {
    const session = await startEditorSession({
      frameApi: bridgedFrameApi as typeof host.orca,
      debounceMs: 10
    })
    const initialCore = editorDocumentToCoreProject(session.value)
    const store = new WorkbenchStore(initialCore, { initialStage: 'one_click' })

    const uiAdapter = createWorkbenchUiHostAdapter({
      frameApi: bridgedFrameApi as typeof host.orca,
      subscribeExternalCoreProject: (cb) => {
        const sub = session.onReplace((nextDoc) => cb(editorDocumentToCoreProject(nextDoc)))
        return () => sub.dispose()
      }
    })
    assert.equal(uiAdapter.hostKind, 'orca-custom-editor')

    // 1. Worker RPC through `orca.plugin.request` -> `src/worker.ts` `orca.panels.handle`
    const connectors = await uiAdapter.invokeWorker<
      { actor: string },
      { ok: boolean; engineMode: string; zeroExternalMcpReady: boolean }
    >('studio.list_external_connectors', { actor: LOCKED_HOST_ACTOR })
    assert.equal(connectors.ok, true)
    assert.equal(connectors.engineMode, 'builtin_baseline')
    assert.equal(connectors.zeroExternalMcpReady, true)

    // 2. Theme propagation via `orca.on('theme', ...)`
    const themes: string[] = []
    const unsubTheme = uiAdapter.onThemeChange((t) => themes.push(t))
    host.setTheme('light')
    await new Promise((r) => setTimeout(r, 0))
    assert.deepEqual(themes, ['light'])
    unsubTheme()

    // 3. Stage transitions inside real `WorkbenchStore`
    assert.equal(store.getSnapshot().activeStage, 'one_click')
    store.setStage('rough_cut')
    assert.equal(store.getSnapshot().activeStage, 'rough_cut')
    store.setStage('finishing')
    assert.equal(store.getSnapshot().activeStage, 'finishing')

    // 4. External document sync pushes into `WorkbenchStore.applyExternalProjectDocument`
    const unsubSync = uiAdapter.subscribeProjectSync((doc) => {
      store.applyExternalProjectDocument(doc)
    })
    const updatedExternal: CoreProjectDocument = {
      ...desktopProject,
      revision: desktopProject.revision + 1,
      name: 'Externally Updated Desktop Espresso Spot'
    }
    host.replace(JSON.stringify(updatedExternal, null, 2))
    await host.flush()
    assert.equal(store.getSnapshot().project.name, 'Externally Updated Desktop Espresso Spot')
    assert.equal(store.getSnapshot().invariants.valid, true)

    unsubSync()
    session.dispose()
    assert.deepEqual(worker.refusals, [])

    // 5. Defensive discoveredBots guard when studio.list_studio_bots omits discoveredBots
    const partialProbeAdapter = createWorkbenchUiHostAdapter({
      frameApi: {
        ...host.orca,
        plugin: {
          ...host.orca.plugin,
          request: async () => ({ status: 'ready', runtimeReachable: true })
        }
      } as typeof host.orca,
      subscribeExternalCoreProject: () => () => {}
    })
    const guardedProbe = await partialProbeAdapter.discoverStudioBots?.({ forceRefresh: false })
    assert.deepEqual(guardedProbe?.discoveredBots, [])
  } finally {
    host.dispose()
    await worker.deactivate()
  }
})

test('P1-F1 regression: decodeEditorContent rejects malformed schemaVersion 1.0.0 payloads without crashing or leaking coreProject', () => {
  const validCore = createDesktopBrandEspressoProject()
  const malformedCases: Array<{ label: string; raw: unknown }> = [
    { label: 'tracks: [null]', raw: { ...validCore, tracks: [null] } },
    { label: 'tracks: [{}]', raw: { ...validCore, tracks: [{}] } },
    { label: 'nodeGraphs: [null]', raw: { ...validCore, nodeGraphs: [null] } },
    { label: 'generationBatches: [null]', raw: { ...validCore, generationBatches: [null] } },
    { label: 'luts: [null]', raw: { ...validCore, luts: [null] } },
    { label: 'exportManifests: [null]', raw: { ...validCore, exportManifests: [null] } },
    {
      label: 'minimal schemaVersion 1.0.0 with null tracks',
      raw: { schemaVersion: '1.0.0', id: 'p_bad', name: 'Bad', settings: { fps: 24 }, tracks: [null] }
    }
  ]

  for (const tc of malformedCases) {
    const decoded = decodeEditorContent({ kind: 'text', text: JSON.stringify(tc.raw) })
    assert.equal(decoded.coreProject, undefined, `${tc.label}: coreProject must be undefined on safeParse failure`)
    assert.equal(decoded.format, 'ovs', `${tc.label}: format must fall back to ovs`)
    assert.ok(
      typeof decoded.parseError === 'string' && decoded.parseError.length > 0,
      `${tc.label}: parseError diagnostic must be preserved`
    )
    const fallbackCore = editorDocumentToCoreProject(decoded)
    assert.equal(ProjectDocumentSchema.safeParse(fallbackCore).success, true)
    assert.equal(validateProjectInvariants(fallbackCore).valid, true)
  }

  // Catch branch: syntax error and non-object JSON must reset format & coreProject cleanly
  for (const brokenText of ['{"schemaVersion":"1.0.0", broken', 'null', '[]']) {
    const decoded = decodeEditorContent({ kind: 'text', text: brokenText })
    assert.equal(decoded.format, 'ovs')
    assert.equal(decoded.coreProject, undefined)
    assert.ok(decoded.state.tracks.length > 0)
  }
})

test('P1-F1 regression: mergeEditorDocuments and orca.document.session handle malformed schemaVersion 1.0.0 collections safely', async () => {
  const validCore = createDesktopBrandEspressoProject()
  const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(validCore) })

  // 1. Direct mergeEditorDocuments defense-in-depth with malformed coreProject arrays containing null, primitives, arrays, and {}
  const malformedCoreOutside = {
    ...validCore,
    revision: validCore.revision + 1,
    tracks: [
      null,
      {},
      'not-a-track',
      42,
      ['nested-array'],
      {
        ...validCore.tracks[0],
        markers: [null, {}],
        clips: [
          null,
          {},
          {
            ...validCore.tracks[0].clips[0],
            name: 'Valid Outside Clip',
            takes: [null, {}],
            markers: [null, {}],
            subtitleCues: [null, {}],
            beatMarkers: [null, {}]
          }
        ]
      }
    ],
    nodeGraphs: [null, {}, ...validCore.nodeGraphs],
    generationBatches: [
      null,
      {},
      {
        id: 'batch_safe_01',
        variants: [null, {}, { id: 'var_safe_01', label: 'Safe Variant' }]
      }
    ],
    luts: [null, {}, ...validCore.luts],
    exportManifests: [null, {}],
    assetReferences: [null, {}, ...(validCore.assetReferences ?? [])],
    consistencyLocks: [null, {}, ...(validCore.consistencyLocks ?? [])],
    voiceProfiles: [null, {}, ...(validCore.voiceProfiles ?? [])],
    avSyncAnchors: [null, {}, ...(validCore.avSyncAnchors ?? [])]
  } as unknown as CoreProjectDocument

  const malformedCoreMine = {
    ...validCore,
    revision: validCore.revision + 2,
    tracks: [
      null,
      {},
      {
        ...validCore.tracks[0],
        clips: [
          null,
          {},
          {
            ...validCore.tracks[0].clips[0],
            name: 'Valid Mine Clip',
            takes: [null, {}]
          }
        ]
      }
    ],
    nodeGraphs: [null, ...validCore.nodeGraphs],
    generationBatches: [
      null,
      {
        id: 'batch_safe_01',
        variants: [null, { id: 'var_safe_02', label: 'Mine Variant' }]
      }
    ],
    luts: [null, ...validCore.luts],
    exportManifests: [null],
    assetReferences: [null, ...(validCore.assetReferences ?? [])],
    consistencyLocks: [null, ...(validCore.consistencyLocks ?? [])],
    voiceProfiles: [null, ...(validCore.voiceProfiles ?? [])],
    avSyncAnchors: [null, ...(validCore.avSyncAnchors ?? [])]
  } as unknown as CoreProjectDocument

  const mergedCoreDoc = mergeEditorDocuments(
    baseDoc,
    { ...baseDoc, format: 'core-project', coreProject: malformedCoreOutside },
    { ...baseDoc, format: 'core-project', coreProject: malformedCoreMine }
  )
  assert.ok(mergedCoreDoc.coreProject)
  assert.equal(mergedCoreDoc.coreProject.tracks.length, 1)
  assert.equal(mergedCoreDoc.coreProject.tracks[0].clips.length, 1)
  assert.equal(mergedCoreDoc.coreProject.nodeGraphs.length, validCore.nodeGraphs.length)
  assert.equal(mergedCoreDoc.coreProject.luts.length, validCore.luts.length)
  assert.equal(mergedCoreDoc.coreProject.exportManifests.length, 0)
  assert.equal(mergedCoreDoc.coreProject.generationBatches.length, 1)
  assert.equal(mergedCoreDoc.coreProject.generationBatches[0].variants?.length, 2)
  assert.equal(mergedCoreDoc.coreProject.assetReferences?.length, validCore.assetReferences?.length)
  assert.equal(mergedCoreDoc.coreProject.consistencyLocks?.length, validCore.consistencyLocks?.length)
  assert.equal(mergedCoreDoc.coreProject.voiceProfiles?.length, validCore.voiceProfiles?.length)
  assert.equal(mergedCoreDoc.coreProject.avSyncAnchors?.length, validCore.avSyncAnchors?.length)

  // 2. End-to-end orca.document.session() merge callback with malformed external conflict payloads
  const malformedConflictPayloads = [
    { ...validCore, tracks: [null] },
    { ...validCore, tracks: [{}] },
    { ...validCore, nodeGraphs: [null] },
    { ...validCore, generationBatches: [null] },
    { ...validCore, luts: [null] },
    { ...validCore, exportManifests: [null] }
  ]

  for (const badPayload of malformedConflictPayloads) {
    const host = mockEditorHost({ text: JSON.stringify(validCore, null, 2) })
    try {
      const session = await startEditorSession({ debounceMs: 10 })
      const editedCore: CoreProjectDocument = {
        ...validCore,
        revision: validCore.revision + 1,
        name: 'Local Edit Before Malformed External Conflict'
      }
      session.change(applyCoreProjectToEditorDocument(session.value, editedCore, 'rough_cut'))
      host.conflictNext(JSON.stringify(badPayload, null, 2))
      await host.flush()
      assert.equal(session.value.coreProject, undefined)
      assert.equal(session.value.format, 'ovs')
      assert.ok(typeof session.value.parseError === 'string' && session.value.parseError.length > 0)
      session.dispose()
    } finally {
      host.dispose()
    }
  }

  // 3. Defense-in-depth: editorDocumentToCoreProject rejects manually attached malformed coreProject
  const manuallyMalformedDoc: OvsEditorDocument = {
    ...baseDoc,
    format: 'core-project',
    coreProject: { ...validCore, tracks: [null] } as unknown as CoreProjectDocument
  }
  const safeFallbackCore = editorDocumentToCoreProject(manuallyMalformedDoc)
  assert.equal(ProjectDocumentSchema.safeParse(safeFallbackCore).success, true)
  assert.equal(validateProjectInvariants(safeFallbackCore).valid, true)

  // 4. Bridge-format mergeEditorDocuments guards null/non-object items across tracks/batches/locks/profiles/anchors/proposals
  const bridgeBase = decodeEditorContent({
    kind: 'text',
    text: JSON.stringify(createDefaultTrialProject({ now: 0 }))
  })
  const malformedBridgeOutside: OvsEditorDocument = {
    ...bridgeBase,
    pendingProposals: [null, {}] as unknown as OvsEditorDocument['pendingProposals'],
    state: {
      ...bridgeBase.state,
      revision: bridgeBase.state.revision + 1,
      tracks: [null, {}, ...bridgeBase.state.tracks] as unknown as OvsEditorDocument['state']['tracks'],
      batches: [null, {}] as unknown as OvsEditorDocument['state']['batches'],
      assetLocks: [null, {}] as unknown as OvsEditorDocument['state']['assetLocks'],
      voiceProfiles: [null, {}] as unknown as OvsEditorDocument['state']['voiceProfiles'],
      syncAnchors: [null, {}] as unknown as OvsEditorDocument['state']['syncAnchors']
    }
  }
  const bridgeMine: OvsEditorDocument = {
    ...bridgeBase,
    stage: 2,
    state: { ...bridgeBase.state, projectName: 'Safe Bridge Merge' }
  }
  const mergedBridge = mergeEditorDocuments(bridgeBase, malformedBridgeOutside, bridgeMine)
  assert.equal(mergedBridge.state.projectName, 'Safe Bridge Merge')
  assert.equal(mergedBridge.state.tracks.length, bridgeBase.state.tracks.length)
  assert.equal(mergedBridge.state.batches.length, 0)
  assert.equal(mergedBridge.pendingProposals.length, 0)
})

test('OVS-20 lossless bidirectional sync & concurrent 3-way merge of botPresence, botActions, pendingBotPatches, orcaConnection, and githubBinding', async () => {
  const baseProject = createDesktopBrandEspressoProject()
  const baseWithCollab: CoreProjectDocument = ProjectDocumentSchema.parse({
    ...baseProject,
    botPresence: [
      {
        botId: 'bot-director',
        role: 'director-bot',
        displayNameZh: '🎬 分镜导演 Bot',
        colorHex: '#4F46E5',
        status: 'working',
        targetAnchor: 'track:V1',
        actionBubbleZh: '正在整理开场镜头',
        progressPct: 40,
        updatedAtIso: '2026-12-02T01:00:00.000Z',
        ttlMs: 8000
      }
    ],
    botActions: [
      {
        id: 'act_01',
        botId: 'bot-director',
        role: 'director-bot',
        targetAnchor: 'track:V1',
        summaryZh: '已排布 3 段品牌镜头',
        timestampIso: '2026-12-02T01:00:00.000Z'
      }
    ],
    orcaConnection: {
      hostMode: 'orca-custom-editor',
      orcaRuntimeDetected: true,
      connectedBotNames: ['director-bot'],
      boundProjectPath: '/workspace/espresso.ovs.json',
      liveSyncPhase: 'watching'
    },
    githubBinding: {
      status: 'bound_clean',
      repoFullName: 'peterhiroshi-hub/espresso-spot',
      branch: 'main',
      managedByBot: true
    }
  })

  // 1. Exact lossless round-trip
  const decoded = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseWithCollab, null, 2) })
  assert.equal(decoded.format, 'core-project')
  const reencoded = encodeEditorDocument(decoded)
  assert.equal(reencoded.kind, 'text')
  assert.deepEqual(JSON.parse(reencoded.text), baseWithCollab)

  // 2. Concurrent merge: local adds visual-grade-bot presence + pendingBotPatch + githubBinding.branch,
  //    external adds audio-beat-bot presence + botAction + orcaConnection.liveSyncPhase
  const localCore: CoreProjectDocument = ProjectDocumentSchema.parse({
    ...baseWithCollab,
    revision: baseWithCollab.revision + 1,
    botPresence: [
      ...(baseWithCollab.botPresence ?? []),
      {
        botId: 'bot-grade',
        role: 'visual-grade-bot',
        displayNameZh: '🎨 视觉调色 Bot',
        colorHex: '#E11D48',
        status: 'waiting_approval',
        targetAnchor: 'zone:pro_inspector',
        actionBubbleZh: '电影暖色提案待采纳',
        progressPct: 100,
        updatedAtIso: '2026-12-02T01:00:05.000Z',
        ttlMs: 8000
      }
    ],
    pendingBotPatches: [
      {
        patchId: 'patch_warm_01',
        authorBotId: 'bot-grade',
        mode: 'propose_only',
        expectedRevision: baseWithCollab.revision,
        gradeParams: { exposure: 0.25, contrast: 1.1 }
      }
    ],
    githubBinding: {
      ...baseWithCollab.githubBinding!,
      branch: 'variant/warm-look'
    }
  })

  const externalCore: CoreProjectDocument = ProjectDocumentSchema.parse({
    ...baseWithCollab,
    revision: baseWithCollab.revision + 2,
    botPresence: [
      ...(baseWithCollab.botPresence ?? []),
      {
        botId: 'bot-audio',
        role: 'audio-beat-bot',
        displayNameZh: '🎵 音频节拍 Bot',
        colorHex: '#059669',
        status: 'working',
        targetAnchor: 'track:A1',
        actionBubbleZh: '正在执行 -14 LUFS 混音',
        progressPct: 80,
        updatedAtIso: '2026-12-02T01:00:06.000Z',
        ttlMs: 8000
      }
    ],
    botActions: [
      ...(baseWithCollab.botActions ?? []),
      {
        id: 'act_02',
        botId: 'bot-audio',
        role: 'audio-beat-bot',
        targetAnchor: 'track:A1',
        summaryZh: '已对齐 120 BPM 鼓点',
        timestampIso: '2026-12-02T01:00:06.000Z'
      }
    ],
    orcaConnection: {
      ...baseWithCollab.orcaConnection!,
      liveSyncPhase: 'bots_active'
    }
  })

  const baseDoc = decoded
  const localDoc = applyCoreProjectToEditorDocument(baseDoc, localCore, 'one_click')
  const externalDoc = applyCoreProjectToEditorDocument(baseDoc, externalCore, 'one_click')
  const merged = mergeEditorDocuments(baseDoc, externalDoc, localDoc)

  assert.equal(merged.format, 'core-project')
  assert.ok(merged.coreProject)
  const validated = ProjectDocumentSchema.parse(merged.coreProject)
  assert.equal(validated.botPresence?.length, 3, 'All 3 distinct botPresence entries must survive concurrent merge')
  assert.equal(validated.botActions?.length, 2, 'External botActions must merge cleanly')
  assert.equal(validated.pendingBotPatches?.length, 1, 'Local pendingBotPatches must survive merge')
  assert.equal(validated.orcaConnection?.liveSyncPhase, 'bots_active')
  assert.equal(validated.githubBinding?.branch, 'variant/warm-look')
})

test('OVS-20 WorkbenchUiHostAdapter: probeOrcaHost returns ready and studio.apply_bot_patch enforces propose_only & UNAUTHORIZED_APPLY via trusted worker', async () => {
  const worker = await mountWorker(workerMain)
  const desktopProject = createDesktopBrandEspressoProject()
  const host = mockEditorHost({ text: JSON.stringify(desktopProject, null, 2) }, { colorScheme: 'dark' })

  const bridgedFrameApi = {
    ...host.orca,
    plugin: {
      ...host.orca.plugin,
      request: (name: string, input?: unknown) =>
        worker.request(name as never, input as never, { panel: 'ovs-project-editor' })
    }
  }

  try {
    const uiAdapter = createWorkbenchUiHostAdapter({
      frameApi: bridgedFrameApi as typeof host.orca,
      subscribeExternalCoreProject: () => () => {}
    })

    const probe = await uiAdapter.probeOrcaHost!()
    assert.equal(probe.status, 'ready')
    assert.equal(probe.runtimeReachable, true)
    assert.equal(probe.pluginInstalled, true)

    const workerState = await uiAdapter.invokeWorker<{ actor: string }, { revision: number }>(
      'studio.get_state',
      { actor: LOCKED_HOST_ACTOR }
    )
    const patchRes = await uiAdapter.applyBotPatch!({
      expectedRevision: workerState.revision,
      actor: LOCKED_HOST_ACTOR,
      applyMode: 'propose_only',
      patch: {
        patchId: 'patch_worker_ui_01',
        authorBotId: 'visual-grade-bot',
        mode: 'propose_only',
        expectedRevision: workerState.revision,
        gradeParams: { exposure: 0.15, contrast: 1.05 }
      }
    })
    assert.equal(patchRes.ok, true)
    assert.equal(patchRes.committed, false)

    await assert.rejects(
      () =>
        uiAdapter.applyBotPatch!({
          expectedRevision: workerState.revision,
          actor: LOCKED_HOST_ACTOR,
          applyMode: 'commit',
          patch: {
            patchId: 'patch_worker_ui_bad',
            authorBotId: 'visual-grade-bot',
            mode: 'human_confirmed_apply',
            expectedRevision: workerState.revision,
            gradeParams: { exposure: 0.5 }
          }
        })
    )
    assert.deepEqual(worker.refusals, [])
  } finally {
    host.dispose()
    await worker.deactivate()
  }
})

test('OVS-22 TC-25 & TC-32: carrierMode="orca-plugin" enforces embedBotChat=false, Wave 1/2/3 fields round-trip & 3-way merge losslessly, and buildActiveSessionPointer emits carrier="orca_custom_editor"', () => {
  const pluginCaps = createStudioHostCapabilities('orca-plugin')
  assert.equal(pluginCaps.carrierMode, 'orca-plugin')
  assert.equal(pluginCaps.embedBotChat, false)
  assert.equal(pluginCaps.showPluginConfigSidebar, true)

  const baseCore: CoreProjectDocument = {
    ...createInitialProject({ id: 'proj_wave3_sync', name: 'Wave 3 Sync Spot', fps: 24 }),
    permissionMode: 'ask_before_generating',
    budgetGuard: {
      runCostCapUsd: 1.5,
      projectCostCapUsd: 5.0,
      cycleCostCapUsd: 20.0,
      cyclePeriod: 'monthly',
      maxRetriesPerStep: 2,
      autoFallbackToAskOnCap: true
    },
    modelPoolConfig: {
      localMotionGraphicAlwaysOn: true,
      preferMotionGraphicForGraphics: true,
      enabledModelIds: ['fal-ai/kling-video/v2/master/image-to-video'],
      defaultDispatchMode: 'single',
      maxConcurrentCompareModels: 2,
      customFalEndpoints: []
    },
    linkedBotIds: ['director-bot'],
    defaultResponderBotId: 'director-bot',
    collaborationRoom: {
      roomMode: 'orca_linked_group',
      defaultResponderBotId: 'director-bot',
      linkedBotIds: ['director-bot'],
      messages: [
        {
          messageId: 'msg_base_01',
          senderType: 'user',
          senderId: 'creator',
          senderName: '创作者',
          content: '初始需求',
          mentions: [],
          routedToBotIds: ['director-bot'],
          sourceCarrier: 'orca-plugin',
          createdAtIso: '2026-12-02T10:00:00.000Z'
        }
      ]
    },
    pendingNeedsMeCards: []
  }

  const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseCore, null, 2) })
  assert.equal(baseDoc.format, 'core-project')
  assert.equal(baseDoc.coreProject?.permissionMode, 'ask_before_generating')
  assert.equal(baseDoc.coreProject?.defaultResponderBotId, 'director-bot')

  const mineCore: CoreProjectDocument = {
    ...baseCore,
    revision: 2,
    budgetGuard: { ...baseCore.budgetGuard!, runCostCapUsd: 3.0 },
    updatedAt: '2026-12-02T10:01:00.000Z'
  }
  const outsideCore: CoreProjectDocument = {
    ...baseCore,
    revision: 2,
    collaborationRoom: {
      ...baseCore.collaborationRoom!,
      messages: [
        ...baseCore.collaborationRoom!.messages,
        {
          messageId: 'msg_bot_02',
          senderType: 'bot',
          senderId: 'director-bot',
          senderName: '分镜导演',
          content: '已提交 V1 卡点精剪提案',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'orca-plugin',
          linkedProposalId: 'tlprop_01',
          createdAtIso: '2026-12-02T10:02:00.000Z'
        }
      ]
    },
    pendingNeedsMeCards: [
      {
        decisionId: 'needsme_sync_01',
        triggerKind: 'destructive_edit_guard',
        pausedNodeId: 'tlprop_01',
        contextSummaryZh: '请求波纹删除冗余镜头',
        questionZh: '是否确认波纹删除？',
        options: [{ optionId: 'opt_ok', labelZh: '确认', recommended: true, actionType: 'approve_plan' }],
        allowFreeformReply: true,
        orcaNativeNeedsYouSync: true,
        createdAtIso: '2026-12-02T10:02:00.000Z'
      }
    ],
    updatedAt: '2026-12-02T10:02:00.000Z'
  }

  const mineDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(mineCore) })
  const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })
  const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)

  assert.equal(merged.coreProject?.budgetGuard?.runCostCapUsd, 3.0)
  assert.equal(merged.coreProject?.collaborationRoom?.messages.length, 2)
  assert.equal(merged.coreProject?.pendingNeedsMeCards?.length, 1)

  const pointer = buildActiveSessionPointer(merged.coreProject!, '/Users/demo/wave3.ovs.json')
  assert.equal(pointer.schemaVersion, 1)
  assert.equal(pointer.carrier, 'orca_custom_editor')
  assert.equal(pointer.activeProjectPath, '/Users/demo/wave3.ovs.json')
  assert.equal(pointer.defaultResponderBotId, 'director-bot')
  assert.deepEqual(pointer.pendingNeedsMeIds, ['needsme_sync_01'])
})

test('P1-P7-B2, P2-2 & P2-3: editorDocumentToCoreProject sanitizes tlprop_/patch_ pausedNodeId & XSS room text, and editor index hard-clamps carrierMode to orca-plugin', async () => {
  const editorIndex = await import('./index')
  assert.equal(
    (editorIndex as Record<string, unknown>).FORCED_PLUGIN_CARRIER_MODE,
    'orca-plugin',
    'src/editor/index.ts must export FORCED_PLUGIN_CARRIER_MODE="orca-plugin"'
  )
  const clampFn = (editorIndex as Record<string, unknown>).resolvePluginCarrierMode as
    | ((requested?: unknown) => string)
    | undefined
  assert.equal(typeof clampFn, 'function', 'src/editor/index.ts must export resolvePluginCarrierMode')
  assert.equal(clampFn!('desktop-standalone'), 'orca-plugin')
  assert.equal(clampFn!('web-standalone'), 'orca-plugin')
  assert.equal(clampFn!(undefined), 'orca-plugin')

  const baseCore = createDesktopBrandEspressoProject()
  const dirtyCore: CoreProjectDocument = {
    ...baseCore,
    pendingNeedsMeCards: [
      {
        decisionId: 'needsme_ui_01',
        triggerKind: 'destructive_edit_guard',
        pausedNodeId: 'tlprop_check_02',
        contextSummaryZh: '时间轴波纹删除确认',
        questionZh: '是否确认删除？',
        options: [{ optionId: 'opt_1', labelZh: '确认', recommended: true, actionType: 'approve_plan' }],
        allowFreeformReply: true,
        orcaNativeNeedsYouSync: true,
        createdAtIso: '2026-12-02T10:00:00.000Z'
      },
      {
        decisionId: 'needsme_ui_02',
        triggerKind: 'destructive_edit_guard',
        pausedNodeId: 'patch_grade_09',
        contextSummaryZh: '调色参数确认',
        questionZh: '是否应用调色参数？',
        options: [{ optionId: 'opt_2', labelZh: '确认', recommended: true, actionType: 'approve_plan' }],
        allowFreeformReply: true,
        orcaNativeNeedsYouSync: true,
        createdAtIso: '2026-12-02T10:01:00.000Z'
      }
    ],
    collaborationRoom: {
      roomMode: 'local_builtin_studio',
      defaultResponderBotId: 'director-bot',
      linkedBotIds: [],
      messages: [
        {
          messageId: 'msg_xss_01',
          senderType: 'bot',
          senderId: 'director-bot',
          senderName: '<script>evil()</script>',
          content: '<img src=x onerror="alert(1)">安全提示',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'orca-plugin',
          createdAtIso: '2026-12-02T10:02:00.000Z'
        }
      ]
    }
  }

  const decoded = decodeEditorContent({ kind: 'text', text: JSON.stringify(dirtyCore) })
  const projected = editorDocumentToCoreProject(decoded)
  assert.equal(projected.pendingNeedsMeCards?.[0]?.pausedNodeId, '时间轴剪辑提案')
  assert.equal(projected.pendingNeedsMeCards?.[1]?.pausedNodeId, '画面参数调整提案')
  for (const card of projected.pendingNeedsMeCards ?? []) {
    assert.equal(/tlprop_|patch_/i.test(card.pausedNodeId), false)
  }
  const msg = projected.collaborationRoom?.messages[0]
  assert.equal(msg?.content.includes('<img'), false)
  assert.equal(msg?.content.includes('&lt;img'), true)
  assert.equal(msg?.senderName.includes('<script>'), false)
})

test('Hotfix #654 customEditor sync.ts round-trip: decodes, projects to CoreProjectDocument, and re-encodes .ovs.json written by studio.open_editor / studio.create_project cleanly', async () => {
  const { buildOvsProjectDocument } = await import('../dual-carrier-runtime.mjs')
  const state = createDefaultTrialProject({
    fps: 24,
    projectId: 'proj_hotfix_654_rt',
    projectEpoch: 'ep_654'
  })
  const diskDoc = buildOvsProjectDocument({
    ...state,
    projectName: 'Hotfix 654 Launch Spot',
    permissionMode: 'ask_before_generating',
    linkedBotIds: ['9e20a55e-d706-4f90-b04c-bf8ca780feb2']
  } as unknown as Record<string, unknown>)

  const rawJson = `${JSON.stringify(diskDoc, null, 2)}\n`
  const decoded = decodeEditorContent({ kind: 'text', text: rawJson })
  assert.equal(decoded.format, 'ovs')
  assert.equal(decoded.parseError, undefined)
  assert.equal(decoded.state.projectId, 'proj_hotfix_654_rt')
  assert.equal(decoded.state.projectName, 'Hotfix 654 Launch Spot')
  assert.equal(decoded.state.tracks.length, state.tracks.length)

  const coreProject = editorDocumentToCoreProject(decoded)
  assert.equal(coreProject.id, 'proj_hotfix_654_rt')
  assert.equal(coreProject.name, 'Hotfix 654 Launch Spot')
  assert.equal(coreProject.settings.fps, 24)
  assert.ok(coreProject.tracks.length >= 3)

  const encoded = encodeEditorDocument(decoded)
  assert.equal(encoded.kind, 'text')
  const reparsed = decodeEditorContent(encoded)
  assert.equal(reparsed.parseError, undefined)
  assert.equal(reparsed.state.projectId, 'proj_hotfix_654_rt')
  assert.equal(reparsed.state.projectName, 'Hotfix 654 Launch Spot')
})

test('Item #809 R1 P1-P2: bidirectional Core <-> Bridge projection preserves track locked/lockedBy/lockState and clip transitionIn/transitionOut/commercialMotion/aeTemplate, keeping 423 TRACK_LOCKED enforced after sync', async () => {
  const { applyTransitionState } = await import('../motion-transitions-core.mjs')

  const baseCore = createInitialProject({
    id: 'proj_item809_p1p2',
    name: 'P1-P2 Roundtrip Spot',
    fps: 24
  })
  const v1Core = baseCore.tracks.find((t) => t.kind === 'video')!
  const firstClip = v1Core.clips[0]!

  const transitionIn = {
    id: 'tr_in_crosszoom',
    presetId: 'crosszoom',
    durationSec: 0.55,
    durationFrames: 13,
    easing: 'easeInOut'
  }
  const transitionOut = {
    id: 'tr_out_fadeblack',
    presetId: 'fadeblack',
    durationSec: 0.75,
    durationFrames: 18,
    easing: 'easeOut'
  }
  const commercialMotion = {
    engine: 'animejs-v4',
    templateId: 'kpi_counter_bar',
    params: { title: '转化率', kpiValue: 320, accentColor: '#FBBF24' }
  }
  const aeTemplate = {
    templateId: 'ae_brand_badge',
    format: 'lottie_json',
    activeAnimationId: null,
    summary: { name: 'Brand Badge', width: 1920, height: 1080, fps: 24, durationSec: 3, layerCount: 1, assetCount: 0 },
    lottiePayload: { v: '5.12.2', nm: 'Brand Badge', fr: 24, ip: 0, op: 72, w: 1920, h: 1080, assets: [], layers: [{ ty: 4, nm: 'Bar' }] },
    sourceRef: { kind: 'workspace_relative_path', relativePath: 'templates/brand.json', format: 'lottie_json' },
    textOverrides: { headline: 'ORCA' },
    paramOverrides: { speed: 1.2 },
    alphaMode: 'straight'
  }

  const enrichedCore: CoreProjectDocument = {
    ...baseCore,
    tracks: baseCore.tracks.map((tr) =>
      tr.id !== v1Core.id
        ? tr
        : {
            ...tr,
            locked: true,
            metadata: { lockedBy: 'director-bot', lockState: 'human_locked' },
            clips: tr.clips.map((c) =>
              c.id !== firstClip.id
                ? c
                : {
                    ...c,
                    transitionIn,
                    transitionOut,
                    metadata: { commercialMotion, aeTemplate }
                  }
            )
          }
    )
  }

  // 1. Core -> Bridge (via decodeEditorContent of Core project)
  const decodedCore = decodeEditorContent({ kind: 'text', text: JSON.stringify(enrichedCore) })
  assert.equal(decodedCore.format, 'core-project')
  const bridgeV1 = decodedCore.state.tracks.find((t) => t.kind === 'Video')!
  assert.equal(bridgeV1.locked, true, 'Core -> Bridge must preserve track.locked')
  assert.equal((bridgeV1 as Record<string, unknown>).lockedBy, 'director-bot')
  assert.equal((bridgeV1 as Record<string, unknown>).lockState, 'human_locked')
  const bridgeClip = bridgeV1.clips[0] as Record<string, unknown>
  assert.deepEqual(bridgeClip.transitionIn, transitionIn)
  assert.deepEqual(bridgeClip.transitionOut, transitionOut)
  assert.deepEqual((bridgeClip.metadata as Record<string, unknown>)?.commercialMotion, commercialMotion)
  assert.deepEqual((bridgeClip.metadata as Record<string, unknown>)?.aeTemplate, aeTemplate)

  // 2. Verify 423 TRACK_LOCKED remains enforced on synced Bridge state!
  const lockedAttempt = applyTransitionState(decodedCore.state, {
    clipId: bridgeV1.clips[0].clipId,
    edge: 'in',
    presetId: 'fade',
    expectedRevision: decodedCore.state.revision,
    botId: 'visual-grade-bot'
  })
  assert.equal(lockedAttempt.ok, false)
  assert.equal(lockedAttempt.statusCode, 423)
  assert.equal(lockedAttempt.code, 'TRACK_LOCKED')

  // 3. Bridge (`ovs` format) -> Core -> Bridge round-trip via editorDocumentToCoreProject & applyCoreProjectToEditorDocument
  const ovsDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(decodedCore.state) })
  assert.equal(ovsDoc.format, 'ovs')
  const projectedCore = editorDocumentToCoreProject(ovsDoc)
  const projectedV1 = projectedCore.tracks.find((t) => t.kind === 'video')!
  assert.equal(projectedV1.locked, true, 'Bridge -> Core must preserve track.locked')
  assert.equal((projectedV1.metadata as Record<string, unknown>)?.lockedBy, 'director-bot')
  const projectedClip = projectedV1.clips[0] as Record<string, unknown>
  assert.equal((projectedClip.transitionIn as Record<string, unknown>)?.presetId, 'crosszoom')
  assert.equal((projectedClip.transitionOut as Record<string, unknown>)?.presetId, 'fadeblack')
  assert.deepEqual((projectedClip.metadata as Record<string, unknown>)?.commercialMotion, commercialMotion)
  assert.deepEqual((projectedClip.metadata as Record<string, unknown>)?.aeTemplate, aeTemplate)

  // 4. applyCoreProjectToEditorDocument back onto `ovs` document must preserve all of them
  const appliedBack = applyCoreProjectToEditorDocument(ovsDoc, projectedCore, 'finishing')
  const backV1 = appliedBack.state.tracks.find((t) => t.trackId === 'V1')!
  assert.equal(backV1.locked, true, 'applyCoreProjectToEditorDocument must preserve track.locked')
  assert.equal((backV1 as Record<string, unknown>).lockedBy, 'director-bot')
  const backClip = backV1.clips[0] as Record<string, unknown>
  assert.equal((backClip.transitionIn as Record<string, unknown>)?.presetId, 'crosszoom')
  assert.equal((backClip.transitionOut as Record<string, unknown>)?.presetId, 'fadeblack')
  assert.deepEqual((backClip.metadata as Record<string, unknown>)?.commercialMotion, commercialMotion)
  assert.deepEqual((backClip.metadata as Record<string, unknown>)?.aeTemplate, aeTemplate)
})

test('Item #809 R1 P1-P3: 3-way merge deletion semantics never resurrect cleared transitions or motion metadata when concurrent edit renames clip', () => {
  const baseCore = createInitialProject({
    id: 'proj_item809_p1p3',
    name: 'P1-P3 Merge Deletion Spot',
    fps: 24
  })
  const v1 = baseCore.tracks.find((t) => t.kind === 'video')!
  const clipId = v1.clips[0]!.id

  const fadeTransition = {
    id: 'tr_in_fade',
    presetId: 'fade',
    durationSec: 0.6,
    durationFrames: 14,
    easing: 'easeInOut'
  }
  const outTransition = {
    id: 'tr_out_wipe',
    presetId: 'wipeleft',
    durationSec: 0.5,
    durationFrames: 12,
    easing: 'easeOut'
  }
  const motionMeta = {
    commercialMotion: {
      engine: 'animejs-v4',
      templateId: 'kinetic_title',
      params: { title: 'Intro' }
    }
  }

  const baseWithMeta: CoreProjectDocument = {
    ...baseCore,
    revision: 2,
    tracks: baseCore.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) =>
              c.id !== clipId
                ? c
                : { ...c, transitionIn: fadeTransition, transitionOut: outTransition, metadata: motionMeta }
            )
          }
    )
  }

  // Local edit (`mine`) clears `transitionIn` and `metadata.commercialMotion`
  const mineCore: CoreProjectDocument = {
    ...baseWithMeta,
    revision: 3,
    tracks: baseWithMeta.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) => {
              if (c.id !== clipId) return c
              const nextClip = { ...c }
              delete (nextClip as Record<string, unknown>).transitionIn
              delete (nextClip as Record<string, unknown>).metadata
              return nextClip
            })
          }
    )
  }

  // External edit (`outside`) renames the clip and clears `transitionOut`, leaving `transitionIn` unchanged from base
  const outsideCore: CoreProjectDocument = {
    ...baseWithMeta,
    revision: 3,
    tracks: baseWithMeta.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) => {
              if (c.id !== clipId) return c
              const nextClip = { ...c, name: 'Externally Renamed Hero Clip' }
              delete (nextClip as Record<string, unknown>).transitionOut
              return nextClip
            })
          }
    )
  }

  const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseWithMeta) })
  const mineDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(mineCore) })
  const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })

  const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)
  const mergedClip = merged.coreProject!.tracks.find((t) => t.id === v1.id)!.clips.find((c) => c.id === clipId)! as Record<string, unknown>

  assert.equal(mergedClip.name, 'Externally Renamed Hero Clip', 'External rename must be preserved')
  assert.equal(mergedClip.transitionIn, undefined, 'Local transitionIn deletion MUST NOT be resurrected')
  assert.equal(mergedClip.transitionOut, undefined, 'External transitionOut deletion MUST NOT be resurrected')
  assert.equal(
    (mergedClip.metadata as Record<string, unknown> | undefined)?.commercialMotion,
    undefined,
    'Local metadata.commercialMotion deletion MUST NOT be resurrected'
  )

  // Also test Bridge `ovs` format 3-way merge deletion semantics
  const baseOvs = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseDoc.state) })
  const mineOvs = decodeEditorContent({ kind: 'text', text: JSON.stringify(mineDoc.state) })
  const outsideOvs = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideDoc.state) })
  const mergedOvs = mergeEditorDocuments(baseOvs, outsideOvs, mineOvs)
  const mergedBridgeClip = mergedOvs.state.tracks.find((t) => t.kind === 'Video')!.clips[0] as Record<string, unknown>
  assert.equal(mergedBridgeClip.name, 'Externally Renamed Hero Clip')
  assert.equal(mergedBridgeClip.transitionIn, undefined, 'Bridge 3-way merge MUST NOT resurrect cleared transitionIn')
  assert.equal(mergedBridgeClip.transitionOut, undefined, 'Bridge 3-way merge MUST NOT resurrect cleared transitionOut')
})

test('Item #809 R2-P1-P1b: custom editor main.ts handles motion.proposal_approved live sync into WorkbenchStore and triggers controlled save preserving Core fields', async () => {
  const mainMod = (await import('./main')) as Record<string, unknown>
  assert.equal(
    typeof mainMod.bindMotionProposalApprovedSync,
    'function',
    'Expected src/editor/main.ts to export bindMotionProposalApprovedSync'
  )

  const baseCore = createInitialProject({
    id: 'proj_editor_live_sync_p1b',
    name: 'Editor Live Sync Spot',
    fps: 24
  })
  const v1 = baseCore.tracks.find((t) => t.kind === 'video')!
  const clipId = v1.clips[0]!.id
  const richCoreRaw: Record<string, unknown> = {
    ...baseCore,
    assets: [{ id: 'asset_keep', uri: 'media/keep.mp4' }],
    nodeGraph: { nodes: [{ id: 'ng_1', type: 'lut' }] },
    botCursors: [{ botId: 'visual-grade-bot', x: 0.5, y: 0.5 }],
    customMetadata: { keepMe: '100%' }
  }

  let savedTexts: string[] = []
  let savedRevision = baseCore.revision
  const eventListeners = new Map<string, Set<(payload: unknown) => void>>()

  const hostBridge: AgentHostAdapter = {
    hostId: 'orca',
    sessionStorage: {
      async loadProject() {
        return { text: JSON.stringify(richCoreRaw), path: '/workspace/projects/live.ovs.json' }
      },
      async saveProject(text: string) {
        savedTexts.push(text)
        savedRevision += 1
        return { ok: true, revision: savedRevision }
      },
      subscribeExternalChanges() {
        return () => {}
      }
    },
    panelMessaging: {
      async request() {
        return {} as never
      },
      handle() {
        return () => {}
      },
      subscribeEvent<TPayload = unknown>(event: string, cb: (payload: TPayload) => void) {
        let set = eventListeners.get(event)
        if (!set) {
          set = new Set()
          eventListeners.set(event, set)
        }
        const wrapped = (p: unknown) => cb(p as TPayload)
        set.add(wrapped)
        return () => {
          set?.delete(wrapped)
        }
      }
    } as AgentHostAdapter['panelMessaging'],
    botDirectory: { async listAvailableBots() { return [] } },
    commandInvocation: { async invokeHostCommand() { return null } },
    fileOpenSave: {
      async openFileDialog() { return null },
      async saveAsDialog() { return { cancelled: true } }
    },
    presenceTransport: {
      async publishBotPresence() {},
      subscribeBotPresence() { return () => {} }
    }
  }

  const session = await startEditorSession({ hostAdapter: hostBridge, debounceMs: 5 })
  const initialCore = editorDocumentToCoreProject(session.value)
  const store = new WorkbenchStore(initialCore)
  let currentDoc = session.value
  let lastCommittedJson = JSON.stringify(initialCore)

  const bindFn = mainMod.bindMotionProposalApprovedSync as (opts: {
    hostBridge: AgentHostAdapter
    store: WorkbenchStore
    session: typeof session
    projectPath?: string
    getCurrentDoc: () => OvsEditorDocument
    setCurrentDoc: (doc: OvsEditorDocument) => void
    setLastCommittedJson: (json: string) => void
    setApplyingExternal: (flag: boolean) => void
    notifyExternalListeners: (doc: CoreProjectDocument) => void
    pushActiveSession: (doc: CoreProjectDocument) => void
  }) => () => void

  const notified: CoreProjectDocument[] = []
  const unsub = bindFn({
    hostBridge,
    store,
    session,
    projectPath: '/workspace/projects/live.ovs.json',
    getCurrentDoc: () => currentDoc,
    setCurrentDoc: (d) => {
      currentDoc = d
    },
    setLastCommittedJson: (j) => {
      lastCommittedJson = j
    },
    setApplyingExternal: () => {},
    notifyExternalListeners: (d) => notified.push(d),
    pushActiveSession: () => {}
  })

  try {
    const handlers = eventListeners.get('motion.proposal_approved')
    assert.ok(handlers && handlers.size === 1, 'Expected motion.proposal_approved subscription')

    for (const fn of handlers) {
      fn({
        proposalId: 'trprop_live_01',
        operation: 'apply_transition',
        trackId: v1.id,
        clipId,
        revision: baseCore.revision + 1,
        activeProjectPath: '/workspace/projects/live.ovs.json',
        proposal: {
          proposalId: 'trprop_live_01',
          kind: 'transition',
          operation: 'apply_transition',
          edge: 'in',
          trackId: v1.id,
          clipId,
          transition: {
            id: 'tr_live_crosszoom',
            presetId: 'crosszoom',
            durationSec: 0.6,
            durationFrames: 14,
            easing: 'easeInOut'
          }
        }
      })
    }

    await session.flush()

    const updatedClip = store
      .getSnapshot()
      .project.tracks.find((t) => t.id === v1.id)!
      .clips.find((c) => c.id === clipId) as Record<string, unknown>
    assert.equal((updatedClip.transitionIn as Record<string, unknown>)?.presetId, 'crosszoom')
    assert.ok(lastCommittedJson.includes('crosszoom'))
    assert.ok(savedTexts.length >= 1, 'Expected controlled save to persist updated .ovs.json')

    const savedObj = JSON.parse(savedTexts[savedTexts.length - 1]) as Record<string, unknown>
    assert.deepEqual(savedObj.assets, richCoreRaw.assets)
    assert.deepEqual(savedObj.nodeGraph, richCoreRaw.nodeGraph)
    assert.deepEqual(savedObj.botCursors, richCoreRaw.botCursors)
    assert.deepEqual(savedObj.customMetadata, richCoreRaw.customMetadata)
    const savedTracks = savedObj.tracks as Array<{ id: string; clips: Array<Record<string, unknown>> }>
    const savedClip = savedTracks.find((t) => t.id === v1.id)!.clips.find((c) => c.id === clipId)!
    assert.equal((savedClip.transitionIn as Record<string, unknown>)?.presetId, 'crosszoom')
  } finally {
    unsub()
    session.dispose()
  }
})

test('Item #809 Phase B (AC-3 P2-R3-2): lightweight >200 KiB broadcast with requiresDocumentPull=true triggers document.get() pull and syncs full Lottie + Core fields without loss', async () => {
  const mainMod = await import('./main')
  const baseCore = createDesktopBrandEspressoProject()
  const v1 = baseCore.tracks.find((t) => t.kind === 'video')!
  const clipId = v1.clips[0].id

  const initialRaw = {
    ...baseCore,
    assets: [{ id: 'asset_pull_01', uri: 'file:///workspace/media/pull.mov' }],
    nodeGraph: { id: 'ng_pull', nodes: [{ id: 'n1', type: 'grade' }], edges: [] },
    botCursors: [{ botId: 'director-bot', x: 0.3, y: 0.7 }],
    customMetadata: { brand: 'PhaseB-Pull' }
  }

  // Authoritative updated document on disk containing a >200 KiB approved Lottie payload + Phase B fields
  const largeLayers = Array.from({ length: 160 }, (_, idx) => ({
    ty: 4,
    nm: `Pulled_Layer_${idx}`,
    shapes: [{ nm: `Payload_${idx}_${'X'.repeat(1400)}` }]
  }))
  const updatedRaw = {
    ...initialRaw,
    revision: baseCore.revision + 1,
    tracks: baseCore.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) =>
              c.id !== clipId
                ? c
                : {
                    ...c,
                    motion3D: {
                      presetId: 'hero_kinetic_3d_bloom',
                      headline: 'PULLED 3D',
                      subtitle: 'REALTIME',
                      accentColor: '#38BDF8',
                      cameraOrbitDeg: 22,
                      fov: 45,
                      fontScale: 1,
                      durationSec: 3,
                      postprocessing: {
                        bloom: { enabled: true, intensity: 1.5, luminanceThreshold: 0.3, radius: 0.7 },
                        glitch: { enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 },
                        noise: { enabled: false, opacity: 0.18, premultiply: true },
                        depthOfField: { enabled: false, focusDistance: 0.02, focalLength: 0.045, bokehScale: 2.4 },
                        vignette: { enabled: true, offset: 0.3, darkness: 0.42 },
                        godRays: { enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 }
                      }
                    },
                    metadata: {
                      ...(c.metadata ?? {}),
                      aeTemplate: {
                        templateId: 'ae_large_pulled',
                        format: 'lottie_json',
                        lottiePayload: { v: '5.12.2', nm: 'Pulled 230KiB', fr: 24, ip: 0, op: 72, w: 1920, h: 1080, layers: largeLayers }
                      },
                      programmaticMotion: {
                        templateId: 'workflow_step_flow',
                        engine: 'motion-canvas-core',
                        params: { title: 'PULLED WORKFLOW', bpm: 120 }
                      }
                    }
                  }
            )
          }
    )
  }
  const updatedText = JSON.stringify(updatedRaw)
  assert.ok(new TextEncoder().encode(updatedText).byteLength > 200 * 1024)

  let documentGetCalls = 0
  let activeText = JSON.stringify(initialRaw)
  const eventListeners = new Map<string, Set<(payload: unknown) => void>>()

  const hostBridge: AgentHostAdapter = {
    hostId: 'orca',
    sessionStorage: {
      async loadProject() {
        documentGetCalls += 1
        return { text: activeText, path: '/workspace/projects/pull.ovs.json' }
      },
      async saveProject(text: string) {
        activeText = text
        return { ok: true, revision: baseCore.revision + 2 }
      },
      subscribeExternalChanges() {
        return () => {}
      }
    },
    panelMessaging: {
      async request<TReq, TRes>() {
        return {} as TRes
      },
      handle() {
        return () => {}
      },
      subscribeEvent(event, cb) {
        let set = eventListeners.get(event)
        if (!set) {
          set = new Set()
          eventListeners.set(event, set)
        }
        set.add(cb as (payload: unknown) => void)
        return () => set?.delete(cb as (payload: unknown) => void)
      }
    },
    botDirectory: { async listAvailableBots() { return [] } },
    commandInvocation: { async invokeHostCommand() { return null } },
    fileOpenSave: {
      async openFileDialog() { return null },
      async saveAsDialog() { return { cancelled: true } }
    },
    presenceTransport: {
      async publishBotPresence() {},
      subscribeBotPresence() { return () => {} }
    }
  }

  const session = await startEditorSession({ hostAdapter: hostBridge, debounceMs: 5 })
  const initialCore = editorDocumentToCoreProject(session.value)
  const store = new WorkbenchStore(initialCore)
  let currentDoc = session.value
  let lastCommittedJson = JSON.stringify(initialCore)
  const notified: CoreProjectDocument[] = []

  const unsub = mainMod.bindMotionProposalApprovedSync({
    hostBridge,
    store,
    session,
    projectPath: '/workspace/projects/pull.ovs.json',
    getCurrentDoc: () => currentDoc,
    setCurrentDoc: (d) => {
      currentDoc = d
    },
    setLastCommittedJson: (j) => {
      lastCommittedJson = j
    },
    setApplyingExternal: () => {},
    notifyExternalListeners: (d) => notified.push(d),
    pushActiveSession: () => {}
  })

  try {
    // Disk/document updated by worker atomic writeback
    const callsBefore = documentGetCalls
    activeText = updatedText

    // Worker sends lightweight revision notice (< 200 KiB) with requiresDocumentPull: true
    const handlers = eventListeners.get('motion.proposal_approved')
    assert.ok(handlers && handlers.size === 1)
    for (const fn of handlers) {
      fn({
        proposalId: 'aeprop_large_pull_01',
        operation: 'apply_ae_template',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pull.ovs.json',
        revision: baseCore.revision + 1,
        requiresDocumentPull: true,
        payloadBytes: new TextEncoder().encode(updatedText).byteLength
      })
    }

    // Deterministic condition polling until async document.get() pull notifies listeners
    const pullDeadline = Date.now() + 2000
    while (notified.length < 1) {
      if (Date.now() >= pullDeadline) {
        throw new Error('Timed out waiting for requiresDocumentPull document.get() sync')
      }
      await Promise.resolve()
    }

    assert.equal(documentGetCalls, callsBefore + 1, 'Expected requiresDocumentPull=true to invoke document.get() / loadProject')
    assert.equal(notified.length, 1)
    assert.ok(lastCommittedJson.includes('ae_large_pulled'))

    const syncedClip = store
      .getSnapshot()
      .project.tracks.find((t) => t.id === v1.id)!
      .clips.find((c) => c.id === clipId) as Record<string, unknown>
    assert.equal((syncedClip.motion3D as Record<string, unknown>)?.headline, 'PULLED 3D')
    const syncedMeta = syncedClip.metadata as Record<string, Record<string, unknown>>
    assert.equal(syncedMeta.aeTemplate?.templateId, 'ae_large_pulled')
    assert.equal(
      ((syncedMeta.aeTemplate?.lottiePayload as Record<string, unknown>)?.layers as unknown[])?.length,
      160
    )
    assert.equal(syncedMeta.programmaticMotion?.templateId, 'workflow_step_flow')
    // Verify Core extras preserved 100%
    assert.deepEqual(currentDoc.coreExtras?.assets, initialRaw.assets)
    assert.deepEqual(currentDoc.coreExtras?.nodeGraph, initialRaw.nodeGraph)
    assert.deepEqual(currentDoc.coreExtras?.botCursors, initialRaw.botCursors)
    assert.deepEqual(currentDoc.coreExtras?.customMetadata, initialRaw.customMetadata)
  } finally {
    unsub()
    session.dispose()
  }
})

test('Item #809 Phase B (AC-5): bidirectional Core <-> Bridge projection and 3-way merge preserve motion3D, postprocessing, and metadata.programmaticMotion AND honor explicit deletion without resurrection', () => {
  const baseCore = createDesktopBrandEspressoProject()
  const v1 = baseCore.tracks.find((t) => t.kind === 'video')!
  const clipId = v1.clips[0].id

  const samplePost = {
    bloom: { enabled: true, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
    glitch: { enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 },
    noise: { enabled: false, opacity: 0.18, premultiply: true },
    depthOfField: { enabled: false, focusDistance: 0.02, focalLength: 0.045, bokehScale: 2.4 },
    vignette: { enabled: true, offset: 0.3, darkness: 0.42 },
    godRays: { enabled: true, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 }
  }
  const sampleMotion3D = {
    presetId: 'hero_kinetic_3d_bloom' as const,
    headline: 'ORCA 3D',
    subtitle: 'CINEMA',
    accentColor: '#38BDF8',
    cameraOrbitDeg: 22,
    fov: 45,
    fontScale: 1.05,
    postprocessing: samplePost,
    durationSec: 3.0
  }
  const sampleProg = {
    templateId: 'beat_explainer_sequence',
    engine: 'motion-canvas-core',
    params: { title: 'BEAT SYNC', bpm: 120 }
  }

  const withPhaseB: CoreProjectDocument = {
    ...baseCore,
    tracks: baseCore.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) =>
              c.id !== clipId
                ? c
                : {
                    ...c,
                    motion3D: sampleMotion3D,
                    postprocessing: samplePost,
                    metadata: { ...(c.metadata ?? {}), programmaticMotion: sampleProg }
                  }
            )
          }
    )
  }

  // 1. Bidirectional Core -> Bridge -> Core roundtrip
  const decodedCore = decodeEditorContent({ kind: 'text', text: JSON.stringify(withPhaseB) })
  const bridgeClip = decodedCore.state.tracks.find((t) => t.trackId === 'V1')!.clips[0]
  assert.deepEqual(bridgeClip.motion3D, sampleMotion3D)
  assert.deepEqual(bridgeClip.postprocessing, samplePost)
  assert.deepEqual((bridgeClip.metadata as Record<string, unknown>)?.programmaticMotion, sampleProg)

  const bridgeOnlyDoc = { ...decodedCore, format: 'ovs' as const, coreProject: undefined }
  const projectedCore = editorDocumentToCoreProject(bridgeOnlyDoc)
  const projectedClip = projectedCore.tracks.find((t) => t.kind === 'video')!.clips[0]
  assert.equal(projectedClip.motion3D?.presetId, 'hero_kinetic_3d_bloom')
  assert.equal(projectedClip.postprocessing?.godRays.enabled, true)
  assert.equal(
    ((projectedClip.metadata as Record<string, Record<string, unknown>>)?.programmaticMotion)?.templateId,
    'beat_explainer_sequence'
  )

  // 2. 3-way merge explicit deletion semantics (local deletes motion3D + postprocessing; outside deletes programmaticMotion)
  const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(withPhaseB) })
  const mineCore: CoreProjectDocument = {
    ...withPhaseB,
    tracks: withPhaseB.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) => {
              if (c.id !== clipId) return c
              const next = { ...c }
              delete next.motion3D
              delete next.postprocessing
              return next
            })
          }
    )
  }
  const outsideCore: CoreProjectDocument = {
    ...withPhaseB,
    tracks: withPhaseB.tracks.map((tr) =>
      tr.id !== v1.id
        ? tr
        : {
            ...tr,
            clips: tr.clips.map((c) => {
              if (c.id !== clipId) return c
              const nextMeta: Record<string, unknown> = { ...(c.metadata as Record<string, unknown> | undefined) }
              delete nextMeta.programmaticMotion
              return { ...c, name: 'Renamed Outside', metadata: nextMeta }
            })
          }
    )
  }

  const mineDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(mineCore) })
  const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })
  const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)

  const mergedCoreClip = merged.coreProject!.tracks.find((t) => t.id === v1.id)!.clips.find((c) => c.id === clipId)!
  assert.equal(mergedCoreClip.name, 'Renamed Outside')
  assert.equal(mergedCoreClip.motion3D, undefined, 'Local deletion of motion3D MUST NOT be resurrected')
  assert.equal(mergedCoreClip.postprocessing, undefined, 'Local deletion of postprocessing MUST NOT be resurrected')
  assert.equal(
    (mergedCoreClip.metadata as Record<string, unknown> | undefined)?.programmaticMotion,
    undefined,
    'Outside deletion of programmaticMotion MUST NOT be resurrected'
  )

  const mergedBridgeClip = merged.state.tracks.find((t) => t.trackId === 'V1')!.clips.find((c) => c.clipId === clipId)!
  assert.equal(mergedBridgeClip.motion3D, undefined, 'Bridge merge MUST NOT resurrect deleted motion3D')
  assert.equal(mergedBridgeClip.postprocessing, undefined, 'Bridge merge MUST NOT resurrect deleted postprocessing')
  assert.equal(
    (mergedBridgeClip.metadata as Record<string, unknown> | undefined)?.programmaticMotion,
    undefined,
    'Bridge merge MUST NOT resurrect deleted programmaticMotion'
  )
})

test('Phase C math scene roundtrips and explicit removal survives local or external clip edits', () => {
  const bridge = decodeEditorContent({ kind: 'text', text: JSON.stringify(createDefaultTrialProject()) })
  const core = editorDocumentToCoreProject(bridge)
  const track = core.tracks.find((t) => t.kind === 'video')!
  const clip = track.clips[0]
  const parsed = MathExplainerSceneSchema.safeParse({
    templateId: 'vector_coordinate_transform',
    matrixValues: [[2, 1], [0, 3]],
    preferManim: false
  })
  assert.ok(parsed.success)
  clip.mathExplainer = parsed.data
  const readCoreClip = (doc: OvsEditorDocument) =>
    editorDocumentToCoreProject(doc).tracks.find((t) => t.kind === 'video')!.clips[0]

  for (const source of [
    bridge,
    decodeEditorContent({ kind: 'text', text: JSON.stringify(core) })
  ]) {
    const base = applyCoreProjectToEditorDocument(source, core, 'finishing')
    const encoded = decodeEditorContent(encodeEditorDocument(base))
    assert.deepEqual(readCoreClip(encoded).mathExplainer, parsed.data)
    assert.deepEqual(base.state.tracks[0].clips[0].mathExplainer, parsed.data)

    const renaming = structuredClone(core)
    renaming.tracks.find((t) => t.kind === 'video')!.clips[0].name = 'Concurrent rename'
    const clearing = structuredClone(core)
    delete clearing.tracks.find((t) => t.kind === 'video')!.clips[0].mathExplainer
    const renamed = applyCoreProjectToEditorDocument(base, renaming, 'finishing')
    const cleared = applyCoreProjectToEditorDocument(base, clearing, 'finishing')
    for (const [external, local] of [[renamed, cleared], [cleared, renamed]]) {
      const merged = readCoreClip(mergeEditorDocuments(encoded, external, local))
      assert.equal(merged.name, 'Concurrent rename')
      assert.equal(Object.hasOwn(merged, 'mathExplainer'), false)
    }
  }
})

test('Item #809 Phase B [PB-P1-P1] and Phase C [P2-PB-2]: monotonic inline approvals and delayed document.get() pulls never resurrect cleared motion3D', async () => {
  const mainMod = await import('./main')
  const baseCore = createDesktopBrandEspressoProject()
  const v1 = baseCore.tracks.find((t) => t.kind === 'video')!
  const clipId = v1.clips[0].id

  const makeMotion3D = (headline: string) => ({
    presetId: 'hero_kinetic_3d_bloom' as const,
    headline,
    subtitle: 'REALTIME',
    accentColor: '#38BDF8',
    cameraOrbitDeg: 22,
    fov: 45,
    fontScale: 1,
    durationSec: 3,
    postprocessing: {
      bloom: { enabled: true, intensity: 1.5, luminanceThreshold: 0.3, radius: 0.7 },
      glitch: { enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 },
      noise: { enabled: false, opacity: 0.18, premultiply: true },
      depthOfField: { enabled: false, focusDistance: 0.02, focalLength: 0.045, bokehScale: 2.4 },
      vignette: { enabled: true, offset: 0.3, darkness: 0.42 },
      godRays: { enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 }
    }
  })

  const buildDocJson = (revision: number, motion3D?: ReturnType<typeof makeMotion3D>) =>
    JSON.stringify({
      ...baseCore,
      revision,
      tracks: baseCore.tracks.map((tr) =>
        tr.id !== v1.id
          ? tr
          : {
              ...tr,
              clips: tr.clips.map((c) => {
                if (c.id !== clipId) return c
                const next = { ...c } as Record<string, unknown>
                if (motion3D) {
                  next.motion3D = motion3D
                  next.postprocessing = motion3D.postprocessing
                } else {
                  delete next.motion3D
                  delete next.postprocessing
                }
                return next
              })
            }
      )
    })

  const flushMicrotasks = async (rounds = 8) => {
    for (let i = 0; i < rounds; i += 1) {
      await Promise.resolve()
    }
  }

  type DeferredLoad = { resolve: (val: { text: string; path: string }) => void }

  async function createHarness(initialText: string) {
    const deferredLoads: DeferredLoad[] = []
    let initialLoaded = false
    let externalChangeHandler: ((text: string) => void) | null = null
    const eventListeners = new Map<string, Set<(payload: unknown) => void>>()

    const hostBridge: AgentHostAdapter = {
      hostId: 'orca',
      sessionStorage: {
        async loadProject() {
          if (!initialLoaded) {
            initialLoaded = true
            return { text: initialText, path: '/workspace/projects/pb-race.ovs.json' }
          }
          return await new Promise<{ text: string; path: string }>((resolve) => {
            deferredLoads.push({ resolve })
          })
        },
        async saveProject() {
          return { ok: true, revision: baseCore.revision + 10 }
        },
        subscribeExternalChanges(cb) {
          externalChangeHandler = cb
          return () => {
            externalChangeHandler = null
          }
        }
      },
      panelMessaging: {
        async request<TReq, TRes>() {
          return {} as TRes
        },
        handle() {
          return () => {}
        },
        subscribeEvent(event, cb) {
          let set = eventListeners.get(event)
          if (!set) {
            set = new Set()
            eventListeners.set(event, set)
          }
          set.add(cb as (payload: unknown) => void)
          return () => set?.delete(cb as (payload: unknown) => void)
        }
      },
      botDirectory: { async listAvailableBots() { return [] } },
      commandInvocation: { async invokeHostCommand() { return null } },
      fileOpenSave: {
        async openFileDialog() { return null },
        async saveAsDialog() { return { cancelled: true } }
      },
      presenceTransport: {
        async publishBotPresence() {},
        subscribeBotPresence() { return () => {} }
      }
    }

    const session = await startEditorSession({ hostAdapter: hostBridge, debounceMs: 5 })
    const initialCore = editorDocumentToCoreProject(session.value)
    const store = new WorkbenchStore(initialCore)
    let currentDoc = session.value
    const unsubReplace = session.onReplace((externalDoc) => {
      currentDoc = externalDoc
      store.applyExternalProjectDocument(editorDocumentToCoreProject(externalDoc))
    })
    const unsubSync = mainMod.bindMotionProposalApprovedSync({
      hostBridge,
      store,
      session,
      projectPath: '/workspace/projects/pb-race.ovs.json',
      getCurrentDoc: () => currentDoc,
      setCurrentDoc: (d) => {
        currentDoc = d
      },
      setLastCommittedJson: () => {},
      setApplyingExternal: () => {},
      notifyExternalListeners: () => {},
      pushActiveSession: () => {}
    })

    const emitApproved = (payload: Record<string, unknown>) => {
      const handlers = eventListeners.get('motion.proposal_approved')
      assert.ok(handlers && handlers.size === 1)
      for (const fn of handlers) {
        fn(payload)
      }
    }

    const readClip = () =>
      store
        .getSnapshot()
        .project.tracks.find((t) => t.id === v1.id)!
        .clips.find((c) => c.id === clipId) as Record<string, unknown>

    return {
      store,
      session,
      deferredLoads,
      emitApproved,
      triggerExternalReplace: (text: string) => {
        assert.ok(externalChangeHandler)
        externalChangeHandler(text)
      },
      readClip,
      dispose: () => {
        unsubSync()
        unsubReplace()
        session.dispose()
      }
    }
  }

  // P2-PB-2: stale inline approval must not resurrect a scene or lower the revision.
  {
    const h = await createHarness(buildDocJson(5))
    const scene = makeMotion3D('INLINE')
    const approve = (revision: number) => h.emitApproved({
      proposalId: `m3d_inline_${revision}`,
      revision,
      proposal: { kind: 'motion_3d', operation: 'apply_motion_3d', clipId, motion3D: scene }
    })
    try {
      approve(4)
      assert.equal(h.readClip().motion3D, undefined, 'P2-PB-2 must reject stale inline approvals')
      assert.equal(h.store.getSnapshot().project.revision, 5)
      approve(6)
      assert.deepEqual(h.readClip().motion3D, scene)
      assert.equal(h.store.getSnapshot().project.revision, 6)
    } finally {
      h.dispose()
    }
  }

  // QA Probe 1: Pull-only approval (delayed document.get() -> PULLED 3D) raced by newer inline approval clearing motion3D
  {
    const h = await createHarness(buildDocJson(5, makeMotion3D('INITIAL 3D')))
    try {
      h.emitApproved({
        proposalId: 'm3d_pull_01',
        operation: 'apply_3d_motion',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pb-race.ovs.json',
        revision: 6,
        requiresDocumentPull: true,
        payloadBytes: 240 * 1024
      })
      assert.equal(h.deferredLoads.length, 1, 'Expected pull-only approval to start in-flight document.get()')

      // While pull is in-flight, apply newer inline approval clearing motion3D
      h.emitApproved({
        proposalId: 'm3d_clear_inline_02',
        operation: 'clear_motion_3d',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pb-race.ovs.json',
        revision: 7,
        proposal: {
          proposalId: 'm3d_clear_inline_02',
          kind: 'motion_3d',
          operation: 'clear_motion_3d',
          trackId: v1.id,
          clipId
        }
      })
      assert.equal(h.readClip().motion3D, undefined, 'Inline clear_motion_3d must clear motion3D immediately')

      // Now resolve the delayed pull returning PULLED 3D -> MUST be discarded!
      h.deferredLoads[0].resolve({
        text: buildDocJson(6, makeMotion3D('PULLED 3D')),
        path: '/workspace/projects/pb-race.ovs.json'
      })
      await flushMicrotasks()

      assert.equal(
        h.readClip().motion3D,
        undefined,
        'QA Probe 1: delayed pull MUST NOT resurrect cleared motion3D after newer inline clear approval'
      )
      assert.equal(h.readClip().postprocessing, undefined)
      assert.ok(h.store.getSnapshot().project.revision >= 7)
    } finally {
      h.dispose()
    }
  }

  // QA Probe 2a: Pull-only approval raced by local editor edit clearing motion3D
  {
    const h = await createHarness(buildDocJson(5, makeMotion3D('LOCAL INITIAL 3D')))
    try {
      h.emitApproved({
        proposalId: 'm3d_pull_local_01',
        operation: 'apply_3d_motion',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pb-race.ovs.json',
        revision: 6,
        requiresDocumentPull: true,
        payloadBytes: 240 * 1024
      })
      assert.equal(h.deferredLoads.length, 1)

      // Local editor edit clears motion3D while pull is in-flight
      const cleared = h.store.clearMotion3DScene(clipId)
      assert.equal(cleared, true)
      assert.equal(h.readClip().motion3D, undefined)

      // Delayed pull resolves with PULLED 3D (even at higher revision 8!) -> MUST still be discarded by pullSequence!
      h.deferredLoads[0].resolve({
        text: buildDocJson(8, makeMotion3D('PULLED 3D')),
        path: '/workspace/projects/pb-race.ovs.json'
      })
      await flushMicrotasks()

      assert.equal(
        h.readClip().motion3D,
        undefined,
        'QA Probe 2a: delayed pull MUST NOT resurrect motion3D after in-flight local editor clear'
      )
    } finally {
      h.dispose()
    }
  }

  // QA Probe 2b: Pull-only approval raced by external host reload clearing motion3D
  {
    const h = await createHarness(buildDocJson(5, makeMotion3D('HOST INITIAL 3D')))
    try {
      h.emitApproved({
        proposalId: 'm3d_pull_ext_01',
        operation: 'apply_3d_motion',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pb-race.ovs.json',
        revision: 6,
        requiresDocumentPull: true,
        payloadBytes: 240 * 1024
      })
      assert.equal(h.deferredLoads.length, 1)

      // External host reload clears motion3D while pull is in-flight
      h.triggerExternalReplace(buildDocJson(7, undefined))
      await flushMicrotasks()
      assert.equal(h.readClip().motion3D, undefined)

      // Delayed pull resolves with PULLED 3D -> MUST be discarded!
      h.deferredLoads[0].resolve({
        text: buildDocJson(6, makeMotion3D('PULLED 3D')),
        path: '/workspace/projects/pb-race.ovs.json'
      })
      await flushMicrotasks()

      assert.equal(
        h.readClip().motion3D,
        undefined,
        'QA Probe 2b: delayed pull MUST NOT resurrect motion3D after in-flight external host reload'
      )
    } finally {
      h.dispose()
    }
  }

  // Monotonic revision guard: even with no intervening event, stale revision < lastAppliedRevision MUST be discarded
  {
    const h = await createHarness(buildDocJson(10, undefined))
    try {
      h.emitApproved({
        proposalId: 'm3d_pull_stale_rev',
        operation: 'apply_3d_motion',
        trackId: v1.id,
        clipId,
        projectPath: '/workspace/projects/pb-race.ovs.json',
        revision: 11,
        requiresDocumentPull: true,
        payloadBytes: 240 * 1024
      })
      assert.equal(h.deferredLoads.length, 1)

      h.deferredLoads[0].resolve({
        text: buildDocJson(8, makeMotion3D('STALE PULLED 3D')),
        path: '/workspace/projects/pb-race.ovs.json'
      })
      await flushMicrotasks()

      assert.equal(
        h.readClip().motion3D,
        undefined,
        'Monotonic revision guard MUST discard stale pulled revision < lastAppliedRevision'
      )
      assert.equal(h.store.getSnapshot().project.revision, 10)
    } finally {
      h.dispose()
    }
  }
})

test('Item #1217-R1-C-P1-01: mergeEditorDocuments 3-way merges timelines, activeTimelineId, and projects active timeline snapshot', () => {
  const buildMultiTimelineBase = () => {
    const starter = createBlankStudioProject({ name: 'Campaign Base', fps: 24, width: 1920, height: 1080 })
    const withMain = {
      ...starter,
      id: 'proj_multi_merge_01',
      revision: 3,
      timelines: [
        {
          id: 'tl_cn',
          name: 'CN Main',
          settings: starter.settings,
          tracks: starter.tracks,
          playhead: starter.playhead,
          selectedClipId: null,
          createdAt: starter.createdAt,
          updatedAt: starter.updatedAt
        }
      ],
      activeTimelineId: 'tl_cn'
    }
    const withIntl = createTimelineInProject(withMain, {
      id: 'tl_intl',
      name: 'INTL 9:16',
      settings: { width: 1080, height: 1920 },
      switchTo: false
    })
    return withIntl
  }

  const makeClip = (id: string, name: string, startFrames = 0, durFrames = 24) => ({
    id,
    name,
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(durFrames, 24)),
    timelineStart: createRationalTime(startFrames, 24),
    mediaRef: { uri: `ovs://media/${id}.mov`, kind: 'generated' as const, mimeType: 'video/quicktime' },
    activeTakeId: null,
    takes: [],
    nodeGraphId: 'graph_primary_grade',
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  })

  // Scenario 1: outside adds new timeline tl_jp while mine renames project -> tl_jp preserved & not leaked into coreExtras
  {
    const baseCore = buildMultiTimelineBase()
    const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseCore) })
    assert.equal(baseDoc.coreExtras, undefined, 'timelines and activeTimelineId must not leak into coreExtras')

    const outsideCore = createTimelineInProject(baseCore, {
      id: 'tl_jp',
      name: 'JP Cut',
      settings: { width: 1920, height: 1080 },
      switchTo: false
    })
    const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })
    assert.equal(outsideDoc.coreExtras, undefined)

    const mineCore: CoreProjectDocument = { ...baseCore, name: 'Campaign Renamed By Plugin' }
    const mineDoc = applyCoreProjectToEditorDocument(baseDoc, mineCore, 'one_click')

    const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)
    assert.equal(merged.format, 'core-project')
    assert.equal(merged.coreExtras, undefined)
    assert.ok(merged.coreProject)
    assert.equal(merged.coreProject.name, 'Campaign Renamed By Plugin')
    assert.deepEqual(
      merged.coreProject.timelines?.map((t) => t.id),
      ['tl_cn', 'tl_intl', 'tl_jp']
    )
    assert.equal(validateProjectInvariants(merged.coreProject).valid, true)
  }

  // Scenario 2: outside adds a clip to tl_cn while mine renames project -> top-level tracks AND timelines[0].tracks both contain the new clip
  {
    const baseCore = buildMultiTimelineBase()
    const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseCore) })

    const newClip = makeClip('clip_outside_cn', 'Outside Added Clip')
    const outsideTracks = baseCore.tracks.map((tr) =>
      tr.kind === 'video' ? { ...tr, clips: [...tr.clips, newClip] } : tr
    )
    const outsideCore: CoreProjectDocument = {
      ...baseCore,
      tracks: outsideTracks,
      timelines: baseCore.timelines?.map((tl) =>
        tl.id === 'tl_cn' ? { ...tl, tracks: outsideTracks } : tl
      )
    }
    const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })

    const mineCore: CoreProjectDocument = { ...baseCore, name: 'Renamed While Bot Added Clip' }
    const mineDoc = applyCoreProjectToEditorDocument(baseDoc, mineCore, 'one_click')

    const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)
    const mergedCore = merged.coreProject!
    assert.equal(mergedCore.name, 'Renamed While Bot Added Clip')
    assert.deepEqual(
      mergedCore.tracks.find((t) => t.kind === 'video')?.clips.map((c) => c.id),
      ['clip_outside_cn']
    )
    assert.deepEqual(
      mergedCore.timelines?.[0]?.tracks.find((t) => t.kind === 'video')?.clips.map((c) => c.id),
      ['clip_outside_cn']
    )
    assert.equal(validateProjectInvariants(mergedCore).valid, true)
  }

  // Scenario 3: mine switches to tl_intl and edits tl_intl while outside concurrently edits tl_cn -> BOTH edits survive and top-level projects tl_intl
  {
    const baseCore = buildMultiTimelineBase()
    const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseCore) })

    const switchedMine = switchTimelineInProject(baseCore, 'tl_intl')
    const intlClip = makeClip('clip_intl_mine', 'INTL Clip From Plugin')
    const mineTracks = switchedMine.tracks.map((tr) =>
      tr.kind === 'video' ? { ...tr, clips: [...tr.clips, intlClip] } : tr
    )
    const mineCore: CoreProjectDocument = {
      ...switchedMine,
      tracks: mineTracks,
      timelines: switchedMine.timelines?.map((tl) =>
        tl.id === 'tl_intl' ? { ...tl, tracks: mineTracks } : tl
      )
    }
    const mineDoc = applyCoreProjectToEditorDocument(baseDoc, mineCore, 'rough_cut')

    const cnClip = makeClip('clip_cn_outside', 'CN Clip From Bot')
    const outsideTracks = baseCore.tracks.map((tr) =>
      tr.kind === 'video' ? { ...tr, clips: [...tr.clips, cnClip] } : tr
    )
    const outsideCore: CoreProjectDocument = {
      ...baseCore,
      tracks: outsideTracks,
      timelines: baseCore.timelines?.map((tl) =>
        tl.id === 'tl_cn' ? { ...tl, tracks: outsideTracks } : tl
      )
    }
    const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideCore) })

    const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)
    const mergedCore = merged.coreProject!
    assert.equal(getActiveTimelineId(mergedCore), 'tl_intl')
    assert.equal(mergedCore.settings.width, 1080)
    assert.equal(mergedCore.settings.height, 1920)
    assert.deepEqual(
      mergedCore.tracks.find((t) => t.kind === 'video')?.clips.map((c) => c.id),
      ['clip_intl_mine']
    )
    const mergedCn = mergedCore.timelines?.find((t) => t.id === 'tl_cn')
    const mergedIntl = mergedCore.timelines?.find((t) => t.id === 'tl_intl')
    assert.deepEqual(
      mergedCn?.tracks.find((t) => t.kind === 'video')?.clips.map((c) => c.id),
      ['clip_cn_outside']
    )
    assert.deepEqual(
      mergedIntl?.tracks.find((t) => t.kind === 'video')?.clips.map((c) => c.id),
      ['clip_intl_mine']
    )
    assert.equal(validateProjectInvariants(mergedCore).valid, true)
  }

  // Scenario 4: deletion semantics (respect deletion when unedited; keep when concurrently edited; preserve >= 1 timeline)
  {
    const baseCore = buildMultiTimelineBase()
    const baseDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(baseCore) })

    // outside deletes tl_intl while mine renames project -> tl_intl deleted
    const outsideDeleted = deleteTimelineInProject(baseCore, 'tl_intl')
    const outsideDoc = decodeEditorContent({ kind: 'text', text: JSON.stringify(outsideDeleted) })
    const mineDoc = applyCoreProjectToEditorDocument(baseDoc, { ...baseCore, name: 'Keep Deletion' }, 'one_click')
    const merged = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc)
    assert.deepEqual(merged.coreProject?.timelines?.map((t) => t.id), ['tl_cn'])

    // mine deletes tl_intl while outside deletes tl_cn -> at least 1 timeline survives
    const mineDeletedCn = deleteTimelineInProject(baseCore, 'tl_cn')
    const mineDoc2 = applyCoreProjectToEditorDocument(baseDoc, mineDeletedCn, 'one_click')
    const merged2 = mergeEditorDocuments(baseDoc, outsideDoc, mineDoc2)
    assert.ok((merged2.coreProject?.timelines?.length ?? 0) >= 1)
    assert.equal(validateProjectInvariants(merged2.coreProject!).valid, true)
  }
})

test('Item #1217-R1-C-P2-01: applyApprovedMotionProposalToCoreProject syncs timelines[activeIdx].tracks for active timeline', () => {
  const base = createInitialProject({ id: 'proj_motion_tl_sync_01', name: 'Motion TL Sync' })
  const multi = createTimelineInProject(
    {
      ...base,
      timelines: [
        {
          id: 'tl_main',
          name: 'Main',
          settings: base.settings,
          tracks: base.tracks,
          playhead: base.playhead,
          selectedClipId: base.selectedClipId ?? null,
          createdAt: base.createdAt,
          updatedAt: base.updatedAt
        }
      ],
      activeTimelineId: 'tl_main'
    },
    {
      id: 'tl_second',
      name: 'Second Cut',
      tracks: [
        {
          id: 'trk_v1_second',
          name: 'V1 Second',
          kind: 'video',
          muted: false,
          solo: false,
          locked: false,
          markers: [],
          clips: [
            {
              id: 'clip_second_01',
              name: 'Second Clip',
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(48, 24)),
              timelineStart: createRationalTime(0, 24),
              mediaRef: { uri: 'ovs://media/second-01.mov', kind: 'generated', mimeType: 'video/quicktime' },
              activeTakeId: null,
              takes: [],
              nodeGraphId: base.nodeGraphs[0].id,
              markers: [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true
            }
          ]
        }
      ],
      switchTo: true
    }
  )

  const transitionApplied = applyApprovedMotionProposalToCoreProject(multi, {
    proposalId: 'prop_tr_second_01',
    operation: 'apply_transition',
    trackId: 'trk_v1_second',
    clipId: 'clip_second_01',
    revision: multi.revision + 1,
    proposal: {
      kind: 'transition',
      edge: 'in',
      transition: { presetId: 'cross_dissolve', durationSec: 0.5 }
    }
  })
  assert.ok(transitionApplied)
  const topClip = transitionApplied.tracks[0]?.clips.find((c) => c.id === 'clip_second_01') as Record<string, unknown>
  const activeTl = transitionApplied.timelines?.find((t) => t.id === 'tl_second')
  const tlClip = activeTl?.tracks[0]?.clips.find((c) => c.id === 'clip_second_01') as Record<string, unknown>
  assert.deepEqual(topClip.transitionIn, { presetId: 'cross_dissolve', durationSec: 0.5 })
  assert.deepEqual(tlClip.transitionIn, { presetId: 'cross_dissolve', durationSec: 0.5 })

  const renderedApplied = applyApprovedMotionProposalToCoreProject(transitionApplied, {
    proposalId: 'prop_render_second_01',
    operation: 'append_rendered_clip',
    trackId: 'V1',
    clipId: 'clip_rendered_second',
    revision: transitionApplied.revision + 1,
    proposal: {
      kind: 'rendered_clip',
      projectId: transitionApplied.id,
      trackId: 'V1',
      clipId: 'clip_rendered_second',
      label: 'Rendered Motion Bumper',
      mediaRef: { uri: 'ovs://media/rendered-bumper.mp4', kind: 'video', mimeType: 'video/mp4' },
      metadata: {
        externalEngineId: 'remotion-local',
        durationSeconds: 3
      }
    }
  })
  assert.ok(renderedApplied)
  const renderedActiveTl = renderedApplied.timelines?.find((t) => t.id === 'tl_second')
  assert.equal(renderedApplied.tracks, renderedActiveTl?.tracks)
  assert.ok(renderedActiveTl?.tracks.some((tr) => tr.clips.some((c) => c.id === 'clip_rendered_second')))
})
