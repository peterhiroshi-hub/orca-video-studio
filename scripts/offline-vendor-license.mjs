const packages = '(?:remotion|@remotion/[^/"\'\\s]+|hyperframes|gsap|frei0r)'

export const forbiddenPackageSpecifier = new RegExp(`^${packages}(?:/|$)`, 'i')
export const forbiddenPackageModulePath = new RegExp(
  `/(?:node_modules|\\.pnpm)/${packages.replace('@remotion/', '@remotion[/+]')}(?:[\\/@]|$)`, 'i'
)
const forbiddenPackageText = new RegExp(`\\b${packages}\\b`, 'i')
const externalEngineMetadata = new Set([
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
  // These are the exact generated lines backing Settings' optional BYO engine guidance.
  for (const line of text.split('\n')) {
    const match = line.match(forbiddenPackageText)
    if (match && !externalEngineMetadata.has(line.trim().replace(/,$/, ''))) return match[0]
  }
}
