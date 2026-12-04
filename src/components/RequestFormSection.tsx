import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, MapPin, Clock, Check } from 'lucide-react';
import type { BrandName, InquiryPayload, InquiryRecord } from '../types/store.ts';

interface RequestFormSectionProps {
  prefillBrand: BrandName | 'Несколько брендов';
  prefillNote: string;
}

const BRAND_OPTIONS: Array<BrandName | 'Несколько брендов'> = [
  'Caterpillar',
  'Perkins',
  'Manitou',
  'Liebherr',
  'Daewoo',
  'Komatsu',
  'JCB',
  'Несколько брендов',
];

const DELIVERY_OPTIONS: Array<{
  value: InquiryPayload['deliveryPreference'];
  label: string;
}> = [
  { value: 'auto_consolidated', label: 'Автодоставка из КНР (14–24 дня)' },
  { value: 'air_express', label: 'Авиа-экспресс из КНР (7–12 дней)' },
  { value: 'standard_china', label: 'По согласованию с менеджером' },
];

export function RequestFormSection({
  prefillBrand,
  prefillNote,
}: RequestFormSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [brand, setBrand] = useState<BrandName | 'Несколько брендов'>(prefillBrand);
  const [machineModel, setMachineModel] = useState('');
  const [partDetails, setPartDetails] = useState(prefillNote);
  const [deliveryPreference, setDeliveryPreference] =
    useState<InquiryPayload['deliveryPreference']>('auto_consolidated');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBrand(prefillBrand);
  }, [prefillBrand]);

  useEffect(() => {
    if (prefillNote) {
      setPartDetails(prefillNote);
    }
  }, [prefillNote]);

  const buildMailtoHref = (record: InquiryRecord) => {
    const subject = `Запрос запчастей ${record.brand} (${record.id}) — ${record.customerName}`;
    const deliveryLabel =
      DELIVERY_OPTIONS.find((d) => d.value === record.deliveryPreference)?.label ||
      record.deliveryPreference;

    const bodyLines = [
      `Номер заявки: ${record.id}`,
      `Заказчик: ${record.customerName}${record.companyName ? ` (${record.companyName})` : ''}`,
      `Телефон: ${record.customerPhone}`,
      `Email для ответа: ${record.customerEmail}`,
      `Бренд техники: ${record.brand}`,
      record.machineModel ? `Модель / серийный номер: ${record.machineModel}` : '',
      `Предпочтительная доставка из КНР: ${deliveryLabel}`,
      '',
      'Запрашиваемые запчасти / OEM-артикулы:',
      record.partDetails,
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:info@alba-kz.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopySummary = async (record: InquiryRecord) => {
    const text = [
      `Получатель: info@alba-kz.com`,
      `Заявка: ${record.id}`,
      `Контакт: ${record.customerName}, ${record.customerPhone}, ${record.customerEmail}`,
      `Бренд: ${record.brand}${record.machineModel ? ` (${record.machineModel})` : ''}`,
      `Детали: ${record.partDetails}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission denial
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (customerName.trim().length < 2) {
      setError('Укажите ваше имя или контактное лицо.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setError('Введите корректный адрес электронной почты.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setError('Введите контактный номер телефона (минимум 10 цифр).');
      return;
    }
    if (partDetails.trim().length < 4) {
      setError('Укажите OEM-артикул или описание необходимой запчасти.');
      return;
    }

    setSubmitting(true);
    try {
      const payload: InquiryPayload = {
        customerName: customerName.trim(),
        companyName: companyName.trim() || undefined,
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        brand,
        machineModel: machineModel.trim() || undefined,
        partDetails: partDetails.trim(),
        deliveryPreference,
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Не удалось сохранить заявку');
        }
        setSubmittedRecord(data.inquiry as InquiryRecord);
      } else {
        setSubmittedRecord({
          ...payload,
          id: `RFQ-2026-${Math.floor(100 + Math.random() * 899)}`,
          createdAt: new Date().toISOString(),
          targetEmail: 'info@alba-kz.com',
        });
      }
    } catch (err) {
      if (err instanceof Error && err.message && !err.message.includes('fetch')) {
        setError(err.message);
      } else {
        setSubmittedRecord({
          customerName: customerName.trim(),
          companyName: companyName.trim() || undefined,
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          brand,
          machineModel: machineModel.trim() || undefined,
          partDetails: partDetails.trim(),
          deliveryPreference,
          id: `RFQ-2026-${Math.floor(100 + Math.random() * 899)}`,
          createdAt: new Date().toISOString(),
          targetEmail: 'info@alba-kz.com',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="request"
      className="bg-zinc-900 text-zinc-100 border-t border-zinc-800"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contacts & Sourcing Rules */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-amber-400">
                Приём заявок на расчёт стоимости и сроков доставки из КНР
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Отправьте запрос на info@alba-kz.com
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                У нас нет локального склада в городе Атырау — все позиции заказываются индивидуально у авторизованных дистрибьютеров в Китае. Пришлите OEM-артикул или модель техники, и мы подготовим точное коммерческое предложение.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">Общая почта для всех заявок</p>
                  <a
                    href="mailto:info@alba-kz.com?subject=%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81%20%D0%B7%D0%B0%D0%BF%D1%87%D0%B0%D1%81%D1%82%D0%B5%D0%B9%20%D0%B8%D0%B7%20%D0%9A%D0%B8%D1%82%D0%B0%D1%8F"
                    className="font-mono text-base font-semibold text-white hover:text-amber-400 transition-colors"
                  >
                    info@alba-kz.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">Офис приёма обращений и выдачи заказов</p>
                  <p className="text-zinc-100 font-medium">г. Атырау, ул. Кулманова, 1</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">Обработка запросов</p>
                  <p className="text-zinc-100">Пн–Сб: 09:00–18:00 (ответ с ценой от дистрибьютера в течение 1 рабочего дня)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Lead Capture Form */}
          <div className="lg:col-span-7 bg-white text-zinc-900 rounded-2xl p-6 sm:p-8 border border-zinc-200">
            {submittedRecord ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3 pb-4 border-b border-zinc-200">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-zinc-950">
                      Заявка {submittedRecord.id} сформирована
                    </h3>
                    <p className="text-sm text-zinc-600 mt-1">
                      Запрос сохранён и готов к отправке на общую почту{' '}
                      <span className="font-mono font-semibold text-zinc-900">
                        info@alba-kz.com
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="space-y-2 text-sm bg-[#F7F7F5] p-4 rounded-xl border border-zinc-200">
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Заказчик</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {submittedRecord.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Контакты</dt>
                    <dd className="font-mono text-xs text-zinc-900 text-right">
                      {submittedRecord.customerPhone} · {submittedRecord.customerEmail}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Бренд / Модель</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {submittedRecord.brand}
                      {submittedRecord.machineModel ? ` · ${submittedRecord.machineModel}` : ''}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-zinc-200">
                    <dt className="text-zinc-500 mb-1">Список деталей</dt>
                    <dd className="text-zinc-900 whitespace-pre-line">
                      {submittedRecord.partDetails}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildMailtoHref(submittedRecord)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Отправить в почту info@alba-kz.com</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopySummary(submittedRecord)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Копировать текст</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setPartDetails('');
                  }}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-900 underline underline-offset-4 cursor-pointer"
                >
                  Создать ещё один запрос
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-3 border-b border-zinc-200">
                  <h3 className="font-display text-2xl font-bold text-zinc-950">
                    Форма запроса запчастей под заказ
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Получатель запроса: info@alba-kz.com · Закупка у авторизованных дистрибьютеров в Китае
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-name" className="block text-xs font-medium text-zinc-700 mb-1">
                      Ваше имя *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Нурлан Сериков"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-company" className="block text-xs font-medium text-zinc-700 mb-1">
                      Организация (если ТОО / ИП)
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="ТОО «ЗападТехСервис»"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-medium text-zinc-700 mb-1">
                      Ваш Email для ответа *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="snab@company.kz"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-phone" className="block text-xs font-medium text-zinc-700 mb-1">
                      Контактный телефон *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+7 (701) 000-00-00"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg font-mono text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-brand" className="block text-xs font-medium text-zinc-700 mb-1">
                      Бренд техники *
                    </label>
                    <select
                      id="rfq-brand"
                      value={brand}
                      onChange={(e) =>
                        setBrand(e.target.value as BrandName | 'Несколько брендов')
                      }
                      className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    >
                      {BRAND_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rfq-model" className="block text-xs font-medium text-zinc-700 mb-1">
                      Модель / Серийный номер (PIN)
                    </label>
                    <input
                      id="rfq-model"
                      type="text"
                      value={machineModel}
                      onChange={(e) => setMachineModel(e.target.value)}
                      placeholder="Напр. CAT 320D / JCB 3CX"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-delivery" className="block text-xs font-medium text-zinc-700 mb-1">
                    Предпочтительный способ доставки из Китая
                  </label>
                  <select
                    id="rfq-delivery"
                    value={deliveryPreference}
                    onChange={(e) =>
                      setDeliveryPreference(
                        e.target.value as InquiryPayload['deliveryPreference']
                      )
                    }
                    className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                  >
                    {DELIVERY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-parts" className="block text-xs font-medium text-zinc-700 mb-1">
                    OEM-артикулы, наименование запчастей и количество *
                  </label>
                  <textarea
                    id="rfq-parts"
                    rows={4}
                    value={partDetails}
                    onChange={(e) => setPartDetails(e.target.value)}
                    placeholder="Укажите каталожные номера, например: 254-4347 (гидронасос) — 1 шт., комплект фильтров ТО — 2 шт."
                    className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 min-h-[46px] bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Формирование заявки...'
                    : 'Сформировать и отправить запрос на info@alba-kz.com'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
