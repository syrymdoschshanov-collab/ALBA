import { useState } from 'react';
import type { BrandName, SampleCategory } from './types/store.ts';
import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { CapabilitiesSection } from './components/CapabilitiesSection.tsx';
import { SamplesSection } from './components/SamplesSection.tsx';
import { RequestFormSection } from './components/RequestFormSection.tsx';
import { Footer } from './components/Footer.tsx';

export default function App() {
  const [prefillBrand, setPrefillBrand] = useState<BrandName | 'Несколько брендов'>('Caterpillar');
  const [prefillNote, setPrefillNote] = useState('');

  const scrollToRequest = () => {
    const el = document.getElementById('request');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectBrandForQuote = (brand: BrandName) => {
    setPrefillBrand(brand);
    setPrefillNote(`Запрос на подбор и расчёт цены по бренду ${brand} под заказ из Китая:\n`);
    scrollToRequest();
  };

  const handleSelectSampleForQuote = (sample: SampleCategory) => {
    setPrefillBrand(sample.brands[0] ?? 'Несколько брендов');
    setPrefillNote(
      `Интересует поставка под заказ из Китая — ${sample.title} (${sample.exampleCodes}).\nУточните стоимость и сроки доставки до г. Атырау (ул. Кулманова, 1): `
    );
    scrollToRequest();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-zinc-900">
      <Header onRequestQuote={scrollToRequest} />

      <main className="flex-1">
        <HeroSection onRequestQuote={scrollToRequest} />
        <CapabilitiesSection onSelectBrandForQuote={handleSelectBrandForQuote} />
        <SamplesSection onSelectSampleForQuote={handleSelectSampleForQuote} />
        <RequestFormSection prefillBrand={prefillBrand} prefillNote={prefillNote} />
      </main>

      <Footer />
    </div>
  );
}
