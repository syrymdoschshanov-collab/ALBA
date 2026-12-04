import type { SampleCategory } from '../types/store.ts';
import { PartImage } from './PartImage.tsx';

interface SamplesSectionProps {
  onSelectSampleForQuote: (sample: SampleCategory) => void;
}

const SAMPLE_CATEGORIES: SampleCategory[] = [
  {
    id: 'hydraulics',
    title: 'Гидравлические насосы и распределители',
    brands: ['Caterpillar', 'Komatsu', 'Manitou', 'JCB'],
    exampleCodes: 'Образцы OEM: 254-4347, 708-2L-00300, 20/925580',
    description:
      'Аксиально-поршневые, тандемные и шестеренные гидронасосы с проверкой на стенде перед отгрузкой от дистрибьютера в КНР.',
    leadTime: 'Срок из КНР: 10–18 дней',
    imageUrl: '/src/assets/images/part_hydraulic_pump_1796378057581.jpg',
  },
  {
    id: 'fuel-injection',
    title: 'Топливные форсунки Common Rail и ТНВД',
    brands: ['Caterpillar', 'Liebherr', 'Daewoo', 'Perkins'],
    exampleCodes: 'Образцы OEM: 326-4700, 10118954, 65.10101-7072',
    description:
      'Электрогидравлические форсунки, насос-форсунки PLD и ремкомплекты уплотнений от официальных каналов в Китае.',
    leadTime: 'Авиа-доставка: 7–12 дней',
    imageUrl: '/src/assets/images/part_diesel_injector_1796378058157.jpg',
  },
  {
    id: 'filtration',
    title: 'Комплекты фильтрации для планового ТО',
    brands: ['Perkins', 'JCB', 'Manitou', 'Caterpillar'],
    exampleCodes: 'Образцы OEM: 26560201, 320/06837, 563416',
    description:
      'Сеты масляных, топливных, воздушных и гидравлических фильтров для корпоративных автопарков под заказ партиями.',
    leadTime: 'Авто-доставка: 14–22 дня',
    imageUrl: '/src/assets/images/part_filtration_kit_1796378059504.jpg',
  },
  {
    id: 'undercarriage',
    title: 'Ходовая часть: катки, звёздочки, цепи',
    brands: ['Liebherr', 'Daewoo', 'Caterpillar', 'Komatsu'],
    exampleCodes: 'Образцы OEM: 9078412, K1001809, 2401-9227',
    description:
      'Опорные и поддерживающие катки, ведущие сегменты и натяжители гусениц с консолидацией тяжёлых грузов.',
    leadTime: 'Авто-доставка: 18–25 дней',
    imageUrl: '/src/assets/images/part_undercarriage_roller_1796378058511.jpg',
  },
  {
    id: 'turbo-engine',
    title: 'Турбокомпрессоры и узлы ДВС',
    brands: ['Perkins', 'Komatsu', 'Caterpillar', 'Liebherr'],
    exampleCodes: 'Образцы OEM: 2674A820, 6754-81-8090',
    description:
      'Турбонагнетатели, головки блока цилиндров, поршневые группы и водяные насосы под серийный номер двигателя.',
    leadTime: 'Авиа / авто: 9–18 дней',
    imageUrl: '/src/assets/images/part_turbocharger_assembly_1796378059334.jpg',
  },
];

export function SamplesSection({ onSelectSampleForQuote }: SamplesSectionProps) {
  return (
    <section
      id="samples"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16 border-t border-zinc-200"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
        <div>
          <p className="text-xs font-medium text-zinc-500">
            Фотографии представлены как образцы поставляемой продукции (не складское наличие)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
            Образцы поставляемых узлов
          </h2>
        </div>
        <p className="text-sm text-zinc-600 max-w-md">
          Каждый узел заказывается индивидуально у авторизованного дистрибьютера в КНР по вашему артикулу.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {SAMPLE_CATEGORIES.map((sample) => (
          <article
            key={sample.id}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                <PartImage
                  src={sample.imageUrl}
                  alt={`Образец узла: ${sample.title}`}
                  oemCode={sample.exampleCodes}
                  brand={sample.brands.join(' · ')}
                  className="w-full h-full"
                />
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-800">Образец узла</span>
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
                Запросить цену
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
