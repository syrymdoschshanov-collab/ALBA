import type { TranslationContent } from '../i18n/translations.ts';

interface HeaderProps {
  t: TranslationContent['nav'];
  onRequestQuote: () => void;
}

export function Header({ t, onRequestQuote }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
        >
          ALBA-KZ
        </a>

        {/* Zone 2: 4 Single-line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#capabilities"
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 hover:underline underline-offset-4"
          >
            {t.capabilities}
          </a>
          <a
            href="#brands"
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 hover:underline underline-offset-4"
          >
            {t.brands}
          </a>
          <a
            href="#samples"
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 hover:underline underline-offset-4"
          >
            {t.samples}
          </a>
          <a
            href="#request"
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 hover:underline underline-offset-4"
          >
            {t.contacts}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="px-4 py-2.5 min-h-[40px] bg-zinc-900 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            {t.requestQuote}
          </button>
        </div>
      </div>
    </header>
  );
}
