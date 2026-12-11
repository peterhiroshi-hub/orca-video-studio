import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { basename } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const roots = [
  './motion-transitions-core.mjs',
  './bridge-core.mjs',
  './mcp-server.mjs',
  './wave3-bridge-core.mjs',
  './editor/vendor/core-schema.js',
  './worker.ts'
].map((entry) => new URL(entry, import.meta.url).href)

// Node 22 strips the worker's types. The hook only mirrors Orca's extensionless
// imports and checks the actual transitive ESM graph as Node links it.
const loader = `
  import assert from 'node:assert/strict'
  import { isBuiltin } from 'node:module'
  import { basename, extname } from 'node:path'
  import { fileURLToPath } from 'node:url'

  const forbidden = new Set([
    'workbench-ui.js', 'workbench-components.js', 'react-vendor.js', 'anime-vendor.js', 'ovs-engines.js'
  ])
  const entryUrls = new Set(${JSON.stringify(roots)})
  let entryParent

  export function initialize(data) {
    entryParent = data.entryParent
  }

  export async function resolve(specifier, context, nextResolve) {
    if (isBuiltin(specifier)) return nextResolve(specifier, context)
    assert.ok(
      specifier.startsWith('./') || specifier.startsWith('../') ||
        (context.parentURL === entryParent && entryUrls.has(specifier)),
      'Unaudited runtime import ' + specifier + ' in ' + context.parentURL
    )
    let resolved
    try {
      resolved = await nextResolve(specifier, context)
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || extname(specifier)) throw error
      resolved = await nextResolve(specifier + '.ts', context)
    }
    assert.ok(!forbidden.has(basename(fileURLToPath(resolved.url))), 'Worker imports ' + resolved.url)
    return resolved
  }
`
const loaderUrl = `data:text/javascript,${encodeURIComponent(loader)}`

function runHeadless(source) {
  const result = spawnSync(process.execPath, [
    '--experimental-strip-types',
    '--disable-warning=ExperimentalWarning',
    '--input-type=module',
    '--eval', `
      import assert from 'node:assert/strict'
      import { register } from 'node:module'
      register(${JSON.stringify(loaderUrl)}, { parentURL: import.meta.url, data: { entryParent: import.meta.url } })
      globalThis.window = {}
      ${source}
    `
  ], { encoding: 'utf8', timeout: 15_000 })
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stderr, '')
}

test('worker and MCP modules boot with window and no document', async (t) => {
  for (const root of roots) {
    await t.test(basename(fileURLToPath(root)), () => {
      runHeadless(`
        assert.equal(globalThis.document, undefined)
        const entry = await import(${JSON.stringify(root)})
        if (${JSON.stringify(root)}.endsWith('/worker.ts')) {
          const handlers = new Map()
          entry.default({
            panels: { handle: (name, handler) => handlers.set(name, handler) },
            commands: { register() {} },
            storage: { get: async () => null, set: async () => {} },
            settings: { get: async () => ({ enableLiveBridge: false }) }
          })
          const state = await handlers.get('studio.get_state')()
          assert.equal(state.bridge.mode, 'standalone')
        }
      `)
    })
  }
})

test('Worker/MCP runtime imports exclude browser bundles and never read document during evaluation', () => {
  runHeadless(`
    Object.defineProperty(globalThis, 'document', {
      get() { throw new Error('Unexpected document access during module evaluation') }
    })
    for (const root of ${JSON.stringify(roots)}) await import(root)
  `)
})

test('vendored unbound freeform chat records one user message and honest system guidance', async () => {
  const { WorkbenchStore } = await import('./editor/vendor/workbench-ui.js')
  const store = new WorkbenchStore()
  const before = store.getSnapshot()
  const content = 'Could we warm the opening shot?'
  const turn = store.dispatchCollaborationRoomTurn({ content })
  assert.equal(turn.ok, true)
  assert.equal(turn.userMessage.content, content)
  assert.deepEqual(turn.routedToBotIds, [])
  assert.equal(turn.replyMessage.senderType, 'system')
  assert.match(turn.replyMessage.content, /尚未绑定真实 Orca 团队，消息未发送.*导入已有团队/)
  assert.ok(!turn.replyMessage.content.includes(content))
  assert.equal(turn.replyMessage.turnTrace, undefined)
  const after = store.getSnapshot()
  assert.deepEqual(after.project.collaborationRoom.messages, [turn.userMessage, turn.replyMessage])
  assert.deepEqual(after.project.pendingBotPatches ?? [], before.project.pendingBotPatches ?? [])
  assert.deepEqual(after.project.pendingTimelineProposals ?? [], before.project.pendingTimelineProposals ?? [])
  assert.deepEqual(after.botProposals, before.botProposals)
})
