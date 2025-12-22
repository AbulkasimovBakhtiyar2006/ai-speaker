"use client";

interface SpeechBubbleProps {
  message: string;
  isLoading?: boolean;
}

export default function SpeechBubble({ message, isLoading = false }: SpeechBubbleProps) {
  return (
    <div className="speech-bubble max-w-4xl w-full max-h-[600px] overflow-y-auto">
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <span className="text-blue-100">Ойланып жатырмын</span>
          <div className="loading-dots flex space-x-1">
            <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
            <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
            <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
          </div>
        </div>
      ) : (
        <p className="text-white text-base leading-relaxed whitespace-pre-wrap break-words">
          {message}
        </p>
      )}
    </div>
  );
}
