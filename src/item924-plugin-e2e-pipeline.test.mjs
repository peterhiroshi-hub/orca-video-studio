import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const editorDir = new URL('./editor/', import.meta.url)
const vendorDir = new URL('vendor/', editorDir)
const pinnedCore = 'b85a5d60316b3d7c3f76078ceaeb86016af770dc'
const chunks = [
  'anime-vendor.js',
  'core-schema.js',
  'ovs-engines.js',
  'react-vendor.js',
  'workbench-components.js',
  'workbench-modals.js',
  'workbench-ui.css',
  'workbench-ui.js',
  'workbench-ui-styles.js',
  'zod-vendor.js'
].sort()

test('Item #924 ships all ten pinned Core chunks with exact offline provenance', () => {
  const provenance = JSON.parse(readFileSync(new URL('provenance.json', vendorDir), 'utf8'))
  assert.equal(provenance.sourceCommit, pinnedCore)
  assert.equal(provenance.pinnedCommit, pinnedCore)
  assert.deepEqual(readdirSync(vendorDir).sort(), [...chunks, 'provenance.json'].sort())
  assert.deepEqual(provenance.files.map(({ file }) => file).sort(), chunks)
  for (const { file, bytes, sha256 } of provenance.files) {
    const content = readFileSync(new URL(file, vendorDir))
    assert.equal(content.length, bytes, file)
    assert.ok(content.length < 524_288, file)
    assert.equal(createHash('sha256').update(content).digest('hex'), sha256, file)
  }
})

test('Item #1029 strict export rejects unbound video and audio beyond a bound primary track', async () => {
  const { createInitialProject, WorkbenchStore } = await import('./editor/vendor/workbench-ui.js')
  const project = createInitialProject()
  const primary = project.tracks.find(t => t.kind === 'video')
  const audio = project.tracks.find(t => t.kind === 'audio').clips[0]
  const [bound, overlay] = primary.clips
  primary.clips = [bound]
  project.tracks.push({ ...primary, id: 'trk_v2', clips: [overlay] })
  audio.mediaRef = { kind: 'missing', uri: 'ovs://missing/voice' }
  const provider = new WorkbenchStore(project).exportProvider
  const spec = provider.createDefaultLocalRenderSpec(project)
  assert.throws(() => provider.planFfmpegRender(project, spec, {
    outputDir: '/tmp',
    allowSyntheticFallback: false,
    mediaPathMap: { [bound.mediaRef.uri]: '/media/real.mp4' }
  }), {
    code: 'UNBOUND_MEDIA_CLIPS',
    unboundClipIds: [overlay.id, audio.id],
    unboundClipNames: [overlay.name, audio.name]
  })
})

test('Item #1029 headless director context distinguishes real footage from storyboard placeholders', async () => {
  const { createBlankStudioProject, formatOvsChatContext } = await import('./editor/vendor/core-schema.js')
  const context = formatOvsChatContext({ project: createBlankStudioProject() })
  assert.match(context, /HyperFrames.*import_local_media.*替换 trk_v1/)
  assert.match(context, /不得(?:以\s*)?add_shot_clip.*禁大幅 glass_lower_third.*MP4.*字幕/)
  assert.ok(Buffer.byteLength(context) <= 3072)
})

test('Item #924 editor and vendor ship no external URLs or browser network APIs', () => {
  const editorFiles = readdirSync(editorDir, { recursive: true }).filter(
    (file) => /\.(?:ts|js|css)$/.test(file) && !/\.(?:d|test)\.ts$/.test(file)
  )
  for (const file of editorFiles) {
    const source = readFileSync(new URL(file, editorDir), 'utf8')
    assert.doesNotMatch(source, /https?:\/\/(?!127\.0\.0\.1(?=[:/])|localhost(?=[:/]))/i, file)
    assert.doesNotMatch(source, /\bfetch\s*\(|\.\s*fetch\b|\b(?:XMLHttpRequest|WebSocket)\b/, file)
  }
})

test('Item #924 preserves manifest grants and package files byte for byte', () => {
  // SHA-256 baselines from plugin main 5b026fbcdbe4c23bea9b2f2b8c36c70e73b91b63.
  const protectedFiles = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6'
  }
  for (const [file, sha256] of Object.entries(protectedFiles)) {
    const content = readFileSync(new URL(`../${file}`, import.meta.url))
    assert.equal(createHash('sha256').update(content).digest('hex'), sha256, file)
  }
})
