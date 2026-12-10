const packages = '(?:remotion|@remotion/[^/"\'\\s]+|hyperframes|gsap|frei0r)'

export const forbiddenPackageSpecifier = new RegExp(`^${packages}(?:/|$)`, 'i')
export const forbiddenPackageModulePath = new RegExp(
  `/(?:node_modules|\\.pnpm)/${packages.replace('@remotion/', '@remotion[/+]')}(?:[\\/@]|$)`, 'i'
)
export const forbiddenPackageImport = new RegExp(
  `(?:\\b(?:from|import)\\s*|\\b(?:import|require)\\s*\\(\\s*)["']${packages}(?:/[^"']*)?["']`, 'i'
)
