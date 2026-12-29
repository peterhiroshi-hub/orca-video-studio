// Item #1375 Plugin Parity, permissionMode 5-Mode Enum Sync & Dual-TMPDIR Vendor Sync Tests.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  ACTIVE_STUDIO_SESSION_FILENAME,
  readActiveStudioSessionPointer,
  syncActiveSessionFromState,
  validateActiveSessionPointer,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import {
  EXECUTION_PERMISSION_MODES,
  buildActiveSessionPointerFromState
} from './wave3-bridge-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = 'ed967c764e8e4a45d6723b9d19cd4bd5d0ba6ec4'
const STRICT_512K_BYTES = 512_000

const EXPECTED_FIVE_MODES = [
  'ask_before_generating',
  'generate_without_asking',
  'auto_execute',
  'plan_only',
  'auto_within_budget'
]

const EXPECTED_SYNCED_SHA256 = {
  'src/wave3-bridge-core.mjs': '56352ea024ec05a54233f9a226d6b9bd06a02623e5d1a5ca71ef9d31797bad0c',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/mcp-server.mjs': '294049fce557087573c4e08bdc6fb67353381f16f7dac5e7a4158db5a38aa928',
  'src/aesthetic-mcp-core.mjs': 'b8aab4e5d1e0b4fcd5501ee62e1e2335ed8fc0fef5533aa0a16c1771b5729a25',
  'skills/ovs-cinematic-taste/SKILL.md': 'c3f1ef58f9acd6e132fa9b0bc2bb2841412e8fb5326298ee35e3e68dd8d06ec2',
  'skills/ovs-studio-operator/references/media-library.md':
    '33d0e3a9f522e68d16dd031eba3e8291f7c22c586f729a512ac260ae68d31bf6'
}

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

function extractModuleBlock(dtsSource, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dtsSource.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1375 (1): EXECUTION_PERMISSION_MODES exposes all 5 canonical modes in wave3-bridge-core and vendor-types.d.ts', () => {
  assert.equal(EXECUTION_PERMISSION_MODES.length, 5)
  assert.deepEqual([...EXECUTION_PERMISSION_MODES], EXPECTED_FIVE_MODES)

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const mode of EXPECTED_FIVE_MODES) {
    assert.ok(dts.includes(`'${mode}'`), `vendor-types.d.ts must include ExecutionPermissionMode '${mode}'`)
  }
})

test('Item #1375 (2): dual-carrier-runtime accepts all 5 permissionMode values in active-studio-session.json with 0 .bak quarantine files', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1375-perm-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  for (const mode of EXPECTED_FIVE_MODES) {
    const stateDir = path.join(tempRoot, `state-${mode}`)
    fs.mkdirSync(stateDir, { recursive: true })

    const pointer = buildActiveSessionPointerFromState(
      {
        revision: 7,
        permissionMode: mode,
        collaborationRoom: {
          defaultResponderBotId: 'director-bot',
          linkedStudioBots: ['director-bot']
        }
      },
      {
        activeProjectPath: '/tmp/project.ovs.json',
        carrier: 'desktop_app',
        nowIso: '2026-12-29T04:00:00.000Z'
      }
    )
    assert.equal(pointer.permissionMode, mode)
    assert.ok(validateActiveSessionPointer(pointer), `validateActiveSessionPointer must accept '${mode}'`)

    // Persist directly to active-studio-session.json and read back via dual-carrier-runtime
    const writeRes = writeActiveStudioSessionPointer(pointer, {
      stateDir,
      separateLiveProjectPointer: true
    })
    assert.equal(path.basename(writeRes.filePath), ACTIVE_STUDIO_SESSION_FILENAME)
    assert.equal(writeRes.pointer.permissionMode, mode)

    const readSeparate = readActiveStudioSessionPointer({
      stateDir,
      separateLiveProjectPointer: true
    })
    assert.equal(readSeparate?.permissionMode, mode)

    const readCombined = readActiveStudioSessionPointer({ stateDir })
    assert.equal(readCombined?.permissionMode, mode)

    // Also test syncActiveSessionFromState round-trip for each mode
    const syncRes = syncActiveSessionFromState(
      { revision: 8, permissionMode: mode },
      {
        stateDir,
        carrier: 'desktop_app',
        separateLiveProjectPointer: true,
        nowIso: '2026-12-29T04:01:00.000Z'
      }
    )
    assert.equal(syncRes.pointer.permissionMode, mode)
    assert.equal(
      readActiveStudioSessionPointer({ stateDir, separateLiveProjectPointer: true })?.permissionMode,
      mode
    )

    const files = fs.readdirSync(stateDir)
    const bakFiles = files.filter((name) => name.endsWith('.bak'))
    assert.deepEqual(bakFiles, [], `Mode '${mode}' must create 0 .bak quarantine files, got ${JSON.stringify(bakFiles)}`)
  }
})

test('Item #1375 (3): unknown/prototype/non-string permissionMode values remain safely rejected', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1375-invalid-perm-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const invalidModes = ['invalid_mode', '__proto__', 'constructor', 'toString', '', 42, null, undefined, {}, []]

  for (const [idx, badMode] of invalidModes.entries()) {
    const fallbackPointer = buildActiveSessionPointerFromState(
      { revision: 1, permissionMode: badMode },
      { nowIso: '2026-12-29T04:00:00.000Z' }
    )
    assert.equal(
      fallbackPointer.permissionMode,
      'ask_before_generating',
      `buildActiveSessionPointerFromState must fall back safely for invalid mode #${idx}`
    )

    const rawCandidate = {
      schemaVersion: 1,
      activeProjectPath: '/tmp/project.ovs.json',
      activeProjectRevision: 1,
      carrier: 'desktop_app',
      defaultResponderBotId: null,
      linkedStudioBots: [],
      permissionMode: badMode,
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-29T04:00:00.000Z'
    }

    assert.equal(
      validateActiveSessionPointer(rawCandidate),
      null,
      `validateActiveSessionPointer must reject invalid mode #${idx}`
    )
    assert.throws(
      () => writeActiveStudioSessionPointer(rawCandidate, { stateDir: path.join(tempRoot, `w-${idx}`), separateLiveProjectPointer: true }),
      /Invalid ActiveStudioSessionPointer payload/
    )

    // When a malformed permissionMode is written directly on disk, read quarantines it cleanly to .bak and returns null
    const stateDir = path.join(tempRoot, `disk-${idx}`)
    fs.mkdirSync(stateDir, { recursive: true })
    const filePath = path.join(stateDir, ACTIVE_STUDIO_SESSION_FILENAME)
    fs.writeFileSync(filePath, JSON.stringify(rawCandidate, null, 2), 'utf8')
    const loaded = readActiveStudioSessionPointer({ stateDir, separateLiveProjectPointer: true })
    assert.equal(loaded, null)
    const files = fs.readdirSync(stateDir)
    assert.ok(files.includes(`${ACTIVE_STUDIO_SESSION_FILENAME}.bak`))
  }
})

test('Item #1375 (4): 6/6 Core SHA-256 parity, 11/11 vendor chunks < 512,000 B pinned to ed967c76, and 0 ghost exports / 0 duplicates', () => {
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SYNCED_SHA256)) {
    assert.equal(sha256File(path.join(REPO_ROOT, relPath)), expectedSha, `SHA-256 mismatch for ${relPath}`)
  }

  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(workbenchUiBundle.VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < STRICT_512K_BYTES, `${file} (${buf.length} B) must be < ${STRICT_512K_BYTES} B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const [specifier, bundle] of [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.deepEqual(
      valueExports.filter((name) => !(name in bundle)),
      [],
      `Ghost value exports in ${specifier}`
    )
    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.equal(new Set(allDecls).size, allDecls.length, `Duplicate declarations in ${specifier}`)
  }
})

function installSvgTestDom() {
  const prev = new Map()
  const externalNetworkCalls = []

  class MiniEvent {
    constructor(type, init = {}) {
      this.type = type
      this.bubbles = Boolean(init.bubbles)
      this.cancelable = Boolean(init.cancelable)
      this.defaultPrevented = false
      this.key = init.key ?? ''
      this.target = null
      this.currentTarget = null
    }
    preventDefault() {
      if (this.cancelable) this.defaultPrevented = true
    }
    stopPropagation() {}
  }

  class MiniEventTarget {
    constructor() {
      this._listeners = new Map()
    }
    addEventListener(type, fn) {
      if (typeof fn !== 'function') return
      const list = this._listeners.get(type) ?? []
      if (!list.includes(fn)) list.push(fn)
      this._listeners.set(type, list)
    }
    removeEventListener(type, fn) {
      const list = this._listeners.get(type)
      if (!list) return
      const idx = list.indexOf(fn)
      if (idx >= 0) list.splice(idx, 1)
    }
    dispatchEvent(evt) {
      evt.target ??= this
      evt.currentTarget = this
      for (const fn of [...(this._listeners.get(evt.type) ?? [])]) fn.call(this, evt)
      return !evt.defaultPrevented
    }
  }

  class MiniNode extends MiniEventTarget {
    constructor(nodeType, nodeName) {
      super()
      this.nodeType = nodeType
      this.nodeName = nodeName
      this.parentNode = null
      this.childNodes = []
      this.ownerDocument = null
    }
    get firstChild() {
      return this.childNodes[0] ?? null
    }
    get nextSibling() {
      if (!this.parentNode) return null
      const idx = this.parentNode.childNodes.indexOf(this)
      return idx >= 0 ? this.parentNode.childNodes[idx + 1] ?? null : null
    }
    appendChild(child) {
      if (child.nodeType === 11) {
        for (const sub of [...child.childNodes]) this.appendChild(sub)
        return child
      }
      if (child.parentNode) child.parentNode.removeChild(child)
      child.parentNode = this
      this.childNodes.push(child)
      return child
    }
    insertBefore(child, ref) {
      if (!ref) return this.appendChild(child)
      if (child.nodeType === 11) {
        for (const sub of [...child.childNodes]) this.insertBefore(sub, ref)
        return child
      }
      if (child.parentNode) child.parentNode.removeChild(child)
      const idx = this.childNodes.indexOf(ref)
      child.parentNode = this
      if (idx >= 0) this.childNodes.splice(idx, 0, child)
      else this.childNodes.push(child)
      return child
    }
    removeChild(child) {
      const idx = this.childNodes.indexOf(child)
      if (idx >= 0) {
        this.childNodes.splice(idx, 1)
        child.parentNode = null
      }
      return child
    }
    get textContent() {
      return this.childNodes.map((c) => c.textContent).join('')
    }
    set textContent(val) {
      this.childNodes = val ? [new MiniText(String(val), this.ownerDocument)] : []
    }
  }

  class MiniText extends MiniNode {
    constructor(text, doc = null) {
      super(3, '#text')
      this.nodeValue = String(text)
      this.ownerDocument = doc
    }
    get textContent() {
      return this.nodeValue
    }
    set textContent(val) {
      this.nodeValue = String(val)
    }
  }

  class MiniComment extends MiniNode {
    constructor(text, doc = null) {
      super(8, '#comment')
      this.nodeValue = String(text)
      this.ownerDocument = doc
    }
    get textContent() {
      return ''
    }
  }

  class MiniFragment extends MiniNode {
    constructor(doc = null) {
      super(11, '#document-fragment')
      this.ownerDocument = doc
    }
  }

  class MiniElement extends MiniNode {
    constructor(tagName, namespaceURI = 'http://www.w3.org/1999/xhtml') {
      super(1, String(tagName))
      this.tagName = String(tagName)
      this.namespaceURI = namespaceURI
      this._attrs = new Map()
      const styles = new Map()
      this.style = {
        setProperty: (k, v) => styles.set(String(k), String(v)),
        getPropertyValue: (k) => styles.get(String(k)) ?? '',
        removeProperty: (k) => styles.delete(String(k))
      }
      this.dataset = {}
      this.classList = {
        add: () => {},
        remove: () => {},
        contains: () => false
      }
    }
    get children() {
      return this.childNodes.filter((c) => c.nodeType === 1)
    }
    get options() {
      return this.querySelectorAll('option')
    }
    get value() {
      return this._value ?? ''
    }
    set value(v) {
      this._value = v == null ? '' : String(v)
      this._attrs.set('value', this._value)
    }
    get checked() {
      return Boolean(this._checked)
    }
    set checked(v) {
      this._checked = Boolean(v)
    }
    get id() {
      return this.getAttribute('id') ?? ''
    }
    set id(v) {
      this.setAttribute('id', String(v))
    }
    get className() {
      return this.getAttribute('class') ?? ''
    }
    set className(v) {
      this.setAttribute('class', String(v))
    }
    setAttribute(name, value) {
      this._attrs.set(String(name), String(value))
    }
    setAttributeNS(_ns, name, value) {
      this.setAttribute(name, value)
    }
    getAttribute(name) {
      return this._attrs.get(String(name)) ?? null
    }
    removeAttribute(name) {
      this._attrs.delete(String(name))
    }
    hasAttribute(name) {
      return this._attrs.has(String(name))
    }
    contains(other) {
      let cur = other
      while (cur) {
        if (cur === this) return true
        cur = cur.parentNode
      }
      return false
    }
    focus() {}
    blur() {}
    getContext() {
      return null
    }
    getBoundingClientRect() {
      return { x: 0, y: 0, top: 0, left: 0, right: 1280, bottom: 800, width: 1280, height: 800 }
    }
    querySelectorAll(selector) {
      const out = []
      const visit = (node) => {
        for (const child of node.childNodes) {
          if (child.nodeType === 1) {
            if (matchesSimpleSelector(child, selector)) out.push(child)
            visit(child)
          }
        }
      }
      visit(this)
      return out
    }
    querySelector(selector) {
      return this.querySelectorAll(selector)[0] ?? null
    }
  }

  class MiniIFrameElement extends MiniElement {}
  class MiniShadowRoot extends MiniNode {}
  class MiniSVGElement extends MiniElement {}
  class MiniSVGSVGElement extends MiniSVGElement {}

  function matchesSimpleSelector(el, selector) {
    if (selector.startsWith('#')) return el.id === selector.slice(1)
    if (selector.startsWith('[data-testid="')) {
      const val = selector.slice('[data-testid="'.length, -2)
      return el.getAttribute('data-testid') === val
    }
    return el.tagName.toLowerCase() === selector.toLowerCase()
  }

  class MiniDocument extends MiniNode {
    constructor() {
      super(9, '#document')
      this.ownerDocument = this
      this.documentElement = new MiniElement('html')
      this.documentElement.ownerDocument = this
      this.head = new MiniElement('head')
      this.head.ownerDocument = this
      this.body = new MiniElement('body')
      this.body.ownerDocument = this
      this.documentElement.appendChild(this.head)
      this.documentElement.appendChild(this.body)
      this.appendChild(this.documentElement)
      this.activeElement = this.body
      this.visibilityState = 'visible'
    }
    createElement(tag) {
      const el = new MiniElement(tag, 'http://www.w3.org/1999/xhtml')
      el.ownerDocument = this
      return el
    }
    createElementNS(ns, tag) {
      const el =
        ns === 'http://www.w3.org/2000/svg' && String(tag).toLowerCase() === 'svg'
          ? new MiniSVGSVGElement(tag, ns)
          : ns === 'http://www.w3.org/2000/svg'
            ? new MiniSVGElement(tag, ns)
            : new MiniElement(tag, ns)
      el.ownerDocument = this
      return el
    }
    createTextNode(text) {
      return new MiniText(text, this)
    }
    createComment(text) {
      return new MiniComment(text, this)
    }
    createDocumentFragment() {
      return new MiniFragment(this)
    }
    querySelector(selector) {
      return this.documentElement.querySelector(selector)
    }
    querySelectorAll(selector) {
      return this.documentElement.querySelectorAll(selector)
    }
    getElementById(id) {
      return this.documentElement.querySelector(`#${id}`)
    }
  }

  const document = new MiniDocument()
  const win = new MiniEventTarget()
  win.document = document
  win.window = win
  win.self = win
  win.innerWidth = 1280
  win.innerHeight = 800
  win.location = { href: 'ovs-offline://custom-editor', protocol: 'ovs-offline:', origin: 'null' }
  win.navigator = { userAgent: 'node-svg-test', clipboard: { writeText: async () => {} } }
  win.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} }
  win.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  win.getComputedStyle = () => ({ getPropertyValue: () => '' })
  win.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0)
  win.cancelAnimationFrame = (id) => clearTimeout(id)
  document.defaultView = win

  const trackedFetch = async (url) => {
    externalNetworkCalls.push(String(url))
    throw new Error(`External fetch blocked: ${url}`)
  }

  const bindings = {
    window: win,
    self: win,
    document,
    localStorage: win.localStorage,
    Event: MiniEvent,
    CustomEvent: MiniEvent,
    MouseEvent: MiniEvent,
    PointerEvent: MiniEvent,
    KeyboardEvent: MiniEvent,
    Node: MiniNode,
    Element: MiniElement,
    HTMLElement: MiniElement,
    HTMLIFrameElement: MiniIFrameElement,
    HTMLInputElement: MiniElement,
    HTMLSelectElement: MiniElement,
    HTMLTextAreaElement: MiniElement,
    HTMLOptionElement: MiniElement,
    HTMLCanvasElement: MiniElement,
    SVGElement: MiniSVGElement,
    SVGSVGElement: MiniSVGSVGElement,
    ShadowRoot: MiniShadowRoot,
    DocumentFragment: MiniFragment,
    Text: MiniText,
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
    requestAnimationFrame: win.requestAnimationFrame,
    cancelAnimationFrame: win.cancelAnimationFrame,
    getComputedStyle: win.getComputedStyle,
    fetch: trackedFetch
  }
  Object.assign(win, bindings)

  for (const [k, v] of Object.entries(bindings)) {
    prev.set(k, Object.getOwnPropertyDescriptor(globalThis, k))
    Object.defineProperty(globalThis, k, { configurable: true, writable: true, value: v })
  }

  return {
    document,
    SVGSVGElement: MiniSVGSVGElement,
    externalNetworkCalls,
    cleanup() {
      for (const [k, desc] of prev.entries()) {
        if (desc) Object.defineProperty(globalThis, k, desc)
        else delete globalThis[k]
      }
    }
  }
}

test('Item #1375 (5): PLG-P1-01 & PLG-P2-01 preserve W3C XML namespaces and bare protocol checks with 0 external URLs and valid JS syntax', () => {
  const vendorFiles = fs.readdirSync(VENDOR_DIR).sort()
  const jsFiles = vendorFiles.filter((file) => file.endsWith('.js'))
  assert.ok(jsFiles.length >= 9, `Expected >= 9 vendored .js files, got ${jsFiles.length}`)

  for (const file of jsFiles) {
    execFileSync(process.execPath, ['--check', path.join(VENDOR_DIR, file)], { stdio: 'pipe' })
  }

  for (const file of vendorFiles) {
    const content = fs.readFileSync(path.join(VENDOR_DIR, file), 'utf8')
    const externalHits = content.match(/https?:\/\/(?!127\.0\.0\.1|localhost)[^\s"'`)]+/gi) ?? []
    assert.deepEqual(externalHits, [], `${file} must have 0 external URL hits, got ${JSON.stringify(externalHits)}`)
  }

  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  const expectedNamespaces = [
    'www.w3.org/2000/svg',
    'www.w3.org/1999/xhtml',
    'www.w3.org/1998/Math/MathML',
    'www.w3.org/1999/xlink',
    'www.w3.org/XML/1998/namespace'
  ]
  for (const nsPath of expectedNamespaces) {
    assert.equal(
      reactVendor.includes(`ovs-offline://${nsPath}`),
      false,
      `react-vendor.js must not rewrite W3C namespace ${nsPath} to ovs-offline://`
    )
    assert.equal(
      reactVendor.includes(`("http:"+"//${nsPath}")`),
      true,
      `react-vendor.js must preserve W3C namespace expression ("http:"+"//${nsPath}")`
    )
  }

  const workbenchUi = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const workbenchComponents = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  assert.equal(workbenchUi.includes('startsWith("ovs-offline://")'), false)
  assert.equal(workbenchUi.includes('("https:"+"//")'), true)
  assert.equal(workbenchUi.includes('("http:"+"//")'), true)
  assert.equal(workbenchComponents.includes(': "ovs-offline://"'), false)
  assert.equal(workbenchComponents.includes('("https:"+"//")'), true)

  // Verify runtime behavior of isLocalMediaSourceUri inside WorkbenchStore.sanitizeProjectForSave
  const baseProject = workbenchUiBundle.createInitialProject({ id: 'proj_1375_r2', name: 'R2 Protocol Check', fps: 24 })
  const httpsPlaybackUrl = `ovs-media://local/${'a'.repeat(48)}`
  const httpPlaybackUrl = `ovs-media://local/${'b'.repeat(48)}`
  const localPlaybackUrl = `ovs-media://local/${'c'.repeat(48)}`
  const projectWithMedia = {
    ...baseProject,
    collaborationRoom: {
      ...baseProject.collaborationRoom,
      messages: [
        {
          messageId: 'msg_1',
          senderId: 'director-bot',
          senderName: 'Director',
          senderRole: 'director',
          text: 'Check media',
          createdAtIso: '2026-12-29T05:00:00.000Z',
          turnTrace: {
            state: 'done',
            intermediateMedia: [
              {
                sourceUriOrPath: 'https://cdn.example.com/remote.mp4',
                playbackUrl: httpsPlaybackUrl,
                authorized: true,
                kind: 'video'
              },
              {
                sourceUriOrPath: 'http://127.0.0.1:9000/loopback.mp4',
                playbackUrl: httpPlaybackUrl,
                authorized: true,
                kind: 'video'
              },
              {
                sourceUriOrPath: '/Users/mahao/Movies/local-clip.mp4',
                playbackUrl: localPlaybackUrl,
                authorized: true,
                kind: 'video'
              }
            ]
          }
        }
      ]
    }
  }
  const store = new workbenchUiBundle.WorkbenchStore(projectWithMedia)
  const sanitized = store.sanitizeProjectForSave(projectWithMedia)
  const items = sanitized.collaborationRoom.messages[0].turnTrace.intermediateMedia
  assert.equal(items[0].playbackUrl, httpsPlaybackUrl)
  assert.equal(items[0].authorized, true)
  assert.equal(items[1].playbackUrl, httpPlaybackUrl)
  assert.equal(items[1].authorized, true)
  assert.equal('playbackUrl' in items[2], false)
  assert.equal(items[2].authorized, false)
})

test('Item #1375 (6): PLG-P1-01 mounted <AkinaBrandEmblemSvg /> creates genuine SVGSVGElement (18x18, linearGradient#ovs-tb-ring, 0 external requests)', async () => {
  const dom = installSvgTestDom()
  let mounted = null
  try {
    const container = dom.document.createElement('div')
    container.id = 'ovs-workbench-root'
    dom.document.body.appendChild(container)

    const store = new workbenchUiBundle.WorkbenchStore(
      workbenchUiBundle.createInitialProject({ id: 'proj_1375_svg', name: 'Akina SVG Check', fps: 24 })
    )
    mounted = workbenchUiBundle.mountWorkbenchUi(container, {
      store,
      carrierMode: 'orca-plugin',
      initialLocale: 'zh-CN',
      initialTheme: 'dark'
    })

    const deadline = Date.now() + 5000
    let ringGrad = null
    while (Date.now() < deadline) {
      ringGrad = dom.document.getElementById('ovs-tb-ring')
      if (ringGrad) break
      await new Promise((resolve) => setTimeout(resolve, 15))
    }

    assert.ok(ringGrad, 'Expected linearGradient#ovs-tb-ring inside mounted TopBar brand SVG')
    assert.equal(ringGrad.namespaceURI, 'http://www.w3.org/2000/svg')

    const svgEl = ringGrad.parentNode?.parentNode
    assert.ok(svgEl, 'Expected parent <svg> element for linearGradient#ovs-tb-ring')
    assert.equal(svgEl instanceof dom.SVGSVGElement, true, 'AkinaBrandEmblemSvg must be an SVGSVGElement')
    assert.equal(svgEl.namespaceURI, 'http://www.w3.org/2000/svg')
    assert.equal(svgEl.getAttribute('width'), '18')
    assert.equal(svgEl.getAttribute('height'), '18')
    assert.deepEqual(dom.externalNetworkCalls, [])
  } finally {
    if (mounted?.unmount) mounted.unmount()
    dom.cleanup()
  }
})
