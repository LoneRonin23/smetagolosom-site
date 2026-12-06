/* Финская стоматология (ООО «Гиппократ», Рязань) — Интерактивная логика */
'use strict';

// ==========================================
// 0. ЭКРАНИРОВАНИЕ И БЕЗОПАСНЫЕ СЛОВАРИ
// ==========================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CONSENT_VERSION = 'consent-2026-12-06';
const POLICY_VERSION = 'policy-2026-12-06';
const LEAD_ENDPOINT = './api/lead.php';

const DIRECTION_OPTIONS = {
  consultation: 'Первичная консультация',
  hygiene: 'Профгигиена',
  prosthetics: 'Протезирование и имплантация',
  kids: 'Детский приём',
  phone: 'Уточню по телефону'
};

const CALL_TIME_OPTIONS = {
  any: 'Любое (в часы работы)',
  morning: 'Утро (09:00–12:00)',
  day: 'День (12:00–16:00)',
  evening: 'Вечер (16:00–20:00)'
};

function normalizeDirectionKey(key) {
  return Object.prototype.hasOwnProperty.call(DIRECTION_OPTIONS, key) ? key : 'consultation';
}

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
  // TODO: уточнить номер реестровой записи ЕРУЛ (Л041-...) и добавить ссылку на PDF-выписку после встречи с директором
  license: 'ЛО-62-01-001639 от 05.10.2016 (бессрочная)',
  bank: 'р/с 40702810600000003884, ПАО Приовнешторгбанк, БИК 046126708, к/с 30101810500000000708 в ГРКЦ ГУ Банка России по Рязанской области',
  director: 'Селиванова Валерия Геннадьевна (по доверенности от 25.12.2015, личный приём: Чт 16:00–17:00)',
  chiefDoctor: 'Кузьмина Наталия Анатольевна (личный приём: Вт 16:00–17:00)'
};

const URGENT_BOLT_SVG =
  '<svg class="ico-inline" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
  '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>' +
  '</svg>';

const symptomsData = [
  {
    id: 'pain',
    label: 'Острая боль / отёк',
    isUrgent: true,
    directionKey: 'consultation',
    title: 'Срочный приём по острой боли',
    desc: 'Приоритетный осмотр врача-терапевта или хирурга, прицельный снимок на радиовизиографе, бережное обезболивание и снятие острого воспаления в день обращения.',
    priceHint: 'Консультация терапевта — 0 ₽ · Лечение пульпита — от 9 400 ₽',
    actionText: 'Записаться по острой боли'
  },
  {
    id: 'chip',
    label: 'Скол зуба / выпала пломба',
    isUrgent: false,
    directionKey: 'consultation',
    title: 'Восстановление зуба и лечение кариеса',
    desc: 'Проведём бесплатный осмотр, при необходимости выполним прицельный радиовизиографический снимок и восстановим анатомическую форму зуба композитной пломбой.',
    priceHint: 'Консультация — 0 ₽ · Лечение кариеса — от 4 200 ₽',
    actionText: 'Записаться на консультацию'
  },
  {
    id: 'implant',
    label: 'Нужен имплант',
    isUrgent: false,
    directionKey: 'prosthetics',
    title: 'Имплантация AB Dental и протезирование',
    desc: 'Консультация стоматолога-хирурга и ортопеда Евгения Олеговича Пономарёва: оценка состояния костной ткани, план установки импланта AB Dental и последующей коронки.',
    priceHint: 'Установка 1 импланта AB Dental — от 23 000 ₽ · Коронка на импланте — от 38 000 ₽',
    actionText: 'Записаться на консультацию'
  },
  {
    id: 'ortho',
    label: 'Исправить прикус',
    isUrgent: false,
    directionKey: 'consultation',
    title: 'Ортодонтия у главного врача с опытом 30+ лет',
    desc: 'Диагностика прикуса у Наталии Анатольевны Кузьминой: подбор съёмной ортодонтической пластины, брекет-системы и надёжного ретейнера.',
    priceHint: 'Консультация ортодонта — 1 200 ₽ · Пластина — от 18 500 ₽ · Брекеты — от 48 000 ₽',
    actionText: 'Записаться на консультацию'
  },
  {
    id: 'hygiene',
    label: 'Профгигиена и лазер',
    isUrgent: false,
    directionKey: 'hygiene',
    title: 'Профессиональная чистка и лазерное отбеливание',
    desc: 'Ультразвуковое снятие зубных отложений и полирование с оплатой строго за фактическое количество обработанных зубов, а также щадящее лазерное отбеливание.',
    priceHint: 'Ультразвук — 90 ₽/зуб · Полирование — 90 ₽/зуб · Лазерное отбеливание — от 28 000 ₽',
    actionText: 'Записаться на профгигиену'
  },
  {
    id: 'kids',
    label: 'Детский приём',
    isUrgent: false,
    directionKey: 'kids',
    title: 'Бережный детский стоматологический приём',
    desc: 'Спокойный приём и адаптация ребёнка без лишнего стресса: лечение кариеса и пульпита молочных зубов, атравматичное удаление и профилактика.',
    priceHint: 'Лечение молочного зуба — от 1 800 ₽ · Удаление — от 1 500 ₽',
    actionText: 'Записаться на детский приём'
  }
];

const priceCategories = {
  therapy: {
    name: 'Терапия и профилактика',
    defaultDirection: 'consultation',
    items: [
      {
        name: 'Консультация врача-стоматолога (терапевт)',
        price: '0 ₽',
        directionKey: 'consultation',
        details: 'Осмотр полости рта, оценка состояния зубов и пломб, составление предварительного плана лечения и понятной сметы.'
      },
      {
        name: 'Лечение кариеса',
        price: 'от 4 200 ₽',
        directionKey: 'consultation',
        details: 'Анестезия по показаниям, бережное удаление поражённых тканей, установка светоотверждаемой композитной пломбы с восстановлением прикуса.'
      },
      {
        name: 'Лечение однокорневого пульпита',
        price: 'от 9 400 ₽',
        directionKey: 'consultation',
        details: 'Обезболивание, механическая и медикаментозная обработка корневого канала, контроль длины канала и герметичное пломбирование.'
      },
      {
        name: 'Ультразвуковое снятие зубных отложений (за 1 зуб)',
        price: '90 ₽',
        directionKey: 'hygiene',
        details: 'Удаление наддесневого и поддесневого зубного камня ультразвуковым скейлером — вы платите только за обработанные зубы.'
      },
      {
        name: 'Полирование зуба (за 1 зуб)',
        price: '90 ₽',
        directionKey: 'hygiene',
        details: 'Финишное полирование эмали профессиональной пастой и щёткой для гладкости поверхности и профилактики налёта.'
      },
      {
        name: 'Лазерное отбеливание зубов',
        price: 'от 28 000 ₽',
        directionKey: 'hygiene',
        details: 'Изоляция десны, нанесение активируемого геля, воздействие стоматологическим лазером и реминерализация эмали.'
      }
    ]
  },
  surgery: {
    name: 'Хирургия и импланты',
    defaultDirection: 'prosthetics',
    items: [
      {
        name: 'Удаление зуба простое',
        price: 'от 2 800 ₽',
        directionKey: 'consultation',
        details: 'Местная анестезия, атравматичное извлечение зуба, обработка лунки и рекомендации по быстрому заживлению.'
      },
      {
        name: 'Удаление ретинированного зуба',
        price: 'от 7 000 ₽',
        directionKey: 'consultation',
        details: 'Проводниковая анестезия, бережное извлечение непрорезавшегося или сложного зуба мудрости, наложение швов и контрольный осмотр.'
      },
      {
        name: 'Лазерная пластика уздечки языка или губ',
        price: 'от 5 000 ₽',
        directionKey: 'consultation',
        details: 'Малотравматичная коррекция стоматологическим лазером — минимальная кровоточивость и быстрое восстановление слизистой.'
      },
      {
        name: 'Установка 1 импланта AB Dental',
        price: 'от 23 000 ₽',
        directionKey: 'prosthetics',
        details: 'Хирургический этап: установка дентального имплантата AB Dental под местной анестезией, установка заглушки и послеоперационный контроль.'
      },
      {
        name: 'Протезирование на базе импланта',
        price: 'от 38 000 ₽',
        directionKey: 'prosthetics',
        details: 'Ортопедический этап: снятие слепков, подбор индивидуального абатмента и изготовление коронки с точным прилеганием.'
      }
    ]
  },
  ortho: {
    name: 'Протезирование',
    defaultDirection: 'prosthetics',
    items: [
      {
        name: 'Установка 1 металлокерамической коронки',
        price: 'от 15 000 ₽',
        directionKey: 'prosthetics',
        details: 'Подготовка опорного зуба, снятие оттисков, примерка и постоянная фиксация прочной металлокерамической коронки.'
      },
      {
        name: 'Съёмный протез из импортной пластмассы',
        price: 'от 16 000 ₽',
        directionKey: 'prosthetics',
        details: 'Снятие индивидуальных слепков, определение центральной окклюзии, изготовление и припасовка съёмной конструкции.'
      },
      {
        name: 'Съёмный протез из нейлона',
        price: 'от 41 000 ₽',
        directionKey: 'prosthetics',
        details: 'Гибкий безметалловый эстетический протез: комфортная посадка без металлических кламмеров, коррекции после фиксации.'
      }
    ]
  },
  braces: {
    name: 'Ортодонтия',
    defaultDirection: 'consultation',
    items: [
      {
        name: 'Консультация врача-ортодонта',
        price: '1 200 ₽',
        directionKey: 'consultation',
        details: 'Детальный осмотр прикуса главным врачом, анализ эстетики улыбки и обсуждение возможных вариантов коррекции.'
      },
      {
        name: 'Лечение съёмной одночелюстной пластиной',
        price: 'от 18 500 ₽',
        directionKey: 'consultation',
        details: 'Снятие слепков, изготовление индивидуального аппарата в лаборатории, установка и обучение правилам активации.'
      },
      {
        name: 'Фиксация брекетов на 1 челюсть',
        price: 'от 48 000 ₽',
        directionKey: 'consultation',
        details: 'Подготовка эмали, точное позиционирование и фиксация брекет-системы на один зубной ряд.'
      },
      {
        name: 'Фиксация ретейнера на 6 зубов',
        price: 'от 9 400 ₽',
        directionKey: 'consultation',
        details: 'Установка несъёмной тонкой ретенционной шины с внутренней стороны зубов для сохранения достигнутого результата.'
      }
    ]
  },
  kids: {
    name: 'Детский приём',
    defaultDirection: 'kids',
    items: [
      {
        name: 'Лечение молочного зуба',
        price: 'от 1 800 ₽',
        directionKey: 'kids',
        details: 'Психологическая адаптация ребёнка, щадящая обработка кариозной полости и пломбирование безопасным детским материалом.'
      },
      {
        name: 'Удаление молочного зуба',
        price: 'от 1 500 ₽',
        directionKey: 'kids',
        details: 'Бережное обезболивание (включая аппликационный гель) и быстрое удаление подвижного или разрушенного молочного зуба.'
      },
      {
        name: 'Лечение пульпита молочного зуба',
        price: 'от 2 800 ₽',
        directionKey: 'kids',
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
    photo: './img/doc-kuzmina.webp',
    photoW: 748,
    photoH: 600,
    specialties: ['Ортодонтия'],
    defaultDirection: 'consultation',
    role: 'Главный врач · стоматолог-ортодонт высшей категории',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Вт 15:00–20:00 · Чт 09:30–15:00 · Сб 09:30–15:00',
    certs: 'МГМСИ (1984 г.). Аккредитация специалиста «Ортодонтия» — до ноября 2030 г.',
    shortBio: 'Выпускница МГМСИ (1984 г.), врач высшей категории. Член СТАР РО, ПОО России и Врачебной палаты.',
    fullBio: 'Главный врач клиники «Финская стоматология». Окончила в 1984 г. стоматологический факультет МГМСИ. Врач стоматолог-ортодонт высшей квалификационной категории, обучает молодых специалистов, участвует в международных симпозиумах, имеет научные публикации. Действительный член СТАР Рязанской области, ПОО России и РР ОО «Врачебная палата». Аккредитация специалиста по ортодонтии действительна до ноября 2030 г.'
  },
  {
    id: 'gertsovskaya',
    name: 'Герцовская Марина Владимировна',
    initials: 'ГМ',
    photo: './img/doc-gertsovskaya.webp',
    photoW: 800,
    photoH: 607,
    specialties: ['Терапия', 'Хирургия'],
    defaultDirection: 'consultation',
    role: 'Стоматолог-терапевт · хирург',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Чётные 15:00–20:00 · Нечётные 09:00–15:00',
    certs: 'Минский ГМИ (1986 г.). Аккредитация специалиста: терапия до 04.2030 г., хирургия до 12.2027 г.',
    shortBio: 'Выпускница Минского ГМИ (1986 г.). Лечение кариеса, сложных каналов и бережная хирургия.',
    fullBio: 'Окончила в 1986 г. стоматологический факультет Минского государственного медицинского института. Опыт работы более 30 лет. Обучает молодых специалистов, применяет современные инновационные методы лечения и атравматичного удаления зубов. Действующая аккредитация специалиста: стоматология терапевтическая — до апреля 2030 г., стоматология хирургическая — до декабря 2027 г.'
  },
  {
    id: 'petrosyan',
    name: 'Петросян Оксана Викторовна',
    initials: 'ПО',
    photo: './img/doc-petrosyan.webp',
    photoW: 800,
    photoH: 600,
    specialties: ['Терапия', 'Ортопедия'],
    defaultDirection: 'prosthetics',
    role: 'Стоматолог-терапевт · ортопед',
    expBadge: 'СТАЖ 20+ ЛЕТ',
    shifts: 'Чётные 09:00–15:00 · Нечётные 15:00–20:00',
    certs: 'Хабаровский ГМИ (1994 г.). Аккредитация специалиста: терапия до 10.2028 г., ортопедия до 12.2028 г.',
    shortBio: 'Выпускница Хабаровского ГМИ (1994 г.), повышение квалификации в СПб. Терапия и протезирование.',
    fullBio: 'Окончила в 1994 г. стоматологический факультет Хабаровского государственного медицинского института, проходила повышение квалификации в Санкт-Петербурге. Проводит терапевтическую санацию и все виды ортопедического восстановления зубов. Действующая аккредитация специалиста: стоматология терапевтическая — до октября 2028 г., стоматология ортопедическая — до декабря 2028 г.'
  },
  {
    id: 'ponomarev',
    name: 'Пономарёв Евгений Олегович',
    initials: 'ПЕ',
    photo: './img/doc-ponomarev.webp',
    photoW: 800,
    photoH: 600,
    specialties: ['Хирургия', 'Ортопедия'],
    defaultDirection: 'prosthetics',
    role: 'Стоматолог-ортопед · хирург · имплантолог',
    expBadge: 'ИМПЛАНТОЛОГ',
    shifts: 'Чётные 15:00–20:00 · Нечётные 09:00–15:00 · Сб 09:30–15:00',
    certs: 'РязГМУ (2013 г.). Аккредитация специалиста «Общая практика» — до 09.2029 г.',
    shortBio: 'Выпускник РязГМУ (2013 г.). Имплантация AB Dental и Alpha-Bio, лазерная хирургия, патенты и статьи.',
    fullBio: 'Окончил в 2013 г. стоматологический факультет РязГМУ. Проходил обучение по протезированию на имплантатах и применению стоматологического лазера. Автор множества научных статей (Россия, Германия, Словакия, Белоруссия, Украина) и соавтор патентов на изобретения и рацпредложений в лечебной и реабилитационной стоматологии. Аккредитация специалиста по общей практике действительна до сентября 2029 г.'
  },
  {
    id: 'zakharova',
    name: 'Захарова Татьяна Николаевна',
    initials: 'ЗТ',
    photo: '',
    photoW: 0,
    photoH: 0,
    specialties: ['Терапия'],
    defaultDirection: 'consultation',
    role: 'Зубной врач · терапия и профилактика',
    expBadge: 'СТАЖ 30+ ЛЕТ',
    shifts: 'Запись по телефону регистратуры',
    certs: 'Рязанский медколледж (1994 г.). Аккредитация специалиста до 07.2029 г.',
    shortBio: 'Выпускница Рязанского медколледжа (1994 г.). Терапия, гигиена и бережный детский приём.',
    fullBio: 'Окончила в 1994 г. Рязанский медицинский колледж по специальности «стоматология». Опыт работы более 30 лет. Занимается лечением кариеса, профилактикой и профессиональной гигиеной полости рта. Аккредитация специалиста по специальности «стоматологическая помощь населению» действительна до июля 2029 г.'
  }
];

const clinicalCases = [
  {
    tabTitle: 'Имплант AB Dental',
    title: 'Восстановление отсутствующего зуба имплантом AB Dental',
    doctor: 'Пономарёв Евгений Олегович · хирург-имплантолог, ортопед',
    directionKey: 'prosthetics',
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
        <rect x="65" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <path d="M78 144 L83 188 M106 144 L101 188" stroke="#D0C7BC" stroke-width="6" stroke-linecap="round"/>
        <path d="M138 140 Q180 154 222 140" fill="none" stroke="#B83A24" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="16" y="48" text-anchor="start" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#B83A24">НЕТ ОПОРЫ</text>
        <text x="16" y="63" text-anchor="start" font-family="Inter, sans-serif" font-size="9.5" fill="#7D4C45">смещение соседних зубов</text>
        <rect x="237" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#B6C0BC" stroke-width="2"/>
        <path d="M250 144 L255 188 M278 144 L273 188" stroke="#D0C7BC" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M0 140 Q180 136 360 140 L360 220 L0 220 Z" fill="#DDEBE6"/>
        <rect x="65" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#8FB2A8" stroke-width="2"/>
        <rect x="169" y="138" width="22" height="58" rx="4" fill="#0F3D36"/>
        <path d="M168 149 L192 149 M168 158 L192 158 M168 167 L192 167 M168 176 L192 176" stroke="#6AC4B3" stroke-width="2"/>
        <polygon points="168,138 192,138 187,122 173,122" fill="#467A70"/>
        <rect x="149" y="72" width="62" height="68" rx="14" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2.5"/>
        <text x="344" y="48" text-anchor="end" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#0D6E5E">КОРОНКА НА ИМПЛАНТЕ</text>
        <text x="344" y="63" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#465250">соседние зубы не обточены</text>
        <rect x="237" y="76" width="58" height="68" rx="14" fill="#FFFFFF" stroke="#8FB2A8" stroke-width="2"/>
      </svg>`
  },
  {
    tabTitle: 'Коронка (металлокерамика)',
    title: 'Восстановление разрушенного зуба металлокерамической коронкой',
    doctor: 'Петросян Оксана Викторовна · стоматолог-терапевт, ортопед',
    directionKey: 'prosthetics',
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
        <path d="M134 144 L138 92 L162 110 L185 88 L206 116 L226 104 L226 144 Z" fill="#EDE7DC" stroke="#B83A24" stroke-width="2"/>
        <circle cx="178" cy="118" r="14" fill="#B83A24" fill-opacity="0.18" stroke="#B83A24" stroke-dasharray="3 2"/>
        <text x="16" y="48" text-anchor="start" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#B83A24">СКОЛ БОЛЕЕ 50%</text>
        <text x="16" y="63" text-anchor="start" font-family="Inter, sans-serif" font-size="9.5" fill="#7D4C45">пломба не держится</text>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M0 144 Q180 140 360 144 L360 220 L0 220 Z" fill="#DDEBE6"/>
        <path d="M148 144 L154 196 M212 144 L206 196" stroke="#B4C6BF" stroke-width="8" stroke-linecap="round"/>
        <rect x="132" y="72" width="96" height="72" rx="18" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2.5"/>
        <rect x="142" y="84" width="76" height="58" rx="12" fill="none" stroke="#88A9A1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="344" y="48" text-anchor="end" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#0F3D36">ЦЕЛЬНАЯ КОРОНКА</text>
        <text x="344" y="63" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#465250">свой корень сохранён</text>
      </svg>`
  },
  {
    tabTitle: 'Лазерная пластика уздечки',
    title: 'Лазерная пластика уздечки языка или губ',
    doctor: 'Пономарёв Евгений Олегович · хирург',
    directionKey: 'consultation',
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
        <path d="M180 44 L173 128 L187 128 Z" fill="#C95946"/>
        <text x="16" y="48" text-anchor="start" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#B83A24">ПЛОТНЫЙ ТЯЖ</text>
        <text x="16" y="63" text-anchor="start" font-family="Inter, sans-serif" font-size="9.5" fill="#7D4C45">натяжение десны</text>
      </svg>`,
    afterSvg: `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true">
        <rect width="360" height="220" fill="#EDF4F2"/>
        <path d="M30 92 Q180 96 330 92 L330 220 L30 220 Z" fill="#E3ECE8"/>
        <rect x="122" y="110" width="56" height="56" rx="12" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2"/>
        <rect x="182" y="110" width="56" height="56" rx="12" fill="#FFFFFF" stroke="#0D6E5E" stroke-width="2"/>
        <line x1="180" y1="30" x2="180" y2="86" stroke="#0D6E5E" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="180" cy="88" r="5" fill="#0D6E5E"/>
        <text x="344" y="48" text-anchor="end" font-family="Onest, sans-serif" font-size="11" font-weight="700" fill="#0D6E5E">ЛАЗЕР · БЕЗ ШВОВ</text>
        <text x="344" y="63" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#465250">быстрое заживление</text>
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
let selectedSymptom = symptomsData.find(s => !s.isUrgent) || symptomsData[0];
let inlineFormStartedAt = Date.now();
let lastFocusedBeforeModal = null;

document.addEventListener('DOMContentLoaded', () => {
  initA11y();
  updateMskSchedule();
  setInterval(updateMskSchedule, 60000);

  renderSymptoms();
  renderSymptomResult();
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
  const day = msk.getDay();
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
      ? 'Сейчас приём идёт (МСК). Оставьте имя и телефон для обратного звонка или позвоните администратору.'
      : 'Сейчас клиника не на приёме — оставьте заявку на обратный звонок или позвоните в рабочие часы (Пн–Пт 09:00–20:00, Сб 09:00–15:00).';
  }

  const dayIndex = day === 0 ? 7 : day;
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
      ${s.isUrgent ? URGENT_BOLT_SVG : ''}<span>${escapeHtml(s.label)}</span>
    </button>
  `).join('');

  wrap.querySelectorAll('[data-symptom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-symptom');
      selectedSymptom = symptomsData.find(x => x.id === id) || symptomsData[1];
      renderSymptoms();
      renderSymptomResult();
    });
  });
}

function renderSymptomResult() {
  const box = document.getElementById('symptom-result');
  if (!box) return;
  const s = selectedSymptom || symptomsData[1];
  box.innerHTML = `
    <div class="symptom-layout">
      <div>
        <div class="kicker" style="margin-bottom:4px;">${s.isUrgent ? 'Приоритетный приём' : 'Рекомендуемый маршрут'}</div>
        <h3 class="symptom-title">${escapeHtml(s.title)}</h3>
        <p class="symptom-desc">${escapeHtml(s.desc)}</p>
        <div class="symptom-price">${escapeHtml(s.priceHint)}</div>
      </div>
      <div class="symptom-actions">
        <button type="button" class="btn btn-primary touch-target" id="symptom-book-btn">${escapeHtml(s.actionText)}</button>
        <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target tabular">Позвонить ${CLINIC.phoneMain}</a>
      </div>
    </div>
  `;
  const bookBtn = document.getElementById('symptom-book-btn');
  if (bookBtn) {
    bookBtn.addEventListener('click', () => openBookingModal(s.directionKey));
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
      ${escapeHtml(cat.name)}
    </button>
  `).join('');

  tabsWrap.querySelectorAll('[data-price-cat]').forEach(btn => {
    btn.addEventListener('click', () => renderPrices(btn.getAttribute('data-price-cat')));
  });

  const catObj = priceCategories[catKey];
  const items = catObj?.items || [];
  listWrap.innerHTML = items.map((item, idx) => `
    <div class="price-row">
      <div class="price-row-main">
        <div>
          <div class="price-name">${escapeHtml(item.name)}</div>
          <button type="button" class="price-toggle" aria-expanded="false" data-pd-btn="${idx}">Что входит в цену? ▾</button>
          <div class="price-detail hidden" id="pd-${idx}">${escapeHtml(item.details)}</div>
        </div>
        <div class="price-right">
          <div class="price-val">${escapeHtml(item.price)}</div>
          <button type="button" class="btn btn-secondary btn-price" data-book-dir="${normalizeDirectionKey(item.directionKey || catObj.defaultDirection)}">Записаться</button>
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

  listWrap.querySelectorAll('[data-book-dir]').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-book-dir')));
  });
}

// ==========================================
// 7. КАЛЬКУЛЯТОР НАЛОГОВОГО ВЫЧЕТА 13% (СТ. 219 НК РФ)
// ==========================================
function initTaxCalculator() {
  const num = document.getElementById('calc-number');
  const rng = document.getElementById('calc-amount');
  if (!num || !rng) return;

  const clampAmount = (raw) => {
    const val = Number(raw);
    if (!Number.isFinite(val) || val < 5000) return 5000;
    if (val > 600000) return 600000;
    return Math.round(val / 1000) * 1000;
  };

  num.addEventListener('input', () => {
    let v = Number(num.value || 0);
    if (v > 600000) {
      v = 600000;
      num.value = '600000';
    }
    if (v < 0) {
      v = 0;
      num.value = '0';
    }
    rng.value = String(Math.max(5000, Math.min(600000, v)));
    updateCalculator();
  });
  num.addEventListener('blur', () => {
    const safe = clampAmount(num.value);
    num.value = String(safe);
    rng.value = String(safe);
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

  const amount = Math.max(0, Math.min(600000, Number(num.value || 0)));
  const limit = 150000;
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
  openBookingModal(taxMode === 'expensive' ? 'prosthetics' : 'consultation');
};

// ==========================================
// 8. ВРАЧИ (ФИЛЬТР ПО МАССИВУ И МОДАЛКА)
// ==========================================
const docFilters = ['Все', 'Терапия', 'Хирургия', 'Ортопедия', 'Ортодонтия'];

function renderDoctors() {
  const filtersWrap = document.getElementById('doctor-filters');
  const grid = document.getElementById('doctors-grid');
  if (!filtersWrap || !grid) return;

  filtersWrap.innerHTML = docFilters.map(f => `
    <button type="button"
      class="tab-btn touch-target ${currentDocFilter === f ? 'is-active' : ''}"
      data-doc-filter="${f}"
      aria-pressed="${currentDocFilter === f ? 'true' : 'false'}">
      ${f}
    </button>
  `).join('');

  filtersWrap.querySelectorAll('[data-doc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentDocFilter = btn.getAttribute('data-doc-filter') || 'Все';
      renderDoctors();
    });
  });

  const filtered = currentDocFilter === 'Все'
    ? doctors
    : doctors.filter(d => Array.isArray(d.specialties) && d.specialties.includes(currentDocFilter));

  grid.innerHTML = filtered.map(d => `
    <article class="doc-card">
      ${d.photo
        ? `<div class="doc-head has-photo">
             <img src="${d.photo}" alt="${escapeHtml(d.name)}" class="doc-photo" width="${d.photoW}" height="${d.photoH}" loading="lazy">
             <div class="a11y-img-alt-box">${escapeHtml(d.name)} — ${escapeHtml(d.role)}</div>
             <span class="doc-exp">${escapeHtml(d.expBadge)}</span>
           </div>`
        : `<div class="doc-head">
             <div class="doc-mono" aria-hidden="true">${escapeHtml(d.initials)}</div>
             <span class="doc-exp">${escapeHtml(d.expBadge)}</span>
           </div>`
      }
      <div class="doc-body">
        <h3 class="doc-name">${escapeHtml(d.name)}</h3>
        <div class="doc-role">${escapeHtml(d.role)}</div>
        <p class="doc-bio">${escapeHtml(d.shortBio)}</p>
        <div class="doc-shifts"><strong>Смены:</strong> ${escapeHtml(d.shifts)}</div>
      </div>
      <div class="doc-foot">
        <button type="button" class="btn btn-secondary touch-target" data-doc-info="${d.id}">Подробнее</button>
        <button type="button" class="btn btn-primary touch-target" data-doc-dir="${normalizeDirectionKey(d.defaultDirection)}">Записаться</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-doc-info]').forEach(btn => {
    btn.addEventListener('click', () => openDoctorModal(btn.getAttribute('data-doc-info')));
  });
  grid.querySelectorAll('[data-doc-dir]').forEach(btn => {
    btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-doc-dir')));
  });
}

function openDoctorModal(id) {
  const d = doctors.find(x => x.id === id);
  if (!d) return;
  openModal(`
    <div style="display:flex; gap:14px; align-items:center; margin-bottom:16px; flex-wrap:wrap;">
      ${d.photo
        ? `<img src="${d.photo}" alt="${escapeHtml(d.name)}" class="doc-modal-photo" width="${d.photoW}" height="${d.photoH}">`
        : `<div class="doc-mono" style="flex-shrink:0;" aria-hidden="true">${escapeHtml(d.initials)}</div>`
      }
      <div style="min-width:0; flex:1;">
        <span class="doc-exp" style="display:inline-block; margin-bottom:6px;">${escapeHtml(d.expBadge)}</span>
        <h2 class="modal-title" style="margin-bottom:4px;">${escapeHtml(d.name)}</h2>
        <div class="doc-role">${escapeHtml(d.role)}</div>
      </div>
    </div>
    <p class="modal-text">${escapeHtml(d.fullBio)}</p>
    <div class="doc-shifts" style="margin-bottom:18px;">
      <div><strong>График:</strong> ${escapeHtml(d.shifts)}</div>
      <div><strong>Образование и аккредитация:</strong> ${escapeHtml(d.certs)}</div>
    </div>
    <div style="display:flex; flex-wrap:wrap; gap:10px;">
      <button type="button" class="btn btn-primary touch-target" id="modal-doc-book-btn">Записаться на приём</button>
      <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target tabular">Позвонить ${CLINIC.phoneMain}</a>
    </div>
  `);
  document.getElementById('modal-doc-book-btn')?.addEventListener('click', () => {
    openBookingModal(d.defaultDirection);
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
      role="tab"
      aria-selected="${idx === currentCaseIdx ? 'true' : 'false'}"
      data-case-idx="${idx}">
      ${escapeHtml(c.tabTitle)}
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
      <div class="kicker">Клинический протокол</div>
      <h3 class="case-title">${escapeHtml(c.title)}</h3>
      <div class="case-doc">${escapeHtml(c.doctor)}</div>
      <p class="case-text"><strong>Задача:</strong> ${escapeHtml(c.goal)}</p>
      <p class="case-text"><strong>Протокол:</strong> ${escapeHtml(c.result)}</p>
      <div class="case-meta-3">
        <div class="case-panel"><span class="trust-k">Срок</span><br><strong class="case-meta-val">${escapeHtml(c.duration)}</strong></div>
        <div class="case-panel"><span class="trust-k">Документы</span><br><strong class="case-meta-val">${escapeHtml(c.warranty)}</strong></div>
        <div class="case-panel"><span class="trust-k">Ориентир цен</span><br><strong class="case-meta-val">${escapeHtml(c.priceTag)}</strong></div>
      </div>
      <div>
        <button type="button" class="btn btn-primary touch-target" id="case-book-btn">Записаться на консультацию</button>
      </div>
    `;
    document.getElementById('case-book-btn')?.addEventListener('click', () => {
      openBookingModal(c.directionKey);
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
        <span>${escapeHtml(f.q)}</span>
        <span aria-hidden="true">+</span>
      </button>
      <div class="faq-ans hidden" id="faq-ans-${i}">${escapeHtml(f.a)}</div>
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
// 11. ФОРМЫ ЗАПИСИ, МАСКА +7 И ОТПРАВКА В /api/lead.php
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
  const phoneValid = digits.length === 11 && digits.startsWith('7');
  if (phoneEl) phoneEl.classList.toggle('is-invalid', !phoneValid);
  if (phoneErr) phoneErr.classList.toggle('hidden', phoneValid);
  if (!phoneValid) ok = false;

  const consentValid = !!(consentEl && consentEl.checked);
  if (consentErr) consentErr.classList.toggle('hidden', consentValid);
  if (!consentValid) ok = false;

  return ok;
}

function showFormStatus(el, kind, messageHtml) {
  if (!el) return;
  el.classList.remove('hidden', 'is-error', 'is-success');
  if (kind) el.classList.add(`is-${kind}`);
  el.innerHTML = messageHtml;
}

function clearFormStatus(el) {
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('is-error', 'is-success');
  el.innerHTML = '';
}

async function submitLeadRequest(payload) {
  const res = await fetch(LEAD_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  let body = null;
  try {
    body = await res.json();
  } catch (_) {}

  if (!res.ok || !body || body.ok !== true) {
    const errText = body && typeof body.error === 'string' && body.error
      ? body.error
      : `Сервер не принял заявку (код ${res.status}). Пожалуйста, позвоните в регистратуру клиники.`;
    const err = new Error(errText);
    err.status = res.status;
    throw err;
  }
  return body;
}

function buildHandoffHtml(data, serverResult) {
  const dirLabel = DIRECTION_OPTIONS[data.direction] || DIRECTION_OPTIONS.consultation;
  const timeLabel = CALL_TIME_OPTIONS[data.call_time] || CALL_TIME_OPTIONS.any;
  const leadId = serverResult?.lead_id ? escapeHtml(serverResult.lead_id) : 'принята';

  return `
    <div class="handoff-box">
      <div class="kicker" style="margin-bottom:6px;">Заявка № ${leadId} отправлена</div>
      <h3 class="modal-title" style="margin-bottom:8px;">
        ${escapeHtml(data.name)}, спасибо! Заявка передана администратору
      </h3>
      <p class="modal-text" style="margin-bottom:14px;">
        Администратор «Финской стоматологии» перезвонит вам в рабочее время для согласования точного времени визита.
      </p>
      <div class="handoff-summary">
        <div><strong>Телефон:</strong> <span class="tabular">${escapeHtml(data.phone)}</span></div>
        <div><strong>Направление:</strong> ${escapeHtml(dirLabel)}</div>
        <div><strong>Удобное время звонка:</strong> ${escapeHtml(timeLabel)}</div>
      </div>
      <div class="form-actions">
        <a href="${CLINIC.phoneMainHref}" class="btn btn-primary touch-target tabular">Позвонить ${CLINIC.phoneMain}</a>
        <button type="button" class="btn btn-secondary touch-target" data-ics-btn>В календарь (.ics)</button>
        <button type="button" class="link-btn" data-reset-form-btn style="margin-left:auto;">Новая заявка</button>
      </div>
    </div>
  `;
}

function attachHandoffHandlers(root, data, onReset) {
  root.querySelector('[data-ics-btn]')?.addEventListener('click', () => {
    const dirLabel = DIRECTION_OPTIONS[data.direction] || DIRECTION_OPTIONS.consultation;
    downloadCalendarReminder(dirLabel);
  });
  root.querySelector('[data-reset-form-btn]')?.addEventListener('click', onReset);
}

function handleLeadFormSubmit(opts) {
  const { form, nameEl, phoneEl, dirEl, timeEl, hpEl, consentEl, submitBtn, statusEl, handoffEl, prefix, startedAt, onResetExtra } = opts;
  if (!validateBookingFields(nameEl, phoneEl, consentEl, prefix)) return;

  const payload = {
    name: nameEl.value.trim(),
    phone: phoneEl.value.trim(),
    direction: normalizeDirectionKey(dirEl?.value),
    call_time: Object.prototype.hasOwnProperty.call(CALL_TIME_OPTIONS, timeEl?.value) ? timeEl.value : 'any',
    consent: true,
    consent_version: CONSENT_VERSION,
    policy_version: POLICY_VERSION,
    website: hpEl ? hpEl.value : '',
    fill_ms: Math.max(0, Date.now() - startedAt)
  };

  const origBtnText = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем заявку...';
  }
  clearFormStatus(statusEl);

  submitLeadRequest(payload)
    .then((result) => {
      form.classList.add('hidden');
      if (handoffEl) {
        handoffEl.classList.remove('hidden');
        handoffEl.innerHTML = buildHandoffHtml(payload, result);
        attachHandoffHandlers(handoffEl, payload, () => {
          handoffEl.classList.add('hidden');
          form.classList.remove('hidden');
          form.reset();
          clearFormStatus(statusEl);
          onResetExtra?.();
        });
      }
      showToast('Заявка отправлена в регистратуру');
    })
    .catch((err) => {
      showFormStatus(
        statusEl,
        'error',
        `<strong>Не удалось отправить заявку онлайн.</strong> ${escapeHtml(err.message)} ` +
        `<div style="margin-top:8px; display:flex; flex-wrap:wrap; gap:8px;">` +
        `<a href="${CLINIC.phoneMainHref}" class="btn btn-primary btn-price touch-target tabular">Позвонить ${CLINIC.phoneMain}</a>` +
        `<a href="${CLINIC.phoneMobHref}" class="btn btn-secondary btn-price touch-target tabular">${CLINIC.phoneMob}</a>` +
        `</div>`
      );
    })
    .finally(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origBtnText;
      }
    });
}

function initInlineBooking() {
  attachPhoneMask(document.getElementById('inline-phone'));
  inlineFormStartedAt = Date.now();

  const form = document.getElementById('inline-booking-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLeadFormSubmit({
      form,
      nameEl: document.getElementById('inline-name'),
      phoneEl: document.getElementById('inline-phone'),
      dirEl: document.getElementById('inline-direction'),
      timeEl: document.getElementById('inline-time'),
      hpEl: document.getElementById('inline-website'),
      consentEl: document.getElementById('inline-consent'),
      submitBtn: document.getElementById('inline-submit-btn'),
      statusEl: document.getElementById('inline-status'),
      handoffEl: document.getElementById('inline-handoff'),
      prefix: 'inline',
      startedAt: inlineFormStartedAt,
      onResetExtra: () => { inlineFormStartedAt = Date.now(); }
    });
  });
}

// ==========================================
// 12. МОДАЛЬНЫЕ ОКНА (ЗАПИСЬ, 152-ФЗ, 323-ФЗ / ПП 736)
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
      const focusable = dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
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

window.openBookingModal = function (defaultDirection) {
  const safeDir = normalizeDirectionKey(defaultDirection);
  let modalFormStartedAt = Date.now();

  const dirOptionsHtml = Object.entries(DIRECTION_OPTIONS).map(([val, label]) =>
    `<option value="${val}"${val === safeDir ? ' selected' : ''}>${escapeHtml(label)}</option>`
  ).join('');

  const timeOptionsHtml = Object.entries(CALL_TIME_OPTIONS).map(([val, label]) =>
    `<option value="${val}">${escapeHtml(label)}</option>`
  ).join('');

  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Запись в «Финскую стоматологию»</div>
    <h2 class="modal-title">Обратный звонок администратора</h2>
    <p class="modal-subtitle">г. Рязань, ул. Дзержинского, д. 59, корп. 3 · Пн–Пт 09:00–20:00, Сб 09:00–15:00</p>

    <form id="modal-booking-form" novalidate>
      <div class="hp-field" aria-hidden="true">
        <label for="modal-website">Не заполняйте это поле</label>
        <input type="text" id="modal-website" name="website" tabindex="-1" autocomplete="off">
      </div>

      <div class="form-grid-2">
        <div>
          <label class="field-lbl" for="modal-name">Ваше имя *</label>
          <input class="field-inp" id="modal-name" name="name" type="text" maxlength="60" autocomplete="name" placeholder="Например, Анна" required>
          <div class="field-err hidden" id="modal-name-err">Укажите имя (не менее 2 символов)</div>
        </div>
        <div>
          <label class="field-lbl" for="modal-phone">Телефон *</label>
          <input class="field-inp" id="modal-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required>
          <div class="field-err hidden" id="modal-phone-err">Введите номер из 11 цифр</div>
        </div>
        <div>
          <label class="field-lbl" for="modal-direction">Направление</label>
          <select class="field-inp" id="modal-direction" name="direction">${dirOptionsHtml}</select>
        </div>
        <div>
          <label class="field-lbl" for="modal-time">Удобное время звонка</label>
          <select class="field-inp" id="modal-time" name="call_time">${timeOptionsHtml}</select>
        </div>
      </div>

      <div class="consent-row">
        <input type="checkbox" id="modal-consent" name="consent" required>
        <div class="consent-text">
          <label for="modal-consent">Я даю</label>
          <button type="button" class="link-btn" onclick="openConsentModal()">Согласие на обработку персональных данных</button>
          <label for="modal-consent">и подтверждаю ознакомление с</label>
          <button type="button" class="link-btn" onclick="openPrivacyModal()">Политикой обработки ПДн</button>
          <span>ООО «Гиппократ» (152-ФЗ).</span>
        </div>
      </div>
      <div class="field-err hidden" id="modal-consent-err" style="margin-bottom:12px;">Подтвердите согласие на обработку данных</div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary touch-target" id="modal-submit-btn">Жду звонка</button>
        <a href="${CLINIC.phoneMainHref}" class="btn btn-secondary touch-target tabular">${CLINIC.phoneMain}</a>
      </div>
      <div id="modal-status" class="form-status hidden" role="status" aria-live="polite"></div>
    </form>
    <div id="modal-handoff" class="hidden" style="margin-top:12px;"></div>
  `);

  attachPhoneMask(document.getElementById('modal-phone'));

  const mForm = document.getElementById('modal-booking-form');
  mForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLeadFormSubmit({
      form: mForm,
      nameEl: document.getElementById('modal-name'),
      phoneEl: document.getElementById('modal-phone'),
      dirEl: document.getElementById('modal-direction'),
      timeEl: document.getElementById('modal-time'),
      hpEl: document.getElementById('modal-website'),
      consentEl: document.getElementById('modal-consent'),
      submitBtn: document.getElementById('modal-submit-btn'),
      statusEl: document.getElementById('modal-status'),
      handoffEl: document.getElementById('modal-handoff'),
      prefix: 'modal',
      startedAt: modalFormStartedAt,
      onResetExtra: () => { modalFormStartedAt = Date.now(); }
    });
  });
};

window.openRequisitesModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Юридическая информация</div>
    <h2 class="modal-title">Реквизиты ООО «Гиппократ»</h2>
    <div class="modal-list">
      <div><strong>Клиника:</strong> «${CLINIC.brand}» (работаем с ${CLINIC.founded} года)</div>
      <div><strong>Юридический и почтовый адрес:</strong> ${CLINIC.address}</div>
      <div><strong>ИНН / КПП:</strong> <span class="tabular">${CLINIC.inn} / ${CLINIC.kpp}</span></div>
      <div><strong>ОГРН:</strong> <span class="tabular">${CLINIC.ogrn}</span></div>
      <div><strong>Лицензия:</strong> ${CLINIC.license}</div>
      <div><strong>Банк:</strong> ${CLINIC.bank}</div>
      <div><strong>Главный врач:</strong> ${CLINIC.chiefDoctor}</div>
      <div><strong>Исполнительный директор:</strong> ${CLINIC.director}</div>
      <div><strong>Телефоны:</strong> <span class="tabular">${CLINIC.phoneMain}, ${CLINIC.phoneMob}, ${CLINIC.phoneSec}</span></div>
      <div><strong>Электронная почта:</strong> ${CLINIC.email}</div>
    </div>
  `);
};

window.openLicenseModal = function () {
  // TODO: добавить актуальный номер реестровой записи ЕРУЛ (Л041-...) и ссылку на PDF-выписку после встречи с директором
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Министерство здравоохранения Рязанской области</div>
    <h2 class="modal-title">Лицензия № ЛО-62-01-001639</h2>
    <p class="modal-text">
      Переоформлена приказом Минздрава Рязанской области от 05 октября 2016 г. № 1780, выдана <strong>бессрочно</strong> ООО «Гиппократ» по адресу: 390005, г. Рязань, ул. Дзержинского, д. 59, корпус 3 (нежилое помещение Н2, 1 этаж).
    </p>
    <p class="modal-text">
      <strong>Лицензированные виды деятельности:</strong> терапевтическая, хирургическая, ортопедическая, детская стоматология, стоматология общей практики, ортодонтия, рентгенология, сестринское дело, косметология, организация здравоохранения и общественное здоровье, экспертиза качества медицинской помощи.
    </p>
    <div class="license-grid">
      <a href="./img/license-3.webp" target="_blank" rel="noopener noreferrer"><img src="./img/license-3.webp" alt="Лицензия ЛО-62-01-001639 лист 1" class="license-scan" width="1133" height="1611" loading="lazy"></a>
      <a href="./img/license-1.webp" target="_blank" rel="noopener noreferrer"><img src="./img/license-1.webp" alt="Лицензия ЛО-62-01-001639 оборот" class="license-scan" width="1135" height="1626" loading="lazy"></a>
      <a href="./img/license-2.webp" target="_blank" rel="noopener noreferrer"><img src="./img/license-2.webp" alt="Приложение №1 к лицензии" class="license-scan" width="1113" height="1613" loading="lazy"></a>
    </div>
  `);
};

window.openSupervisoryModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Контролирующие организации</div>
    <h2 class="modal-title">Надзорные органы Рязанской области</h2>
    <div class="modal-list">
      <div class="case-panel">
        <strong style="color:var(--pine);">Министерство здравоохранения Рязанской области</strong><br>
        Адрес: 390006, г. Рязань, ул. Свободы, д. 32<br>
        Телефон: <span class="tabular">+7 (4912) 27-08-06</span><br>
        Официальный сайт: <a href="https://minzdrav.ryazan.gov.ru/" target="_blank" rel="noopener noreferrer" class="hours-link">minzdrav.ryazan.gov.ru ↗</a>
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Территориальный орган Росздравнадзора по Рязанской области</strong><br>
        Адрес: 390000, г. Рязань, Соборная пл., д. 13<br>
        Телефон: <span class="tabular">+7 (4912) 27-25-11</span><br>
        Официальный сайт: <a href="https://62reg.roszdravnadzor.gov.ru/" target="_blank" rel="noopener noreferrer" class="hours-link">62reg.roszdravnadzor.gov.ru ↗</a>
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Управление Роспотребнадзора по Рязанской области</strong><br>
        Адрес: 390035, г. Рязань, ул. Островского, д. 51А<br>
        Телефон: <span class="tabular">+7 (4912) 92-98-07</span><br>
        Официальный сайт: <a href="https://62.rospotrebnadzor.ru/" target="_blank" rel="noopener noreferrer" class="hours-link">62.rospotrebnadzor.ru ↗</a>
      </div>
    </div>
  `);
};

window.openPatientDocsModal = function () {
  // TODO: сверить тексты «Правил предоставления платных медуслуг» и «Правил поведения пациентов» с редакцией, утверждённой в ООО «Гиппократ»
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Федеральный закон № 323-ФЗ · ПП РФ № 736</div>
    <h2 class="modal-title">Документы и информация для пациентов</h2>
    <div class="modal-list">
      <div class="case-panel">
        <strong style="color:var(--pine);">Официальные государственные порталы</strong><br>
        Рубрикатор клинических рекомендаций Минздрава РФ: <a href="https://cr.minzdrav.gov.ru/" target="_blank" rel="noopener noreferrer" class="hours-link">cr.minzdrav.gov.ru ↗</a><br>
        Официальный интернет-портал правовой информации: <a href="https://pravo.gov.ru/" target="_blank" rel="noopener noreferrer" class="hours-link">pravo.gov.ru ↗</a>
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Правила предоставления платных медицинских услуг (ПП РФ № 736)</strong><br>
        Платные медицинские услуги оказываются ООО «Гиппократ» в соответствии с Постановлением Правительства РФ от 11.05.2023 № 736 на основании письменного договора, информированного добровольного согласия пациента на медицинское вмешательство и согласованного плана лечения с указанием объёма и стоимости этапов. До заключения договора пациент уведомляется о бесплатном получении медицинской помощи в рамках программы государственных гарантий в медицинских организациях, участвующих в системе ОМС (ООО «Гиппократ» в системе ОМС не участвует).
      </div>
      <div class="case-panel">
        <strong style="color:var(--pine);">Правила поведения пациентов в клинике</strong><br>
        1. Первичный приём и оформление карты проводятся при предъявлении документа, удостоверяющего личность (паспорт, для детей — свидетельство о рождении и паспорт законного представителя).<br>
        2. При невозможности прийти на приём просьба заранее предупредить регистратуру по телефону +7 (4912) 27-62-27.<br>
        3. Пациентам следует соблюдать санитарно-гигиенический режим, уважительно относиться к медицинскому персоналу и другим посетителям, а также выполнять врачебные рекомендации после вмешательства.
      </div>
    </div>
  `);
};

window.openConsentModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Ст. 9 Федерального закона № 152-ФЗ · ${CONSENT_VERSION}</div>
    <h2 class="modal-title">Согласие на обработку персональных данных</h2>
    <div class="modal-list">
      <p class="modal-text" style="margin:0;">
        Оставляя заявку на сайте клиники «Финская стоматология», пользователь свободно, своей волей и в своём интересе даёт конкретное, информированное и сознательное согласие оператору <strong>${CLINIC.legal}</strong> (ИНН ${CLINIC.inn}, ОГРН ${CLINIC.ogrn}, адрес: ${CLINIC.address}) на обработку следующих персональных данных:
      </p>
      <div><strong>1. Перечень данных:</strong> имя и контактный номер телефона (а также выбранные в форме нейтральное направление обращения и удобное время звонка). Сведения о состоянии здоровья (ст. 10 152-ФЗ) на сайте не запрашиваются и не обрабатываются.</div>
      <div><strong>2. Цель обработки:</strong> осуществление обратного звонка администратора регистратуры для согласования даты и времени записи на приём в клинику.</div>
      <div><strong>3. Способы обработки:</strong> сбор, запись, систематизация, хранение, передача в почтовый ящик регистратуры клиники, использование, удаление/уничтожение с использованием средств автоматизации и без них.</div>
      <div><strong>4. Срок действия согласия:</strong> 1 (один) год с момента отправки заявки либо до момента отзыва согласия субъектом персональных данных — в зависимости от того, что наступит раньше.</div>
      <div><strong>5. Порядок отзыва:</strong> согласие может быть отозвано в любой момент путём направления письменного заявления на адрес ${CLINIC.address} или по электронной почте <a href="mailto:${CLINIC.email}" class="hours-link">${CLINIC.email}</a> с темой «Отзыв согласия на обработку ПДн».</div>
    </div>
  `);
};

window.openPrivacyModal = function () {
  // TODO: при финальной публикации на домене finstom.ru сверить редакцию Политики ПДн с директором ООО «Гиппократ»
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">152-ФЗ РФ · ${POLICY_VERSION}</div>
    <h2 class="modal-title">Политика обработки персональных данных</h2>
    <div class="modal-list">
      <div><strong>1. Оператор:</strong> ${CLINIC.legal} (ИНН ${CLINIC.inn}, КПП ${CLINIC.kpp}, ОГРН ${CLINIC.ogrn}), место нахождения: ${CLINIC.address}, email: <a href="mailto:${CLINIC.email}" class="hours-link">${CLINIC.email}</a>.</div>
      <div><strong>2. Правовые основания:</strong> Федеральный закон от 27.07.2006 № 152-ФЗ «О персональных данных», ст. 9 (согласие субъекта ПДн) и Федеральный закон № 323-ФЗ.</div>
      <div><strong>3. Состав и цели обработки:</strong> на сайте собираются исключительно имя и номер телефона (вместе с нейтральным выбором направления и удобного времени звонка) с единственной целью — обратный звонок для записи на приём. Специальные категории ПДн и сведения о состоянии здоровья (ст. 10 152-ФЗ) через сайт не собираются.</div>
      <div><strong>4. Локализация и отсутствие сторонних трекеров:</strong> шрифты, изображения и скрипты размещены локально на российском сервере. На сайте отсутствуют сторонние рекламные трекеры, счётчики и зарубежные CDN.</div>
      <div><strong>5. Сроки и защита:</strong> факт предоставления согласия фиксируется в журнале сервера (дата/время, IP-адрес, версия согласия и политики). Доступ к заявкам и журналу ограничен. По достижении цели записи либо по истечении срока хранения (1 год) и при отзыве согласия данные уничтожаются.</div>
      <div><strong>6. Права субъекта ПДн:</strong> пользователь вправе запросить уточнение, блокирование или удаление своих данных, обратившись на <a href="mailto:${CLINIC.email}" class="hours-link">${CLINIC.email}</a> или по адресу ${CLINIC.address}.</div>
    </div>
  `);
};

window.openTaxInfoModal = function () {
  openModal(`
    <div class="kicker" style="margin-bottom:6px;">Ст. 219 НК РФ</div>
    <h2 class="modal-title">Как получить вычет 13% за лечение</h2>
    <div class="modal-list">
      <p class="modal-text" style="margin:0;"><strong>1. Сохраните чеки и договор.</strong> При оплате лечения в «Финской стоматологии» вы получаете договор и кассовый чек.</p>
      <p class="modal-text" style="margin:0;"><strong>2. Запросите справку для ФНС.</strong> Администратор подготовит справку об оплате медицинских услуг: по <strong>коду 01</strong> (обычное лечение, лимит 150 000 ₽ в год) или по <strong>коду 02</strong> (дорогостоящее лечение — имплантация и ряд ортопедических работ, без ограничения суммы).</p>
      <p class="modal-text" style="margin:0;"><strong>3. Подайте документы.</strong> Отправьте справку в налоговую через личный кабинет ФНС России и получите возврат 13% уплаченного НДФЛ.</p>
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
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = 'finskaya-stomatology-ryazan.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  showToast('Напоминание (.ics) скачано');
}
