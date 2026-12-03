/**
 * How a dictation keeps the microphone open (Android). The speech engine is the phone's: it may end a session on a pause,
 * on silence before the first word, or refuse the continuous session altogether (some Samsung engines). The dictation
 * decides when it ends, the engine doesn't: an end nobody asked for starts the engine again, and an engine that fails at
 * once (or a chosen service that hears nothing twice before the first word) makes room for the next configuration. Pure: the dictation button
 * feeds it the facts.
 */

/** One way to run the engine: a recognition service (null: the phone's default) and its continuous session or not. */
export interface EngineConfig {
  service: string | null;
  continuous: boolean;
}

/** Google's recognition services, preferred when the phone's default is another one (the Google app first). */
export const GOOGLE_SERVICES = ["com.google.android.googlequicksearchbox", "com.google.android.tts"];

/** A session that ends sooner than this, having heard nothing, failed: the next try changes configuration. */
export const QUICK_FAILURE_MS = 2000;
/** Before the first word, "stop after a pause" waits at least this long: people take a moment to start. */
export const FIRST_WORDS_GRACE_MS = 15_000;
/** Sessions in a row that ran but heard nothing, before the first word, that make the dictation leave a chosen service. */
export const FRUITLESS_LIMIT = 2;
/** With the manual stop, the microphone gives up after this long without a word (it keeps the screen on meanwhile). */
export const MANUAL_IDLE_LIMIT_MS = 60_000;
/** Between an end and the restart, so the engine has let go of the microphone. */
export const RESTART_DELAY_MS = 300;
/** A resume tapped right after a stop waits this long at most for the stopped session's last words. */
export const STOP_END_WAIT_MS = 1500;
/** A session started while an older one may still speak ignores the older one's events until its "audiostart", or this. */
export const START_GATE_MS = 1500;
/** Someone talking to an engine that shows no words yet: the pause waits this much longer (a noise can start "speech"). */
export const SPEAKING_HOLD_MS = 20_000;
/** An engine that worked in this dictation and then fails at once is tried again this many times, this much later. */
export const QUICK_RETRY_LIMIT = 3;
export const QUICK_RETRY_DELAY_MS = 1000;

/** The pauses "stop after a pause" offers, in seconds, and the one a setting saved before them gets. */
export const SILENCE_SECONDS = [2, 3, 5, 10] as const;
export const DEFAULT_SILENCE_SECONDS = 3;

/** Errors no other configuration fixes: the microphone permission, a stop the dictation asked for. */
const FATAL_ERRORS = new Set(["not-allowed", "aborted"]);

/**
 * The configurations a dictation tries, best first: a Google service when the default is another engine and one is
 * installed, then the default engine continuous, then the default engine one sentence at a time (it ends on each
 * sentence, and the dictation starts it again).
 */
export function engineLadder(defaultService: string, services: string[]): EngineConfig[] {
  const ladder: EngineConfig[] = [];
  if (!defaultService.startsWith("com.google.")) {
    const google = GOOGLE_SERVICES.find((service) => services.includes(service));
    if (google) ladder.push({ service: google, continuous: true });
  }
  ladder.push({ service: null, continuous: true });
  ladder.push({ service: null, continuous: false });
  return ladder;
}

export interface SessionEnd {
  /** The error the engine reported in this session, if any. */
  error: string | null;
  /** How long the session ran. */
  sessionMs: number;
  /** Whether the session heard anything (words, or the engine saying speech began). */
  heard: boolean;
  /** Whether the dictation heard any words yet, in any session. */
  heardAny: boolean;
  /** Sessions in a row on this configuration that heard nothing, this one included. */
  fruitless: number;
  /** Sessions in a row that failed at once (see `QUICK_FAILURE_MS`), this one included. */
  quickFailures: number;
  /** Whether this configuration picks a service instead of the phone's default (the Google service `engineLadder` chose). */
  forcedService: boolean;
  /** Its configuration's place in the ladder, and how many there are. */
  step: number;
  steps: number;
  /** Since the last words of the dictation (or since it started listening, before any). */
  idleMs: number;
  /** How long without words ends the dictation: the pause setting, or the manual stop's limit. */
  idleLimitMs: number;
}

export type EndDecision = { restart: true; step: number; delayMs: number } | { restart: false };

const restartAt = (step: number, delayMs = RESTART_DELAY_MS): EndDecision => ({ restart: true, step, delayMs });

/** What to do when the engine ended a session that the person didn't stop. */
export function afterSessionEnd(end: SessionEnd): EndDecision {
  if (end.error && FATAL_ERRORS.has(end.error)) return { restart: false };

  const next = end.step + 1 < end.steps ? end.step + 1 : null;

  if (!end.heard && end.sessionMs < QUICK_FAILURE_MS) {
    // an engine that has already worked in this dictation is only busy (a restart too soon): the same one, a bit later;
    // one that never did gets one more try before the next configuration (a single hiccup shouldn't cost the engine)
    const retries = end.heardAny ? QUICK_RETRY_LIMIT : 1;
    if (end.quickFailures <= retries && end.idleMs < end.idleLimitMs) {
      return restartAt(end.step, QUICK_RETRY_DELAY_MS);
    }
    return next !== null ? restartAt(next) : { restart: false };
  }

  if (end.idleMs >= end.idleLimitMs) return { restart: false };

  // the service chosen instead of the phone's default runs but hears nothing (it may ignore the microphone it is given):
  // before the first word, back to the default. The default itself is never left for silence: the person may be thinking.
  if (end.forcedService && !end.heardAny && end.fruitless >= FRUITLESS_LIMIT && next !== null) {
    return restartAt(next);
  }
  return restartAt(end.step);
}

/** How long a pause stops the dictation: the setting, but never less than the grace before the first word. */
export function silenceLimitMs(silenceSeconds: number, heardAny: boolean): number {
  const ms = silenceSeconds * 1000;
  return heardAny ? ms : Math.max(ms, FIRST_WORDS_GRACE_MS);
}

/** The saved pause, or the default when it is missing or not one of the offered values. */
export function silenceSecondsOf(saved: number | undefined): number {
  return SILENCE_SECONDS.includes(saved as (typeof SILENCE_SECONDS)[number]) ? (saved as number) : DEFAULT_SILENCE_SECONDS;
}

/** The pause after `current` in the settings' cycle. */
export function nextSilenceSeconds(current: number): number {
  const index = SILENCE_SECONDS.indexOf(current as (typeof SILENCE_SECONDS)[number]);
  return SILENCE_SECONDS[(index + 1) % SILENCE_SECONDS.length];
}

/** The engine's tag for a language setting: Chinese was saved as "zh-CH", which no engine knows. */
export function speechLocale(tag: string): string {
  return tag === "zh-CH" ? "zh-CN" : tag;
}
