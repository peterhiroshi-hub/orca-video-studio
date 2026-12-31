// Item #1477 Akina 2.2 Smart Cloud Sync & Always-Visible Pull Regression Suite:
// - Live Stdio MCP exposes exact 62/62 tools with `pull_remote`, `sync_smart`,
//   `visibility`, `conflictPreference`, `keepConflictCopyTimeline`, `fetchRemote` on `ovs_github_sync_action`;
// - 3-way concurrent edit smart merge (`smartMergeProjectDocuments` via `src/editor/vendor/core-schema.js`):
//   preserves both sides' timelines, tracks, clips, takes, linkedBots & room messages without mutating inputs,
//   bumps revision, validates invariants, and handles scalar conflicts (`prefer_local`, `prefer_remote`,
//   and `importConflictingRemoteTimelinesAsCopy: true` / `keepConflictCopyTimeline: true`);
// - Unrelated-histories repo binding & 2-parent non-force push (`limfx-promo-video` repro):
//   local flagship project stays active cleanly, remote HEAD preserved as Git parent #2, zero `--force`, zero `<<<<<<<`;
// - `pull_remote` fast-forward & diverged `pull_remote` / `sync_smart` smart merge returning `mergedProject` & `smartMergeSummary`;
// - `inspectGitHubBinding` with `fetchRemote: true` computing `aheadCount`/`behindCount`/`diverged`/`remoteHeadSha`
//   and reporting `dirty_changes` when `aheadCount > 0`;
// - Remote tree security pre-audit rejecting `120000` symlink, `160000` gitlink, dangerous `.gitattributes` (`SANDBOX_VIOLATION`),
//   and `> 5 MiB` blob (`MEDIA_BINARY_TOO_LARGE`) BEFORE touching local worktree;
// - Stage 2 parity: `14/14` shared files + `git-version-control.md` + `78/78` Core skills + `THIRD_PARTY_NOTICES.md`,
//   `11/11` vendor files pinned to `e19bf72a` (`10/10 < 512,000 B`), `0 B` protected diff vs `origin/main`.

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
import {
  buildMergedGitignoreContent,
  executeGitHubSyncAction,
  inspectGitHubBinding,
  OVS_GITHUB_MAX_MEDIA_FILE_BYTES
} from './github-sync.mjs'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const {
  ProjectDocumentSchema,
  createRationalTime,
  createTimeRange,
  createTimelineInProject,
  smartMergeProjectDocuments
} = coreSchemaBundle

const {
  VENDOR_PROVENANCE,
  createInitialProject,
  validateProjectInvariants
} = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1477-r2-core'
const PINNED_CORE_SHA = 'e19bf72ab9d2cb752d2f48e8dd1665ee86830299'

const REAL_GIT_BINARY = execFileSync('which', ['git'], { encoding: 'utf8' }).trim()

const EXPECTED_SHARED_14_SHA256 = {
  'src/mcp-server.mjs': 'b9288fb09f17e9cae56b0a4d48fb92226077f51ae2750b9eca58919fb5b2aa4e',
  'src/github-sync.mjs': 'be46f6c07b88b19d3e79a145c697ce312837b01c10a8ad9ef93b63f27bc0570c',
  'src/aesthetic-mcp-core.mjs': '7c740fd8f5d74a1e446fc0a627dc9a372b135fb1921e827e3b90d49dae99d7eb',
  'src/wave3-bridge-core.mjs': '56352ea024ec05a54233f9a226d6b9bd06a02623e5d1a5ca71ef9d31797bad0c',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/akina-wave4-local-intel.mjs': 'adebd65388b607498f73e2588e5e20eab927c13d53eb0ffec739db2ab512f5f5',
  'src/akina-wave5-editing-workflows.mjs': '5785ec2579a39e2dd3661fdc4528f1fac89fd77e2bb91b3f91305cfa5d77de5c',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'ebeca1dbe82eed0691292e59aa006b98c1001929cef025b62b6f0eb51adee0da',
  'src/akina-wave7-virality-attention.mjs': 'cbb4f53d835b48910eb3721c5996c710a41f63ab438af0562baf46f8d65444b6',
  'skills/ovs-cinematic-taste/SKILL.md': '0a467d11dcb03784ac302deefa602f946910fc7db15f0516528a0a01c6de2d06',
  'skills/ovs-studio-operator/SKILL.md': 'd149a43c57c93030bcf546e4c5ab33013efdf2d60900daf3c0cf4cf7c800abab',
  'skills/ovs-studio-operator/references/mcp-workflow.md':
    'dd67265387cf5c0eab88ac9a52eb44a19abc247833ff919b53e01a4aba681afa',
  'skills/ovs-studio-operator/references/multi-timeline.md':
    '078429eab22f28f478cdd4b538c5c916fcdb673075a459a9c3769384fede490f',
  'skills/ovs-studio-operator/references/media-library.md':
    'c0ce3605aa0122bbcb85084dbfd43315c80646e6fa435f4a52674682f9a236d7'
}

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

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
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

function withIsolatedEnv(t, homeDir, stateDir) {
  const prevHome = process.env.HOME
  const prevState = process.env.OVS_STATE_DIR
  process.env.HOME = homeDir
  process.env.OVS_STATE_DIR = stateDir
  t.after(() => {
    if (prevHome === undefined) delete process.env.HOME
    else process.env.HOME = prevHome
    if (prevState === undefined) delete process.env.OVS_STATE_DIR
    else process.env.OVS_STATE_DIR = prevState
  })
}

function runRealGit(cwd, args) {
  return execFileSync(REAL_GIT_BINARY, args, { cwd, encoding: 'utf8' })
}

function createHybridBareWrappers(binDir, bareDir, repoFullName = 'IcestoneTech/limfx-promo-video') {
  const callLogPath = path.join(binDir, 'git-calls.jsonl')
  const gitWrapperPath = path.join(binDir, 'git-hybrid')
  const ghWrapperPath = path.join(binDir, 'gh-hybrid')

  const gitWrapperCode = `#!${process.execPath}
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(callLogPath)}, JSON.stringify(args) + '\\n');
const isFetchOrPush = args.includes('fetch') || args.includes('push');
const mapped = args.map((arg, idx) => {
  const prev = idx > 0 ? args[idx - 1] : '';
  if (arg === 'protocol.file.allow=never' && prev === '-c') {
    return 'protocol.file.allow=always';
  }
  if (arg === 'origin' && isFetchOrPush && prev !== '-c') {
    return ${JSON.stringify(bareDir)};
  }
  return arg;
});
const res = spawnSync(${JSON.stringify(REAL_GIT_BINARY)}, mapped, { stdio: 'inherit' });
if (res.error) {
  console.error(res.error.message);
  process.exit(1);
}
process.exit(res.status ?? 1);
`
  const ghWrapperCode = `#!${process.execPath}
const args = process.argv.slice(2);
if (args[0] === 'auth' && args[1] === 'status') {
  console.log('Logged in to github.com as ovs-test');
  process.exit(0);
}
if (args[0] === 'api' && args[1] === 'user') {
  console.log(JSON.stringify({ login: 'ovs-test' }));
  process.exit(0);
}
if (args[0] === 'repo' && args[1] === 'view') {
  console.log(JSON.stringify({ url: 'https://github.com/' + ${JSON.stringify(repoFullName)} }));
  process.exit(0);
}
process.exit(0);
`
  fs.writeFileSync(gitWrapperPath, gitWrapperCode, { mode: 0o755 })
  fs.writeFileSync(ghWrapperPath, ghWrapperCode, { mode: 0o755 })

  return {
    gitBinary: gitWrapperPath,
    ghBinary: ghWrapperPath,
    readRecordedGitCalls: () =>
      fs.existsSync(callLogPath)
        ? fs
            .readFileSync(callLogPath, 'utf8')
            .trim()
            .split('\n')
            .filter(Boolean)
            .map((line) => JSON.parse(line))
        : []
  }
}

function makeClip(id, name, startSec, durSec, nodeGraphId = null) {
  return {
    id,
    name,
    mediaRef: { kind: 'video', uri: `ovs://media/${id}.mp4` },
    timelineStart: createRationalTime(startSec * 24, 24),
    sourceRange: createTimeRange(
      createRationalTime(0, 24),
      createRationalTime(durSec * 24, 24)
    ),
    nodeGraphId,
    takes: [
      {
        id: `${id}_take1`,
        clipId: id,
        providerId: 'veo',
        label: 'Take 1',
        status: 'active',
        mediaRef: { kind: 'video', uri: `ovs://media/${id}.mp4` },
        createdAt: '2026-12-30T00:00:00.000Z'
      }
    ],
    activeTakeId: `${id}_take1`,
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
}

function makeBaseDoc(id = 'proj_shared') {
  const initial = createInitialProject({
    id,
    name: 'Akina Shared Cut',
    fps: 24,
    width: 1920,
    height: 1080
  })
  const sharedClip = makeClip('clip_intro', 'Intro Shot', 0, 4, null)
  const v1 = {
    id: 'trk_v1',
    name: 'Video 1',
    kind: 'video',
    locked: false,
    muted: false,
    solo: false,
    clips: [sharedClip]
  }
  const tracks = [v1, ...initial.tracks.filter((trk) => trk.id !== 'trk_v1')]
  const mainId = initial.activeTimelineId ?? 'tl_main'
  const tlMain = {
    id: mainId,
    name: 'Main Cut',
    settings: initial.settings,
    playhead: initial.playhead,
    tracks,
    createdAt: initial.createdAt,
    updatedAt: initial.updatedAt
  }
  return ProjectDocumentSchema.parse({
    ...initial,
    revision: 3,
    tracks,
    timelines: [tlMain],
    activeTimelineId: mainId
  })
}

function setupSharedBarePair(
  root,
  repoFullName = 'IcestoneTech/limfx-promo-video',
  { includeGitignore = true } = {}
) {
  const bareDir = path.join(root, 'remote.git')
  const localDir = path.join(root, 'local-ws')
  const peerDir = path.join(root, 'peer-ws')
  const binDir = path.join(root, 'bin')
  fs.mkdirSync(bareDir, { recursive: true })
  fs.mkdirSync(localDir, { recursive: true })
  fs.mkdirSync(peerDir, { recursive: true })
  fs.mkdirSync(binDir, { recursive: true })

  runRealGit(bareDir, ['init', '--bare', '--initial-branch=main'])

  const baseProject = makeBaseDoc('proj_cloud_sync')
  runRealGit(localDir, ['init', '--initial-branch=main'])
  runRealGit(localDir, ['config', 'user.name', 'OVS Local'])
  runRealGit(localDir, ['config', 'user.email', 'local@example.com'])
  runRealGit(localDir, ['remote', 'add', 'origin', `https://github.com/${repoFullName}.git`])

  const localProjectFile = path.join(localDir, 'project.ovs.json')
  if (includeGitignore) {
    fs.writeFileSync(path.join(localDir, '.gitignore'), buildMergedGitignoreContent(), 'utf8')
  }
  fs.writeFileSync(localProjectFile, `${JSON.stringify(baseProject, null, 2)}\n`, 'utf8')
  runRealGit(localDir, ['add', ...(includeGitignore ? ['.gitignore', 'project.ovs.json'] : ['project.ovs.json'])])
  runRealGit(localDir, ['commit', '-m', 'initial commit'])
  runRealGit(localDir, ['push', bareDir, 'main:refs/heads/main'])
  runRealGit(localDir, ['fetch', bareDir, 'refs/heads/main:refs/remotes/origin/main'])

  runRealGit(peerDir, ['init', '--initial-branch=main'])
  runRealGit(peerDir, ['config', 'user.name', 'OVS Peer'])
  runRealGit(peerDir, ['config', 'user.email', 'peer@example.com'])
  runRealGit(peerDir, ['fetch', bareDir, 'refs/heads/main'])
  runRealGit(peerDir, ['reset', '--hard', 'FETCH_HEAD'])

  const peerProjectFile = path.join(peerDir, 'project.ovs.json')
  const wrappers = createHybridBareWrappers(binDir, bareDir, repoFullName)
  return { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers }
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

test('Item #1477 (1): live Stdio MCP exposes exact 62/62 tools with Akina 2.2 pull_remote/sync_smart schema', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-mcp-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-mcp-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  const responses = await runStdioMcpRequests(
    [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'akina-22-test', version: '1.0' }
        }
      },
      { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }
    ],
    { HOME: homeDir, OVS_STATE_DIR: stateDir }
  )

  const listTools = responses[1]?.result?.tools ?? []
  assert.equal(listTools.length, 62)
  const ghTool = listTools.find((tool) => tool.name === 'ovs_github_sync_action')
  assert.ok(ghTool)
  const actionEnum = ghTool.inputSchema?.properties?.action?.enum ?? []
  assert.ok(actionEnum.includes('pull_remote'))
  assert.ok(actionEnum.includes('sync_smart'))
  assert.ok(actionEnum.includes('inspect_binding'))
  assert.ok(ghTool.inputSchema?.properties?.conflictPreference)
  assert.ok(ghTool.inputSchema?.properties?.keepConflictCopyTimeline)
  assert.ok(ghTool.inputSchema?.properties?.fetchRemote)
  assert.ok(ghTool.inputSchema?.properties?.visibility)
})

test('Item #1477 (2): 3-way smartMergeProjectDocuments preserves concurrent timelines/tracks/clips/takes and supports prefer_local, prefer_remote & backup copy timeline', () => {
  const base = makeBaseDoc()
  const baseSnapshot = JSON.stringify(base)

  const localWithTl = createTimelineInProject(base, {
    id: 'tl_en_cut',
    name: 'EN Cut'
  })
  const localMainTracks = localWithTl.timelines
    .find((tl) => tl.id === 'tl_main')
    .tracks.map((trk) =>
      trk.id === 'trk_v1'
        ? { ...trk, clips: [...trk.clips, makeClip('clip_local_v1', 'Local B-Roll', 4, 4)] }
        : trk
    )
  const local = ProjectDocumentSchema.parse({
    ...localWithTl,
    revision: 4,
    activeTimelineId: 'tl_main',
    tracks: localMainTracks,
    timelines: localWithTl.timelines.map((tl) => {
      if (tl.id === 'tl_main') return { ...tl, tracks: localMainTracks }
      if (tl.id === 'tl_en_cut') {
        return {
          ...tl,
          tracks: [
            {
              id: 'trk_en_v1',
              name: 'EN V1',
              kind: 'video',
              locked: false,
              muted: false,
              solo: false,
              clips: [makeClip('clip_en_1', 'EN Shot 1', 0, 5)]
            }
          ]
        }
      }
      return tl
    }),
    linkedBotIds: ['director-bot', 'editor-bot']
  })

  const remoteWithTl = createTimelineInProject(base, {
    id: 'tl_vertical',
    name: 'Vertical 9:16',
    settings: { ...base.settings, width: 1080, height: 1920 }
  })
  const remoteMainTracks = base.tracks.map((trk) =>
    trk.id === 'trk_v1'
      ? {
          ...trk,
          clips: [
            ...trk.clips.map((c) =>
              c.id === 'clip_intro'
                ? {
                    ...c,
                    takes: [
                      ...c.takes,
                      {
                        id: 'clip_intro_take2',
                        clipId: 'clip_intro',
                        providerId: 'kling',
                        label: 'Take 2 Cloud',
                        status: 'candidate',
                        mediaRef: { kind: 'video', uri: 'ovs://media/take2.mp4' },
                        createdAt: '2026-12-30T01:00:30.000Z'
                      }
                    ]
                  }
                : c
            ),
            makeClip('clip_remote_v1', 'Remote Hero', 8, 4)
          ]
        }
      : trk
  )
  const remote = ProjectDocumentSchema.parse({
    ...remoteWithTl,
    revision: 5,
    activeTimelineId: 'tl_main',
    tracks: remoteMainTracks,
    timelines: remoteWithTl.timelines.map((tl) => {
      if (tl.id === 'tl_main') return { ...tl, tracks: remoteMainTracks }
      if (tl.id === 'tl_vertical') {
        return {
          ...tl,
          tracks: [
            {
              id: 'trk_vert_v1',
              name: 'Vert V1',
              kind: 'video',
              locked: false,
              muted: false,
              solo: false,
              clips: [makeClip('clip_vert_1', 'Vert Shot 1', 0, 3)]
            }
          ]
        }
      }
      return tl
    }),
    linkedBotIds: ['director-bot', 'colorist-bot']
  })

  const mergedRes = smartMergeProjectDocuments({
    base,
    local,
    remote,
    prefer: 'prefer_local',
    nowIso: '2026-12-30T02:00:00.000Z'
  })

  assert.equal(JSON.stringify(base), baseSnapshot)
  assert.equal(mergedRes.mode, 'shared_history_3way')
  assert.equal(ProjectDocumentSchema.safeParse(mergedRes.merged).success, true)
  assert.equal(validateProjectInvariants(mergedRes.merged).valid, true)
  assert.equal(mergedRes.merged.revision, 6)

  const timelineIds = mergedRes.merged.timelines.map((tl) => tl.id)
  assert.ok(timelineIds.includes('tl_en_cut'))
  assert.ok(timelineIds.includes('tl_vertical'))

  const mainV1 = mergedRes.merged.tracks.find((trk) => trk.id === 'trk_v1')
  const clipIds = mainV1.clips.map((c) => c.id)
  assert.ok(clipIds.includes('clip_intro'))
  assert.ok(clipIds.includes('clip_local_v1'))
  assert.ok(clipIds.includes('clip_remote_v1'))
  const introClip = mainV1.clips.find((c) => c.id === 'clip_intro')
  assert.ok(introClip.takes.map((tk) => tk.id).includes('clip_intro_take2'))
  assert.deepEqual(mergedRes.merged.linkedBotIds, ['director-bot', 'editor-bot', 'colorist-bot'])

  // Scalar conflict resolution: prefer_local vs prefer_remote + keepConflictCopyTimeline
  const editIntroName = (doc, name) => {
    const updatedTracks = doc.tracks.map((trk) =>
      trk.id === 'trk_v1'
        ? { ...trk, clips: trk.clips.map((c) => (c.id === 'clip_intro' ? { ...c, name } : c)) }
        : trk
    )
    return ProjectDocumentSchema.parse({
      ...doc,
      tracks: updatedTracks,
      timelines: doc.timelines.map((tl) =>
        tl.id === 'tl_main' ? { ...tl, tracks: updatedTracks } : tl
      )
    })
  }
  const localScalar = editIntroName(base, 'Local Intro Title')
  const remoteScalar = editIntroName(base, 'Remote Intro Title')

  const preferLocalRes = smartMergeProjectDocuments({
    base,
    local: localScalar,
    remote: remoteScalar,
    prefer: 'prefer_local'
  })
  assert.equal(
    preferLocalRes.merged.tracks[0].clips.find((c) => c.id === 'clip_intro').name,
    'Local Intro Title'
  )
  assert.ok(preferLocalRes.conflicts.length >= 1)

  const preferRemoteWithCopy = smartMergeProjectDocuments({
    base,
    local: localScalar,
    remote: remoteScalar,
    prefer: 'prefer_remote',
    importConflictingRemoteTimelinesAsCopy: true
  })
  assert.equal(
    preferRemoteWithCopy.merged.tracks[0].clips.find((c) => c.id === 'clip_intro').name,
    'Remote Intro Title'
  )
  assert.ok(preferRemoteWithCopy.backupTimelineIds.length >= 1)
  assert.ok(
    preferRemoteWithCopy.merged.timelines.some((tl) =>
      preferRemoteWithCopy.backupTimelineIds.includes(tl.id)
    )
  )
})

test('Item #1477 (3): unrelated-histories connect_repo (limfx-promo-video repro) preserves local project & records 2-parent non-force push', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-unrel-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-unrel-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const root = makeTempDir(t, 'ovs-1477-unrel-')
  const bareDir = path.join(root, 'remote.git')
  const peerDir = path.join(root, 'peer-ws')
  const localDir = path.join(root, 'local-akina')
  const binDir = path.join(root, 'bin')
  fs.mkdirSync(bareDir, { recursive: true })
  fs.mkdirSync(peerDir, { recursive: true })
  fs.mkdirSync(localDir, { recursive: true })
  fs.mkdirSync(binDir, { recursive: true })

  runRealGit(bareDir, ['init', '--bare', '--initial-branch=main'])
  runRealGit(peerDir, ['init', '--initial-branch=main'])
  runRealGit(peerDir, ['config', 'user.name', 'Remote Owner'])
  runRealGit(peerDir, ['config', 'user.email', 'remote@example.com'])

  const remoteDoc = createInitialProject({
    id: 'proj_unrelated_remote',
    name: 'Old Remote Promo',
    fps: 24
  })
  fs.writeFileSync(path.join(peerDir, 'project.ovs.json'), `${JSON.stringify(remoteDoc, null, 2)}\n`, 'utf8')
  runRealGit(peerDir, ['add', 'project.ovs.json'])
  runRealGit(peerDir, ['commit', '-m', 'old remote commit'])
  runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])
  const remoteHead = runRealGit(bareDir, ['rev-parse', 'refs/heads/main']).trim()

  const localDoc = createInitialProject({
    id: 'limfx_akina_3a_flagship',
    name: 'Akina 3A Flagship',
    fps: 24
  })
  const localProjectFile = path.join(localDir, 'project.ovs.json')
  fs.writeFileSync(localProjectFile, `${JSON.stringify(localDoc, null, 2)}\n`, 'utf8')

  const wrappers = createHybridBareWrappers(binDir, bareDir, 'IcestoneTech/limfx-promo-video')
  const connectRes = await executeGitHubSyncAction(
    {
      action: 'connect_repo',
      projectFilePath: localProjectFile,
      repoFullName: 'IcestoneTech/limfx-promo-video',
      conflictPreference: 'prefer_local'
    },
    {
      allowedRoots: [localDir],
      allowNetworkPush: true,
      gitBinary: wrappers.gitBinary,
      ghBinary: wrappers.ghBinary
    }
  )

  assert.equal(connectRes.ok, true, JSON.stringify(connectRes))
  assert.equal(connectRes.mergedProject?.id, 'limfx_akina_3a_flagship')
  const rawDisk = fs.readFileSync(localProjectFile, 'utf8')
  assert.equal(rawDisk.includes('<<<<<<<'), false)
  assert.equal(rawDisk.includes('>>>>>>>'), false)

  const parentLine = runRealGit(bareDir, ['rev-list', '--parents', '-n', '1', 'refs/heads/main']).trim()
  const parentTokens = parentLine.split(/\s+/)
  assert.equal(parentTokens.length, 3)
  assert.ok(parentTokens.includes(remoteHead))

  const calls = wrappers.readRecordedGitCalls()
  assert.equal(calls.some((args) => args.includes('--force')), false)
  assert.equal(calls.some((args) => args.includes('protocol.file.allow=never')), true)
})

test('Item #1477 (4): inspectGitHubBinding(fetchRemote:true) ahead/behind/dirty_changes, pull_remote FF, diverged sync_smart & keepConflictCopyTimeline + Stdio MCP', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-sync-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-sync-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const root = makeTempDir(t, 'ovs-1477-sync-')
  const { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers } =
    setupSharedBarePair(root)

  // 1. Peer pushes a commit -> inspectGitHubBinding(fetchRemote: true) sees behindCount=1, pull_remote FF returns mergedProject
  const peerDoc = ProjectDocumentSchema.parse({
    ...baseProject,
    revision: 4,
    tracks: baseProject.tracks.map((trk) =>
      trk.id === 'trk_v1'
        ? { ...trk, clips: [...trk.clips, makeClip('clip_peer', 'Peer Hero', 4, 4)] }
        : trk
    ),
    timelines: baseProject.timelines.map((tl) =>
      tl.id === 'tl_main'
        ? {
            ...tl,
            tracks: tl.tracks.map((trk) =>
              trk.id === 'trk_v1'
                ? { ...trk, clips: [...trk.clips, makeClip('clip_peer', 'Peer Hero', 4, 4)] }
                : trk
            )
          }
        : tl
    )
  })
  fs.writeFileSync(peerProjectFile, `${JSON.stringify(peerDoc, null, 2)}\n`, 'utf8')
  runRealGit(peerDir, ['add', 'project.ovs.json'])
  runRealGit(peerDir, ['commit', '-m', 'peer adds clip_peer'])
  runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

  const behindBinding = await inspectGitHubBinding({
    projectFilePath: localProjectFile,
    allowedRoots: [localDir],
    fetchRemote: true,
    gitBinary: wrappers.gitBinary,
    ghBinary: wrappers.ghBinary
  })
  assert.equal(behindBinding.behindCount, 1)
  assert.equal(behindBinding.aheadCount, 0)
  assert.equal(behindBinding.diverged, false)
  assert.ok(behindBinding.remoteHeadSha)

  // Live Stdio MCP inspect_binding with fetchRemote: true & pull_remote FF
  const stdioRes = await runStdioMcpRequests(
    [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'akina-22-pull', version: '1.0' }
        }
      },
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: {
          name: 'ovs_github_sync_action',
          arguments: {
            action: 'inspect_binding',
            projectFilePath: localProjectFile,
            fetchRemote: true,
            actor: 'orca-plugin'
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
          name: 'ovs_github_sync_action',
          arguments: {
            action: 'pull_remote',
            projectFilePath: localProjectFile,
            actor: 'orca-plugin'
          }
        }
      }
    ],
    {
      HOME: homeDir,
      OVS_STATE_DIR: stateDir,
      OVS_WORKSPACE_ROOT: localDir,
      OVS_GITHUB_ALLOWED_ROOTS: localDir,
      OVS_GIT_BINARY: wrappers.gitBinary,
      OVS_GH_BINARY: wrappers.ghBinary,
      OVS_GITHUB_ALLOW_NETWORK_PUSH: '1'
    }
  )
  const stdioInspect = JSON.parse(stdioRes[1].result.content[0].text)
  assert.equal(stdioInspect.ok, true)
  assert.equal(stdioInspect.binding.behindCount, 1)

  const stdioPull = JSON.parse(stdioRes[2].result.content[0].text)
  assert.equal(stdioPull.ok, true)
  assert.ok(stdioPull.mergedProject)
  assert.ok(stdioPull.smartMergeSummary)
  assert.ok(stdioPull.mergedProject.tracks[0].clips.some((c) => c.id === 'clip_peer'))

  // 2. Local commit ahead of remote -> inspectGitHubBinding reports aheadCount=1 & status === 'dirty_changes'
  const aheadDoc = ProjectDocumentSchema.parse({
    ...stdioPull.mergedProject,
    revision: 5,
    name: 'Cloud Sync Film Local Ahead'
  })
  fs.writeFileSync(localProjectFile, `${JSON.stringify(aheadDoc, null, 2)}\n`, 'utf8')
  runRealGit(localDir, ['add', 'project.ovs.json'])
  runRealGit(localDir, ['commit', '-m', 'local unpushed commit'])

  const aheadBinding = await inspectGitHubBinding({
    projectFilePath: localProjectFile,
    allowedRoots: [localDir],
    fetchRemote: true,
    gitBinary: wrappers.gitBinary,
    ghBinary: wrappers.ghBinary
  })
  assert.equal(aheadBinding.aheadCount, 1)
  assert.equal(aheadBinding.behindCount, 0)
  assert.equal(aheadBinding.status, 'dirty_changes')

  // 3. Push local ahead, then diverge both sides (new timelines + opposing clip_intro name) -> sync_smart with keepConflictCopyTimeline
  runRealGit(localDir, ['push', bareDir, 'main:refs/heads/main'])
  runRealGit(peerDir, ['fetch', bareDir, 'refs/heads/main'])
  runRealGit(peerDir, ['reset', '--hard', 'FETCH_HEAD'])

  const peerDiverged = createTimelineInProject(
    JSON.parse(fs.readFileSync(peerProjectFile, 'utf8')),
    { id: 'tl_vertical', name: 'Vertical Cut', switchTo: false }
  )
  peerDiverged.tracks[0].clips[0].name = 'Remote Diverged Title'
  peerDiverged.timelines.find((tl) => tl.id === 'tl_main').tracks[0].clips[0].name = 'Remote Diverged Title'
  peerDiverged.revision = 6
  fs.writeFileSync(peerProjectFile, `${JSON.stringify(peerDiverged, null, 2)}\n`, 'utf8')
  runRealGit(peerDir, ['add', 'project.ovs.json'])
  runRealGit(peerDir, ['commit', '-m', 'peer vertical + title'])
  runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

  const localDiverged = createTimelineInProject(
    JSON.parse(fs.readFileSync(localProjectFile, 'utf8')),
    { id: 'tl_en_cut', name: 'EN Cut', switchTo: false }
  )
  localDiverged.tracks[0].clips[0].name = 'Local Diverged Title'
  localDiverged.timelines.find((tl) => tl.id === 'tl_main').tracks[0].clips[0].name = 'Local Diverged Title'
  localDiverged.revision = 6
  fs.writeFileSync(localProjectFile, `${JSON.stringify(localDiverged, null, 2)}\n`, 'utf8')
  runRealGit(localDir, ['add', 'project.ovs.json'])
  runRealGit(localDir, ['commit', '-m', 'local en + title'])

  const divergedBinding = await inspectGitHubBinding({
    projectFilePath: localProjectFile,
    allowedRoots: [localDir],
    fetchRemote: true,
    gitBinary: wrappers.gitBinary,
    ghBinary: wrappers.ghBinary
  })
  assert.equal(divergedBinding.diverged, true)
  assert.equal(divergedBinding.aheadCount, 1)
  assert.equal(divergedBinding.behindCount, 1)

  const syncRes = await executeGitHubSyncAction(
    {
      action: 'sync_smart',
      projectFilePath: localProjectFile,
      conflictPreference: 'prefer_local',
      keepConflictCopyTimeline: true
    },
    {
      allowedRoots: [localDir],
      allowNetworkPush: true,
      gitBinary: wrappers.gitBinary,
      ghBinary: wrappers.ghBinary
    }
  )
  assert.equal(syncRes.ok, true)
  assert.ok(syncRes.mergedProject)
  assert.ok(syncRes.smartMergeSummary)
  const mergedTimelines = syncRes.mergedProject.timelines.map((tl) => tl.id)
  assert.ok(mergedTimelines.includes('tl_en_cut'))
  assert.ok(mergedTimelines.includes('tl_vertical'))
  assert.ok(mergedTimelines.length >= 4) // tl_main + tl_en_cut + tl_vertical + conflict backup copy
  assert.equal(syncRes.mergedProject.tracks[0].clips[0].name, 'Local Diverged Title')

  const rawAfter = fs.readFileSync(localProjectFile, 'utf8')
  assert.equal(rawAfter.includes('<<<<<<<'), false)
  assert.equal(rawAfter.includes('>>>>>>>'), false)

  const parentsAfter = runRealGit(bareDir, ['rev-list', '--parents', '-n', '1', 'refs/heads/main'])
    .trim()
    .split(/\s+/)
  assert.equal(parentsAfter.length, 3)
  assert.equal(
    wrappers.readRecordedGitCalls().some((args) => args.includes('--force')),
    false
  )
})

test('Item #1477 (5): remote tree security pre-audit blocks 120000 symlink, 160000 gitlink, dangerous .gitattributes, and >5 MiB blob BEFORE touching worktree', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-sec-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-sec-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const cases = [
    {
      label: '120000 symlink',
      expectedCode: 'SANDBOX_VIOLATION',
      mutateTree: (peerDir) => {
        fs.symlinkSync('/etc/passwd', path.join(peerDir, 'bad-link'))
        runRealGit(peerDir, ['add', 'bad-link'])
      }
    },
    {
      label: '160000 gitlink',
      expectedCode: 'SANDBOX_VIOLATION',
      mutateTree: (peerDir) => {
        const fakeSha = '1111111111111111111111111111111111111111'
        runRealGit(peerDir, ['update-index', '--add', '--cacheinfo', `160000,${fakeSha},submod`])
      }
    },
    {
      label: 'dangerous .gitattributes',
      expectedCode: 'SANDBOX_VIOLATION',
      mutateTree: (peerDir) => {
        fs.writeFileSync(path.join(peerDir, '.gitattributes'), '* filter=evil_cmd\n', 'utf8')
        runRealGit(peerDir, ['add', '.gitattributes'])
      }
    },
    {
      label: '> 5 MiB blob',
      expectedCode: 'MEDIA_BINARY_TOO_LARGE',
      mutateTree: (peerDir) => {
        fs.writeFileSync(
          path.join(peerDir, 'huge-remote.bin'),
          new Uint8Array(OVS_GITHUB_MAX_MEDIA_FILE_BYTES + 1024).fill(0x41)
        )
        runRealGit(peerDir, ['add', '-f', 'huge-remote.bin'])
      }
    }
  ]

  for (const testCase of cases) {
    const root = makeTempDir(t, 'ovs-1477-audit-')
    const { bareDir, localDir, peerDir, localProjectFile, baseProject, wrappers } =
      setupSharedBarePair(root)
    const sentinelText = fs.readFileSync(localProjectFile, 'utf8')

    testCase.mutateTree(peerDir)
    fs.writeFileSync(
      path.join(peerDir, 'project.ovs.json'),
      `${JSON.stringify({ ...baseProject, revision: 9 }, null, 2)}\n`,
      'utf8'
    )
    runRealGit(peerDir, ['add', 'project.ovs.json'])
    runRealGit(peerDir, ['commit', '-m', `add ${testCase.label}`])
    runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

    if (testCase.expectedCode === 'SANDBOX_VIOLATION') {
      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'pull_remote', projectFilePath: localProjectFile },
            {
              allowedRoots: [localDir],
              allowNetworkPush: true,
              gitBinary: wrappers.gitBinary,
              ghBinary: wrappers.ghBinary
            }
          ),
        (err) => err?.code === 'SANDBOX_VIOLATION'
      )
    } else {
      const res = await executeGitHubSyncAction(
        { action: 'pull_remote', projectFilePath: localProjectFile },
        {
          allowedRoots: [localDir],
          allowNetworkPush: true,
          gitBinary: wrappers.gitBinary,
          ghBinary: wrappers.ghBinary
        }
      )
      assert.equal(res.ok, false, `${testCase.label} should be rejected`)
      assert.equal(res.code, testCase.expectedCode)
    }

    assert.equal(fs.readFileSync(localProjectFile, 'utf8'), sentinelText)
    assert.equal(fs.existsSync(path.join(localDir, 'bad-link')), false)
    assert.equal(fs.existsSync(path.join(localDir, '.gitattributes')), false)
    assert.equal(fs.existsSync(path.join(localDir, 'huge-remote.bin')), false)
  }
})

test('Item #1477 (6): Stage 2 parity (14/14 shared + git-version-control.md + 78/78 skills + 11/11 vendor < 512,000 B pinned to e19bf72a + 0 B protected diff)', () => {
  // 1. 14/14 shared files + git-version-control.md
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_14_SHA256)) {
    const pluginPath = path.join(REPO_ROOT, relPath)
    assert.equal(sha256File(pluginPath), expectedSha, `SHA-256 mismatch for ${relPath}`)
    if (fs.existsSync(CORE_ROOT)) {
      const corePath = path.join(CORE_ROOT, SHARED_CORE_PATH_MAP[relPath])
      assert.equal(
        Buffer.compare(fs.readFileSync(pluginPath), fs.readFileSync(corePath)),
        0,
        `Core byte mismatch for ${relPath}`
      )
    }
  }
  assert.equal(
    sha256File(path.join(REPO_ROOT, 'skills/ovs-studio-operator/references/git-version-control.md')),
    '00f9e73e27624e09d3f0b5db0f4e48cf404c9a639e6c719f62e9f2f1607cd115'
  )

  if (fs.existsSync(CORE_ROOT)) {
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

  // 2. 11/11 vendor files pinned to e19bf72a, 10/10 < 512,000 B, core-schema exports smartMergeProjectDocuments, W3C SVG NS intact
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }
  assert.equal(typeof smartMergeProjectDocuments, 'function')

  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  assert.equal(reactVendor.includes('ovs-offline://www.w3.org/2000/svg'), false)

  // 3. Host adapter forwards fetchRemote, mergedProject, and smartMergeSummary
  const hostAdapterSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'host-adapter.ts'), 'utf8')
  assert.match(hostAdapterSrc, /fetchRemote/)
  assert.match(hostAdapterSrc, /mergedProject/)
  assert.match(hostAdapterSrc, /smartMergeSummary/)

  // 4. Protected files 0 B diff vs origin/main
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

test('Item #1477 R2 (PLUGIN-P0-01): remote invalid JSON, schema-invalid, and __proto__ polluted project.ovs.json rejected fail-closed on FF & diverged paths', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-p0-01-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-p0-01-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const makeProtoPollutingProjectText = (doc) => {
    const cloned = structuredClone(doc)
    cloned.tracks[0].metadata = { placeholder: '__PROTO_SLOT__' }
    return `${JSON.stringify(cloned, null, 2).replace(
      '"placeholder": "__PROTO_SLOT__"',
      '"__proto__": { "polluted": true }'
    )}\n`
  }

  const badPayloads = [
    {
      label: 'invalid JSON',
      expectedCode: 'INVALID_REMOTE_PROJECT',
      render: () => '{not valid json!!!'
    },
    {
      label: 'schema-invalid',
      expectedCode: 'INVALID_REMOTE_PROJECT',
      render: () => JSON.stringify({ schemaVersion: 'evil', id: 123 })
    },
    {
      label: '__proto__ polluted tracks[0].metadata',
      expectedCode: 'SANDBOX_VIOLATION',
      render: makeProtoPollutingProjectText
    }
  ]

  for (const mode of ['fast_forward', 'diverged']) {
    for (const payload of badPayloads) {
      const root = makeTempDir(t, `ovs-1477-p0-01-${mode}-`)
      const { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers } =
        setupSharedBarePair(root, 'IcestoneTech/limfx-promo-video', { includeGitignore: false })

      if (mode === 'diverged') {
        const localAhead = createTimelineInProject(baseProject, {
          id: 'tl_local_p0',
          name: 'Local P0 Cut',
          switchTo: false
        })
        fs.writeFileSync(
          localProjectFile,
          `${JSON.stringify({ ...localAhead, revision: 4 }, null, 2)}\n`,
          'utf8'
        )
        runRealGit(localDir, ['add', 'project.ovs.json'])
        runRealGit(localDir, ['commit', '-m', 'local ahead before bad remote'])
      }

      const headBefore = runRealGit(localDir, ['rev-parse', 'HEAD']).trim()
      const sentinelText = fs.readFileSync(localProjectFile, 'utf8')

      fs.writeFileSync(peerProjectFile, payload.render(baseProject), 'utf8')
      runRealGit(peerDir, ['add', 'project.ovs.json'])
      runRealGit(peerDir, ['commit', '-m', `remote ${payload.label}`])
      runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

      const preBinding = await inspectGitHubBinding({
        projectFilePath: localProjectFile,
        allowedRoots: [localDir],
        fetchRemote: true,
        gitBinary: wrappers.gitBinary,
        ghBinary: wrappers.ghBinary
      })
      if (mode === 'fast_forward') {
        assert.equal(preBinding.aheadCount, 0)
        assert.equal(preBinding.behindCount, 1)
      } else {
        assert.equal(preBinding.aheadCount, 1)
        assert.equal(preBinding.behindCount, 1)
        assert.equal(preBinding.diverged, true)
      }

      for (const action of mode === 'fast_forward' ? ['pull_remote'] : ['pull_remote', 'sync_smart']) {
        const res = await executeGitHubSyncAction(
          { action, projectFilePath: localProjectFile },
          {
            allowedRoots: [localDir],
            allowNetworkPush: true,
            gitBinary: wrappers.gitBinary,
            ghBinary: wrappers.ghBinary
          }
        )
        assert.equal(res.ok, false, `${mode}/${action}/${payload.label} must fail closed`)
        assert.equal(res.code, payload.expectedCode)
        assert.equal(runRealGit(localDir, ['rev-parse', 'HEAD']).trim(), headBefore)
        assert.equal(fs.readFileSync(localProjectFile, 'utf8'), sentinelText)
        assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)
        assert.equal(Object.prototype.polluted, undefined)
      }
    }
  }
})

test('Item #1477 R2 (PLUGIN-P1-01): remote .gitmodules and uppercase .GITATTRIBUTES rejected BEFORE checkout, leaving local HEAD intact', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-p1-01-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-p1-01-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const cases = [
    {
      label: '.gitmodules (100644)',
      fileName: '.gitmodules',
      content: '[submodule "evil"]\n\tpath = evil\n\turl = https://evil.example/evil.git\n'
    },
    {
      label: 'uppercase .GITATTRIBUTES',
      fileName: '.GITATTRIBUTES',
      content: '*.json filter=evil\n'
    }
  ]

  for (const tc of cases) {
    const root = makeTempDir(t, 'ovs-1477-p1-01-')
    const { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers } =
      setupSharedBarePair(root, 'IcestoneTech/limfx-promo-video', { includeGitignore: false })

    // Dirty local edit without .gitignore proves pre-audit runs BEFORE auto-commit & checkout
    const dirtyLocal = `${JSON.stringify({ ...baseProject, revision: 4, name: 'Dirty Uncommitted' }, null, 2)}\n`
    fs.writeFileSync(localProjectFile, dirtyLocal, 'utf8')
    const headBefore = runRealGit(localDir, ['rev-parse', 'HEAD']).trim()

    fs.writeFileSync(path.join(peerDir, tc.fileName), tc.content, 'utf8')
    fs.writeFileSync(
      peerProjectFile,
      `${JSON.stringify({ ...baseProject, revision: 5 }, null, 2)}\n`,
      'utf8'
    )
    runRealGit(peerDir, ['add', tc.fileName, 'project.ovs.json'])
    runRealGit(peerDir, ['commit', '-m', `add ${tc.label}`])
    runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

    await assert.rejects(
      () =>
        executeGitHubSyncAction(
          { action: 'pull_remote', projectFilePath: localProjectFile },
          {
            allowedRoots: [localDir],
            allowNetworkPush: true,
            gitBinary: wrappers.gitBinary,
            ghBinary: wrappers.ghBinary
          }
        ),
      (err) => err?.code === 'SANDBOX_VIOLATION'
    )

    assert.equal(runRealGit(localDir, ['rev-parse', 'HEAD']).trim(), headBefore)
    assert.equal(fs.readFileSync(localProjectFile, 'utf8'), dirtyLocal)
    assert.equal(fs.existsSync(path.join(localDir, '.gitmodules')), false)
    assert.equal(fs.existsSync(path.join(localDir, '.GITATTRIBUTES')), false)
    assert.equal(fs.existsSync(path.join(localDir, '.gitattributes')), false)
    assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)
  }
})

test('Item #1477 R2 (PLUGIN-P1-02): clean repo without .gitignore rejects malicious pull_remote with HEAD unchanged & no .gitignore, and FF-pulls clean remote with 1 parent', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1477-p1-02-home-')
  const stateDir = makeTempDir(t, 'ovs-1477-p1-02-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const maliciousCases = [
    {
      label: '120000 symlink',
      throwsSandbox: true,
      mutate: (peerDir) => {
        fs.symlinkSync('/etc/passwd', path.join(peerDir, 'bad-symlink'))
        runRealGit(peerDir, ['add', 'bad-symlink'])
      }
    },
    {
      label: '.GITATTRIBUTES',
      throwsSandbox: true,
      mutate: (peerDir) => {
        fs.writeFileSync(path.join(peerDir, '.GITATTRIBUTES'), '*.json filter=evil\n', 'utf8')
        runRealGit(peerDir, ['add', '.GITATTRIBUTES'])
      }
    },
    {
      label: '> 5 MiB blob',
      throwsSandbox: false,
      expectedCode: 'MEDIA_BINARY_TOO_LARGE',
      mutate: (peerDir) => {
        fs.writeFileSync(
          path.join(peerDir, 'oversized.bin'),
          new Uint8Array(OVS_GITHUB_MAX_MEDIA_FILE_BYTES + 1024).fill(0x42)
        )
        runRealGit(peerDir, ['add', '-f', 'oversized.bin'])
      }
    }
  ]

  for (const tc of maliciousCases) {
    const root = makeTempDir(t, 'ovs-1477-p1-02-bad-')
    const { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers } =
      setupSharedBarePair(root, 'IcestoneTech/limfx-promo-video', { includeGitignore: false })
    assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)

    const headBefore = runRealGit(localDir, ['rev-parse', 'HEAD']).trim()
    const sentinelText = fs.readFileSync(localProjectFile, 'utf8')

    tc.mutate(peerDir)
    fs.writeFileSync(
      peerProjectFile,
      `${JSON.stringify({ ...baseProject, revision: 6 }, null, 2)}\n`,
      'utf8'
    )
    runRealGit(peerDir, ['add', 'project.ovs.json'])
    runRealGit(peerDir, ['commit', '-m', `malicious ${tc.label}`])
    runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])

    if (tc.throwsSandbox) {
      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'pull_remote', projectFilePath: localProjectFile },
            {
              allowedRoots: [localDir],
              allowNetworkPush: true,
              gitBinary: wrappers.gitBinary,
              ghBinary: wrappers.ghBinary
            }
          ),
        (err) => err?.code === 'SANDBOX_VIOLATION'
      )
    } else {
      const res = await executeGitHubSyncAction(
        { action: 'pull_remote', projectFilePath: localProjectFile },
        {
          allowedRoots: [localDir],
          allowNetworkPush: true,
          gitBinary: wrappers.gitBinary,
          ghBinary: wrappers.ghBinary
        }
      )
      assert.equal(res.ok, false)
      assert.equal(res.code, tc.expectedCode)
    }

    assert.equal(runRealGit(localDir, ['rev-parse', 'HEAD']).trim(), headBefore)
    assert.equal(fs.readFileSync(localProjectFile, 'utf8'), sentinelText)
    assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)
  }

  // Clean valid remote against clean repo without .gitignore -> true 1-parent fast-forward, no .gitignore created
  {
    const root = makeTempDir(t, 'ovs-1477-p1-02-clean-')
    const { bareDir, localDir, peerDir, localProjectFile, peerProjectFile, baseProject, wrappers } =
      setupSharedBarePair(root, 'IcestoneTech/limfx-promo-video', { includeGitignore: false })
    assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)

    const peerDoc = createTimelineInProject(baseProject, {
      id: 'tl_clean_ff',
      name: 'Clean FF Cut',
      switchTo: false
    })
    fs.writeFileSync(
      peerProjectFile,
      `${JSON.stringify({ ...peerDoc, revision: 6 }, null, 2)}\n`,
      'utf8'
    )
    runRealGit(peerDir, ['add', 'project.ovs.json'])
    runRealGit(peerDir, ['commit', '-m', 'clean remote commit'])
    runRealGit(peerDir, ['push', bareDir, 'main:refs/heads/main'])
    const remoteHeadSha = runRealGit(peerDir, ['rev-parse', 'HEAD']).trim()

    const pullRes = await executeGitHubSyncAction(
      { action: 'pull_remote', projectFilePath: localProjectFile },
      {
        allowedRoots: [localDir],
        allowNetworkPush: true,
        gitBinary: wrappers.gitBinary,
        ghBinary: wrappers.ghBinary
      }
    )
    assert.equal(pullRes.ok, true)
    assert.equal(pullRes.mergedProject?.timelines?.some((tl) => tl.id === 'tl_clean_ff'), true)
    assert.equal(runRealGit(localDir, ['rev-parse', 'HEAD']).trim(), remoteHeadSha)
    assert.equal(fs.existsSync(path.join(localDir, '.gitignore')), false)

    const parentTokens = runRealGit(localDir, ['rev-list', '--parents', '-n', '1', 'HEAD'])
      .trim()
      .split(/\s+/)
    assert.equal(parentTokens.length, 2, 'True fast-forward commit must have exactly 1 parent')
  }
})
