// Item #795 Stage 2 (Plugin — AC-7) automated regression suite:
// 1. Verifies 8/8 offline vendor bundle provenance (`9c98864a1f4e934e8644192dacfddc24d6d5630d`),
//    byte-for-byte SHA-256 integrity, < 1 MiB (< 512 KiB budget) per file, zero stray `.d.ts` files,
//    CSS removal of artificial `.aio-viewport-frame` max-width caps, and narrow-viewport toolbar wrapping (`P1-P2`).
// 2. Mounts the real vendored `@ovs/workbench-ui` custom editor bundle (`carrierMode="orca-plugin"`,
//    `embedBotChat=false`) via `mountWorkbenchUi(...)` in a zero-dependency DOM harness and exercises:
//    - `splitter-left-hub` ABSENT (`embedBotChat=false`);
//    - `splitter-timeline-height` PRESENT and functional (pointer drag + clamp + dblclick reset);
//    - `splitter-right-drawer` PRESENT when Pro Inspector opens and functional (reversed pointer drag);
//    - `preview-expand-toggle`, `preview-zoom-in-btn`, `preview-zoom-out-btn`, `preview-zoom-select`,
//      `preview-zoom-fit-btn`, `Escape` restore;
//    - `timeline-expand-toggle`, `timeline-zoom-slider` (`0.25`–`8.0`), `timeline-zoom-in-btn`,
//      `timeline-zoom-out-btn`, `timeline-zoom-fit-btn`, and `timeline-track-height-control`
//      (`compact` 38px / `standard` 52px / `wide` 74px).
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { WORKBENCH_UI_CSS } from './editor/vendor/workbench-ui-styles.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const EXPECTED_CORE_SHA = '8a637f23408fb2835ff134ffcc2b028fd93ed80c'

/**
 * Deterministic bounded polling helper (P1-P1): replaces fixed short sleeps so React 18
 * concurrent commits & pointer/resize handlers never flake under parallel test contention.
 */
async function waitForCondition(
  predicate,
  { timeoutMs = 2500, intervalMs = 10, description = 'condition', diagnose } = {}
) {
  const deadline = Date.now() + timeoutMs
  let lastError = null
  while (true) {
    try {
      const result = predicate()
      if (result) return result
      lastError = null
    } catch (err) {
      lastError = err
    }
    if (Date.now() >= deadline) {
      const diag = typeof diagnose === 'function' ? ` | actual: ${diagnose()}` : ''
      const errMsg = lastError
        ? ` | lastError: ${lastError instanceof Error ? lastError.message : String(lastError)}`
        : ''
      throw new assert.AssertionError({
        message: `Timed out after ${timeoutMs}ms waiting for ${description}${diag}${errMsg}`
      })
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs))
  }
}

function createMinimalDomHarness({ innerWidth = 1280, innerHeight = 800 } = {}) {
  const storageMap = new Map()
  const localStorage = {
    getItem(k) {
      return storageMap.has(String(k)) ? storageMap.get(String(k)) : null
    },
    setItem(k, v) {
      storageMap.set(String(k), String(v))
    },
    removeItem(k) {
      storageMap.delete(String(k))
    },
    clear() {
      storageMap.clear()
    },
    key(i) {
      return Array.from(storageMap.keys())[i] ?? null
    },
    get length() {
      return storageMap.size
    }
  }

  class MiniEvent {
    constructor(type, init = {}) {
      this.type = String(type)
      this.bubbles = Boolean(init.bubbles)
      this.cancelable = Boolean(init.cancelable)
      this.composed = Boolean(init.composed)
      this.defaultPrevented = false
      this.cancelBubble = false
      this.immediatePropagationStopped = false
      this.target = null
      this.currentTarget = null
      this.eventPhase = 0
      this.timeStamp = Date.now()
      this.isTrusted = true
      for (const [k, v] of Object.entries(init)) {
        if (!(k in this)) this[k] = v
      }
    }
    preventDefault() {
      if (this.cancelable) this.defaultPrevented = true
    }
    stopPropagation() {
      this.cancelBubble = true
    }
    stopImmediatePropagation() {
      this.cancelBubble = true
      this.immediatePropagationStopped = true
    }
  }

  class MiniEventTarget {
    constructor() {
      this._listeners = new Map()
    }
    addEventListener(type, listener, options) {
      if (typeof listener !== 'function' && !(listener && typeof listener.handleEvent === 'function')) return
      const capture = typeof options === 'boolean' ? options : Boolean(options?.capture)
      const list = this._listeners.get(type) ?? []
      if (!list.some((item) => item.listener === listener && item.capture === capture)) {
        list.push({ listener, capture })
        this._listeners.set(type, list)
      }
    }
    removeEventListener(type, listener, options) {
      const capture = typeof options === 'boolean' ? options : Boolean(options?.capture)
      const list = this._listeners.get(type)
      if (!list) return
      const next = list.filter((item) => !(item.listener === listener && item.capture === capture))
      if (next.length === 0) this._listeners.delete(type)
      else this._listeners.set(type, next)
    }
    _invokeListeners(event, capture) {
      const list = this._listeners.get(event.type)
      if (!list || list.length === 0) return
      for (const item of [...list]) {
        if (item.capture !== capture) continue
        if (event.immediatePropagationStopped) break
        event.currentTarget = this
        if (typeof item.listener === 'function') item.listener.call(this, event)
        else item.listener.handleEvent(event)
      }
    }
    dispatchEvent(event) {
      event.target = this
      const path = []
      let curr = this
      while (curr) {
        path.push(curr)
        if (curr === document) {
          path.push(win)
          break
        }
        curr = curr.parentNode ?? (curr === win ? null : null)
      }
      // Capture phase (outermost -> target parent)
      event.eventPhase = 1
      for (let i = path.length - 1; i >= 1; i -= 1) {
        if (event.cancelBubble) break
        path[i]._invokeListeners(event, true)
      }
      // Target phase
      if (!event.cancelBubble) {
        event.eventPhase = 2
        this._invokeListeners(event, true)
        this._invokeListeners(event, false)
      }
      // Bubble phase
      if (event.bubbles && !event.cancelBubble) {
        event.eventPhase = 3
        for (let i = 1; i < path.length; i -= 0, i += 1) {
          if (event.cancelBubble) break
          path[i]._invokeListeners(event, false)
        }
      }
      event.currentTarget = null
      event.eventPhase = 0
      return !event.defaultPrevented
    }
  }

  class MiniStyle {
    constructor() {
      this._props = new Map()
      return new Proxy(this, {
        get(target, prop) {
          if (prop in target) return target[prop]
          if (typeof prop === 'string') {
            return target._props.get(prop) ?? ''
          }
          return undefined
        },
        set(target, prop, value) {
          if (prop in target) {
            target[prop] = value
            return true
          }
          if (typeof prop === 'string') {
            if (value === '' || value === null || value === undefined) target._props.delete(prop)
            else target._props.set(prop, String(value))
            return true
          }
          return false
        }
      })
    }
    setProperty(name, value) {
      if (value === '' || value === null || value === undefined) this._props.delete(String(name))
      else this._props.set(String(name), String(value))
    }
    getPropertyValue(name) {
      return this._props.get(String(name)) ?? ''
    }
    removeProperty(name) {
      const prev = this._props.get(String(name)) ?? ''
      this._props.delete(String(name))
      return prev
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
    get parentElement() {
      return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null
    }
    get firstChild() {
      return this.childNodes[0] ?? null
    }
    get lastChild() {
      return this.childNodes[this.childNodes.length - 1] ?? null
    }
    get nextSibling() {
      if (!this.parentNode) return null
      const idx = this.parentNode.childNodes.indexOf(this)
      return idx >= 0 ? this.parentNode.childNodes[idx + 1] ?? null : null
    }
    get previousSibling() {
      if (!this.parentNode) return null
      const idx = this.parentNode.childNodes.indexOf(this)
      return idx > 0 ? this.parentNode.childNodes[idx - 1] ?? null : null
    }
    get isConnected() {
      let cur = this
      while (cur) {
        if (cur === document) return true
        cur = cur.parentNode
      }
      return false
    }
    appendChild(child) {
      return this.insertBefore(child, null)
    }
    insertBefore(child, refNode) {
      if (child.nodeType === 11) {
        const items = [...child.childNodes]
        for (const item of items) this.insertBefore(item, refNode)
        return child
      }
      if (child.parentNode) child.parentNode.removeChild(child)
      child.parentNode = this
      if (!child.ownerDocument && this.ownerDocument) child.ownerDocument = this.ownerDocument
      if (!refNode) {
        this.childNodes.push(child)
      } else {
        const idx = this.childNodes.indexOf(refNode)
        if (idx === -1) this.childNodes.push(child)
        else this.childNodes.splice(idx, 0, child)
      }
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
    remove() {
      if (this.parentNode) this.parentNode.removeChild(this)
    }
    contains(other) {
      let cur = other
      while (cur) {
        if (cur === this) return true
        cur = cur.parentNode
      }
      return false
    }
    get textContent() {
      return this.childNodes.map((c) => c.textContent).join('')
    }
    set textContent(val) {
      for (const c of [...this.childNodes]) this.removeChild(c)
      if (val !== null && val !== undefined && String(val) !== '') {
        this.appendChild(document.createTextNode(String(val)))
      }
    }
  }

  class MiniText extends MiniNode {
    constructor(data) {
      super(3, '#text')
      this._data = String(data ?? '')
    }
    get nodeValue() {
      return this._data
    }
    set nodeValue(v) {
      this._data = String(v ?? '')
    }
    get data() {
      return this._data
    }
    set data(v) {
      this._data = String(v ?? '')
    }
    get textContent() {
      return this._data
    }
    set textContent(v) {
      this._data = String(v ?? '')
    }
  }

  class MiniComment extends MiniNode {
    constructor(data) {
      super(8, '#comment')
      this.data = String(data ?? '')
    }
    get textContent() {
      return ''
    }
  }

  class MiniDocumentFragment extends MiniNode {
    constructor() {
      super(11, '#document-fragment')
    }
  }

  const noopCanvasCtx = {
    clearRect() {},
    fillRect() {},
    strokeRect() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    fill() {},
    stroke() {},
    fillText() {},
    measureText: () => ({ width: 0 }),
    save() {},
    restore() {},
    scale() {},
    translate() {},
    clip() {},
    drawImage() {},
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} }),
    createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }),
    putImageData() {},
    setLineDash() {}
  }

  class MiniElement extends MiniNode {
    constructor(tagName, namespaceURI = 'http://www.w3.org/1999/xhtml') {
      super(1, namespaceURI === 'http://www.w3.org/1999/xhtml' ? String(tagName).toUpperCase() : String(tagName))
      this.tagName = this.nodeName
      this.namespaceURI = namespaceURI
      this._attrs = new Map()
      this.style = new MiniStyle()
      this._value = ''
      this._checked = false
      this.tabIndex = -1
      this.disabled = false
      this.clientWidth = innerWidth
      this.clientHeight = innerHeight
      this.scrollWidth = innerWidth
      this.scrollHeight = innerHeight
      this.scrollLeft = 0
      this.scrollTop = 0
      this.dataset = new Proxy(
        {},
        {
          get: (_, prop) => {
            if (typeof prop !== 'string') return undefined
            const attr = `data-${prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`
            return this._attrs.get(attr)
          },
          set: (_, prop, val) => {
            if (typeof prop !== 'string') return false
            const attr = `data-${prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`
            this.setAttribute(attr, String(val))
            return true
          }
        }
      )
      this.classList = {
        add: (...cls) => {
          const cur = new Set(this.className.split(/\s+/).filter(Boolean))
          for (const c of cls) cur.add(c)
          this.className = Array.from(cur).join(' ')
        },
        remove: (...cls) => {
          const cur = new Set(this.className.split(/\s+/).filter(Boolean))
          for (const c of cls) cur.delete(c)
          this.className = Array.from(cur).join(' ')
        },
        contains: (c) => this.className.split(/\s+/).filter(Boolean).includes(c),
        toggle: (c, force) => {
          const has = this.classList.contains(c)
          const shouldAdd = force === undefined ? !has : Boolean(force)
          if (shouldAdd) this.classList.add(c)
          else this.classList.remove(c)
          return shouldAdd
        }
      }
    }
    get children() {
      return this.childNodes.filter((c) => c.nodeType === 1)
    }
    get options() {
      return this.querySelectorAll('option')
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
    get value() {
      return this._value
    }
    set value(v) {
      this._value = v === null || v === undefined ? '' : String(v)
      this._attrs.set('value', this._value)
    }
    get checked() {
      return this._checked
    }
    set checked(v) {
      this._checked = Boolean(v)
    }
    get min() {
      return this.getAttribute('min') ?? ''
    }
    set min(v) {
      this.setAttribute('min', String(v))
    }
    get max() {
      return this.getAttribute('max') ?? ''
    }
    set max(v) {
      this.setAttribute('max', String(v))
    }
    get step() {
      return this.getAttribute('step') ?? ''
    }
    set step(v) {
      this.setAttribute('step', String(v))
    }
    get type() {
      return this.getAttribute('type') ?? ''
    }
    set type(v) {
      this.setAttribute('type', String(v))
    }
    get innerHTML() {
      return this.textContent
    }
    set innerHTML(val) {
      this.textContent = val ? String(val) : ''
    }
    setAttribute(name, value) {
      const k = String(name).toLowerCase()
      const v = String(value)
      this._attrs.set(k, v)
      if (k === 'value') this._value = v
      if (k === 'disabled') this.disabled = true
      if (k === 'tabindex') this.tabIndex = Number(v)
    }
    setAttributeNS(_ns, name, value) {
      this.setAttribute(name, value)
    }
    getAttribute(name) {
      const k = String(name).toLowerCase()
      return this._attrs.has(k) ? this._attrs.get(k) : null
    }
    hasAttribute(name) {
      return this._attrs.has(String(name).toLowerCase())
    }
    removeAttribute(name) {
      const k = String(name).toLowerCase()
      this._attrs.delete(k)
      if (k === 'disabled') this.disabled = false
    }
    focus() {
      document.activeElement = this
      this.dispatchEvent(new MiniEvent('focus', { bubbles: false }))
    }
    blur() {
      if (document.activeElement === this) document.activeElement = document.body
      this.dispatchEvent(new MiniEvent('blur', { bubbles: false }))
    }
    click() {
      this.dispatchEvent(new MiniEvent('click', { bubbles: true, cancelable: true, button: 0 }))
    }
    setPointerCapture() {}
    releasePointerCapture() {}
    hasPointerCapture() {
      return false
    }
    scrollIntoView() {}
    getContext() {
      return noopCanvasCtx
    }
    getBoundingClientRect() {
      return {
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: this.clientWidth || 640,
        bottom: this.clientHeight || 360,
        width: this.clientWidth || 640,
        height: this.clientHeight || 360,
        toJSON: () => ({})
      }
    }
    append(...nodes) {
      for (const n of nodes) {
        this.appendChild(typeof n === 'string' ? document.createTextNode(n) : n)
      }
    }
    matches(selector) {
      const parts = String(selector)
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
      if (parts.length > 1) {
        return parts.some((part) => this.matches(part))
      }
      const s = parts[0] ?? ''
      const testIdMatch = s.match(/^\[data-testid=["']?([^"'\]]+)["']?\]$/)
      if (testIdMatch) return this.getAttribute('data-testid') === testIdMatch[1]
      const attrMatch = s.match(/^\[([a-zA-Z0-9_-]+)(?:=["']?([^"'\]]+)["']?)?\]$/)
      if (attrMatch) {
        if (attrMatch[2] === undefined) return this.hasAttribute(attrMatch[1])
        return this.getAttribute(attrMatch[1]) === attrMatch[2]
      }
      if (s.startsWith('.')) return this.classList.contains(s.slice(1))
      if (s.startsWith('#')) return this.id === s.slice(1)
      return this.tagName.toLowerCase() === s.toLowerCase()
    }
    closest(selector) {
      let cur = this
      while (cur && cur.nodeType === 1) {
        if (cur.matches(selector)) return cur
        cur = cur.parentElement
      }
      return null
    }
    querySelectorAll(selector) {
      const selectors = String(selector)
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
      const out = []
      const visit = (node) => {
        for (const child of node.childNodes) {
          if (child.nodeType === 1) {
            if (selectors.some((sel) => child.matches(sel))) out.push(child)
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
      this.defaultView = null
      this.oninput = null
      this.onchange = null
      this.onwheel = null
      this.onpointerdown = null
    }
    createElement(tag) {
      const el = new MiniElement(tag)
      el.ownerDocument = this
      return el
    }
    createElementNS(ns, tag) {
      const el = new MiniElement(tag, ns)
      el.ownerDocument = this
      return el
    }
    createTextNode(text) {
      const node = new MiniText(text)
      node.ownerDocument = this
      return node
    }
    createComment(text) {
      const node = new MiniComment(text)
      node.ownerDocument = this
      return node
    }
    createDocumentFragment() {
      const frag = new MiniDocumentFragment()
      frag.ownerDocument = this
      return frag
    }
    getElementById(id) {
      return this.documentElement.querySelector(`#${id}`)
    }
    querySelector(selector) {
      return this.documentElement.querySelector(selector)
    }
    querySelectorAll(selector) {
      return this.documentElement.querySelectorAll(selector)
    }
  }

  class MiniIFrameElement extends MiniElement {}
  class MiniShadowRoot extends MiniNode {}

  class MiniWindow extends MiniEventTarget {
    constructor() {
      super()
      this.innerWidth = innerWidth
      this.innerHeight = innerHeight
      this.devicePixelRatio = 1
      this.localStorage = localStorage
      this.Event = MiniEvent
      this.CustomEvent = MiniEvent
      this.MouseEvent = MiniEvent
      this.PointerEvent = MiniEvent
      this.KeyboardEvent = MiniEvent
      this.WheelEvent = MiniEvent
      this.Node = MiniNode
      this.Element = MiniElement
      this.HTMLElement = MiniElement
      this.HTMLIFrameElement = MiniIFrameElement
      this.HTMLInputElement = MiniElement
      this.HTMLSelectElement = MiniElement
      this.HTMLTextAreaElement = MiniElement
      this.HTMLOptionElement = MiniElement
      this.HTMLCanvasElement = MiniElement
      this.SVGElement = MiniElement
      this.ShadowRoot = MiniShadowRoot
      this.DocumentFragment = MiniDocumentFragment
      this.Text = MiniText
      this.navigator = { userAgent: 'node-mini-dom', clipboard: { writeText: async () => {} } }
      this.location = { href: 'ovs-offline://custom-editor', protocol: 'ovs-offline:', origin: 'null' }
      this.matchMedia = () => ({
        matches: false,
        addEventListener() {},
        removeEventListener() {}
      })
      this.getComputedStyle = () => ({
        getPropertyValue: () => ''
      })
      this.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0)
      this.cancelAnimationFrame = (id) => clearTimeout(id)
    }
  }

  class MiniResizeObserver {
    constructor(cb) {
      this._cb = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  const document = new MiniDocument()
  const win = new MiniWindow()
  win.document = document
  win.window = win
  win.self = win
  document.defaultView = win

  const prevGlobals = new Map()
  const bindings = {
    window: win,
    self: win,
    document,
    localStorage,
    Event: MiniEvent,
    CustomEvent: MiniEvent,
    MouseEvent: MiniEvent,
    PointerEvent: MiniEvent,
    KeyboardEvent: MiniEvent,
    WheelEvent: MiniEvent,
    Node: MiniNode,
    Element: MiniElement,
    HTMLElement: MiniElement,
    HTMLIFrameElement: MiniIFrameElement,
    HTMLInputElement: MiniElement,
    HTMLSelectElement: MiniElement,
    HTMLTextAreaElement: MiniElement,
    HTMLOptionElement: MiniElement,
    HTMLCanvasElement: MiniElement,
    SVGElement: MiniElement,
    ShadowRoot: MiniShadowRoot,
    DocumentFragment: MiniDocumentFragment,
    Text: MiniText,
    ResizeObserver: MiniResizeObserver,
    requestAnimationFrame: win.requestAnimationFrame,
    cancelAnimationFrame: win.cancelAnimationFrame,
    getComputedStyle: win.getComputedStyle
  }

  for (const [key, val] of Object.entries(bindings)) {
    prevGlobals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value: val
    })
  }

  return {
    window: win,
    document,
    MiniEvent,
    getByTestId(id) {
      const el = document.querySelector(`[data-testid="${id}"]`)
      assert.ok(el, `Expected element with data-testid="${id}" to be present`)
      return el
    },
    queryByTestId(id) {
      return document.querySelector(`[data-testid="${id}"]`)
    },
    async waitForTestId(id, options = {}) {
      return waitForCondition(() => document.querySelector(`[data-testid="${id}"]`), {
        description: `element [data-testid="${id}"] to mount`,
        diagnose: () => `present=${Boolean(document.querySelector(`[data-testid="${id}"]`))}`,
        ...options
      })
    },
    async waitForTestIdAbsent(id, options = {}) {
      await waitForCondition(() => document.querySelector(`[data-testid="${id}"]`) === null, {
        description: `element [data-testid="${id}"] to unmount`,
        diagnose: () => `present=${Boolean(document.querySelector(`[data-testid="${id}"]`))}`,
        ...options
      })
    },
    cleanup() {
      for (const [key, desc] of prevGlobals.entries()) {
        if (desc) Object.defineProperty(globalThis, key, desc)
        else delete globalThis[key]
      }
    }
  }
}

test('Item #795 AC-7 Vendor Provenance: 9/9 chunks match pinned 8a637f23 SHA-256, < 512 KiB budget, 0 stray .d.ts, max-width caps removed, and narrow-viewport toolbar wrap (P1-P2)', async () => {
  const dom = createMinimalDomHarness({ innerWidth: 1280, innerHeight: 800 })
  try {
    const { VENDOR_PROVENANCE } = await import('./editor/vendor/workbench-ui.js')
    assert.equal(VENDOR_PROVENANCE.coreRepo, 'IcestoneTech/video-studio-core')
    assert.equal(VENDOR_PROVENANCE.coreCommit, EXPECTED_CORE_SHA)
    assert.equal(VENDOR_PROVENANCE.packageName, '@ovs/workbench-ui')

    const prov = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
    assert.equal(prov.pinnedCommit, EXPECTED_CORE_SHA)
    assert.equal(prov.sourceCommit, EXPECTED_CORE_SHA)
    assert.equal(prov.files.length, 9)

    const actualEntries = fs.readdirSync(VENDOR_DIR).sort()
    assert.equal(
      actualEntries.some((f) => f.endsWith('.d.ts')),
      false,
      'src/editor/vendor/ must contain ZERO .d.ts files'
    )

    for (const entry of prov.files) {
      const abs = path.join(VENDOR_DIR, entry.file)
      const buf = fs.readFileSync(abs)
      assert.equal(buf.byteLength, entry.bytes, `Byte size drift in ${entry.file}`)
      assert.ok(buf.byteLength < 1048576, `${entry.file} must stay strictly < 1 MiB`)
      assert.ok(buf.byteLength <= prov.maxChunkBudgetBytes, `${entry.file} must stay <= 512 KiB budget`)
      const digest = crypto.createHash('sha256').update(buf).digest('hex')
      assert.equal(digest, entry.sha256, `SHA-256 drift in ${entry.file}`)
    }

    // Confirm artificial max-width caps on .aio-viewport-frame are removed in vendored CSS
    const frameBlock = WORKBENCH_UI_CSS.match(/\.aio-viewport-frame\s*\{[^}]*\}/)?.[0] ?? ''
    assert.ok(frameBlock.length > 0, 'Expected .aio-viewport-frame CSS rule')
    assert.equal(frameBlock.includes('max-width: 680px'), false)
    const portraitBlock = WORKBENCH_UI_CSS.match(/\.aio-viewport-frame\.aio-aspect-9-16\s*\{[^}]*\}/)?.[0] ?? ''
    assert.equal(portraitBlock.includes('max-width: 240px'), false)
    const squareBlock = WORKBENCH_UI_CSS.match(/\.aio-viewport-frame\.aio-aspect-1-1\s*\{[^}]*\}/)?.[0] ?? ''
    assert.equal(squareBlock.includes('max-width: 380px'), false)

    // P1-P2: Confirm narrow-viewport timeline toolbar & transport bar wrapping rules are present
    const toolbarBlock = WORKBENCH_UI_CSS.match(/\.aio-timeline-toolbar\s*\{[^}]*\}/)?.[0] ?? ''
    assert.ok(toolbarBlock.length > 0, 'Expected .aio-timeline-toolbar CSS rule')
    assert.equal(toolbarBlock.includes('flex-wrap: wrap'), true, '.aio-timeline-toolbar must wrap on narrow viewports')
    assert.equal(toolbarBlock.includes('flex-wrap: nowrap'), false, '.aio-timeline-toolbar must not force nowrap')
    assert.equal(toolbarBlock.includes('overflow: visible'), true, '.aio-timeline-toolbar must not clip controls')

    const toolbarSidesBlock =
      WORKBENCH_UI_CSS.match(/\.aio-timeline-toolbar-left,\s*\.aio-timeline-toolbar-right\s*\{[^}]*\}/)?.[0] ?? ''
    assert.ok(toolbarSidesBlock.length > 0, 'Expected .aio-timeline-toolbar-left/.aio-timeline-toolbar-right CSS rule')
    assert.equal(toolbarSidesBlock.includes('flex-wrap: wrap'), true, 'Timeline toolbar groups must wrap cleanly')

    const transportBlock = WORKBENCH_UI_CSS.match(/\.aio-transport-bar\s*\{[^}]*\}/)?.[0] ?? ''
    assert.ok(transportBlock.length > 0, 'Expected .aio-transport-bar CSS rule')
    assert.equal(transportBlock.includes('flex-wrap: wrap'), true, '.aio-transport-bar must wrap cleanly')
    assert.equal(transportBlock.includes('flex-shrink: 0'), true, '.aio-transport-bar must stay unclipped')
  } finally {
    dom.cleanup()
  }
})

test('Item #795 AC-7 Custom Editor (embedBotChat=false): mounts vendored WorkbenchApp with 0 left splitter, functional timeline & right splitters, preview/timeline zoom & expand, Escape menu/defaultPrevented guard, and track density', async () => {
  const dom = createMinimalDomHarness({ innerWidth: 1280, innerHeight: 800 })
  let mounted = null

  try {
    const {
      ALL_IN_ONE_BANNED_JARGON_TOKENS,
      createInitialProject,
      createStudioHostCapabilities,
      mountWorkbenchUi,
      WorkbenchStore
    } = await import('./editor/vendor/workbench-ui.js')

    const caps = createStudioHostCapabilities('orca-plugin')
    assert.equal(caps.carrierMode, 'orca-plugin')
    assert.equal(caps.embedBotChat, false)
    const container = dom.document.createElement('div')
    container.id = 'ovs-workbench-root'
    dom.document.body.appendChild(container)

    const store = new WorkbenchStore(
      createInitialProject({ id: 'proj_item795_plugin', name: 'Item 795 Plugin Verification', fps: 24 })
    )

    mounted = mountWorkbenchUi(container, {
      store,
      carrierMode: 'orca-plugin',
      initialLocale: 'zh-CN',
      initialProInspectorOpen: false,
      initialTheme: 'dark'
    })

    const root = await dom.waitForTestId('workbench-app-root')
    await waitForCondition(
      () =>
        root.getAttribute('data-resizing') === 'false' &&
        root.getAttribute('data-expanded-zone') === 'none' &&
        root.style.getPropertyValue('--aio-timeline-height') === '260px',
      {
        description: 'initial WorkbenchApp layout state',
        diagnose: () =>
          `resizing=${root.getAttribute('data-resizing')}, expanded=${root.getAttribute('data-expanded-zone')}, timelineHeight=${root.style.getPropertyValue('--aio-timeline-height')}`
      }
    )

    // Default visible view contains ZERO banned engineering jargon tokens
    const defaultVisibleLower = (container.textContent ?? '').toLowerCase()
    for (const token of ALL_IN_ONE_BANNED_JARGON_TOKENS) {
      assert.equal(
        defaultVisibleLower.includes(token.toLowerCase()),
        false,
        `Found banned jargon token in default view: ${token}`
      )
    }

    // 1. embedBotChat=false -> splitter-left-hub MUST BE ABSENT
    assert.equal(dom.queryByTestId('splitter-left-hub'), null, 'splitter-left-hub must be absent when embedBotChat=false')

    // 2. splitter-timeline-height PRESENT & functional (pointer drag up increases height, dblclick resets)
    const timelineSplitter = await dom.waitForTestId('splitter-timeline-height')
    assert.equal(timelineSplitter.getAttribute('role'), 'separator')
    assert.equal(timelineSplitter.getAttribute('aria-orientation'), 'horizontal')
    assert.equal(root.style.getPropertyValue('--aio-timeline-height'), '260px')

    timelineSplitter.dispatchEvent(
      new dom.MiniEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, clientY: 540, pointerId: 1 })
    )
    await waitForCondition(() => root.getAttribute('data-resizing') === 'true', {
      description: 'data-resizing="true" after timeline splitter pointerdown',
      diagnose: () => `data-resizing=${root.getAttribute('data-resizing')}`
    })

    dom.window.dispatchEvent(new dom.MiniEvent('pointermove', { bubbles: true, clientY: 450, pointerId: 1 }))
    await waitForCondition(() => root.style.getPropertyValue('--aio-timeline-height') === '350px', {
      description: '--aio-timeline-height === "350px" after dragging timeline splitter up by 90px',
      diagnose: () => `--aio-timeline-height=${root.style.getPropertyValue('--aio-timeline-height')} (expected 350px)`
    })

    dom.window.dispatchEvent(new dom.MiniEvent('pointerup', { bubbles: true, pointerId: 1 }))
    await waitForCondition(() => root.getAttribute('data-resizing') === 'false', {
      description: 'data-resizing="false" after timeline splitter pointerup',
      diagnose: () => `data-resizing=${root.getAttribute('data-resizing')}`
    })

    timelineSplitter.dispatchEvent(new dom.MiniEvent('dblclick', { bubbles: true, cancelable: true }))
    await waitForCondition(() => root.style.getPropertyValue('--aio-timeline-height') === '260px', {
      description: '--aio-timeline-height reset to "260px" on dblclick',
      diagnose: () => `--aio-timeline-height=${root.style.getPropertyValue('--aio-timeline-height')} (expected 260px)`
    })

    // 3. splitter-right-drawer ABSENT when Pro Inspector closed, PRESENT & functional when opened
    assert.equal(dom.queryByTestId('splitter-right-drawer'), null)
    const proToggle = dom.getByTestId('pro-inspector-toggle')
    proToggle.click()

    const rightSplitter = await dom.waitForTestId('splitter-right-drawer')
    assert.equal(rightSplitter.getAttribute('role'), 'separator')
    assert.equal(rightSplitter.getAttribute('aria-orientation'), 'vertical')
    await waitForCondition(() => root.style.getPropertyValue('--aio-right-drawer-width') === '312px', {
      description: 'initial --aio-right-drawer-width === "312px"',
      diagnose: () => `--aio-right-drawer-width=${root.style.getPropertyValue('--aio-right-drawer-width')}`
    })

    rightSplitter.dispatchEvent(
      new dom.MiniEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, clientX: 968, pointerId: 2 })
    )
    await waitForCondition(() => root.getAttribute('data-resizing') === 'true', {
      description: 'data-resizing="true" after right splitter pointerdown',
      diagnose: () => `data-resizing=${root.getAttribute('data-resizing')}`
    })
    dom.window.dispatchEvent(new dom.MiniEvent('pointermove', { bubbles: true, clientX: 888, pointerId: 2 }))
    await waitForCondition(() => root.style.getPropertyValue('--aio-right-drawer-width') === '392px', {
      description: '--aio-right-drawer-width === "392px" after dragging right splitter left by 80px',
      diagnose: () => `--aio-right-drawer-width=${root.style.getPropertyValue('--aio-right-drawer-width')} (expected 392px)`
    })
    dom.window.dispatchEvent(new dom.MiniEvent('pointerup', { bubbles: true, pointerId: 2 }))
    await waitForCondition(() => root.getAttribute('data-resizing') === 'false', {
      description: 'data-resizing="false" after right splitter pointerup',
      diagnose: () => `data-resizing=${root.getAttribute('data-resizing')}`
    })

    // 4. Preview controls: expand toggle, zoom in/out/select/fit, and P1-C4 Escape guard + restore
    const previewExpand = dom.getByTestId('preview-expand-toggle')
    const previewZoomIn = dom.getByTestId('preview-zoom-in-btn')
    const previewZoomOut = dom.getByTestId('preview-zoom-out-btn')
    const previewZoomSelect = dom.getByTestId('preview-zoom-select')
    const previewZoomFit = dom.getByTestId('preview-zoom-fit-btn')
    const previewFrame = dom.getByTestId('preview-viewport-frame')

    assert.equal(previewFrame.getAttribute('data-preview-zoom-mode'), 'fit')

    // Zoom in & out via buttons + select 200% + Fit reset
    previewZoomIn.click()
    await waitForCondition(
      () =>
        previewFrame.getAttribute('data-preview-zoom-mode') === 'custom' &&
        Number(previewFrame.getAttribute('data-preview-zoom-scale')) > 1,
      {
        description: 'preview zoom-in mode="custom" and scale > 1',
        diagnose: () =>
          `mode=${previewFrame.getAttribute('data-preview-zoom-mode')}, scale=${previewFrame.getAttribute('data-preview-zoom-scale')}`
      }
    )
    const afterZoomIn = Number(previewFrame.getAttribute('data-preview-zoom-scale'))

    previewZoomOut.click()
    await waitForCondition(() => Number(previewFrame.getAttribute('data-preview-zoom-scale')) < afterZoomIn, {
      description: `preview zoom-out scale < ${afterZoomIn}`,
      diagnose: () => `scale=${previewFrame.getAttribute('data-preview-zoom-scale')}`
    })

    previewZoomSelect.value = '2'
    previewZoomSelect.dispatchEvent(new dom.MiniEvent('change', { bubbles: true }))
    await waitForCondition(() => previewFrame.getAttribute('data-preview-zoom-scale') === '2.00', {
      description: 'preview zoom select === "2.00"',
      diagnose: () => `scale=${previewFrame.getAttribute('data-preview-zoom-scale')}`
    })

    previewZoomFit.click()
    await waitForCondition(() => previewFrame.getAttribute('data-preview-zoom-mode') === 'fit', {
      description: 'preview zoom fit reset',
      diagnose: () => `mode=${previewFrame.getAttribute('data-preview-zoom-mode')}`
    })

    // Expand Preview & verify P1-C4 Escape inside role="menu" / defaultPrevented stays expanded
    previewExpand.click()
    await waitForCondition(
      () =>
        root.getAttribute('data-expanded-zone') === 'preview' &&
        dom.queryByTestId('splitter-timeline-height') === null &&
        dom.queryByTestId('splitter-right-drawer') === null,
      {
        description: 'preview expand hides splitters and sets data-expanded-zone="preview"',
        diagnose: () => `expanded=${root.getAttribute('data-expanded-zone')}`
      }
    )

    // P1-C4: defaultPrevented Escape must NOT collapse expanded preview
    const preventedEsc = new dom.MiniEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' })
    preventedEsc.preventDefault()
    dom.window.dispatchEvent(preventedEsc)

    // P1-C4: Escape dispatched from inside role="menu" must NOT collapse expanded preview
    const mockMenu = dom.document.createElement('div')
    mockMenu.setAttribute('role', 'menu')
    const mockMenuItem = dom.document.createElement('button')
    mockMenuItem.setAttribute('role', 'menuitem')
    mockMenu.appendChild(mockMenuItem)
    root.appendChild(mockMenu)
    mockMenuItem.dispatchEvent(new dom.MiniEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))

    // Drive a verifiable React commit (zoom-in) so we prove React processed a full commit cycle while still expanded
    previewZoomIn.click()
    await waitForCondition(() => previewFrame.getAttribute('data-preview-zoom-mode') === 'custom', {
      description: 'commit cycle after guarded Escape events',
      diagnose: () => `mode=${previewFrame.getAttribute('data-preview-zoom-mode')}`
    })
    assert.equal(
      root.getAttribute('data-expanded-zone'),
      'preview',
      'Guarded Escape (defaultPrevented / role="menu") must keep expanded preview active'
    )
    mockMenu.remove()

    // Plain Escape (outside menu/dialog, not defaultPrevented) restores expanded zone
    dom.window.dispatchEvent(new dom.MiniEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))
    await waitForCondition(
      () =>
        root.getAttribute('data-expanded-zone') === 'none' &&
        Boolean(dom.queryByTestId('splitter-timeline-height')),
      {
        description: 'plain Escape restores data-expanded-zone="none" and timeline splitter',
        diagnose: () =>
          `expanded=${root.getAttribute('data-expanded-zone')}, timelineSplitter=${Boolean(dom.queryByTestId('splitter-timeline-height'))}`
      }
    )

    // 5. Timeline controls: all 6 core toolbar controls present, zoom slider (0.25-8.0), zoom in/out/fit, track density (38/52/74px), expand toggle
    const timelineToolbar = dom.document.querySelector('.aio-timeline-toolbar')
    assert.ok(timelineToolbar, 'Expected .aio-timeline-toolbar element')
    const timelineExpand = dom.getByTestId('timeline-expand-toggle')
    const timelineSlider = dom.getByTestId('timeline-zoom-slider')
    const timelineZoomIn = dom.getByTestId('timeline-zoom-in-btn')
    const timelineZoomOut = dom.getByTestId('timeline-zoom-out-btn')
    const timelineZoomFit = dom.getByTestId('timeline-zoom-fit-btn')
    const densityControl = dom.getByTestId('timeline-track-height-control')

    for (const ctrl of [
      densityControl,
      timelineZoomOut,
      timelineSlider,
      timelineZoomIn,
      timelineZoomFit,
      timelineExpand
    ]) {
      assert.equal(
        timelineToolbar.contains(ctrl),
        true,
        `Expected ${ctrl.getAttribute('data-testid')} inside .aio-timeline-toolbar`
      )
    }

    assert.equal(timelineSlider.getAttribute('min'), '0.25')
    assert.equal(timelineSlider.getAttribute('max'), '8')

    timelineZoomIn.click()
    await waitForCondition(() => Number(timelineSlider.value) > 1, {
      description: 'timeline zoom > 1 after zoom-in click',
      diagnose: () => `timelineSlider.value=${timelineSlider.value}`
    })

    // Drive timeline-zoom-slider directly up to 6.0 and then 8.0 (800%) via zoom-in, then down via zoom-out / fit
    const protoValueSetter = Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set
    protoValueSetter.call(timelineSlider, '6')
    timelineSlider.dispatchEvent(new dom.MiniEvent('input', { bubbles: true }))
    timelineSlider.dispatchEvent(new dom.MiniEvent('change', { bubbles: true }))
    await waitForCondition(() => Number(timelineSlider.value) === 6, {
      description: 'timeline zoom slider === 6',
      diagnose: () => `timelineSlider.value=${timelineSlider.value}`
    })

    timelineZoomIn.click()
    await waitForCondition(() => Number(timelineSlider.value) === 8, {
      description: 'timeline zoom slider === 8 after zoom-in',
      diagnose: () => `timelineSlider.value=${timelineSlider.value}`
    })

    timelineZoomOut.click()
    await waitForCondition(() => Number(timelineSlider.value) < 8, {
      description: 'timeline zoom slider < 8 after zoom-out',
      diagnose: () => `timelineSlider.value=${timelineSlider.value}`
    })

    timelineZoomFit.click()
    await waitForCondition(() => Number(timelineSlider.value) === 1, {
      description: 'timeline zoom slider === 1 after fit',
      diagnose: () => `timelineSlider.value=${timelineSlider.value}`
    })

    // Track density: standard 52px -> compact 38px -> wide 74px
    assert.equal(root.style.getPropertyValue('--aio-track-row-height'), '52px')
    dom.getByTestId('timeline-track-density-compact').click()
    await waitForCondition(() => root.style.getPropertyValue('--aio-track-row-height') === '38px', {
      description: '--aio-track-row-height === "38px" (compact)',
      diagnose: () => `--aio-track-row-height=${root.style.getPropertyValue('--aio-track-row-height')}`
    })

    dom.getByTestId('timeline-track-density-wide').click()
    await waitForCondition(() => root.style.getPropertyValue('--aio-track-row-height') === '74px', {
      description: '--aio-track-row-height === "74px" (wide)',
      diagnose: () => `--aio-track-row-height=${root.style.getPropertyValue('--aio-track-row-height')}`
    })

    // Expand Timeline & restore with Escape
    timelineExpand.click()
    await waitForCondition(
      () =>
        root.getAttribute('data-expanded-zone') === 'timeline' &&
        dom.queryByTestId('splitter-timeline-height') === null,
      {
        description: 'timeline expand sets data-expanded-zone="timeline" and hides timeline splitter',
        diagnose: () => `expanded=${root.getAttribute('data-expanded-zone')}`
      }
    )

    dom.window.dispatchEvent(new dom.MiniEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))
    await waitForCondition(
      () =>
        root.getAttribute('data-expanded-zone') === 'none' &&
        Boolean(dom.queryByTestId('splitter-timeline-height')),
      {
        description: 'Escape restores timeline expand back to "none"',
        diagnose: () => `expanded=${root.getAttribute('data-expanded-zone')}`
      }
    )
  } finally {
    if (mounted) mounted.unmount()
    dom.cleanup()
  }
})

test('Item #795 AC-7 Narrow Viewport (760x720, P1-C1/P1-P2): extreme splitter drag preserves usable center preview budget', async () => {
  const dom = createMinimalDomHarness({ innerWidth: 760, innerHeight: 720 })
  let mounted = null

  try {
    const { createInitialProject, mountWorkbenchUi, WorkbenchStore } = await import(
      './editor/vendor/workbench-ui.js'
    )
    const container = dom.document.createElement('div')
    container.id = 'ovs-workbench-root'
    container.clientWidth = 760
    container.clientHeight = 720
    dom.document.body.appendChild(container)

    const store = new WorkbenchStore(
      createInitialProject({ id: 'proj_item795_narrow', name: 'Narrow Viewport Budget', fps: 24 })
    )
    mounted = mountWorkbenchUi(container, {
      store,
      carrierMode: 'orca-plugin',
      initialLocale: 'zh-CN',
      initialProInspectorOpen: true,
      initialTheme: 'dark'
    })

    const root = await dom.waitForTestId('workbench-app-root')
    const timelineSplitter = await dom.waitForTestId('splitter-timeline-height')
    const rightSplitter = await dom.waitForTestId('splitter-right-drawer')
    assert.equal(dom.queryByTestId('splitter-left-hub'), null)

    // Attempt extreme timeline drag up (-500px) and extreme right drawer drag left (-500px)
    timelineSplitter.dispatchEvent(
      new dom.MiniEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, clientY: 500, pointerId: 10 })
    )
    await waitForCondition(() => root.getAttribute('data-resizing') === 'true', {
      description: 'resizing=true for narrow timeline drag'
    })
    dom.window.dispatchEvent(new dom.MiniEvent('pointermove', { bubbles: true, clientY: 0, pointerId: 10 }))
    await waitForCondition(
      () => {
        const h = Number.parseInt(root.style.getPropertyValue('--aio-timeline-height'), 10)
        return Number.isFinite(h) && h > 260 && h <= 360
      },
      {
        description: 'narrow timeline height clamped <= 360px (720 - 52 - 8 - 300)',
        diagnose: () => `--aio-timeline-height=${root.style.getPropertyValue('--aio-timeline-height')}`
      }
    )
    dom.window.dispatchEvent(new dom.MiniEvent('pointerup', { bubbles: true, pointerId: 10 }))
    await waitForCondition(() => root.getAttribute('data-resizing') === 'false', {
      description: 'resizing=false after narrow timeline drag'
    })

    const clampedTimelineH = Number.parseInt(root.style.getPropertyValue('--aio-timeline-height'), 10)
    assert.ok(720 - 52 - 8 - clampedTimelineH >= 300, `Preview stage vertical budget must stay >= 300px, got ${720 - 52 - 8 - clampedTimelineH}`)

    // Shrink right drawer first (clientX +50 -> 254px), then attempt extreme expand left (clientX -500 -> clamped <= 304px)
    rightSplitter.dispatchEvent(
      new dom.MiniEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, clientX: 500, pointerId: 11 })
    )
    await waitForCondition(() => root.getAttribute('data-resizing') === 'true', {
      description: 'resizing=true for narrow right drawer drag'
    })
    dom.window.dispatchEvent(new dom.MiniEvent('pointermove', { bubbles: true, clientX: 550, pointerId: 11 }))
    await waitForCondition(
      () => {
        const w = Number.parseInt(root.style.getPropertyValue('--aio-right-drawer-width'), 10)
        return Number.isFinite(w) && w <= 260
      },
      {
        description: 'narrow right drawer shrinks <= 260px when dragged right',
        diagnose: () => `--aio-right-drawer-width=${root.style.getPropertyValue('--aio-right-drawer-width')}`
      }
    )
    dom.window.dispatchEvent(new dom.MiniEvent('pointermove', { bubbles: true, clientX: 0, pointerId: 11 }))
    await waitForCondition(
      () => {
        const w = Number.parseInt(root.style.getPropertyValue('--aio-right-drawer-width'), 10)
        return Number.isFinite(w) && w >= 290 && w <= 304
      },
      {
        description: 'narrow right drawer clamped at <= 304px on extreme left drag at 760px viewport',
        diagnose: () => `--aio-right-drawer-width=${root.style.getPropertyValue('--aio-right-drawer-width')}`
      }
    )
    dom.window.dispatchEvent(new dom.MiniEvent('pointerup', { bubbles: true, pointerId: 11 }))
    await waitForCondition(() => root.getAttribute('data-resizing') === 'false', {
      description: 'resizing=false after narrow right drawer drag'
    })

    const clampedRightW = Number.parseInt(root.style.getPropertyValue('--aio-right-drawer-width'), 10)
    const remainingCenterW = 760 - clampedRightW - 8
    assert.ok(
      remainingCenterW >= 360,
      `Center preview horizontal budget at 760px must stay >= 360px (got ${remainingCenterW}px with rightDrawer=${clampedRightW}px)`
    )
  } finally {
    if (mounted) mounted.unmount()
    dom.cleanup()
  }
})
