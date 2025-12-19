"use client";

import { Mic, MicOff, Loader2 } from "lucide-react";

interface VoiceButtonProps {
  isListening: boolean;
  isProcessing: boolean;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
}

export default function VoiceButton({
  isListening,
  isProcessing,
  isSupported,
  onStart,
  onStop,
}: VoiceButtonProps) {
  if (!isSupported) {
    return (
      <button
        disabled
        className="flex items-center space-x-2 px-6 py-3 rounded-full bg-slate-700 text-slate-400 cursor-not-allowed"
      >
        <MicOff className="w-6 h-6" />
        <span>Қолдау көрсетілмейді</span>
      </button>
    );
  }

  if (isProcessing) {
    return (
      <button
        disabled
        className="flex items-center space-x-2 px-6 py-3 rounded-full bg-primary-600 text-white cursor-wait"
      >
        <Loader2 className="w-6 h-6 animate-spin" />
        <span>Өңдеу...</span>
      </button>
    );
  }

  return (
    <button
      onMouseDown={onStart}
      onMouseUp={onStop}
      onMouseLeave={onStop}
      onTouchStart={onStart}
      onTouchEnd={onStop}
      className={`
        flex items-center space-x-2 px-6 py-3 rounded-full font-semibold
        transition-all duration-200 select-none
        ${
          isListening
            ? "bg-red-500 text-white pulse-recording scale-105"
            : "bg-primary-600 hover:bg-primary-500 text-white hover:scale-105"
        }
      `}
    >
      <Mic className={`w-6 h-6 ${isListening ? "animate-pulse" : ""}`} />
      <span>{isListening ? "Тыңдап жатырмын..." : "Сөйлеу үшін басыңыз"}</span>
    </button>
  );
}
