"use client";

import { useState, useCallback } from "react";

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

      // Try Gemini API directly via REST (more control over model selection)
      const models = ["gemini-3-flash"];
      
      for (const model of models) {
        try {
          console.log(`Trying model: ${model}`);
          
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                contents: [
                  {
                    parts: [{ text: fullPrompt }],
                  },
                ],
                generationConfig: {
                  temperature: 0.7,
                },
              }),
            }
          );

          const data = await response.json();

          if (!response.ok) {
            const errorMsg = data.error?.message || `HTTP ${response.status}`;
            console.warn(`Model ${model} failed: ${errorMsg}`);
            
            // If quota exceeded with limit 0, try next model
            if (response.status === 429 || response.status === 404) {
              continue;
            }
            throw new Error(errorMsg);
          }

          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            setResponse(text);
            setIsLoading(false);
            console.log(`Success with model: ${model}`);
            return text;
          }
        } catch (err) {
          console.warn(`Model ${model} error:`, err);
          continue;
        }
      }

      // All models failed - provide helpful error
      setError(
        "Барлық модельдер сәтсіз болды. API кілтіңізді тексеріңіз немесе https://aistudio.google.com/apikey сайтынан жаңа кілт алыңыз."
      );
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
