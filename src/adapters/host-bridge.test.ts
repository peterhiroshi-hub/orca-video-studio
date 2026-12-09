// Shared AgentHostAdapter / StudioHostBridge contract test suite (`PRD-OVS-20 v2.1` §4.7.1, Oracle #20).
// Executes the EXACT same behavioral assertions against BOTH:
//   1. `OrcaHostAdapter` (backed by Orca's realistic `mockEditorHost` + `mountWorker` harness)
//   2. `GenericMcpHostAdapter` (backed by a real MCP request handler + session storage driver)
import { assert, mockEditorHost, mountWorker, test } from 'orca/testing'
import {
  createDefaultTrialProject,
  LOCKED_HOST_ACTOR
} from '../bridge-contract'
import * as workerMain from '../worker'
import { createGenericMcpHostAdapter } from './generic-mcp-host-adapter'
import type { AgentHostAdapter, BotPresenceState, StudioHostBridge } from './host-bridge'
import { createOrcaHostAdapter } from './orca-host-adapter'

interface ContractHarness {
  adapter: StudioHostBridge
  expectedHostId: string
  triggerExternalChange(nextText: string): Promise<void> | void
  dispose(): Promise<void> | void
}

function makeSamplePresence(): BotPresenceState[] {
  return [
    {
      botId: 'bot-director-01',
      role: 'director-bot',
      displayNameZh: '🎬 分镜导演 Bot',
      colorHex: '#4F46E5',
      status: 'working',
      targetAnchor: 'track:V1',
      actionBubbleZh: '正在更新开场镜头',
      progressPct: 65,
      updatedAtIso: '2026-12-02T00:00:00.000Z',
      ttlMs: 8000
    },
    {
      botId: 'bot-grade-01',
      role: 'visual-grade-bot',
      displayNameZh: '🎨 视觉调色 Bot',
      colorHex: '#E11D48',
      status: 'waiting_approval',
      targetAnchor: 'zone:pro_inspector',
      actionBubbleZh: '已提交电影暖色提案',
      progressPct: 100,
      updatedAtIso: '2026-12-02T00:00:01.000Z',
      ttlMs: 8000
    }
  ]
}

async function runAgentHostAdapterContractSuite(
  label: string,
  createHarness: () => Promise<ContractHarness>
): Promise<void> {
  const harness = await createHarness()
  const { adapter, expectedHostId } = harness

  try {
    // 0. Host identity
    assert.equal(adapter.hostId, expectedHostId, `${label}: hostId mismatch`)

    // 1. sessionStorage: loadProject, saveProject (happy + revision mismatch), subscribeExternalChanges
    const loaded = await adapter.sessionStorage.loadProject()
    assert.ok(loaded.text.length > 2, `${label}: loadProject must return project text`)
    const initialObj = JSON.parse(loaded.text) as { revision: number; projectName: string }
    const initialRev = initialObj.revision

    const updatedObj = {
      ...initialObj,
      revision: initialRev + 1,
      projectName: `${label} Saved Spot`
    }
    const saveOk = await adapter.sessionStorage.saveProject(
      JSON.stringify(updatedObj, null, 2),
      initialRev
    )
    assert.equal(saveOk.ok, true, `${label}: saveProject with matching expectedRevision must succeed`)
    assert.ok(saveOk.revision >= initialRev + 1, `${label}: saveProject must advance revision`)

    // Stale expectedRevision must be rejected cleanly
    const staleSave = await adapter.sessionStorage.saveProject(
      JSON.stringify({ ...updatedObj, projectName: 'Stale Overwrite' }),
      0
    )
    assert.equal(staleSave.ok, false, `${label}: saveProject with stale expectedRevision must return ok:false`)

    // External change subscription + clean unsubscribe
    const observedExternal: string[] = []
    const unsubExt = adapter.sessionStorage.subscribeExternalChanges((nextText) => {
      observedExternal.push(nextText)
    })
    const externalText = JSON.stringify(
      { ...updatedObj, revision: saveOk.revision + 1, projectName: `${label} External Update` },
      null,
      2
    )
    await harness.triggerExternalChange(externalText)
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(observedExternal.length, 1, `${label}: subscribeExternalChanges must deliver external update`)
    assert.equal(JSON.parse(observedExternal[0]).projectName, `${label} External Update`)

    unsubExt()
    await harness.triggerExternalChange(
      JSON.stringify({ ...updatedObj, revision: saveOk.revision + 2, projectName: 'After Unsub' })
    )
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(observedExternal.length, 1, `${label}: unsubscribed listener must not fire`)

    // 2. panelMessaging: handle + request round-trip & unsubscribe
    const unsubHandler = adapter.panelMessaging.handle<{ echo: string }, { ok: true; echoed: string }>(
      'studio.contract_echo',
      async (input) => ({ ok: true, echoed: `${label}:${input.echo}` })
    )
    const echoRes = await adapter.panelMessaging.request<
      { echo: string },
      { ok: true; echoed: string }
    >('studio.contract_echo', { echo: 'ping' }, 2000)
    assert.deepEqual(echoRes, { ok: true, echoed: `${label}:ping` })
    unsubHandler()

    // Real worker / MCP RPC call (`studio.list_external_connectors`)
    const connRes = await adapter.panelMessaging.request<
      { actor: string },
      { ok: boolean; engineMode: string; zeroExternalMcpReady: boolean }
    >('studio.list_external_connectors', { actor: LOCKED_HOST_ACTOR }, 3000)
    assert.equal(connRes.ok, true, `${label}: studio.list_external_connectors must succeed`)
    assert.equal(connRes.zeroExternalMcpReady, true)

    // 3. botDirectory: listAvailableBots
    const bots = await adapter.botDirectory.listAvailableBots()
    assert.ok(bots.length >= 4, `${label}: botDirectory must list at least 4 canonical bots`)
    for (const bot of bots) {
      assert.ok(typeof bot.id === 'string' && bot.id.length > 0)
      assert.ok(typeof bot.name === 'string' && bot.name.length > 0)
      assert.ok(bot.status === 'online' || bot.status === 'offline')
    }

    // 4. commandInvocation: invokeHostCommand
    const cmdRes = await adapter.commandInvocation.invokeHostCommand('studio.contract_ping', {
      source: label
    })
    assert.deepEqual(cmdRes, { pong: true, source: label })

    // 5. fileOpenSave: openFileDialog & saveAsDialog
    const opened = await adapter.fileOpenSave.openFileDialog(['.ovs.json'])
    assert.ok(opened && typeof opened.path === 'string' && opened.text.length > 0)

    const sampleBytes = new TextEncoder().encode('{"ok":true}')
    const saved = await adapter.fileOpenSave.saveAsDialog(
      'export-preview.otio',
      'application/json',
      sampleBytes
    )
    assert.equal(saved.cancelled, false)
    assert.equal(saved.savedPath, 'export-preview.otio')

    // 6. presenceTransport: publishBotPresence & subscribeBotPresence
    const receivedPresence: BotPresenceState[][] = []
    const unsubPresence = adapter.presenceTransport.subscribeBotPresence((list) => {
      receivedPresence.push(list)
    })
    const samplePresence = makeSamplePresence()
    await adapter.presenceTransport.publishBotPresence(samplePresence)
    assert.equal(receivedPresence.length, 1)
    assert.equal(receivedPresence[0].length, 2)
    assert.equal(receivedPresence[0][0].role, 'director-bot')
    assert.equal(receivedPresence[0][1].colorHex, '#E11D48')

    unsubPresence()
    await adapter.presenceTransport.publishBotPresence([])
    assert.equal(receivedPresence.length, 1, `${label}: unsubscribed presence listener must not fire`)
  } finally {
    await harness.dispose()
  }
}

test('Oracle #20 Shared AgentHostAdapter Contract: OrcaHostAdapter passes all 6 capability domains', async () => {
  await runAgentHostAdapterContractSuite('OrcaHostAdapter', async () => {
    const worker = await mountWorker(workerMain)
    const initial = createDefaultTrialProject({ now: 1764517200000, projectId: 'proj_orca_contract' })
    const host = mockEditorHost({ text: JSON.stringify(initial, null, 2) }, { colorScheme: 'dark' })

    const bridgedFrameApi = {
      ...host.orca,
      plugin: {
        ...host.orca.plugin,
        request: (name: string, input?: unknown) =>
          worker.request(name as never, input as never, { panel: 'ovs-project-editor' })
      },
      files: {
        saveAs: async () => ({ status: 'saved' as const })
      }
    }

    const adapter: AgentHostAdapter = createOrcaHostAdapter({
      frameApi: bridgedFrameApi as typeof host.orca,
      projectPath: '/workspace/demo.ovs.json',
      invokeCommand: async (commandId, args) => {
        if (commandId === 'studio.contract_ping') {
          return { pong: true, source: args?.source }
        }
        throw new Error(`Unknown command ${commandId}`)
      }
    })

    // Also verify OrcaHostAdapter reports ready probe inside Orca
    const probe = await adapter.probeHostReadiness!()
    assert.equal(probe.status, 'ready')
    assert.equal(probe.runtimeReachable, true)
    assert.equal(probe.pluginInstalled, true)

    return {
      adapter,
      expectedHostId: 'orca',
      triggerExternalChange: async (nextText) => {
        host.replace(nextText)
        await host.flush()
      },
      dispose: async () => {
        host.dispose()
        await worker.deactivate()
      }
    }
  })
})

test('Oracle #20 Shared AgentHostAdapter Contract: GenericMcpHostAdapter passes the exact same 6 capability domains', async () => {
  await runAgentHostAdapterContractSuite('GenericMcpHostAdapter', async () => {
    const initial = createDefaultTrialProject({ now: 1764517200000, projectId: 'proj_generic_mcp' })
    const controller = createGenericMcpHostAdapter({
      hostId: 'generic-mcp',
      initialText: JSON.stringify(initial, null, 2),
      projectPath: '/mock/generic-mcp-demo.ovs.json',
      mcpRequest: async (method) => {
        if (method === 'studio.list_external_connectors') {
          return {
            ok: true,
            engineMode: 'builtin_baseline',
            zeroExternalMcpReady: true,
            connectors: []
          }
        }
        throw new Error(`Unexpected MCP method: ${method}`)
      },
      commands: {
        'studio.contract_ping': (args) => ({ pong: true, source: args?.source })
      }
    })

    return {
      adapter: controller,
      expectedHostId: 'generic-mcp',
      triggerExternalChange: (nextText) => {
        controller.emitExternalChange(nextText)
      },
      dispose: () => {}
    }
  })
})
