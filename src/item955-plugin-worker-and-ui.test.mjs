import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { isBuiltin } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, extname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const roots = [
  './motion-transitions-core.mjs',
  './bridge-core.mjs',
  './mcp-server.mjs',
  './wave3-bridge-core.mjs',
  './editor/vendor/core-schema.js',
  './worker.ts'
].map((entry) => new URL(entry, import.meta.url).href)

const graphRoots = ['./worker.ts', './mcp-server.mjs'].map(
  entry => fileURLToPath(new URL(entry, import.meta.url))
)
const forbiddenFiles = [
  'workbench-ui.js', 'workbench-components.js', 'workbench-modals.js', 'react-vendor.js', 'anime-vendor.js',
  'workbench-ui-styles.js', 'workbench-ui.css', 'ovs-engines.js'
]

// Node 22 strips the worker's types. The hook only mirrors Orca's extensionless
// imports and checks the actual transitive ESM graph as Node links it.
const loader = `
  import assert from 'node:assert/strict'
  import { isBuiltin } from 'node:module'
  import { basename, extname } from 'node:path'
  import { fileURLToPath } from 'node:url'

  const forbidden = new Set(${JSON.stringify(forbiddenFiles)})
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
          assert.equal(state.projectName, '未命名工程')
          assert.equal(state.selectionAnchor, null)
          assert.deepEqual(state.tracks.flatMap((track) => track.clips), [])
        }
      `)
    })
  }
})

test('@everyone in the plugin room routes once to each active, linked Orca bot', async () => {
  const { sendRoomMessageState } = await import('./wave3-bridge-core.mjs')
  const bots = [
    { botId: 'lead', origin: 'orca_real_bot', linkState: 'linked_ready', signals: { hasVideoStudioMcp: true } },
    { botId: 'review', origin: 'orca_real_bot', linkState: 'linked_ready', signals: { hasVideoStudioMcp: true } },
    { botId: 'away', origin: 'orca_real_bot', linkState: 'linked_ready', signals: { hasVideoStudioMcp: true }, paused: true },
    { botId: 'unbound', origin: 'orca_real_bot', linkState: 'capable_unbound', signals: { hasVideoStudioMcp: true } }
  ]
  const state = { projectId: 'test', collaborationRoom: {
    roomMode: 'orca_linked_group', defaultResponderBotId: 'lead',
    linkedBotIds: ['lead', 'review', 'away'], messages: []
  } }
  const outcome = sendRoomMessageState(state, bots, { content: '@everyone @lead Review the cut.' })
  assert.equal(outcome.ok, true)
  assert.deepEqual(outcome.message.routedToBotIds, ['lead', 'review'])
  assert.equal(outcome.roomState.defaultResponderBotId, 'lead')
})

test('Worker/MCP runtime imports exclude browser bundles and never read document during evaluation', () => {
  runHeadless(`
    Object.defineProperty(globalThis, 'document', {
      get() { throw new Error('Unexpected document access during module evaluation') }
    })
    for (const root of ${JSON.stringify(roots)}) await import(root)
  `)
})

// Tokenize source without evaluating it. Keep literal tokens separate from code,
// including inside ${...} template substitutions, and discard comments.
function sourceTokens(source) {
  const lexeme = /(?<trivia>\s+|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|(?<=^)#![^\r\n]*)|(?<string>'(?:\\[\s\S]|[^'\\\r\n])*'|"(?:\\[\s\S]|[^"\\\r\n])*")|(?<word>[$_\p{ID_Continue}]+)|(?<punct>\?\.|=>|\+\+|--|[\s\S])/uy
  const templateText = /(?:\\[\s\S]|\$(?!\{)|[^\\`$])*/y
  const regexLiteral = /\/(?:\\.|\[(?:\\.|[^\]\\\r\n])*\]|[^/\\[\r\n])+\/[a-z]*/y
  const tokens = []
  let cursor = 0

  function code(inTemplate = false) {
    let braces = 0
    let previous
    let regexAllowed = true
    const controlParens = []
    while (cursor < source.length) {
      lexeme.lastIndex = cursor
      const { groups } = lexeme.exec(source)
      cursor = lexeme.lastIndex
      if (groups.trivia) continue
      let value = groups.word ?? groups.punct
      if (value === '}' && inTemplate && braces === 0) return
      if (value === '{') braces++
      if (value === '}') braces--
      if (value === '(') controlParens.push(/^(?:if|while|for|with|switch|catch)$/.test(previous))

      if (groups.string) {
        tokens.push({ literal: groups.string.slice(1, -1) })
      } else if (value === '`') {
        template()
      } else if (value === '/' && regexAllowed) {
        regexLiteral.lastIndex = cursor - 1
        const match = regexLiteral.exec(source)
        if (match) {
          cursor = regexLiteral.lastIndex
          value = '<regex>'
        }
        tokens.push({ value })
      } else {
        tokens.push({ value })
      }
      regexAllowed = value === ')' ? controlParens.pop() : /^(?:[({\[=,:;!?&|*/%~^<>+-]|=>|return|throw|case|typeof|void|delete|yield|await)$/.test(value)
      previous = value
    }
  }

  function template() {
    let substituted = false
    while (cursor < source.length) {
      templateText.lastIndex = cursor
      const [text] = templateText.exec(source)
      cursor = templateText.lastIndex
      if (source[cursor] === '`') {
        cursor++
        tokens.push(substituted ? { value: '<template>' } : { literal: text, template: true })
        return
      }
      if (!source.startsWith('${', cursor)) return
      substituted = true
      tokens.push({ value: '<template>' })
      cursor += 2
      code(true)
    }
  }

  code()
  return tokens
}

function decodeSpecifier(literal) {
  return literal.replace(/\\(?:u\{([\da-f]+)\}|u([\da-f]{4})|x([\da-f]{2})|(\r\n|[\s\S]))/gi,
    (_, codePoint, unicode, hex, escaped) => {
      if (escaped === undefined) return String.fromCodePoint(Number.parseInt(codePoint ?? unicode ?? hex, 16))
      if (/^(?:\r\n|[\r\n\u2028\u2029])$/.test(escaped)) return ''
      return ({ b: '\b', f: '\f', n: '\n', r: '\r', t: '\t', v: '\v', 0: '\0' })[escaped] ?? escaped
    })
}

function* literalDependencies(source) {
  const tokens = sourceTokens(source)
  const at = index => tokens[index]?.value

  for (let index = 0; index < tokens.length; index++) {
    const keyword = at(index)
    if (keyword !== 'import' && keyword !== 'export' && keyword !== 'require') continue
    if (at(index - 1) === '.' || at(index - 1) === '?.') continue

    let next = index + 1
    let typeOnly = false
    if (at(next) === '(' && keyword !== 'export') {
      const argumentStart = ++next
      while (at(next) === '(') next++
      const argumentEnd = next + 1 + (next - argumentStart)
      let closing = next + 1
      while (closing < argumentEnd && at(closing) === ')') closing++
      if (closing !== argumentEnd || ![')', ','].includes(at(argumentEnd))) continue
    } else {
      if (keyword === 'require' || at(next) === '.') continue
      if (tokens[next]?.literal === undefined || keyword === 'export') {
        typeOnly = at(next) === 'type' && !['from', ','].includes(at(next + 1))
        if (typeOnly) next++
        if (keyword === 'import' && /^[$_\p{ID_Continue}]+$/u.test(at(next) ?? '')) {
          next++
          if (at(next) === ',') next++
        }
        if (at(next) === '{') {
          while (next < tokens.length && at(next) !== '}') next++
          next++
        } else if (at(next) === '*') {
          next += at(next + 1) === 'as' ? 3 : 1
        } else if (keyword === 'export') {
          continue
        }
        if (at(next++) !== 'from') continue
      }
      if (tokens[next]?.template) continue // Template specifiers are only valid in calls.
    }
    const { literal } = tokens[next] ?? {}
    if (literal !== undefined) yield { specifier: decodeSpecifier(literal), typeOnly }
  }
}

const sourceExtensions = ['.ts', '.tsx', '.mts', '.js', '.mjs', '.cjs', '.cts']
const jsSubstitutions = {
  '.js': ['.ts', '.tsx', '.mjs'],
  '.mjs': ['.mts'],
  '.cjs': ['.cts']
}

function assertHeadlessDependencies(entries) {
  const visited = new Set()
  function visit(file) {
    file = realpathSync(file)
    if (visited.has(file)) return
    visited.add(file)
    for (const { specifier, typeOnly } of literalDependencies(readFileSync(file, 'utf8'))) {
      if (isBuiltin(specifier) || (typeOnly && ['orca/worker', 'orca/frame'].includes(specifier))) continue
      const edge = `${specifier} in ${file}`
      assert.ok(!/^(?:react|react-dom|react-test-renderer|scheduler|jsdom)(?:\/|$)/.test(specifier), `Worker/MCP imports ${edge}`)
      assert.match(specifier, /^\.\.?\//, `Unaudited Worker/MCP import ${edge}`)

      const target = fileURLToPath(new URL(specifier, pathToFileURL(file)))
      assert.ok(!forbiddenFiles.includes(basename(target)), `Worker/MCP imports ${edge}`)
      const extension = extname(target)
      const candidates = extension
        ? (jsSubstitutions[extension] ?? []).map(ext => target.slice(0, -extension.length) + ext)
        : [...sourceExtensions.map(ext => target + ext), ...sourceExtensions.map(ext => join(target, `index${ext}`))]
      const isFile = candidate => statSync(candidate, { throwIfNoEntry: false })?.isFile()
      // Node can load the exact path while TypeScript follows an extension
      // substitution. Check both when both exist.
      const resolved = [isFile(target) && target, candidates.find(isFile)].filter(Boolean)
      assert.ok(resolved.length, `Unresolved Worker/MCP import ${edge}`)
      for (const dependency of resolved) {
        assert.ok(!forbiddenFiles.includes(basename(realpathSync(dependency))), `Worker/MCP imports ${edge}`)
        if (sourceExtensions.includes(extname(dependency)) || !extname(dependency)) visit(dependency)
      }
    }
  }
  entries.forEach(visit)
}

test('static Worker/MCP transitive imports exclude browser bundles and packages', () => {
  assertHeadlessDependencies(graphRoots)
})

test('static Worker/MCP scan rejects an uncalled browser import in a transitive module', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ovs-headless-imports-'))
  try {
    const worker = join(dir, 'worker.ts')
    const server = join(dir, 'mcp-server.mjs')
    const motion = join(dir, 'motion-transitions-core.mjs')
    writeFileSync(worker, 'export * from "./bridge-core.js"')
    writeFileSync(server, 'import "./bridge-core.js"')
    writeFileSync(join(dir, 'bridge-core.ts'), `
      import /* real edge */ "./motion-transitions-core.mjs"
      // import("react")
      /* require("react-dom/client") */
      const quoted = 'import("./editor/vendor/anime-vendor.js")'
      const pattern = /require\\("react"\\)/
      const computed = () => import(("./editor/vendor/workbench-ui.js" + suffix))
      const sequence = () => require(("react-dom/client", specifier))
    `)
    writeFileSync(motion, 'export const text = `import("react")`')
    const canonicalMotion = realpathSync(motion)
    assert.doesNotThrow(() => assertHeadlessDependencies([worker, server]))
    for (const [statement, forbidden] of [
      ['export const qaUncalledImport = () => import("./editor/vendor/workbench-ui.js")', 'workbench-ui.js'],
      ['export const qaParenImport = () => import(("./editor/vendor/workbench-ui.js"))', 'workbench-ui.js'],
      ['const load = () => import(((`./editor/vendor/workbench-ui.css`)), options)', 'workbench-ui.css'],
      ["const load = () => require((('react-dom/client')))", 'react-dom/client'],
      ["import styles from './editor/vendor/workbench-ui-styles.js'", 'workbench-ui-styles.js'],
      ["export { default as ui } from './editor/vendor/workbench-components.js'", 'workbench-components.js'],
      ["export * from './editor/vendor/react-vendor.js'", 'react-vendor.js'],
      ['const load = () => import(`./editor/vendor/workbench-ui.css`)', 'workbench-ui.css'],
      ['const label = `${import("./editor/vendor/anime-vendor.js")}`', 'anime-vendor.js'],
      ["const load = () => require('react-dom/client')", 'react-dom/client']
    ]) {
      writeFileSync(motion, statement)
      for (const entry of [worker, server]) {
        assert.throws(() => assertHeadlessDependencies([entry]), {
          message: `Worker/MCP imports ${forbidden.startsWith('react-dom/') ? '' : './editor/vendor/'}${forbidden} in ${canonicalMotion}`
        })
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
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
