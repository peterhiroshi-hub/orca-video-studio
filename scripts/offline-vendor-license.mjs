const packages = '(?:remotion|@remotion/[^/"\'\\s]+|hyperframes|gsap|frei0r)'

export const forbiddenPackageSpecifier = new RegExp(`^${packages}(?:/|$)`, 'i')
export const forbiddenPackageModulePath = new RegExp(
  `/(?:node_modules|\\.pnpm)/${packages.replace('@remotion/', '@remotion[/+]')}(?:[\\/@]|$)`, 'i'
)
const forbiddenPackageText = new RegExp(`\\b${packages}\\b`, 'i')
const allowedSchemaLines = new Set([
  // Director protocol text only; package specifiers and module paths stay forbidden.
  '"2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"',
  '真实/HyperFrames用import_local_media替换 trk_v1，不得add_shot_clip冒充，禁大幅 glass_lower_third挡MP4的UI/字幕。多Bot说明分工。',
  'engineId: "hyperframes"',
  'displayName: "HyperFrames"',
  'installHintCommand: "npx skills add heygen-com/hyperframes"',
  'engineId: "remotion"',
  'displayName: "Remotion (BYO)"',
  'installHintCommand: "npx skills add remotion-dev/skills"'
])

export function findForbiddenVendorPackage(text, file) {
  const found = text.match(forbiddenPackageText)
  if (!found || file !== 'core-schema.js') return found?.[0]
  // Match whole generated lines for director and Settings guidance.
  for (const line of text.split('\n')) {
    const match = line.match(forbiddenPackageText)
    if (match && !allowedSchemaLines.has(line.trim().replace(/,$/, ''))) return match[0]
  }
}
