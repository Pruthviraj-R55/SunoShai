# SunoSahi

## Listen with Clarity. Stay Safe.

SunoSahi is a voice-first digital safety companion for elderly and less digitally confident Indians. Speak or paste a suspicious message—or describe what a caller said—and get a plain-language risk assessment, the warning signs found, and a practical next step.

**The differentiator:** the scam analysis runs locally in the browser using explainable rules. No AI model, account, API key, or cloud service is required for the core experience.

> SunoSahi is a hackathon prototype and provides guidance, not a guarantee that a message is safe or fraudulent.

## The problem

Scam messages and calls can pressure people to share OTPs, reveal payment credentials, approve UPI requests, install remote-access apps, or send money. The warning signs may be difficult to interpret, especially when the message is in a less comfortable language or the user is unsure what to do next.

## The solution

SunoSahi lets someone enter the message by typing, pasting, or browser-based speech recognition. A local rule-based analyzer checks for known warning signs and presents a risk level, an explanation, and a recommended action in the selected language. Emergency guidance provides a direct call link for India's 1930 cybercrime helpline and a locally saved trusted family contact.

## How SunoSahi works

1. **Choose a language** — English, Hindi, Kannada, Tamil, or Telugu.
2. **Enter what happened** — paste or type a message, or use the browser microphone to transcribe speech into editable text.
3. **Analyze locally** — deterministic rules look for known scam indicators; the analyzer does not call an AI service by default.
4. **Review the result** — see a risk classification, an explanation, detected warning signs, and a suggested action.
5. **Get help if needed** — open the emergency steps, call 1930, or call a trusted family contact saved on that device.

## Key features

- Local, rule-based checks for OTP and PIN requests, suspicious links, KYC or account-block threats, UPI collect requests, remote-access apps, prize or fee claims, urgency, and authority impersonation.
- Three-part result: what the message means, warning signs found, and what to do next.
- Five-language interface and written analysis.
- Editable speech-to-text input using the browser Web Speech API when available.
- Browser speech output only when a matching voice is available; optional Azure TTS can be configured server-side.
- Five built-in demo messages covering a fake bank KYC/OTP request, UPI collect request, prize fee, courier link, and normal bank alert.
- Emergency guidance, a `tel:1930` call link, and a trusted family contact stored in browser local storage.

## Languages and speech support

| Language | Interface and written analysis | Speech recognition | Speech output |
| --- | --- | --- | --- |
| English | Supported | Browser-dependent (`en-IN`) | Tested on the development device; other devices depend on installed voices |
| Hindi | Supported | Browser-dependent (`hi-IN`) | Tested on the development device; other devices depend on installed voices |
| Kannada | Supported | Browser-dependent (`kn-IN`) | Depends on an installed browser/device voice or optional Azure configuration; not verified across devices |
| Tamil | Supported | Browser-dependent (`ta-IN`) | Depends on an installed browser/device voice or optional Azure configuration; not verified across devices |
| Telugu | Supported | Browser-dependent (`te-IN`) | Depends on an installed browser/device voice or optional Azure configuration; not verified across devices |

Speech recognition and browser speech synthesis are provided by the browser/device and may be unavailable or behave differently across browsers. SunoSahi does not silently substitute English when the selected language has no matching speech voice. Written translated guidance remains available. Optional Azure audio is not claimed as live-tested with real credentials.

## Technology stack

- React 19 and TypeScript
- Vite 6
- Tailwind CSS 4
- Lucide React icons
- Browser Web Speech APIs for speech recognition and native speech synthesis
- Node.js 22 server for production static assets, health checks, and the optional Azure TTS proxy
- Docker and Docker Compose

## Architecture

```mermaid
flowchart TD
    U[User] --> UI[React and TypeScript interface]
    UI -->|typed or pasted message| Q[Editable query]
    UI -->|optional browser speech recognition| Q
    Q --> R[Local deterministic rule analyzer]
    R --> O[Risk level, explanation, warning signs, action]
    O --> T[Translated written result]
    O --> S[Speech output selection]
    S -->|matching device voice available| B[Browser speech synthesis]
    S -->|voice unavailable and Azure configured| API[Same-origin Node TTS endpoint]
    API --> AZ[Azure Speech service]
    S -->|no audio available| T
    UI --> E[Emergency guidance]
    E --> H[1930 call link]
    E --> F[Trusted contact in browser local storage]
```

The standard setup uses the local analyzer and does not require Azure. When configured, Azure credentials are read by the server and are not Vite `VITE_*` variables.

## Screenshots and demo

No screenshots or recorded demo are included in this repository. Add genuine screenshots or a demo recording here before submission if available; no illustrative images are presented as product screenshots.

To explore the included scenarios, run the app and select one of the five demo messages on the home screen.

## Local installation

**Requirements:** Node.js 22.9 or newer and npm. The Docker images use Node.js 22; `npm start` uses Node's `--env-file-if-exists` option, introduced in Node 22.9.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Vite is configured to serve on port `3000` and bind to all interfaces for development. No `.env` file or API key is needed.

To build and run the production server locally:

```bash
npm run build
npm start
```

The production server defaults to port `3000`; it uses `PORT` when that environment variable is set. It serves the built frontend, `/health`, and the optional `/api/tts` route from the same origin.

## Docker setup

Docker Compose builds the existing multi-stage Dockerfile and serves the app on port `3000`:

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). To stop the service, press `Ctrl+C`; to stop and remove the Compose container and network, use:

```bash
docker compose down
```

The application starts without `.env`, Azure credentials, or API keys. The Docker image builds the frontend and runs the Node server in the final stage.

## Environment variables and optional services

Copy `.env.example` to `.env` only if you want to configure the optional Azure Speech proxy:

| Variable | Required for core app? | Purpose |
| --- | --- | --- |
| `AZURE_SPEECH_KEY` | No | Server-side Azure Speech credential for optional audio generation |
| `AZURE_SPEECH_REGION` | No | Azure Speech resource region |

The server accepts Azure TTS requests for English, Hindi, Kannada, Tamil, and Telugu. Without both variables, the application still starts normally and the TTS endpoint reports that it is not configured; the interface retains the translated text and fallback guidance. Live Azure audio with real credentials has not been verified as part of this project. Azure usage may incur charges under the Azure account; do not configure it unless you understand its billing terms.

The analyzer also supports an optional `VITE_AI_PROXY_URL` build-time endpoint with fallback to local analysis. No analysis proxy is included or configured by default. Any Vite-prefixed variable is bundled into client-visible code, so never put an API key or secret in a `VITE_*` variable.

## Tests and production build

Run the automated Node test suite and production build with:

```bash
npm test
npm run build
```

The test command is `node --test server/*.test.mjs`. It covers analyzer explanations, speech transcript composition, and the TTS proxy's response handling, including mocked provider responses. Mock tests do not verify real Azure audio. To verify the container image, run:

```bash
docker compose build
```

## Privacy and security

- Scam analysis runs in the browser by default; the message is not sent to a server for the standard analysis flow.
- If `VITE_AI_PROXY_URL` is deliberately configured, the frontend sends the message and selected language to that endpoint. Review and trust that service before enabling it.
- If Azure TTS is configured and used, the generated spoken result text is sent through the same-origin server proxy to Azure. The Azure key remains on the server; keep it in a server environment variable and out of client code and source control.
- Preferred language and the trusted family contact are saved in that browser's local storage. Do not save contact details on a shared device unless appropriate.
- Browser speech recognition may use browser/device services; its processing and privacy behavior depend on the browser and platform.
- The TTS proxy validates language and input size, limits requests, avoids logging message content, and returns a clear unavailable response when it lacks configuration.

## Target users and potential impact

SunoSahi is designed primarily for older adults and people who are less confident with digital services. It aims to make common scam signals easier to understand, provide the next step in a familiar language, and make emergency contact options easier to find. This is the intended use and potential value of the prototype, not a measured outcome or validated field result.

## Future scope

Possible next steps—subject to testing and privacy review—include broader device testing for speech recognition and voices, usability evaluation with older adults, and verified optional speech output for more devices. These are future work, not current validated capabilities.

## Limitations and disclaimer

- The analyzer is deterministic pattern matching, not artificial intelligence or machine learning. It can miss unfamiliar scams or flag benign messages that contain matching terms.
- A “No obvious warning signs detected” result does not prove a message is safe. Verify sensitive requests through an official channel.
- Microphone recognition depends on browser support, permission, network, and device behavior. Typing and pasting remain available.
- Speech output depends on installed matching voices unless optional cloud TTS is configured; English and Hindi were tested on the development device only.
- The family contact is stored locally in the browser and is not backed up or synced.
- SunoSahi is an informational prototype, not a bank, law-enforcement service, or substitute for professional assistance. If financial cyber fraud is suspected, the app provides a link to call India's 1930 helpline.

## Hackathon project information

SunoSahi is presented as a hackathon prototype. The repository does not identify the event, team members, submission category, or a hosted demo URL; add verified project details and links to the submission listing when available.
