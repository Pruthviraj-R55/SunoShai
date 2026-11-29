import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { LanguageCode } from '../types';

interface LanguageSelectorProps {
  selected: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  label: string;
}

export function LanguageSelector({ selected, onChange, label }: LanguageSelectorProps) {
  return (
    <section aria-label={label} className="w-full">
      <div className="mb-2 flex items-center gap-2 text-[18px] font-semibold text-[#1B4332]">
        <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {LANGUAGE_OPTIONS.map((option) => {
          const isSelected = option.code === selected;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => onChange(option.code)}
              aria-pressed={isSelected}
              className={`min-h-[52px] rounded-xl border-2 px-3 py-2 text-center transition-colors ${
                isSelected
                  ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-sm'
                  : 'border-[#D9D3C5] bg-white text-[#1A1F1C] hover:border-[#1B4332] hover:bg-[#F3EFE6]'
              }`}
            >
              <span className="block text-[19px] font-bold leading-tight">
                {option.nativeName}
              </span>
              {option.nativeName !== option.englishName && (
                <span
                  className={`block text-[14px] ${
                    isSelected ? 'text-[#E8F0EC]' : 'text-[#434D47]'
                  }`}
                >
                  {option.englishName}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
