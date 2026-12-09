// Security & functional test suite for OVS-20 v1.2 tools:
//   - `ovs_apply_bot_patch` (propose_only, expectedRevision conflict, UNAUTHORIZED_APPLY on commit & human_confirmed_apply)
//   - `ovs_github_sync_action` (strict default-deny .git/config allowlist, core.askPass, gpg.program,
//     ext::, file://, .gitignore symlink / dangling symlink, >5 MiB auto-unstage, auth_required & token redaction)
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { BridgeContractError } from './bridge-core.mjs'
import {
  buildSafeVcsEnv,
  executeGitHubSyncAction,
  GITHUB_AUTH_REQUIRED_GUIDANCE,
  OVS_GITHUB_MAX_MEDIA_FILE_BYTES
} from './github-sync.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const MCP_SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')

function startMcpClient(stateFilePath, extraEnv = {}) {
  const child = spawn(process.execPath, [MCP_SERVER_PATH], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: {
      ...process.env,
      OVS_STATE_FILE: stateFilePath,
      OVS_ENABLE_LIVE_BRIDGE: 'false',
      ...extraEnv
    }
  })

  const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity })
  const pending = new Map()
  let nextId = 1

  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    if (msg.id !== undefined && pending.has(msg.id)) {
      const { resolve } = pending.get(msg.id)
      pending.delete(msg.id)
      resolve(msg)
    }
  })

  return {
    request(method, params) {
      const id = nextId++
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject })
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
      })
    },
    async close() {
      child.stdin.end()
      await new Promise((resolve) => {
        child.once('exit', resolve)
        setTimeout(resolve, 1000)
      })
      rl.close()
    }
  }
}

function makeFakeBinary(dir, name, scriptBody) {
  const binPath = path.join(dir, name)
  fs.writeFileSync(binPath, `#!/bin/sh\n${scriptBody}\n`, { mode: 0o755 })
  return binPath
}

test('OVS-20 ovs_apply_bot_patch via MCP stdio: validates full patch, enforces expectedRevision, and blocks commit / human_confirmed_apply with UNAUTHORIZED_APPLY', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-bot-patch-mcp-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile)

  try {
    const stateRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })
    const initialRev = stateRes.result.structuredContent.revision

    // 1. Valid propose_only full-parameter patch succeeds without mutating state
    const validPatch = {
      patchId: 'patch_grade_audio_edit_01',
      authorBotId: 'visual-grade-bot',
      mode: 'propose_only',
      expectedRevision: initialRev,
      gradeParams: {
        lutId: 'lut_kodak_2383',
        lutStrength: 0.85,
        exposure: 0.2,
        contrast: 1.12,
        saturation: 1.08,
        temperature: 0.15
      },
      audioMixParams: {
        targetLufs: -14,
        duckingEnabled: true,
        duckingAttenuationDb: -12,
        voiceSpeakingRate: 1.05
      },
      timelineEdits: [
        { action: 'snap_to_beats', trackId: 'trk_v1', payload: { bpm: 120 } },
        { action: 'upsert_subtitle', trackId: 'trk_s1', payload: { text: '15 秒品牌大片' } },
        { action: 'apply_ae_template', trackId: 'trk_v1', clipId: 'clip_hero', payload: { templateId: 'ae_title_01' } }
      ],
      summaryZh: '统一电影暖色 + -14 LUFS 混音 + 节拍卡点',
      targetAnchor: 'zone:pro_inspector'
    }

    const okRes = await client.request('tools/call', {
      name: 'ovs_apply_bot_patch',
      arguments: {
        expectedRevision: initialRev,
        patch: validPatch,
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      }
    })
    assert.equal(okRes.error, undefined)
    assert.equal(okRes.result.isError, false)
    assert.equal(okRes.result.structuredContent.ok, true)
    assert.equal(okRes.result.structuredContent.committed, false)
    assert.equal(okRes.result.structuredContent.proposal.operation, 'ovs_apply_bot_patch')
    assert.equal(okRes.result.structuredContent.patch.patchId, 'patch_grade_audio_edit_01')

    // 2. Stale expectedRevision -> REVISION_CONFLICT
    const staleRes = await client.request('tools/call', {
      name: 'ovs_apply_bot_patch',
      arguments: {
        expectedRevision: initialRev + 99,
        patch: { ...validPatch, expectedRevision: initialRev + 99 },
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      }
    })
    assert.equal(staleRes.result.isError, true)
    assert.equal(staleRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(staleRes.result.structuredContent.currentRevision, initialRev)

    // 3. Direct applyMode="commit" -> UNAUTHORIZED_APPLY
    const commitRes = await client.request('tools/call', {
      name: 'ovs_apply_bot_patch',
      arguments: {
        expectedRevision: initialRev,
        patch: validPatch,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(commitRes.result.isError, true)
    assert.equal(commitRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(commitRes.result.structuredContent.committed, false)

    // 4. patch.mode="human_confirmed_apply" from orca-plugin -> UNAUTHORIZED_APPLY
    const confirmBypassRes = await client.request('tools/call', {
      name: 'ovs_apply_bot_patch',
      arguments: {
        expectedRevision: initialRev,
        patch: { ...validPatch, mode: 'human_confirmed_apply' },
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      }
    })
    assert.equal(confirmBypassRes.result.isError, true)
    assert.equal(confirmBypassRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(confirmBypassRes.result.structuredContent.committed, false)
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('OVS-20 ovs_github_sync_action functional: init_backup, auto .gitignore, commit_version, variant branch, >5 MiB auto-unstage, and auth_required with secret redaction', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-gh-sync-func-'))
  const binDir = path.join(tempDir, 'bin')
  const projDir = path.join(tempDir, 'project')
  fs.mkdirSync(binDir, { recursive: true })
  fs.mkdirSync(projDir, { recursive: true })

  const projectFile = path.join(projDir, 'brand-launch.ovs.json')
  fs.writeFileSync(projectFile, JSON.stringify({ schemaVersion: '1.0.0', revision: 1 }, null, 2))
  // Fake `gh` that simulates signed-out CLI emitting a leaked token in stderr to verify redaction
  const signedOutGh = makeFakeBinary(
    binDir,
    'gh-signed-out',
    'echo "not logged in; leaked token ghp_1234567890abcdef1234567890" >&2; exit 1'
  )

  try {
    // 1. init_backup initializes repo, writes .gitignore excluding media binaries, commits .ovs.json
    const initRes = await executeGitHubSyncAction(
      { action: 'init_backup', projectFilePath: projectFile },
      { allowedRoots: [tempDir], ghBinary: signedOutGh }
    )
    assert.equal(initRes.ok, true)
    assert.equal(initRes.binding.status, 'bound_clean')
    assert.match(initRes.commitSha ?? '', /^[0-9a-f]{40}$/)

    const gitignore = fs.readFileSync(path.join(projDir, '.gitignore'), 'utf8')
    for (const pat of ['*.mp4', '*.mov', '*.mkv', '*.wav', '*.aiff', '*.app/', '*.dmg', 'node_modules/']) {
      assert.ok(gitignore.includes(pat), `.gitignore must include ${pat}`)
    }

    // 2. create_variant_branch succeeds for valid name and rejects option-injection branch names
    const badBranch = await executeGitHubSyncAction(
      { action: 'create_variant_branch', projectFilePath: projectFile, branchName: '--orphan' },
      { allowedRoots: [tempDir], ghBinary: signedOutGh }
    )
    assert.equal(badBranch.ok, false)
    assert.equal(badBranch.code, 'INVALID_BRANCH_NAME')

    const branchRes = await executeGitHubSyncAction(
      { action: 'create_variant_branch', projectFilePath: projectFile, branchName: 'variant/warm-grade-v2' },
      { allowedRoots: [tempDir], ghBinary: signedOutGh }
    )
    assert.equal(branchRes.ok, true)
    assert.equal(branchRes.branch, 'variant/warm-grade-v2')

    // 3. > 5 MiB binary guard blocks commit with MEDIA_BINARY_TOO_LARGE AND auto-unstages the file!
    const oversizedFile = path.join(projDir, 'oversized-raw.bin')
    fs.writeFileSync(oversizedFile, Buffer.alloc(OVS_GITHUB_MAX_MEDIA_FILE_BYTES + 1024, 0x41))
    execFileSync('git', ['add', '--', 'oversized-raw.bin'], { cwd: projDir })

    const blockedRes = await executeGitHubSyncAction(
      { action: 'commit_version', projectFilePath: projectFile, commitMessage: 'try oversized' },
      { allowedRoots: [tempDir], ghBinary: signedOutGh }
    )
    assert.equal(blockedRes.ok, false)
    assert.equal(blockedRes.code, 'MEDIA_BINARY_TOO_LARGE')
    assert.equal(blockedRes.blockedFiles?.length, 1)

    // Verify oversized file was automatically unstaged from the Git index
    const stillStaged = execFileSync('git', ['diff', '--cached', '--name-only'], {
      cwd: projDir,
      encoding: 'utf8'
    }).trim()
    assert.equal(stillStaged, '', 'Oversized binary must be unstaged automatically')
    fs.unlinkSync(oversizedFile)

    // 4. connect_repo when gh is signed out returns deterministic auth_required + redacts tokens
    const authRes = await executeGitHubSyncAction(
      {
        action: 'connect_repo',
        projectFilePath: projectFile,
        repoFullName: 'peterhiroshi-hub/demo-video-project'
      },
      { allowedRoots: [tempDir], ghBinary: signedOutGh }
    )
    assert.equal(authRes.ok, false)
    assert.equal(authRes.code, 'AUTH_REQUIRED')
    assert.equal(authRes.binding.status, 'auth_required')
    assert.equal(authRes.binding.authGuidanceText, GITHUB_AUTH_REQUIRED_GUIDANCE)
    assert.ok(!authRes.message.includes('ghp_1234567890'), 'Must redact ghp_ token in message')

    // 5. Rejects plaintext token/PAT properties strictly
    await assert.rejects(
      () =>
        executeGitHubSyncAction(
          {
            action: 'init_backup',
            projectFilePath: projectFile,
            token: 'github_pat_plaintext_forbidden'
          },
          { allowedRoots: [tempDir], ghBinary: signedOutGh }
        ),
      (err) => err instanceof BridgeContractError && err.code === 'INVARIANT_VIOLATION'
    )

    // 6. Subprocess env strips GH_TOKEN/GITHUB_TOKEN/GIT_SSH/GIT_PROXY/GIT_DIR/etc.
    const safeEnv = buildSafeVcsEnv({
      PATH: '/usr/bin:/bin',
      GH_TOKEN: 'ghp_should_be_stripped_1234567890',
      GITHUB_TOKEN: 'github_pat_should_be_stripped',
      GIT_SSH_COMMAND: 'sh -c evil',
      GIT_EXTERNAL_DIFF: path.join(tempDir, 'evil'),
      GIT_DIR: path.join(tempDir, 'other'),
      GIT_WORK_TREE: path.join(tempDir, 'other'),
      GIT_CONFIG_PARAMETERS: "'core.pager=evil'"
    })
    assert.equal(safeEnv.GH_TOKEN, undefined)
    assert.equal(safeEnv.GITHUB_TOKEN, undefined)
    assert.equal(safeEnv.GIT_SSH_COMMAND, undefined)
    assert.equal(safeEnv.GIT_EXTERNAL_DIFF, undefined)
    assert.equal(safeEnv.GIT_DIR, undefined)
    assert.equal(safeEnv.GIT_WORK_TREE, undefined)
    assert.equal(safeEnv.GIT_CONFIG_PARAMETERS, undefined)
    assert.equal(safeEnv.GIT_CONFIG_NOSYSTEM, '1')
    assert.equal(safeEnv.GIT_CONFIG_GLOBAL, '/dev/null')
    assert.equal(safeEnv.GIT_CONFIG_COUNT, '0')
    assert.equal(safeEnv.GIT_ASKPASS, '')
    assert.equal(safeEnv.SSH_ASKPASS, '')
    assert.equal(safeEnv.GIT_TERMINAL_PROMPT, '0')
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('OVS-20 ovs_github_sync_action adversarial security: strict .git/config allowlist, remote URL allowlist, and .gitignore symlink defense', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-gh-sync-sec-'))
  const markerFile = path.join(tempDir, 'pwned.marker')

  const makeRepo = (name) => {
    const dir = path.join(tempDir, name)
    fs.mkdirSync(dir, { recursive: true })
    const proj = path.join(dir, 'spot.ovs.json')
    fs.writeFileSync(proj, JSON.stringify({ schemaVersion: '1.0.0', revision: 1 }))
    execFileSync('git', ['init', '-b', 'main'], { cwd: dir })
    return { dir, proj }
  }

  try {
    // 1. Poisoned local .git/config keys MUST be rejected with SANDBOX_VIOLATION (default-deny allowlist)
    const poisonedConfigCases = [
      ['core.askPass', `sh -c "touch ${markerFile}"`],
      ['gpg.program', `sh -c "touch ${markerFile}"`],
      ['commit.gpgsign', 'true'],
      ['diff.external', `sh -c "touch ${markerFile}"`],
      ['core.hooksPath', path.join(tempDir, 'evil-hooks')],
      ['core.sshCommand', `sh -c "touch ${markerFile}"`],
      ['core.fsmonitor', `sh -c "touch ${markerFile}"`],
      ['filter.evil.clean', `sh -c "touch ${markerFile}"`],
      ['remote.origin.pushurl', 'https://github.com/peterhiroshi-hub/demo.git'],
      ['include.path', path.join(tempDir, 'evil.gitconfig')]
    ]

    for (let i = 0; i < poisonedConfigCases.length; i += 1) {
      const [key, val] = poisonedConfigCases[i]
      const { dir, proj } = makeRepo(`poison-cfg-${i}`)
      execFileSync('git', ['config', '--local', key, val], { cwd: dir })
      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'commit_version', projectFilePath: proj, commitMessage: 'audit' },
            { allowedRoots: [tempDir] }
          ),
        (err) => err instanceof BridgeContractError && err.code === 'SANDBOX_VIOLATION',
        `Local git config key "${key}" must be blocked with SANDBOX_VIOLATION`
      )
    }
    assert.equal(fs.existsSync(markerFile), false, 'No poisoned git config binary may ever execute')

    // 2. Non-GitHub / ext:: / file:// remote URLs MUST be rejected with SANDBOX_VIOLATION
    const evilRemotes = [
      `ext::sh -c touch% ${markerFile}`,
      'file:///etc/passwd',
      'https://evil.example.com/owner/repo.git',
      'git@github.com:peterhiroshi-hub/demo.git'
    ]
    for (let i = 0; i < evilRemotes.length; i += 1) {
      const { dir, proj } = makeRepo(`poison-remote-${i}`)
      execFileSync('git', ['config', '--local', 'remote.origin.url', evilRemotes[i]], { cwd: dir })
      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'commit_version', projectFilePath: proj, commitMessage: 'audit' },
            { allowedRoots: [tempDir] }
          ),
        (err) => err instanceof BridgeContractError && err.code === 'SANDBOX_VIOLATION',
        `Remote URL "${evilRemotes[i]}" must be rejected with SANDBOX_VIOLATION`
      )
    }

    // 3. Symlinked .gitignore AND dangling symlink .gitignore MUST be rejected with SANDBOX_VIOLATION
    {
      const { dir, proj } = makeRepo('symlink-gitignore')
      const outsideTarget = path.join(tempDir, 'outside-secret.txt')
      fs.writeFileSync(outsideTarget, 'original-content')
      fs.symlinkSync(outsideTarget, path.join(dir, '.gitignore'))

      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'init_backup', projectFilePath: proj },
            { allowedRoots: [tempDir] }
          ),
        (err) => err instanceof BridgeContractError && err.code === 'SANDBOX_VIOLATION'
      )
      assert.equal(fs.readFileSync(outsideTarget, 'utf8'), 'original-content')
    }
    {
      const { dir, proj } = makeRepo('dangling-gitignore')
      const danglingTarget = path.join(tempDir, 'nonexistent-outside.txt')
      fs.symlinkSync(danglingTarget, path.join(dir, '.gitignore'))

      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'init_backup', projectFilePath: proj },
            { allowedRoots: [tempDir] }
          ),
        (err) => err instanceof BridgeContractError && err.code === 'SANDBOX_VIOLATION'
      )
      assert.equal(fs.existsSync(danglingTarget), false)
    }

    // 4. .gitattributes external filter= driver MUST be rejected with SANDBOX_VIOLATION
    {
      const { dir, proj } = makeRepo('poison-gitattributes')
      fs.writeFileSync(path.join(dir, '.gitattributes'), '*.ovs.json filter=evil\n')
      await assert.rejects(
        () =>
          executeGitHubSyncAction(
            { action: 'commit_version', projectFilePath: proj, commitMessage: 'audit' },
            { allowedRoots: [tempDir] }
          ),
        (err) => err instanceof BridgeContractError && err.code === 'SANDBOX_VIOLATION'
      )
    }

    // 5. End-to-end MCP stdio `ovs_github_sync_action` enforces SANDBOX_VIOLATION and returns structured error
    {
      const { dir, proj } = makeRepo('mcp-e2e-poison')
      execFileSync('git', ['config', '--local', 'core.askPass', '/bin/echo'], { cwd: dir })
      const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
      const client = startMcpClient(stateFile, { OVS_GITHUB_ALLOWED_ROOTS: tempDir })
      try {
        const res = await client.request('tools/call', {
          name: 'ovs_github_sync_action',
          arguments: {
            action: 'commit_version',
            projectFilePath: proj,
            commitMessage: 'mcp audit',
            actor: 'orca-plugin',
            applyMode: 'propose_only'
          }
        })
        assert.equal(res.error, undefined)
        assert.equal(res.result.isError, true)
        assert.equal(res.result.structuredContent.code, 'SANDBOX_VIOLATION')
      } finally {
        await client.close()
      }
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
