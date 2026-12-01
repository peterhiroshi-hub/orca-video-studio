// Self-contained stylesheet for Orca Video Studio Custom Editor.
// Uses exclusively Orca CSS theme variables (--orca-*) — zero external fonts, CDN URLs, or fixed themes.

export const EDITOR_CSS = `
:root {
  color-scheme: dark light;
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100vh;
  background: var(--orca-background, #111318);
  color: var(--orca-foreground, #f2f4f8);
  font-family: var(--orca-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  font-size: 13px;
  line-height: 1.45;
}

.ovs-shell {
  max-width: 1120px;
  margin: 0 auto;
  padding: 16px 20px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ovs-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: var(--orca-card, #181b22);
  color: var(--orca-card-foreground, inherit);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  border-radius: var(--orca-radius, 10px);
}

.ovs-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ovs-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ovs-title {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.ovs-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ovs-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.14));
  background: var(--orca-muted, rgba(255, 255, 255, 0.06));
  color: var(--orca-muted-foreground, #a1a8b8);
}

.ovs-badge-ready {
  background: color-mix(in srgb, var(--orca-primary, #3b82f6) 14%, transparent);
  color: var(--orca-foreground, #f2f4f8);
  border-color: color-mix(in srgb, var(--orca-primary, #3b82f6) 40%, transparent);
}

.ovs-badge-accent {
  background: var(--orca-accent, rgba(59, 130, 246, 0.18));
  color: var(--orca-accent-foreground, inherit);
}

.ovs-stepper {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

@media (max-width: 720px) {
  .ovs-stepper {
    grid-template-columns: 1fr;
  }
}

.ovs-step-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--orca-radius, 10px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  background: var(--orca-card, #181b22);
  color: var(--orca-muted-foreground, #a1a8b8);
  cursor: pointer;
  text-align: left;
  font: inherit;
  transition: border-color 120ms ease, background 120ms ease;
}

.ovs-step-btn:hover {
  border-color: var(--orca-primary, #3b82f6);
  color: var(--orca-foreground, #f2f4f8);
}

.ovs-step-btn[aria-current="step"] {
  background: var(--orca-accent, rgba(59, 130, 246, 0.14));
  border-color: var(--orca-primary, #3b82f6);
  color: var(--orca-foreground, #f2f4f8);
}

.ovs-step-num {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  background: var(--orca-muted, rgba(255, 255, 255, 0.08));
  color: var(--orca-foreground, #f2f4f8);
  flex-shrink: 0;
}

.ovs-step-btn[aria-current="step"] .ovs-step-num {
  background: var(--orca-primary, #3b82f6);
  color: var(--orca-primary-foreground, #ffffff);
}

.ovs-step-meta {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.ovs-step-title {
  font-weight: 600;
  font-size: 13px;
}

.ovs-step-sub {
  font-size: 11px;
  opacity: 0.78;
}

.ovs-notice {
  padding: 10px 14px;
  border-radius: var(--orca-radius, 8px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.14));
  background: var(--orca-muted, rgba(255, 255, 255, 0.05));
  font-size: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.ovs-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 760px) {
  .ovs-grid-2 {
    grid-template-columns: 1fr;
  }
}

.ovs-card {
  background: var(--orca-card, #181b22);
  color: var(--orca-card-foreground, inherit);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  border-radius: var(--orca-radius, 10px);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ovs-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.ovs-card-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.ovs-muted {
  color: var(--orca-muted-foreground, #a1a8b8);
  font-size: 12px;
}

.ovs-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ovs-label {
  font-size: 12px;
  font-weight: 550;
  color: var(--orca-foreground, #f2f4f8);
}

.ovs-input,
.ovs-select,
.ovs-textarea {
  width: 100%;
  padding: 8px 10px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  border: 1px solid var(--orca-input, rgba(255, 255, 255, 0.18));
  background: var(--orca-background, #111318);
  color: var(--orca-foreground, #f2f4f8);
  font: inherit;
}

.ovs-textarea {
  resize: vertical;
  min-height: 76px;
}

.ovs-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.16));
  background: var(--orca-secondary, rgba(255, 255, 255, 0.08));
  color: var(--orca-secondary-foreground, inherit);
  font: inherit;
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}

.ovs-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ovs-btn-primary {
  background: var(--orca-primary, #3b82f6);
  color: var(--orca-primary-foreground, #ffffff);
  border-color: var(--orca-primary, #3b82f6);
}

.ovs-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
}

.ovs-clip-card {
  padding: 10px 12px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  background: var(--orca-background, #111318);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ovs-proposal-row {
  padding: 10px 12px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  background: var(--orca-background, #111318);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.ovs-slider-row {
  display: grid;
  grid-template-columns: 120px 1fr 52px;
  align-items: center;
  gap: 10px;
}

.ovs-slider-row input[type="range"] {
  width: 100%;
  accent-color: var(--orca-primary, #3b82f6);
}

.ovs-track-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  background: var(--orca-background, #111318);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
}

.ovs-track-bar {
  display: flex;
  gap: 4px;
  height: 22px;
  width: 100%;
}

.ovs-track-seg {
  border-radius: 4px;
  background: color-mix(in srgb, var(--orca-primary, #3b82f6) 26%, var(--orca-muted, #242936));
  border: 1px solid color-mix(in srgb, var(--orca-primary, #3b82f6) 45%, transparent);
  padding: 0 6px;
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
}

.ovs-code {
  margin: 0;
  padding: 12px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
  background: var(--orca-background, #111318);
  font-family: var(--orca-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  max-height: 220px;
  overflow: auto;
  white-space: pre-wrap;
}

.ovs-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: calc(var(--orca-radius, 8px) - 2px);
  background: var(--orca-background, #111318);
  border: 1px solid var(--orca-border, rgba(255, 255, 255, 0.12));
}
`
