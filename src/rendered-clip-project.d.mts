import type { CoreClip, CoreProjectDocument, CoreTrack } from './editor/vendor/workbench-ui.js'

export declare function appendRenderedClipToCoreTracks(
  project: CoreProjectDocument, proposal: Record<string, unknown>
): CoreTrack[] | null

export declare function buildRenderedCoreClip(
  proposal: Record<string, unknown>, fps: number, startSec: number
): CoreClip
