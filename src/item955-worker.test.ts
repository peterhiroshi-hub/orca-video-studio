import { mountWorker, test } from 'orca/testing'

test('the Orca-loaded Worker starts with a window shim and no document', async () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window')
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {} })
  try {
    if (typeof document !== 'undefined') throw new Error('Expected a DOM-free Worker')
    const worker = await mountWorker(await import('./worker'))
    try {
      const state = await worker.request('studio.get_state', { schemaVersion: 'ovs.bridge.v1' })
      if (state.bridge.mode !== 'standalone') throw new Error('Worker did not open the trial project')
    } finally {
      await worker.deactivate()
    }
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, 'window', originalWindow)
    else Reflect.deleteProperty(globalThis, 'window')
  }
})
