import assert from 'node:assert/strict'
import test from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import * as runtime from './dual-carrier-runtime.mjs'

const proxy = 'bot-group-member-a1111111-1111-4111-8111-111111111111'
const bot = { id: 'director', name: 'Video Studio director' }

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
