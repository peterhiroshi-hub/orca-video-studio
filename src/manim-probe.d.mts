export type ManimConnectorProbeResult = {
  available: boolean
  healthy: boolean
  version: string | null
  binaryPath: string | null
  reason: string
  checkedAt: string
  silentBuiltinFallback: boolean
  upgradedFromBuiltin: boolean
}

export function probeManimConnector(): Promise<ManimConnectorProbeResult>
