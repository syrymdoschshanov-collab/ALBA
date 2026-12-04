import { ArrowRight, Mail } from 'lucide-react';
import type { Locale, TranslationContent } from '../i18n/translations.ts';

interface HeroSectionProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  t: TranslationContent['hero'];
  onRequestQuote: () => void;
}

const LOCALE_OPTIONS: Array<{ code: Locale; label: string }> = [
  { code: 'kk', label: 'Қазақша' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export function HeroSection({
  locale,
  onChangeLocale,
  t,
  onRequestQuote,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-zinc-900 text-zinc-100 border-b border-zinc-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Top Utility Row: Language Switcher + Regional Context */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <p className="text-sm text-amber-400 font-medium tracking-wide">
            {t.kicker}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 bg-zinc-800 border border-zinc-700 rounded-lg shrink-0"
          >
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLocale(opt.code)}
                aria-pressed={locale === opt.code}
                className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  locale === opt.code
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-700/60'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h1
                className="font-display font-bold text-white leading-[1.06] tracking-tight max-w-xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
              >
                {t.headline}
              </h1>

              <p className="text-base text-zinc-300 leading-relaxed max-w-xl">
                {t.subheadline}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href="mailto:info@alba-kz.com"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-amber-400 transition-colors whitespace-nowrap py-2"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>info@alba-kz.com</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                <span>{t.metaBullets[0]}</span>
                <span aria-hidden="true">·</span>
                <span>{t.metaBullets[1]}</span>
                <span aria-hidden="true">·</span>
                <span>{t.metaBullets[2]}</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-zinc-800 min-h-[260px] lg:min-h-[380px]">
            <img
              src="/src/assets/images/hero_parts_warehouse_1796378056970.jpg"
              alt={t.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-transparent"
            />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-amber-400 font-medium">
                  {t.imageCaptionTitle}
                </p>
                <p className="text-sm text-zinc-100 font-medium mt-0.5">
                  {t.imageCaptionBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-zinc-800">
          {t.kpiStrip.map((item) => (
            <div key={item.title}>
              <p className="font-mono text-lg sm:text-xl font-semibold text-white">
                {item.title}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
