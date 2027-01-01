import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { inspectTimelineState, proposeTimelineEditState } from './wave3-bridge-core.mjs'

const {
  ClipSchema,
  TrackSchema,
  createInitialProject,
  createRationalTime,
  createTimeRange,
  isTrackHidden,
  parseOvsActionsFromReply,
  trackParticipates
} = coreSchemaBundle

const { VENDOR_PROVENANCE, WorkbenchStore } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1530-akina-v26-core'
const PINNED_CORE_SHA = '852fbd6fbb6992e9f943d7f053594fe3bb56889e'

const SHARED_CORE_PATH_MAP = {
  'src/mcp-server.mjs': 'apps/desktop/resources/mcp/mcp-server.mjs',
  'src/github-sync.mjs': 'apps/desktop/resources/mcp/github-sync.mjs',
  'src/aesthetic-mcp-core.mjs': 'apps/desktop/resources/mcp/aesthetic-mcp-core.mjs',
  'src/wave3-bridge-core.mjs': 'apps/desktop/resources/mcp/wave3-bridge-core.mjs',
  'src/dual-carrier-runtime.mjs': 'apps/desktop/resources/mcp/dual-carrier-runtime.mjs',
  'src/akina-wave4-local-intel.mjs': 'apps/desktop/resources/mcp/akina-wave4-local-intel.mjs',
  'src/akina-wave5-editing-workflows.mjs': 'apps/desktop/resources/mcp/akina-wave5-editing-workflows.mjs',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'apps/desktop/resources/mcp/akina-wave6-creative-memory-brandkit.mjs',
  'src/akina-wave7-virality-attention.mjs': 'apps/desktop/resources/mcp/akina-wave7-virality-attention.mjs',
  'skills/ovs-cinematic-taste/SKILL.md': 'skills/ovs-cinematic-taste/SKILL.md',
  'skills/ovs-studio-operator/SKILL.md': 'skills/ovs-studio-operator/SKILL.md',
  'skills/ovs-studio-operator/references/mcp-workflow.md': 'skills/ovs-studio-operator/references/mcp-workflow.md',
  'skills/ovs-studio-operator/references/multi-timeline.md': 'skills/ovs-studio-operator/references/multi-timeline.md',
  'skills/ovs-studio-operator/references/media-library.md': 'skills/ovs-studio-operator/references/media-library.md'
}

function collectFilesRecursive(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...collectFilesRecursive(full))
    else if (entry.isFile()) out.push(full)
  }
  return out.sort()
}

function makeTempDir(t, prefix) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

async function runStdioMcpRequests(requests, envOverrides = {}) {
  return await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVER_PATH], {
      cwd: REPO_ROOT,
      env: { ...process.env, ...envOverrides },
      stdio: ['pipe', 'pipe', 'pipe']
    })
    const responses = []
    let stderr = ''
    const rl = readline.createInterface({ input: child.stdout })
    rl.on('line', (line) => {
      const trimmed = line.trim()
      if (!trimmed) return
      try {
        responses.push(JSON.parse(trimmed))
        if (responses.length >= requests.length) {
          child.kill('SIGTERM')
        }
      } catch {
        // Ignore non-JSON lines
      }
    })
    child.stderr.on('data', (chunk) => {
      stderr += String(chunk)
    })
    const timer = setTimeout(() => {
      child.kill('SIGKILL')
      reject(new Error(`Stdio MCP timed out. stderr=${stderr}`))
    }, 25_000)
    child.on('exit', () => {
      clearTimeout(timer)
      rl.close()
      resolve(responses)
    })
    for (const req of requests) {
      child.stdin.write(`${JSON.stringify(req)}\n`)
    }
    child.stdin.end()
  })
}

test('Item #1530 Akina 2.6 (1): core-schema exports isTrackHidden, decouples video hidden vs mute, keeps audio hidden=false default & backward compatibility', () => {
  assert.equal(typeof isTrackHidden, 'function')
  assert.equal(typeof trackParticipates, 'function')

  const fps = 24
  const t0 = createRationalTime(0, fps)
  const dur = createRationalTime(48, fps)
  const vClip = ClipSchema.parse({
    id: 'clip_v1',
    name: 'V1 Shot',
    timelineStart: t0,
    sourceRange: createTimeRange(t0, dur),
    mediaRef: { kind: 'video', uri: 'ovs://media/v1.mp4' }
  })
  const aClip = ClipSchema.parse({
    id: 'clip_a1',
    name: 'A1 Audio',
    timelineStart: t0,
    sourceRange: createTimeRange(t0, dur),
    mediaRef: { kind: 'audio', uri: 'ovs://media/a1.wav' }
  })

  // Backward-compatible optional hidden field defaults to false behavior
  const legacyDefaultVideo = TrackSchema.parse({
    id: 'trk_v1_legacy',
    name: 'V1',
    kind: 'video',
    clips: [vClip]
  })
  assert.equal(isTrackHidden(legacyDefaultVideo), false)
  assert.equal(trackParticipates(legacyDefaultVideo), true)

  // Legacy hidden markers detected
  assert.equal(isTrackHidden({ hidden: true }), true)
  assert.equal(isTrackHidden({ enabled: false }), true)
  assert.equal(isTrackHidden({ metadata: { hidden: true } }), true)
  assert.equal(isTrackHidden({ hidden: false, enabled: true, metadata: {} }), false)

  // Video track: muted keeps visual participation; hidden excludes visual participation
  const vMuted = TrackSchema.parse({
    id: 'trk_v1_muted',
    name: 'V1 Muted',
    kind: 'video',
    muted: true,
    clips: [vClip]
  })
  assert.equal(isTrackHidden(vMuted), false)
  assert.equal(trackParticipates(vMuted), true)

  const vHidden = TrackSchema.parse({
    id: 'trk_v1_hidden',
    name: 'V1 Hidden',
    kind: 'video',
    hidden: true,
    clips: [vClip]
  })
  assert.equal(isTrackHidden(vHidden), true)
  assert.equal(trackParticipates(vHidden), false)

  // Audio track: backward-compatible hidden=false (mute-only by default)
  const aDefault = TrackSchema.parse({
    id: 'trk_a1',
    name: 'A1',
    kind: 'audio',
    clips: [aClip]
  })
  assert.equal(isTrackHidden(aDefault), false)
  assert.equal(trackParticipates(aDefault), true)

  const aMuted = TrackSchema.parse({
    id: 'trk_a1_muted',
    name: 'A1',
    kind: 'audio',
    muted: true,
    clips: [aClip]
  })
  assert.equal(isTrackHidden(aMuted), false)
  assert.equal(trackParticipates(aMuted), false)

  // ovs-actions parser accepts flag: "hidden"
  const parsed = parseOvsActionsFromReply([
    '```ovs-actions',
    JSON.stringify([{ type: 'toggle_track', trackId: 'trk_v2', flag: 'hidden', value: true }]),
    '```'
  ].join('\n'))
  assert.deepEqual(parsed.warnings, [])
  assert.deepEqual(parsed.actions, [{ type: 'toggle_track', trackId: 'trk_v2', flag: 'hidden', value: true }])
})

test('Item #1530 Akina 2.6 (2): WorkbenchStore & vendored UI expose DaVinci Track Hidden markers and provenance pins 852fbd6f', () => {
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be strictly < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const css = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.css'), 'utf8')
  assert.match(css, /\.aio-track-hidden\b/)
  assert.match(css, /\.aio-clip-disabled\b/)

  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  for (const marker of [
    'track-hidden-',
    'aio-track-hidden',
    'aio-clip-disabled',
    'timeline-unhide-all-tracks-btn',
    'data-all-video-hidden'
  ]) {
    assert.ok(componentsJs.includes(marker), `workbench-components.js missing #1530 marker: ${marker}`)
  }

  // WorkbenchStore methods work offline (3-domain isolate: video / subtitle / audio)
  const initialProj = createInitialProject()
  initialProj.tracks.push(
    TrackSchema.parse({
      id: 'trk_v2',
      name: 'V2',
      kind: 'video',
      clips: []
    })
  )
  const store = new WorkbenchStore(initialProj)
  assert.equal(store.toggleTrackHidden('trk_v1'), true)
  assert.equal(store.getSnapshot().project.tracks.find((t) => t.id === 'trk_v1')?.hidden, true)
  assert.equal(store.showAllHiddenTracks(), true)
  assert.equal(store.getSnapshot().project.tracks.find((t) => t.id === 'trk_v1')?.hidden, false)
  assert.equal(store.isolateTrackVisibility('trk_v1'), true)
  assert.equal(store.getSnapshot().project.tracks.find((t) => t.id === 'trk_v2')?.hidden, true)
  assert.equal(store.getSnapshot().project.tracks.find((t) => t.id === 'trk_s1')?.hidden ?? false, false)
  assert.equal(store.getSnapshot().project.tracks.find((t) => t.id === 'trk_a1')?.hidden ?? false, false)
  assert.equal(store.undo(), true)
})

test('Item #1530 Akina 2.6 (3): live stdio mcp-server (62/62 tools) + wave3-bridge-core inspect hidden and toggle_track hidden without breaking mute', async (t) => {
  const projDir = makeTempDir(t, 'ovs-1530-plugin-proj-')
  const stateDir = makeTempDir(t, 'ovs-1530-plugin-state-')
  const projPath = path.join(projDir, 'track-hidden.ovs.json')

  const proj = createInitialProject()
  // Legacy enabled=false + metadata.hidden on V1 should inspect as hidden: true
  proj.tracks[0].enabled = false
  proj.tracks[0].metadata = { hidden: true }
  const v2Track = TrackSchema.parse({
    id: 'trk_v2',
    name: 'V2',
    kind: 'video',
    clips: []
  })
  const lockedTrack = TrackSchema.parse({
    id: 'trk_v3_locked',
    name: 'V3 Locked',
    kind: 'video',
    locked: true,
    clips: []
  })
  proj.tracks.splice(1, 0, v2Track, lockedTrack)
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  // Direct wave3-bridge-core verification
  const directSnap = inspectTimelineState({
    revision: proj.revision,
    fps: 24,
    tracks: proj.tracks
  })
  assert.equal(directSnap.tracks.find((trk) => trk.trackId === 'trk_v1')?.hidden, true)
  assert.equal(directSnap.tracks.find((trk) => trk.trackId === 'trk_v2')?.hidden, false)
  assert.equal(directSnap.tracks.find((trk) => trk.trackId === 'trk_a1')?.hidden, false)
  assert.equal(directSnap.tracks.find((trk) => trk.trackId === 'trk_s1')?.hidden, false)

  // Toggle V2 hidden & S1 hidden via wave3-bridge-core without altering mute
  const toggleRes = proposeTimelineEditState(
    {
      revision: proj.revision,
      fps: 24,
      tracks: structuredClone(proj.tracks)
    },
    {
      expectedRevision: proj.revision,
      mode: 'propose_only',
      botId: 'director-bot',
      role: 'director-bot',
      targetAnchor: 'track:V1',
      actionBubbleZh: '切换轨道可见性',
      operations: [
        { op: 'toggle_track', trackId: 'trk_v1', flag: 'hidden', value: false },
        { op: 'toggle_track', trackId: 'trk_v2', flag: 'hidden', value: true },
        { op: 'toggle_track', trackId: 'trk_s1', flag: 'hidden', value: true },
        { op: 'toggle_track', trackId: 'trk_a1', flag: 'mute', value: true }
      ]
    }
  )
  assert.equal(toggleRes.ok, true)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_v1')?.hidden, false)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_v2')?.hidden, true)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_v2')?.mute, false)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_s1')?.hidden, true)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_a1')?.mute, true)
  assert.equal(toggleRes.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_a1')?.hidden, false)

  // Live stdio MCP server
  const responses = await runStdioMcpRequests(
    [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } }
      },
      { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: { name: 'ovs_timeline_inspect', arguments: { projectPath: projPath } }
      },
      {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: {
          name: 'ovs_propose_timeline_edit',
          arguments: {
            projectPath: projPath,
            expectedRevision: proj.revision,
            mode: 'propose_only',
            botId: 'director-bot',
            role: 'director-bot',
            targetAnchor: 'track:V1',
            actionBubbleZh: '显示 V1 并隐藏 V2/S1',
            operations: [
              { op: 'toggle_track', trackId: 'trk_v1', flag: 'hidden', value: false },
              { op: 'toggle_track', trackId: 'trk_v2', flag: 'hidden', value: true },
              { op: 'toggle_track', trackId: 'trk_s1', flag: 'hidden', value: true }
            ]
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 5,
        method: 'tools/call',
        params: {
          name: 'ovs_propose_timeline_edit',
          arguments: {
            projectPath: projPath,
            expectedRevision: proj.revision,
            mode: 'propose_only',
            botId: 'director-bot',
            role: 'director-bot',
            targetAnchor: 'track:V1',
            actionBubbleZh: '尝试隐藏锁定轨',
            operations: [{ op: 'toggle_track', trackId: 'trk_v3_locked', flag: 'hidden', value: true }]
          }
        }
      }
    ],
    {
      HOME: stateDir,
      OVS_STATE_DIR: stateDir,
      OVS_WORKSPACE_ROOT: projDir
    }
  )

  const listResult = responses[1]?.result
  assert.equal(listResult.tools.length, 62)
  const proposeTool = listResult.tools.find((tool) => tool.name === 'ovs_propose_timeline_edit')
  assert.ok(JSON.stringify(proposeTool?.inputSchema).includes('"hidden"'))

  const inspectData = JSON.parse(responses[2].result.content[0].text)
  assert.equal(inspectData.ok, true)
  assert.equal(inspectData.tracks.find((trk) => trk.trackId === 'trk_v1')?.hidden, true)
  assert.equal(inspectData.tracks.find((trk) => trk.trackId === 'trk_a1')?.hidden, false)

  const toggleData = JSON.parse(responses[3].result.content[0].text)
  assert.equal(toggleData.ok, true)
  assert.equal(toggleData.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_v1')?.hidden, false)
  assert.equal(toggleData.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_v2')?.hidden, true)
  assert.equal(toggleData.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_s1')?.hidden, true)
  assert.equal(toggleData.simulatedSnapshot.tracks.find((trk) => trk.trackId === 'trk_a1')?.hidden, false)

  const lockedData = JSON.parse(responses[4].result.content[0].text)
  assert.equal(lockedData.ok, false)
  assert.equal(lockedData.statusCode, 423)
  assert.equal(lockedData.code, 'TRACK_LOCKED')
})

test('Item #1530 Akina 2.6 (4): 14/14 shared parity, 78/78 Core skills, THIRD_PARTY_NOTICES.md & 0 B protected diff', () => {
  if (fs.existsSync(CORE_ROOT)) {
    for (const [pluginRel, coreRel] of Object.entries(SHARED_CORE_PATH_MAP)) {
      const pluginBuf = fs.readFileSync(path.join(REPO_ROOT, pluginRel))
      const coreBuf = fs.readFileSync(path.join(CORE_ROOT, coreRel))
      assert.equal(Buffer.compare(pluginBuf, coreBuf), 0, `Core byte mismatch for ${pluginRel}`)
    }
    const coreSkills = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkills.length, 78)
    for (const cf of coreSkills) {
      const rel = path.relative(CORE_ROOT, cf)
      assert.equal(Buffer.compare(fs.readFileSync(cf), fs.readFileSync(path.join(REPO_ROOT, rel))), 0, rel)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  if (fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    const protectedFiles = [
      'orca-plugin.json',
      'package.json',
      'package-lock.json',
      'README.md',
      'src/bridge-core.mjs',
      'src/universal-providers-mcp-core.mjs',
      'src/worker.ts'
    ]
    const diffOut = execFileSync('git', ['diff', 'origin/main', '--', ...protectedFiles], {
      cwd: REPO_ROOT,
      encoding: 'utf8'
    })
    assert.equal(diffOut, '', 'Protected files must have 0 B diff vs origin/main')
  }
})
