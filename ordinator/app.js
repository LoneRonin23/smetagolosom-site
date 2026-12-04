/* Ординатор · ВКК — презентация для клиник (на основе проверенных стресс-тестов) */
'use strict';

// ==========================================
// 1. РЕАЛЬНЫЕ ТЕСТОВЫЕ КАРТЫ И РАЗБОР
// ==========================================
const DEMO_CASES = [
  {
    id: 'surgery-combo',
    tabLabel: 'Хирургия: 38+37 полотном',
    title: 'Удаление 38 и 37 зубов — слитный дневник с неполной анестезией',
    rawText: 'Прием хирурга. Жал: ноющ боль в обл 38,37. КТ смотрел: корни 38 дистопиров., близко к н/ч каналу, 37 - разруш коронк части, периапик очаг. Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37. Анамнез: аллерг. отрицает, ГБ и СД нет. ИДС подп. Под проводн. анестезией Ультракаином удалены 38 и 37 атравм, лунки кюретир., гемостаз альвостазом, швы викрил 4-0. Назн: найз при болях, полоскания мирамистином. Рекомендации даны устно. Явка 10.12 снятие швов.',
    stats: { ok: 3, warn: 3, miss: 1 },
    items: [
      { name: '1. Диагноз с кодом МКБ-10', status: 'ok', label: 'ОК', quote: 'Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37.', comment: 'Оба зуба и коды МКБ-10 указаны.' },
      { name: '2. Описание рентгена / КТ до вмешательства', status: 'ok', label: 'ОК', quote: 'КТ смотрел: корни 38 дистопиров., близко к н/ч каналу, 37 - разруш коронк части', comment: 'Описание положения корней и очага есть.' },
      { name: '3. Аллергоанамнез и хроника', status: 'ok', label: 'ОК', quote: 'Анамнез: аллерг. отрицает, ГБ и СД нет.', comment: 'Явное отрицание аллергии и хроники зафиксировано.' },
      { name: '4. Полный протокол анестезии', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Под проводн. анестезией Ультракаином', comment: 'Есть вид и препарат, но забыты концентрация (%) и объём (мл).' },
      { name: '5. Отдельное ИДС на анестезию и вмешательство', status: 'warn', label: 'ЧАСТИЧНО', quote: 'ИДС подп.', comment: 'Упомянуто одно ИДС, не выделено отдельное ИДС на местную анестезию.' },
      { name: '6. Ход вмешательства и дозировки назначений', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Назн: найз при болях, полоскания мирамистином.', comment: 'Препараты указаны, но нет точной дозировки (мг), кратности и длительности курса.' },
      { name: '7. Письменные рекомендации и подпись пациента', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Рекомендации даны устно.', comment: 'Устная рекомендация без письменной памятки и подписи об ознакомлении — риск при претензии.' }
    ]
  },
  {
    id: 'endo-abbr',
    tabLabel: 'Терапия: пульпит + кариес',
    title: 'Лечение 16 и 15 зубов — врачебные сокращения без ИДС и снимка ДО',
    rawText: 'Жал: боль от гор. 16з. Об: 16 глубокая кар. полость, перкус +/-, 15 медиально кариес дентина. К04.0, К02.1. Анест. Скандонест 3% 1.8мл. 16 экстирп. пульпы, 3 канала пройд., расш., мед.обр. NaOCl 3%, пломб. гуттаперчей + АН+, вр.пломба. 15 преп., пломба Estelite. Рентген-контроль каналов ОК. Явка через 5дн.',
    stats: { ok: 2, warn: 2, miss: 6 },
    items: [
      { name: '1. Диагноз с кодом МКБ-10', status: 'ok', label: 'ОК', quote: 'К04.0, К02.1.', comment: 'Коды МКБ-10 присутствуют для обоих зубов.' },
      { name: '2. Описание рентгена ДО вмешательства', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Рентген-контроль каналов ОК.', comment: 'Указан только контроль пломбировки, но нет описания исходного снимка ДО лечения.' },
      { name: '3. Аллергоанамнез и сопутствующие болезни', status: 'miss', label: 'ПРОПУЩЕНО', quote: '(цитата в карте не найдена)', comment: 'Врач не зафиксировал ни аллергии, ни их отрицание.' },
      { name: '4. Буквальный вид анестезии', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Анест. Скандонест 3% 1.8мл.', comment: 'Препарат, 3% и 1.8 мл есть, но не указан способ (инфильтрационная / проводниковая).' },
      { name: '5. ИДС на лечение и ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: '(цитата в карте не найдена)', comment: 'Отметки о подписанных информированных согласиях отсутствуют.' },
      { name: '6. Письменные рекомендации и подпись пациента', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Явка через 5дн.', comment: 'Нет памятки по режиму/симптомам и подписи пациента.' }
    ]
  },
  {
    id: 'clean-control',
    tabLabel: 'Образцовая карта (контроль)',
    title: 'Полная хирургическая карта — проверка на ложные придирки (10/10 ОК)',
    rawText: 'Пац. Петрова А.И., 56л. Дз: K04.6 Периапикальный абсцесс 46 зуба. КЛКТ от 03.12: на дистальном корне 46 очаг деструкции 6х5 мм, до нижнечелюстного канала 3.5 мм. Анамнез: СД 2 типа компенсированный (метформин 1000 мг), аллергий на лекарства не отмечает. Оформлены и подписаны отдельные ИДС на удаление зуба и на местную анестезию. Проводниковая + инфильтрационная анестезия Артикаин Инибса 4% 1:100000 3.4 мл. Удаление 46 с разъединением корней, кюретаж, швы кетгут 4-0. Назн: Ципрофлоксацин 500 мг 2р/сут 5 дней, Нимесил 100 мг 1-2р/сут 3 дня. Письменные рекомендации (холод, щадящая диета, запрет полосканий 24ч, красные флаги) выданы на руки, подпись пациентки в карте имеется.',
    stats: { ok: 10, warn: 0, miss: 0 },
    items: [
      { name: '1. Диагноз МКБ-10 (K04.6) и зуб 46', status: 'ok', label: 'ОК', quote: 'Дз: K04.6 Периапикальный абсцесс 46 зуба.', comment: 'Найдено точное соответствие.' },
      { name: '2. Описание КЛКТ до удаления', status: 'ok', label: 'ОК', quote: 'на дистальном корне 46 очаг деструкции 6х5 мм, до нижнечелюстного канала 3.5 мм.', comment: 'Размеры очага и дистанция до канала указаны.' },
      { name: '3. Аллергоанамнез и хроника', status: 'ok', label: 'ОК', quote: 'СД 2 типа компенсированный (метформин 1000 мг), аллергий на лекарства не отмечает.', comment: 'Зафиксированы оба фактора.' },
      { name: '4. Анестезия: вид + препарат + % + мл', status: 'ok', label: 'ОК', quote: 'Проводниковая + инфильтрационная анестезия Артикаин Инибса 4% 1:100000 3.4 мл.', comment: 'Полный протокол без пропусков.' },
      { name: '5. Оба отдельных ИДС', status: 'ok', label: 'ОК', quote: 'Оформлены и подписаны отдельные ИДС на удаление зуба и на местную анестезию.', comment: 'Отмечены оба согласия.' },
      { name: '6. Назначения с дозами и подпись памятки', status: 'ok', label: 'ОК', quote: 'Ципрофлоксацин 500 мг 2р/сут 5 дней... подпись пациентки в карте имеется.', comment: 'Дозировки, сроки и подпись подтверждены.' }
    ]
  }
];

const CHECKLIST_10 = [
  'Код диагноза по МКБ-10 и номер каждого зуба (включая комбинированные визиты).',
  'Описание рентгена / КЛКТ / визиограммы ДО начала вмешательства.',
  'Аллергоанамнез и непереносимость анестетиков (в том числе явное отрицание).',
  'Сопутствующие и хронические заболевания (СД, ГБ, приём антикоагулянтов и др.).',
  'Буквальный способ обезболивания (инфильтрационная / проводниковая / аппликационная).',
  'Препарат анестетика, концентрация (%) и точный объём (мл).',
  'Оформление ИДС на основное медицинское вмешательство.',
  'Отдельное ИДС на проведение местной анестезии.',
  'Назначения на дом с точной дозировкой, кратностью и длительностью курса.',
  'Выдача письменных рекомендаций и подпись пациента об ознакомлении.'
];

let currentCaseId = DEMO_CASES[0].id;
let hwMode = 'cpu'; // 'cpu' (26.3s) or 'mac' (~6s)

document.addEventListener('DOMContentLoaded', () => {
  renderDemoTabs();
  renderDemoCase(currentCaseId);
  renderChecklist();
  initCalc();
  initPilotForm();
});

// ==========================================
// 2. ИНТЕРАКТИВНЫЙ РАЗБОР КАРТ
// ==========================================
function renderDemoTabs() {
  const wrap = document.getElementById('demo-tabs');
  if (!wrap) return;
  wrap.innerHTML = DEMO_CASES.map(c => `
    <button type="button"
      class="tab-btn touch-target ${c.id === currentCaseId ? 'is-active' : ''}"
      data-case="${c.id}">
      ${c.tabLabel}
    </button>
  `).join('');

  wrap.querySelectorAll('[data-case]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCaseId = btn.getAttribute('data-case');
      renderDemoTabs();
      renderDemoCase(currentCaseId);
    });
  });
}

function renderDemoCase(id) {
  const c = DEMO_CASES.find(x => x.id === id) || DEMO_CASES[0];
  const rawEl = document.getElementById('demo-raw-text');
  const titleEl = document.getElementById('demo-case-title');
  const sumEl = document.getElementById('demo-summary-pills');
  const listEl = document.getElementById('demo-audit-list');

  if (titleEl) titleEl.textContent = c.title;
  if (rawEl) rawEl.textContent = c.rawText;

  if (sumEl) {
    sumEl.innerHTML = `
      <span class="badge badge-ok">ОК: ${c.stats.ok}</span>
      ${c.stats.warn ? `<span class="badge badge-warn">ЧАСТИЧНО: ${c.stats.warn}</span>` : ''}
      ${c.stats.miss ? `<span class="badge badge-miss">ПРОПУЩЕНО: ${c.stats.miss}</span>` : ''}
    `;
  }

  if (listEl) {
    listEl.innerHTML = c.items.map(item => `
      <div class="audit-item st-${item.status}">
        <div class="audit-item-top">
          <span class="audit-criterion">${item.name}</span>
          <span class="badge badge-${item.status}">${item.label}</span>
        </div>
        <div class="audit-quote">${item.quote}</div>
        <div class="audit-comment">${item.comment}</div>
      </div>
    `).join('');
  }
}

// ==========================================
// 3. ЧЕК-ЛИСТ 10 ПУНКТОВ
// ==========================================
function renderChecklist() {
  const grid = document.getElementById('checklist-grid');
  if (!grid) return;
  grid.innerHTML = CHECKLIST_10.map((txt, i) => `
    <div class="chk-card">
      <span class="chk-num">${i + 1}</span>
      <span style="font-size:0.88rem; color:var(--ink);">${txt}</span>
    </div>
  `).join('');
}

// ==========================================
// 4. КАЛЬКУЛЯТОР СКОРОСТИ СМЕНЫ
// ==========================================
function initCalc() {
  const slider = document.getElementById('cards-range');
  if (!slider) return;
  slider.addEventListener('input', updateCalc);
  document.querySelectorAll('[data-hw]').forEach(btn => {
    btn.addEventListener('click', () => {
      hwMode = btn.getAttribute('data-hw') || 'cpu';
      document.querySelectorAll('[data-hw]').forEach(b => b.classList.toggle('is-active', b === btn));
      updateCalc();
    });
  });
  updateCalc();
}

function updateCalc() {
  const slider = document.getElementById('cards-range');
  const cards = Number(slider?.value || 50);
  const cardsLabel = document.getElementById('cards-val');
  const timeEl = document.getElementById('calc-batch-time');
  const manualEl = document.getElementById('calc-manual-hours');
  const doctorsEl = document.getElementById('calc-doctors-mins');

  if (cardsLabel) cardsLabel.textContent = `${cards}\u00A0карт`;

  const minSecPerCard = hwMode === 'cpu' ? 30 : 6;
  const maxSecPerCard = hwMode === 'cpu' ? 60 : 15;
  const minMin = Math.max(1, Math.round((cards * minSecPerCard) / 60));
  const maxMin = Math.max(minMin + 1, Math.round((cards * maxSecPerCard) / 60));
  if (timeEl) {
    if (maxMin >= 90) {
      const h1 = (minMin / 60).toFixed(1).replace('.0', '');
      const h2 = (maxMin / 60).toFixed(1).replace('.0', '');
      timeEl.textContent = `~${h1}–${h2}\u00A0ч ночью`;
    } else {
      timeEl.textContent = hwMode === 'cpu' ? `~${minMin}–${maxMin}\u00A0мин ночью` : `~${minMin}–${maxMin}\u00A0мин в фоне`;
    }
  }

  // Ручная вычитка карты заведующим ~5 мин
  const manualHours = ((cards * 5) / 60).toFixed(1).replace('.0', '');
  if (manualEl) manualEl.textContent = `~${manualHours}\u00A0ч/смену`;
  if (doctorsEl) doctorsEl.textContent = '0\u00A0мин';
}

// ==========================================
// 5. ФОРМА ЗАЯВКИ НА ПИЛОТ + МАСКА +7
// ==========================================
function formatRuPhone(digits) {
  let d = digits.replace(/\D/g, '');
  if (d.startsWith('8')) d = '7' + d.slice(1);
  if (!d.startsWith('7') && d.length > 0) d = '7' + d;
  d = d.slice(0, 11);
  if (!d) return '';
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 4) out += ') ' + d.slice(4, 7);
  if (d.length >= 7) out += '-' + d.slice(7, 9);
  if (d.length >= 9) out += '-' + d.slice(9, 11);
  return out;
}

function initPilotForm() {
  const phoneEl = document.getElementById('pilot-phone');
  if (phoneEl) {
    phoneEl.addEventListener('input', () => { phoneEl.value = formatRuPhone(phoneEl.value); });
    phoneEl.addEventListener('focus', () => { if (!phoneEl.value) phoneEl.value = '+7 ('; });
    phoneEl.addEventListener('blur', () => { if (phoneEl.value === '+7 (' || phoneEl.value === '+7') phoneEl.value = ''; });
  }

  const form = document.getElementById('pilot-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('pilot-name');
    const clinicEl = document.getElementById('pilot-clinic');
    const consentEl = document.getElementById('pilot-consent');

    const nameOk = nameEl && nameEl.value.trim().length >= 2;
    const phoneDigits = phoneEl ? phoneEl.value.replace(/\D/g, '') : '';
    const phoneOk = phoneDigits.length === 11;
    const consentOk = !!(consentEl && consentEl.checked);

    nameEl?.classList.toggle('is-invalid', !nameOk);
    phoneEl?.classList.toggle('is-invalid', !phoneOk);
    document.getElementById('pilot-name-err')?.classList.toggle('hidden', nameOk);
    document.getElementById('pilot-phone-err')?.classList.toggle('hidden', phoneOk);
    document.getElementById('pilot-consent-err')?.classList.toggle('hidden', consentOk);

    if (!nameOk || !phoneOk || !consentOk) return;

    const name = nameEl.value.trim();
    const clinic = clinicEl?.value.trim() || 'Клиника / сеть клиник';
    const phone = phoneEl.value.trim();
    const msgText = `Здравствуйте! Хотим обсудить 2-недельный пилот «Ординатор · ВКК».\nИмя: ${name}\nКлиника: ${clinic}\nТелефон: ${phone}`;

    const handoff = document.getElementById('pilot-handoff');
    form.classList.add('hidden');
    if (handoff) {
      handoff.classList.remove('hidden');
      handoff.innerHTML = `
        <div style="background:var(--accent-soft); border:1px solid var(--accent); border-radius:14px; padding:18px;">
          <div class="kicker">Заявка сформирована</div>
          <h3 style="margin:0 0 8px; font-size:1.15rem; color:var(--pine);">${name}, текст для запуска пилота готов</h3>
          <p style="margin:0 0 12px; font-size:0.86rem; color:var(--muted);">
            Отправьте готовое сообщение напрямую инженеру проекта в Telegram или на почту — в ответ пришлём бланк чек-листа и согласуем 5–10 обезличенных тестовых карт.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn btn-primary touch-target" href="https://t.me/mynameronin?text=${encodeURIComponent(msgText)}" target="_blank" rel="noopener noreferrer">Отправить в Telegram ↗</a>
            <a class="btn btn-secondary touch-target" href="mailto:lone.ronin@vk.com?subject=${encodeURIComponent('Пилот Ординатор · ВКК — ' + clinic)}&body=${encodeURIComponent(msgText)}">Отправить на почту</a>
            <a class="btn btn-secondary touch-target" href="tel:+79277725245">Позвонить +7 (927) 772-52-45</a>
          </div>
        </div>
      `;
    }
  });
}

window.toggleMobileMenu = function () {
  const drawer = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  if (!drawer || !btn) return;
  const open = drawer.classList.toggle('hidden') === false;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
};
