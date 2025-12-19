"use client";

import { useState, useCallback, useEffect, useRef } from "react";

interface UseSpeechSynthesisOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

interface UseSpeechSynthesisReturn {
  isSpeaking: boolean;
  isSupported: boolean;
  availableVoices: SpeechSynthesisVoice[];
  speak: (text: string) => void;
  stop: () => void;
}

export function useSpeechSynthesis({
  lang = "kk-KZ",
  rate = 1,
  pitch = 1,
  onStart,
  onEnd,
}: UseSpeechSynthesisOptions = {}): UseSpeechSynthesisReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load available voices
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }

    setIsSupported(true);

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
      
      // Log available voices for debugging
      console.log("Available voices:", voices.map(v => `${v.name} (${v.lang})`));
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const findBestVoice = useCallback((voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    // Priority order for finding the best voice for Kazakh
    // 1. Native Kazakh voice (rare)
    // 2. Good quality Russian voices (can pronounce Kazakh okay)
    // 3. Any Russian voice
    // 4. Turkish voice (similar sounds)
    
    // Preferred voice names (usually higher quality)
    const preferredVoices = [
      // Kazakh
      "Kazakh",
      "kk-KZ",
      // High quality Russian voices
      "Milena",     // macOS
      "Yuri",       // macOS  
      "Google русский", // Chrome
      "Microsoft Irina", // Windows
      "Microsoft Pavel", // Windows
      // Turkish (similar phonetics)
      "Yelda",      // macOS Turkish
      "Google Türkçe", // Chrome
    ];

    // Try to find preferred voices first
    for (const preferred of preferredVoices) {
      const voice = voices.find(v => 
        v.name.toLowerCase().includes(preferred.toLowerCase()) ||
        v.lang.toLowerCase().includes(preferred.toLowerCase())
      );
      if (voice) {
        console.log(`Selected voice: ${voice.name} (${voice.lang})`);
        return voice;
      }
    }

    // Fallback: find any Kazakh voice
    const kazakhVoice = voices.find(v => v.lang.startsWith("kk"));
    if (kazakhVoice) return kazakhVoice;

    // Fallback: find any Russian voice (female voices usually sound better)
    const russianFemale = voices.find(v => 
      v.lang.startsWith("ru") && v.name.toLowerCase().includes("female")
    );
    if (russianFemale) return russianFemale;

    const russianVoice = voices.find(v => v.lang.startsWith("ru"));
    if (russianVoice) return russianVoice;

    // Fallback: Turkish voice
    const turkishVoice = voices.find(v => v.lang.startsWith("tr"));
    if (turkishVoice) return turkishVoice;

    // Last resort: default voice
    return voices[0] || null;
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !window.speechSynthesis) {
        console.warn("Speech synthesis not supported");
        return;
      }

      // Stop any current speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;

      // Get current voices
      const voices = window.speechSynthesis.getVoices();
      const bestVoice = findBestVoice(voices);
      
      if (bestVoice) {
        utterance.voice = bestVoice;
        utterance.lang = bestVoice.lang;
      } else {
        utterance.lang = lang;
      }

      // Slightly slower rate for better clarity
      utterance.rate = rate * 0.9;
      utterance.pitch = pitch;

      utterance.onstart = () => {
        setIsSpeaking(true);
        onStart?.();
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        onEnd?.();
      };

      utterance.onerror = (event) => {
        console.error("Speech synthesis error:", event);
        setIsSpeaking(false);
        onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
    },
    [lang, rate, pitch, onStart, onEnd, findBestVoice]
  );

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    isSpeaking,
    isSupported,
    availableVoices,
    speak,
    stop,
  };
}
