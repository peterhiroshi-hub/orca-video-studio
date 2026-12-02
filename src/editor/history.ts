// In-frame CommandHistory for Orca Custom Editors.
// Orca keeps no undo history for custom editors; Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z reach the frame.

export class CommandHistory<T> {
  private readonly past: T[] = []
  private readonly future: T[] = []
  private current: T
  private readonly maxDepth: number

  constructor(initial: T, maxDepth = 100) {
    this.current = structuredClone(initial)
    this.maxDepth = Math.max(1, maxDepth)
  }

  getPresent(): T {
    return structuredClone(this.current)
  }

  canUndo(): boolean {
    return this.past.length > 0
  }

  canRedo(): boolean {
    return this.future.length > 0
  }

  depth(): { past: number; future: number } {
    return { past: this.past.length, future: this.future.length }
  }

  push(next: T): T {
    this.past.push(structuredClone(this.current))
    if (this.past.length > this.maxDepth) {
      this.past.shift()
    }
    this.current = structuredClone(next)
    this.future.length = 0
    return this.getPresent()
  }

  /** Updates present from an external merge without erasing the local undo history. */
  replacePresent(next: T): T {
    this.current = structuredClone(next)
    return this.getPresent()
  }

  undo(): T | null {
    const previous = this.past.pop()
    if (previous === undefined) return null
    this.future.push(structuredClone(this.current))
    this.current = previous
    return this.getPresent()
  }

  redo(): T | null {
    const next = this.future.pop()
    if (next === undefined) return null
    this.past.push(structuredClone(this.current))
    this.current = next
    return this.getPresent()
  }
}

export function bindUndoRedoShortcuts(
  target: Pick<EventTarget, 'addEventListener' | 'removeEventListener'>,
  handlers: { onUndo: () => void; onRedo: () => void }
): () => void {
  const listener = (event: Event) => {
    const keyEvent = event as KeyboardEvent
    const mod = keyEvent.metaKey || keyEvent.ctrlKey
    if (!mod) return
    const key = keyEvent.key.toLowerCase()
    const activeTag =
      typeof document !== 'undefined' ? document.activeElement?.tagName.toLowerCase() : ''
    if (activeTag === 'input' || activeTag === 'textarea') {
      return
    }
    if (key === 'z' && !keyEvent.shiftKey) {
      keyEvent.preventDefault()
      handlers.onUndo()
    } else if ((key === 'z' && keyEvent.shiftKey) || (key === 'y' && keyEvent.ctrlKey)) {
      keyEvent.preventDefault()
      handlers.onRedo()
    }
  }
  target.addEventListener('keydown', listener)
  return () => target.removeEventListener('keydown', listener)
}
