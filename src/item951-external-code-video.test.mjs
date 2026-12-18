import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDefaultTrialProject } from './bridge-core.mjs'
import { resolveMotionProposalState } from './motion-transitions-core.mjs'
import { applyApprovedMotionProposalToProjectFileAtomic } from './dual-carrier-runtime.mjs'
import { createInitialProject, ProjectDocumentSchema, validateProjectInvariants } from './editor/vendor/workbench-ui.js'
import { findForbiddenVendorPackage } from '../scripts/offline-vendor-license.mjs'

const server = fileURLToPath(new URL('./mcp-server.mjs', import.meta.url))
const probeTool = 'ovs_probe_external_video_engines'
const importTool = 'ovs_import_rendered_clip'
const pin = '8fed5c9cb8cbece4d5cfc84595b89a2c93aaeecc'

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-951-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const workspace = path.join(root, 'workspace')
  const skills = path.join(root, 'skills')
  const bin = path.join(root, 'bin')
  const home = path.join(root, 'home')
  const tmp = path.join(root, 'tmp')
  for (const dir of [workspace, skills, bin, home, tmp]) fs.mkdirSync(dir)
  const stateFile = path.join(workspace, 'state.json')
  const state = createDefaultTrialProject()
  fs.writeFileSync(stateFile, JSON.stringify(state))
  const env = {
    HOME: home, TMPDIR: tmp, PATH: process.env.PATH,
    OVS_ENABLE_LIVE_BRIDGE: '0', OVS_WORKSPACE_ROOT: workspace,
    OVS_STATE_FILE: stateFile, OVS_MANIM_BINARY: path.join(root, 'missing-manim'),
    OVS_EXTERNAL_SKILL_DIRS: skills
  }
  const rpc = (method, params, extraEnv = {}) => {
    const input = JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) + '\n'
    const response = JSON.parse(execFileSync(process.execPath, [server], {
      input, cwd: root, env: { ...env, ...extraEnv }, encoding: 'utf8', timeout: 12_000
    }))
    assert.equal(response.error, undefined, JSON.stringify(response))
    return response.result.structuredContent ?? response.result
  }
  const call = (name, args, extraEnv) => rpc('tools/call', { name, arguments: args }, extraEnv)
  const render = (output) => execFileSync('ffmpeg', [
    '-nostdin', '-v', 'error', '-f', 'lavfi', '-i', 'color=s=64x48:r=24:d=0.5',
    '-f', 'lavfi', '-i', 'sine=duration=0.5', '-c:v', 'mpeg4', '-c:a', 'aac', output
  ], { env, timeout: 15_000 })
  return { root, workspace, skills, bin, stateFile, state, env, rpc, call, render }
}

for (const localRevision of [4, 1]) {
  test(`Item #951: live revision is authoritative when local revision is ${localRevision}`, async (t) => {
    const { root, env, workspace, state, stateFile, render } = fixture(t)
    const liveState = { ...state, projectId: 'proj_ovs_promo_01', revision: 1 }
    const localBytes = Buffer.from(JSON.stringify({ ...liveState, revision: localRevision }))
    fs.writeFileSync(stateFile, localBytes)
    render(path.join(workspace, 'render.mp4'))
    const requests = []
    const bridge = http.createServer((req, res) => {
      requests.push(`${req.method} ${req.url}`)
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(liveState))
    })
    await new Promise((resolve) => bridge.listen(0, '127.0.0.1', resolve))
    t.after(() => bridge.close())
    const workbenchUrl = `http://127.0.0.1:${bridge.address().port}`
    const callLive = (name, args, extraEnv = {}) => new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [server], {
        cwd: root,
        env: { ...env, OVS_ENABLE_LIVE_BRIDGE: '1', OVS_WORKBENCH_URL: workbenchUrl, ...extraEnv },
        timeout: 12_000
      })
      let output = ''
      child.stdout.setEncoding('utf8').on('data', (chunk) => { output += chunk })
      child.on('error', reject)
      child.on('close', (code) => {
        try {
          assert.equal(code, 0)
          const response = JSON.parse(output)
          assert.equal(response.error, undefined, output)
          resolve(response.result.structuredContent)
        } catch (error) { reject(error) }
      })
      child.stdin.end(JSON.stringify({
        jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args }
      }) + '\n')
    })

    assert.equal((await callLive('ovs_get_state', {})).revision, 1)
    const args = { filePath: 'render.mp4', engineId: 'external' }
    for (const [expectedRevision, statusCode, code] of [
      [1, 501, 'LIVE_BRIDGE_CAPABILITY_UNAVAILABLE'], [0, 409, 'REVISION_CONFLICT']
    ]) {
      const result = await callLive(importTool, { ...args, expectedRevision })
      assert.equal(result.statusCode, statusCode, JSON.stringify(result))
      assert.equal(result.code, code)
      assert.deepEqual(fs.readFileSync(stateFile), localBytes)
      assert.equal(result.currentRevision, 1, JSON.stringify(result))
      assert.match(result.messageZh, /\p{Script=Han}/u)
    }
    const cold = await callLive(importTool, { ...args, expectedRevision: 1 }, { OVS_STATE_FILE: '' })
    assert.equal(cold.statusCode, 501)
    assert.equal(fs.existsSync(path.join(workspace, '.ovs')), false)
    assert.deepEqual(requests, Array(4).fill('GET /api/bridge/v1/state'))
  })
}

test('Item #951: cold fallback rejects stale and invalid imports without creating .ovs', (t) => {
  const { workspace, call, render } = fixture(t)
  const args = { filePath: 'render.mp4', engineId: 'external', expectedRevision: 0 }
  const cold = (overrides) => call(importTool, { ...args, ...overrides }, { OVS_STATE_FILE: '' })
  assert.equal(cold({}).code, 'REVISION_CONFLICT')
  assert.equal(fs.existsSync(path.join(workspace, '.ovs')), false)
  assert.equal(cold({ engineId: 'unknown' }).code, 'INVALID_SCHEMA')
  assert.equal(fs.existsSync(path.join(workspace, '.ovs')), false)
  render(path.join(workspace, 'render.mp4'))
  assert.equal(cold({ expectedRevision: 1 }).ok, true)
  assert.equal(fs.existsSync(path.join(workspace, '.ovs', 'studio-state.json')), true)
})

test('Item #951: read-only discovery uses trusted skill files and an isolated executable PATH', (t) => {
  const { root, skills, bin, rpc, call, stateFile } = fixture(t)
  const before = fs.readFileSync(stateFile, 'utf8')
  const names = rpc('tools/list').tools.map((tool) => tool.name)
  assert.equal(new Set(names).size, 39)
  assert.ok(names.includes(probeTool) && names.includes(importTool))
  const probe = (args = {}) => call(probeTool, args, { PATH: `.:${bin}` })
  const [emptyHyperFrames, emptyRemotion] = probe().engines
  assert.equal(emptyHyperFrames.license, 'Apache-2.0')
  assert.match(emptyRemotion.license, /(?:BYO|Source-Available)/)
  assert.ok([emptyHyperFrames, emptyRemotion].every((engine) => !engine.ready && !engine.skillInstalled))
  fs.mkdirSync(path.join(skills, 'hyperframe'))
  fs.writeFileSync(path.join(skills, 'hyperframe', 'SKILL.md'), '# HyperFrames')
  fs.mkdirSync(path.join(skills, 'remotion'))
  const outside = path.join(root, 'outside.md')
  fs.writeFileSync(outside, 'outside')
  const skill = path.join(skills, 'remotion', 'SKILL.md')
  fs.symlinkSync(outside, skill)
  fs.writeFileSync(path.join(bin, 'remotion'), '#!/bin/sh\n[ "$#" -eq 1 ] && [ "$1" = "--version" ]\n', { mode: 0o755 })
  const [hyperframes, symlinked] = probe().engines
  assert.equal(hyperframes.skillInstalled, true)
  assert.equal(hyperframes.cliAvailable, false)
  assert.equal(symlinked.skillInstalled, false)
  assert.equal(symlinked.cliAvailable, true)
  assert.equal(symlinked.ready, false)
  fs.unlinkSync(skill)
  fs.writeFileSync(skill, '# Remotion')
  assert.equal(probe().engines[1].ready, true)
  for (const invalid of [null, [], { path: bin }, { applyMode: 'commit' }, { actor: 'intruder' }]) {
    const error = call(probeTool, invalid)
    assert.equal(error.statusCode, 400)
    assert.equal(error.code, 'INVALID_SCHEMA')
  }
  assert.equal(call('ovs_probe_manim_connector').available, false)
  assert.equal(call('ovs_list_math_explainer_templates').templates.length, 4)
  assert.equal(call('ovs_list_math_explainer_templates', { surprise: true }).code, 'INVALID_SCHEMA')
  assert.equal(fs.readFileSync(stateFile, 'utf8'), before)
})

test('Item #951: real MP4/MOV proposals retain verified media through T1 and V1 approval', (t) => {
  const { workspace, stateFile, state, call, render } = fixture(t)
  const v1 = state.tracks.find((track) => track.trackId === 'V1')
  for (const [extension, targetTrack, engineId] of [
    ['mp4', undefined, 'hyperframes'], ['mov', 'V1', 'remotion']
  ]) {
    const filePath = path.join(workspace, `render.${extension}`)
    render(filePath)
    const result = call(importTool, {
      filePath: path.basename(filePath), targetTrack, engineId,
      expectedRevision: state.revision, applyMode: 'propose_only'
    })
    assert.equal(result.ok, true, JSON.stringify(result))
    assert.equal(result.committed, false)
    const { proposal } = result
    assert.equal(proposal.trackId, targetTrack ?? 'T1')
    assert.equal(proposal.mediaRef.uri, fs.realpathSync(filePath))
    assert.deepEqual(proposal.metadata, {
      externalEngineId: engineId, durationSeconds: 0.5, width: 64, height: 48,
      codecName: 'mpeg4', hasAudio: true
    })
    const pending = JSON.parse(fs.readFileSync(stateFile))
    assert.equal(pending.revision, state.revision)
    assert.deepEqual(pending.tracks, state.tracks)
    const approved = resolveMotionProposalState(pending, {
      proposalId: proposal.proposalId, decision: 'approve', expectedRevision: state.revision
    })
    assert.equal(approved.committed, true, JSON.stringify(approved))
    const added = approved.state.tracks.find((track) => track.trackId === proposal.trackId).clips.at(-1)
    assert.deepEqual(added.metadata, proposal.metadata)
    assert.deepEqual(added.mediaRef, proposal.mediaRef)
    const docPath = path.join(workspace, 'project.ovs.json')
    fs.writeFileSync(docPath, JSON.stringify(createInitialProject({ id: state.projectId, fps: 24 })))
    const saved = applyApprovedMotionProposalToProjectFileAtomic(docPath, proposal, {
      workspaceRoot: workspace, nextRevision: state.revision + 1
    })
    assert.equal(saved.updated, true, JSON.stringify(saved))
    const doc = ProjectDocumentSchema.parse(JSON.parse(fs.readFileSync(docPath)))
    assert.ok(validateProjectInvariants(doc).valid)
    const clip = doc.tracks.find((track) => track.kind === (targetTrack ? 'video' : 'take-candidates')).clips.at(-1)
    assert.deepEqual(clip.metadata, proposal.metadata)
    assert.deepEqual(clip.mediaRef, proposal.mediaRef)
    if (!targetTrack) {
      assert.equal(clip.activeTakeId, null)
      assert.equal(clip.takes[0].status, 'candidate')
      assert.deepEqual(clip.takes[0].mediaRef, { ...proposal.mediaRef, metadata: proposal.metadata })
    }
    const bridgeDocPath = path.join(workspace, 'legacy.ovs.json')
    fs.writeFileSync(bridgeDocPath, JSON.stringify(state))
    const legacy = applyApprovedMotionProposalToProjectFileAtomic(bridgeDocPath, proposal, {
      workspaceRoot: workspace, nextRevision: state.revision + 1
    })
    assert.equal(legacy.updated, true, JSON.stringify(legacy))
    assert.deepEqual(JSON.parse(fs.readFileSync(bridgeDocPath)).tracks.find(
      (track) => track.trackId === proposal.trackId
    ).clips.at(-1), added)
    assert.equal(approved.state.tracks[0].clips.length, v1.clips.length + (targetTrack ? 1 : 0))
  }
})

test('Item #951: schema, revision, locks and every unsafe media path fail without any state write', (t) => {
  const { root, workspace, stateFile, state, call, render } = fixture(t)
  const outside = path.join(root, 'outside.mp4')
  render(outside)
  fs.copyFileSync(outside, path.join(workspace, 'valid.mp4'))
  fs.symlinkSync(outside, path.join(workspace, 'linked.mp4'))
  fs.mkdirSync(path.join(root, 'other'))
  fs.copyFileSync(outside, path.join(root, 'other', 'nested.mp4'))
  fs.symlinkSync(path.join(root, 'other'), path.join(workspace, 'redirect'))
  for (const filename of ['-bad.mp4', 'frame_%04d.mp4', 'wild*.mp4', 'wild?.mp4', 'media.txt', 'media.sh']) {
    fs.copyFileSync(outside, path.join(workspace, filename))
  }
  fs.writeFileSync(path.join(workspace, 'corrupt.mp4'), 'not media')
  const before = fs.readFileSync(stateFile, 'utf8')
  const args = { filePath: 'valid.mp4', engineId: 'external', expectedRevision: state.revision }
  const reject = (patch, statusCode, code, extraEnv) => {
    const result = call(importTool, { ...args, ...patch }, extraEnv)
    assert.equal(result.statusCode, statusCode, JSON.stringify(result))
    if (code) assert.equal(result.code, code)
    assert.equal(fs.readFileSync(stateFile, 'utf8'), before)
  }
  reject({ expectedRevision: state.revision + 1 }, 409, 'REVISION_CONFLICT')
  reject({ expectedRevision: 1.5 }, 400, 'INVALID_SCHEMA')
  reject({ engineId: 'unknown' }, 400, 'INVALID_SCHEMA')
  reject({ filePath: 5 }, 400, 'INVALID_SCHEMA')
  reject({ label: null }, 400, 'INVALID_SCHEMA')
  reject({ applyMode: null }, 400, 'INVALID_SCHEMA')
  reject({ unknown: true }, 400, 'INVALID_SCHEMA')
  reject({ applyMode: 'commit' }, 403, 'UNAUTHORIZED_APPLY')
  for (const filePath of ['', 'bad\0.mp4', '-bad.mp4', 'frame_%04d.mp4', 'wild*.mp4', 'wild?.mp4',
    'media.txt', 'media.sh', 'corrupt.mp4', outside, '../outside.mp4', 'linked.mp4', 'redirect/nested.mp4']) {
    reject({ filePath }, 422)
  }
  reject({}, 503, 'FFPROBE_UNAVAILABLE', { PATH: '' })
  fs.unlinkSync(stateFile)
  assert.equal(call(importTool, { ...args, expectedRevision: 999 }).code, 'REVISION_CONFLICT')
  assert.equal(fs.existsSync(stateFile), false)
  state.tracks.find((track) => track.trackId === 'V1').locked = true
  fs.writeFileSync(stateFile, JSON.stringify(state))
  assert.equal(call(importTool, { ...args, targetTrack: 'V1' }).code, 'TRACK_LOCKED')
  assert.equal(fs.readFileSync(stateFile, 'utf8'), JSON.stringify(state))
})

test('Item #951: saved project revision and actual T1 lock also fence a stale sidebar snapshot', (t) => {
  const { workspace, stateFile, state, call, render } = fixture(t)
  const activeProjectPath = path.join(workspace, 'active.ovs.json')
  const active = createInitialProject({ id: state.projectId, fps: 24 })
  active.revision = state.revision + 1
  active.tracks.find((track) => track.kind === 'take-candidates').locked = true
  fs.writeFileSync(activeProjectPath, JSON.stringify(active))
  const before = JSON.stringify({ ...state, activeProjectPath })
  fs.writeFileSync(stateFile, before)
  render(path.join(workspace, 'render.mp4'))
  const args = { filePath: 'render.mp4', engineId: 'external' }
  const stale = call(importTool, { ...args, expectedRevision: state.revision })
  assert.equal(stale.currentRevision, active.revision)
  assert.equal(stale.code, 'REVISION_CONFLICT')
  assert.equal(call(importTool, { ...args, expectedRevision: active.revision }).code, 'TRACK_LOCKED')
  assert.equal(fs.readFileSync(stateFile, 'utf8'), before)
  active.tracks.find((track) => track.kind === 'take-candidates').locked = false
  fs.writeFileSync(activeProjectPath, JSON.stringify(active))
  const proposal = call(importTool, { ...args, expectedRevision: active.revision })
  assert.equal(proposal.ok, true)
  assert.equal(JSON.parse(fs.readFileSync(stateFile)).revision, active.revision)
})

test('Item #951: ten pinned offline chunks, clean dependencies and sandbox settings fallback', () => {
  const vendor = new URL('./editor/vendor/', import.meta.url)
  const provenance = JSON.parse(fs.readFileSync(new URL('provenance.json', vendor)))
  assert.equal(provenance.sourceCommit, pin)
  assert.equal(provenance.pinnedCommit, pin)
  assert.equal(provenance.files.length, 10)
  assert.deepEqual(fs.readdirSync(vendor).filter((name) => name !== 'provenance.json').sort(),
    provenance.files.map(({ file }) => file).sort())
  for (const { file, bytes, sha256 } of provenance.files) {
    const data = fs.readFileSync(new URL(file, vendor))
    assert.equal(data.length, bytes, file)
    assert.ok(bytes < 524_288, file)
    if (file === 'ovs-engines.js') assert.ok(bytes <= 487_330, file)
    assert.equal(createHash('sha256').update(data).digest('hex'), sha256, file)
  }
  const modals = fs.readFileSync(new URL('workbench-modals.js', vendor), 'utf8')
  assert.match(modals, /settings-section-external-engines/)
  assert.match(modals, /external-engines-reprobe-btn/)
  const host = fs.readFileSync(new URL('./editor/host-adapter.ts', import.meta.url), 'utf8')
  assert.doesNotMatch(host, /probeExternalCodeVideoEngines\s*[:(]/)
  const skill = fs.readFileSync(new URL('../skills/ovs-external-code-video/SKILL.md', import.meta.url), 'utf8')
  assert.ok(skill.trimEnd().split('\n').length <= 80)
  for (const file of ['package.json', 'package-lock.json']) {
    assert.equal(findForbiddenVendorPackage(fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), file),
      undefined, file)
  }
})

test('Item #951: vendor license guard allows only exact engine guidance in its schema chunk', () => {
  const allowed = [
    'engineId: "remotion",',
    'displayName: "Remotion (BYO)",',
    'installHintCommand: "npx skills add remotion-dev/skills"'
  ].join('\n')
  assert.equal(findForbiddenVendorPackage(allowed, 'core-schema.js'), undefined)
  const guidance = fs.readFileSync(new URL('./editor/vendor/core-schema.js', import.meta.url), 'utf8')
    .split('\n').find(line => line.includes('真实/HyperFrames') || line.includes('真实录屏/HyperFrames'))
  assert.ok(guidance)
  assert.equal(findForbiddenVendorPackage(guidance, 'core-schema.js'), undefined)
  for (const [text, file] of [
    [guidance, 'workbench-components.js'],
    [`${guidance} import("hyperframes")`, 'core-schema.js'],
    [allowed, 'workbench-components.js'],
    [`${allowed}\nconst leaked = "remotion";`, 'core-schema.js'],
    ['installHintCommand: "npx skills add remotion-dev/other"', 'core-schema.js'],
    ['export{Video}from"@remotion/player";', 'core-schema.js'],
    ['const x = require("gsap/dist/gsap");', 'workbench-components.js'],
    ['/* node_modules/frei0r/index.js */', 'ovs-engines.js'],
    ['{"dependencies":{"local-video":"npm:@remotion/player@4.0.0"}}', 'package.json'],
    ['{"packages":{"node_modules/@remotion/player":{"version":"4.0.0"}}}', 'package-lock.json']
  ]) {
    assert.ok(findForbiddenVendorPackage(text, file), text)
  }
})
