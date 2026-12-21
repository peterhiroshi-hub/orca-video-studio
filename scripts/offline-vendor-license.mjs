const packages = '(?:remotion|@remotion/[^/"\'\\s]+|hyperframes|gsap|frei0r)'

export const forbiddenPackageSpecifier = new RegExp(`^${packages}(?:/|$)`, 'i')
export const forbiddenPackageModulePath = new RegExp(
  `/(?:node_modules|\\.pnpm)/${packages.replace('@remotion/', '@remotion[/+]')}(?:[\\/@]|$)`, 'i'
)
const forbiddenPackageText = new RegExp(`\\b${packages}\\b`, 'i')
const allowedSchemaLines = new Set([
  // Director protocol text only; package specifiers and module paths stay forbidden.
  '"2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"',
  '真实/HyperFrames产媒必用placeOnTrack或末尾ovs-actions import_local_media分轨上轨（禁仅贴路径，禁压扁替换 trk_v1），不得add_shot_clip冒充，禁大幅 glass_lower_third挡MP4的UI/字幕；独立V1/V2/A1/A2/S1非单MP4，字幕放S1，预算>$0直调工具，交接@成员名。',
  '真实录屏/HyperFrames 落盘用 import_local_media 绝对路径替换 trk_v1 占位或插入。不得以 add_shot_clip 冒充实片，禁大幅 glass_lower_third 遮挡全屏产品 MP4 的 UI/字幕。多 Bot 说明分工和后台交付。`;',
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
