import type { BrandName, InquiryPayload } from '../types/store.ts';

export type Locale = 'kk' | 'en' | 'ru';

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    capabilities: string;
    brands: string;
    samples: string;
    contacts: string;
    requestQuote: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    metaBullets: [string, string, string];
    imageCaptionTitle: string;
    imageCaptionBody: string;
    imageAlt: string;
    kpiStrip: Array<{ title: string; subtitle: string }>;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    steps: Array<{ num: string; title: string; body: string; span: string }>;
    brandsEyebrow: string;
    brandsHeading: string;
    brandsSubtext: string;
    brandTag: string;
    brandButtonPrefix: string;
    brands: Record<BrandName, { focus: string; popularLines: string }>;
  };
  samples: {
    eyebrow: string;
    heading: string;
    subtext: string;
    cardTag: string;
    buttonLabel: string;
    items: Array<{
      id: string;
      title: string;
      brands: BrandName[];
      exampleCodes: string;
      description: string;
      leadTime: string;
      imageUrl: string;
    }>;
  };
  form: {
    eyebrow: string;
    heading: string;
    intro: string;
    emailLabel: string;
    officeLabel: string;
    officeValue: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    brandLabel: string;
    multiBrandOption: string;
    modelLabel: string;
    modelPlaceholder: string;
    deliveryLabel: string;
    deliveryOptions: Record<InquiryPayload['deliveryPreference'], string>;
    partsLabel: string;
    partsPlaceholder: string;
    submitIdle: string;
    submitBusy: string;
    validation: {
      name: string;
      email: string;
      phone: string;
      parts: string;
      genericError: string;
    };
    confirmed: {
      titlePrefix: string;
      subtitlePrefix: string;
      customerLabel: string;
      contactsLabel: string;
      brandModelLabel: string;
      partsListLabel: string;
      mailtoButton: string;
      copyButton: string;
      copiedButton: string;
      newRequestButton: string;
      mailSubjectPrefix: string;
      mailLabels: {
        id: string;
        customer: string;
        phone: string;
        email: string;
        brand: string;
        model: string;
        delivery: string;
        partsHeading: string;
        recipient: string;
      };
    };
    prefillBrandNote: (brand: BrandName) => string;
    prefillSampleNote: (title: string, codes: string) => string;
  };
  footer: {
    address: string;
    sourcingNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  kk: {
    meta: {
      title: 'Alba-KZ — Қытайдан арнайы техника қосалқы бөлшектерін жеткізу | Құлманов, 1',
      description:
        'Қытайдағы ресми дистрибьютерлерден Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu және JCB қосалқы бөлшектерін тапсырыспен жеткізу. Сұранымдар: info@alba-kz.com, Атырау қ., Құлманов к-сі, 1.',
    },
    nav: {
      capabilities: 'Жеткізу сызбасы',
      brands: 'Брендтер',
      samples: 'Торап үлгілері',
      contacts: 'Байланыс',
      requestQuote: 'Сұраным жіберу',
    },
    hero: {
      kicker: 'Атырау қ., Құлманов к-сі, 1 · Қытайдан тапсырыспен тікелей жеткізу',
      headline: 'Қытайдағы ресми дистрибьютерлерден арнайы техника бөлшектерін жеткізу',
      subheadline:
        'Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu және JCB түпнұсқа тораптарын ҚХР-дағы ресми дистрибьютерлерден тікелей таңдау және жеткізу. Жергілікті қоймада сақтау үстемесінсіз, тек тапсырыс берушінің сұранымы бойынша жұмыс істейміз.',
      primaryCta: 'info@alba-kz.com поштасына сұраным жіберу',
      metaBullets: [
        'Атырауда қойма жоқ — тек тапсырыспен',
        'ҚХР ресми дистрибьютерлері',
        'Өтінім қабылдау кеңсесі: Құлманов к-сі, 1',
      ],
      imageCaptionTitle: 'Суреттер өнім үлгісі ретінде көрсетілген',
      imageCaptionBody:
        'Қытайдан OEM-артикул және сериялық нөмір бойынша агрегаттарды іріктеу және жеткізу',
      imageAlt: 'Арнайы техникаға арналған қосалқы бөлшектер мен тораптардың үлгілері',
      kpiStrip: [
        {
          title: '7 әлемдік бренд',
          subtitle: 'Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, JCB',
        },
        {
          title: 'Ресми дистрибьютерлер',
          subtitle: 'Қытайдағы ресми серіктестердің қоймаларынан тікелей жөнелту',
        },
        {
          title: 'Тек тапсырыспен',
          subtitle: 'Әр өтінім бойынша төлем алдында баға мен мерзімді нақтылау',
        },
        {
          title: 'info@alba-kz.com',
          subtitle: 'Өтінімдерге арналған бірыңғай пошта · Атырау қ., Құлманов к-сі, 1',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Атырау қаласында жергілікті қоймасыз ашық жұмыс үлгісі',
      heading: 'Қытайдан қосалқы бөлшектерді жеткізу қалай ұйымдастырылған',
      steps: [
        {
          num: '01.',
          title: 'info@alba-kz.com поштасына сұраным қабылдау',
          body: 'Сіз сайттағы нысан арқылы немесе тікелей поштамызға OEM-артикулды, бөлшек атауын немесе техниканың сериялық нөмірін жібересіз.',
          span: 'lg:col-span-2',
        },
        {
          num: '02.',
          title: 'Қытайдағы дистрибьютерлерден тексеру',
          body: 'ҚХР аумағындағы ресми дистрибьютерлерден қолжетімділікті, зауыттық шығу тегін және нақты бағасын сұратамыз.',
          span: 'lg:col-span-1',
        },
        {
          num: '03.',
          title: 'Мерзім мен шотты келісу',
          body: 'Әуе-экспресс немесе автожеткізу нұсқаларымен коммерциялық ұсыныс жолдап, артық қойма үстемесіз жеткізу шартын рәсімдейміз.',
          span: 'lg:col-span-1',
        },
        {
          num: '04.',
          title: 'Жөнелтуді бақылау және Атырауда тапсыру',
          body: 'Кедендік рәсімдеуді сүйемелдеп, жөнелтер алдында фотоесеп береміз және Құлманов к-сі, 1 кеңсесінде құжаттар топтамасымен тапсырамыз.',
          span: 'lg:col-span-2',
        },
      ],
      brandsEyebrow: 'ҚХР-дағы ресми дистрибьютерлерден тікелей сатып алу',
      brandsHeading: 'Тапсырыспен жеткізілетін әлемдік брендтер',
      brandsSubtext:
        'Техника маркасын таңдаңыз — ол info@alba-kz.com сұраным нысанына бірден толтырылады.',
      brandTag: 'ҚХР-дан тапсырыспен',
      brandButtonPrefix: 'Бөлшек сұрату:',
      brands: {
        Caterpillar: {
          focus: 'C4.4–C18 қозғалтқыштары, негізгі гидравлика, отын жүйелері және жүріс бөлігі',
          popularLines: '320D/336D экскаваторлары, D6/D8 бульдозерлері, 950/966 тиегіштері',
        },
        Perkins: {
          focus: '1104/1106/400 дизель агрегаттары, турбокомпрессорлар, ЖҚОН және тығыздағыштар',
          popularLines: 'Дизель-генераторлар мен арнайы техниканың қуат қондырғылары',
        },
        Manitou: {
          focus: 'Гидроүлестіргіштер, жебе цилиндрлері, Dana Spicer көпірлері және трансмиссия сүзгілері',
          popularLines: 'MLT телескопиялық тиегіштері және MT құрылыс сериялары',
        },
        Liebherr: {
          focus: 'PLD/CR отын форсункалары, тірек катоктары, бұрылыс шеңберлері және электроника',
          popularLines: 'R924–R954 карьерлік және құрылыс экскаваторлары, L550 тиегіштері',
        },
        Daewoo: {
          focus: 'Doosan/Daewoo DL06/DL08 қозғалтқыш бөлшектері, жұлдызшалар мен редукторлар',
          popularLines: 'Solar және DX сериялы шынжыр табанды және доңғалақты экскаваторлар',
        },
        Komatsu: {
          focus: 'HPV аксиалды-поршеньді сорғылар, Holset турбиналары, EPC клапандары және жөндеу жинақтары',
          popularLines: 'PC200/PC300/PC400 экскаваторлары, WA фронталды тиегіштері',
        },
        JCB: {
          focus: 'Тандемді гидросорғылар, DieselMax 444 қозғалтқыш бөлшектері, саусақтар мен төлкелер',
          popularLines: '3CX / 4CX экскаватор-тиегіштері, JS шынжыр табанды машиналары',
        },
      },
    },
    samples: {
      eyebrow: 'Суреттер жеткізілетін өнімнің үлгісі ретінде берілген (қоймадағы қалдық емес)',
      heading: 'Жеткізілетін тораптардың үлгілері',
      subtext:
        'Әрбір торап сіздің артикулыңыз бойынша ҚХР-дағы ресми дистрибьютерден жеке тапсырыспен алынады.',
      cardTag: 'Торап үлгісі',
      buttonLabel: 'Бағасын сұрату',
      items: [
        {
          id: 'hydraulics',
          title: 'Гидравликалық сорғылар мен үлестіргіштер',
          brands: ['Caterpillar', 'Komatsu', 'Manitou', 'JCB'],
          exampleCodes: 'OEM үлгілері: 254-4347, 708-2L-00300, 20/925580',
          description:
            'ҚХР дистрибьютерінен жөнелтер алдында стендте тексерілген аксиалды-поршеньді, тандемді және тісті доңғалақты гидросорғылар.',
          leadTime: 'ҚХР-дан мерзімі: 10–18 күн',
          imageUrl: '/src/assets/images/part_hydraulic_pump_1796378057581.jpg',
        },
        {
          id: 'fuel-injection',
          title: 'Common Rail отын форсункалары мен ЖҚОН',
          brands: ['Caterpillar', 'Liebherr', 'Daewoo', 'Perkins'],
          exampleCodes: 'OEM үлгілері: 326-4700, 10118954, 65.10101-7072',
          description:
            'Қытайдағы ресми арналардан электрогидравликалық форсункалар, PLD сорғы-форсункалар және тығыздау жинақтары.',
          leadTime: 'Әуе-жеткізу: 7–12 күн',
          imageUrl: '/src/assets/images/part_diesel_injector_1796378058157.jpg',
        },
        {
          id: 'filtration',
          title: 'Жоспарлы ТҚК-ға арналған сүзгі жиынтықтары',
          brands: ['Perkins', 'JCB', 'Manitou', 'Caterpillar'],
          exampleCodes: 'OEM үлгілері: 26560201, 320/06837, 563416',
          description:
            'Корпоративтік автопарктерге тапсырыспен жеткізілетін май, отын, ауа және гидравликалық сүзгі топтамалары.',
          leadTime: 'Авто-жеткізу: 14–22 күн',
          imageUrl: '/src/assets/images/part_filtration_kit_1796378059504.jpg',
        },
        {
          id: 'undercarriage',
          title: 'Жүріс бөлігі: катоктар, жұлдызшалар, шынжырлар',
          brands: ['Liebherr', 'Daewoo', 'Caterpillar', 'Komatsu'],
          exampleCodes: 'OEM үлгілері: 9078412, K1001809, 2401-9227',
          description:
            'Ауыр жүктерді шоғырландырып жеткізілетін тірек катоктары, жетекші сегменттер және шынжыр кергіштер.',
          leadTime: 'Авто-жеткізу: 18–25 күн',
          imageUrl: '/src/assets/images/part_undercarriage_roller_1796378058511.jpg',
        },
        {
          id: 'turbo-engine',
          title: 'Турбокомпрессорлар мен ІЖҚ тораптары',
          brands: ['Perkins', 'Komatsu', 'Caterpillar', 'Liebherr'],
          exampleCodes: 'OEM үлгілері: 2674A820, 6754-81-8090',
          description:
            'Қозғалтқыштың сериялық нөмірі бойынша турбоүрлегіштер, цилиндр бастиектері, поршень топтары және су сорғылары.',
          leadTime: 'Әуе / авто: 9–18 күн',
          imageUrl: '/src/assets/images/part_turbocharger_assembly_1796378059334.jpg',
        },
      ],
    },
    form: {
      eyebrow: 'ҚХР-дан жеткізу құны мен мерзімін есептеуге өтінім қабылдау',
      heading: 'Сұранымды info@alba-kz.com поштасына жіберіңіз',
      intro:
        'Атырау қаласында жергілікті қоймамыз жоқ — барлық позициялар Қытайдағы ресми дистрибьютерлерден жеке тапсырыспен алынады. OEM-артикулды немесе техника үлгісін жіберіңіз, біз нақты коммерциялық ұсыныс дайындаймыз.',
      emailLabel: 'Барлық сұранымдарға арналған ортақ пошта',
      officeLabel: 'Өтінім қабылдау және тапсырыс беру кеңсесі',
      officeValue: 'Атырау қ., Құлманов к-сі, 1',
      hoursLabel: 'Өтінімдерді өңдеу уақыты',
      hoursValue: 'Дс–Сб: 09:00–18:00 (дистрибьютер бағасымен жауап — 1 жұмыс күні ішінде)',
      formTitle: 'Тапсырыспен бөлшек сұрату нысаны',
      formSubtitle:
        'Алушы: info@alba-kz.com · Қытайдағы ресми дистрибьютерлерден сатып алу',
      nameLabel: 'Аты-жөніңіз *',
      namePlaceholder: 'Нұрлан Серіков',
      companyLabel: 'Ұйым (ЖШС / ЖК болса)',
      companyPlaceholder: '«БатысТехСервис» ЖШС',
      emailInputLabel: 'Жауап алуға арналған Email *',
      emailPlaceholder: 'snab@company.kz',
      phoneLabel: 'Байланыс телефоны *',
      phonePlaceholder: '+7 (701) 000-00-00',
      brandLabel: 'Техника бренді *',
      multiBrandOption: 'Бірнеше бренд',
      modelLabel: 'Моделі / Сериялық нөмірі (PIN)',
      modelPlaceholder: 'Мысалы: CAT 320D / JCB 3CX',
      deliveryLabel: 'Қытайдан жеткізудің қалаулы тәсілі',
      deliveryOptions: {
        auto_consolidated: 'ҚХР-дан автожеткізу (14–24 күн)',
        air_express: 'ҚХР-дан әуе-экспресс (7–12 күн)',
        standard_china: 'Менеджермен келісу бойынша',
      },
      partsLabel: 'OEM-артикулдар, бөлшек атауы және саны *',
      partsPlaceholder:
        'Каталог нөмірлерін көрсетіңіз, мысалы: 254-4347 (гидросорғы) — 1 дана, ТҚК сүзгі жиынтығы — 2 дана.',
      submitIdle: 'Өтінімді қалыптастырып, info@alba-kz.com поштасына жіберу',
      submitBusy: 'Өтінім қалыптастырылуда...',
      validation: {
        name: 'Атыңызды немесе байланыс тұлғасын көрсетіңіз.',
        email: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
        phone: 'Байланыс телефон нөмірін енгізіңіз (кемінде 10 цифр).',
        parts: 'OEM-артикулды немесе қажетті бөлшектің сипаттамасын көрсетіңіз.',
        genericError: 'Өтінімді сақтау мүмкін болмады',
      },
      confirmed: {
        titlePrefix: 'Өтінім қалыптастырылды:',
        subtitlePrefix: 'Сұраным сақталды және ортақ поштаға жіберуге дайын:',
        customerLabel: 'Тапсырыс беруші',
        contactsLabel: 'Байланыс',
        brandModelLabel: 'Бренд / Модель',
        partsListLabel: 'Бөлшектер тізімі',
        mailtoButton: 'Пошта арқылы info@alba-kz.com мекенжайына жіберу',
        copyButton: 'Мәтінді көшіру',
        copiedButton: 'Көшірілді',
        newRequestButton: 'Тағы бір сұраным жасау',
        mailSubjectPrefix: 'Қосалқы бөлшек сұранымы',
        mailLabels: {
          id: 'Өтінім нөмірі',
          customer: 'Тапсырыс беруші',
          phone: 'Телефон',
          email: 'Жауап поштасы',
          brand: 'Техника бренді',
          model: 'Модель / сериялық нөмір',
          delivery: 'ҚХР-дан жеткізу тәсілі',
          partsHeading: 'Сұратылған бөлшектер / OEM-артикулдар:',
          recipient: 'Алушы',
        },
      },
      prefillBrandNote: (brand) =>
        `${brand} бренді бойынша Қытайдан тапсырыспен іріктеу және бағасын есептеу сұранымы:\n`,
      prefillSampleNote: (title, codes) =>
        `Қытайдан тапсырыспен жеткізу қызықтырады — ${title} (${codes}).\nАтырау қаласына (Құлманов к-сі, 1) дейінгі бағасы мен жеткізу мерзімін нақтылаңыз: `,
    },
    footer: {
      address: 'Атырау қ., Құлманов к-сі, 1',
      sourcingNote: 'ҚХР-дан тапсырыспен жеткізу',
      copyright: '© 2026 Alba-KZ',
    },
  },

  en: {
    meta: {
      title: 'Alba-KZ — Heavy Machinery Spare Parts Sourced from China | Kulmanova 1',
      description:
        'Order-based sourcing of genuine Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, and JCB spare parts from authorized distributors in China. Send inquiries to info@alba-kz.com.',
    },
    nav: {
      capabilities: 'How It Works',
      brands: 'Brands',
      samples: 'Part Samples',
      contacts: 'Contact',
      requestQuote: 'Send Inquiry',
    },
    hero: {
      kicker: 'Atyrau, Kulmanova St., 1 · Direct Sourcing from China to Order',
      headline: 'Heavy Machinery Spare Parts from Authorized Distributors in China',
      subheadline:
        'Direct procurement and cross-border delivery of Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, and JCB components from authorized distributors in China. We do not hold local warehouse stock in Atyrau—every order is sourced directly to your specification without local storage markups.',
      primaryCta: 'Request Quote via info@alba-kz.com',
      metaBullets: [
        'Sourced to order (no Atyrau warehouse stock)',
        'Authorized distributors in China',
        'Inquiry desk: Kulmanova St., 1',
      ],
      imageCaptionTitle: 'Photos shown as reference hardware samples',
      imageCaptionBody:
        'OEM part number matching and direct dispatch from authorized partners in China',
      imageAlt: 'Reference samples of heavy machinery spare parts and engine assemblies',
      kpiStrip: [
        {
          title: '7 Global Brands',
          subtitle: 'Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, JCB',
        },
        {
          title: 'Authorized Distributors',
          subtitle: 'Direct sourcing from official distribution hubs across China',
        },
        {
          title: 'Built to Order',
          subtitle: 'Verified pricing and lead times confirmed before every order',
        },
        {
          title: 'info@alba-kz.com',
          subtitle: 'Central inquiry inbox · Atyrau, Kulmanova St., 1',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Transparent procurement model without local warehouse inventory in Atyrau',
      heading: 'How Direct Sourcing from China Works',
      steps: [
        {
          num: '01.',
          title: 'Submit Your Request to info@alba-kz.com',
          body: 'Send your OEM part numbers, component descriptions, or machine serial number using the form below or directly to our email.',
          span: 'lg:col-span-2',
        },
        {
          num: '02.',
          title: 'Verification with Distributors in China',
          body: 'We confirm availability, factory origin, and current unit pricing directly with authorized distributors in China.',
          span: 'lg:col-span-1',
        },
        {
          num: '03.',
          title: 'Lead Time & Proforma Confirmation',
          body: 'You receive a clear quote comparing air express and road freight timelines with direct supply terms and zero hidden stock fees.',
          span: 'lg:col-span-1',
        },
        {
          num: '04.',
          title: 'Dispatch Tracking & Handover in Atyrau',
          body: 'We handle customs clearance, provide pre-shipment photo verification, and complete handover with full documentation at Kulmanova St., 1.',
          span: 'lg:col-span-2',
        },
      ],
      brandsEyebrow: 'Direct procurement through authorized distributors in China',
      brandsHeading: 'Supported Global Brands',
      brandsSubtext:
        'Select a manufacturer to pre-fill your quote request to info@alba-kz.com.',
      brandTag: 'Ordered from China',
      brandButtonPrefix: 'Request parts:',
      brands: {
        Caterpillar: {
          focus: 'C4.4–C18 engine assemblies, main hydraulic pumps, fuel injection, and undercarriage',
          popularLines: '320D/336D excavators, D6/D8 dozers, 950/966 wheel loaders',
        },
        Perkins: {
          focus: '1104/1106/400 diesel engines, turbochargers, fuel pumps, and overhaul gasket kits',
          popularLines: 'Industrial power units and diesel generator sets',
        },
        Manitou: {
          focus: 'Hydraulic control valves, boom cylinders, Dana Spicer axles, and transmission filters',
          popularLines: 'MLT agricultural telehandlers and MT construction series',
        },
        Liebherr: {
          focus: 'PLD/Common Rail injectors, track rollers, slewing rings, and control electronics',
          popularLines: 'R924–R954 mining and construction excavators, L550 loaders',
        },
        Daewoo: {
          focus: 'Doosan/Daewoo DL06/DL08 engine components, drive sprockets, and final drives',
          popularLines: 'Solar and DX series crawler and wheeled excavators',
        },
        Komatsu: {
          focus: 'HPV axial piston pumps, Holset turbochargers, EPC valves, and seal kits',
          popularLines: 'PC200/PC300/PC400 excavators and WA wheel loaders',
        },
        JCB: {
          focus: 'Tandem gear pumps, DieselMax 444 engine parts, boom pins, and bushings',
          popularLines: '3CX / 4CX backhoe loaders and JS crawler excavators',
        },
      },
    },
    samples: {
      eyebrow: 'Images are displayed as reference product samples (not in-stock inventory)',
      heading: 'Sample Component Categories',
      subtext:
        'Every assembly is ordered individually from authorized distributors in China matching your part number.',
      cardTag: 'Sample Unit',
      buttonLabel: 'Request Quote',
      items: [
        {
          id: 'hydraulics',
          title: 'Hydraulic Pumps & Control Valves',
          brands: ['Caterpillar', 'Komatsu', 'Manitou', 'JCB'],
          exampleCodes: 'Sample OEMs: 254-4347, 708-2L-00300, 20/925580',
          description:
            'Axial piston, tandem, and gear hydraulic pumps bench-tested prior to dispatch from authorized distributors in China.',
          leadTime: 'China lead time: 10–18 days',
          imageUrl: '/src/assets/images/part_hydraulic_pump_1796378057581.jpg',
        },
        {
          id: 'fuel-injection',
          title: 'Common Rail Injectors & Fuel Pumps',
          brands: ['Caterpillar', 'Liebherr', 'Daewoo', 'Perkins'],
          exampleCodes: 'Sample OEMs: 326-4700, 10118954, 65.10101-7072',
          description:
            'Precision electro-hydraulic injectors, PLD unit pumps, and copper sealing washer kits sourced via authorized channels.',
          leadTime: 'Air express: 7–12 days',
          imageUrl: '/src/assets/images/part_diesel_injector_1796378058157.jpg',
        },
        {
          id: 'filtration',
          title: 'Scheduled Maintenance Filtration Kits',
          brands: ['Perkins', 'JCB', 'Manitou', 'Caterpillar'],
          exampleCodes: 'Sample OEMs: 26560201, 320/06837, 563416',
          description:
            'Complete oil, fuel-water separator, air, and hydraulic filter kits ordered in fleet quantities to match service intervals.',
          leadTime: 'Road freight: 14–22 days',
          imageUrl: '/src/assets/images/part_filtration_kit_1796378059504.jpg',
        },
        {
          id: 'undercarriage',
          title: 'Undercarriage Rollers, Sprockets & Chains',
          brands: ['Liebherr', 'Daewoo', 'Caterpillar', 'Komatsu'],
          exampleCodes: 'Sample OEMs: 9078412, K1001809, 2401-9227',
          description:
            'Forged track rollers, induction-hardened drive sprocket segments, and track adjusters shipped via consolidated heavy freight.',
          leadTime: 'Road freight: 18–25 days',
          imageUrl: '/src/assets/images/part_undercarriage_roller_1796378058511.jpg',
        },
        {
          id: 'turbo-engine',
          title: 'Turbochargers & Engine Assemblies',
          brands: ['Perkins', 'Komatsu', 'Caterpillar', 'Liebherr'],
          exampleCodes: 'Sample OEMs: 2674A820, 6754-81-8090',
          description:
            'Balanced turbocharger assemblies, cylinder heads, piston kits, and water pumps matched to engine serial numbers.',
          leadTime: 'Air / road: 9–18 days',
          imageUrl: '/src/assets/images/part_turbocharger_assembly_1796378059334.jpg',
        },
      ],
    },
    form: {
      eyebrow: 'Request pricing and China-to-Atyrau transit lead times',
      heading: 'Send Your Inquiry to info@alba-kz.com',
      intro:
        'We do not maintain a physical warehouse in Atyrau—every item is ordered directly from authorized distributors in China. Send us your OEM part numbers or machine model and we will prepare a formal quotation.',
      emailLabel: 'Central email for all customer inquiries',
      officeLabel: 'Consultation & document handover office',
      officeValue: 'Atyrau, Kulmanova St., 1',
      hoursLabel: 'Inquiry response hours',
      hoursValue: 'Mon–Sat: 09:00–18:00 (distributor pricing quoted within 1 business day)',
      formTitle: 'Parts Sourcing Inquiry Form',
      formSubtitle:
        'Recipient: info@alba-kz.com · Direct sourcing from authorized distributors in China',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Nurlan Serikov',
      companyLabel: 'Company Name (Optional)',
      companyPlaceholder: 'BatysTechService LLP',
      emailInputLabel: 'Your Reply Email *',
      emailPlaceholder: 'procurement@company.kz',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '+7 (701) 000-00-00',
      brandLabel: 'Equipment Brand *',
      multiBrandOption: 'Multiple brands',
      modelLabel: 'Machine Model / Serial Number (PIN)',
      modelPlaceholder: 'e.g. CAT 320D / JCB 3CX',
      deliveryLabel: 'Preferred Shipping Method from China',
      deliveryOptions: {
        auto_consolidated: 'Consolidated road freight from China (14–24 days)',
        air_express: 'Air express from China (7–12 days)',
        standard_china: 'To be agreed with manager',
      },
      partsLabel: 'OEM Part Numbers, Descriptions & Quantities *',
      partsPlaceholder:
        'List OEM numbers and quantities, e.g. 254-4347 (hydraulic pump) — 1 pc, maintenance filter kit — 2 sets.',
      submitIdle: 'Prepare & Send Inquiry to info@alba-kz.com',
      submitBusy: 'Preparing inquiry...',
      validation: {
        name: 'Please enter your name or contact person.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid contact phone number (at least 10 digits).',
        parts: 'Please enter OEM part numbers or describe the required parts.',
        genericError: 'Could not submit inquiry',
      },
      confirmed: {
        titlePrefix: 'Inquiry Prepared:',
        subtitlePrefix: 'Your request has been logged and formatted for',
        customerLabel: 'Customer',
        contactsLabel: 'Contacts',
        brandModelLabel: 'Brand / Model',
        partsListLabel: 'Requested Components',
        mailtoButton: 'Open in Email Client (info@alba-kz.com)',
        copyButton: 'Copy Inquiry Text',
        copiedButton: 'Copied',
        newRequestButton: 'Create Another Inquiry',
        mailSubjectPrefix: 'Spare Parts Inquiry',
        mailLabels: {
          id: 'Inquiry ID',
          customer: 'Customer',
          phone: 'Phone',
          email: 'Reply Email',
          brand: 'Brand',
          model: 'Machine Model / PIN',
          delivery: 'Preferred Shipping from China',
          partsHeading: 'Requested Spare Parts / OEM Numbers:',
          recipient: 'Recipient',
        },
      },
      prefillBrandNote: (brand) =>
        `Inquiry for order-based sourcing and quote for ${brand} parts from China:\n`,
      prefillSampleNote: (title, codes) =>
        `Interested in ordering from China — ${title} (${codes}).\nPlease confirm unit pricing and delivery time to Atyrau (Kulmanova St., 1): `,
    },
    footer: {
      address: 'Atyrau, Kulmanova St., 1',
      sourcingNote: 'Sourced to order from China',
      copyright: '© 2026 Alba-KZ',
    },
  },

  ru: {
    meta: {
      title: 'Alba-KZ — Поставка запчастей спецтехники из Китая | Кулманова 1',
      description:
        'Поставка под заказ оригинальных запчастей Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu и JCB от авторизованных дистрибьютеров в Китае. Запросы на info@alba-kz.com, Атырау, ул. Кулманова, 1.',
    },
    nav: {
      capabilities: 'Схема поставок',
      brands: 'Бренды',
      samples: 'Образцы узлов',
      contacts: 'Контакты',
      requestQuote: 'Отправить запрос',
    },
    hero: {
      kicker: 'г. Атырау, ул. Кулманова, 1 · Прямые поставки из Китая под заказ',
      headline: 'Поставка запчастей для спецтехники от дистрибьютеров в Китае',
      subheadline:
        'Индивидуальный подбор и доставка оригинальных комплектующих Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu и JCB напрямую от авторизованных дистрибьютеров КНР. Работаем исключительно под запрос заказчика без наценок за локальное хранение.',
      primaryCta: 'Запросить расчёт на info@alba-kz.com',
      metaBullets: [
        'Поставка под заказ (без склада в Атырау)',
        'Авторизованные дистрибьютеры КНР',
        'Офис приёма заявок: ул. Кулманова, 1',
      ],
      imageCaptionTitle: 'Фотографии представлены как образцы продукции',
      imageCaptionBody:
        'Подбор и доставка агрегатов из Китая по OEM-артикулу и серийному номеру',
      imageAlt: 'Образцы поставляемых запчастей и узлов для спецтехники',
      kpiStrip: [
        {
          title: '7 мировых марок',
          subtitle: 'Caterpillar, Perkins, Manitou, Liebherr, Daewoo, Komatsu, JCB',
        },
        {
          title: 'Авторизованные дистрибьютеры',
          subtitle: 'Прямые отгрузки со складов официальных партнёров в Китае',
        },
        {
          title: 'Только под заказ',
          subtitle: 'Сверка цены и сроков поставки перед оплатой по каждой заявке',
        },
        {
          title: 'info@alba-kz.com',
          subtitle: 'Единая почта для заявок · г. Атырау, ул. Кулманова, 1',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Прозрачная модель работы без локального склада в г. Атырау',
      heading: 'Как организована поставка запчастей из Китая',
      steps: [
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
      ],
      brandsEyebrow: 'Прямой закуп у авторизованных дистрибьютеров в КНР',
      brandsHeading: 'Мировые бренды под заказ',
      brandsSubtext:
        'Выберите марку техники, чтобы сразу подставить её в форму запроса на почту info@alba-kz.com.',
      brandTag: 'Под заказ из КНР',
      brandButtonPrefix: 'Запросить запчасти',
      brands: {
        Caterpillar: {
          focus: 'Двигатели серии C4.4–C18, главная гидравлика, топливные системы и ходовая часть',
          popularLines: 'Экскаваторы 320D/336D, бульдозеры D6/D8, погрузчики 950/966',
        },
        Perkins: {
          focus: 'Дизельные агрегаты 1104/1106/400, турбокомпрессоры, ТНВД и комплекты прокладок',
          popularLines: 'Дизель-генераторы и силовые установки спецтехники',
        },
        Manitou: {
          focus: 'Гидрораспределители, цилиндры стрелы, мосты Dana Spicer и фильтры трансмиссии',
          popularLines: 'Телескопические погрузчики MLT и строительные серии MT',
        },
        Liebherr: {
          focus: 'Топливные форсунки PLD/CR, опорные катки, поворотные круги и электроника',
          popularLines: 'Карьерные и строительные экскаваторы R924–R954, погрузчики L550',
        },
        Daewoo: {
          focus: 'Комплектующие для двигателей Doosan/Daewoo DL06/DL08, звёздочки и редукторы',
          popularLines: 'Гусеничные и колёсные экскаваторы Solar и DX-серии',
        },
        Komatsu: {
          focus: 'Аксиально-поршневые насосы HPV, турбины Holset, клапаны EPC и ремкомплекты',
          popularLines: 'Экскаваторы PC200/PC300/PC400, фронтальные погрузчики WA',
        },
        JCB: {
          focus: 'Тандемные гидронасосы, детали двигателя DieselMax 444, пальцы и втулки',
          popularLines: 'Экскаваторы-погрузчики 3CX / 4CX, гусеничные машины JS',
        },
      },
    },
    samples: {
      eyebrow: 'Фотографии представлены как образцы поставляемой продукции (не складское наличие)',
      heading: 'Образцы поставляемых узлов',
      subtext:
        'Каждый узел заказывается индивидуально у авторизованного дистрибьютера в КНР по вашему артикулу.',
      cardTag: 'Образец узла',
      buttonLabel: 'Запросить цену',
      items: [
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
      ],
    },
    form: {
      eyebrow: 'Приём заявок на расчёт стоимости и сроков доставки из КНР',
      heading: 'Отправьте запрос на info@alba-kz.com',
      intro:
        'У нас нет локального склада в городе Атырау — все позиции заказываются индивидуально у авторизованных дистрибьютеров в Китае. Пришлите OEM-артикул или модель техники, и мы подготовим точное коммерческое предложение.',
      emailLabel: 'Общая почта для всех заявок',
      officeLabel: 'Офис приёма обращений и выдачи заказов',
      officeValue: 'г. Атырау, ул. Кулманова, 1',
      hoursLabel: 'Обработка запросов',
      hoursValue: 'Пн–Сб: 09:00–18:00 (ответ с ценой от дистрибьютера в течение 1 рабочего дня)',
      formTitle: 'Форма запроса запчастей под заказ',
      formSubtitle:
        'Получатель запроса: info@alba-kz.com · Закупка у авторизованных дистрибьютеров в Китае',
      nameLabel: 'Ваше имя *',
      namePlaceholder: 'Нурлан Сериков',
      companyLabel: 'Организация (если ТОО / ИП)',
      companyPlaceholder: 'ТОО «ЗападТехСервис»',
      emailInputLabel: 'Ваш Email для ответа *',
      emailPlaceholder: 'snab@company.kz',
      phoneLabel: 'Контактный телефон *',
      phonePlaceholder: '+7 (701) 000-00-00',
      brandLabel: 'Бренд техники *',
      multiBrandOption: 'Несколько брендов',
      modelLabel: 'Модель / Серийный номер (PIN)',
      modelPlaceholder: 'Напр. CAT 320D / JCB 3CX',
      deliveryLabel: 'Предпочтительный способ доставки из Китая',
      deliveryOptions: {
        auto_consolidated: 'Автодоставка из КНР (14–24 дня)',
        air_express: 'Авиа-экспресс из КНР (7–12 дней)',
        standard_china: 'По согласованию с менеджером',
      },
      partsLabel: 'OEM-артикулы, наименование запчастей и количество *',
      partsPlaceholder:
        'Укажите каталожные номера, например: 254-4347 (гидронасос) — 1 шт., комплект фильтров ТО — 2 шт.',
      submitIdle: 'Сформировать и отправить запрос на info@alba-kz.com',
      submitBusy: 'Формирование заявки...',
      validation: {
        name: 'Укажите ваше имя или контактное лицо.',
        email: 'Введите корректный адрес электронной почты.',
        phone: 'Введите контактный номер телефона (минимум 10 цифр).',
        parts: 'Укажите OEM-артикул или описание необходимой запчасти.',
        genericError: 'Не удалось сохранить заявку',
      },
      confirmed: {
        titlePrefix: 'Заявка сформирована:',
        subtitlePrefix: 'Запрос сохранён и готов к отправке на общую почту',
        customerLabel: 'Заказчик',
        contactsLabel: 'Контакты',
        brandModelLabel: 'Бренд / Модель',
        partsListLabel: 'Список деталей',
        mailtoButton: 'Отправить в почту info@alba-kz.com',
        copyButton: 'Копировать текст',
        copiedButton: 'Скопировано',
        newRequestButton: 'Создать ещё один запрос',
        mailSubjectPrefix: 'Запрос запчастей',
        mailLabels: {
          id: 'Номер заявки',
          customer: 'Заказчик',
          phone: 'Телефон',
          email: 'Email для ответа',
          brand: 'Бренд техники',
          model: 'Модель / серийный номер',
          delivery: 'Предпочтительная доставка из КНР',
          partsHeading: 'Запрашиваемые запчасти / OEM-артикулы:',
          recipient: 'Получатель',
        },
      },
      prefillBrandNote: (brand) =>
        `Запрос на подбор и расчёт цены по бренду ${brand} под заказ из Китая:\n`,
      prefillSampleNote: (title, codes) =>
        `Интересует поставка под заказ из Китая — ${title} (${codes}).\nУточните стоимость и сроки доставки до г. Атырау (ул. Кулманова, 1): `,
    },
    footer: {
      address: 'г. Атырау, ул. Кулманова, 1',
      sourcingNote: 'Поставка под заказ из КНР',
      copyright: '© 2026 Alba-KZ',
    },
  },
};
