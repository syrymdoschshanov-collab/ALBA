import type { BrandName, BrandProfile } from '../types/store.ts';

interface CapabilitiesSectionProps {
  onSelectBrandForQuote: (brand: BrandName) => void;
}

const PROCESS_STEPS = [
  {
    num: '01.',
    title: 'Приём заявки на info@alba-kz.com',
    body: 'Вы отправляете OEM-артикул, наименование детали или серийный номер спецтехники через форму на сайте или напрямую на нашу почту.',
    span: 'lg:col-span-2',
  },
  {
    num: '02.',
    title: 'Проверка у дистрибьютеров в Китае',
    body: 'Запрашиваем актуальное наличие, заводское происхождение и подтверждаем цену у авторизованных дистрибьютеров на территории КНР.',
    span: 'lg:col-span-1',
  },
  {
    num: '03.',
    title: 'Согласование сроков и счёта',
    body: 'Направляем коммерческое предложение с выбором авиа-экспресса или автодоставки и оформляем договор поставки без скрытых складских наценок.',
    span: 'lg:col-span-1',
  },
  {
    num: '04.',
    title: 'Контроль отгрузки и выдача в Атырау',
    body: 'Сопровождаем таможенную очистку, присылаем фотоотчёт перед отправкой и выдаём заказ с пакетом документов в офисе на ул. Кулманова, 1.',
    span: 'lg:col-span-2',
  },
];

const BRAND_PROFILES: BrandProfile[] = [
  {
    name: 'Caterpillar',
    focus: 'Двигатели серии C4.4–C18, главная гидравлика, топливные системы и ходовая часть',
    popularLines: 'Экскаваторы 320D/336D, бульдозеры D6/D8, погрузчики 950/966',
  },
  {
    name: 'Perkins',
    focus: 'Дизельные агрегаты 1104/1106/400, турбокомпрессоры, ТНВД и комплекты прокладок',
    popularLines: 'Дизель-генераторы и силовые установки спецтехники',
  },
  {
    name: 'Manitou',
    focus: 'Гидрораспределители, цилиндры стрелы, мосты Dana Spicer и фильтры трансмиссии',
    popularLines: 'Телескопические погрузчики MLT и строительные серии MT',
  },
  {
    name: 'Liebherr',
    focus: 'Топливные форсунки PLD/CR, опорные катки, поворотные круги и электроника',
    popularLines: 'Карьерные и строительные экскаваторы R924–R954, погрузчики L550',
  },
  {
    name: 'Daewoo',
    focus: 'Комплектующие для двигателей Doosan/Daewoo DL06/DL08, звёздочки и редукторы',
    popularLines: 'Гусеничные и колёсные экскаваторы Solar и DX-серии',
  },
  {
    name: 'Komatsu',
    focus: 'Аксиально-поршневые насосы HPV, турбины Holset, клапаны EPC и ремкомплекты',
    popularLines: 'Экскаваторы PC200/PC300/PC400, фронтальные погрузчики WA',
  },
  {
    name: 'JCB',
    focus: 'Тандемные гидронасосы, детали двигателя DieselMax 444, пальцы и втулки',
    popularLines: 'Экскаваторы-погрузчики 3CX / 4CX, гусеничные машины JS',
  },
];

export function CapabilitiesSection({ onSelectBrandForQuote }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-14"
    >
      {/* Part 1: Mechanism & Asymmetric Bento Grid */}
      <div>
        <div className="max-w-2xl space-y-2 pb-8 border-b border-zinc-200">
          <p className="text-xs font-medium text-zinc-500">
            Прозрачная модель работы без локального склада в г. Атырау
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950">
            Как организована поставка запчастей из Китая
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
          {PROCESS_STEPS.map((step) => (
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
            <p className="text-xs font-medium text-zinc-500">
              Прямой закуп у авторизованных дистрибьютеров в КНР
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
              Мировые бренды под заказ
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">
            Выберите марку техники, чтобы сразу подставить её в форму запроса на почту info@alba-kz.com.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {BRAND_PROFILES.map((brand) => (
            <div
              key={brand.name}
              className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-zinc-400 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-zinc-950">
                    {brand.name}
                  </h3>
                  <span className="text-xs text-zinc-500 whitespace-nowrap">
                    Под заказ из КНР
                  </span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">{brand.focus}</p>
                <p className="text-xs text-zinc-500 pt-1">{brand.popularLines}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectBrandForQuote(brand.name)}
                className="self-start px-3.5 py-2 min-h-[38px] bg-[#F7F7F5] hover:bg-amber-500 text-zinc-900 text-xs font-semibold rounded-lg border border-zinc-200 hover:border-amber-500 transition-colors whitespace-nowrap cursor-pointer"
              >
                Запросить запчасти {brand.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
