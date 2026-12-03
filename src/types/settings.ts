export interface WebhookPayload {
  url: string;
  enabled: boolean;
}

export interface Webhooks {
  addTextNote: WebhookPayload;
  addTodoNote: WebhookPayload;
  addKanbanNote: WebhookPayload;
  addCodeNote: WebhookPayload;
  updateNote: WebhookPayload;
  temporaryDeleteNote: WebhookPayload;
  deleteNote: WebhookPayload;
  restoreNote: WebhookPayload;
  createCategory: WebhookPayload;
  deleteCategory: WebhookPayload;
  updateCategory: WebhookPayload;
  exportData: WebhookPayload;
  importData: WebhookPayload;
  wipeData: WebhookPayload;
}

export interface VoiceRecognitionSettings {
  enabled: boolean;
  interimResults: boolean;
  /** On: the person stops the dictation. Off: a pause of `silenceSeconds` stops it. */
  continuous: boolean;
  /** Missing in settings saved before it existed: read it with `silenceSecondsOf()` (`@/utils/dictation`). */
  silenceSeconds?: number;
  language: string;
}

/** Where the notes sync: the user's own Firebase project, or a self-hosted FastMemo server (ADR-017). */
export type CloudProvider = "firebase" | "server";

export interface CloudSettings {
  /** Missing in settings saved before the self-hosted server existed: Firebase. Read it with `providerOf()`. */
  provider?: CloudProvider;
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  /** The FastMemo server's address (e.g. https://notes.example.com). */
  serverUrl?: string;
  /** Its access key: enrolls this device (which then gets its own token). */
  serverKey?: string;
}

export interface AIAssistantSettings {
  enabled: boolean;
  modelDownloaded: boolean;
  /** Earlier versions stored a Qwen 2.5 id (`qwen-0.5b` ...): `selectorAIAssistant` reads it as the tier replacing it. */
  selectedModel: "qwen3.5-0.8b" | "qwen3.5-2b" | "qwen3.5-4b";
}

export type NoteCreationMode = "simple" | "smart" | "adaptive";
export type NoteCreationType = "text" | "todo" | "code" | "kanban";

export interface NoteCreationSettings {
  mode: NoteCreationMode;
  smartType: NoteCreationType;
  lastUsedType: NoteCreationType;
  /** Show the always-present quick-note capture bar at the bottom of the home list. */
  quickNote: boolean;
}

export interface DeveloperModeSettings {
  enabled: boolean;
  unlimitedTextSpace: boolean;
  unlimitedKanbanColumns: boolean;
  unlimitedTrashTime: boolean;
  customAppIcon: string | null;
}

/** Where a new install is in the first-note tour: the add button, the editor, then the note list; "done" once it's over. */
export type TourStep = "create" | "write" | "explore" | "done";

export interface SettingsState {
  language: string;
  isIntroFinished: boolean;
  secretCode: string;
  isFingerprintEnabled: boolean;
  showHidden: boolean;
  isCloudSyncEnabled: boolean;
  cloudConnected: boolean;
  cloud: CloudSettings;
  webhooks: Webhooks;
  voiceRecognition: VoiceRecognitionSettings;
  aiAssistant: AIAssistantSettings;
  reportDate: string | null;
  /** The ISO dates of the reports sent in the last 24 hours (three a day, ADR-035). */
  reportLog: string[];
  developerMode: DeveloperModeSettings;
  noteCreation: NoteCreationSettings;
  /**
   * A new install's first-note tour (absent for everyone else, existing users included). It ends on "done", not on a
   * removed key: the settings are stored twice, and a key missing from one copy doesn't remove it from the other.
   */
  tour?: TourStep;
  /** The desktop window's zoom on this device, in percent (spec C.4); absent means 100. */
  desktopZoom?: number;
  /** The phone's reminders (spec D.5), this device only. */
  reminders?: ReminderSettings;
  /**
   * The note the widget shows on this phone (spec D.6). Kept when the note can't be shown for a while (protected, hidden,
   * trashed): it comes back when it can. Removing it writes null, never deletes the key (the settings are stored twice).
   */
  widgetNoteId?: string | null;
}

export interface ReminderSettings {
  /** The "be on time" question was shown. */
  exactAsked?: boolean;
  /** The home's question after a sync was answered (either way): it is asked once. */
  syncAsked?: boolean;
  /** The exact-alarm access at the last reconcile. */
  exact?: boolean;
}
