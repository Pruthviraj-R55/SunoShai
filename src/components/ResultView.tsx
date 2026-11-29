import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Volume2,
  Square
} from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { AnalysisResult, RiskLevel } from '../types';

interface ResultViewProps {
  message: string;
  result: AnalysisResult;
  strings: UIStrings;
  isSpeaking: boolean;
  isVoiceAvailable: boolean;
  onReplayAudio: () => void;
  onStopAudio: () => void;
  onCheckAnother: () => void;
}

function getRiskBannerStyle(riskLevel: RiskLevel) {
  switch (riskLevel) {
    case 'high':
      return {
        container: 'border-[#991B1B] bg-[#FEF2F2] text-[#7F1D1D]',
        badge: 'bg-[#991B1B] text-white',
        Icon: AlertOctagon
      };
    case 'suspicious':
      return {
        container: 'border-[#B45309] bg-[#FEF3C7] text-[#78350F]',
        badge: 'bg-[#B45309] text-white',
        Icon: AlertTriangle
      };
    case 'no_obvious_warnings':
      return {
        container: 'border-[#1B4332] bg-[#E8F0EC] text-[#1B4332]',
        badge: 'bg-[#1B4332] text-white',
        Icon: CheckCircle2
      };
  }
}

export function ResultView({
  message,
  result,
  strings,
  isSpeaking,
  isVoiceAvailable,
  onReplayAudio,
  onStopAudio,
  onCheckAnother
}: ResultViewProps) {
  const { container, badge, Icon } = getRiskBannerStyle(result.riskLevel);
  const riskLabel =
    result.riskLevel === 'high'
      ? strings.riskHigh
      : result.riskLevel === 'suspicious'
      ? strings.riskSuspicious
      : strings.riskNoWarnings;

  return (
    <section
      aria-labelledby="result-heading"
      className="space-y-5 rounded-2xl border-2 border-[#D9D3C5] bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="result-heading" className="text-[24px] font-bold text-[#1A1F1C]">
          {strings.resultHeading}
        </h2>

        {isVoiceAvailable && (
          <button
            type="button"
            onClick={isSpeaking ? onStopAudio : onReplayAudio}
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-[#1B4332] px-5 py-3 text-[19px] font-bold text-white transition-colors hover:bg-[#143326]"
          >
            {isSpeaking ? (
              <>
                <Square className="h-5 w-5 fill-current" aria-hidden="true" />
                <span>{strings.stopAudio}</span>
              </>
            ) : (
              <>
                <Volume2 className="h-6 w-6" aria-hidden="true" />
                <span>{strings.replayAudio}</span>
              </>
            )}
          </button>
        )}
      </div>

      {!isVoiceAvailable && (
        <div
          role="status"
          className="rounded-xl border border-[#D9D3C5] bg-[#FAF8F3] px-4 py-3 text-[18px] text-[#434D47]"
        >
          {strings.ttsUnavailable}
        </div>
      )}

      <div
        role="alert"
        className={`flex items-center gap-4 rounded-xl border-2 p-4 sm:p-5 ${container}`}
      >
        <Icon className="h-10 w-10 shrink-0" aria-hidden="true" />
        <div>
          <span
            className={`inline-block rounded-lg px-3 py-1 text-[17px] font-extrabold tracking-wide ${badge}`}
          >
            {riskLabel}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-[#D9D3C5] bg-[#FAF8F3] p-4">
        <div className="text-[16px] font-semibold text-[#434D47]">
          {strings.checkedMessageLabel}
        </div>
        <p className="mt-1 break-words text-[18px] text-[#1A1F1C]">“{message}”</p>
      </div>

      <div className="rounded-xl border border-[#D9D3C5] bg-white p-5">
        <h3 className="text-[21px] font-bold text-[#1B4332]">{strings.sectionMeaning}</h3>
        <p className="mt-2 text-[20px] leading-relaxed text-[#1A1F1C]">{result.meaning}</p>
      </div>

      <div className="rounded-xl border border-[#D9D3C5] bg-white p-5">
        <h3 className="text-[21px] font-bold text-[#1B4332]">{strings.sectionWarnings}</h3>
        {result.warningSigns.length > 0 ? (
          <ul className="mt-3 space-y-2.5">
            {result.warningSigns.map((sign, index) => (
              <li key={index} className="flex items-start gap-3 text-[20px] text-[#1A1F1C]">
                <ShieldAlert
                  className="mt-1 h-6 w-6 shrink-0 text-[#B45309]"
                  aria-hidden="true"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[20px] text-[#434D47]">{strings.noWarningsBullet}</p>
        )}
      </div>

      <div className="rounded-xl border-2 border-[#1B4332] bg-[#E8F0EC] p-5">
        <h3 className="text-[21px] font-bold text-[#1B4332]">{strings.sectionAction}</h3>
        <p className="mt-2 text-[21px] font-semibold leading-relaxed text-[#1A1F1C]">
          {result.action}
        </p>
      </div>

      <p className="rounded-xl bg-[#F3EFE6] px-4 py-3 text-[17px] text-[#434D47]">
        {strings.guidanceDisclaimer}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onCheckAnother}
          className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-xl border-2 border-[#1B4332] bg-white px-5 py-3 text-[20px] font-bold text-[#1B4332] transition-colors hover:bg-[#E8F0EC]"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          <span>{strings.checkAnother}</span>
        </button>

        <a
          href="tel:1930"
          className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#991B1B] px-5 py-3 text-[20px] font-bold text-white transition-colors hover:bg-[#7F1D1D]"
        >
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
          <span>{strings.callForHelp}</span>
        </a>
      </div>
    </section>
  );
}
