// Zero-drift contract tests for the 5 standardized Orca Video Studio workflow skills (`skills/*/SKILL.md`).
// Verifies YAML frontmatter, 100% exact `ovs_*` MCP tool membership against `TOOLS` exported by
// `src/mcp-server.mjs`, 0-MCP `builtin_baseline` fallback, `external_enhanced` progressive upgrade,
// `propose_only` + `expectedRevision` guardrails, and zero infinite canvas / `headlessOnly: true`.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SKILLS_DIR = path.join(REPO_ROOT, 'skills')

const EXPECTED_SKILLS = [
  'ovs-asset-consistency',
  'ovs-audio-voice-lock',
  'ovs-av-sync-cut',
  'ovs-commercial-pipeline',
  'ovs-brand-video-clone'
]

function parseFrontmatter(markdown, filePath) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  assert.ok(match, `${filePath} must begin with valid YAML frontmatter (--- ... ---)`)
  const raw = match[1]
  const fields = {}
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const sep = trimmed.indexOf(':')
    if (sep > 0) {
      const key = trimmed.slice(0, sep).trim()
      const value = trimmed.slice(sep + 1).trim()
      fields[key] = value
    }
  }
  return fields
}

test('OVS-17/19 skills contract: all 5 skills exist with valid frontmatter and 100% zero-drift ovs_* MCP tool membership', () => {
  assert.ok(fs.existsSync(SKILLS_DIR), 'skills/ directory must exist')
  const actualDirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  assert.deepEqual(
    actualDirs,
    [...EXPECTED_SKILLS].sort(),
    'skills/ must contain the exact 5 standardized workflow skill directories'
  )

  const exportedToolSet = new Set(TOOLS.map((t) => t.name))
  assert.deepEqual(
    [...exportedToolSet],
    MCP_TOOL_NAMES,
    'MCP_TOOL_NAMES must exactly match TOOLS in src/mcp-server.mjs'
  )
  assert.equal(exportedToolSet.size, 13, 'Expected 6 Phase 1 + 5 Phase 2 v1.1 + 2 Phase 2.1 v1.2 = 13 MCP tools')

  const coveredTools = new Set()

  for (const skillName of EXPECTED_SKILLS) {
    const skillPath = path.join(SKILLS_DIR, skillName, 'SKILL.md')
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`)
    const content = fs.readFileSync(skillPath, 'utf8')

    // 1. Valid YAML frontmatter
    const fm = parseFrontmatter(content, skillPath)
    assert.equal(fm.name, skillName, `${skillPath} frontmatter name must equal "${skillName}"`)
    assert.ok(
      typeof fm.description === 'string' && fm.description.length >= 24,
      `${skillPath} frontmatter must include a meaningful description`
    )

    // 2. Zero-drift ovs_* MCP tool extraction & exact membership check
    const matches = content.match(/\bovs_[a-z0-9_]+\b/g) ?? []
    assert.ok(
      matches.length > 0,
      `${skillPath} must reference at least one ovs_* MCP tool`
    )
    const uniqueRefs = [...new Set(matches)]
    for (const ref of uniqueRefs) {
      assert.ok(
        exportedToolSet.has(ref),
        `${skillPath} references phantom/drifted MCP tool "${ref}" not exported by src/mcp-server.mjs. Valid tools: ${[...exportedToolSet].join(', ')}`
      )
      coveredTools.add(ref)
    }

    // 3. Required operational & security guardrails
    assert.match(
      content,
      /\bbuiltin_baseline\b/,
      `${skillPath} must document 0-MCP builtin_baseline fallback`
    )
    assert.match(
      content,
      /\bexternal_enhanced\b/,
      `${skillPath} must document progressive external_enhanced upgrade`
    )
    assert.match(
      content,
      /\bpropose_only\b/,
      `${skillPath} must document propose_only guardrail`
    )
    assert.match(
      content,
      /\bexpectedRevision\b/,
      `${skillPath} must document expectedRevision guardrail`
    )
    assert.match(
      content,
      /headlessOnly:\s*true/,
      `${skillPath} must declare headlessOnly: true`
    )
    assert.match(
      content,
      /zero infinite canvas/i,
      `${skillPath} must explicitly forbid infinite canvas / node-spaghetti UX`
    )
  }

  // Ensure every single one of the 11 exported MCP tools is exercised across the 5 workflow skills
  for (const toolName of exportedToolSet) {
    assert.ok(
      coveredTools.has(toolName),
      `Exported MCP tool "${toolName}" is not referenced by any workflow skill`
    )
  }

  // Verify OVS-19 4-phase Orca Bots Group brand clone SOP sections & QC tooling
  const cloneSkill = fs.readFileSync(
    path.join(SKILLS_DIR, 'ovs-brand-video-clone', 'SKILL.md'),
    'utf8'
  )
  assert.match(cloneSkill, /Orca Bots Group/)
  assert.match(cloneSkill, /Phase A:/)
  assert.match(cloneSkill, /Phase B:/)
  assert.match(cloneSkill, /Phase C:/)
  assert.match(cloneSkill, /Phase D:/)
  assert.match(cloneSkill, /ffprobe/)
  assert.match(cloneSkill, /ebur128/)

  // Verify OVS-20 All-in-One alignment across skills (botPresence/botActions, ovs_apply_bot_patch, ovs_github_sync_action, video-studio, zero 3-stage tabs, zero orca.* globals)
  const pipelineSkill = fs.readFileSync(
    path.join(SKILLS_DIR, 'ovs-commercial-pipeline', 'SKILL.md'),
    'utf8'
  )
  for (const [label, body] of [
    ['ovs-commercial-pipeline', pipelineSkill],
    ['ovs-brand-video-clone', cloneSkill]
  ]) {
    assert.match(body, /botPresence/, `${label} must reference live botPresence updates`)
    assert.match(body, /botActions/, `${label} must reference live botActions updates`)
    assert.match(body, /ovs_apply_bot_patch/, `${label} must reference ovs_apply_bot_patch`)
    assert.match(body, /ovs_github_sync_action/, `${label} must reference ovs_github_sync_action`)
    assert.match(body, /\bvideo-studio\b/, `${label} must reference plugin key video-studio`)
    assert.doesNotMatch(body, /\borca\s*\./, `${label} must not reference direct orca.* globals`)
  }
})
