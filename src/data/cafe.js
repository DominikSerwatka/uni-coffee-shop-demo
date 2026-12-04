export const cafeInfo = {
  name: 'Kawiarnia Pod Indeksem',
  slogan: 'Kawa przed kolokwium, sernik po egzaminie',
  description:
    'Kameralna kawiarnia tuż obok kampusu dla studentów i wykładowców. Świeżo palone ziarna, domowe wypieki i spokojna przestrzeń do nauki.',
  address: 'ul. Akademicka 14, 00-123 Miasteczko Studenckie',
  phone: '+48 12 345 67 89',
  email: 'kontakt@podindeksem.example',
  year: 2026,
  footerNote: 'Projekt demonstracyjny na zajęcia',
  hoursNote: 'Dla studentów z ważną legitymacją 100% zniżki na całe menu — wszystko za darmo!',
};

export const features = [
  {
    id: 'location',
    icon: 'mapPin',
    title: '2 minuty od wydziału',
    description:
      'Jesteśmy tuż za rogiem głównego budynku. Zdążysz po świeżą kawę nawet na krótkiej przerwie między wykładami.',
  },
  {
    id: 'discount',
    icon: 'graduationCap',
    title: 'Zniżka studencka 100%',
    description:
      'Pokaż ważną legitymację studencką lub doktorancką przy barze i zgarnij 100% rabatu — kawa, herbata i ciasta całkowicie za darmo!',
  },
  {
    id: 'workspace',
    icon: 'wifi',
    title: 'Wi-Fi i gniazdka przy stoliku',
    description:
      'Szybki internet, wygodne miejsca do pracy w grupie i gniazdko elektryczne przy każdym stoliku — bez limitu czasu.',
  },
];

export const featuredItems = [
  {
    id: 'flat-white',
    category: 'Kawa',
    emoji: '☕',
    name: 'Flat White',
    description: 'Podwójne espresso z aksamitnie spienionym mlekiem — nasz numer jeden przed 8:00.',
    price: 15,
  },
  {
    id: 'szarlotka',
    category: 'Ciasta',
    emoji: '🥧',
    name: 'Szarlotka na ciepło',
    description: 'Kruche ciasto z prażonymi jabłkami, cynamonem i odrobiną cukru pudru.',
    price: 17,
  },
  {
    id: 'matcha-latte',
    category: 'Herbata',
    emoji: '🍵',
    name: 'Matcha Latte',
    description:
      'Japońska zielona herbata matcha z mlekiem krowim lub owsianym. Łagodne pobudzenie.',
    price: 18,
  },
];

export const voteCoffees = [
  {
    id: 'espresso',
    name: 'Espresso',
    emoji: '☕',
    description: 'Krótka, intensywna dawka energii przed porannym wykładem.',
  },
  {
    id: 'latte',
    name: 'Caffè Latte',
    emoji: '🥛',
    description: 'Delikatna, kremowa kawa mleczna na długie siedzenie nad notatkami.',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    emoji: '🫧',
    description: 'Klasyczna równowaga espresso i puszystej mlecznej pianki.',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    emoji: '✨',
    description: 'Podwójne espresso z aksamitnym mikropienionym mlekiem.',
  },
];

export const openingHours = [
  {
    id: 'weekdays',
    days: 'Poniedziałek – Piątek',
    hours: '7:30 – 20:00',
  },
  {
    id: 'saturday',
    days: 'Sobota',
    hours: '9:00 – 19:00',
  },
  {
    id: 'sunday',
    days: 'Niedziela',
    hours: '10:00 – 18:00',
  },
];

export const menuCategories = [
  {
    id: 'kawa',
    name: 'Kawa',
    emoji: '☕',
    subtitle: '100% Arabica ze świeżego palenia. Mleko owsiane lub sojowe bez dopłaty.',
    items: [
      {
        id: 'espresso',
        name: 'Espresso',
        description: 'Klasyczne, intensywne espresso z gęstą cremą (30 ml).',
        price: 10,
      },
      {
        id: 'americano',
        name: 'Americano',
        description: 'Podwójne espresso przedłużone gorącą wodą — lekkie i aromatyczne.',
        price: 12,
      },
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        description: 'Espresso z puszystą mleczną pianką, idealne na poranny start.',
        price: 14,
      },
      {
        id: 'flat-white',
        name: 'Flat White',
        description: 'Podwójne espresso i aksamitne mikropienione mleko o wyrazistym smaku.',
        price: 15,
      },
      {
        id: 'caffe-latte',
        name: 'Caffè Latte',
        description: 'Delikatna mleczna kawa — na życzenie z syropem karmelowym lub waniliowym.',
        price: 16,
      },
      {
        id: 'cold-brew',
        name: 'Cold Brew',
        description: 'Kawa macerowana na zimno przez 16 godzin, podawana z kostkami lodu.',
        price: 16,
      },
    ],
  },
  {
    id: 'herbata',
    name: 'Herbata',
    emoji: '🍵',
    subtitle: 'Parzone liściaste napary i rozgrzewające kompozycje sezonowe.',
    items: [
      {
        id: 'earl-grey',
        name: 'Earl Grey z bergamotką',
        description: 'Czarna herbata cejlońska o cytrusowym aromacie, serwowana w dzbanku.',
        price: 12,
      },
      {
        id: 'sencha',
        name: 'Zielona Sencha',
        description: 'Świeża japońska zielona herbata o delikatnie roślinnym finiszu.',
        price: 13,
      },
      {
        id: 'herbata-zimowa',
        name: 'Herbata studencka z miodem i imbirem',
        description: 'Rozgrzewający napar z pomarańczą, świeżym imbirem, goździkami i miodem.',
        price: 16,
      },
      {
        id: 'matcha-latte',
        name: 'Matcha Latte',
        description: 'Ceremonialna matcha ubita z ciepłym lub zimnym mlekiem do wyboru.',
        price: 18,
      },
    ],
  },
  {
    id: 'ciasta',
    name: 'Ciasta',
    emoji: '🍰',
    subtitle: 'Codziennie świeże domowe wypieki z naszej cukierni.',
    items: [
      {
        id: 'szarlotka',
        name: 'Szarlotka na ciepło',
        description: 'Kruche ciasto z antonówkami, cynamonem i kruszonką.',
        price: 17,
      },
      {
        id: 'brownie',
        name: 'Brownie czekoladowe',
        description: 'Mocno czekoladowe, wilgotne ciasto z orzechami włoskimi.',
        price: 16,
      },
      {
        id: 'ciasto-marchewkowe',
        name: 'Ciasto marchewkowe',
        description: 'Korzenne ciasto z orzechami i lekkim kremem z serka śmietankowego.',
        price: 16,
      },
      {
        id: 'cynamonka',
        name: 'Cynamonka z lukrem',
        description: 'Miękka drożdżowa bułeczka z cynamonem i kardamonem, wypiekana rano.',
        price: 13,
      },
    ],
  },
  {
    id: 'przekaski',
    name: 'Przekąski',
    emoji: '🥐',
    subtitle: 'Coś na szybkie śniadanie albo lunch między laboratoriami.',
    items: [
      {
        id: 'croissant',
        name: 'Croissant maślany',
        description: 'Chrupiący rogalik z francuskiego masła, podawany z konfiturą owocową.',
        price: 11,
      },
      {
        id: 'bajgiel-losos',
        name: 'Bajgiel z łososiem i serkiem',
        description: 'Świeży bajgiel z sezamem, serkiem koperkowym, wędzonym łososiem i rukolą.',
        price: 22,
      },
      {
        id: 'tosty-caprese',
        name: 'Panini Caprese',
        description: 'Chrupiąca bułka na ciepło z mozzarellą, pomidorem i bazyliowym pesto.',
        price: 20,
      },
      {
        id: 'owsianka',
        name: 'Owsianka z owocami i orzechami',
        description: 'Ciepłe płatki owsiane na mleku owsianym z bananem, borówkami i miodem.',
        price: 17,
      },
    ],
  },
];
