import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, MapPin, Clock, Check } from 'lucide-react';
import type { BrandName, InquiryPayload, InquiryRecord } from '../types/store.ts';
import type { TranslationContent } from '../i18n/translations.ts';

interface RequestFormSectionProps {
  t: TranslationContent['form'];
  prefillBrand: BrandName | 'Несколько брендов';
  prefillNote: string;
}

const BRAND_LIST: BrandName[] = [
  'Caterpillar',
  'Perkins',
  'Manitou',
  'Liebherr',
  'Daewoo',
  'Komatsu',
  'JCB',
];

export function RequestFormSection({
  t,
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

  const formatBrandDisplay = (val: BrandName | 'Несколько брендов') =>
    val === 'Несколько брендов' ? t.multiBrandOption : val;

  const buildMailtoHref = (record: InquiryRecord) => {
    const brandDisplay = formatBrandDisplay(record.brand);
    const subject = `${t.confirmed.mailSubjectPrefix} ${brandDisplay} (${record.id}) — ${record.customerName}`;
    const deliveryLabel = t.deliveryOptions[record.deliveryPreference];

    const bodyLines = [
      `${t.confirmed.mailLabels.id}: ${record.id}`,
      `${t.confirmed.mailLabels.customer}: ${record.customerName}${record.companyName ? ` (${record.companyName})` : ''}`,
      `${t.confirmed.mailLabels.phone}: ${record.customerPhone}`,
      `${t.confirmed.mailLabels.email}: ${record.customerEmail}`,
      `${t.confirmed.mailLabels.brand}: ${brandDisplay}`,
      record.machineModel ? `${t.confirmed.mailLabels.model}: ${record.machineModel}` : '',
      `${t.confirmed.mailLabels.delivery}: ${deliveryLabel}`,
      '',
      t.confirmed.mailLabels.partsHeading,
      record.partDetails,
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:info@alba-kz.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopySummary = async (record: InquiryRecord) => {
    const brandDisplay = formatBrandDisplay(record.brand);
    const text = [
      `${t.confirmed.mailLabels.recipient}: info@alba-kz.com`,
      `${t.confirmed.mailLabels.id}: ${record.id}`,
      `${t.confirmed.mailLabels.customer}: ${record.customerName}, ${record.customerPhone}, ${record.customerEmail}`,
      `${t.confirmed.mailLabels.brand}: ${brandDisplay}${record.machineModel ? ` (${record.machineModel})` : ''}`,
      `${t.confirmed.mailLabels.partsHeading} ${record.partDetails}`,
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
      setError(t.validation.name);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setError(t.validation.email);
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setError(t.validation.phone);
      return;
    }
    if (partDetails.trim().length < 4) {
      setError(t.validation.parts);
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
          throw new Error(data.error || t.validation.genericError);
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
              <p className="text-xs font-medium text-amber-400">{t.eyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {t.heading}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.intro}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">{t.emailLabel}</p>
                  <a
                    href="mailto:info@alba-kz.com"
                    className="font-mono text-base font-semibold text-white hover:text-amber-400 transition-colors"
                  >
                    info@alba-kz.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">{t.officeLabel}</p>
                  <p className="text-zinc-100 font-medium">{t.officeValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">{t.hoursLabel}</p>
                  <p className="text-zinc-100">{t.hoursValue}</p>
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
                      {t.confirmed.titlePrefix} {submittedRecord.id}
                    </h3>
                    <p className="text-sm text-zinc-600 mt-1">
                      {t.confirmed.subtitlePrefix}{' '}
                      <span className="font-mono font-semibold text-zinc-900">
                        info@alba-kz.com
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="space-y-2 text-sm bg-[#F7F7F5] p-4 rounded-xl border border-zinc-200">
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">{t.confirmed.customerLabel}</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {submittedRecord.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">{t.confirmed.contactsLabel}</dt>
                    <dd className="font-mono text-xs text-zinc-900 text-right">
                      {submittedRecord.customerPhone} · {submittedRecord.customerEmail}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">{t.confirmed.brandModelLabel}</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {formatBrandDisplay(submittedRecord.brand)}
                      {submittedRecord.machineModel ? ` · ${submittedRecord.machineModel}` : ''}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-zinc-200">
                    <dt className="text-zinc-500 mb-1">{t.confirmed.partsListLabel}</dt>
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
                    <span>{t.confirmed.mailtoButton}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopySummary(submittedRecord)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" />
                        <span>{t.confirmed.copiedButton}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.confirmed.copyButton}</span>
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
                  {t.confirmed.newRequestButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-3 border-b border-zinc-200">
                  <h3 className="font-display text-2xl font-bold text-zinc-950">
                    {t.formTitle}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">{t.formSubtitle}</p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-name" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.nameLabel}
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-company" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.companyLabel}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={t.companyPlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.emailInputLabel}
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-phone" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg font-mono text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-brand" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.brandLabel}
                    </label>
                    <select
                      id="rfq-brand"
                      value={brand}
                      onChange={(e) =>
                        setBrand(e.target.value as BrandName | 'Несколько брендов')
                      }
                      className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    >
                      {BRAND_LIST.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="Несколько брендов">{t.multiBrandOption}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rfq-model" className="block text-xs font-medium text-zinc-700 mb-1">
                      {t.modelLabel}
                    </label>
                    <input
                      id="rfq-model"
                      type="text"
                      value={machineModel}
                      onChange={(e) => setMachineModel(e.target.value)}
                      placeholder={t.modelPlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-delivery" className="block text-xs font-medium text-zinc-700 mb-1">
                    {t.deliveryLabel}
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
                    {(
                      Object.keys(t.deliveryOptions) as Array<
                        InquiryPayload['deliveryPreference']
                      >
                    ).map((key) => (
                      <option key={key} value={key}>
                        {t.deliveryOptions[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-parts" className="block text-xs font-medium text-zinc-700 mb-1">
                    {t.partsLabel}
                  </label>
                  <textarea
                    id="rfq-parts"
                    rows={4}
                    value={partDetails}
                    onChange={(e) => setPartDetails(e.target.value)}
                    placeholder={t.partsPlaceholder}
                    className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-zinc-900 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 min-h-[46px] bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  {submitting ? t.submitBusy : t.submitIdle}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
