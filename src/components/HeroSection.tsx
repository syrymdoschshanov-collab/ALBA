import { ArrowRight, Mail } from 'lucide-react';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section id="top" className="bg-zinc-900 text-zinc-100 border-b border-zinc-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <p className="text-sm text-amber-400 font-medium tracking-wide">
                г. Атырау, ул. Кулманова, 1 · Прямые поставки из Китая под заказ
              </p>

              <h1
                className="font-display font-bold text-white leading-[1.06] tracking-tight max-w-xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
              >
                Поставка запчастей для спецтехники от дистрибьютеров в Китае
              </h1>

              <p className="text-base text-zinc-300 leading-relaxed max-w-xl">
                Индивидуальный подбор и доставка оригинальных комплектующих Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu и JCB напрямую от авторизованных дистрибьютеров КНР. Работаем исключительно под запрос заказчика без наценок за локальное хранение.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span>Запросить расчёт на info@alba-kz.com</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href="mailto:info@alba-kz.com?subject=%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81%20%D0%BD%D0%B0%20%D0%BF%D0%BE%D0%B4%D0%B1%D0%BE%D1%80%20%D0%B7%D0%B0%D0%BF%D1%87%D0%B0%D1%81%D1%82%D0%B5%D0%B9"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-amber-400 transition-colors whitespace-nowrap py-2"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>info@alba-kz.com</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                <span>Поставка под заказ (без склада в Атырау)</span>
                <span aria-hidden="true">·</span>
                <span>Авторизованные дистрибьютеры КНР</span>
                <span aria-hidden="true">·</span>
                <span>Офис приёма заявок: ул. Кулманова, 1</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-zinc-800 min-h-[260px] lg:min-h-[380px]">
            <img
              src="/src/assets/images/hero_parts_warehouse_1796378056970.jpg"
              alt="Образцы поставляемых запчастей и узлов для спецтехники"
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
                  Фотографии представлены как образцы продукции
                </p>
                <p className="text-sm text-zinc-100 font-medium mt-0.5">
                  Подбор и доставка агрегатов из Китая по OEM-артикулу и серийному номеру
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-zinc-800">
          <div>
            <p className="font-mono text-lg sm:text-xl font-semibold text-white">
              7 мировых марок
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, JCB
            </p>
          </div>
          <div>
            <p className="font-mono text-lg sm:text-xl font-semibold text-white">
              Авторизованные дистрибьютеры
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Прямые отгрузки со складов официальных партнёров в Китае
            </p>
          </div>
          <div>
            <p className="font-mono text-lg sm:text-xl font-semibold text-white">
              Только под заказ
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Сверка цены и сроков поставки перед оплатой по каждой заявке
            </p>
          </div>
          <div>
            <p className="font-mono text-lg sm:text-xl font-semibold text-white">
              info@alba-kz.com
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Единая почта для заявок · г. Атырау, ул. Кулманова, 1
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
