import { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  Trash2,
  WifiOff
} from 'lucide-react';
import { DemoScenarios } from './components/DemoScenarios';
import { EmergencyPanel } from './components/EmergencyPanel';
import { LanguageSelector } from './components/LanguageSelector';
import { ResultView } from './components/ResultView';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { LANGUAGE_OPTIONS, UI_STRINGS } from './i18n/translations';
import { analysisService } from './services/analysisService';
import { AnalysisResult, FamilyContact, LanguageCode } from './types';

const LANGUAGE_STORAGE_KEY = 'sunosahi_language';
const FAMILY_STORAGE_KEY = 'sunosahi_family_contact';

function loadSavedLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && ['hi', 'kn', 'en', 'ta', 'te'].includes(saved)) {
      return saved as LanguageCode;
    }
  } catch {
    // Ignore localStorage access errors.
  }
  return 'en';
}

function loadSavedFamilyContact(): FamilyContact | null {
  try {
    const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FamilyContact>;
    if (parsed.name && parsed.phone) {
      return { name: parsed.name, phone: parsed.phone };
    }
  } catch {
    // Ignore localStorage parse errors.
  }
  return null;
}

export function App() {
  const [language, setLanguage] = useState<LanguageCode>(loadSavedLanguage);
  const [message, setMessage] = useState('');
  const [inputError, setInputError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [checkedMessage, setCheckedMessage] = useState('');
  const [familyContact, setFamilyContact] = useState<FamilyContact | null>(
    loadSavedFamilyContact
  );

  const resultSectionRef = useRef<HTMLDivElement | null>(null);
  const strings = UI_STRINGS[language];
  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[2];

  const {
    isSupported: isSpeechSupported,
    isListening,
    errorType: speechError,
    startListening,
    stopListening
  } = useSpeechRecognition(currentLangOption.speechLang, (transcript) => {
    setMessage(transcript);
    setInputError('');
  });

  const {
    isVoiceAvailable,
    isSpeaking,
    speak,
    stop: stopSpeaking
  } = useSpeechSynthesis(currentLangOption.speechLang);

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors.
    }
  }, [language]);

  useEffect(() => {
    if (!result || !checkedMessage) return;
    let cancelled = false;
    analysisService.analyzeMessage(checkedMessage, language).then((updated) => {
      if (!cancelled) {
        setResult(updated);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language, checkedMessage]);

  const handleLanguageChange = (nextLang: LanguageCode) => {
    stopSpeaking();
    if (isListening) {
      stopListening();
    }
    setLanguage(nextLang);
  };

  const handleSaveFamilyContact = (contact: FamilyContact) => {
    setFamilyContact(contact);
    try {
      localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(contact));
    } catch {
      // Ignore storage errors.
    }
  };

  const runAnalysis = async (textToCheck: string) => {
    const trimmed = textToCheck.trim();
    if (!trimmed) {
      setInputError(strings.emptyInputError);
      return;
    }

    if (isListening) {
      stopListening();
    }
    stopSpeaking();
    setInputError('');

    const analysis = await analysisService.analyzeMessage(trimmed, language);
    setCheckedMessage(trimmed);
    setResult(analysis);

    setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runAnalysis(message);
  };

  const handleSelectScenario = (scenarioMessage: string) => {
    setMessage(scenarioMessage);
    setInputError('');
    void runAnalysis(scenarioMessage);
  };

  const handleReplayAudio = () => {
    if (!result) return;
    const riskText =
      result.riskLevel === 'high'
        ? strings.riskHigh
        : result.riskLevel === 'suspicious'
        ? strings.riskSuspicious
        : strings.riskNoWarnings;

    const warningsPart =
      result.warningSigns.length > 0
        ? result.warningSigns.join(' ')
        : strings.noWarningsBullet;

    const spokenSummary = `${riskText}. ${strings.sectionMeaning}: ${result.meaning} ${strings.sectionWarnings}: ${warningsPart} ${strings.sectionAction}: ${result.action}`;
    speak(spokenSummary);
  };

  const handleCheckAnother = () => {
    stopSpeaking();
    setResult(null);
    setCheckedMessage('');
    setMessage('');
    setInputError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const speechErrorMessage =
    speechError === 'unsupported'
      ? strings.micUnsupported
      : speechError === 'permission_denied'
      ? strings.micPermissionDenied
      : speechError === 'generic'
      ? strings.micErrorGeneric
      : null;

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1F1C]">
      <header className="border-b border-[#D9D3C5] bg-white">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B4332] text-white">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-[26px] font-extrabold leading-none text-[#1B4332]">
                SunoSahi
              </h1>
              <p className="mt-1 text-[15px] font-semibold text-[#434D47]">
                {strings.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-lg border border-[#D9D3C5] bg-[#FAF8F3] px-3 py-1.5 text-[14px] font-medium text-[#434D47] sm:inline-flex">
              <WifiOff className="h-4 w-4 text-[#1B4332]" aria-hidden="true" />
              {strings.offlineBadge}
            </span>
            <a
              href="tel:1930"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#991B1B] px-4 py-2 text-[17px] font-bold text-white transition-colors hover:bg-[#7F1D1D]"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              <span>1930</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8">
        <section className="rounded-2xl border border-[#D9D3C5] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[26px] font-extrabold leading-snug text-[#1B4332] sm:text-[30px]">
            {strings.greeting}
          </h2>
          <p className="mt-2 text-[20px] text-[#434D47]">{strings.greetingSub}</p>

          <div className="mt-5">
            <LanguageSelector
              selected={language}
              onChange={handleLanguageChange}
              label={strings.languageLabel}
            />
          </div>
        </section>

        <section
          aria-labelledby="input-instruction"
          className="rounded-2xl border-2 border-[#1B4332]/25 bg-white p-5 shadow-sm sm:p-6"
        >
          <p
            id="input-instruction"
            className="text-center text-[22px] font-bold text-[#1A1F1C]"
          >
            {strings.instruction}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={isListening ? stopListening : startListening}
              disabled={!isSpeechSupported && speechError === 'unsupported'}
              aria-pressed={isListening}
              className={`flex min-h-[84px] w-full max-w-md items-center justify-center gap-3.5 rounded-2xl px-6 py-4 text-[21px] font-extrabold shadow-sm transition-colors ${
                isListening
                  ? 'bg-[#B45309] text-white hover:bg-[#92400E]'
                  : isSpeechSupported
                  ? 'bg-[#1B4332] text-white hover:bg-[#143326]'
                  : 'cursor-not-allowed bg-[#D9D3C5] text-[#434D47]'
              }`}
            >
              {isListening ? (
                <MicOff className="h-8 w-8 shrink-0" aria-hidden="true" />
              ) : (
                <Mic className="h-8 w-8 shrink-0" aria-hidden="true" />
              )}
              <span>{isListening ? strings.micListening : strings.micStart}</span>
            </button>

            <p className="mt-2.5 text-center text-[17px] text-[#434D47]">
              {strings.micStopHint}
            </p>
          </div>

          {speechErrorMessage && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-[#B45309] bg-[#FEF3C7] px-4 py-3 text-[18px] font-medium text-[#78350F]"
            >
              {speechErrorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="suspicious-message-input"
                  className="text-[19px] font-bold text-[#1A1F1C]"
                >
                  {strings.inputLabel}
                </label>
                {message.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessage('');
                      setInputError('');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D9D3C5] bg-[#FAF8F3] px-3 py-1.5 text-[16px] font-semibold text-[#434D47] hover:bg-[#F3EFE6]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>{strings.clearButton}</span>
                  </button>
                )}
              </div>

              <textarea
                id="suspicious-message-input"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder={strings.inputPlaceholder}
                className="w-full rounded-xl border-2 border-[#D9D3C5] bg-[#FAF8F3] p-4 text-[20px] leading-relaxed text-[#1A1F1C] placeholder:text-[#6B726D] focus:border-[#1B4332] focus:bg-white"
              />
            </div>

            {inputError && (
              <p role="alert" className="text-[18px] font-semibold text-[#991B1B]">
                {inputError}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-[#1B4332] px-6 py-3.5 text-[22px] font-extrabold text-white shadow-sm transition-colors hover:bg-[#143326]"
            >
              <SearchCheck className="h-7 w-7" aria-hidden="true" />
              <span>{strings.checkButton}</span>
            </button>
          </form>
        </section>

        {result && (
          <div ref={resultSectionRef}>
            <ResultView
              message={checkedMessage}
              result={result}
              strings={strings}
              isSpeaking={isSpeaking}
              isVoiceAvailable={isVoiceAvailable}
              onReplayAudio={handleReplayAudio}
              onStopAudio={stopSpeaking}
              onCheckAnother={handleCheckAnother}
            />
          </div>
        )}

        <DemoScenarios
          language={language}
          strings={strings}
          onSelectScenario={handleSelectScenario}
        />

        <EmergencyPanel
          strings={strings}
          familyContact={familyContact}
          onSaveFamilyContact={handleSaveFamilyContact}
        />
      </main>
    </div>
  );
}

export default App;
