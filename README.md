# SunoSahi

**Samajhkar Suniye. Surakshit Rahiye.**

SunoSahi is a voice-first digital safety companion designed for elderly Indians (60+) to understand suspicious SMS, WhatsApp messages, and phone call claims, spot scam warning signs, and get one clear, practical next step in their preferred language.

## Main Features

- **Offline-First Scam Analysis Engine:** Deterministic TypeScript rule engine that detects OTP/PIN/CVV/password requests, KYC & account-block threats, suspicious links, UPI collect tricks, remote-access apps (AnyDesk/TeamViewer), lottery/processing-fee scams, urgency pressure, and authority impersonation.
- **Three-Part Clear Result:**
  1. **Iska matlab** — Simple explanation of what the message is doing.
  2. **Khatre ke sanket** — Up to 3 specific warning signs found in the message.
  3. **Aapko kya karna chahiye** — One clear, practical safety action.
- **Transparent Risk Classification:** Classifies messages as **High Risk**, **Suspicious**, or **No Obvious Warning Signs Detected** (never falsely claiming a message is "guaranteed safe"), with visible reasons.
- **Multilingual Support (5 Languages):** Hindi, Kannada, English, Tamil, and Telugu — with native explanations and `localStorage` persistence.
- **Voice Input & Spoken Output:** Uses the browser Web Speech API (`SpeechRecognition`) for voice typing and a matching installed browser voice for spoken results. If no matching voice is available, the translated written guidance stays visible with a fallback message. An optional server-side Azure TTS integration is present but has not been verified with live credentials.
- **Emergency Support:** One-tap `tel:1930` National Cybercrime Helpline, locally saved trusted family contact with one-tap calling, and an urgent 4-step response flow if an OTP was already shared or money was sent.
- **No paid service required:** Scam analysis, language switching, microphone input, browser speech, and written guidance work without cloud credentials. Azure TTS is optional and disabled unless server credentials are supplied.

## Technology Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lucide React Icons
- Browser Web Speech API (`SpeechRecognition` & matching `SpeechSynthesis` voices)
- Azure AI Speech Neural TTS (optional, server-side REST proxy)
- `localStorage` for language and family contact preferences
- Node.js 22 + Docker Compose (production frontend and TTS endpoint on port 3000)

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. No `.env` file or cloud account is required.

To run the production build locally:

```bash
npm run build
npm start
```

## Docker Installation

No `.env` file, API key, cloud account, subscription, or billing setup is required to start or use the app. Docker Compose passes empty Azure settings when they are not configured.

```bash
docker compose up --build
```

Open `http://localhost:3000` in your browser.

Azure TTS is an optional integration for developers who choose to configure it. Its server-only variables are `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`; they are not needed for the hackathon prototype. Cloud audio has not been tested with real credentials, and the app does not claim verified cloud voice support. Browser speech is used only when an installed voice matches the selected language; otherwise the app keeps the translated analysis on screen and displays a helpful message. Requests are limited to 3,000 characters and 20 per IP per minute when the optional endpoint is configured.

## Project Structure

```text
SunoSahi/
├── src/
│   ├── components/
│   │   ├── EmergencyPanel.tsx   # 1930 helpline, family contact, urgent OTP-shared flow
│   │   ├── Header.tsx           # Brand wordmark & 5-language switcher
│   │   └── ResultView.tsx       # 3-part result, TTS controls, reasons & disclaimer
│   ├── data/
│   │   ├── demoScenarios.ts     # 5 interactive demo scam/normal messages
│   │   └── translations.ts      # UI strings for Hindi, Kannada, English, Tamil, Telugu
│   ├── services/
│   │   ├── analysisService.ts   # Clean ScamAnalysisService interface + offline/proxy wrapper
│   │   ├── scamAnalyzer.ts      # Deterministic multi-indicator offline rules engine
│   │   └── speechService.ts     # Web Speech API recognition & synthesis helpers
│   ├── types/
│   │   └── index.ts             # Shared TypeScript interfaces
│   ├── App.tsx                  # Main application state & home/result views
│   ├── index.css                # Warm ivory & forest green accessible theme
│   └── main.tsx                 # React entry point
├── Dockerfile
├── docker-compose.yml
├── server/
│   ├── index.mjs                # Production static app and API server
│   ├── ttsHandler.mjs           # Validated Azure TTS proxy
│   └── ttsHandler.test.mjs      # TTS endpoint tests
├── .dockerignore
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

## How to Test the Demo Scenarios

1. Launch the app (`npm run dev` or `docker compose up --build`) and open `http://localhost:3000`.
2. Choose any language at the top (`हिन्दी / Hindi`, `ಕನ್ನಡ`, `English`, `தமிழ்`, or `తెలుగు`).
3. Scroll to **Udaharan (Try Demo Messages)** and tap any of the 5 examples:
   - **Fake Bank KYC & OTP Request** → Expect **HIGH RISK**
   - **Suspicious UPI Collect Request** → Expect **HIGH RISK**
   - **Fake Prize Demanding Processing Fee** → Expect **HIGH RISK**
   - **Courier Delivery with Suspicious Link** → Expect **HIGH RISK** (shortened link, urgency, and sender impersonation)
   - **Normal Bank Transaction Alert** → Expect **No Obvious Warning Signs Detected**
4. Tap **Check Message** to view the 3-section result, reasons, and listen using **Aawaz Mein Sunein / Listen to Result**.
5. Test the **Emergency Help** section at the bottom, including saving a family contact and clicking **I Already Shared an OTP or Sent Money**.

## Current Limitations

- **Browser Voice APIs:** `SpeechRecognition` is primarily supported in Chromium-based browsers (Chrome, Edge) over HTTPS or `localhost`, and may not be available in Firefox or some mobile webviews.
- **Device TTS voices:** Browser speech depends on matching voices installed on the device. If a selected-language voice is missing or fails, translated text remains available; Azure cloud audio is optional and not verified with real credentials.
- **Rule-Based Scope:** The offline engine uses deterministic pattern matching rather than an LLM, so highly novel scam phrasing without known indicators may be classified conservatively; users are always reminded that the result is guidance, not a guarantee.

## Verification

Run `npm test` for the TTS proxy checks and `npm run build` for the production frontend. `docker compose build` verifies the container image. A real cloud audio test additionally requires valid Azure credentials in `.env`.

The proxy tests use mocked audio and do not verify live Azure speech. No cloud setup is needed to test the core app.
