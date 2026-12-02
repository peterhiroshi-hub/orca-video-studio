// Barrel export for the platform-agnostic custom editor shell.
// Zero direct host globals; all host runtime access is isolated in `src/adapters/orca-host-adapter.ts`.
export {
  buildActiveSessionPointer,
  FORCED_PLUGIN_CARRIER_MODE,
  mountCustomEditor,
  resolvePluginCarrierMode
} from './main'
export { escapeHtmlText, sanitizeRoomMessageText } from '../bridge-contract'
export {
  createOrcaWorkbenchHostAdapter,
  createWorkbenchUiHostAdapter,
  type ProjectSyncHandle,
  type SaveExportArtifactInput,
  type SaveExportArtifactResult,
  type WorkbenchHostAdapter,
  type WorkbenchHostKind
} from './host-adapter'
export {
  applyCoreProjectToEditorDocument,
  decodeEditorContent,
  editorDocumentToCoreProject,
  encodeEditorDocument,
  mergeEditorDocuments,
  startEditorSession,
  type EditorSessionCompat,
  type OvsEditorDocument,
  type OvsEditorFormat
} from './sync'
export { bindUndoRedoShortcuts, CommandHistory } from './history'
export { EDITOR_CSS, ORCA_WORKBENCH_THEME_CSS } from './styles'
