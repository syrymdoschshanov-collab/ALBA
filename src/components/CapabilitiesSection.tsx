import type { BrandName } from '../types/store.ts';
import type { TranslationContent } from '../i18n/translations.ts';

interface CapabilitiesSectionProps {
  t: TranslationContent['capabilities'];
  onSelectBrandForQuote: (brand: BrandName) => void;
}

const BRAND_ORDER: BrandName[] = [
  'Caterpillar',
  'Perkins',
  'Manitou',
  'Liebherr',
  'Daewoo',
  'Komatsu',
  'JCB',
];

export function CapabilitiesSection({
  t,
  onSelectBrandForQuote,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-14"
    >
      {/* Part 1: Mechanism & Asymmetric Bento Grid */}
      <div>
        <div className="max-w-2xl space-y-2 pb-8 border-b border-zinc-200">
          <p className="text-xs font-medium text-zinc-500">{t.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950">
            {t.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
          {t.steps.map((step) => (
            <article
              key={step.num}
              className={`${step.span} bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-4`}
            >
              <div className="space-y-2.5">
                <span className="font-mono text-sm font-semibold text-amber-700">
                  {step.num}
                </span>
                <h3 className="text-lg font-semibold text-zinc-950 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed max-w-2xl">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2: Supported Global Brands */}
      <div id="brands" className="pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200">
          <div>
            <p className="text-xs font-medium text-zinc-500">{t.brandsEyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
              {t.brandsHeading}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">{t.brandsSubtext}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {BRAND_ORDER.map((brandName) => {
            const profile = t.brands[brandName];
            return (
              <div
                key={brandName}
                className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-zinc-400 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-zinc-950">
                      {brandName}
                    </h3>
                    <span className="text-xs text-zinc-500 whitespace-nowrap">
                      {t.brandTag}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed">{profile.focus}</p>
                  <p className="text-xs text-zinc-500 pt-1">{profile.popularLines}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBrandForQuote(brandName)}
                  className="self-start px-3.5 py-2 min-h-[38px] bg-[#F7F7F5] hover:bg-amber-500 text-zinc-900 text-xs font-semibold rounded-lg border border-zinc-200 hover:border-amber-500 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.brandButtonPrefix} {brandName}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
