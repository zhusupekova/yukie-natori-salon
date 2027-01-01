export type Lang = 'ru' | 'kg';

export const formatSom = (amount: number): string =>
  `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} сом`;

export const YNNY_ASSETS = {
  logo: '/src/assets/ynny/ynny-logo.svg',
  frontDesk: '/src/assets/ynny/front-desk.svg',
  faceWoman: '/src/assets/ynny/face-woman.svg',
  josianeLaure: '/src/assets/ynny/josiane-laure.svg',
  heroSlides: [
    {src: '/src/assets/ynny/hero-1.svg', captionRu: 'Главный вход и ресепшн', captionKg: 'Негизги кире бериш жана ресепшн'},
    {src: '/src/assets/ynny/hero-2.svg', captionRu: 'Японский педикюрный лаунж', captionKg: 'Япон педикюр лаунжу'},
    {src: '/src/assets/ynny/hero-3.svg', captionRu: 'Интерьер пространства дзен', captionKg: 'Дзен мейкиндигинин интерьери'},
    {src: '/src/assets/ynny/hero-4.svg', captionRu: 'Зал парикмахерского искусства', captionKg: 'Чач тарач искусство залы'},
    {src: '/src/assets/ynny/hero-5.svg', captionRu: 'Атмосфера уюта и спокойствия', captionKg: 'Тынчтык жана жайлуулук атмосферасы'},
    {src: '/src/assets/ynny/hero-6.svg', captionRu: 'Кабинеты ухода и релакса', captionKg: 'Эс алуу жана кам көрүү бөлмөлөрү'},
    {src: '/src/assets/ynny/hero-7.svg', captionRu: 'Зона ожидания и чайный бар', captionKg: 'Күтүү аймагы жана чай бары'},
    {src: '/src/assets/ynny/hero-8.svg', captionRu: 'Премиальный интерьер 2-го этажа', captionKg: '2-кабаттын премиум интерьери'},
    {src: '/src/assets/ynny/hero-9.svg', captionRu: 'Приватные SPA-сьюты', captionKg: 'Жеке SPA-бөлмөлөр'},
  ],
  press: [
    {name: 'Paper', src: '/src/assets/ynny/press-paper.svg'},
    {name: 'InStyle', src: '/src/assets/ynny/press-instyle.svg'},
    {name: 'Nylon', src: '/src/assets/ynny/press-nylon.svg'},
    {name: 'DuJour', src: '/src/assets/ynny/press-dujour.svg'},
    {name: "Harper's Bazaar", src: '/src/assets/ynny/press-bazaar.svg'},
    {name: 'Byrdie', src: '/src/assets/ynny/press-byrdie.svg'},
    {name: 'Allure', src: '/src/assets/ynny/press-allure.svg'},
    {name: 'Cosmopolitan', src: '/src/assets/ynny/press-cosmo.svg'},
    {name: 'Office', src: '/src/assets/ynny/press-office.svg'},
  ],
};

export interface MenuRow {
  nameRu: string;
  nameKg: string;
  detailRu: string;
  detailKg: string;
  priceRu: string;
  priceNum: number;
}

export interface ServiceCardItem {
  id: string;
  titleRu: string;
  titleKg: string;
  startingPrice: number;
  image: string;
  summaryRu: string;
  summaryKg: string;
  menu: MenuRow[];
}

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'spa',
    titleRu: 'SPA и Head Spa',
    titleKg: 'SPA жана Head Spa',
    startingPrice: 2900,
    image: '/src/assets/ynny/srv-spa.svg',
    summaryRu:
      'Японские ритуалы Head Spa с микроскопом и нанопаром, соляная флоат-камера, скрабы и детокс-обёртывания для глубокого восстановления.',
    summaryKg:
      'Микроскоп жана нанобуу менен япондук Head Spa ритуалдары, туз флоат-камерасы, скрабдар жана денени жаңыртуучу ороолор.',
    menu: [
      {
        nameRu: 'Фирменный японский Head Spa (75 мин)',
        nameKg: 'Фирмалык япондук Head Spa (75 мүн)',
        detailRu: 'Диагностика кожи головы, нанопар, шиацу-массаж и питание',
        detailKg: 'Баш терисин диагностикалоо, нанобуу, шиацу-массаж жана азыктандыруу',
        priceRu: '5 900 – 7 500 сом',
        priceNum: 5900,
      },
      {
        nameRu: 'Арома Head Spa Josiane Laure (90 мин)',
        nameKg: 'Арома Head Spa Josiane Laure (90 мүн)',
        detailRu: 'Органические французские масла и лимфодренаж',
        detailKg: 'Франциянын органикалык майлары жана лимфодренаж',
        priceRu: '7 900 сом',
        priceNum: 7900,
      },
      {
        nameRu: 'Сухой Head Spa + массаж спины + глаза (80 мин)',
        nameKg: 'Кургак Head Spa + далы массажы + көз (80 мүн)',
        detailRu: 'Расслабляющий ритуал с CBD-бальзамом без воды',
        detailKg: 'Суусуз CBD-бальзамы менен эс алдыруучу ритуал',
        priceRu: '6 500 сом',
        priceNum: 6500,
      },
      {
        nameRu: 'Сухой Head Spa + массаж глаз (50 мин)',
        nameKg: 'Кургак Head Spa + көз массажы (50 мүн)',
        detailRu: 'Снятие напряжения шеи, плеч и усталости глаз',
        detailKg: 'Моюн, ийин чыңалуусун жана көз чарчоосун кетирүү',
        priceRu: '4 500 сом',
        priceNum: 4500,
      },
      {
        nameRu: 'Соляная флоат-камера (60 / 90 мин)',
        nameKg: 'Туз флоат-камерасы (60 / 90 мүн)',
        detailRu: 'Эффект невесомости и полное перезагрузка нервной системы',
        detailKg: 'Салмаксыздык эффектиси жана толук эс алуу',
        priceRu: '3 500 / 4 900 сом',
        priceNum: 3500,
      },
      {
        nameRu: 'Скраб для тела (Молоко и мёд / Кофе / 24К золото)',
        nameKg: 'Дене скрабы (Сүт жана бал / Кофе / 24К алтын)',
        detailRu: '30 мин · Деликатное обновление кожи',
        detailKg: '30 мүн · Терини назик жаңыртуу',
        priceRu: '2 900 сом',
        priceNum: 2900,
      },
      {
        nameRu: 'Детокс-обёртывание (Водоросли / Кокос / Глина)',
        nameKg: 'Детокс-ороо (Балыр / Кокос / Чопо)',
        detailRu: '45 мин · Золотое обёртывание 4 500 сом',
        detailKg: '45 мүн · Алтын ороо 4 500 сом',
        priceRu: '3 900 – 4 500 сом',
        priceNum: 3900,
      },
    ],
  },
  {
    id: 'nail',
    titleRu: 'Ногтевой сервис',
    titleKg: 'Тырмак кызматы',
    startingPrice: 700,
    image: '/src/assets/ynny/srv-nail.svg',
    summaryRu:
      'Бережный японский гель-маникюр на премиум-системах Kokoist и ParaGel от мастеров с опытом работы на показах NYFW и в Токио.',
    summaryKg:
      'NYFW жана Токио тажрыйбасы бар чеберлерден Kokoist жана ParaGel премиум системаларындагы назик япон гель-маникюру.',
    menu: [
      {
        nameRu: 'Японский гель-маникюр (однотон)',
        nameKg: 'Япон гель-маникюру (бир түстүү)',
        detailRu: 'Сухая обработка кутикулы и глянцевое покрытие Kokoist / ParaGel',
        detailKg: 'Кутикуланы кургак тазалоо жана Kokoist / ParaGel жабуусу',
        priceRu: '2 400 сом',
        priceNum: 2400,
      },
      {
        nameRu: 'Подиумный дизайн Tokyo Runway',
        nameKg: 'Tokyo Runway подиум дизайны',
        detailRu: 'Авторская роспись, жемчуг, поталь и минимализм',
        detailKg: 'Автордук сүрөт, бермет, поталь жана минимализм',
        priceRu: 'от 3 800 сом',
        priceNum: 3800,
      },
      {
        nameRu: 'Наращивание жёстким японским гелем',
        nameKg: 'Катуу япон гели менен өстүрүү',
        detailRu: 'Лёгкая архитектура и естественный блеск',
        detailKg: 'Жеңил архитектура жана табигый жылтырактык',
        priceRu: '4 900 сом',
        priceNum: 4900,
      },
      {
        nameRu: 'Zen SPA-педикюр с гелем',
        nameKg: 'Гель менен Zen SPA-педикюр',
        detailRu: 'Ванночка, пилинг, рефлексомассаж стоп и покрытие',
        detailKg: 'Ванночка, пилинг, таман массажы жана жабуу',
        priceRu: '3 200 сом',
        priceNum: 3200,
      },
      {
        nameRu: 'Бережное снятие геля + уход маслом',
        nameKg: 'Гелди назик чечүү + май менен кам көрүү',
        detailRu: 'Сохраняет здоровье натуральной пластины',
        detailKg: 'Табигый тырмак пластинасын сактайт',
        priceRu: '700 сом',
        priceNum: 700,
      },
    ],
  },
  {
    id: 'hair',
    titleRu: 'Волосы',
    titleKg: 'Чач кызматтары',
    startingPrice: 800,
    image: '/src/assets/ynny/srv-hair.svg',
    summaryRu:
      'Точные японские стрижки, балаяж и Airtouch, кератин, Lumière Glow и глубокое восстановление Milbon.',
    summaryKg:
      'Так япон кыркымдары, балаяж жана Airtouch, кератин, Lumière Glow жана Milbon терең калыбына келтирүүсү.',
    menu: [
      {
        nameRu: 'Женская / мужская стрижка и укладка',
        nameKg: 'Аялдар / эркектер кыркымы жана укладка',
        detailRu: 'С учётом естественного роста волос',
        detailKg: 'Чачтын табигый өсүшүн эске алуу менен',
        priceRu: '2 500 – 4 500 сом',
        priceNum: 2500,
      },
      {
        nameRu: 'Детская стрижка (до 10 лет)',
        nameKg: 'Балдар кыркымы (10 жашка чейин)',
        detailRu: 'Бережный и спокойный подход',
        detailKg: 'Назик жана тынч мамиле',
        priceRu: '1 500 сом',
        priceNum: 1500,
      },
      {
        nameRu: 'Стрижка чёлки / коррекция бровей',
        nameKg: 'Кекүл кыркымы / кашты оңдоо',
        detailRu: '15 минут',
        detailKg: '15 мүнөт',
        priceRu: '800 сом',
        priceNum: 800,
      },
      {
        nameRu: 'Окрашивание в один тон / корни',
        nameKg: 'Бир түскө боёо / тамыр',
        detailRu: 'Щадящие безаммиачные красители',
        detailKg: 'Аммиаксыз назик боёктор',
        priceRu: '4 500 – 7 500 сом',
        priceNum: 4500,
      },
      {
        nameRu: 'Балаяж / Airtouch / Мелирование',
        nameKg: 'Балаяж / Airtouch / Мелирование',
        detailRu: 'Сложное окрашивание с защитой качества волос',
        detailKg: 'Чачтын сапатын коргогон татаал боёо',
        priceRu: '8 500 – 14 000 сом',
        priceNum: 8500,
      },
      {
        nameRu: 'Восстановление Milbon Tokyo',
        nameKg: 'Milbon Tokyo калыбына келтирүү',
        detailRu: 'Молекулярное увлажнение и зеркальный блеск',
        detailKg: 'Молекулярдык нымдандыруу жана күзгүдөй жылтырактык',
        priceRu: '4 500 – 6 500 сом',
        priceNum: 4500,
      },
      {
        nameRu: 'Lumière Glow (японское разглаживание)',
        nameKg: 'Lumière Glow (япондук түздөө)',
        detailRu: 'Кислотно-тепловое выпрямление и сияние',
        detailKg: 'Кислоталык-жылуулук түздөө жана жаркыроо',
        priceRu: '14 000 – 24 000 сом',
        priceNum: 14000,
      },
      {
        nameRu: 'Кератиновое выпрямление / Brazilian Blowout',
        nameKg: 'Кератин түздөө / Brazilian Blowout',
        detailRu: 'Гладкость до 12 недель без пушистости',
        detailKg: '12 жумага чейин жылмакайлык',
        priceRu: '9 000 – 15 000 сом',
        priceNum: 9000,
      },
      {
        nameRu: 'Японское термическое выпрямление',
        nameKg: 'Япондук термикалык түздөө',
        detailRu: 'Стойкий шёлковый результат',
        detailKg: 'Туруктуу жибектей натыйжа',
        priceRu: '16 000 – 22 000 сом',
        priceNum: 16000,
      },
    ],
  },
  {
    id: 'massage',
    titleRu: 'Массаж',
    titleKg: 'Массаж',
    startingPrice: 3200,
    image: '/src/assets/ynny/srv-massage.svg',
    summaryRu:
      'Шведский, глубокий спортивный, восточный стоун-массаж горячими камнями, ароматерапия и абонементы на 5 сеансов.',
    summaryKg:
      'Швед, терең спорттук, ысык таштар менен чыгыш массажы, ароматерапия жана 5 сеанстык абонементтер.',
    menu: [
      {
        nameRu: 'Фирменный шведский релакс-массаж',
        nameKg: 'Фирмалык швед релакс-массажы',
        detailRu: '50 / 80 минут',
        detailKg: '50 / 80 мүнөт',
        priceRu: '3 200 – 4 500 сом',
        priceNum: 3200,
      },
      {
        nameRu: 'Глубокий массаж (Deep Tissue)',
        nameKg: 'Терең массаж (Deep Tissue)',
        detailRu: '50 / 80 минут · Проработка зажимов',
        detailKg: '50 / 80 мүнөт · Булчуңдарды бошотуу',
        priceRu: '3 900 – 5 500 сом',
        priceNum: 3900,
      },
      {
        nameRu: 'Восточный стоун-массаж камнями',
        nameKg: 'Ысык таштар менен чыгыш массажы',
        detailRu: '50 / 80 минут · Базальтовые камни',
        detailKg: '50 / 80 мүнөт · Базальт таштары',
        priceRu: '3 900 – 5 500 сом',
        priceNum: 3900,
      },
      {
        nameRu: 'Арома-массаж с эфирными маслами',
        nameKg: 'Эфир майлары менен арома-массаж',
        detailRu: '50 / 80 минут',
        detailKg: '50 / 80 мүнөт',
        priceRu: '3 800 – 5 200 сом',
        priceNum: 3800,
      },
      {
        nameRu: 'Абонемент: 5 сеансов массажа',
        nameKg: 'Абонемент: 5 массаж сеансы',
        detailRu: 'Выгода 8 100 сом (вместо 28 000 сом)',
        detailKg: 'Пайдасы 8 100 сом (28 000 сом ордуна)',
        priceRu: '19 900 сом',
        priceNum: 19900,
      },
    ],
  },
  {
    id: 'facial',
    titleRu: 'Уход за лицом',
    titleKg: 'Бетке кам көрүү',
    startingPrice: 1200,
    image: '/src/assets/ynny/srv-facial.svg',
    summaryRu:
      'Европейский уход, аппаратная процедура HydraFacial MD, массаж лица и деликатное наращивание ресниц японским шёлком.',
    summaryKg:
      'Европалык кам көрүү, HydraFacial MD аппараттык процедурасы, бет массажы жана япон жибеги менен кирпик өстүрүү.',
    menu: [
      {
        nameRu: 'Фирменный европейский уход за лицом',
        nameKg: 'Фирмалык европалык бетке кам көрүү',
        detailRu: '60 мин · Очищение, увлажнение, маска',
        detailKg: '60 мүн · Тазалоо, нымдандыруу, маска',
        priceRu: '3 500 сом',
        priceNum: 3500,
      },
      {
        nameRu: 'HydraFacial MD (глубокое очищение)',
        nameKg: 'HydraFacial MD (терең тазалоо)',
        detailRu: '60 мин · Абонемент 3 процедуры — 21 900 сом',
        detailKg: '60 мүн · 3 процедура абонемент — 21 900 сом',
        priceRu: '8 500 сом',
        priceNum: 8500,
      },
      {
        nameRu: 'Скульптурный / релакс-массаж лица',
        nameKg: 'Беттин скульптуралык / релакс-массажы',
        detailRu: '30 минут',
        detailKg: '30 мүнөт',
        priceRu: '1 200 сом',
        priceNum: 1200,
      },
      {
        nameRu: 'Наращивание ресниц (Классика / 2D / 3D)',
        nameKg: 'Кирпик өстүрүү (Классика / 2D / 3D)',
        detailRu: 'Ультралёгкое японское волокно',
        detailKg: 'Өтө жеңил япон буласы',
        priceRu: '2 500 – 4 200 сом',
        priceNum: 2500,
      },
    ],
  },
  {
    id: 'alma-lasers',
    titleRu: 'Лазер Alma',
    titleKg: 'Alma лазери',
    startingPrice: 1800,
    image: '/src/assets/ynny/srv-alma.svg',
    summaryRu:
      'Омоложение Alma Harmony ClearLift без реабилитации, фотоомоложение IPL и безболезненная лазерная эпиляция всего тела.',
    summaryKg:
      'Реабилитациясыз Alma Harmony ClearLift жашартуу, IPL фотожашартуу жана оорусуз лазердик эпиляция.',
    menu: [
      {
        nameRu: 'ClearLift лазерное омоложение лица',
        nameKg: 'ClearLift бетти лазердик жашартуу',
        detailRu: 'Без покраснений и периода восстановления',
        detailKg: 'Кызаруусуз жана калыбына келүү мезгили жок',
        priceRu: '11 500 сом',
        priceNum: 11500,
      },
      {
        nameRu: 'IPL фотоомоложение (тон и сияние)',
        nameKg: 'IPL фотожашартуу (өң жана жаркыроо)',
        detailRu: 'Коррекция пигментации и сосудистой сетки',
        detailKg: 'Пигментация жана кан тамырларды оңдоо',
        priceRu: '10 900 сом',
        priceNum: 10900,
      },
      {
        nameRu: 'Лазерная эпиляция (малая / средняя / большая зона)',
        nameKg: 'Лазердик эпиляция (кичине / орто / чоң зона)',
        detailRu: 'За одну процедуру',
        detailKg: 'Бир процедура үчүн',
        priceRu: '1 800 – 5 500 сом',
        priceNum: 1800,
      },
      {
        nameRu: 'Лазерная эпиляция — Всё тело',
        nameKg: 'Лазердик эпиляция — Бүт дене',
        detailRu: 'Ноги, руки, подмышки, спина, живот и бикини',
        detailKg: 'Бут, кол, колтук, далы, курсак жана бикини',
        priceRu: '18 500 сом',
        priceNum: 18500,
      },
    ],
  },
];

export type SaleFilterId = 'all' | 'packages' | 'head-spa' | 'hair' | 'laser';

export interface SaleProduct {
  id: string;
  category: Exclude<SaleFilterId, 'all'>;
  titleRu: string;
  titleKg: string;
  image: string;
  descriptionRu?: string;
  descriptionKg?: string;
  originalPrice?: number;
  price: number;
  priceLabel: string;
  savingsRu?: string;
  savingsKg?: string;
}

export const SALE_PRODUCTS: SaleProduct[] = [
  {
    id: 'full-spa-day',
    category: 'packages',
    titleRu: 'Full Spa Day — День полного релакса',
    titleKg: 'Full Spa Day — Толук эс алуу күнү',
    image: '/src/assets/ynny/prod-full-spa.svg',
    originalPrice: 19500,
    price: 12900,
    priceLabel: '12 900 сом',
    savingsRu: 'Выгода 6 600 сом · −34%',
    savingsKg: 'Пайдасы 6 600 сом · −34%',
  },
  {
    id: 'massage-package',
    category: 'packages',
    titleRu: 'Пакет массажа (5 сеансов)',
    titleKg: 'Массаж пакети (5 сеанс)',
    image: '/src/assets/ynny/prod-massage-pkg.svg',
    originalPrice: 28000,
    price: 19900,
    priceLabel: '19 900 сом',
    savingsRu: 'Выгода 8 100 сом · −29%',
    savingsKg: 'Пайдасы 8 100 сом · −29%',
  },
  {
    id: 'lumiere-glow',
    category: 'hair',
    titleRu: 'Lumière Glow',
    titleKg: 'Lumière Glow',
    image: '/src/assets/ynny/prod-lumiere.svg',
    descriptionRu:
      'Более гладкие, мягкие и сияющие волосы благодаря профессиональному японскому кислотно-тепловому разглаживанию Lumière Glow.',
    descriptionKg:
      'Lumière Glow кесипкөй япон кислоталык-жылуулук түздөөсү менен жылмакай, жумшак жана жаркыраган чачтар.',
    price: 14000,
    priceLabel: '14 000 – 24 000 сом',
  },
  {
    id: 'dry-head-spa-80',
    category: 'head-spa',
    titleRu: 'Сухой Head Spa + массаж спины + глаза (80 мин)',
    titleKg: 'Кургак Head Spa + далы массажы + көз (80 мүн)',
    image: '/src/assets/ynny/prod-dry-80.svg',
    descriptionRu:
      'Глубоко расслабляющий CBD-ритуал: массаж спины, шиацу-терапия кожи головы и снятие усталости глаз для полного обновления.',
    descriptionKg:
      'Терең эс алдыруучу CBD-ритуал: далы массажы, баш терисинин шиацу-терапиясы жана көз чарчоосун кетирүү.',
    price: 6500,
    priceLabel: '6 500 сом',
  },
  {
    id: 'dry-head-spa-50',
    category: 'head-spa',
    titleRu: 'Сухой Head Spa + массаж глаз (50 мин)',
    titleKg: 'Кургак Head Spa + көз массажы (50 мүн)',
    image: '/src/assets/ynny/prod-dry-50.svg',
    descriptionRu:
      'Шиацу сухой спа для головы с массажем шеи и плеч. Снимает стресс, улучшает сон и дарит спокойствие — без воды.',
    descriptionKg:
      'Моюн жана ийин массажы менен кургак Head Spa. Стрессти кетирет, уйкуну жакшыртат — суусуз таза тынчтык.',
    price: 4500,
    priceLabel: '4 500 сом',
  },
  {
    id: 'full-body-laser',
    category: 'laser',
    titleRu: 'Лазерная эпиляция — Всё тело',
    titleKg: 'Лазердик эпиляция — Бүт дене',
    image: '/src/assets/ynny/prod-full-body.svg',
    descriptionRu:
      'Комплекс для полной уверенности: ноги, руки, спина, живот, подмышки и зона бикини на оригинальном аппарате Alma Harmony.',
    descriptionKg:
      'Толук ишеним үчүн комплекс: бут, кол, далы, курсак, колтук жана бикини Alma Harmony аппаратында.',
    price: 18500,
    priceLabel: '18 500 сом',
  },
];

export interface BlogPost {
  id: string;
  titleRu: string;
  titleKg: string;
  excerptRu: string;
  excerptKg: string;
  image: string;
  bodyRu: string[];
  bodyKg: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'spa-gift-cards',
    titleRu: 'Подарочные сертификаты и SPA-наборы в Бишкеке — идеальный подарок',
    titleKg: 'Бишкектеги белек сертификаттары жана SPA-топтомдор — эң мыкты белек',
    excerptRu:
      'Продуманные идеи подарков на день рождения, 8 Марта, свадьбу и праздники в Yukie Natori Bishkek.',
    excerptKg:
      'Туулган күн, 8-Март, үйлөнүү тою жана майрамдар үчүн эң сонун белек идеялары Yukie Natori Бишкекте.',
    image: '/src/assets/ynny/blog-gift.svg',
    bodyRu: [
      'Лучший подарок в ритме современного Бишкека — это время для настоящего отдыха и заботы о себе. Подарочный сертификат Yukie Natori открывает доступ ко всем процедурам двухэтажного салона.',
      'Получатель может выбрать японский Head Spa с нанопаром и маслами Josiane Laure, маникюр Kokoist, массаж или уход HydraFacial MD.',
      'Вы можете оформить электронный или фирменный бумажный сертификат с личным пожеланием прямо в корзине сайта — доставка по Бишкеку бесплатная.',
    ],
    bodyKg: [
      'Заманбап Бишкектин ыргагындагы эң мыкты белек — өзүңө кам көрүү жана эс алуу убактысы. Yukie Natori белек сертификаты эки кабаттуу салондун бардык кызматтарына жол ачат.',
      'Белек ээси Josiane Laure майлары менен япон Head Spa, Kokoist маникюру, массаж же HydraFacial MD тандай алат.',
      'Электрондук же фирмалык кагаз сертификатты себеттен дароо тариздесеңиз болот — Бишкек боюнча жеткирүү акысыз.',
    ],
  },
  {
    id: 'laser-skin-nyc',
    titleRu: 'Лазерные процедуры: ClearLift, IPL и эпиляция на Alma Harmony',
    titleKg: 'Лазердик процедуралар: ClearLift, IPL жана Alma Harmony эпиляциясы',
    excerptRu:
      'Современные протоколы омоложения кожи без боли и реабилитации теперь доступны в центре Бишкека.',
    excerptKg:
      'Оорусуз жана калыбына келүү мезгилисиз терини жашартуунун заманбап ыкмалары эми Бишкектин борборунда.',
    image: '/src/assets/ynny/blog-laser.svg',
    bodyRu: [
      'Оригинальный комплекс Alma Harmony позволяет бережно обновлять кожу круглый год без красных следов и долгого восстановления.',
      'ClearLift стимулирует естественный коллаген, выравнивает рельеф и освежает контур лица, а IPL мягко убирает пигментацию и покраснения.',
      'Для гладкости кожи действует выгодный пакет эпиляции «Всё тело» — 18 500 сом за визит.',
    ],
    bodyKg: [
      'Оригиналдуу Alma Harmony комплекси терини жыл бою кызаруусуз жана узак калыбына келүүсүз назик жаңыртат.',
      'ClearLift табигый коллагенди иштетип, беттин контурун сергитет, ал эми IPL пигментацияны жумшак кетирет.',
      'Жылмакай тери үчүн «Бүт дене» эпиляция пакети 18 500 сом.',
    ],
  },
  {
    id: 'milbon-hair-nyc',
    titleRu: 'Японский уход MILBON — глубокое восстановление и зеркальный блеск',
    titleKg: 'MILBON япон кам көрүүсү — терең калыбына келтирүү жана күзгүдөй жылтыроо',
    excerptRu:
      'Если волосы стали сухими, ломкими и потеряли естественное сияние — обычный кондиционер даёт лишь временный эффект.',
    excerptKg:
      'Эгер чач кургап, сынып, табигый жылтыроосун жоготсо — кадимки кондиционер убактылуу гана жардам берет.',
    image: '/src/assets/ynny/blog-milbon.svg',
    bodyRu: [
      'Профессиональная система Milbon из Токио восстанавливает структуру волоса изнутри, заполняя пустоты после окрашиваний, солнца и сухого воздуха.',
      'В сочетании со стрижкой, Lumière Glow или диагностикой кожи головы Head Spa волосы становятся плотными, эластичными и шелковистыми уже после первого визита.',
    ],
    bodyKg: [
      'Токионун кесипкөй Milbon системасы боёодон, күндөн жана кургак абадан жабыркаган чачтын түзүлүшүн ичинен калыбына келтирет.',
      'Кыркым, Lumière Glow же Head Spa менен айкалыштырганда чач биринчи визиттөн кийин эле тыгыз, жибектей болуп калат.',
    ],
  },
];

export const FORM_SERVICES: {id: string; ru: string; kg: string}[] = [
  {id: 'Hair', ru: 'Волосы', kg: 'Чач'},
  {id: 'Nail', ru: 'Ногти', kg: 'Тырмак'},
  {id: 'Face', ru: 'Лицо', kg: 'Бет'},
  {id: 'Laser Skin', ru: 'Лазер', kg: 'Лазер'},
  {id: 'Spa', ru: 'Head Spa', kg: 'Head Spa'},
  {id: 'Wax', ru: 'Депиляция', kg: 'Депиляция'},
  {id: 'Massage', ru: 'Массаж', kg: 'Массаж'},
  {id: 'Other', ru: 'Другое', kg: 'Башка'},
];

export const CONTACT_INFO = {
  cityRu: 'Бишкек',
  cityKg: 'Бишкек',
  streetRu: 'ул. Токтогула 125/1 (ориентир: бул. Эркиндик / ЦУМ)',
  streetKg: 'Токтогул көч. 125/1 (ориентир: Эркиндик бул. / ЦУМ)',
  countryRu: 'Кыргызская Республика, 720001',
  countryKg: 'Кыргыз Республикасы, 720001',
  phone: '+000 000 000 000',
  phoneAlt: '+000 000 000 000',
  phoneDigits: '000000000000',
  email: 'demo@example.org',
  hoursWeekdayRu: 'Пн–Сб: 10:00 – 20:00',
  hoursSundayRu: 'Вс: 10:00 – 20:00',
  hoursWeekdayKg: 'Дүйш–Ишемби: 10:00 – 20:00',
  hoursSundayKg: 'Жекшемби: 10:00 – 20:00',
  whatsapp: '#demo',
  telegram: '#demo',
  instagram: '#demo',
  facebook: '#demo',
  paymentsRu: 'Оплата: Наличные · MBANK · O!Деньги · Элсом · Элкарт · Visa / MasterCard',
  paymentsKg: 'Төлөм: Накталай · MBANK · O!Деньги · Элсом · Элкарт · Visa / MasterCard',
};

export const UI_COPY = {
  ru: {
    ribbon: 'Бишкек · ул. Токтогула 125/1 · Комплимент к каждому визиту: зелёный чай, лимонная вода или вино · Full Spa Day 12 900 сом',
    nav: {
      home: 'Главная',
      headSpa: 'Head Spa',
      services: 'Услуги',
      specials: 'Акции',
      prices: 'Прайс',
      more: 'Ещё',
      about: 'О нас',
      blog: 'Блог',
      contact: 'Запись',
      shop: 'Магазин',
    },
    hero: {
      title: 'Yukie Natori Bishkek',
      btn: 'Записаться',
      desc: 'Погрузитесь в атмосферу тишины и гармонии в японском салоне красоты и SPA в центре Бишкека. Тёплый приём, чайная церемония и персональные ритуалы красоты по стандартам Токио и Нью-Йорка.',
      quick1Label: 'Японский Head Spa',
      quick1Price: 'от 5 900 сом',
      quick2Label: 'Маникюр Kokoist',
      quick2Price: 'от 2 400 сом',
      quick3Label: 'Full Spa Day',
      quick3Price: '12 900 сом',
    },
    services: {
      kicker: 'Услуги',
      title: 'Откройте мир красоты и восстановления',
      desc: 'Почувствуйте премиальный уровень сервиса в Yukie Natori Bishkek. Японские ритуалы Head Spa, уход за лицом и HydraFacial, лазер Alma Harmony, бережный маникюр, массаж и парикмахерское искусство.',
      readMore: 'Подробнее',
      from: 'от',
      viewAllPrices: 'Открыть полный прайс-лист',
    },
    press: {
      kicker: 'О нас пишут',
      title: 'На страницах ведущих журналов о красоте и моде',
      btn: 'Записаться',
      desc: 'Стандарты бренда Yukie Natori отмечены Vogue, Harper’s Bazaar, Allure, Cosmopolitan и другими мировыми изданиями.',
    },
    tour: {
      title: 'Виртуальный 360°-тур по пространству Yukie Natori',
      btn: 'Смотреть тур',
    },
    sale: {
      title: 'Специальные предложения и пакеты',
      filterAll: 'Все',
      filterPackages: 'Комплексы',
      filterHeadSpa: 'Head Spa',
      filterHair: 'Волосы',
      filterLaser: 'Лазер',
      bookBtn: 'В корзину',
      requestLink: 'Оставить заявку',
    },
    story: {
      title: 'Из Франции в Японию… и теперь в Бишкек',
      p1: 'Основательница и ведущий диагност волос Юкиэ Натори открыла искусство Head Spa более 20 лет назад, обучаясь в лучших салонах Токио. В 2019 году она прошла углублённую сертификацию напрямую у Жозиан Лор — легендарного французского эксперта по органическим фитомаслам.',
      p2: 'Сегодня эти эксклюзивные протоколы доступны и в сердце Бишкека — глубокое очищение, улучшение микроциркуляции и восстановление баланса кожи головы для здоровья волос и полного спокойствия.',
    },
    josiane: {
      titlePrefix: 'Метод Josiane Laure — премиальный ',
      titleLink: 'Head Spa в Бишкеке',
      p1: 'Метод Josiane Laure пробуждает энергетические точки головы, активизирует кровообращение и мягко снимает напряжение всего тела. Концентрированные органические масла из Франции питают корни и возвращают волосам природную силу.',
      p2: 'Сертифицированные мастера Yukie Natori выполняют оригинальный ритуал в тихих приватных комнатах с тёплым нанопаром и японским шиацу-массажем.',
      btn: 'Подробнее о Head Spa',
    },
    news: {
      title: 'Полезные статьи и новости',
      readMore: 'Читать',
    },
    cta: {
      kicker: 'Подарите себе время тишины',
      title: 'Запишитесь на процедуру',
      btnBook: 'Записаться',
      btnShop: 'Спецпредложения',
    },
    form: {
      title: 'Заявка на запись',
      desc: 'Оставьте заявку ниже — наш администратор свяжется с вами в течение 15 минут и подтвердит удобное время.',
      orCall: 'Или позвоните нам:',
      contactLabel: 'Контакты салона:',
      copyAddress: 'Скопировать адрес',
      copiedAddress: 'Адрес скопирован',
      parkingNote: 'Гостевая парковка у входа · 2 этажа уюта и приватности',
      name: 'Имя',
      namePh: 'Айгерим Токтогулова',
      phone: 'Телефон / WhatsApp',
      phonePh: '+996 (555) ___-___',
      email: 'Email (необязательно)',
      date1: 'Желаемая дата',
      time1: 'Время',
      date2: 'Запасная дата',
      time2: 'Время',
      servicesLabel: 'Какие услуги интересуют',
      message: 'Комментарий или пожелания',
      consent:
        'Я соглашаюсь на обработку контактных данных и понимаю, что запись подтверждается администратором.',
      submit: 'Отправить заявку',
      savedBtn: 'Мои заявки',
      successTitle: 'Заявка принята!',
      successText: 'Администратор свяжется с вами по номеру',
      waReady: 'Отправить в WhatsApp',
      newRequest: 'Новая заявка',
    },
    footer: {
      follow: 'Мы в соцсетях и мессенджерах:',
      links: 'Разделы:',
      privacy: 'Политика конфиденциальности',
      accessibility: 'Доступность сервиса',
      rights: '© 2026 Yukie Natori Bishkek. Все права защищены.',
    },
    cart: {
      title: 'Корзина',
      empty: 'В корзине пока пусто',
      continue: 'Выбрать процедуры',
      giftToggle: 'Оформить как подарочный сертификат',
      giftTo: 'Имя получателя',
      giftNote: 'Текст поздравления',
      subtotal: 'Итого',
      checkout: 'Оформить заказ',
      back: 'Назад',
      confirm: 'Подтвердить заказ',
      doneTitle: 'Заказ оформлен',
      doneDesc: 'Мы свяжемся с вами для подтверждения и оплаты через MBANK, O!Деньги, карту или при визите.',
      freeDelivery: 'Бесплатная доставка сертификатов по Бишкеку',
    },
    priceModal: {
      title: 'Полный прайс-лист',
      searchPh: 'Поиск процедуры (например: Head Spa, HydraFacial, маникюр)…',
      all: 'Все',
      book: 'Записаться',
      empty: 'По вашему запросу ничего не найдено.',
    },
  },
  kg: {
    ribbon: 'Бишкек · Токтогул көч. 125/1 · Ар бир келүүгө белек: көк чай, лимон суусу же шарап · Full Spa Day 12 900 сом',
    nav: {
      home: 'Башкы бет',
      headSpa: 'Head Spa',
      services: 'Кызматтар',
      specials: 'Акциялар',
      prices: 'Баалар',
      more: 'Дагы',
      about: 'Биз жөнүндө',
      blog: 'Блог',
      contact: 'Жазылуу',
      shop: 'Дүкөн',
    },
    hero: {
      title: 'Yukie Natori Bishkek',
      btn: 'Жазылуу',
      desc: 'Бишкектин борборундагы япон сулуулук жана SPA салонунда тынчтык менен гармонияга сүңгүңүз. Жылуу кабыл алуу, чай аземи жана Токио менен Нью-Йорк стандарттары боюнча жеке сулуулук ритуалдары.',
      quick1Label: 'Япондук Head Spa',
      quick1Price: '5 900 сомдон',
      quick2Label: 'Kokoist маникюру',
      quick2Price: '2 400 сомдон',
      quick3Label: 'Full Spa Day',
      quick3Price: '12 900 сом',
    },
    services: {
      kicker: 'Кызматтар',
      title: 'Сулуулук жана калыбына келүү дүйнөсүн ачыңыз',
      desc: 'Yukie Natori Bishkek салонунда премиум тейлөөнү сезиңиз. Япондук Head Spa, бетке кам көрүү жана HydraFacial, Alma Harmony лазери, назик маникюр, массаж жана чач тарач искусствосу.',
      readMore: 'Кененирээк',
      from: '',
      viewAllPrices: 'Толук баа тизмесин ачуу',
    },
    press: {
      kicker: 'Биз жөнүндө жазышат',
      title: 'Алдыңкы сулуулук жана мода журналдарынын беттеринде',
      btn: 'Жазылуу',
      desc: 'Yukie Natori брендинин стандарттары Vogue, Harper’s Bazaar, Allure, Cosmopolitan жана башка дүйнөлүк басылмаларда белгиленген.',
    },
    tour: {
      title: 'Yukie Natori мейкиндиги боюнча 360°-тур',
      btn: 'Турду көрүү',
    },
    sale: {
      title: 'Атайын сунуштар жана пакеттер',
      filterAll: 'Баары',
      filterPackages: 'Комплекстер',
      filterHeadSpa: 'Head Spa',
      filterHair: 'Чач',
      filterLaser: 'Лазер',
      bookBtn: 'Себетке',
      requestLink: 'Өтүнмө калтыруу',
    },
    story: {
      title: 'Франциядан Японияга… эми Бишкекке',
      p1: 'Негиздөөчү жана башкы чач диагносту Юкиэ Натори Head Spa искусствосун 20 жылдан ашык убакыт мурун Токионун алдыңкы салондорунда өздөштүргөн. 2019-жылы ал органикалык фитомайлар боюнча белгилүү француз эксперти Жозиан Лордон түздөн-түз сертификат алган.',
      p2: 'Бүгүн бул эксклюзивдүү ыкмалар Бишкектин борборунда да жеткиликтүү — чачтын ден соолугу жана толук эс алуу үчүн баш терисин терең тазалоо жана балансты калыбына келтирүү.',
    },
    josiane: {
      titlePrefix: 'Josiane Laure ыкмасы — Бишкектеги премиум ',
      titleLink: 'Head Spa',
      p1: 'Josiane Laure ыкмасы баштын энергетикалык чекиттерин ойготуп, кан айланууну жакшыртат жана бүт дененин чыңалуусун кетирет. Франциянын органикалык майлары чач тамырын азыктандырып, табигый күчүн кайтарат.',
      p2: 'Yukie Natori чеберлери оригиналдуу ритуалды жылуу нанобуу жана япон шиацу-массажы менен тынч жеке бөлмөлөрдө аткарышат.',
      btn: 'Head Spa тууралуу',
    },
    news: {
      title: 'Пайдалуу макалалар жана жаңылыктар',
      readMore: 'Окуу',
    },
    cta: {
      kicker: 'Өзүңүзгө тынчтык убактысын белек кылыңыз',
      title: 'Процедурага жазылыңыз',
      btnBook: 'Жазылуу',
      btnShop: 'Акциялар',
    },
    form: {
      title: 'Жазылуу өтүнмөсү',
      desc: 'Төмөнкү форманы толтуруңуз — администратор 15 мүнөттүн ичинде байланышып, ыңгайлуу убакытты тастыктайт.',
      orCall: 'Же бизге чалыңыз:',
      contactLabel: 'Салондун байланыштары:',
      copyAddress: 'Даректи көчүрүү',
      copiedAddress: 'Дарек көчүрүлдү',
      parkingNote: 'Кире бериште конок унаа токтотуучу жай · 2 кабаттуу жайлуулук',
      name: 'Аты-жөнү',
      namePh: 'Айгерим Токтогулова',
      phone: 'Телефон / WhatsApp',
      phonePh: '+996 (555) ___-___',
      email: 'Email (милдеттүү эмес)',
      date1: 'Каалаган күн',
      time1: 'Убактысы',
      date2: 'Кошумча күн',
      time2: 'Убактысы',
      servicesLabel: 'Кайсы кызматтар кызыктырат',
      message: 'Комментарий же каалоолор',
      consent:
        'Байланыш маалыматтарымды иштетүүгө макулмун жана жазылуу администратор тастыктагандан кийин күчүнө кирерин түшүнөм.',
      submit: 'Өтүнмөнү жөнөтүү',
      savedBtn: 'Менин жазылууларым',
      successTitle: 'Өтүнмө кабыл алынды!',
      successText: 'Администратор сиз менен байланышат:',
      waReady: 'WhatsApp аркылуу жөнөтүү',
      newRequest: 'Жаңы өтүнмө',
    },
    footer: {
      follow: 'Соцтармактар жана мессенджерлер:',
      links: 'Бөлүмдөр:',
      privacy: 'Купуялуулук саясаты',
      accessibility: 'Тейлөө жеткиликтүүлүгү',
      rights: '© 2026 Yukie Natori Bishkek. Бардык укуктар корголгон.',
    },
    cart: {
      title: 'Себет',
      empty: 'Себет азырынча бош',
      continue: 'Процедураларды тандоо',
      giftToggle: 'Белек сертификаты катары тариздөө',
      giftTo: 'Алуучунун аты',
      giftNote: 'Куттуктоо тексти',
      subtotal: 'Жалпы сумма',
      checkout: 'Буйрутма берүү',
      back: 'Артка',
      confirm: 'Буйрутманы тастыктоо',
      doneTitle: 'Буйрутма таризделди',
      doneDesc: 'MBANK, O!Деньги, карта же салондо төлөө үчүн сиз менен байланышабыз.',
      freeDelivery: 'Бишкек боюнча сертификатты жеткирүү акысыз',
    },
    priceModal: {
      title: 'Толук баа тизмеси',
      searchPh: 'Кызматты издөө (мисалы: Head Spa, HydraFacial, маникюр)…',
      all: 'Баары',
      book: 'Жазылуу',
      empty: 'Сурамыңыз боюнча эч нерсе табылган жок.',
    },
  },
} as const;

export interface FaqItem {
  qRu: string;
  qKg: string;
  aRu: string;
  aKg: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    qRu: 'Как оплатить процедуру или подарочный сертификат?',
    qKg: 'Процедураны же белек сертификатын кантип төлөсө болот?',
    aRu: 'Оплата принимается после процедуры наличными, через MBANK, O!Деньги, Элсом, а также картами Элкарт, Visa и MasterCard.',
    aKg: 'Төлөм процедурадан кийин накталай, MBANK, O!Деньги, Элсом, ошондой эле Элкарт, Visa жана MasterCard карталары аркылуу кабыл алынат.',
  },
  {
    qRu: 'Можно ли быстро записаться через WhatsApp?',
    qKg: 'WhatsApp аркылуу тез жазылууга болобу?',
    aRu: 'Да, нажмите кнопку WhatsApp внизу экрана или отправьте форму — администратор ответит и подтвердит время в течение 15 минут с 10:00 до 20:00.',
    aKg: 'Ооба, экрандын ылдый жагындагы WhatsApp баскычын басыңыз же форманы жөнөтүңүз — администратор 10:00дөн 20:00гө чейин 15 мүнөттө жооп берет.',
  },
  {
    qRu: 'Нужно ли готовиться к японскому Head Spa?',
    qKg: 'Япондук Head Spa процедурасына даярдануу керекпи?',
    aRu: 'Ничего приносить с собой не нужно — мы предоставим халат, полотенца, диагностику кожи головы и лёгкую укладку после ритуала. Продолжительность 75–90 минут.',
    aKg: 'Өзүңүз менен эч нерсе алып келүүнүн кереги жок — халат, сүлгү, баш терисин диагностикалоо жана ритуалдан кийин жеңил укладка бизден. Узактыгы 75–90 мүнөт.',
  },
  {
    qRu: 'Есть ли парковка рядом с салоном?',
    qKg: 'Салондун жанында унаа токтотуучу жай барбы?',
    aRu: 'Да, для гостей предусмотрена удобная парковка прямо у входа на ул. Токтогула 125/1 (ориентир: бульвар Эркиндик и ЦУМ).',
    aKg: 'Ооба, коноктор үчүн Токтогул көч. 125/1 дарегиндеги кире бериште ыңгайлуу унаа токтотуучу жай бар (ориентир: Эркиндик бульвары жана ЦУМ).',
  },
];
