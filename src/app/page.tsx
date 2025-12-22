"use client";

import { useState, useCallback, useEffect } from "react";
import { AlertCircle, RefreshCw, Volume2, VolumeX } from "lucide-react";
import RobotAvatar from "@/components/RobotAvatar";
import TeamScoreBoard from "@/components/TeamScoreBoard";
import SpeechBubble from "@/components/SpeechBubble";
import VoiceButton from "@/components/VoiceButton";
import ApiKeyInput from "@/components/ApiKeyInput";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useGeminiAI } from "@/hooks/useGeminiAI";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";

const STORAGE_KEY = "gemini_api_key";
const DEFAULT_API_KEY = "AIzaSyBuw2a8UTra2vG04sjLDUa8e_-g1hq2EV8";

export default function Home() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isKeyLoaded, setIsKeyLoaded] = useState(false);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [aiMessage, setAiMessage] = useState("Сәлем! Мен AI мұғаліммін. Сұрақтарыңызды қазақша сұраңыз!");

  // Load API key from localStorage or use default
  useEffect(() => {
    const savedKey = localStorage.getItem(STORAGE_KEY);
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      setApiKey(DEFAULT_API_KEY);
    }
    setIsKeyLoaded(true);
  }, []);

  const handleApiKeySubmit = (key: string) => {
    localStorage.setItem(STORAGE_KEY, key);
    setApiKey(key);
  };

  const handleClearApiKey = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey(null);
  };

  const { isLoading: isAILoading, error: aiError, generateResponse } = useGeminiAI({
    apiKey: apiKey || undefined,
  });

  // Text-to-Speech for AI responses
  const { isSpeaking, speak, stop: stopSpeaking } = useSpeechSynthesis({
    lang: "kk-KZ",
    rate: 1,
    pitch: 1,
  });

  const handleSpeechResult = useCallback(
    async (transcript: string) => {
      if (!transcript.trim()) return;

      // Stop any current speech before getting new response
      stopSpeaking();

      const systemPrompt = `Сіз AI мұғалімісіз. Қысқаша және тек қазақ тілінде жауап беріңіз. Достық және көмектескіш болыңыз. Ұпайларды айтпаңыз, тек сұраққа жауап беріңіз. Анықтама: A тобы: ${scores[0]} ұпай, B тобы: ${scores[1]} ұпай.`;

      const response = await generateResponse(transcript, systemPrompt);
      if (response) {
        setAiMessage(response);
        // Speak the AI response
        speak(response);
      }
    },
    [scores, generateResponse, speak, stopSpeaking]
  );

  const {
    isListening,
    interimTranscript,
    error: speechError,
    isSupported,
    startListening,
    stopListening,
  } = useSpeechRecognition({
    lang: "kk-KZ",
    onResult: handleSpeechResult,
  });

  const handleScoreChange = (teamIndex: 0 | 1, delta: number) => {
    setScores((prev) => {
      const newScores: [number, number] = [...prev];
      newScores[teamIndex] = Math.max(0, prev[teamIndex] + delta);
      return newScores;
    });
  };

  const teams: [{ name: string; score: number; color: string }, { name: string; score: number; color: string }] = [
    { name: "A тобы", score: scores[0], color: "text-blue-400" },
    { name: "B тобы", score: scores[1], color: "text-emerald-400" },
  ];

  // Robot talks when AI is loading OR when speaking
  const isRobotTalking = isAILoading || isSpeaking;

  // Show loading while checking for stored API key
  if (!isKeyLoaded) {
    return (
      <main className="min-h-screen bg-dark-400 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </main>
    );
  }

  // Show API key input if no key is available (shouldn't happen with default key)
  if (!apiKey) {
    return (
      <main className="min-h-screen bg-dark-400 flex items-center justify-center p-4">
        <ApiKeyInput onSubmit={handleApiKeySubmit} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dark-400 flex flex-col">
      {/* Header */}
      <header className="glass-card border-b border-slate-700/50 px-4 py-3 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white flex items-center space-x-2">
            <Volume2 className="w-6 h-6 text-primary-400" />
            <span>AI Мұғалім</span>
          </h1>
          <div className="flex items-center space-x-3">
            {/* Stop speaking button */}
            {isSpeaking && (
              <button
                onClick={stopSpeaking}
                className="text-sm text-red-400 hover:text-red-300 transition-colors flex items-center space-x-1"
              >
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">Тоқтату</span>
              </button>
            )}
            <button
              onClick={handleClearApiKey}
              className="text-sm text-slate-400 hover:text-white transition-colors flex items-center space-x-1"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">API кілтін өзгерту</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 p-4 lg:p-8">
        {/* Left side - Robot and Speech */}
        <div className="flex flex-col items-center space-y-6">
          {/* Robot Avatar - animates when speaking */}
          <RobotAvatar isTalking={isRobotTalking} size="lg" />

          {/* Speech Bubble */}
          <SpeechBubble message={aiMessage} isLoading={isAILoading} />

          {/* Speaking indicator */}
          {isSpeaking && (
            <div className="flex items-center space-x-2 text-primary-400">
              <Volume2 className="w-5 h-5 animate-pulse" />
              <span className="text-sm">Сөйлеп жатыр...</span>
            </div>
          )}

          {/* Interim transcript display */}
          {isListening && interimTranscript && (
            <div className="glass-card rounded-lg px-4 py-2 max-w-md text-center">
              <p className="text-slate-300 text-sm italic">
                &ldquo;{interimTranscript}&rdquo;
              </p>
            </div>
          )}
        </div>

        {/* Right side - Controls */}
        <div className="flex flex-col items-center space-y-8">
          {/* Team Scores */}
          <TeamScoreBoard teams={teams} onScoreChange={handleScoreChange} />

          {/* Voice Button */}
          <div className="flex flex-col items-center space-y-3">
            <VoiceButton
              isListening={isListening}
              isProcessing={isAILoading}
              isSupported={isSupported}
              onStart={startListening}
              onStop={stopListening}
            />

            {/* Hint text */}
            <p className="text-slate-500 text-sm text-center max-w-xs">
              Сұрақ қою үшін батырманы басып, сөйлеңіз
            </p>
          </div>

          {/* Error display */}
          {(speechError || aiError) && (
            <div className="glass-card rounded-lg px-4 py-3 max-w-md border border-red-500/30 bg-red-500/10">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-300 text-sm">{speechError || aiError}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="glass-card border-t border-slate-700/50 px-4 py-3">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-500 text-sm">
            Қазақ тілінде дауыспен басқарылатын AI мұғалім
          </p>
        </div>
      </footer>
    </main>
  );
}
