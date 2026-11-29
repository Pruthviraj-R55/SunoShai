import {
  AlertTriangle,
  CheckCircle2,
  Info,
  LoaderCircle,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Square,
  Volume2,
} from 'lucide-react';
import type { UIStrings } from '../data/translations';
import type { RiskLevel, ScamAnalysisResult } from '../types';

interface ResultViewProps {
  result: ScamAnalysisResult;
  analyzedMessage: string;
  ui: UIStrings;
  isSpeaking: boolean;
  isGeneratingAudio: boolean;
  ttsUnavailable: boolean;
  onReplayAudio: () => void;
  onStopAudio: () => void;
  onCheckAnother: () => void;
  onCallForHelp: () => void;
}

const RISK_STYLES: Record<
  RiskLevel,
  { container: string; badge: string; heading: string; Icon: typeof ShieldAlert }
> = {
  high: {
    container: 'border-2 border-[#991b1b] bg-[#fef2f2]',
    badge: 'bg-[#991b1b] text-white',
    heading: 'text-[#7f1d1d]',
    Icon: ShieldAlert,
  },
  suspicious: {
    container: 'border-2 border-[#b45309] bg-[#fffbeb]',
    badge: 'bg-[#b45309] text-white',
    heading: 'text-[#92400e]',
    Icon: AlertTriangle,
  },
  none_detected: {
    container: 'border-2 border-[#1b4d3e] bg-[#f0f7f4]',
    badge: 'bg-[#1b4d3e] text-white',
    heading: 'text-[#1b4d3e]',
    Icon: Info,
  },
};

export function ResultView({
  result,
  analyzedMessage,
  ui,
  isSpeaking,
  isGeneratingAudio,
  ttsUnavailable,
  onReplayAudio,
  onStopAudio,
  onCheckAnother,
  onCallForHelp,
}: ResultViewProps) {
  const style = RISK_STYLES[result.riskLevel];
  const RiskIcon = style.Icon;

  return (
    <section
      aria-live="polite"
      className="space-y-6 rounded-2xl border border-[#d6cfc2] bg-white p-5 shadow-sm sm:p-7"
    >
      {/* Risk Banner */}
      <div className={`rounded-xl p-5 ${style.container}`}>
        <div className="flex flex-wrap items-center gap-3">
          <RiskIcon className={`h-8 w-8 shrink-0 ${style.heading}`} aria-hidden="true" />
          <span
            className={`inline-block rounded-md px-3 py-1 text-sm font-bold tracking-wide uppercase ${style.badge}`}
          >
            {ui.riskBadges[result.riskLevel]}
          </span>
        </div>
        <h2 className={`mt-3 text-2xl font-bold leading-snug sm:text-3xl ${style.heading}`}>
          {ui.riskLabels[result.riskLevel]}
        </h2>
      </div>

      {/* Audio Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {isSpeaking ? (
          <button
            type="button"
            onClick={onStopAudio}
            className="flex min-h-[54px] flex-1 items-center justify-center gap-3 rounded-xl border-2 border-[#1b4d3e] bg-white px-5 py-3 text-xl font-bold text-[#1b4d3e] transition-colors hover:bg-[#f2ede2] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
          >
            <Square className="h-6 w-6 fill-current" aria-hidden="true" />
            <span>{ui.stopAudio}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onReplayAudio}
            className="flex min-h-[54px] flex-1 items-center justify-center gap-3 rounded-xl bg-[#1b4d3e] px-5 py-3 text-xl font-bold text-white transition-colors hover:bg-[#143b2f] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
          >
            <Volume2 className="h-6 w-6" aria-hidden="true" />
            <span>{ui.replayAudio}</span>
          </button>
        )}
      </div>

      {isGeneratingAudio && (
        <p role="status" className="flex items-center gap-2 text-sm font-medium text-[#57534e]">
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          {ui.ttsGenerating}
        </p>
      )}

      {ttsUnavailable && (
        <div
          role="status"
          className="rounded-xl border border-[#b45309] bg-[#fffbeb] p-4 text-lg font-medium text-[#78350f]"
        >
          {ui.ttsUnavailable}
        </div>
      )}

      {/* Analyzed message preview */}
      <div className="rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-4">
        <p className="text-base font-semibold text-[#44403c]">{ui.inputLabel}</p>
        <p className="mt-1 break-words text-lg text-[#1c1917]">{analyzedMessage}</p>
      </div>

      {/* Section 1: Iska matlab */}
      <div className="rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-5">
        <h3 className="text-xl font-bold text-[#1b4d3e]">{ui.resultSections.meaning}</h3>
        <p className="mt-2 text-xl leading-relaxed text-[#1c1917]">{result.meaning}</p>
      </div>

      {/* Section 2: Khatre ke sanket */}
      <div className="rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-5">
        <h3 className="text-xl font-bold text-[#1b4d3e]">{ui.resultSections.warningSigns}</h3>
        <ul className="mt-3 space-y-3">
          {result.warningSigns.map((sign: string, index: number) => (
            <li key={index} className="flex items-start gap-3 text-xl leading-relaxed text-[#1c1917]">
              <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-[#b45309]" aria-hidden="true" />
              <span>{sign}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Section 3: Aapko kya karna chahiye */}
      <div className="rounded-xl border-2 border-[#1b4d3e] bg-[#e6f0ec] p-5">
        <h3 className="text-xl font-bold text-[#1b4d3e]">{ui.resultSections.action}</h3>
        <div className="mt-2 flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#1b4d3e]" aria-hidden="true" />
          <p className="text-xl font-semibold leading-relaxed text-[#1c1917]">{result.action}</p>
        </div>
      </div>

      {/* Transparent classification reasons */}
      {result.matchedIndicators.length > 0 && (
        <div className="rounded-xl border border-[#d6cfc2] bg-white p-4">
          <h4 className="text-lg font-bold text-[#44403c]">{ui.resultSections.reasonsTitle}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-lg text-[#44403c]">
            {result.reasons.map((reason: string, idx: number) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Guidance Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl border border-[#d6cfc2] bg-[#f2ede2] p-4 text-lg text-[#44403c]">
        <Info className="mt-0.5 h-6 w-6 shrink-0 text-[#1b4d3e]" aria-hidden="true" />
        <p>{ui.guidanceDisclaimer}</p>
      </div>

      {/* Bottom Action Buttons */}
      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={onCheckAnother}
          className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl border-2 border-[#1b4d3e] bg-white px-5 py-3 text-xl font-bold text-[#1b4d3e] transition-colors hover:bg-[#f2ede2] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
        >
          <RotateCcw className="h-6 w-6" aria-hidden="true" />
          <span>{ui.checkAnother}</span>
        </button>

        <button
          type="button"
          onClick={onCallForHelp}
          className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-5 py-3 text-xl font-bold text-white transition-colors hover:bg-[#7f1d1d] focus:outline-none focus:ring-2 focus:ring-[#991b1b] focus:ring-offset-2"
        >
          <PhoneCall className="h-6 w-6" aria-hidden="true" />
          <span>{ui.callForHelp}</span>
        </button>
      </div>
    </section>
  );
}
