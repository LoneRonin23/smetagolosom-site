/* Ординатор · ВКК — презентация для клиник (на основе проверенных стресс-тестов) */
'use strict';

// ==========================================
// 1. РЕАЛЬНЫЕ ТЕСТОВЫЕ КАРТЫ И РАЗБОР
// ==========================================
const DEMO_CASES = [
  {
    id: 'surgery-combo',
    tabLabel: 'Хирургия: 38+37 полотном',
    title: 'Удаление 38 и 37 зубов — риск до 200 тыс. ₽ (нет 2-го ИДС и плана с подписью)',
    rawText: 'Прием хирурга. Жал: ноющ боль в обл 38,37. Об: 38 полуретенирован, 37 разрушен на 2/3. КТ смотрел: корни 38 дистопиров., близко к н/ч каналу, 37 - периапик очаг. Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37. Анамнез: аллерг. отрицает, ГБ и СД нет. ИДС на удаление подп. Под проводн. анестезией Ультракаином удалены 38 и 37 атравм, лунки кюретир., гемостаз альвостазом, швы викрил 4-0. Назн: найз при болях, полоскания мирамистином. Рекомендации даны устно.',
    stats: { ok: 7, warn: 2, miss: 4, riskCls: 'badge-miss', riskLabel: 'Риск до 200 тыс. ₽ (ч. 4 ст. 14.1 КоАП + ЗоЗПП)' },
    items: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: ноющ боль в обл 38,37. Об: 38 полуретенирован, 37 разрушен на 2/3.', comment: 'Жалобы и локальный статус указаны.' },
      { name: '2. Диагноз МКБ-10 и КТ до вмешательства', status: 'ok', label: 'ОК', quote: 'Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37. КТ смотрел: корни 38 дистопиров...', comment: 'Коды МКБ-10 и описание КТ есть.' },
      { name: '3. Согласованный план лечения с подписью', status: 'miss', label: 'ПРОПУЩЕНО', quote: '(цитата в карте не найдена)', comment: 'Нет согласования плана/рисков под подпись пациента.' },
      { name: '4. Препарат, % и мл анестетика', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Под проводн. анестезией Ультракаином', comment: 'Есть вид и препарат, но забыты концентрация (%) и объём (мл).' },
      { name: '5. Отдельное ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'ИДС на удаление подп.', comment: 'Нет отдельного подписанного ИДС на местную анестезию.' },
      { name: '6. Ход манипуляции и дозы на дом', status: 'warn', label: 'ЧАСТИЧНО', quote: 'лунки кюретир... швы викрил 4-0. Назн: найз при болях', comment: 'Ход удаления описан, но в назначениях не указаны мг, кратность и длительность.' },
      { name: '7. Письменные рекомендации и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Рекомендации даны устно.', comment: 'Нет письменной памятки с подписью пациента — прямое основание для претензии.' }
    ]
  },
  {
    id: 'endo-abbr',
    tabLabel: 'Терапия: пульпит + кариес',
    title: 'Лечение 16 и 15 зубов — врачебные сокращения без ИДС, плана и снимка ДО',
    rawText: 'Жал: боль от гор. 16з. Об: 16 глубокая кар. полость, перкус +/-, 15 медиально кариес дентина. К04.0, К02.1. Анест. Скандонест 3% 1.8мл. 16 экстирп. пульпы, 3 канала пройд., расш., мед.обр. NaOCl 3%, пломб. гуттаперчей + АН+, вр.пломба. 15 преп., пломба Estelite. Рентген-контроль каналов ОК. Явка через 5дн.',
    stats: { ok: 3, warn: 2, miss: 8, riskCls: 'badge-miss', riskLabel: 'Риск до 200 тыс. ₽ (нет ИДС и снимка ДО)' },
    items: [
      { name: '1. Жалобы, статус и МКБ-10', status: 'ok', label: 'ОК', quote: 'Об: 16 глубокая кар. полость... К04.0, К02.1.', comment: 'Статус и коды МКБ-10 присутствуют.' },
      { name: '2. Описание рентгена ДО вмешательства', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Рентген-контроль каналов ОК.', comment: 'Указан только контроль пломбировки, нет описания исходного снимка ДО.' },
      { name: '3. Согласованный план лечения с подписью', status: 'miss', label: 'ПРОПУЩЕНО', quote: '(цитата в карте не найдена)', comment: 'Нет согласованного плана лечения и подписи.' },
      { name: '4. Буквальный вид анестезии и аллергия', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Анест. Скандонест 3% 1.8мл.', comment: 'Забыт аллергоанамнез и способ введения (инфильтрационная/проводниковая).' },
      { name: '5. ИДС на лечение и ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: '(цитата в карте не найдена)', comment: 'Отсутствуют отметки об обоих информированных согласиях.' },
      { name: '6. Ход манипуляции (каналы, материалы)', status: 'ok', label: 'ОК', quote: '3 канала пройд... NaOCl 3%, гуттаперчей + АН+, Estelite', comment: 'Ход и материалы прописаны.' },
      { name: '7. Письменные рекомендации и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Явка через 5дн.', comment: 'Нет письменной памятки и подписи пациента.' }
    ]
  },
  {
    id: 'clean-control',
    tabLabel: 'Образцовая карта (13/13 ОК)',
    title: 'Полная хирургическая карта — карта защищена (13/13 по 043/у)',
    rawText: 'Пац., 56л. Жал: боль 46. Об: зубная формула 46 разрушен. Дз: K04.6 Периапикальный абсцесс 46 зуба. КЛКТ от 03.12: очаг деструкции 6х5 мм, до н/ч канала 3.5 мм. Анамнез: СД 2 типа компенсированный (метформин 1000 мг), аллергий нет. План лечения согласован, подпись пациента под планом имеется. Оформлены отдельные ИДС на удаление и анестезию. Проводниковая + инфильтрационная анестезия Артикаин Инибса 4% 1:100000 3.4 мл. Удаление 46 с разъединением корней, кюретаж, кетгут 4-0. Назн: Ципрофлоксацин 500 мг 2р/д 5 дней, Нимесил 100 мг 3 дня. Письменные рекомендации выданы на руки, подпись пациента имеется.',
    stats: { ok: 13, warn: 0, miss: 0, riskCls: 'badge-ok', riskLabel: 'Защищена по форме 043/у (13/13)' },
    items: [
      { name: '1. Жалобы, статус, формула и МКБ-10', status: 'ok', label: 'ОК', quote: 'Жал: боль 46. Об: зубная формула 46 разрушен. Дз: K04.6...', comment: 'Статус, формула и МКБ-10 указаны.' },
      { name: '2. Описание КЛКТ до удаления', status: 'ok', label: 'ОК', quote: 'очаг деструкции 6х5 мм, до н/ч канала 3.5 мм.', comment: 'Размеры и дистанция до канала указаны.' },
      { name: '3. Согласованный план лечения с подписью', status: 'ok', label: 'ОК', quote: 'План лечения согласован, подпись пациента под планом имеется.', comment: 'Зафиксировано.' },
      { name: '4. Аллергоанамнез и хроника', status: 'ok', label: 'ОК', quote: 'СД 2 типа компенсированный... аллергий нет.', comment: 'Зафиксированы оба фактора.' },
      { name: '5. Анестезия: вид + препарат + % + мл', status: 'ok', label: 'ОК', quote: 'Проводниковая + инфильтрационная анестезия Артикаин Инибса 4% 1:100000 3.4 мл.', comment: 'Полный протокол.' },
      { name: '6. Отдельные ИДС, ход операции, дозы и подпись', status: 'ok', label: 'ОК', quote: 'отдельные ИДС... кюретаж, кетгут 4-0... Письменные рекомендации выданы на руки, подпись пациента имеется.', comment: 'Замечаний нет — карта защищена.' }
    ]
  }
];

const CHECKLIST_13 = [
  'Жалобы пациента, объективный осмотр, локальный статус и зубная формула.',
  'Код диагноза по МКБ-10 и номер каждого зуба (включая комбинированные визиты).',
  'Описание рентгена / КЛКТ / визиограммы ДО начала вмешательства.',
  'Аллергоанамнез и непереносимость анестетиков (в том числе явное отрицание).',
  'Сопутствующие и хронические заболевания (СД, ГБ, приём антикоагулянтов и др.).',
  'Согласованный план лечения с этапами и личной подписью пациента до вмешательства.',
  'Буквальный способ обезболивания (инфильтрационная / проводниковая / аппликационная).',
  'Препарат анестетика, концентрация (%) и точный объём (мл).',
  'Оформление ИДС на основное медицинское вмешательство.',
  'Отдельное ИДС на проведение местной анестезии.',
  'Подробный ход манипуляции: этапы, обработка каналов, импланты, шовный и пломбировочный материал.',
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
      <span class="badge ${c.stats.riskCls}">${c.stats.riskLabel}</span>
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
// 3. ЧЕК-ЛИСТ 13 ПУНКТОВ
// ==========================================
function renderChecklist() {
  const grid = document.getElementById('checklist-grid');
  if (!grid) return;
  grid.innerHTML = CHECKLIST_13.map((txt, i) => `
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
