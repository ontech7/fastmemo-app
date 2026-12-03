// How a dictation keeps the microphone open (src/utils/dictation.ts): which engine it tries, when an end starts the
// engine again, when a pause stops it. Pure module, bundled with esbuild.
// Run: node scripts/dictation.test.mjs

import { build } from "esbuild";
import os from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, "..", "src");
const out = join(os.tmpdir(), "dictation.bundle.mjs");

await build({
  stdin: { contents: `export * from "@/utils/dictation";`, resolveDir: src, loader: "ts" },
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: out,
  logLevel: "error",
  alias: { "@": src },
});

const {
  engineLadder,
  afterSessionEnd,
  silenceLimitMs,
  silenceSecondsOf,
  nextSilenceSeconds,
  speechLocale,
  QUICK_FAILURE_MS,
  FIRST_WORDS_GRACE_MS,
  FRUITLESS_LIMIT,
  QUICK_RETRY_LIMIT,
  QUICK_RETRY_DELAY_MS,
  MANUAL_IDLE_LIMIT_MS,
  DEFAULT_SILENCE_SECONDS,
} = await import(pathToFileURL(out).href);

let passed = 0;
let failed = 0;
const ok = (name, cond, detail) => {
  if (cond) {
    passed++;
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.log(`  ✗ ${name}${detail !== undefined ? `: ${JSON.stringify(detail)}` : ""}`);
  }
};

const GAPP = "com.google.android.googlequicksearchbox";
const GTTS = "com.google.android.tts";
const SAMSUNG = "com.samsung.android.bixby.agent";

console.log("\nthe engines a dictation tries");
{
  const l = engineLadder(SAMSUNG, [SAMSUNG, GTTS, GAPP]);
  ok(
    "a Samsung default with the Google app: the Google app first, then the default continuous, then one sentence at a time",
    l.length === 3 &&
      l[0].service === GAPP &&
      l[0].continuous &&
      l[1].service === null &&
      l[1].continuous &&
      l[2].service === null &&
      !l[2].continuous,
    l
  );
  const tts = engineLadder(SAMSUNG, [SAMSUNG, GTTS]);
  ok("without the Google app, Google's speech services", tts[0].service === GTTS, tts);
  const none = engineLadder(SAMSUNG, [SAMSUNG]);
  ok("no Google service installed: the default only", none.length === 2 && none[0].service === null, none);
  const google = engineLadder("com.google.android.as", [GAPP, GTTS, "com.google.android.as"]);
  ok("a Google default is left as it is", google.length === 2 && google[0].service === null, google);
  const unknown = engineLadder("", [GAPP]);
  ok("an unknown default with the Google app: the Google app", unknown[0].service === GAPP, unknown);
}

console.log("\nwhen the engine ends a session nobody stopped");
const base = {
  error: null,
  sessionMs: 6000,
  heard: true,
  heardAny: true,
  fruitless: 0,
  quickFailures: 0,
  forcedService: false,
  step: 0,
  steps: 3,
  idleMs: 1000,
  idleLimitMs: 3000,
};
{
  const d = afterSessionEnd(base);
  ok("a pause mid-sentence: the same engine again", d.restart && d.step === 0, d);

  const quick = afterSessionEnd({
    ...base,
    heard: false,
    heardAny: false,
    quickFailures: 2,
    sessionMs: QUICK_FAILURE_MS - 1,
    error: "client",
  });
  ok("a second failure at once, before any words: the next configuration", quick.restart && quick.step === 1, quick);

  const audio = afterSessionEnd({
    ...base,
    heard: false,
    heardAny: false,
    quickFailures: 2,
    sessionMs: 100,
    error: "audio-capture",
  });
  ok(
    "the service can't be reached (reported as audio-capture): the next configuration",
    audio.restart && audio.step === 1,
    audio
  );

  const hiccup = afterSessionEnd({ ...base, heard: false, heardAny: false, quickFailures: 1, sessionMs: 300, error: "busy" });
  ok(
    "a first failure at once, before any words: the same engine once more",
    hiccup.restart && hiccup.step === 0 && hiccup.delayMs === QUICK_RETRY_DELAY_MS,
    hiccup
  );

  const last = afterSessionEnd({
    ...base,
    heard: false,
    heardAny: false,
    quickFailures: 2,
    sessionMs: 100,
    step: 2,
    error: "client",
  });
  ok("a failure at once on the last configuration: stops", !last.restart, last);

  const denied = afterSessionEnd({ ...base, error: "not-allowed" });
  ok("no microphone permission: stops", !denied.restart, denied);

  const noSpeech = afterSessionEnd({
    ...base,
    heard: false,
    sessionMs: 5000,
    error: "no-speech",
    idleMs: 5000,
    idleLimitMs: FIRST_WORDS_GRACE_MS,
  });
  ok("silence before the first word, within the grace: listens again", noSpeech.restart && noSpeech.step === 0, noSpeech);

  const deaf = afterSessionEnd({
    ...base,
    forcedService: true,
    heard: false,
    heardAny: false,
    fruitless: FRUITLESS_LIMIT,
    sessionMs: 5000,
    error: "no-speech",
    idleMs: 10_000,
    idleLimitMs: FIRST_WORDS_GRACE_MS,
  });
  ok("an engine that hears nothing twice before the first word: the next configuration", deaf.restart && deaf.step === 1, deaf);

  const deafLast = afterSessionEnd({
    ...base,
    forcedService: true,
    heard: false,
    heardAny: false,
    fruitless: 5,
    step: 2,
    sessionMs: 5000,
    idleMs: 10_000,
    idleLimitMs: FIRST_WORDS_GRACE_MS,
  });
  ok(
    "hearing nothing on the last configuration: listens again until the grace ends",
    deafLast.restart && deafLast.step === 2,
    deafLast
  );

  const quietDefault = afterSessionEnd({
    ...base,
    heard: false,
    heardAny: false,
    fruitless: 4,
    sessionMs: 5000,
    error: "no-speech",
    idleMs: 10_000,
    idleLimitMs: FIRST_WORDS_GRACE_MS,
  });
  ok("the phone's own engine is never left for silence", quietDefault.restart && quietDefault.step === 0, quietDefault);

  const busy = afterSessionEnd({ ...base, heard: false, quickFailures: 1, sessionMs: 200, step: 2, error: "busy" });
  ok(
    "an engine that already worked and fails at once: the same one, a bit later",
    busy.restart && busy.step === 2 && busy.delayMs === QUICK_RETRY_DELAY_MS,
    busy
  );

  const busyMore = afterSessionEnd({ ...base, heard: false, quickFailures: QUICK_RETRY_LIMIT + 1, sessionMs: 200, step: 2 });
  ok("failing at once again and again: stops on the last configuration", !busyMore.restart, busyMore);

  const busyMid = afterSessionEnd({ ...base, heard: false, quickFailures: QUICK_RETRY_LIMIT + 1, sessionMs: 200, step: 0 });
  ok("...or moves to the next one", busyMid.restart && busyMid.step === 1, busyMid);

  const thinking = afterSessionEnd({
    ...base,
    heard: false,
    heardAny: true,
    fruitless: 4,
    sessionMs: 5000,
    idleLimitMs: MANUAL_IDLE_LIMIT_MS,
  });
  ok(
    "after words were heard, silent sessions keep the engine (it works: the person is thinking)",
    thinking.restart && thinking.step === 0,
    thinking
  );

  const pause = afterSessionEnd({ ...base, idleMs: 3000, idleLimitMs: 3000 });
  ok("the pause the setting allows has passed: stops", !pause.restart, pause);

  const manual = afterSessionEnd({ ...base, idleMs: 30_000, idleLimitMs: MANUAL_IDLE_LIMIT_MS });
  ok("manual stop, thinking for 30 s: listens again", manual.restart, manual);

  const gone = afterSessionEnd({ ...base, idleMs: MANUAL_IDLE_LIMIT_MS, idleLimitMs: MANUAL_IDLE_LIMIT_MS });
  ok("manual stop, a minute without a word: stops", !gone.restart, gone);

  const heardQuick = afterSessionEnd({ ...base, sessionMs: 500, heard: true });
  ok("a short session that heard words is not a failure", heardQuick.restart && heardQuick.step === 0, heardQuick);
}

console.log("\nthe pause that stops the dictation");
ok("after the first words, the setting", silenceLimitMs(2, true) === 2000);
ok("before them, at least the grace", silenceLimitMs(2, false) === FIRST_WORDS_GRACE_MS);
ok("even the longest pause waits the grace before them", silenceLimitMs(10, false) === FIRST_WORDS_GRACE_MS);
ok("a setting saved before the pause existed gets the default", silenceSecondsOf(undefined) === DEFAULT_SILENCE_SECONDS);
ok("a value not offered gets the default", silenceSecondsOf(7) === DEFAULT_SILENCE_SECONDS);
ok("an offered value stays", silenceSecondsOf(5) === 5);
ok("the cycle goes up and back to the start", nextSilenceSeconds(5) === 10 && nextSilenceSeconds(10) === 2);

console.log("\nthe engine's language");
ok("Chinese saved as zh-CH reaches the engine as zh-CN", speechLocale("zh-CH") === "zh-CN");
ok("the others as they are", speechLocale("fr-FR") === "fr-FR");

console.log(`\n=== ${passed} passed, ${failed} failed ===\n`);
process.exit(failed ? 1 : 0);
