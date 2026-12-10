// Self-contained stylesheet overrides for Orca Video Studio Custom Editor.
// Maps Orca's live `--orca-*` CSS theme tokens onto the bundled `@ovs/workbench-ui`
// root shell (`.workbench-root[data-host-kind="orca-custom-editor"]`) with zero
// external fonts, zero CDN URLs, and full light/dark theme support.

export const ORCA_WORKBENCH_THEME_CSS = `
:root {
  color-scheme: dark light;
}

html,
body,
#ovs-workbench-root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: var(--orca-background, #0c0e13);
  color: var(--orca-foreground, #eef2ff);
  font-family: var(--orca-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
}

.workbench-root[data-host-kind="orca-custom-editor"] {
  --bg-app: var(--orca-background, #0c0e13);
  --bg-panel: var(--orca-card, #141821);
  --bg-elevated: var(--orca-secondary, #1b2130);
  --border-subtle: var(--orca-border, #283044);
  --text-primary: var(--orca-foreground, #eef2ff);
  --text-secondary: var(--orca-muted-foreground, #98a4be);
  --accent-cyan: var(--orca-primary, #38bdf8);
  font-family: var(--orca-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
}

.workbench-root[data-host-kind="orca-custom-editor"][data-theme="light"] {
  --bg-app: var(--orca-background, #f4f6fb);
  --bg-panel: var(--orca-card, #ffffff);
  --bg-elevated: var(--orca-secondary, #eef2f8);
  --border-subtle: var(--orca-border, #d6deeb);
  --text-primary: var(--orca-foreground, #111827);
  --text-secondary: var(--orca-muted-foreground, #4b5563);
  --accent-cyan: var(--orca-primary, #0284c7);
}

.workbench-root[data-host-kind="orca-custom-editor"] .timecode-readout {
  background: var(--orca-background, #0a0c10);
  font-family: var(--orca-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}

.workbench-root[data-host-kind="orca-custom-editor"] .btn-compact,
.btn-compact {
  white-space: nowrap;
}

@media (max-width: 820px) {
  .aio-topbar[data-carrier-mode="orca-plugin"] {
    gap: 8px;
  }

  .aio-topbar[data-carrier-mode="orca-plugin"] .aio-topbar-brand,
  .aio-topbar[data-carrier-mode="orca-plugin"] .aio-topbar-controls {
    gap: 5px;
  }

  .aio-topbar[data-carrier-mode="orca-plugin"] .aio-pill-btn {
    padding-inline: 8px;
  }

  .aio-topbar[data-carrier-mode="orca-plugin"] .aio-title-btn {
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
    text-align: left;
    line-height: 1.15;
  }

  .aio-topbar[data-carrier-mode="orca-plugin"] .aio-title-input {
    min-width: 0;
  }
}

.ovs-media-import-notice {
  max-width: calc(100% - 48px);
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid var(--orca-border, #283044);
  border-radius: 8px;
  background: var(--orca-card, #141821);
  color: var(--orca-foreground, #eef2ff);
}

.ovs-media-import-notice::backdrop {
  background: rgb(0 0 0 / 55%);
}

.ovs-media-import-notice p {
  margin: 0 0 12px;
}
`

// Retained alias for callers/tests importing `EDITOR_CSS`.
export const EDITOR_CSS = ORCA_WORKBENCH_THEME_CSS
