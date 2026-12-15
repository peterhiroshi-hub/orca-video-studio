import assert from 'node:assert/strict'
import test from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import * as runtime from './dual-carrier-runtime.mjs'

const proxy = 'bot-group-member-a1111111-1111-4111-8111-111111111111'
const bot = { id: 'director', name: 'Video Studio director' }

test('1044-P2-P1: unreachable hosts recover before cache expiry', async () => {
  let probes = 0
  const options = {
    cliPath: 'partial-roster', homeDir: '/nonexistent/1044',
    runCliCommand: async (_, args) => {
      if (args[1] !== 'list') return 'video-studio'
      const partial = ++probes === 1
      return JSON.stringify({ result: {
        bots: partial ? [bot] : [bot, { id: 'editor', name: 'Video Studio editor' }],
        unreachable: partial ? ['paired'] : []
      } })
    }
  }
  const count = async () => (await runtime.discoverStudioCapableBots(options)).discoveredBots.length
  assert.equal(await count(), 1)
  assert.equal(await count(), 2)
  assert.equal(await count(), 2)
  assert.equal(probes, 2)
})

async function pollFixture(windows, cap = 100, transcript) {
  const members = Object.keys(windows)
  const binding = { groupTitle: 'Studio', serverOn: 'paired',
    memberChatIdByBotId: { director: proxy, editor: proxy.replace('a111', 'b111') } }
  const turns = new Map()
  const limits = []
  const router = runtime.createGroupChatRouter({
    getRoute: () => ({ binding, members }),
    run: async (_, args) => {
      const ok = result => ({ exitCode: 0, stdout: JSON.stringify({ ok: true, result }) })
      const flag = name => args[args.indexOf(name) + 1]
      if (args[1] === 'chats') return ok({ chats: [{ id: flag('--bot'), home: true }] })
      if (args[1] === 'send') {
        turns.set(flag('--id'), flag('--text'))
        return ok({ requestId: `request-${turns.size}` })
      }
      if (args[1] === 'wait') return ok({ status: 'done', outcome: 'success' })
      const ref = args.find(arg => arg.startsWith('orca_session_id:'))
      const id = ref.split(':')[1]
      const limit = Number(flag('--limit'))
      limits.push(limit)
      if (limit > cap) return { exitCode: 1, stdout: '', stderr: 'invalid_argument: --limit can be at most 100.' }
      if (!windows[id]) return ok({ entries: [] })
      if (limit < windows[id]) return ok({ limited: true, entries: [{ role: 'assistant', kind: 'message', text: 'Unrelated' }] })
      if (transcript) return ok({ entries: transcript(turns.get(ref).split(' ')[0]) })
      return ok({ entries: [
        { role: 'user', kind: 'message', text: turns.get(ref) },
        { role: 'assistant', kind: 'message', text: `Ready ${id}` }
      ] })
    }
  })
  const { dispatchedTargets } = await router.send('project', 'fixture', members, 'Review')
  assert.equal(dispatchedTargets.length, members.length)
  const replies = await router.poll('project', dispatchedTargets)
  return { replies, limits, history: router.history('project') }
}

test('1044-R2-P1-P1: routed creator reply ends before quoted agent mail', async () => {
  const user = text => ({ kind: 'message', role: 'user', text })
  const assistant = text => ({ kind: 'message', role: 'assistant', text })
  const { replies: [reply], history } = await pollFixture({ director: 30 }, 100, marker => [
    user(`[Payload: routed]\n${marker} real`), assistant('exact A'),
    user(`──── From: worker\n[Payload: internal]\n${marker} quoted request`), assistant('internal answer')
  ])
  assert.deepEqual([reply.status, reply.replyText, reply.error], ['done', 'exact A', undefined])
  assert.deepEqual(history.map(message => message.content), ['exact A'])
  for (const prefix of ['ordinary prose ', 'ordinary prose\n', '[Payload: internal]\n', '──── From: worker\n']) {
    const result = await pollFixture({ director: 30 }, 100, marker => [
      user(`${prefix}${marker} quoted request`), assistant('internal answer')
    ])
    assert.equal(result.replies[0].error, 'Orca turn missing from history')
    assert.deepEqual(result.history, [])
  }
})

test('1044-P1-P1: capped Orca reads stop at the first matching window', async () => {
  for (const size of [100, 30]) {
    const { replies, limits } = await pollFixture({ director: size })
    assert.equal(replies[0].replyText, 'Ready director')
    assert.deepEqual(limits, size === 30 ? [30] : [30, 100])
  }
})

test('1044-P1-P1: a rejected 250 window keeps the verified 100 reply and excludes unrelated history', async () => {
  const { replies, limits } = await pollFixture({ director: 250, editor: 100 })
  assert.ok(limits.includes(250))
  assert.equal(replies[1].status, 'done')
  assert.equal(replies[1].replyText, 'Ready editor')
  assert.equal(replies[0].status, 'failed')
  assert.match(replies[0].error, /missing from history/)
  assert.equal(replies[0].replyText, undefined)
})

test('1044-P1-P2: missing transcript fails only its member', async () => {
  const { replies } = await pollFixture({ director: null, editor: 30 }, 250)
  assert.deepEqual(replies.map(r => [r.botId, r.status, r.replyText]), [
    ['director', 'failed', undefined], ['editor', 'done', 'Ready editor']
  ])
})

test('1044: a failed forced probe invalidates the prior successful cache entry', async () => {
  let list = JSON.stringify([bot])
  const options = {
    cliPath: 'fixture-cache', homeDir: '/nonexistent/1044',
    runCliCommand: async (_, args) => args[1] === 'list' ? list : 'video-studio'
  }
  const discover = async forceRefresh =>
    (await runtime.discoverStudioCapableBots({ ...options, forceRefresh })).discoveredBots[0].botId
  assert.equal(await discover(false), 'director')
  list = null
  assert.notEqual(await discover(true), 'director')
  list = JSON.stringify([{ ...bot, id: 'editor' }])
  assert.equal(await discover(false), 'editor')
})

for (const slow of [true, false]) {
  test(`1044: ${slow ? '1000ms all-host discovery' : 'retry immediately after failed discovery'}`, async () => {
    let failed = !slow
    const adapter = runtime.createTeamProvisioningAdapter({
      cliPath: `fixture-${slow}`, homeDir: '/nonexistent/1044',
      runCliCommand: async (_, args, timeout) => {
        if (failed) return null
        if (args[1] === 'list') {
          if (slow) await delay(1000)
          return JSON.stringify([bot])
        }
        if (args[1] === 'tools') return 'video-studio'
        if (args[1] === 'chats' && (!slow || timeout >= 1000)) {
          return JSON.stringify([{ id: proxy, title: 'Studio' }])
        }
        return null
      }
    })
    if (failed) assert.deepEqual(await adapter.listExistingGroups(), [])
    failed = false
    assert.equal((await adapter.listExistingGroups())[0]?.groupKind, 'orca_group')
  })
}

test('1044: group proxies are identity only; refused dedicated chat recovers per member and polls the accepted chat', async () => {
  const calls = []
  const members = ['director', 'editor']
  const binding = { groupTitle: 'Studio', serverOn: 'paired', memberChatIdByBotId: { director: proxy, editor: proxy.replace('a111', 'b111') } }
  const turns = new Map()
  const router = runtime.createGroupChatRouter({
    getRoute: () => ({ binding, members }),
    run: async (_, args) => {
      calls.push(args)
      const id = args[args.indexOf('--bot') + 1]
      const ref = args[args.indexOf('--id') + 1]
      const success = result => ({ exitCode: 0, stdout: JSON.stringify({ ok: true, result }) })
      if (args[1] === 'chats') return success({ chats: [
        { id: proxy, home: true }, { id: 'closed', closed: true }, { id: `home-${id}`, home: true },
        { id: `studio-${id}`, title: 'Video Studio' }
      ] })
      if (args[1] === 'send') {
        if (ref.endsWith('studio-director')) return { exitCode: 1, stderr: 'Agent belongs to a bot group.' }
        turns.set(ref, args[args.indexOf('--text') + 1])
        return success({ requestId: `request-${turns.size}` })
      }
      if (args[1] === 'wait') return success({ status: 'done', outcome: 'success' })
      return success({ entries: [
        { kind: 'message', role: 'user', text: turns.get(args[4]) },
        { kind: 'message', role: 'assistant', text: 'Ready' }
      ] })
    }
  })
  const send = () => router.send('project', 'fixture', members, 'Review')
  const { dispatchedTargets } = await send()
  assert.deepEqual(dispatchedTargets.map(t => t.chatId), ['home-director', 'studio-editor'])
  const replies = await router.poll('project', dispatchedTargets)
  assert.deepEqual(replies.map(r => r.replyText), ['Ready', 'Ready'])
  await send()
  assert.equal(calls.filter(a => a[1] === 'send' && a.includes('orca_session_id:studio-director')).length, 1)
  assert.ok(calls.every(a => a.includes('paired') && !a.join(' ').includes('bot-group-member-')))
  members.pop()
  await assert.rejects(router.poll('project', dispatchedTargets), /route/i)
})
