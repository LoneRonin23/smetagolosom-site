/* Финская стоматология (ООО «Гиппократ», Рязань) — Интерактивная логика */
'use strict';

// ==========================================
// 1. ДАННЫЕ КЛИНИКИ (ТОЛЬКО ПРОВЕРЕННЫЕ ФАКТЫ)
// ==========================================
const CLINIC = {
  brand: 'Финская стоматология',
  legal: 'ООО «Гиппократ»',
  founded: '2009',
  inn: '6234058134',
  kpp: '623401001',
  ogrn: '1086234009377',
  address: '390005, г. Рязань, ул. Дзержинского, д. 59, корп. 3',
  phoneMain: '+7 (4912) 27-62-27',
  phoneMainHref: 'tel:+74912276227',
  phoneSec: '+7 (4912) 96-32-85',
  phoneSecHref: 'tel:+74912963285',
  phoneMob: '+7 (920) 999-62-27',
  phoneMobHref: 'tel:+79209996227',
  email: 'finstom@yandex.ru',
  license: 'ЛО-62-01-001639 от 05.10.2016 (бессрочная)',
  bank: 'р/с 40702810600000003884, ПАО Приовнешторгбанк, БИК 046126708, к/с 30101810500000000708 в ГРКЦ ГУ Банка России по Рязанской области',
  director: 'Селиванова Валерия Геннадьевна (по доверенности от 25.12.2015, личный приём: Чт 16:00–17:00)',
  chiefDoctor: 'Кузьмина Наталия Анатольевна (личный приём: Вт 16:00–17:00)'
};

const symptomsData = [
  {
    id: 'pain',
    label: 'Острая боль / отёк',
    isUrgent: true,
    title: 'Срочный приём по острой боли',
    desc: 'Приоритетный осмотр врача-терапевта или хирурга, прицельный снимок на радиовизиографе, бережное обезболивание и снятие острого воспаления в день обращения.',
    priceHint: 'Консультация терапевта — 0 ₽ · Лечение пульпита — от 9 400 ₽',
    actionText: 'Записаться по острой боли'
  },
  {
    id: 'chip',
    label: 'Скол зуба / выпала пломба',
    isUrgent: false,
    title: 'Восстановление зуба и лечение кариеса',
    desc: 'Проведём бесплатный осмотр, при необходимости выполним прицельный радиовизиографический снимок и восстановим анатомическую форму зуба композитной пломбой.',
    priceHint: 'Консультация — 0 ₽ · Лечение кариеса — от 4 200 ₽',
    actionText: 'Записаться к терапевту'
  },
  {
    id: 'implant',
    label: 'Нужен имплант',
    isUrgent: false,
    title: 'Имплантация AB Dental и протезирование',
    desc: 'Консультация стоматолога-хирурга и ортопеда Евгения Олеговича Пономарёва: оценка состояния костной ткани, план установки импланта AB Dental и последующей коронки.',
    priceHint: 'Установка 1 импланта AB Dental — от 23 000 ₽ · Коронка на импланте — от 38 000 ₽',
    actionText: 'Записаться к имплантологу'
  },
  {
    id: 'ortho',
    label: 'Исправить прикус',
    isUrgent: false,
    title: 'Ортодонтия у главного врача с опытом 30+ лет',
    desc: 'Диагностика прикуса у Наталии Анатольевны Кузьминой: подбор съёмной ортодонтической пластины, брекет-системы и надёжного ретейнера.',
    priceHint: 'Консультация ортодонта — 1 200 ₽ · Пластина — от 18 500 ₽ · Брекеты — от 48 000 ₽',
    actionText: 'Записаться к ортодонту'
  },
  {
    id: 'hygiene',
    label: 'Профгигиена и лазер',
    isUrgent: false,
    title: 'Профессиональная чистка и лазерное отбеливание',
    desc: 'Ультразвуковое снятие зубных отложений и полирование с оплатой строго за фактическое количество обработанных зубов, а также щадящее лазерное отбеливание.',
    priceHint: 'Ультразвук — 90 ₽/зуб · Полирование — 90 ₽/зуб · Лазерное отбеливание — от 28 000 ₽',
    actionText: 'Записаться на гигиену'
  },
  {
    id: 'kids',
    label: 'Детский приём',
    isUrgent: false,
    title: 'Бережный детский стоматологический приём',
    desc: 'Спокойный приём и адаптация ребёнка без лишнего стресса: лечение кариеса и пульпита молочных зубов, атравматичное удаление и профилактика.',
    priceHint: 'Лечение молочного зуба — от 1 800 ₽ · Удаление — от 1 500 ₽',
    actionText: 'Записать ребёнка'
  }
];

const priceCategories = {
  therapy: {
    name: 'Терапия и профилактика',
    items: [
      {
        name: 'Консультация врача-стоматолога (терапевт)',
        price: '0 ₽',
        details: 'Осмотр полости рта, оценка состояния зубов и пломб, составление предварительного плана лечения и понятной сметы.'
      },
      {
        name: 'Лечение кариеса',
        price: 'от 4 200 ₽',
        details: 'Анестезия по показаниям, бережное удаление поражённых тканей, установка светоотверждаемой композитной пломбы с восстановлением прикуса.'
      },
      {
        name: 'Лечение однокорневого пульпита',
        price: 'от 9 400 ₽',
        details: 'Обезболивание, механическая и медикаментозная обработка корневого канала, контроль длины канала и герметичное пломбирование.'
      },
      {
        name: 'Ультразвуковое снятие зубных отложений (за 1 зуб)',
        price: '90 ₽',
        details: 'Удаление наддесневого и поддесневого зубного камня ультразвуковым скейлером — вы платите только за обработанные зубы.'
      },
      {
        name: 'Полирование зуба (за 1 зуб)',
        price: '90 ₽',
        details: 'Финишное полирование эмали профессиональной пастой и щёткой для гладкости поверхности и профилактики налёта.'
      },
      {
        name: 'Лазерное отбеливание зубов',
        price: 'от 28 000 ₽',
        details: 'Изоляция десны, нанесение активируемого геля, воздействие стоматологическим лазером и реминерализация эмали.'
      }
    ]
  },
  surgery: {
    name: 'Хирургия и импланты',
    items: [
      {
        name: 'Удаление зуба простое',
        price: 'от 2 800 ₽',
        details: 'Местная анестезия, атравматичное извлечение зуба, обработка лунки и рекомендации по быстрому заживлению.'
      },
      {
        name: 'Удаление ретинированного зуба',
        price: 'от 7 000 ₽',
        details: 'Проводниковая анестезия, бережное извлечение непрорезавшегося или сложного зуба мудрости, наложение швов и контрольный осмотр.'
      },
      {
        name: 'Лазерная пластика уздечки языка или губ',
        price: 'от 5 000 ₽',
        details: 'Малотравматичная коррекция стоматологическим лазером — минимальная кровоточивость и быстрое восстановление слизистой.'
      },
      {
        name: 'Установка 1 импланта AB Dental',
        price: 'от 23 000 ₽',
        details: 'Хирургический этап: установка дентального имплантата AB Dental под местной анестезией, установка заглушки и послеоперационный контроль.'
      },
      {
        name: 'Протезирование на базе импланта',
        price: 'от 38 000 ₽',
        details: 'Ортопедический этап: снятие слепков, подбор индивидуального абатмента и изготовление коронки с точным прилеганием.'
      }
    ]
  },
  ortho: {
    name: 'Протезирование',
    items: [
      {
        name: 'Установка 1 металлокерамической коронки',
        price: 'от 15 000 ₽',
        details: 'Подготовка опорного зуба, снятие оттисков, примерка и постоянная фиксация прочной металлокерамической коронки.'
      },
      {
        name: 'Съёмный протез из импортной пластмассы',
        price: 'от 16 000 ₽',
        details: 'Снятие индивидуальных слепков, определение центральной окклюзии, изготовление и припасовка съёмной конструкции.'
      },
      {
        name: 'Съёмный протез из нейлона',
        price: 'от 41 000 ₽',
        details: 'Гибкий безметалловый эстетический протез: комфортная посадка без металлических кламмеров, коррекции после фиксации.'
      }
    ]
  },
  braces: {
    name: 'Ортодонтия',
    items: [
      {
        name: 'Консультация врача-ортодонта',
        price: '1 200 ₽',
        details: 'Детальный осмотр прикуса главным врачом, анализ эстетики улыбки и обсуждение возможных вариантов коррекции.'
      },
      {
        name: 'Лечение съёмной одночелюстной пластиной',
        price: 'от 18 500 ₽',
        details: 'Снятие слепков, изготовление индивидуального аппарата в лаборатории, установка и обучение правилам активации.'
      },
      {
        name: 'Фиксация брекетов на 1 челюсть',
        price: 'от 48 000 ₽',
        details: 'Подготовка эмали, точное позиционирование и фиксация брекет-системы на один зубной ряд.'
      },
      {
        name: 'Фиксация ретейнера на 6 зубов',
        price: 'от 9 400 ₽',
        details: 'Установка несъёмной тонкой ретенционной шины с внутренней стороны зубов для сохранения достигнутого результата.'
      }
    ]
  },
  kids: {
    name: 'Детский приём',
    items: [
      {
        name: 'Лечение молочного зуба',
        price: 'от 1 800 ₽',
        details: 'Психологическая адаптация ребёнка, щадящая обработка кариозной полости и пломбирование безопасным детским материалом.'
      },
      {
        name: 'Удаление молочного зуба',
        price: 'от 1 500 ₽',
        details: 'Бережное обезболивание (включая аппликационный гель) и быстрое удаление подвижного или разрушенного молочного зуба.'
      },
      {
        name: 'Лечение пульпита молочного зуба',
        price: 'от 2 800 ₽',
        details: 'Обезболивание, аккуратное лечение воспаления с сохранением временного зуба до естественной смены на постоянный.'
      }
    ]
  }
};

const doctors = [
  {
    id: 'kuzmina',
    name: 'Кузьмина Наталия Анатольевна',
    initials: 'КН',
    photo: './img/doc-kuzmina.jpg',
    specialty: 'Ортодонтия',
    role: 'Главный врач · стоматолог-ортодонт высшей категории',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Вт 15:00–20:00 · Чт 09:30–15:00 · Сб 09:30–15:00',
    certs: 'МГМСИ (1984 г.). Сертификат «Ортодонтия» — до ноября 2030 г.',
    shortBio: 'Выпускница МГМСИ (1984 г.), врач высшей категории. Член СТАР РО, ПОО России и Врачебной палаты.',
    fullBio: 'Главный врач клиники «Финская стоматология». Окончила в 1984 г. стоматологический факультет МГМСИ. Врач стоматолог-ортодонт высшей квалификационной категории, обучает молодых специалистов, участвует в международных симпозиумах, имеет научные публикации. Действительный член СТАР Рязанской области, ПОО России и РР ОО «Врачебная палата». Сертификат по ортодонтии действителен до ноября 2030 г.'
  },
  {
    id: 'gertsovskaya',
    name: 'Герцовская Марина Владимировна',
    initials: 'ГМ',
    photo: './img/doc-gertsovskaya.jpg',
    specialty: 'Терапия',
    role: 'Стоматолог-терапевт · хирург',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Чётные 15:00–20:00 · Нечётные 09:00–15:00',
    certs: 'Минский ГМИ (1986 г.). Терапия до 04.2030 г., хирургия до 12.2027 г.',
    shortBio: 'Выпускница Минского ГМИ (1986 г.). Лечение кариеса, сложных каналов и бережная хирургия.',
    fullBio: 'Окончила в 1986 г. стоматологический факультет Минского государственного медицинского института. Опыт работы более 30 лет. Обучает молодых специалистов, применяет современные инновационные методы лечения и атравматичного удаления зубов. Действующие сертификаты: стоматология терапевтическая — до апреля 2030 г., стоматология хирургическая — до декабря 2027 г.'
  },
  {
    id: 'petrosyan',
    name: 'Петросян Оксана Викторовна',
    initials: 'ПО',
    photo: './img/doc-petrosyan.jpg',
    specialty: 'Ортопедия',
    role: 'Стоматолог-терапевт · ортопед',
    expBadge: 'СТАЖ 20+ ЛЕТ',
    shifts: 'Чётные 09:00–15:00 · Нечётные 15:00–20:00',
    certs: 'Хабаровский ГМИ (1994 г.). Терапия до 10.2028 г., ортопедия до 12.2028 г.',
    shortBio: 'Выпускница Хабаровского ГМИ (1994 г.), повышение квалификации в СПб. Терапия и протезирование.',
    fullBio: 'Окончила в 1994 г. стоматологический факультет Хабаровского государственного медицинского института, проходила повышение квалификации в Санкт-Петербурге. Проводит терапевтическую санацию и все виды ортопедического восстановления зубов. Действующие сертификаты: стоматология терапевтическая — до октября 2028 г., стоматология ортопедическая — до декабря 2028 г.'
  },
  {
    id: 'ponomarev',
    name: 'Пономарёв Евгений Олегович',
    initials: 'ПЕ',
    photo: './img/doc-ponomarev.jpg',
    specialty: 'Хирургия',
    role: 'Стоматолог-ортопед · хирург · имплантолог',
    expBadge: 'ИМПЛАНТОЛОГ',
    shifts: 'Чётные 15:00–20:00 · Нечётные 09:00–15:00 · Сб 09:30–15:00',
    certs: 'РязГМУ (2013 г.). Общая практика до 09.2029 г.',
    shortBio: 'Выпускник РязГМУ (2013 г.). Имплантация AB Dental и Alpha-Bio, лазерная хирургия, патенты и статьи.',
    fullBio: 'Окончил в 2013 г. стоматологический факультет РязГМУ. Проходил обучение по протезированию на имплантатах и применению стоматологического лазера. Автор множества научных статей (Россия, Германия, Словакия, Белоруссия, Украина) и соавтор патентов на изобретения и рацпредложений в лечебной и реабилитационной стоматологии. Сертификат по общей практике действителен до сентября 2029 г.'
  },
  {
    id: 'zakharova',
    name: 'Захарова Татьяна Николаевна',
    initials: 'ЗТ',
    photo: '',
    specialty: 'Терапия',
    role: 'Зубной врач · терапия и профилактика',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Запись по телефону регистратуры',
    certs: 'Рязанский медколледж (1994 г.). Стоматологическая помощь до 07.2029 г.',
    shortBio: 'Выпускница Рязанского медколледжа (1994 г.). Терапия, гигиена и бережный детский приём.',
    fullBio: 'Окончила в 1994 г. Рязанский медицинский колледж по специальности «стоматология». Опыт работы более 30 лет. Занимается лечением кариеса, профилактикой и профессиональной гигиеной полости рта. Сертификат «стоматологическая помощь населению» действителен до июля 2029 г.'
  }
];

const clinicalCases = [
  {
    title: 'Восстановление отсутствующего зуба имплантом AB Dental',
    doctor: 'Пономарёв Евгений Олегович · хирург-имплантолог, ортопед',
    goal: 'Восполнить дефект зубного ряда без обточки соседних здоровых зубов.',
    result: 'Двухэтапное решение: установка импланта AB Dental и фиксация коронки с восстановлением жевательной функции.',
    duration: 'По протоколу остеоинтеграции',
    warranty: 'Гарантия по договору',
    priceTag: 'от 23\u00A0000\u00A0₽ + 38\u00A0000\u00A0₽',
    beforeLabel: 'ДЕФЕКТ ЗУБНОГО РЯДА',
    afterLabel: 'ИМПЛАНТ + КОРОНКА',
    beforeSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#F5F3EE"/>
        <path d="M0 142 Q90 132 180 146 Q270 158 360 142 L360 220 L0 220 Z" fill="#EFE4DF"/>
        <path d="M40 155 L320 155" stroke="#D5A69E" stroke-width="2" stroke-dasharray="4 4"/>
        <!-- Left tooth -->
        <rect x="65" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <path d="M78 144 L83 188 M106 144 L101 188" stroke="#D0C7BC" stroke-width="6" stroke-linecap="round"/>
        <!-- Gap / bone resorption -->
        <path d="M138 140 Q180 154 222 140" fill="none" stroke="#B83A24" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="180" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#B83A24">НЕТ ОПОРЫ</text>
        <text x="180" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#7D4C45">смещение антагонистов</text>
        <!-- Right tooth -->
        <rect x="237" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <path d="M250 144 L255 188 M278 144 L273 188" stroke="#D0C7BC" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M0 140 Q180 136 360 140 L360 220 L0 220 Z" fill="#DDEBE6"/>
        <!-- Left tooth -->
        <rect x="65" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#8FB2A8" stroke-width="2"/>
        <!-- Titanium AB Dental implant -->
        <rect x="169" y="138" width="22" height="58" rx="4" fill="#0F3D36"/>
        <path d="M168 149 L192 149 M168 158 L192 158 M168 167 L192 167 M168 176 L192 176" stroke="#6AC4B3" stroke-width="2"/>
        <!-- Abutment -->
        <polygon points="168,138 192,138 187,122 173,122" fill="#467A70"/>
        <!-- Crown -->
        <rect x="149" y="72" width="62" height="68" rx="14" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2.5"/>
        <text x="180" y="109" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#0D6E5E">КОРОНКА</text>
        <!-- Right tooth -->
        <rect x="237" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#8FB2A8" stroke-width="2"/>
      </svg>`
  },
  {
    title: 'Восстановление разрушенного зуба металлокерамической коронкой',
    doctor: 'Петросян Оксана Викторовна · стоматолог-терапевт, ортопед',
    goal: 'Сохранить собственный корень зуба при значительном разрушении коронковой части.',
    result: 'Терапевтическая подготовка, точные оттиски и фиксация прочной металлокерамической коронки.',
    duration: '2–3 визита',
    warranty: 'Гарантия по договору',
    priceTag: 'от 15 000 ₽',
    beforeLabel: 'РАЗРУШЕНИЕ СТЕНОК',
    afterLabel: 'МЕТАЛЛОКЕРАМИКА',
    beforeSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#F5F3EE"/>
        <path d="M0 144 Q180 140 360 144 L360 220 L0 220 Z" fill="#EFE4DF"/>
        <path d="M135 144 L145 196 M225 144 L215 196" stroke="#D0C7BC" stroke-width="8" stroke-linecap="round"/>
        <!-- Broken crown -->
        <path d="M134 144 L138 92 L162 110 L185 88 L206 116 L226 104 L226 144 Z" fill="#EDE7DC" stroke="#B83A24" stroke-width="2"/>
        <circle cx="178" cy="118" r="14" fill="#B83A24" fill-opacity="0.18" stroke="#B83A24" stroke-dasharray="3 2"/>
        <text x="180" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#B83A24">СКОЛ БОЛЕЕ 50% ТКАНЕЙ</text>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M0 144 Q180 140 360 144 L360 220 L0 220 Z" fill="#DDEBE6"/>
        <path d="M148 144 L154 196 M212 144 L206 196" stroke="#B4C6BF" stroke-width="8" stroke-linecap="round"/>
        <!-- Metal frame inside + porcelain -->
        <rect x="132" y="72" width="96" height="72" rx="18" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2.5"/>
        <rect x="142" y="84" width="76" height="58" rx="12" fill="none" stroke="#88A9A1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="180" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0F3D36">ЦЕЛЬНАЯ КОРОНКА</text>
      </svg>`
  },
  {
    title: 'Лазерная пластика уздечки языка или губ',
    doctor: 'Пономарёв Евгений Олегович · хирург',
    goal: 'Устранить натяжение слизистой по ортодонтическим или пародонтологическим показаниям.',
    result: 'Малотравматичное воздействие стоматологическим лазером с быстрым заживлением без грубых рубцов.',
    duration: '1 визит (~20 мин)',
    warranty: 'Контрольный осмотр',
    priceTag: 'от 5 000 ₽',
    beforeLabel: 'НАТЯЖЕНИЕ ТЯЖА',
    afterLabel: 'ЛАЗЕРНАЯ КОРРЕКЦИЯ',
    beforeSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#F5F3EE"/>
        <path d="M30 85 Q180 112 330 85 L330 220 L30 220 Z" fill="#F2D7D2"/>
        <rect x="115" y="110" width="54" height="56" rx="12" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <rect x="191" y="110" width="54" height="56" rx="12" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <!-- Tight frenulum -->
        <path d="M180 44 L173 128 L187 128 Z" fill="#C95946"/>
        <text x="180" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#B83A24">КОРОТКИЙ ПЛОТНЫЙ ТЯЖ</text>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M30 92 Q180 96 330 92 L330 220 L30 220 Z" fill="#E3ECE8"/>
        <rect x="122" y="110" width="56" height="56" rx="12" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2"/>
        <rect x="182" y="110" width="56" height="56" rx="12" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2"/>
        <line x1="180" y1="30" x2="180" y2="86" stroke="#0D6E5E" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="180" cy="88" r="5" fill="#0D6E5E"/>
        <text x="180" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0D6E5E">СВОБОДНАЯ СЛИЗИСТАЯ · БЕЗ ШВОВ</text>
      </svg>`
  }
];

const faqs = [
  {
    q: 'Консультация терапевта действительно бесплатная?',
    a: 'Да, первичная консультация врача-стоматолога терапевта стоит 0 ₽. Врач проведёт осмотр, оценит состояние зубов и пломб, при необходимости назначит прицельный снимок и составит понятную смету до начала лечения. Консультация врача-ортодонта составляет 1 200 ₽.'
  },
  {
    q: 'Какая диагностика и оборудование используются в клинике?',
    a: 'Для точных прицельных снимков установлен цифровой радиовизиограф, а для щадящей коррекции уздечек, мягких тканей и отбеливания зубов применяется стоматологический лазер. Все этапы лечения и имплантации (система AB Dental) предварительно согласовываются с вами.'
  },
  {
    q: 'Как оформить налоговый вычет 13% после лечения?',
    a: 'Клиника ООО «Гиппократ» работает официально и выдаёт полный пакет документов для ФНС по статье 219 НК РФ: договор на медицинские услуги, копию лицензии и справку об оплате (Код 01 — обычное лечение, Код 02 — дорогостоящее лечение, включая имплантацию и ортопедию). Документы можно забрать у администратора.'
  },
  {
    q: 'Как вы принимаете с острой зубной болью?',
    a: 'Позвоните по телефону +7 (4912) 27-62-27 или +7 (920) 999-62-27 в рабочие часы клиники (Пн–Пт 09:00–20:00, Сб 09:00–15:00) — администратор подберёт ближайшее свободное окно в день обращения, чтобы врач мог осмотреть зуб и снять острую боль.'
  },
  {
    q: 'Где находится клиника и как к вам добраться?',
    a: 'Клиника расположена по адресу: 390005, г. Рязань, ул. Дзержинского, д. 59, корп. 3. Ориентир — остановка «Ул. Дзержинского», удобный заезд со стороны Первомайского проспекта и улицы Гагарина.'
  }
];

// ==========================================
// 2. СОСТОЯНИЕ И ИНИЦИАЛИЗАЦИЯ
// ==========================================
let currentPriceCat = 'therapy';
let currentDocFilter = 'Все';
let currentCaseIdx = 0;
let taxMode = 'standard';
let selectedSymptom = null;
let inlineChannel = 'call';
let modalChannel = 'call';
let lastFocusedBeforeModal = null;

document.addEventListener('DOMContentLoaded', () => {
  initA11y();
  updateMskSchedule();
  setInterval(updateMskSchedule, 60000);

  renderSymptoms();
  renderPrices(currentPriceCat);
  renderDoctors();
  renderCases();
  renderFaqs();
  initTaxCalculator();
  initInlineBooking();
  initBeforeAfterSlider();
  initModalGuards();
});

// ==========================================
// 3. ГОСТ Р 52872-2019 (ВЕРСИЯ ДЛЯ СЛАБОВИДЯЩИХ)
// ==========================================
const A11Y_KEY = 'finstom_a11y';
let a11yState = { font: '100', theme: 'normal', spacing: 'normal', images: 'on' };

function initA11y() {
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_KEY) || 'null');
    if (saved && typeof saved === 'object') a11yState = { ...a11yState, ...saved };
  } catch (_) {}
  applyA11y();

  document.querySelectorAll('[data-a11y-font]').forEach(btn => {
    btn.addEventListener('click', () => {
      a11yState.font = btn.getAttribute('data-a11y-font');
      saveAndApplyA11y();
    });
  });
  document.querySelectorAll('[data-a11y-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      a11yState.theme = btn.getAttribute('data-a11y-theme');
      saveAndApplyA11y();
    });
  });
  document.querySelectorAll('[data-a11y-spacing]').forEach(btn => {
    btn.addEventListener('click', () => {
      a11yState.spacing = btn.getAttribute('data-a11y-spacing');
      saveAndApplyA11y();
    });
  });
  document.querySelectorAll('[data-a11y-images]').forEach(btn => {
    btn.addEventListener('click', () => {
      a11yState.images = btn.getAttribute('data-a11y-images');
      saveAndApplyA11y();
    });
  });
}

function saveAndApplyA11y() {
  try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11yState)); } catch (_) {}
  applyA11y();
}

function applyA11y() {
  const b = document.documentElement;
  b.classList.remove('a11y-font-125', 'a11y-font-150', 'a11y-spacing-wide', 'a11y-theme-bw', 'a11y-theme-wb', 'a11y-theme-blue', 'a11y-no-images');
  if (a11yState.font === '125') b.classList.add('a11y-font-125');
  if (a11yState.font === '150') b.classList.add('a11y-font-150');
  if (a11yState.spacing === 'wide') b.classList.add('a11y-spacing-wide');
  if (a11yState.theme === 'bw') b.classList.add('a11y-theme-bw');
  if (a11yState.theme === 'wb') b.classList.add('a11y-theme-wb');
  if (a11yState.theme === 'blue') b.classList.add('a11y-theme-blue');
  if (a11yState.images === 'off') b.classList.add('a11y-no-images');

  const sync = (attr, val) => {
    document.querySelectorAll(`[${attr}]`).forEach(btn => {
      const active = btn.getAttribute(attr) === val;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };
  sync('data-a11y-font', a11yState.font);
  sync('data-a11y-theme', a11yState.theme);
  sync('data-a11y-spacing', a11yState.spacing);
  sync('data-a11y-images', a11yState.images);
}

window.toggleA11yPanel = function () {
  const panel = document.getElementById('a11y-panel');
  const btn = document.getElementById('a11y-toggle-btn');
  if (!panel || !btn) return;
  const open = panel.classList.toggle('hidden') === false;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
};

window.resetA11y = function () {
  a11yState = { font: '100', theme: 'normal', spacing: 'normal', images: 'on' };
  saveAndApplyA11y();
};

// ==========================================
// 4. ЖИВОЙ СТАТУС КЛИНИКИ ПО МОСКВЕ (UTC+3)
// ==========================================
function getMoscowNow() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 3 * 3600000);
}

function updateMskSchedule() {
  const msk = getMoscowNow();
  const day = msk.getDay(); // 0 = Sun, 1..5 = Mon..Fri, 6 = Sat
  const mins = msk.getHours() * 60 + msk.getMinutes();

  let isOpen = false;
  let closeHour = '';
  if (day >= 1 && day <= 5) {
    isOpen = mins >= 9 * 60 && mins < 20 * 60;
    closeHour = '20:00';
  } else if (day === 6) {
    isOpen = mins >= 9 * 60 && mins < 15 * 60;
    closeHour = '15:00';
  }

  const liveEl = document.getElementById('msk-live-status');
  if (liveEl) {
    if (isOpen) {
      liveEl.innerHTML = `<span class="dot dot-open"></span> Клиника открыта до ${closeHour} (МСК)`;
    } else if (day === 0) {
      liveEl.innerHTML = `<span class="dot dot-closed"></span> Воскресенье · откроемся в пн 09:00`;
    } else if (mins < 9 * 60) {
      liveEl.innerHTML = `<span class="dot dot-closed"></span> Откроемся сегодня в 09:00`;
    } else {
      liveEl.innerHTML = `<span class="dot dot-closed"></span> Закрыто · откроемся ${day === 6 ? 'в пн' : 'завтра'} в 09:00`;
    }
  }

  const subEl = document.getElementById('inline-dynamic-sub');
  if (subEl) {
    subEl.textContent = isOpen
      ? `Сейчас приём идёт (МСК). Можно позвонить администратору или выбрать удобный день в форме ниже.`
      : `Сейчас клиника не на приёме — выберите способ связи или позвоните в рабочие часы (Пн–Пт 09:00–20:00, Сб 09:00–15:00).`;
  }

  // Highlight today in hours table
  const dayIndex = day === 0 ? 7 : day; // 1..7
  document.querySelectorAll('[data-day]').forEach(el => {
    const d = Number(el.getAttribute('data-day'));
    el.classList.toggle('today-col', el.tagName === 'TH' && d === dayIndex);
    el.classList.toggle('today-cell', el.tagName === 'TD' && d === dayIndex);
  });
}

// ==========================================
// 5. МАРШРУТИЗАТОР ПО СИМПТОМАМ
// ==========================================
function renderSymptoms() {
  const wrap = document.getElementById('symptom-chips');
  if (!wrap) return;
  wrap.innerHTML = symptomsData.map(s => `
    <button type="button"
      class="chip-btn touch-target ${s.isUrgent ? 'is-urgent' : ''} ${selectedSymptom && selectedSymptom.id === s.id ? 'is-active' : ''}"
      data-symptom="${s.id}"
      aria-pressed="${selectedSymptom && selectedSymptom.id === s.id ? 'true' : 'false'}">
      ${s.isUrgent ? '⚡ ' : ''}${s.label}
    </button>
  `).join('');

  wrap.querySelectorAll('[data-symptom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-symptom');
      selectedSymptom = symptomsData.find(x => x.id === id) || null;
      renderSymptoms();
      renderSymptomResult();
    });
  });
}

function renderSymptomResult() {
  const box = document.getElementById('symptom-result');
  if (!box) return;
  if (!selectedSymptom) {
    box.innerHTML = `<p class="symptom-placeholder">Нажмите на ситуацию выше — покажем рекомендуемый маршрут приёма и актуальный диапазон цен.</p>`;
    return;
  }
  const s = selectedSymptom;
  box.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px;">
      <div>
        <div class="kicker" style="margin-bottom:4px;">${s.isUrgent ? 'Приоритетный приём' : 'Рекомендуемый маршрут'}</div>
        <h3 style="margin:0 0 6px; font-family:'Onest', sans-serif; font-size:20px; font-weight:700; color:var(--pine);">${s.title}</h3>
        <p style="margin:0 0 8px; font-size:15px; color:var(--muted);">${s.desc}</p>
        <div style="font-size:14px; font-weight:700; color:var(--accent);">${s.priceHint}</div>
      </div>
      <div class="symptom-actions">
        <button type="button" class="btn btn-primary touch-target" id="symptom-book-btn">${s.actionText}</button>
        <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target">Позвонить ${CLINIC.phoneMain}</a>
      </div>
    </div>
  `;
  const bookBtn = document.getElementById('symptom-book-btn');
  if (bookBtn) {
    bookBtn.addEventListener('click', () => openBookingModal(`${s.label}: ${s.title}`));
  }
}

// ==========================================
// 6. ПРАЙС-ЛИСТ С РАСКРЫТИЕМ ДЕТАЛЕЙ
// ==========================================
function renderPrices(catKey) {
  currentPriceCat = catKey;
  const tabsWrap = document.getElementById('price-tabs');
  const listWrap = document.getElementById('price-list');
  if (!tabsWrap || !listWrap) return;

  tabsWrap.innerHTML = Object.entries(priceCategories).map(([key, cat]) => `
    <button type="button"
      class="tab-btn touch-target ${key === catKey ? 'is-active' : ''}"
      role="tab"
      aria-selected="${key === catKey ? 'true' : 'false'}"
      data-price-cat="${key}">
      ${cat.name}
    </button>
  `).join('');

  tabsWrap.querySelectorAll('[data-price-cat]').forEach(btn => {
    btn.addEventListener('click', () => renderPrices(btn.getAttribute('data-price-cat')));
  });

  const items = priceCategories[catKey]?.items || [];
  listWrap.innerHTML = items.map((item, idx) => `
    <div class="price-row">
      <div class="price-row-main">
        <div>
          <div class="price-name">${item.name}</div>
          <button type="button" class="price-toggle" aria-expanded="false" data-pd-btn="${idx}">Что входит в цену? ▾</button>
          <div class="price-detail hidden" id="pd-${idx}">${item.details}</div>
        </div>
        <div class="price-right">
          <div class="price-val">${item.price}</div>
          <button type="button" class="btn btn-secondary" style="padding:7px 14px; font-size:13px;" data-book-item="${item.name} (${item.price})">Записаться</button>
        </div>
      </div>
    </div>
  `).join('');

  listWrap.querySelectorAll('[data-pd-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-pd-btn');
      const det = document.getElementById(`pd-${idx}`);
      if (!det) return;
      const expanded = det.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      btn.textContent = expanded ? 'Скрыть детали ▴' : 'Что входит в цену? ▾';
    });
  });

  listWrap.querySelectorAll('[data-book-item]').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-book-item')));
  });
}

// ==========================================
// 7. КАЛЬКУЛЯТОР НАЛОГОВОГО ВЫЧЕТА 13% (СТ. 219 НК РФ)
// ==========================================
function initTaxCalculator() {
  const num = document.getElementById('calc-number');
  const rng = document.getElementById('calc-amount');
  if (!num || !rng) return;

  num.addEventListener('input', () => {
    let v = Number(num.value || 0);
    if (v > 600000) v = 600000;
    rng.value = String(v);
    updateCalculator();
  });
  rng.addEventListener('input', () => {
    num.value = rng.value;
    updateCalculator();
  });
  updateCalculator();
}

window.setTaxType = function (mode) {
  taxMode = mode === 'expensive' ? 'expensive' : 'standard';
  document.querySelectorAll('[data-tax]').forEach(btn => {
    const active = btn.getAttribute('data-tax') === taxMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  updateCalculator();
};

function formatRub(n) {
  return Math.round(n).toLocaleString('ru-RU') + '\u00A0₽';
}

function updateCalculator() {
  const num = document.getElementById('calc-number');
  const taxEl = document.getElementById('calc-tax-val');
  const netEl = document.getElementById('calc-net');
  const noteEl = document.getElementById('calc-tax-note');
  if (!num || !taxEl || !netEl) return;

  const amount = Math.max(0, Number(num.value || 0));
  const limit = 150000; // Лимит социального вычета по Коду 01 с расходов с 2024 года
  const base = taxMode === 'expensive' ? amount : Math.min(amount, limit);
  const refund = base * 0.13;
  const net = Math.max(0, amount - refund);

  taxEl.textContent = formatRub(refund);
  netEl.textContent = formatRub(net);
  if (noteEl) {
    noteEl.textContent = taxMode === 'expensive'
      ? 'Код 02: вычет 13% от полной стоимости имплантации и сложного протезирования без лимита 150 000 ₽ (в пределах уплаченного НДФЛ).'
      : `Код 01: расчёт 13% от суммы в пределах годового лимита ${formatRub(limit)} (максимальный возврат 19 500 ₽).`;
  }
}

window.bookFromCalculator = function () {
  const amount = Number(document.getElementById('calc-number')?.value || 50000);
  const code = taxMode === 'expensive' ? 'Код 02 (имплантация/протезирование)' : 'Код 01 (терапия/гигиена)';
  openBookingModal(`План лечения на ~${formatRub(amount)} · справка ФНС ${code}`);
};

// ==========================================
// 8. ВРАЧИ (ФИЛЬТР И МОДАЛЬНОЕ ОКНО БИОГРАФИИ)
// ==========================================
const docFilters = ['Все', 'Терапия', 'Хирургия', 'Ортопедия', 'Ортодонтия'];

function renderDoctors() {
  const filtersWrap = document.getElementById('doctor-filters');
  const grid = document.getElementById('doctors-grid');
  if (!filtersWrap || !grid) return;

  filtersWrap.innerHTML = docFilters.map(f => `
    <button type="button"
      class="tab-btn touch-target ${currentDocFilter === f ? 'is-active' : ''}"
      data-doc-filter="${f}">
      ${f}
    </button>
  `).join('');

  filtersWrap.querySelectorAll('[data-doc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentDocFilter = btn.getAttribute('data-doc-filter');
      renderDoctors();
    });
  });

  const filtered = currentDocFilter === 'Все'
    ? doctors
    : doctors.filter(d => d.specialty === currentDocFilter);

  grid.innerHTML = filtered.map(d => `
    <article class="doc-card">
      ${d.photo
        ? `<div class="doc-head has-photo">
             <img src="${d.photo}" alt="${d.name}" class="doc-photo" loading="lazy">
             <div class="a11y-img-alt-box">${d.name} — ${d.role}</div>
             <span class="doc-exp">${d.expBadge}</span>
           </div>`
        : `<div class="doc-head">
             <div class="doc-mono" aria-hidden="true">${d.initials}</div>
             <span class="doc-exp">${d.expBadge}</span>
           </div>`
      }
      <div class="doc-body">
        <h3 class="doc-name">${d.name}</h3>
        <div class="doc-role">${d.role}</div>
        <p class="doc-bio">${d.shortBio}</p>
        <div class="doc-shifts"><strong>Смены:</strong> ${d.shifts}</div>
      </div>
      <div class="doc-foot">
        <button type="button" class="btn btn-secondary touch-target" data-doc-info="${d.id}">Подробнее</button>
        <button type="button" class="btn btn-primary touch-target" data-doc-book="${d.name}">Записаться</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-doc-info]').forEach(btn => {
    btn.addEventListener('click', () => openDoctorModal(btn.getAttribute('data-doc-info')));
  });
  grid.querySelectorAll('[data-doc-book]').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(`Приём у врача: ${btn.getAttribute('data-doc-book')}`));
  });
}

function openDoctorModal(id) {
  const d = doctors.find(x => x.id === id);
  if (!d) return;
  openModal(`
    <div style="display:flex; gap:14px; align-items:center; margin-bottom:16px; flex-wrap:wrap;">
      ${d.photo
        ? `<img src="${d.photo}" alt="${d.name}" style="width:78px; height:78px; border-radius:14px; object-fit:cover; object-position:center 20%; flex-shrink:0; border:1px solid var(--borderline);">`
        : `<div class="doc-mono" style="flex-shrink:0;" aria-hidden="true">${d.initials}</div>`
      }
      <div style="min-width:0; flex:1;">
        <span class="doc-exp" style="display:inline-block; margin-bottom:6px;">${d.expBadge}</span>
        <h2 style="margin:0; font-family:'Onest', sans-serif; font-size:21px; color:var(--pine);">${d.name}</h2>
        <div style="font-size:14px; font-weight:600; color:var(--accent);">${d.role}</div>
      </div>
    </div>
    <p style="font-size:15px; line-height:1.65; color:var(--muted); margin:0 0 12px;">${d.fullBio}</p>
    <div class="doc-shifts" style="margin-bottom:18px;">
      <div><strong>График:</strong> ${d.shifts}</div>
      <div><strong>Образование и сертификаты:</strong> ${d.certs}</div>
    </div>
    <div style="display:flex; flex-wrap:wrap; gap:10px;">
      <button type="button" class="btn btn-primary touch-target" id="modal-doc-book-btn">Записаться к врачу</button>
      <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target">Позвонить ${CLINIC.phoneMain}</a>
    </div>
  `);
  document.getElementById('modal-doc-book-btn')?.addEventListener('click', () => {
    openBookingModal(`Приём у врача: ${d.name}`);
  });
}

// ==========================================
// 9. КЛИНИЧЕСКИЕ ПРОТОКОЛЫ (СЛАЙДЕР ДО/ПОСЛЕ)
// ==========================================
function renderCases() {
  const tabsWrap = document.getElementById('case-tabs');
  if (!tabsWrap) return;

  tabsWrap.innerHTML = clinicalCases.map((c, idx) => `
    <button type="button"
      class="tab-btn touch-target ${idx === currentCaseIdx ? 'is-active' : ''}"
      data-case-idx="${idx}">
      ${c.title.split(' ').slice(0, 3).join(' ')}...
    </button>
  `).join('');

  tabsWrap.querySelectorAll('[data-case-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCaseIdx = Number(btn.getAttribute('data-case-idx'));
      renderCases();
    });
  });

  const c = clinicalCases[currentCaseIdx];
  const beforeSvg = document.getElementById('ba-before-svg');
  const afterSvg = document.getElementById('ba-after-svg');
  const beforeTag = document.getElementById('ba-before-tag');
  const afterTag = document.getElementById('ba-after-tag');
  const infoPanel = document.getElementById('case-info-panel');

  if (beforeSvg) beforeSvg.innerHTML = c.beforeSvg;
  if (afterSvg) afterSvg.innerHTML = c.afterSvg;
  if (beforeTag) beforeTag.textContent = c.beforeLabel;
  if (afterTag) afterTag.textContent = c.afterLabel;

  if (infoPanel) {
    infoPanel.innerHTML = `
      <div class="kicker" style="margin-bottom:6px;">Клинический протокол</div>
      <h3 style="margin:0 0 6px; font-family:'Onest', sans-serif; font-size:21px; font-weight:700; color:var(--pine);">${c.title}</h3>
      <div style="font-size:13px; font-weight:600; color:var(--accent); margin-bottom:14px;">${c.doctor}</div>
      <p style="margin:0 0 8px; font-size:14.5px; color:var(--muted);"><strong>Задача:</strong> ${c.goal}</p>
      <p style="margin:0 0 16px; font-size:14.5px; color:var(--muted);"><strong>Протокол:</strong> ${c.result}</p>
      <div class="case-meta-3">
        <div class="case-panel"><span class="trust-k">Срок</span><br><strong style="font-size:13.5px; color:var(--pine);">${c.duration}</strong></div>
        <div class="case-panel"><span class="trust-k">Документы</span><br><strong style="font-size:13.5px; color:var(--pine);">${c.warranty}</strong></div>
        <div class="case-panel"><span class="trust-k">Ориентир цен</span><br><strong style="font-size:13.5px; color:var(--pine);">${c.priceTag}</strong></div>
      </div>
      <div style="margin-top:16px;">
        <button type="button" class="btn btn-primary touch-target" id="case-book-btn">Обсудить похожую ситуацию</button>
      </div>
    `;
    document.getElementById('case-book-btn')?.addEventListener('click', () => {
      openBookingModal(c.title);
    });
  }
}

function initBeforeAfterSlider() {
  const slider = document.getElementById('ba-slider');
  const beforeWrap = document.getElementById('ba-before-wrap');
  const divider = document.getElementById('ba-divider');
  if (!slider || !beforeWrap || !divider) return;

  const updatePos = (val) => {
    const pct = Math.max(0, Math.min(100, Number(val)));
    beforeWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };
  slider.addEventListener('input', () => updatePos(slider.value));
  updatePos(slider.value);
}

// ==========================================
// 10. ЧАСТЫЕ ВОПРОСЫ (FAQ)
// ==========================================
function renderFaqs() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item">
      <button type="button" class="faq-btn" aria-expanded="false" data-faq-btn="${i}">
        <span>${f.q}</span>
        <span aria-hidden="true">+</span>
      </button>
      <div class="faq-ans hidden" id="faq-ans-${i}">${f.a}</div>
    </div>
  `).join('');

  list.querySelectorAll('[data-faq-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = btn.getAttribute('data-faq-btn');
      const ans = document.getElementById(`faq-ans-${i}`);
      if (!ans) return;
      const open = ans.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      const sign = btn.querySelector('span:last-child');
      if (sign) sign.textContent = open ? '−' : '+';
    });
  });
}

// ==========================================
// 11. ФОРМЫ ЗАПИСИ И МАСКА ТЕЛЕФОНА +7
// ==========================================
function formatRuPhone(digits) {
  let d = digits.replace(/\D/g, '');
  if (d.startsWith('8')) d = '7' + d.slice(1);
  if (!d.startsWith('7') && d.length > 0) d = '7' + d;
  d = d.slice(0, 11);

  if (d.length === 0) return '';
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 4) out += ') ' + d.slice(4, 7);
  if (d.length >= 7) out += '-' + d.slice(7, 9);
  if (d.length >= 9) out += '-' + d.slice(9, 11);
  return out;
}

function attachPhoneMask(input) {
  if (!input) return;
  input.addEventListener('input', () => {
    input.value = formatRuPhone(input.value);
  });
  input.addEventListener('focus', () => {
    if (!input.value) input.value = '+7 (';
  });
  input.addEventListener('blur', () => {
    if (input.value === '+7 (' || input.value === '+7') input.value = '';
  });
}

function initInlineBooking() {
  attachPhoneMask(document.getElementById('inline-phone'));

  document.querySelectorAll('.inline-ch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      inlineChannel = btn.getAttribute('data-ch') || 'call';
      document.querySelectorAll('.inline-ch-btn').forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });

  const form = document.getElementById('inline-booking-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('inline-name');
    const phoneEl = document.getElementById('inline-phone');
    const consentEl = document.getElementById('inline-consent');
    const noteEl = document.getElementById('inline-note');

    if (!validateBookingFields(nameEl, phoneEl, consentEl, 'inline')) return;

    const handoff = document.getElementById('inline-handoff');
    form.classList.add('hidden');
    if (handoff) {
      handoff.classList.remove('hidden');
      handoff.innerHTML = buildHandoffHtml({
        name: nameEl.value.trim(),
        phone: phoneEl.value.trim(),
        channel: inlineChannel,
        note: noteEl?.value.trim() || ''
      }, () => {
        handoff.classList.add('hidden');
        form.classList.remove('hidden');
        form.reset();
      });
      attachHandoffHandlers(handoff, {
        name: nameEl.value.trim(),
        phone: phoneEl.value.trim(),
        channel: inlineChannel,
        note: noteEl?.value.trim() || ''
      }, () => {
        handoff.classList.add('hidden');
        form.classList.remove('hidden');
        form.reset();
      });
    }
  });
}

function validateBookingFields(nameEl, phoneEl, consentEl, prefix) {
  let ok = true;
  const nameErr = document.getElementById(`${prefix}-name-err`);
  const phoneErr = document.getElementById(`${prefix}-phone-err`);
  const consentErr = document.getElementById(`${prefix}-consent-err`);

  const nameValid = nameEl && nameEl.value.trim().length >= 2;
  if (nameEl) nameEl.classList.toggle('is-invalid', !nameValid);
  if (nameErr) nameErr.classList.toggle('hidden', nameValid);
  if (!nameValid) ok = false;

  const digits = phoneEl ? phoneEl.value.replace(/\D/g, '') : '';
  const phoneValid = digits.length === 11;
  if (phoneEl) phoneEl.classList.toggle('is-invalid', !phoneValid);
  if (phoneErr) phoneErr.classList.toggle('hidden', phoneValid);
  if (!phoneValid) ok = false;

  const consentValid = !!(consentEl && consentEl.checked);
  if (consentErr) consentErr.classList.toggle('hidden', consentValid);
  if (!consentValid) ok = false;

  return ok;
}

function buildHandoffHtml(data) {
  const modeLabel = data.channel === 'email' ? 'Письмо на finstom@yandex.ru' : 'Звонок администратора';
  return `
    <div style="background:var(--accent-soft); border:1px solid var(--borderline); border-radius:16px; padding:22px;">
      <div class="kicker" style="margin-bottom:6px;">Заявка сформирована</div>
      <h3 style="margin:0 0 8px; font-family:'Onest', sans-serif; font-size:21px; color:var(--pine);">
        ${data.name}, данные готовы для связи с клиникой
      </h3>
      <p style="margin:0 0 14px; font-size:14px; color:var(--muted);">
        На этом демо-макете автоматическая отправка SMS/CRM ещё не подключена. Чтобы зафиксировать время приёма прямо сейчас, позвоните в регистратуру или отправьте готовое письмо администратору.
      </p>
      <div style="font-size:13.5px; color:var(--ink); background:#fff; border:1px solid var(--borderline); border-radius:10px; padding:12px 14px; margin-bottom:14px;">
        <div><strong>Телефон:</strong> ${data.phone}</div>
        <div><strong>Способ:</strong> ${modeLabel}</div>
        ${data.note ? `<div><strong>Повод:</strong> ${data.note}</div>` : ''}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <a href="${CLINIC.phoneMainHref}" class="btn btn-primary touch-target">Позвонить ${CLINIC.phoneMain}</a>
        <a href="${CLINIC.phoneMobHref}" class="btn btn-secondary touch-target">${CLINIC.phoneMob}</a>
        <button type="button" class="btn btn-secondary touch-target" data-mailto-btn>Отправить на finstom@yandex.ru</button>
        <button type="button" class="btn btn-secondary touch-target" data-ics-btn>В календарь (.ics)</button>
        <button type="button" class="link-btn" data-reset-form-btn style="margin-left:auto;">Заполнить заново</button>
      </div>
    </div>
  `;
}

function attachHandoffHandlers(root, data, onReset) {
  root.querySelector('[data-mailto-btn]')?.addEventListener('click', () => {
    const subj = encodeURIComponent(`Запись на приём — ${data.name}`);
    const body = encodeURIComponent(
      `Здравствуйте!\nПрошу записать на приём в «Финскую стоматологию».\n\nИмя: ${data.name}\nТелефон: ${data.phone}\nПовод: ${data.note || 'консультация'}\n`
    );
    window.location.href = `mailto:${CLINIC.email}?subject=${subj}&body=${body}`;
  });
  root.querySelector('[data-ics-btn]')?.addEventListener('click', () => {
    downloadCalendarReminder(data.note || 'Консультация в Финской стоматологии');
  });
  root.querySelector('[data-reset-form-btn]')?.addEventListener('click', onReset);
}

// ==========================================
// 12. МОДАЛЬНЫЕ ОКНА (ЗАПИСЬ, РЕКВИЗИТЫ, 152-ФЗ)
// ==========================================
function initModalGuards() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
      closeModal();
    }
    if (e.key === 'Tab' && overlay && !overlay.classList.contains('hidden')) {
      const dialog = document.getElementById('modal-dialog');
      if (!dialog) return;
      const focusable = dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });
}

function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  if (!overlay || !body) return;
  lastFocusedBeforeModal = document.activeElement;
  body.innerHTML = html;
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('modal-close-btn')?.focus(), 30);
}

window.closeModal = function () {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
};

window.openBookingModal = function (contextText) {
  modalChannel = 'call';
  const noteVal = contextText ? contextText : '';
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Запись в «Финскую стоматологию»</div>
    <h2 style="margin:0 0 8px; font-family:'Onest', sans-serif; font-size:24px; color:var(--pine);">Позвоните или подготовьте заявку</h2>
    <p style="margin:0 0 16px; font-size:14px; color:var(--muted);">г. Рязань, ул. Дзержинского, д. 59, корп. 3 · Пн–Пт 09:00–20:00, Сб 09:00–15:00</p>

    ${noteVal ? `<div class="ctx-badge" style="margin-bottom:14px;">Повод обращения: <strong>${noteVal}</strong></div>` : ''}

    <form id="modal-booking-form" novalidate>
      <div class="ch-grid" style="margin-bottom:12px;">
        <button type="button" class="ch-btn modal-ch-btn is-active" data-ch="call">Позвонить мне</button>
        <button type="button" class="ch-btn modal-ch-btn" data-ch="email">Написать на почту</button>
      </div>
      <div class="form-grid-2" style="margin-bottom:12px;">
        <div>
          <label class="field-lbl" for="modal-name">Ваше имя *</label>
          <input class="field-inp" id="modal-name" type="text" placeholder="Например, Анна">
          <div class="field-err hidden" id="modal-name-err">Укажите имя</div>
        </div>
        <div>
          <label class="field-lbl" for="modal-phone">Телефон *</label>
          <input class="field-inp" id="modal-phone" type="tel" placeholder="+7 (___) ___-__-__">
          <div class="field-err hidden" id="modal-phone-err">Введите номер из 11 цифр</div>
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label class="field-lbl" for="modal-note">Комментарий</label>
        <input class="field-inp" id="modal-note" type="text" value="${noteVal.replace(/"/g, '&quot;')}" placeholder="Удобное время или интересующая услуга">
      </div>
      <label class="consent-lbl" style="margin-bottom:16px;">
        <input type="checkbox" id="modal-consent" checked>
        <span>Соглашаюсь с <button type="button" class="link-btn" onclick="openPrivacyModal()">политикой конфиденциальности (152-ФЗ)</button> ООО «Гиппократ».</span>
      </label>
      <div class="field-err hidden" id="modal-consent-err" style="margin-bottom:12px;">Подтвердите согласие</div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button type="submit" class="btn btn-primary touch-target">Подготовить обращение</button>
        <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target">${CLINIC.phoneMain}</a>
      </div>
    </form>
    <div id="modal-handoff" class="hidden" style="margin-top:12px;"></div>
  `);

  attachPhoneMask(document.getElementById('modal-phone'));
  document.querySelectorAll('.modal-ch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalChannel = btn.getAttribute('data-ch') || 'call';
      document.querySelectorAll('.modal-ch-btn').forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });

  const mForm = document.getElementById('modal-booking-form');
  mForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('modal-name');
    const phoneEl = document.getElementById('modal-phone');
    const consentEl = document.getElementById('modal-consent');
    const noteEl = document.getElementById('modal-note');
    if (!validateBookingFields(nameEl, phoneEl, consentEl, 'modal')) return;

    const data = {
      name: nameEl.value.trim(),
      phone: phoneEl.value.trim(),
      channel: modalChannel,
      note: noteEl?.value.trim() || ''
    };
    const mHandoff = document.getElementById('modal-handoff');
    mForm.classList.add('hidden');
    if (mHandoff) {
      mHandoff.classList.remove('hidden');
      mHandoff.innerHTML = buildHandoffHtml(data);
      attachHandoffHandlers(mHandoff, data, () => {
        mHandoff.classList.add('hidden');
        mForm.classList.remove('hidden');
      });
    }
  });
};

window.openRequisitesModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Юридическая информация</div>
    <h2 style="margin:0 0 14px; font-family:'Onest', sans-serif; font-size:22px; color:var(--pine);">Реквизиты ООО «Гиппократ»</h2>
    <div style="font-size:14px; line-height:1.68; color:var(--muted); display:flex; flex-direction:column; gap:6px;">
      <div><strong>Клиника:</strong> «${CLINIC.brand}» (работаем с ${CLINIC.founded} года)</div>
      <div><strong>Юридический и почтовый адрес:</strong> ${CLINIC.address}</div>
      <div><strong>ИНН / КПП:</strong> ${CLINIC.inn} / ${CLINIC.kpp}</div>
      <div><strong>ОГРН:</strong> ${CLINIC.ogrn}</div>
      <div><strong>Лицензия:</strong> ${CLINIC.license}</div>
      <div><strong>Банк:</strong> ${CLINIC.bank}</div>
      <div><strong>Главный врач:</strong> ${CLINIC.chiefDoctor}</div>
      <div><strong>Исполнительный директор:</strong> ${CLINIC.director}</div>
      <div><strong>Телефоны:</strong> ${CLINIC.phoneMain}, ${CLINIC.phoneMob}, ${CLINIC.phoneSec}</div>
      <div><strong>Электронная почта:</strong> ${CLINIC.email}</div>
    </div>
  `);
};

window.openLicenseModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Министерство здравоохранения Рязанской области</div>
    <h2 style="margin:0 0 10px; font-family:'Onest', sans-serif; font-size:22px; color:var(--pine);">Лицензия № ЛО-62-01-001639</h2>
    <p style="margin:0 0 10px; font-size:14px; color:var(--muted);">
      Переоформлена приказом Минздрава Рязанской области от 05 октября 2016 г. № 1780, выдана <strong>бессрочно</strong> ООО «Гиппократ» по адресу: 390005, г. Рязань, ул. Дзержинского, д. 59, корпус 3 (нежилое помещение Н2, 1 этаж).
    </p>
    <p style="margin:0 0 12px; font-size:13.5px; color:var(--muted);">
      <strong>Лицензированные виды деятельности:</strong> терапевтическая, хирургическая, ортопедическая, детская стоматология, стоматология общей практики, ортодонтия, рентгенология, сестринское дело, косметология, организация здравоохранения и общественное здоровье, экспертиза качества медицинской помощи.
    </p>
    <div class="license-grid">
      <a href="./img/license-3.jpg" target="_blank" rel="noopener noreferrer"><img src="./img/license-3.jpg" alt="Лицензия ЛО-62-01-001639 лист 1" class="license-scan"></a>
      <a href="./img/license-1.jpg" target="_blank" rel="noopener noreferrer"><img src="./img/license-1.jpg" alt="Лицензия ЛО-62-01-001639 оборот" class="license-scan"></a>
      <a href="./img/license-2.jpg" target="_blank" rel="noopener noreferrer"><img src="./img/license-2.jpg" alt="Приложение №1 к лицензии" class="license-scan"></a>
    </div>
  `);
};

window.openSupervisoryModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Контролирующие организации</div>
    <h2 style="margin:0 0 14px; font-family:'Onest', sans-serif; font-size:22px; color:var(--pine);">Надзорные органы Рязанской области</h2>
    <div style="font-size:14px; line-height:1.65; color:var(--muted); display:flex; flex-direction:column; gap:14px;">
      <div class="case-panel">
        <strong style="color:var(--pine);">Министерство здравоохранения Рязанской области</strong><br>
        Адрес: 390006, г. Рязань, ул. Свободы, д. 32<br>
        Телефон: +7 (4912) 27-08-06
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Территориальный орган Росздравнадзора по Рязанской области</strong><br>
        Адрес: 390000, г. Рязань, Соборная пл., д. 13<br>
        Телефон: +7 (4912) 27-25-11
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Управление Роспотребнадзора по Рязанской области</strong><br>
        Адрес: 390035, г. Рязань, ул. Островского, д. 51А<br>
        Телефон: +7 (4912) 92-98-07
      </div>
    </div>
  `);
};

window.openPrivacyModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">152-ФЗ РФ</div>
    <h2 style="margin:0 0 14px; font-family:'Onest', sans-serif; font-size:22px; color:var(--pine);">Политика обработки персональных данных</h2>
    <div style="font-size:14px; line-height:1.65; color:var(--muted);">
      <p>Оператор персональных данных: <strong>${CLINIC.legal}</strong> (ИНН ${CLINIC.inn}, ОГРН ${CLINIC.ogrn}), адрес: ${CLINIC.address}.</p>
      <p>Персональные данные (имя, номер телефона, повод обращения), указываемые посетителем, используются исключительно для обратной связи и организации записи на стоматологический приём.</p>
      <p>На данном сайте не подключаются сторонние рекламные трекеры и зарубежные CDN: шрифты и медиафайлы размещены локально в рамках требований 152-ФЗ РФ.</p>
      <p>По вопросам отзыва согласия или уточнения данных обращайтесь на <a href="mailto:${CLINIC.email}" style="color:var(--accent); font-weight:600;">${CLINIC.email}</a>.</p>
    </div>
  `);
};

window.openTaxInfoModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Ст. 219 НК РФ</div>
    <h2 style="margin:0 0 14px; font-family:'Onest', sans-serif; font-size:22px; color:var(--pine);">Как получить вычет 13% за лечение</h2>
    <div style="font-size:14.5px; line-height:1.65; color:var(--muted);">
      <p><strong>1. Сохраните чеки и договор.</strong> При оплате лечения в «Финской стоматологии» вы получаете договор и кассовый чек.</p>
      <p><strong>2. Запросите справку для ФНС.</strong> Администратор подготовит справку об оплате медицинских услуг: по <strong>коду 01</strong> (обычное лечение, лимит 150 000 ₽ в год) или по <strong>коду 02</strong> (дорогостоящее лечение — имплантация и ряд ортопедических работ, без ограничения суммы).</p>
      <p><strong>3. Подайте документы.</strong> Отправьте справку в налоговую через личный кабинет ФНС России и получите возврат 13% уплаченного НДФЛ.</p>
    </div>
  `);
};

// ==========================================
// 13. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================
window.toggleMobileMenu = function () {
  const drawer = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  if (!drawer || !btn) return;
  const open = drawer.classList.toggle('hidden') === false;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
};

window.copyAddress = function (addr) {
  const text = addr || CLINIC.address;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Адрес скопирован в буфер обмена')).catch(() => showToast(text));
  } else {
    showToast(text);
  }
};

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function downloadCalendarReminder(title) {
  const dt = new Date(Date.now() + 24 * 3600000);
  const pad = n => String(n).padStart(2, '0');
  const stamp = `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T100000`;
  const end = `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T110000`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Finstom//Ryazan//RU',
    'BEGIN:VEVENT',
    `DTSTART:${stamp}`,
    `DTEND:${end}`,
    `SUMMARY:${title} (${CLINIC.brand})`,
    `LOCATION:${CLINIC.address}`,
    `DESCRIPTION:Телефон регистратуры: ${CLINIC.phoneMain}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'finskaya-stomatology-ryazan.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('Напоминание (.ics) скачано');
}
