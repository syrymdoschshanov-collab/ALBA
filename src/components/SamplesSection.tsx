import type { SampleCategory } from '../types/store.ts';
import type { TranslationContent } from '../i18n/translations.ts';
import { PartImage } from './PartImage.tsx';

interface SamplesSectionProps {
  t: TranslationContent['samples'];
  onSelectSampleForQuote: (sample: SampleCategory) => void;
}

export function SamplesSection({ t, onSelectSampleForQuote }: SamplesSectionProps) {
  return (
    <section
      id="samples"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16 border-t border-zinc-200"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
        <div>
          <p className="text-xs font-medium text-zinc-500">{t.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
            {t.heading}
          </h2>
        </div>
        <p className="text-sm text-zinc-600 max-w-md">{t.subtext}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {t.items.map((sample) => (
          <article
            key={sample.id}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                <PartImage
                  src={sample.imageUrl}
                  alt={sample.title}
                  oemCode={sample.exampleCodes}
                  brand={sample.brands.join(' · ')}
                  className="w-full h-full"
                />
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-800">{t.cardTag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sample.leadTime}</span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-950 leading-snug">
                  {sample.title}
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed">
                  {sample.description}
                </p>

                <p className="font-mono text-xs text-zinc-500 pt-1">
                  {sample.exampleCodes}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
              <span className="text-xs text-zinc-500 truncate">
                {sample.brands.join(' · ')}
              </span>

              <button
                type="button"
                onClick={() => onSelectSampleForQuote(sample)}
                className="px-3.5 py-2 min-h-[38px] bg-zinc-900 hover:bg-amber-500 hover:text-zinc-950 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.buttonLabel}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
