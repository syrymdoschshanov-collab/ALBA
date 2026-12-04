export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display text-sm font-bold text-white">ALBA-KZ</span>
          <span aria-hidden="true">·</span>
          <span>г. Атырау, ул. Кулманова, 1</span>
          <span aria-hidden="true">·</span>
          <a
            href="mailto:info@alba-kz.com"
            className="text-zinc-200 hover:text-amber-400 transition-colors"
          >
            info@alba-kz.com
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Поставка под заказ из КНР</span>
          <span aria-hidden="true">·</span>
          <span>© 2026 Alba-KZ</span>
        </div>
      </div>
    </footer>
  );
}
