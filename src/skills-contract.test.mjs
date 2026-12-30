// Zero-drift contract tests for the standardized Orca Video Studio workflow skills (`skills/*/SKILL.md`).
// Verifies YAML frontmatter, 100% exact `ovs_*` MCP tool membership against `TOOLS` exported by
// `src/mcp-server.mjs`, 0-MCP `builtin_baseline` fallback, `external_enhanced` progressive upgrade,
// `propose_only` + `expectedRevision` guardrails, zero infinite canvas / `headlessOnly: true`,
// and Wave 3 Part B `ovs-timeline-edit` 5-step DaVinci SOP (`TC-30`).
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { BANNED_TEAM_JARGON_TOKENS } from './dual-carrier-runtime.mjs'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SKILLS_DIR = path.join(REPO_ROOT, 'skills')

const EXPECTED_WORKFLOW_SKILLS = [
  'ovs-asset-consistency',
  'ovs-audio-voice-lock',
  'ovs-av-sync-cut',
  'ovs-commercial-pipeline',
  'ovs-brand-video-clone',
  'ovs-timeline-edit',
  'ovs-external-code-video'
]
const EXPECTED_AESTHETIC_SKILLS = ['ovs-cinematic-taste']
const EXPECTED_OPERATOR_SKILLS = ['ovs-studio-operator']
const EXPECTED_OPERATOR_MANUAL_FILES = [
  'SKILL.md',
  'references/media-library.md',
  'references/multi-timeline.md',
  'references/git-version-control.md',
  'references/mcp-workflow.md'
]
const EXPECTED_DIRECTOR_SKILLS = [
  'seedance-motion-studio',
  'cinematic-asset-prompts',
  'action-fight-prompt',
  'emotion-performance-director',
  'travel-skill',
  'travel-photo-to-video'
]
const EXPECTED_SKILLS = [
  ...EXPECTED_WORKFLOW_SKILLS,
  ...EXPECTED_AESTHETIC_SKILLS,
  ...EXPECTED_OPERATOR_SKILLS,
  ...EXPECTED_DIRECTOR_SKILLS
]
const AESTHETIC_STORE_ONLY_TOOLS = new Set(['ovs_manage_aesthetic_sim'])
const UNIVERSAL_PROVIDER_TOOLS = new Set([
  'ovs_search_provider_models',
  'ovs_get_provider_model_schema',
  'ovs_invoke_provider_model'
])

function assertNoPycacheInSkills(phase) {
  const stack = [SKILLS_DIR]
  while (stack.length > 0) {
    const dir = stack.pop()
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        assert.notEqual(
          entry.name,
          '__pycache__',
          `Unexpected __pycache__ directory under skills/ (${phase}): ${full}`
        )
        stack.push(full)
      } else if (entry.isFile()) {
        assert.equal(
          entry.name.endsWith('.pyc'),
          false,
          `Unexpected .pyc bytecode file under skills/ (${phase}): ${full}`
        )
      }
    }
  }
}

function collectFilesRecursive(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...collectFilesRecursive(full))
    } else if (entry.isFile()) {
      out.push(full)
    }
  }
  return out
}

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

test('Video Studio skills contract: all 15 skills (7 workflow + 1 aesthetic + 1 operator + 6 director) exist and cover all 62 MCP tools', () => {
  assert.ok(fs.existsSync(SKILLS_DIR), 'skills/ directory must exist')
  const actualDirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  assert.deepEqual(
    actualDirs,
    [...EXPECTED_SKILLS].sort(),
    'skills/ must contain the exact standardized workflow skill directories'
  )

  const exportedToolSet = new Set(TOOLS.map((t) => t.name))
  assert.deepEqual(
    [...exportedToolSet],
    MCP_TOOL_NAMES,
    'MCP_TOOL_NAMES must exactly match TOOLS in src/mcp-server.mjs'
  )
  assert.equal(
    exportedToolSet.size,
    62,
    'Expected 61 existing tools plus 1 Wave 7 dual-brain virality & attention gate tool (Item #1411)'
  )
  for (const univTool of UNIVERSAL_PROVIDER_TOOLS) {
    assert.ok(exportedToolSet.has(univTool), `Missing required universal provider MCP tool "${univTool}"`)
  }

  const coveredTools = new Set()

  for (const skillName of EXPECTED_WORKFLOW_SKILLS) {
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
    assert.ok(matches.length > 0, `${skillPath} must reference at least one ovs_* MCP tool`)
    const uniqueRefs = [...new Set(matches)]
    for (const ref of uniqueRefs) {
      assert.ok(
        exportedToolSet.has(ref),
        `${skillPath} references phantom/drifted MCP tool "${ref}" not exported by src/mcp-server.mjs. Valid tools: ${[...exportedToolSet].join(', ')}`
      )
      coveredTools.add(ref)
    }

    // 3. Required operational & security guardrails
    assert.match(content, /\bbuiltin_baseline\b/, `${skillPath} must document 0-MCP builtin_baseline fallback`)
    assert.match(content, /\bexternal_enhanced\b/, `${skillPath} must document progressive external_enhanced upgrade`)
    assert.match(content, /\bpropose_only\b/, `${skillPath} must document propose_only guardrail`)
    assert.match(content, /\bexpectedRevision\b/, `${skillPath} must document expectedRevision guardrail`)
    assert.match(content, /headlessOnly:\s*true/, `${skillPath} must declare headlessOnly: true`)
    assert.match(content, /zero infinite canvas/i, `${skillPath} must explicitly forbid infinite canvas / node-spaghetti UX`)
    assert.doesNotMatch(content, /\borca\s*\./, `${skillPath} must not reference direct orca.* globals`)
  }

  for (const skillName of EXPECTED_AESTHETIC_SKILLS) {
    const skillPath = path.join(SKILLS_DIR, skillName, 'SKILL.md')
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`)
    const content = fs.readFileSync(skillPath, 'utf8')
    const fm = parseFrontmatter(content, skillPath)
    assert.equal(fm.name, skillName, `${skillPath} frontmatter name must equal "${skillName}"`)
    assert.ok(
      typeof fm.description === 'string' && fm.description.length >= 24,
      `${skillPath} frontmatter must include a meaningful description`
    )
    assert.ok(content.trimEnd().split(/\r?\n/).length <= 80, `${skillPath} must be <= 80 lines`)
    for (const token of BANNED_TEAM_JARGON_TOKENS) {
      assert.equal(content.includes(token), false, `${skillPath} must not contain banned token "${token}"`)
    }
    const matches = content.match(/\bovs_[a-z0-9_]+\b/g) ?? []
    assert.ok(matches.length > 0, `${skillPath} must reference at least one ovs_* MCP tool`)
    for (const ref of new Set(matches)) {
      assert.ok(exportedToolSet.has(ref), `${skillPath} references unknown MCP tool "${ref}"`)
      coveredTools.add(ref)
    }
    assert.match(content, /Director Taste Ten Commandments/)
    assert.match(content, />=\s*85/)
    assert.match(content, /\bD6_visual_purity\b/)
    assert.match(content, /\bovs_extract_aesthetic_contact_sheet\b/)
    assert.doesNotMatch(content, /\borca\s*\./, `${skillPath} must not reference direct orca.* globals`)
  }

  for (const skillName of EXPECTED_OPERATOR_SKILLS) {
    const skillDir = path.join(SKILLS_DIR, skillName)
    const skillPath = path.join(skillDir, 'SKILL.md')
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`)
    const indexContent = fs.readFileSync(skillPath, 'utf8')
    const fm = parseFrontmatter(indexContent, skillPath)
    assert.equal(fm.name, skillName, `${skillPath} frontmatter name must equal "${skillName}"`)
    assert.ok(
      typeof fm.description === 'string' && fm.description.length >= 24,
      `${skillPath} frontmatter must include a meaningful description`
    )
    for (const relFile of EXPECTED_OPERATOR_MANUAL_FILES) {
      const manualPath = path.join(skillDir, relFile)
      assert.ok(fs.existsSync(manualPath), `Missing operator manual file ${manualPath}`)
      const manualText = fs.readFileSync(manualPath, 'utf8')
      assert.ok(manualText.trim().length > 0, `Operator manual file must be non-empty: ${manualPath}`)
      assert.doesNotMatch(manualText, /\borca\s*\./, `${manualPath} must not reference direct orca.* globals`)
      const matches = manualText.match(/\bovs_[a-z0-9_]+\b/g) ?? []
      for (const ref of new Set(matches)) {
        assert.ok(
          exportedToolSet.has(ref),
          `${manualPath} references unknown MCP tool "${ref}" not exported by src/mcp-server.mjs`
        )
        coveredTools.add(ref)
      }
    }
  }

  // Ensure every workflow/aesthetic MCP tool is referenced by at least one bundled skill
  for (const toolName of exportedToolSet) {
    if (AESTHETIC_STORE_ONLY_TOOLS.has(toolName) || UNIVERSAL_PROVIDER_TOOLS.has(toolName)) continue
    assert.ok(
      coveredTools.has(toolName),
      `Exported MCP tool "${toolName}" is not referenced by any workflow skill`
    )
  }

  // Verify OVS-19 4-phase Orca Bots Group brand clone SOP sections & QC tooling
  const cloneSkill = fs.readFileSync(path.join(SKILLS_DIR, 'ovs-brand-video-clone', 'SKILL.md'), 'utf8')
  assert.match(cloneSkill, /Orca Bots Group/)
  assert.match(cloneSkill, /Phase A:/)
  assert.match(cloneSkill, /Phase B:/)
  assert.match(cloneSkill, /Phase C:/)
  assert.match(cloneSkill, /Phase D:/)
  assert.match(cloneSkill, /ffprobe/)
  assert.match(cloneSkill, /ebur128/)

  // Verify OVS-20 All-in-One alignment across skills
  const pipelineSkill = fs.readFileSync(path.join(SKILLS_DIR, 'ovs-commercial-pipeline', 'SKILL.md'), 'utf8')
  for (const [label, body] of [
    ['ovs-commercial-pipeline', pipelineSkill],
    ['ovs-brand-video-clone', cloneSkill]
  ]) {
    assert.match(body, /botPresence/, `${label} must reference live botPresence updates`)
    assert.match(body, /botActions/, `${label} must reference live botActions updates`)
    assert.match(body, /ovs_apply_bot_patch/, `${label} must reference ovs_apply_bot_patch`)
    assert.match(body, /ovs_github_sync_action/, `${label} must reference ovs_github_sync_action`)
    assert.match(body, /\bvideo-studio\b/, `${label} must reference plugin key video-studio`)
  }

  // Verify Wave 3 TC-30 5-step DaVinci editing SOP in skills/ovs-timeline-edit/SKILL.md
  const timelineSkill = fs.readFileSync(path.join(SKILLS_DIR, 'ovs-timeline-edit', 'SKILL.md'), 'utf8')
  assert.match(timelineSkill, /Step 1/)
  assert.match(timelineSkill, /Step 2/)
  assert.match(timelineSkill, /Step 3/)
  assert.match(timelineSkill, /Step 4/)
  assert.match(timelineSkill, /Step 5/)
  assert.match(timelineSkill, /\bovs_get_active_session\b/)
  assert.match(timelineSkill, /\bovs_timeline_inspect\b/)
  assert.match(timelineSkill, /\bovs_propose_timeline_edit\b/)
  assert.match(timelineSkill, /\bovs_sync_needs_me\b/)
  assert.match(timelineSkill, /\bovs_select_shot_model\b/)
  assert.match(timelineSkill, /\b423 TRACK_LOCKED\b/)
  assert.match(timelineSkill, /\b409 REVISION_CONFLICT\b/)
  assert.match(timelineSkill, /\bripple_delete_clip\b/)
  assert.match(timelineSkill, /<= 18/)
  assert.match(timelineSkill, /J-Cut \/ L-Cut/)
  assert.match(timelineSkill, /Downbeat/i)
  assert.match(timelineSkill, /\bovs_list_transitions\b/)
  assert.match(timelineSkill, /\bovs_apply_transition\b/)
  assert.match(timelineSkill, /\bovs_apply_motion_graphic\b/)
  assert.match(timelineSkill, /\bovs_apply_ae_template\b/)
  assert.match(timelineSkill, /\bovs_list_3d_motion\b/)
  assert.match(timelineSkill, /\bovs_apply_3d_motion\b/)
  assert.match(timelineSkill, /\bovs_list_programmatic_motion\b/)
  assert.match(timelineSkill, /\bovs_apply_programmatic_motion\b/)
  assert.match(timelineSkill, /\bovs_probe_manim_connector\b/)
  assert.match(timelineSkill, /\bovs_list_math_explainer_templates\b/)
  assert.match(timelineSkill, /\bovs_apply_math_explainer\b/)
  assert.match(timelineSkill, /xfade/)
  assert.match(timelineSkill, /Anime\.js v4/)
  assert.match(timelineSkill, /ThorVG/)
  assert.match(timelineSkill, /Motion Canvas/)
})

test('Director skills contract: 6 MIT director skills, zero drift/miora/orca.*, stripped docs, THIRD_PARTY_NOTICES.md, and py_compile', () => {
  assert.equal(EXPECTED_DIRECTOR_SKILLS.length, 6)
  assert.equal(
    fs.existsSync(path.join(SKILLS_DIR, 'miora-video-studio')),
    false,
    'Excluded skills/miora-video-studio directory must not exist'
  )

  for (const skillName of EXPECTED_DIRECTOR_SKILLS) {
    const skillDir = path.join(SKILLS_DIR, skillName)
    const skillPath = path.join(skillDir, 'SKILL.md')
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`)
    const content = fs.readFileSync(skillPath, 'utf8')
    const fm = parseFrontmatter(content, skillPath)
    assert.equal(fm.name, skillName, `${skillPath} frontmatter name must equal "${skillName}"`)
    assert.ok(
      typeof fm.description === 'string' && fm.description.length >= 24,
      `${skillPath} frontmatter must include a meaningful description (>= 24 chars)`
    )

    for (const file of collectFilesRecursive(skillDir)) {
      const text = fs.readFileSync(file, 'utf8')
      assert.doesNotMatch(text, /\borca\s*\./, `${file} must not reference direct orca.* globals`)
      assert.doesNotMatch(text, /mcp__miora__|miora/i, `${file} must not reference miora or mcp__miora__* tools`)
      assert.doesNotMatch(text, /workbuddy/i, `${file} must not reference workbuddy`)
    }
  }

  // Stripped upstream process docs must remain absent from skills/seedance-motion-studio/
  const seedanceDir = path.join(SKILLS_DIR, 'seedance-motion-studio')
  for (const stripped of [
    'CHANGELOG.md',
    'IMPORT-NOTES.md',
    'INSTALL.md',
    'PHASE-2-SUMMARY.md',
    'tests/phase3-review.md'
  ]) {
    assert.equal(
      fs.existsSync(path.join(seedanceDir, stripped)),
      false,
      `Stripped process doc must remain absent: skills/seedance-motion-studio/${stripped}`
    )
  }

  // Root THIRD_PARTY_NOTICES.md MIT attribution + pinned upstream SHA + miora-video-studio exclusion rationale
  const noticesPath = path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md')
  assert.ok(fs.existsSync(noticesPath), 'Root THIRD_PARTY_NOTICES.md must exist')
  const notices = fs.readFileSync(noticesPath, 'utf8')
  assert.match(notices, /MIT License/)
  assert.match(notices, /Copyright \(c\) 2026 kangarooking/)
  assert.match(notices, /301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5/)
  assert.match(notices, /miora-video-studio/)
  assert.match(notices, /mcp__miora__\*/)
  for (const skillName of EXPECTED_DIRECTOR_SKILLS) {
    assert.ok(notices.includes(skillName), `THIRD_PARTY_NOTICES.md must list ${skillName}`)
  }

  assertNoPycacheInSkills('before py_compile')

  // All 4 Python scripts under skills/travel-skill/scripts/*.py must pass py_compile
  // writing bytecode ONLY into a temporary directory (never creating __pycache__ in the repo).
  const travelScriptsDir = path.join(SKILLS_DIR, 'travel-skill', 'scripts')
  const pyScripts = [
    'build_generation_packet.py',
    'lint_prompt.py',
    'lint_shot_manifest.py',
    'validate_timeline.py'
  ].map((name) => path.join(travelScriptsDir, name))

  for (const scriptPath of pyScripts) {
    assert.ok(fs.existsSync(scriptPath), `Missing Python helper ${scriptPath}`)
    const src = fs.readFileSync(scriptPath, 'utf8')
    assert.doesNotMatch(src, /\b(requests|urllib|http\.client|socket)\b/i, `${scriptPath} must be pure offline`)
  }

  const pyCompileScript = [
    'import pathlib, py_compile, sys, tempfile',
    'with tempfile.TemporaryDirectory() as tmp:',
    '    for idx, src in enumerate(sys.argv[1:]):',
    '        out = pathlib.Path(tmp) / f"{idx}_{pathlib.Path(src).name}c"',
    '        py_compile.compile(src, cfile=str(out), doraise=True)',
  ].join('\n')

  try {
    execFileSync('python3', ['-B', '-c', pyCompileScript, ...pyScripts], { stdio: 'pipe' })
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT') {
      // Skip only if runner truly lacks python3; macOS & Ubuntu GitHub runners provide python3.
    } else {
      throw err
    }
  }

  assertNoPycacheInSkills('after py_compile')
})
