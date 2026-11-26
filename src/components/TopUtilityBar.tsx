import { useEffect, useState } from 'react';
import { Globe, Radio } from 'lucide-react';
import { formatCalendarBar } from '../utils/calendars';
import { TRANSLATIONS } from '../utils/i18n';
import type { Language, TickerItem } from '../types/portal';

interface TopUtilityBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  ticker: TickerItem[];
}

export function TopUtilityBar({ lang, onChangeLang, ticker }: TopUtilityBarProps) {
  const [now, setNow] = useState(() => new Date());
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const cal = formatCalendarBar(now, lang);
  const activeTicker = ticker.filter((item) => item.active);

  return (
    <div className="w-full border-b border-stone-200 bg-[#F4F0E8]">
      {/* Multi-Calendar Date & Time + Language Switcher */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs text-stone-700 sm:px-6">
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium tabular-nums"
          data-testid="calendar-bar"
        >
          <span className="font-semibold text-[#0B2D59]">{cal.dayAndTime}</span>
          <span aria-hidden="true" className="text-stone-400">·</span>
          <span>{cal.gregorian}</span>
          <span aria-hidden="true" className="text-stone-400">·</span>
          <span className="text-[#9A3412]">{cal.bengali}</span>
          <span aria-hidden="true" className="text-stone-400">·</span>
          <span className="text-stone-600">{cal.hijri}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Globe className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded border border-stone-300 bg-white p-0.5"
          >
            {(
              [
                { code: 'bn', label: 'বাংলা' },
                { code: 'en', label: 'English' },
                { code: 'ar', label: 'العربية' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#0B2D59] text-white'
                    : 'text-stone-700 hover:text-[#0B2D59]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Breaking News Ticker */}
      {activeTicker.length > 0 && (
        <div className="bg-[#0B2D59] text-white border-t border-[#163D70]">
          <div className="mx-auto flex max-w-7xl items-center overflow-hidden px-4 sm:px-6">
            <div className="relative z-10 flex items-center gap-2 bg-[#B91C1C] px-3 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.breakingLabel}</span>
            </div>
            <div
              className="relative flex-1 overflow-hidden py-2 ps-4 [mask-image:linear-gradient(to_right,transparent,black_18px,black_calc(100%-18px),transparent)]"
              data-testid="breaking-ticker"
            >
              <div className="ticker-track gap-12 text-xs sm:text-sm font-medium text-stone-100">
                {[...activeTicker, ...activeTicker].map((item, idx) => {
                  const headline = item.text[lang] || item.text.bn || item.text.en;
                  return (
                    <span key={`${item.id}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                      {item.priority === 'urgent' && (
                        <span className="text-[#F59E0B] font-semibold">[{lang === 'bn' ? 'জরুরি' : lang === 'ar' ? 'عاجل' : 'URGENT'}]</span>
                      )}
                      <span>{headline}</span>
                      <span aria-hidden="true" className="text-stone-400">◆</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
