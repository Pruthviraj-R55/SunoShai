import { ShieldCheck } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../data/translations';
import type { LanguageCode } from '../types';

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  tagline: string;
}

export function Header({ language, onLanguageChange, tagline }: HeaderProps) {
  return (
    <header className="border-b border-[#d6cfc2] bg-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1b4d3e] text-white"
            aria-hidden="true"
          >
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1b4d3e] sm:text-3xl">
              SunoSahi
            </h1>
            <p className="text-base font-medium text-[#44403c]">{tagline}</p>
          </div>
        </div>

        <nav aria-label="Language selection" className="flex flex-wrap gap-2">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isActive = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                aria-pressed={isActive}
                className={`min-h-[48px] rounded-lg border px-3.5 py-2 text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2 ${
                  isActive
                    ? 'border-[#1b4d3e] bg-[#1b4d3e] text-white'
                    : 'border-[#d6cfc2] bg-[#faf7f0] text-[#1c1917] hover:bg-[#f2ede2]'
                }`}
              >
                {lang.nativeName}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

