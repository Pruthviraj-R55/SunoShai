import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Search, Sparkles, Trash2 } from 'lucide-react';
import { EmergencyPanel } from './components/EmergencyPanel';
import { Header } from './components/Header';
import { ResultView } from './components/ResultView';
import { DEMO_SCENARIOS } from './data/demoScenarios';
import { UI_STRINGS } from './data/translations';
import { scamAnalysisService } from './services/analysisService';
import { createSpeechResultHandler } from './services/speechTranscript.mjs';
import {
  getSpeechLangTag,
  getSpeechRecognitionConstructor,
  hasSpeechVoiceForLanguage,
  speakText,
  stopSpeaking,
  type SpeechRecognitionInstance,
} from './services/speechService';
import type { FamilyContact, LanguageCode, ScamAnalysisResult } from './types';

const LANGUAGE_STORAGE_KEY = 'sunosahi_language';
const FAMILY_STORAGE_KEY = 'sunosahi_family_contact';

function loadSavedLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'hi' || saved === 'kn' || saved === 'en' || saved === 'ta' || saved === 'te') {
      return saved;
    }
  } catch {
    /* ignore */
  }
  return 'hi';
}

function loadSavedFamilyContact(): FamilyContact | null {
  try {
    const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FamilyContact;
    if (parsed && typeof parsed.name === 'string' && typeof parsed.phone === 'string') {
      return parsed;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function App() {
  const [language, setLanguage] = useState<LanguageCode>(loadSavedLanguage);
  const [messageText, setMessageText] = useState('');
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [analyzedMessage, setAnalyzedMessage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [inputError, setInputError] = useState('');

  const [isListening, setIsListening] = useState(false);
  const [micNotice, setMicNotice] = useState<'none' | 'unavailable' | 'denied' | 'no-speech' | 'recognition-error'>('none');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const recognitionHadTranscriptRef = useRef(false);
  const recognitionHadErrorRef = useRef(false);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [ttsUnavailable, setTtsUnavailable] = useState(false);
  const cloudRequestRef = useRef<AbortController | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  const [familyContact, setFamilyContact] = useState<FamilyContact | null>(loadSavedFamilyContact);
  const [showUrgentFlow, setShowUrgentFlow] = useState(false);

  const ui = UI_STRINGS[language];
  const speechRecognitionSupported = Boolean(getSpeechRecognitionConstructor());

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      /* ignore */
    }
  }, [language]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      recognitionRef.current?.abort();
      recognitionRef.current = null;
      cloudRequestRef.current?.abort();
      audioRef.current?.pause();
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      stopSpeaking();
    };
  }, []);

  const handleLanguageChange = async (newLang: LanguageCode) => {
    handleStopAudio();
    setTtsUnavailable(false);
    setLanguage(newLang);
    if (result && analyzedMessage) {
      const updated = await scamAnalysisService.analyzeMessage(analyzedMessage, newLang);
      setResult(updated);
    }
  };

  const handleToggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const RecognitionCtor = getSpeechRecognitionConstructor();
    if (!RecognitionCtor) {
      setMicNotice('unavailable');
      return;
    }

    setMicNotice('none');
    setInputError('');

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = getSpeechLangTag(language);
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;

      const baseText = messageText.trim();
      recognitionHadTranscriptRef.current = false;
      recognitionHadErrorRef.current = false;
      recognition.onresult = createSpeechResultHandler(baseText, (transcribedText) => {
        recognitionHadTranscriptRef.current = true;
        setMessageText(transcribedText);
        setInputError('');
      });

      recognition.onerror = (event: { error: string }) => {
        if (recognitionRef.current !== recognition) return;
        recognitionRef.current = null;
        recognitionHadErrorRef.current = true;
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicNotice('denied');
        } else if (event.error === 'no-speech') {
          setMicNotice('no-speech');
        } else if (event.error !== 'aborted') {
          setMicNotice('recognition-error');
        }
      };

      recognition.onend = () => {
        if (recognitionRef.current !== recognition) return;
        recognitionRef.current = null;
        setIsListening(false);
        if (!recognitionHadTranscriptRef.current && !recognitionHadErrorRef.current) {
          setMicNotice('no-speech');
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setMicNotice('unavailable');
    }
  };

  const handleAnalyze = async (overrideMessage?: string) => {
    const textToAnalyze = (overrideMessage ?? messageText).trim();
    if (!textToAnalyze) {
      setInputError(ui.emptyInputWarning);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
    handleStopAudio();
    setTtsUnavailable(false);
    setInputError('');
    setIsAnalyzing(true);

    try {
      const analysis = await scamAnalysisService.analyzeMessage(textToAnalyze, language);
      setAnalyzedMessage(textToAnalyze);
      setResult(analysis);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearCloudAudio = () => {
    cloudRequestRef.current?.abort();
    cloudRequestRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setIsGeneratingAudio(false);
    setIsSpeaking(false);
  };

  const playCloudAudio = async (text: string, selectedLanguage: LanguageCode) => {
    clearCloudAudio();
    stopSpeaking();
    setTtsUnavailable(false);
    setIsGeneratingAudio(true);
    const controller = new AbortController();
    cloudRequestRef.current = controller;

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: selectedLanguage }),
        signal: controller.signal,
      });
      const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
      if (!response.ok || !contentType.startsWith('audio/')) throw new Error('audio_unavailable');
      const blob = await response.blob();
      if (!blob.size || blob.size > 5_000_000 || controller.signal.aborted) {
        throw new Error('invalid_audio');
      }

      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioRef.current !== audio) return;
        clearCloudAudio();
      };
      audio.onerror = () => {
        if (audioRef.current !== audio) return;
        clearCloudAudio();
        setTtsUnavailable(true);
      };
      await audio.play();
      if (audioRef.current === audio) {
        setIsGeneratingAudio(false);
        setIsSpeaking(true);
      }
    } catch {
      if (!controller.signal.aborted) setTtsUnavailable(true);
      if (cloudRequestRef.current === controller) {
        cloudRequestRef.current = null;
        setIsGeneratingAudio(false);
        setIsSpeaking(false);
      }
    }
  };

  const handleReplayAudio = () => {
    if (!result) return;
    setTtsUnavailable(false);
    clearCloudAudio();
    stopSpeaking();

    if (!hasSpeechVoiceForLanguage(language)) {
      void playCloudAudio(result.speechText, language);
      return;
    }

    let cloudFallbackStarted = false;
    const startCloudFallback = () => {
      if (cloudFallbackStarted) return;
      cloudFallbackStarted = true;
      void playCloudAudio(result.speechText, language);
    };
    const started = speakText({
      text: result.speechText,
      language,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onUnavailable: startCloudFallback,
    });
    if (!started) startCloudFallback();
  };

  const handleStopAudio = () => {
    clearCloudAudio();
    stopSpeaking();
  };

  const handleCheckAnother = () => {
    handleStopAudio();
    setIsGeneratingAudio(false);
    setTtsUnavailable(false);
    setResult(null);
    setAnalyzedMessage('');
    setMessageText('');
    setInputError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCallForHelp = () => {
    setShowUrgentFlow(true);
    document.getElementById('emergency-help')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveFamilyContact = (contact: FamilyContact) => {
    setFamilyContact(contact);
    try {
      localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(contact));
    } catch {
      /* ignore */
    }
  };

  const handleSelectDemo = (demoMessage: string) => {
    setMessageText(demoMessage);
    setInputError('');
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#1c1917]">
      <Header language={language} onLanguageChange={handleLanguageChange} tagline={ui.tagline} />

      <main className="mx-auto max-w-3xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {!result ? (
          <>
            {/* Main Greeting & Input Card */}
            <section
              aria-labelledby="greeting-heading"
              className="space-y-6 rounded-2xl border border-[#d6cfc2] bg-white p-5 shadow-sm sm:p-7"
            >
              <div className="space-y-2 text-center">
                <h2
                  id="greeting-heading"
                  className="text-2xl font-bold leading-snug text-[#1b4d3e] sm:text-3xl"
                >
                  {ui.greeting}
                </h2>
                <p className="text-xl font-medium text-[#44403c]">{ui.instruction}</p>
              </div>

              {/* Microphone Button */}
              <div className="flex flex-col items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleToggleListening}
                  aria-pressed={isListening}
                  className={`flex min-h-[76px] w-full max-w-sm flex-col items-center justify-center gap-2 rounded-2xl border-2 px-6 py-4 text-xl font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2 ${
                    isListening
                      ? 'border-[#991b1b] bg-[#fef2f2] text-[#991b1b]'
                      : 'border-[#1b4d3e] bg-[#1b4d3e] text-white hover:bg-[#143b2f]'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="h-9 w-9" aria-hidden="true" />
                  ) : (
                    <Mic className="h-9 w-9" aria-hidden="true" />
                  )}
                  <span>{isListening ? ui.micListening : ui.micStart}</span>
                </button>

                {!speechRecognitionSupported && micNotice === 'none' && (
                  <p className="text-center text-base text-[#44403c]">
                    {ui.micUnavailableTitle}. {ui.micUnavailableBody}
                  </p>
                )}

                {micNotice === 'unavailable' && (
                  <div
                    role="status"
                    className="w-full rounded-xl border border-[#b45309] bg-[#fffbeb] p-4 text-lg text-[#78350f]"
                  >
                    <p className="font-bold">{ui.micUnavailableTitle}</p>
                    <p className="mt-1">{ui.micUnavailableBody}</p>
                  </div>
                )}

                {micNotice === 'denied' && (
                  <div
                    role="alert"
                    className="w-full rounded-xl border border-[#b45309] bg-[#fffbeb] p-4 text-lg text-[#78350f]"
                  >
                    {ui.micPermissionDenied}
                  </div>
                )}

                {micNotice === 'no-speech' && (
                  <div
                    role="status"
                    className="w-full rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-4 text-lg text-[#44403c]"
                  >
                    {ui.micNoSpeech}
                  </div>
                )}

                {micNotice === 'recognition-error' && (
                  <div
                    role="alert"
                    className="w-full rounded-xl border border-[#b45309] bg-[#fffbeb] p-4 text-lg text-[#78350f]"
                  >
                    {ui.micRecognitionError}
                  </div>
                )}
              </div>

              {/* Message Textarea */}
              <div className="space-y-2">
                <label htmlFor="message-input" className="block text-xl font-semibold text-[#1c1917]">
                  {ui.inputLabel}
                </label>
                <textarea
                  id="message-input"
                  rows={4}
                  value={messageText}
                  onChange={(e) => {
                    setMessageText(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder={ui.inputPlaceholder}
                  className="w-full rounded-xl border-2 border-[#d6cfc2] bg-[#faf7f0] p-4 text-xl leading-relaxed text-[#1c1917] placeholder:text-[#78716c] focus:border-[#1b4d3e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]"
                />
                {inputError && (
                  <p role="alert" className="text-lg font-semibold text-[#991b1b]">
                    {inputError}
                  </p>
                )}
              </div>

              {/* Primary Action Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleAnalyze()}
                  disabled={isAnalyzing}
                  className="flex min-h-[56px] flex-1 items-center justify-center gap-3 rounded-xl bg-[#1b4d3e] px-6 py-3.5 text-xl font-bold text-white transition-colors hover:bg-[#143b2f] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2 disabled:opacity-60"
                >
                  <Search className="h-6 w-6" aria-hidden="true" />
                  <span>{isAnalyzing ? '...' : ui.checkMessage}</span>
                </button>

                {messageText.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => { setMessageText(''); setInputError(''); }}
                    className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-[#d6cfc2] bg-white px-5 py-3.5 text-xl font-semibold text-[#44403c] transition-colors hover:bg-[#f2ede2] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
                  >
                    <Trash2 className="h-5 w-5" aria-hidden="true" />
                    <span>{ui.clearText}</span>
                  </button>
                )}
              </div>
            </section>

            {/* Demo Scenarios */}
            <section
              aria-labelledby="demo-heading"
              className="space-y-4 rounded-2xl border border-[#d6cfc2] bg-white p-5 shadow-sm sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-6 w-6 text-[#b45309]" aria-hidden="true" />
                <h2 id="demo-heading" className="text-2xl font-bold text-[#1c1917]">
                  {ui.demoHeading}
                </h2>
              </div>
              <p className="text-lg text-[#44403c]">{ui.demoSubheading}</p>

              <div className="grid grid-cols-1 gap-3">
                {DEMO_SCENARIOS.map((scenario) => (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleSelectDemo(scenario.message)}
                    className="flex min-h-[56px] flex-col items-start gap-1 rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-4 text-left transition-colors hover:border-[#1b4d3e] hover:bg-[#f2ede2] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
                  >
                    <span className="text-xl font-bold text-[#1b4d3e]">
                      {scenario.titles[language]}
                    </span>
                    <span className="line-clamp-2 text-lg text-[#44403c]">
                      "{scenario.message}"
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          <ResultView
            result={result}
            analyzedMessage={analyzedMessage}
            ui={ui}
            isSpeaking={isSpeaking}
            isGeneratingAudio={isGeneratingAudio}
            ttsUnavailable={ttsUnavailable}
            onReplayAudio={handleReplayAudio}
            onStopAudio={handleStopAudio}
            onCheckAnother={handleCheckAnother}
            onCallForHelp={handleCallForHelp}
          />
        )}

        {/* Emergency Panel — always accessible */}
        <EmergencyPanel
          ui={ui.emergency}
          familyContact={familyContact}
          onSaveFamilyContact={handleSaveFamilyContact}
          showUrgentFlow={showUrgentFlow}
          onToggleUrgentFlow={setShowUrgentFlow}
        />
      </main>
    </div>
  );
}

export default App;
