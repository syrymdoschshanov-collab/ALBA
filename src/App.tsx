import { useEffect, useState } from 'react';
import type { BrandName, SampleCategory } from './types/store.ts';
import { TRANSLATIONS, type Locale } from './i18n/translations.ts';
import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { CapabilitiesSection } from './components/CapabilitiesSection.tsx';
import { SamplesSection } from './components/SamplesSection.tsx';
import { RequestFormSection } from './components/RequestFormSection.tsx';
import { Footer } from './components/Footer.tsx';

const LOCALE_STORAGE_KEY = 'alba_kz_locale';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'kk' || saved === 'en' || saved === 'ru') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'kk';
  });

  const [prefillBrand, setPrefillBrand] = useState<BrandName | 'Несколько брендов'>('Caterpillar');
  const [prefillNote, setPrefillNote] = useState('');

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = locale;
    document.title = t.meta.title;
  }, [locale, t.meta.title]);

  const scrollToRequest = () => {
    const el = document.getElementById('request');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectBrandForQuote = (brand: BrandName) => {
    setPrefillBrand(brand);
    setPrefillNote(t.form.prefillBrandNote(brand));
    scrollToRequest();
  };

  const handleSelectSampleForQuote = (sample: SampleCategory) => {
    setPrefillBrand(sample.brands[0] ?? 'Несколько брендов');
    setPrefillNote(t.form.prefillSampleNote(sample.title, sample.exampleCodes));
    scrollToRequest();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-zinc-900">
      <Header t={t.nav} onRequestQuote={scrollToRequest} />

      <main className="flex-1">
        <HeroSection
          locale={locale}
          onChangeLocale={setLocale}
          t={t.hero}
          onRequestQuote={scrollToRequest}
        />
        <CapabilitiesSection
          t={t.capabilities}
          onSelectBrandForQuote={handleSelectBrandForQuote}
        />
        <SamplesSection
          t={t.samples}
          onSelectSampleForQuote={handleSelectSampleForQuote}
        />
        <RequestFormSection
          t={t.form}
          prefillBrand={prefillBrand}
          prefillNote={prefillNote}
        />
      </main>

      <Footer locale={locale} onChangeLocale={setLocale} t={t.footer} />
    </div>
  );
}
