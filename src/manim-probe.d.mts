export type ManimConnectorProbeResult = {
  available: boolean
  healthy: boolean
  probeReady: boolean
  renderEngine: 'builtin_offline_math_explainer'
  actualRenderEngine: null
  version: string | null
  binaryPath: string | null
  reason: string
  checkedAt: string
  silentBuiltinFallback: boolean
  upgradedFromBuiltin: boolean
}

export function probeManimConnector(): Promise<ManimConnectorProbeResult>
