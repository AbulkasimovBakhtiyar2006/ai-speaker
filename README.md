# AI Teacher - Interactive Kazakh Lesson 🤖🇰🇿

An interactive AI-led lesson application featuring a speaking Robot AI avatar that responds to voice commands in Kazakh language.

## Features

- **Voice Recognition**: Push-to-talk button using Web Speech API with Kazakh language support (`kk-KZ`)
- **AI Responses**: Powered by Google Gemini 2.0 Flash for intelligent, context-aware responses
- **Team Score Tracking**: Track scores for two teams (A and B) with increment/decrement buttons
- **Animated Robot Avatar**: SVG robot with CSS keyframe animations for a "talking mouth" effect
- **Dark Theme**: Clean, modern dark-themed dashboard
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, Tailwind CSS
- **Icons**: Lucide React
- **AI**: Google Gemini 3.0 Flash API
- **Voice**: Web Speech API (webkitSpeechRecognition)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- A Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. Clone the repository and navigate to the project:

```bash
cd ai-speaker
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Enter your Gemini API key when prompted (it will be stored in localStorage)

## Usage

1. **Enter API Key**: On first visit, enter your Gemini API key
2. **Voice Commands**: Hold the "Сөйлеу үшін басыңыз" (Press to speak) button and speak in Kazakh
3. **Team Scores**: Use the + and - buttons to adjust team scores
4. **AI Responses**: The robot will respond in Kazakh, with its mouth animating while "thinking"

## Browser Compatibility

- **Chrome**: Full support (recommended)
- **Edge**: Full support
- **Safari**: Limited voice recognition support
- **Firefox**: Voice recognition not supported

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main application page
├── components/
│   ├── ApiKeyInput.tsx  # API key input form
│   ├── RobotAvatar.tsx  # Animated robot SVG
│   ├── SpeechBubble.tsx # AI response bubble
│   ├── TeamScoreBoard.tsx # Score tracking
│   └── VoiceButton.tsx  # Push-to-talk button
├── hooks/
│   ├── useGeminiAI.ts   # Gemini API integration
│   └── useSpeechRecognition.ts # Web Speech API
└── types/
    └── speech-recognition.d.ts # TypeScript types
```

## Localization

All UI text is in Kazakh:
- Error messages
- Button labels  
- Loading states
- AI system prompts

## License

MIT
