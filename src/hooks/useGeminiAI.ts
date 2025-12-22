"use client";

import { useState, useCallback } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface UseGeminiAIOptions {
  apiKey?: string;
}

interface UseGeminiAIReturn {
  isLoading: boolean;
  error: string | null;
  response: string;
  generateResponse: (prompt: string, context?: string) => Promise<string | null>;
  clearResponse: () => void;
}

const DEFAULT_API_KEY = "AIzaSyBuw2a8UTra2vG04sjLDUa8e_-g1hq2EV8";

export function useGeminiAI({ apiKey }: UseGeminiAIOptions = {}): UseGeminiAIReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState("");

  const generateResponse = useCallback(
    async (prompt: string, context?: string): Promise<string | null> => {
      const key = apiKey || DEFAULT_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

      if (!key) {
        const errorMsg = "API кілті табылмады.";
        setError(errorMsg);
        return null;
      }

      setIsLoading(true);
      setError(null);

      const systemPrompt = context || "Сіз AI мұғалімісіз. Қысқаша және тек қазақ тілінде жауап беріңіз.";
      const fullPrompt = `${systemPrompt}\n\nПайдаланушы сұрағы: ${prompt}`;

      try {
        // 1. Инициализируем SDK
        const genAI = new GoogleGenerativeAI(key);

        // 2. Получаем самую новую модель
        const model = genAI.getGenerativeModel({ 
          // 🔥 СТАВИМ ТОПЧИК: меняем старую 1.5 на монстра 3.0
          model: "gemini-3.0-flash", 
          
          // ⚠️ ОБЯЗАТЕЛЬНО для работы прямо из браузера (без бэкенда)
          dangerouslyAllowBrowser: true 
        } as any);

        console.log(`Trying model: gemini-3.0-flash`);

        const result = await model.generateContent({
          contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
          generationConfig: {
            temperature: 0.7,
          },
        });

        const response = await result.response;
        const text = response.text();

        if (text) {
          setResponse(text);
          setIsLoading(false);
          console.log(`Success with model: gemini-3.0-flash`);
          return text;
        }
      } catch (err: any) {
        console.warn(`Model error:`, err);
        const errorMsg = err?.message || "Белгісіз қате орын алды.";
        setError(errorMsg);
        setIsLoading(false);
        return null;
      }

      setIsLoading(false);
      return null;
    },
    [apiKey]
  );

  const clearResponse = useCallback(() => {
    setResponse("");
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    response,
    generateResponse,
    clearResponse,
  };
}
