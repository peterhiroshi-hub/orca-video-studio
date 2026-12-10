import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { isBuiltin } from 'node:module'
import { basename, extname } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const roots = [
  './motion-transitions-core.mjs',
  './bridge-core.mjs',
  './mcp-server.mjs',
  './wave3-bridge-core.mjs',
  './worker.ts'
].map((entry) => new URL(entry, import.meta.url).href)

// Node 20 does not load the plugin's TypeScript or extensionless imports natively.
// Transpile TypeScript only; leave the shipped JavaScript and ESM graph intact.
const loader = `
  import { readFile } from 'node:fs/promises'
  import ts from ${JSON.stringify(import.meta.resolve('typescript'))}

  export async function resolve(specifier, context, nextResolve) {
    try {
      return await nextResolve(specifier, context)
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !specifier.startsWith('.') ||
          /\\.[a-z]+$/i.test(specifier)) throw error
      return nextResolve(specifier + '.ts', context)
    }
  }

  export async function load(url, context, nextLoad) {
    if (!url.endsWith('.ts')) return nextLoad(url, context)
    const source = ts.transpileModule(await readFile(new URL(url), 'utf8'), {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
    }).outputText
    return { source, format: 'module', shortCircuit: true }
  }
`
const loaderUrl = `data:text/javascript,${encodeURIComponent(loader)}`

test('worker and MCP modules boot with window and no document', async (t) => {
  for (const root of roots) {
    await t.test(basename(fileURLToPath(root)), () => {
      const result = spawnSync(process.execPath, ['--input-type=module', '--eval', `
        import assert from 'node:assert/strict'
        import { register } from 'node:module'

        register(${JSON.stringify(loaderUrl)}, import.meta.url)
        globalThis.window = {}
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
      `], { encoding: 'utf8', timeout: 15_000 })
      assertCleanBoot(result)
    })
  }
})

function assertCleanBoot(result) {
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stderr, '')
}

test('the transitive Worker/MCP runtime graph excludes browser bundles', () => {
  const forbidden = new Set([
    'workbench-ui.js', 'workbench-components.js', 'react-vendor.js', 'anime-vendor.js'
  ])
  const visited = new Set()
  function visit(url) {
    if (visited.has(url)) return
    visited.add(url)
    assert.ok(!forbidden.has(basename(fileURLToPath(url))), `Worker imports ${url}`)
    let source = readFileSync(new URL(url), 'utf8')
    if (url.endsWith('.ts')) {
      source = ts.transpileModule(source, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
      }).outputText
    }
    for (const { fileName: specifier } of ts.preProcessFile(source, true, true).importedFiles) {
      if (isBuiltin(specifier)) continue
      assert.ok(specifier.startsWith('.'), `Unaudited runtime import ${specifier} in ${url}`)
      visit(new URL(extname(specifier) ? specifier : `${specifier}.ts`, url).href)
    }
  }
  roots.forEach(visit)
})

test('Worker/MCP module evaluation never reads the document global', () => {
  assertCleanBoot(spawnSync(process.execPath, ['--input-type=module', '--eval', `
    import { register } from 'node:module'
    register(${JSON.stringify(loaderUrl)}, import.meta.url)
    globalThis.window = {}
    Object.defineProperty(globalThis, 'document', {
      get() { throw new Error('Unexpected document access during module evaluation') }
    })
    for (const root of ${JSON.stringify(roots)}) await import(root)
  `], { encoding: 'utf8', timeout: 15_000 }))
})
