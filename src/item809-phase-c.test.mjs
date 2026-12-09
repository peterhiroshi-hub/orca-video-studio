import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDefaultTrialProject } from './bridge-core.mjs'

const server = fileURLToPath(new URL('./mcp-server.mjs', import.meta.url))
const templateIds = [
  'formula_derivation',
  'vector_coordinate_transform',
  'architecture_data_flow',
  'algorithm_matrix_steps'
]
const builtinEngine = 'builtin_offline_math_explainer'
const call = (name, args) => ({ method: 'tools/call', params: { name, arguments: args } })

function rpcInput(calls) {
  return calls.map((payload, id) => JSON.stringify({ jsonrpc: '2.0', id, ...payload })).join('\n') + '\n'
}

function rpcResults(stdout) {
  return stdout.trim().split('\n').map((line) => {
    const response = JSON.parse(line)
    assert.equal(response.error, undefined, line)
    return response.result
  })
}

test('Phase C MCP discovery, bounded probe, declarative proposals and cross-CWD workspace state', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-phase-c-'))
  try {
    const workspace = path.join(root, 'workspace')
    const cwd = path.join(root, 'unrelated')
    const stateFile = path.join(workspace, '.ovs', 'studio-state.json')
    fs.mkdirSync(path.dirname(stateFile), { recursive: true })
    fs.mkdirSync(cwd)
    const state = createDefaultTrialProject()
    const track = state.tracks.find((item) => item.clips.length)
    const clipId = track.clips[0].clipId
    const args = { clipId, expectedRevision: state.revision, templateId: templateIds[0] }
    const apply = (overrides) => call('ovs_apply_math_explainer', { ...args, ...overrides })
    const run = (binaryPath, calls, workdir = cwd) => {
      const env = { ...process.env, OVS_WORKSPACE_ROOT: workspace,
        OVS_ENABLE_LIVE_BRIDGE: '0', OVS_MANIM_BINARY: binaryPath }
      delete env.OVS_STATE_FILE
      const result = spawnSync(process.execPath, [server], {
        cwd: workdir, env, encoding: 'utf8', timeout: 10_000,
        input: rpcInput(calls)
      })
      assert.ifError(result.error)
      assert.equal(result.status, 0, result.stderr)
      return rpcResults(result.stdout).map((entry) => entry.structuredContent ?? entry)
    }

    fs.writeFileSync(stateFile, JSON.stringify(state))
    const absent = path.join(root, 'absent-manim')
    const [probe, list, fallback] = run(absent, [
      call('ovs_probe_manim_connector'),
      call('ovs_list_math_explainer_templates'),
      apply({ params: { equations: ['x = \\sqrt{4}'] } })
    ])
    assert.equal(probe.available, false)
    assert.equal(probe.healthy, false)
    assert.equal(probe.silentBuiltinFallback, true)
    assert.match(probe.reason, /not found/i)
    assert.deepEqual(list.templates.map((t) => t.id), templateIds)
    assert.ok(list.templates.every((t) => t.title && t.titleEn && t.description && t.descriptionEn))
    assert.equal(list.costRouting.estimatedCostUsd, 0)
    assert.equal(fallback.committed, false)
    assert.equal(fallback.costRouting.engine, 'builtin_offline_math_explainer')
    assert.deepEqual(fallback.proposal.mathExplainer.equations, ['x = \\sqrt{4}'])
    const [shared] = run(absent, [call('ovs_get_state')], workspace)
    assert.equal(shared.pendingMotionProposals[0].proposalId, fallback.proposalId)
    assert.equal(shared.tracks[0].clips[0].mathExplainer, undefined)
    assert.equal(fs.existsSync(path.join(cwd, '.ovs')), false)

    const invalid = [
      null, [], { durationSec: 0 }, { nodes: [{ id: 'abc', label: 'Node', extra: true }] },
      ...['__import__', 'exec(', 'eval(', 'os.system', 'subprocess', '\\write18',
        '\\input', '\\include', '\\openin', '\\openout', '\\catcode', '\\immediate'
      ].map((text) => ({ nodes: [{ id: 'node', label: text }] })),
      ...['__proto__', 'constructor', 'prototype'].map((key) =>
        JSON.parse(`{"edges":[{"from":"a","to":"b","${key}":{}}]}`))
    ]
    const failures = run(absent, [
      ...invalid.map((params) => apply({ params })),
      apply({ expectedRevision: state.revision + 1 })
    ])
    for (const error of failures.slice(0, -1)) {
      assert.equal(error.statusCode, 400)
      assert.equal(error.code, 'INVALID_SCHEMA')
    }
    assert.equal(failures.at(-1).statusCode, 409)
    assert.equal(failures.at(-1).code, 'REVISION_CONFLICT')

    track.locked = true
    fs.writeFileSync(stateFile, JSON.stringify(state))
    const [locked] = run(absent, [apply({})])
    assert.equal(locked.statusCode, 423)
    assert.equal(locked.code, 'TRACK_LOCKED')
    track.locked = false
    fs.writeFileSync(stateFile, JSON.stringify(state))

    // Node's own executable responds immediately to the same --version probe on every test host.
    const [healthy, readyProposal, optedOut] = run(process.execPath, [
      call('ovs_probe_manim_connector'),
      apply({}),
      apply({ params: { preferManim: false } })
    ])
    assert.equal(healthy.healthy, true, healthy.reason)
    assert.equal(healthy.version, process.versions.node)
    for (const entry of [probe, fallback, healthy, readyProposal, optedOut]) {
      assert.equal(entry.probeReady, [healthy, readyProposal, optedOut].includes(entry))
      assert.equal(entry.renderEngine, builtinEngine)
      assert.equal(entry.actualRenderEngine, null)
    }
    assert.equal(healthy.upgradedFromBuiltin, false)
    for (const proposal of [fallback, readyProposal, optedOut]) {
      assert.equal(proposal.costRouting.engine, builtinEngine)
      assert.equal(proposal.costRouting.upgradedFromBuiltin, false)
      assert.equal(proposal.costRouting.estimatedCostUsd, 0)
    }

    const [invalidOverride] = run(absent, [call('ovs_probe_manim_connector', { binaryPath: process.execPath })])
    assert.equal(invalidOverride.code, 'INVALID_SCHEMA')
    const stub = path.join(root, 'unresponsive-manim')
    fs.writeFileSync(stub, '#!/bin/sh\nwhile :; do :; done\n', { mode: 0o700 })
    const [timedOut] = run(stub, [call('ovs_probe_manim_connector')])
    assert.equal(timedOut.healthy, false)
    assert.equal(timedOut.silentBuiltinFallback, true)
    assert.match(timedOut.reason, /timed out/)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

for (const name of ['ovs_probe_manim_connector', 'ovs_list_math_explainer_templates']) {
  test(`${name} rejects explicit non-object arguments but accepts omitted arguments`, () => {
    const invalidArgs = [null, [], false, 'text', 1]
    const result = spawnSync(process.execPath, [server], {
      env: { ...process.env, OVS_ENABLE_LIVE_BRIDGE: '0' },
      encoding: 'utf8', timeout: 10_000,
      input: rpcInput([...invalidArgs.map((args) => call(name, args)), call(name)])
    })
    assert.ifError(result.error)
    assert.equal(result.status, 0, result.stderr)
    const responses = rpcResults(result.stdout)
    for (const response of responses.slice(0, -1)) {
      assert.equal(response.isError, true)
      assert.equal(response.structuredContent.statusCode, 400)
      assert.equal(response.structuredContent.code, 'INVALID_SCHEMA')
    }
    assert.equal(responses.at(-1).isError, false)
  })
}

test('Phase C motion MCP writes honor live revision 5 and leave standalone revision 1 untouched', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-phase-c-live-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const stateFile = path.join(root, 'studio-state.json')
  const local = { ...createDefaultTrialProject(), revision: 1 }
  const live = { ...local, revision: 5 }
  const localBytes = JSON.stringify(local)
  fs.writeFileSync(stateFile, localBytes)

  // Mirror the pinned Core's state endpoint and lack of motion write routes.
  const requests = []
  let reachable = true
  const bridge = http.createServer((req, res) => {
    requests.push(`${req.method} ${req.url}`)
    if (!reachable) {
      req.socket.destroy()
      return
    }
    res.setHeader('content-type', 'application/json')
    if (req.method === 'GET' && req.url === '/api/bridge/v1/state') {
      res.end(JSON.stringify(live))
    } else {
      res.writeHead(404).end(JSON.stringify({ ok: false }))
    }
  })
  bridge.listen(0, '127.0.0.1')
  t.after(() => new Promise((resolve) => bridge.close(resolve)))
  await once(bridge, 'listening')

  const track = live.tracks.find((entry) => entry.clips.length)
  const clipId = track.clips[0].clipId
  const writes = {
    ovs_apply_math_explainer: { templateId: 'formula_derivation' },
    ovs_apply_transition: { edge: 'in', clear: true },
    ovs_apply_motion_graphic: { clear: true },
    ovs_apply_ae_template: { templateId: 'ae_test' },
    ovs_apply_3d_motion: { clear: true },
    ovs_apply_programmatic_motion: { clear: true }
  }
  const run = async (...calls) => {
    const child = spawn(process.execPath, [server], {
      env: {
        ...process.env,
        OVS_ENABLE_LIVE_BRIDGE: '1',
        OVS_WORKBENCH_URL: `http://127.0.0.1:${bridge.address().port}`,
        OVS_STATE_FILE: stateFile,
        OVS_MANIM_BINARY: path.join(root, 'absent-manim')
      },
      timeout: 10_000
    })
    const exit = once(child, 'close')
    let stdout = ''
    let stderr = ''
    child.stdout.setEncoding('utf8').on('data', (chunk) => { stdout += chunk })
    child.stderr.setEncoding('utf8').on('data', (chunk) => { stderr += chunk })
    child.stdin.end(rpcInput(calls))
    assert.equal((await exit)[0], 0, stderr)
    return rpcResults(stdout)
  }

  const [{ structuredContent: before }, { tools }] = await run(
    call('ovs_get_state'), { method: 'tools/list' }
  )
  assert.equal(before.revision, 5)
  const motionWrites = tools.map(({ name }) => name).filter((name) =>
    /^ovs_apply_(?:transition|.*motion.*|ae_template|math_explainer)$/.test(name)
  )
  assert.deepEqual(motionWrites.sort(), Object.keys(writes).sort())

  for (const name of motionWrites) {
    await t.test(name, async () => {
      const args = { clipId, ...writes[name] }
      const [stale, current, { structuredContent: after }] = await run(
        call(name, { ...args, expectedRevision: local.revision }),
        call(name, { ...args, expectedRevision: before.revision }),
        call('ovs_get_state')
      )
      assert.equal(fs.readFileSync(stateFile, 'utf8'), localBytes)
      assert.equal(after.revision, before.revision)
      assert.deepEqual(after.pendingMotionProposals, before.pendingMotionProposals)
      assert.equal(stale.isError, true)
      assert.equal(stale.structuredContent.statusCode, 409)
      assert.equal(stale.structuredContent.code, 'REVISION_CONFLICT')
      assert.equal(stale.structuredContent.currentRevision, 5)
      assert.equal(current.isError, true)
      assert.equal(current.structuredContent.statusCode, 501)
      assert.equal(current.structuredContent.code, 'LIVE_BRIDGE_CAPABILITY_UNAVAILABLE')
      assert.equal(current.structuredContent.currentRevision, 5)
    })
  }
  assert.ok(requests.every((request) => request === 'GET /api/bridge/v1/state'))
  reachable = false
  const [unreachable] = await run(call('ovs_apply_math_explainer', {
    clipId, ...writes.ovs_apply_math_explainer, expectedRevision: local.revision
  }))
  assert.equal(unreachable.isError, true)
  assert.equal(unreachable.structuredContent.statusCode, 503)
  assert.equal(unreachable.structuredContent.code, 'LIVE_BRIDGE_UNAVAILABLE')
  assert.equal(fs.readFileSync(stateFile, 'utf8'), localBytes)
})
