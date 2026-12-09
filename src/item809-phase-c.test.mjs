import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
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
    const call = (name, args = {}) => ({ method: 'tools/call', params: { name, arguments: args } })
    const apply = (overrides) => call('ovs_apply_math_explainer', { ...args, ...overrides })
    const run = (binaryPath, calls, workdir = cwd) => {
      const env = { ...process.env, OVS_WORKSPACE_ROOT: workspace,
        OVS_ENABLE_LIVE_BRIDGE: '0', OVS_MANIM_BINARY: binaryPath }
      delete env.OVS_STATE_FILE
      const result = spawnSync(process.execPath, [server], {
        cwd: workdir, env, encoding: 'utf8', timeout: 10_000,
        input: calls.map((payload, id) => JSON.stringify({ jsonrpc: '2.0', id, ...payload })).join('\n') + '\n'
      })
      assert.ifError(result.error)
      assert.equal(result.status, 0, result.stderr)
      return result.stdout.trim().split('\n').map((line) => {
        const response = JSON.parse(line)
        assert.equal(response.error, undefined, line)
        return response.result.structuredContent ?? response.result
      })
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

    const stub = path.join(root, 'Manim test binary')
    fs.writeFileSync(stub, '#!/bin/sh\n[ "$#" = 1 ] && [ "$1" = --version ] || exit 1\nprintf "Manim Community v0.19.0\\n"\n', { mode: 0o700 })
    const [healthy, upgraded, optedOut] = run(stub, [
      call('ovs_probe_manim_connector'),
      apply({}),
      apply({ params: { preferManim: false } })
    ])
    assert.equal(healthy.healthy, true)
    assert.equal(healthy.version, '0.19.0')
    assert.equal(healthy.upgradedFromBuiltin, true)
    assert.equal(upgraded.costRouting.engine, 'manim_python_renderer')
    assert.equal(upgraded.costRouting.estimatedCostUsd, 0)
    assert.equal(optedOut.costRouting.engine, 'builtin_offline_math_explainer')

    const [invalidOverride] = run(absent, [call('ovs_probe_manim_connector', { binaryPath: stub })])
    assert.equal(invalidOverride.code, 'INVALID_SCHEMA')
    fs.writeFileSync(stub, '#!/bin/sh\nwhile :; do :; done\n')
    const [timedOut] = run(stub, [call('ovs_probe_manim_connector')])
    assert.equal(timedOut.healthy, false)
    assert.equal(timedOut.silentBuiltinFallback, true)
    assert.match(timedOut.reason, /timed out/)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})
