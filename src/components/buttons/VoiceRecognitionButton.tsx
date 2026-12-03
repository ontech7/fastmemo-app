import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import * as Localization from "expo-localization";
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from "expo-speech-recognition";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppState, Keyboard, StyleSheet, TouchableOpacity, View } from "react-native";
import MicrophoneIcon from "react-native-heroicons/outline/MicrophoneIcon";
import { useSelector } from "react-redux";

import DictationSheet from "@/components/voice/DictationSheet";
import { cancelCommand, completedJsonStrings, createTextStream, generateEditorContent, prewarmContext } from "@/libs/ai";
import { supportedLanguages } from "@/libs/i18n";
import { selectorAIAssistant, selectorVoiceRecognition } from "@/slicers/settingsSlice";
import {
  afterSessionEnd,
  engineLadder,
  MANUAL_IDLE_LIMIT_MS,
  QUICK_FAILURE_MS,
  RESTART_DELAY_MS,
  SPEAKING_HOLD_MS,
  START_GATE_MS,
  silenceLimitMs,
  silenceSecondsOf,
  speechLocale,
  STOP_END_WAIT_MS,
} from "@/utils/dictation";
import { formatVoiceTranscript } from "@/utils/voiceTranscript";
import { toast } from "@/utils/toast";

import { BORDER, COLOR, SHADOW } from "@/constants/styles";

import type { ViewStyle } from "react-native";

import type { EngineConfig } from "@/utils/dictation";

const KEEP_AWAKE_TAG = "voice-recognition";

interface Props {
  /** Called once with the final, formatted dictation text when the user confirms. */
  onInsert: (text: string) => void;
  /** Offer a one-tap "clean up with AI" action in the dictation sheet (text notes). */
  aiCleanup?: boolean;
  /** The AI cleanup splits the dictation into checklist items, one per line (todo notes). */
  asItems?: boolean;
  /** Opens the dictation sheet once, when it turns true (a note opened to dictate: `@/libs/launch`). */
  openNow?: boolean;
  style?: ViewStyle;
}

/** How a checklist item shows in the sheet (`voiceTextToLines` drops the bullet on insert). */
const itemsToText = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

export default function VoiceRecognitionButton({
  onInsert,
  aiCleanup = false,
  asItems = false,
  openNow = false,
  style = {},
}: Props) {
  const { t } = useTranslation();

  const selectors = useSelector(selectorVoiceRecognition);
  const aiSettings = useSelector(selectorAIAssistant);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [finalText, setFinalText] = useState("");
  const [interim, setInterim] = useState("");
  // AI-cleaned text overrides the raw transcript in the preview until the user
  // dictates again or inserts it.
  const [cleanedText, setCleanedText] = useState<string | null>(null);
  // Why the last AI cleanup gave nothing (shown in the sheet: a toast would sit under it).
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState("en-US");

  const aiAvailable = aiCleanup && aiSettings.enabled && aiSettings.modelDownloaded;

  const activeLangRef = useRef(activeLang);
  activeLangRef.current = activeLang;

  // Each AI cleanup gets a number: a cancelled or superseded one never writes into the sheet.
  const aiRunRef = useRef(0);
  // `processing`, readable from the speech events and the unmount without waiting for a render
  const processingRef = useRef(false);
  // What the sheet showed before the cleanup started, put back if it is cancelled or fails.
  const beforeAIRef = useRef<string | null>(null);

  // Leaving the note mid-cleanup stops the model (it would keep the context busy for nothing) and drops its answer.
  useEffect(
    () => () => {
      aiRunRef.current++;
      if (processingRef.current) cancelCommand();
    },
    []
  );

  // The person wants the microphone open: an end the engine decides on starts it again (`afterSessionEnd`).
  const wantRef = useRef(false);
  // The engine configurations this dictation tries (`engineLadder`), and the one in use: one that failed isn't tried again.
  const ladderRef = useRef<EngineConfig[]>([{ service: null, continuous: true }]);
  const stepRef = useRef(0);
  // Sessions in a row on this configuration that heard nothing, and sessions in a row that failed at once.
  const fruitlessRef = useRef(0);
  const quickFailuresRef = useRef(0);
  // This button's session runs, from its start to its first end. Events while none runs (another note's dictation, a
  // second end) change nothing here.
  const sessionLiveRef = useRef(false);
  // A session was started while an older one may still speak (it was stopped, its end hasn't come) and the engine hasn't
  // confirmed the new one yet ("audiostart", or `START_GATE_MS`): what arrives meanwhile is the older session's, and its
  // words are dropped when a new dictation began (`discardOldRef`).
  const startPendingRef = useRef(false);
  const discardOldRef = useRef(false);
  const gateTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The person stopped a running session and its end hasn't come yet; a resume meanwhile waits for it.
  const stoppingRef = useRef(false);
  const resumeAfterStopRef = useRef(false);
  // The running session: when it started, whether it heard anything, the error it reported.
  const sessionStartRef = useRef(0);
  const sessionHeardRef = useRef(false);
  const sessionErrorRef = useRef<string | null>(null);
  // When the dictation last heard words (or started listening); whether it heard any in this dictation, and since the
  // person last tapped the microphone (the grace before the first word starts again on each tap).
  const lastHeardAtRef = useRef(0);
  const heardAnyRef = useRef(false);
  const heardSinceTapRef = useRef(false);
  // An engine that sends no interim results tells speech only by "speechstart"/"speechend": the pause waits meanwhile.
  const partialsSeenRef = useRef(false);
  const speakingRef = useRef(false);
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interimRef = useRef("");

  const silenceSeconds = silenceSecondsOf(selectors.silenceSeconds);
  // "Manual stop" off: a pause of `silenceSeconds` ends the dictation (the engine never decides it).
  const stopsOnPause = !selectors.continuous;

  const clearTimers = useCallback(() => {
    if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (gateTimerRef.current) clearTimeout(gateTimerRef.current);
    restartTimerRef.current = null;
    silenceTimerRef.current = null;
    gateTimerRef.current = null;
  }, []);

  const resolveLang = useCallback(
    () => (selectors.language !== "system" ? selectors.language : Localization.getLocales()[0]?.languageTag || "en-US"),
    [selectors.language]
  );

  /** The person (or a pause) stops the dictation: the engine hands over its last words, then ends. */
  const stopEngine = useCallback(() => {
    wantRef.current = false;
    resumeAfterStopRef.current = false;
    clearTimers();
    if (sessionLiveRef.current) {
      stoppingRef.current = true;
      try {
        ExpoSpeechRecognitionModule.stop();
      } catch {
        // already stopped
      }
    }
    deactivateKeepAwake(KEEP_AWAKE_TAG);
    setListening(false);
  }, [clearTimers]);

  /** Counts the pause from the last words heard: called again on each word, and after a restart. */
  const armSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = null;
    if (!stopsOnPause || !wantRef.current) return;
    // someone is talking to an engine that shows no words yet: the pause waits for them (bounded: a noise starts "speech")
    const hold = speakingRef.current && !partialsSeenRef.current ? SPEAKING_HOLD_MS : 0;
    const limit = silenceLimitMs(silenceSeconds, heardSinceTapRef.current) + hold;
    const left = Math.max(0, limit - (Date.now() - lastHeardAtRef.current));
    silenceTimerRef.current = setTimeout(stopEngine, left);
  }, [stopsOnPause, silenceSeconds, stopEngine]);

  /**
   * Starts a session with the configuration in use. `gate`: an older session may still send events (see
   * `startPendingRef`); `discardOld`: its last words don't belong here (a new dictation).
   */
  const launchSession = useCallback(
    (gate: boolean, discardOld = false) => {
      const config = ladderRef.current[stepRef.current] ?? { service: null, continuous: true };
      sessionStartRef.current = Date.now();
      sessionHeardRef.current = false;
      sessionErrorRef.current = null;
      speakingRef.current = false;
      sessionLiveRef.current = true;
      startPendingRef.current = gate;
      discardOldRef.current = gate && discardOld;
      if (gateTimerRef.current) clearTimeout(gateTimerRef.current);
      gateTimerRef.current = gate
        ? setTimeout(() => {
            gateTimerRef.current = null;
            startPendingRef.current = false;
            discardOldRef.current = false;
          }, START_GATE_MS)
        : null;
      try {
        ExpoSpeechRecognitionModule.start({
          lang: speechLocale(activeLangRef.current),
          // always asked for: the words arriving are what tells a pause from speech; the setting only hides them
          interimResults: true,
          continuous: config.continuous,
          maxAlternatives: 1,
          ...(config.service ? { androidRecognitionServicePackage: config.service } : null),
        });
      } catch (error) {
        // the options didn't reach the engine: no session, no end to wait for
        console.warn("Speech recognition could not start:", error);
        sessionLiveRef.current = false;
        startPendingRef.current = false;
        wantRef.current = false;
        clearTimers();
        deactivateKeepAwake(KEEP_AWAKE_TAG);
        setListening(false);
      }
    },
    [clearTimers]
  );

  const scheduleLaunch = useCallback(
    (delayMs: number) => {
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
      restartTimerRef.current = setTimeout(() => {
        restartTimerRef.current = null;
        if (wantRef.current) launchSession(false);
      }, delayMs);
    },
    [launchSession]
  );

  useSpeechRecognitionEvent("audiostart", () => {
    if (!startPendingRef.current) return;
    // the engine took this session: from here on, what arrives is its own
    startPendingRef.current = false;
    discardOldRef.current = false;
    if (gateTimerRef.current) clearTimeout(gateTimerRef.current);
    gateTimerRef.current = null;
    sessionStartRef.current = Date.now();
  });

  useSpeechRecognitionEvent("result", (event) => {
    if (!sessionLiveRef.current && !stoppingRef.current) return;
    const transcript = event.results[0]?.transcript ?? "";
    const previousSession = startPendingRef.current;
    if (previousSession && discardOldRef.current) return;

    // new speech discards any AI-cleaned override (back to raw dictation); not the last words landing after the stop that
    // started a cleanup
    if (!processingRef.current) {
      setCleanedText(null);
      setAiNotice(null);
    }

    if (!previousSession) {
      sessionHeardRef.current = true;
      heardAnyRef.current = true;
      heardSinceTapRef.current = true;
      lastHeardAtRef.current = Date.now();
      if (event.isFinal) speakingRef.current = false;
      else partialsSeenRef.current = true;
      armSilenceTimer();
    }

    if (event.isFinal) {
      setFinalText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      interimRef.current = "";
      setInterim("");
    } else {
      interimRef.current = transcript;
      setInterim(transcript);
    }
  });

  useSpeechRecognitionEvent("speechstart", () => {
    if (!sessionLiveRef.current || startPendingRef.current) return;
    // the engine hears speech: it isn't deaf, even before its first words
    sessionHeardRef.current = true;
    speakingRef.current = true;
    if (!partialsSeenRef.current) {
      lastHeardAtRef.current = Date.now();
      armSilenceTimer();
    }
  });

  useSpeechRecognitionEvent("speechend", () => {
    if (!sessionLiveRef.current || startPendingRef.current) return;
    speakingRef.current = false;
    if (!partialsSeenRef.current) {
      lastHeardAtRef.current = Date.now();
      armSilenceTimer();
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    if (!sessionLiveRef.current) return;
    if (startPendingRef.current) {
      // code -1: the engine couldn't start this session (its end follows); any other is the previous session's
      if (event.code !== -1) return;
      startPendingRef.current = false;
    }
    console.warn("Speech recognition error:", event.error, event.message);
    sessionErrorRef.current = event.error;
  });

  useSpeechRecognitionEvent("end", () => {
    // not this button's session, a second end, or the previous session's end arriving after a new start
    if (!sessionLiveRef.current || startPendingRef.current) return;
    sessionLiveRef.current = false;
    speakingRef.current = false;

    // words the engine showed but never confirmed (an error cut the session) stay in the dictation
    const pending = interimRef.current.trim();
    if (pending) {
      setFinalText((prev) => (prev ? `${prev} ${pending}` : pending));
      interimRef.current = "";
      setInterim("");
    }

    if (stoppingRef.current) {
      // the end of a session the person stopped; a resume tapped meanwhile starts now
      stoppingRef.current = false;
      if (resumeAfterStopRef.current) {
        resumeAfterStopRef.current = false;
        scheduleLaunch(RESTART_DELAY_MS);
      }
      return;
    }

    if (!wantRef.current) {
      setListening(false);
      deactivateKeepAwake(KEEP_AWAKE_TAG);
      return;
    }

    const now = Date.now();
    const sessionMs = now - sessionStartRef.current;
    const heard = sessionHeardRef.current;
    fruitlessRef.current = heard ? 0 : fruitlessRef.current + 1;
    quickFailuresRef.current = !heard && sessionMs < QUICK_FAILURE_MS ? quickFailuresRef.current + 1 : 0;
    const decision = afterSessionEnd({
      error: sessionErrorRef.current,
      sessionMs,
      heard,
      heardAny: heardAnyRef.current,
      fruitless: fruitlessRef.current,
      quickFailures: quickFailuresRef.current,
      forcedService: ladderRef.current[stepRef.current]?.service != null,
      step: stepRef.current,
      steps: ladderRef.current.length,
      idleMs: now - lastHeardAtRef.current,
      idleLimitMs: stopsOnPause ? silenceLimitMs(silenceSeconds, heardSinceTapRef.current) : MANUAL_IDLE_LIMIT_MS,
    });

    if (!decision.restart) {
      wantRef.current = false;
      clearTimers();
      setListening(false);
      deactivateKeepAwake(KEEP_AWAKE_TAG);
      return;
    }

    if (decision.step !== stepRef.current) {
      stepRef.current = decision.step;
      fruitlessRef.current = 0;
      quickFailuresRef.current = 0;
      partialsSeenRef.current = false;
    }
    // a pause that started before the end keeps counting (a cough may have held it)
    armSilenceTimer();
    scheduleLaunch(decision.delayMs);
  });

  const startEngine = useCallback(
    async (reset: boolean) => {
      const currentPermissions = await ExpoSpeechRecognitionModule.getMicrophonePermissionsAsync();
      let granted = currentPermissions.granted;
      if (!granted) {
        granted = (await ExpoSpeechRecognitionModule.requestMicrophonePermissionsAsync()).granted;
      }
      if (!granted) {
        setListening(false);
        return;
      }

      if (reset) {
        setFinalText("");
        setInterim("");
        interimRef.current = "";
        heardAnyRef.current = false;
        partialsSeenRef.current = false;
      }

      wantRef.current = true;
      heardSinceTapRef.current = false;
      fruitlessRef.current = 0;
      quickFailuresRef.current = 0;
      lastHeardAtRef.current = Date.now();
      setListening(true);
      activateKeepAwakeAsync(KEEP_AWAKE_TAG);
      armSilenceTimer();

      if (stoppingRef.current && !reset) {
        // the session just stopped hasn't handed over its last words: start once it has (or once it plainly won't; a late
        // end then arrives before the new session's "audiostart" and is ignored)
        resumeAfterStopRef.current = true;
        if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
        restartTimerRef.current = setTimeout(() => {
          restartTimerRef.current = null;
          stoppingRef.current = false;
          resumeAfterStopRef.current = false;
          // the stopped session may still end: its events are told apart until the new one starts
          if (wantRef.current) launchSession(true);
        }, STOP_END_WAIT_MS);
        return;
      }
      // a new dictation doesn't wait for the last one: its leftover words and end are dropped
      const olderMaySpeak = stoppingRef.current;
      stoppingRef.current = false;
      resumeAfterStopRef.current = false;
      launchSession(olderMaySpeak, true);
    },
    [armSilenceTimer, launchSession]
  );

  const openDictation = useCallback(async () => {
    if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
      toast(t("voicerecognition.not_available"));
      return;
    }

    const lang = resolveLang();
    setActiveLang(lang);
    activeLangRef.current = lang;

    let defaultService = "";
    let services: string[] = [];
    try {
      defaultService = ExpoSpeechRecognitionModule.getDefaultRecognitionService().packageName;
      services = ExpoSpeechRecognitionModule.getSpeechRecognitionServices();
    } catch {
      // the default engine, as before
    }
    ladderRef.current = engineLadder(defaultService, services);
    stepRef.current = 0;

    setCleanedText(null);
    setAiNotice(null);
    Keyboard.dismiss();
    setSheetOpen(true);
    // The user talks for a while: the model loads meanwhile, so the AI button answers at once.
    if (aiAvailable) prewarmContext(aiSettings.selectedModel);
    await startEngine(true);
  }, [resolveLang, startEngine, aiAvailable, aiSettings.selectedModel, t]);

  const openedNowRef = useRef(false);
  useEffect(() => {
    if (!openNow || openedNowRef.current) return;
    openedNowRef.current = true;
    void openDictation();
  }, [openNow, openDictation]);

  // Leaving the app stops the dictation (Android takes the microphone from an app in the background); leaving the note
  // drops the engine.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state !== "active" && wantRef.current) stopEngine();
    });
    return () => subscription.remove();
  }, [stopEngine]);

  useEffect(
    () => () => {
      const running = wantRef.current || sessionLiveRef.current;
      wantRef.current = false;
      sessionLiveRef.current = false;
      stoppingRef.current = false;
      clearTimers();
      if (running) {
        try {
          ExpoSpeechRecognitionModule.abort();
        } catch {
          // already stopped
        }
        deactivateKeepAwake(KEEP_AWAKE_TAG);
      }
    },
    [clearTimers]
  );

  const cancelAI = useCallback(() => {
    aiRunRef.current++;
    cancelCommand();
    processingRef.current = false;
    setProcessing(false);
    setCleanedText(beforeAIRef.current);
  }, []);

  const toggleListening = useCallback(() => {
    if (listening) {
      stopEngine();
    } else {
      if (processingRef.current) cancelAI();
      startEngine(false);
    }
  }, [listening, stopEngine, startEngine, cancelAI]);

  const closeAndReset = useCallback(() => {
    stopEngine();
    setSheetOpen(false);
    setFinalText("");
    setInterim("");
    interimRef.current = "";
    setCleanedText(null);
  }, [stopEngine]);

  // While the AI works, Cancel (or Back, or the backdrop) stops the AI and keeps the dictation: it never throws away what
  // the user said.
  const handleCancel = useCallback(() => {
    if (processing) cancelAI();
    else closeAndReset();
  }, [processing, cancelAI, closeAndReset]);

  const preview = useMemo(
    () =>
      formatVoiceTranscript(`${finalText} ${selectors.interimResults ? interim : ""}`.trim(), activeLang, { capitalize: true }),
    [finalText, interim, activeLang, selectors.interimResults]
  );

  // what the sheet shows: the AI-cleaned text if present, otherwise the raw formatted transcript
  const displayTranscript = cleanedText ?? preview;
  // what Insert and the AI take: the same, plus the words heard and not yet confirmed even when they are hidden (the
  // engine confirms them after the stop, too late for the note)
  const committedTranscript = useMemo(
    () => cleanedText ?? formatVoiceTranscript(`${finalText} ${interim}`.trim(), activeLang, { capitalize: true }),
    [cleanedText, finalText, interim, activeLang]
  );

  const handleConfirm = useCallback(() => {
    stopEngine();
    setSheetOpen(false);
    setFinalText("");
    setInterim("");
    interimRef.current = "";
    setCleanedText(null);
    if (committedTranscript) onInsert(committedTranscript);
  }, [stopEngine, committedTranscript, onInsert]);

  const handleConfirmWithAI = useCallback(async () => {
    stopEngine();
    if (!committedTranscript) return;

    const run = ++aiRunRef.current;
    beforeAIRef.current = cleanedText;
    processingRef.current = true;
    setProcessing(true);
    setAiNotice(null);
    // the cleaned text replaces the dictation word by word (item by item) as the model writes it
    const stream = createTextStream((text) => {
      const shown = asItems ? itemsToText(completedJsonStrings(text)) : text;
      if (run === aiRunRef.current && shown) setCleanedText(shown);
    });
    let cleaned: string | null = null;
    let error: string | undefined;
    try {
      const result = await generateEditorContent(
        asItems ? "transcript_to_items" : "clean_transcript",
        committedTranscript,
        stream.push
      );
      if (result.success && asItems && result.items?.length) cleaned = itemsToText(result.items);
      else if (result.success && !asItems && result.text) cleaned = result.text;
      else error = result.error;
    } catch (e) {
      console.warn("AI cleanup failed:", e);
    }
    stream.stop();
    if (run !== aiRunRef.current) return;
    // the user reviews the result in the sheet and taps Insert; a failure puts back what was there
    setCleanedText(cleaned ?? beforeAIRef.current);
    processingRef.current = false;
    setProcessing(false);
    if (!cleaned && error !== "cancelled") {
      setAiNotice(
        error === "implausible_output"
          ? t("ai.editor.no_improvement")
          : error === "too_long"
            ? t("ai.editor.too_long")
            : t("ai.editor.error")
      );
    }
  }, [stopEngine, committedTranscript, cleanedText, asItems, t]);

  const languageLabel = useMemo(() => {
    const prefix = activeLang.split("-")[0];
    return supportedLanguages[prefix]?.name ?? activeLang;
  }, [activeLang]);

  if (!selectors.enabled) return null;

  return (
    <>
      <View style={[styles.wrapper, style]}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.button}
          onPress={openDictation}
          accessibilityRole="button"
          accessibilityLabel={t("a11y.dictate")}
        >
          <MicrophoneIcon size={24} color={COLOR.softWhite} />
        </TouchableOpacity>
      </View>

      <DictationSheet
        visible={sheetOpen}
        listening={listening}
        processing={processing}
        transcript={displayTranscript}
        languageLabel={languageLabel}
        aiAvailable={aiAvailable}
        notice={aiNotice}
        onToggleListening={toggleListening}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        onConfirmWithAI={aiAvailable ? handleConfirmWithAI : undefined}
      />
    </>
  );
}

const BUTTON_SIZE = 40;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 100,
    right: 46,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BORDER.normal,
    backgroundColor: COLOR.accentMuted,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOW.fab,
  },
});
