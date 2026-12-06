"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import type { Locale } from "@/data/schemas";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SPEECH_LANG_MAP: Record<Locale, string> = {
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  en: "en-US",
};

const MIC_TITLES: Record<Locale, { idle: string; listening: string }> = {
  en: { idle: "Speak question (Voice input)", listening: "Listening… click to stop" },
  de: { idle: "Frage einsprechen (Spracheingabe)", listening: "Hört zu… klicken zum Stoppen" },
  fr: { idle: "Dicter la question (Voix)", listening: "Écoute en cours… cliquer pour arrêter" },
  it: { idle: "Detta la domanda (Voce)", listening: "In ascolto… clicca per fermare" },
};

interface VoiceMicButtonProps {
  locale: Locale;
  onTranscriptChange: (text: string) => void;
  onFinalSubmit?: (text: string) => void;
}

export function VoiceMicButton({
  locale,
  onTranscriptChange,
  onFinalSubmit,
}: VoiceMicButtonProps) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    setSupported(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));
    return () => {
      recRef.current?.stop();
    };
  }, []);

  if (!supported) return null;

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) return;

    const rec = new Ctor();
    rec.lang = SPEECH_LANG_MAP[locale];
    rec.interimResults = true;
    rec.continuous = false;

    rec.onresult = (ev) => {
      let full = "";
      let hasFinal = false;
      for (let i = 0; i < ev.results.length; i++) {
        const res = ev.results[i];
        full += res[0]?.transcript ?? "";
        if (res.isFinal) hasFinal = true;
      }
      const trimmed = full.trim();
      if (trimmed) {
        onTranscriptChange(trimmed);
        if (hasFinal && onFinalSubmit) {
          onFinalSubmit(trimmed);
        }
      }
    };

    rec.onerror = () => {
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
    };

    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const title = listening ? MIC_TITLES[locale].listening : MIC_TITLES[locale].idle;

  return (
    <button
      type="button"
      onClick={toggleMic}
      title={title}
      aria-label={title}
      className={`absolute top-1/2 right-2.5 inline-flex -translate-y-1/2 items-center justify-center rounded-lg p-1.5 transition-all ${
        listening
          ? "animate-pulse bg-red-600 text-white shadow-xs"
          : "text-slate-400 hover:bg-slate-100 hover:text-sky-600"
      }`}
    >
      {listening ? <Square className="h-3.5 w-3.5 fill-current" /> : <Mic className="h-4 w-4" />}
    </button>
  );
}
