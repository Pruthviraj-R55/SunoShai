import { FileText, ChevronRight } from 'lucide-react';
import { DEMO_SCENARIOS } from '../data/demoScenarios';
import { UIStrings } from '../i18n/translations';
import { LanguageCode } from '../types';

interface DemoScenariosProps {
  language: LanguageCode;
  strings: UIStrings;
  onSelectScenario: (message: string) => void;
}

export function DemoScenarios({
  language,
  strings,
  onSelectScenario
}: DemoScenariosProps) {
  return (
    <section
      aria-labelledby="demo-scenarios-heading"
      className="rounded-2xl border border-[#D9D3C5] bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex items-start gap-3">
        <FileText className="mt-1 h-6 w-6 shrink-0 text-[#1B4332]" aria-hidden="true" />
        <div>
          <h2
            id="demo-scenarios-heading"
            className="text-[22px] font-bold text-[#1A1F1C]"
          >
            {strings.demoHeading}
          </h2>
          <p className="mt-1 text-[18px] text-[#434D47]">{strings.demoSubheading}</p>
        </div>
      </div>

      <div className="space-y-3">
        {DEMO_SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            onClick={() => onSelectScenario(scenario.message)}
            className="flex w-full min-h-[60px] items-center justify-between gap-3 rounded-xl border border-[#D9D3C5] bg-[#FAF8F3] px-4 py-3.5 text-left transition-colors hover:border-[#1B4332] hover:bg-[#E8F0EC]"
          >
            <div className="min-w-0">
              <div className="text-[14px] font-semibold uppercase tracking-wide text-[#1B4332]">
                {scenario.category[language]}
              </div>
              <div className="text-[19px] font-bold text-[#1A1F1C]">
                {scenario.title[language]}
              </div>
              <div className="mt-1 truncate text-[16px] text-[#434D47]">
                {scenario.message}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 text-[16px] font-semibold text-[#1B4332]">
              <span className="hidden sm:inline">{strings.demoClickHint}</span>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
