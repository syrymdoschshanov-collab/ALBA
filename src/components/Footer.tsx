import type { Locale, TranslationContent } from '../i18n/translations.ts';

interface FooterProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  t: TranslationContent['footer'];
}

export function Footer({ locale, onChangeLocale, t }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display text-sm font-bold text-white">ALBA-KZ</span>
          <span aria-hidden="true">·</span>
          <span>{t.address}</span>
          <span aria-hidden="true">·</span>
          <a
            href="mailto:info@alba-kz.com"
            className="text-zinc-200 hover:text-amber-400 transition-colors"
          >
            info@alba-kz.com
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="inline-flex items-center gap-2">
            {(
              [
                { code: 'kk', label: 'ҚАЗ' },
                { code: 'en', label: 'ENG' },
                { code: 'ru', label: 'РУС' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLocale(opt.code)}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  locale === opt.code
                    ? 'text-amber-400 bg-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span aria-hidden="true">·</span>
          <span>{t.sourcingNote}</span>
          <span aria-hidden="true">·</span>
          <span>{t.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
