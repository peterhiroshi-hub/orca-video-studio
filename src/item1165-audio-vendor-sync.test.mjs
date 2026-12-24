// Item #1165 P0 plugin vendor sync regression suite:
// 1. Pinned Core SHA `13a4ec20665d9cb2633d5841544c208776f1384e` & 10/10 vendor chunks < 500 KiB (< 512,000 B)
// 2. Synced `ovs-engines.js` FFmpeg planner places `asetpts=PTS-STARTPTS` before `atrim`, emits `-profile:a aac_low`,
//    applies `volumeDb` / `alimiter`, and converges `mp4 + pcm_s16le` to AAC-LC
// 3. Synced `workbench-components.js` / `workbench-modals.js` include `preview-mute-toggle`,
//    `export-silent-precheck-warning`, and `export-audio-status-badge`

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createBlankStudioProject, createRationalTime, createTimeRange } from './editor/vendor/core-schema.js'
import * as ovsEngines from './editor/vendor/ovs-engines.js'
import { VENDOR_PROVENANCE } from './editor/vendor/workbench-ui.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '13a4ec20665d9cb2633d5841544c208776f1384e'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

function findPlanFfmpegRender() {
  const fn = Object.values(ovsEngines).find(
    (entry) =>
      typeof entry === 'function' &&
      entry.toString().includes('aac_low') &&
      entry.toString().includes('alimiter')
  )
  assert.equal(typeof fn, 'function', 'ovs-engines.js must export planFfmpegRender')
  return fn
}

test('Item #1165 (1): provenance pins 13a4ec20665d9cb2633d5841544c208776f1384e and all 10 vendor chunks are < 500 KiB', () => {
  const provenancePath = path.join(VENDOR_DIR, 'provenance.json')
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'))

  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...provenance.files.map((entry) => entry.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be strictly < 500 KiB (${STRICT_500_KIB} B)`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(createHash('sha256').update(content).digest('hex'), expectedHash, `${relPath} must keep 0-byte diff`)
  }
})

test('Item #1165 (2): synced ovs-engines.js FFmpeg planner fixes PTS-before-atrim, AAC-LC profile, volumeDb/alimiter, and mp4+pcm_s16le convergence', (t) => {
  const enginesCode = fs.readFileSync(path.join(VENDOR_DIR, 'ovs-engines.js'), 'utf8')
  assert.match(enginesCode, /\[\$\{[^}]+\}:a\]asetpts=PTS-STARTPTS,atrim=/)
  assert.match(enginesCode, /"-profile:a",\s*"aac_low"/)
  assert.match(enginesCode, /alimiter=limit=0\.95:attack=5:release=50/)
  assert.match(enginesCode, /volume=\$\{Number\([^)]+\.toFixed\(4\)\)\}dB/)
  assert.ok(enginesCode.includes('converged to aac (aac_low)'))

  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1165-planner-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const videoPath = path.join(tempRoot, 'v1.mp4')
  const audioPath = path.join(tempRoot, 'a1.wav')
  const outputDir = path.join(tempRoot, 'out')
  fs.writeFileSync(videoPath, '')
  fs.writeFileSync(audioPath, '')
  fs.mkdirSync(outputDir, { recursive: true })

  const planFfmpegRender = findPlanFfmpegRender()
  const project = createBlankStudioProject({ fps: 30, width: 1280, height: 720 })
  const dur = createRationalTime(60, 30)
  const zero = createRationalTime(0, 30)
  project.tracks[0].volumeDb = -3
  project.tracks[0].clips.push({
    id: 'clip_v1',
    name: 'Video 1',
    sourceRange: createTimeRange(zero, dur),
    timelineStart: zero,
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4', metadata: { hasAudio: true } },
    activeTakeId: null,
    takes: [],
    nodeGraphId: null,
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  })
  project.tracks[1].volumeDb = -6
  project.tracks[1].clips.push({
    id: 'clip_a1',
    name: 'Audio 1',
    sourceRange: createTimeRange(zero, dur),
    timelineStart: zero,
    mediaRef: { uri: audioPath, kind: 'audio', mimeType: 'audio/wav' },
    activeTakeId: null,
    takes: [],
    nodeGraphId: null,
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  })

  const plan = planFfmpegRender(
    project,
    {
      container: 'mp4',
      videoCodec: 'libx264',
      audioCodec: 'pcm_s16le',
      width: 1280,
      height: 720,
      fps: 30,
      bitrateKbps: 6000,
      pixelFormat: 'yuv420p',
      outputFileName: 'item1165-check.mp4'
    },
    {
      outputDir,
      strict: true,
      embeddedAudioPaths: new Set([videoPath]),
      localFilePaths: {
        [videoPath]: videoPath,
        [audioPath]: audioPath
      }
    }
  )

  assert.equal(plan.audioCodec, 'aac')
  assert.ok(plan.warnings.some((w) => w.includes('converged to aac (aac_low)')))

  const profileFlagIdx = plan.args.indexOf('-profile:a')
  assert.notEqual(profileFlagIdx, -1, 'FFmpeg args must include -profile:a')
  assert.equal(plan.args[profileFlagIdx + 1], 'aac_low')
  assert.equal(plan.args[plan.args.indexOf('-c:a') + 1], 'aac')

  const fcIdx = plan.args.indexOf('-filter_complex')
  assert.notEqual(fcIdx, -1, 'FFmpeg args must include -filter_complex')
  const filterComplex = plan.args[fcIdx + 1]
  assert.match(filterComplex, /\[0:a\]asetpts=PTS-STARTPTS,atrim=/)
  assert.ok(filterComplex.includes(',volume=-3dB'), `Expected V1 -3dB volume filter in ${filterComplex}`)
  assert.ok(filterComplex.includes(',volume=-6dB'), `Expected A1 -6dB volume filter in ${filterComplex}`)
  assert.ok(filterComplex.includes('alimiter=limit=0.95:attack=5:release=50'), `Expected alimiter in ${filterComplex}`)
})

test('Item #1165 (3): synced workbench-components.js and workbench-modals.js include mute toggle, preview media host, and export audio precheck/status markers', () => {
  const uiCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const componentsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const modalsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  const previewMediaBundle = `${uiCode}\n${componentsCode}`

  assert.ok(componentsCode.includes('preview-mute-toggle'), 'workbench-components.js missing preview-mute-toggle')
  assert.ok(previewMediaBundle.includes('data-ovs-preview-video'), 'synced UI missing data-ovs-preview-video')
  assert.ok(previewMediaBundle.includes('data-ovs-preview-audio'), 'synced UI missing data-ovs-preview-audio')
  assert.ok(
    previewMediaBundle.includes('data-ovs-preview-media-host'),
    'synced UI missing data-ovs-preview-media-host'
  )
  assert.ok(
    modalsCode.includes('export-silent-precheck-warning'),
    'workbench-modals.js missing export-silent-precheck-warning'
  )
  assert.ok(modalsCode.includes('export-audio-status-badge'), 'workbench-modals.js missing export-audio-status-badge')
})
