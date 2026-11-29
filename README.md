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
- **Voice Input & Spoken Output:** Uses the browser Web Speech API (`SpeechRecognition`) for voice typing and `SpeechSynthesis` for reading results aloud, with honest fallbacks when browser support or voices are unavailable.
- **Emergency Support:** One-tap `tel:1930` National Cybercrime Helpline, locally saved trusted family contact with one-tap calling, and an urgent 4-step response flow if an OTP was already shared or money was sent.
- **Zero Secrets Required:** Works out of the box without any API keys, `.env` files, or backend database.

## Technology Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lucide React Icons
- Browser Web Speech API (`SpeechRecognition` & `SpeechSynthesis`)
- `localStorage` for language and family contact preferences
- Docker + Docker Compose (Nginx serving the production build on port 3000)

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To run the production build locally:

```bash
npm run build
npm run preview
```

## Docker Installation

No `.env` file or API key is required.

```bash
docker compose up --build
```

Open `http://localhost:3000` in your browser.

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
│   │   └── sunosahi.ts          # Shared TypeScript interfaces
│   ├── App.tsx                  # Main application state & home/result views
│   ├── index.css                # Warm ivory & forest green accessible theme
│   └── main.tsx                 # React entry point
├── Dockerfile
├── docker-compose.yml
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
- **Device TTS Voices:** `SpeechSynthesis` availability for Indian regional languages (Kannada, Tamil, Telugu, Hindi) depends on the voices installed on the user's operating system/browser; when unavailable, SunoSahi displays the written guidance and informs the user.
- **Rule-Based Scope:** The offline engine uses deterministic pattern matching rather than an LLM, so highly novel scam phrasing without known indicators may be classified conservatively; users are always reminded that the result is guidance, not a guarantee.
