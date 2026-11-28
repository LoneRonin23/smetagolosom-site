(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  };
  var money = function (n) {
    return Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  var COOKIE_KEY = "loneronin_cookie_v1";
  var UTM_KEY = "loneronin_utm_v1";
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  function scrollBehavior() { return motionQuery.matches ? "auto" : "smooth"; }
  function animateUpdate(el) {
    if (!el || motionQuery.matches || !el.animate) return;
    el.animate([{opacity:.45,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:240,easing:"cubic-bezier(0.23,1,0.32,1)"});
  }

  function captureUtmTag() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var src = sp.get("utm_source") || "";
      var camp = sp.get("utm_campaign") || "";
      var content = sp.get("utm_content") || "";
      if (src || camp || content) {
        var joined = [src, camp, content].filter(Boolean).join("/");
        sessionStorage.setItem(UTM_KEY, joined);
        return joined;
      }
      return sessionStorage.getItem(UTM_KEY) || "";
    } catch (e) {
      return "";
    }
  }
  var utmTag = captureUtmTag();

  var SERVICES = [
    {
      id: "upgrade", cat: "sites", catLabel: "САЙТЫ И РЕДИЗАЙН",
      title: "Редизайн, мобильный апгрейд и 152-ФЗ",
      price: 55000, priceLabel: "55 000 ₽", daysMin: 5, daysMax: 7, daysLabel: "5–7 р.д.", recurring: false,
      bullets: [
        "Полная очистка кода и шрифтов от зарубежных CDN под 152-ФЗ",
        "Пересборка ключевых экранов под смартфоны (390px) и скорость LCP",
        "Формы с чекбоксом согласия и сохранение URL для позиций в Яндексе"
      ],
      keywords: "редизайн адаптив мобильный апгрейд переделка сайта 152-фз"
    },
    {
      id: "landing", cat: "sites", catLabel: "САЙТЫ И РЕДИЗАЙН",
      title: "Корпоративный сайт под ключ (152-ФЗ + РФ-хостинг)",
      price: 85000, priceLabel: "от 85 000 ₽", daysMin: 7, daysMax: 12, daysLabel: "7–12 р.д.", recurring: false,
      bullets: [
        "Индивидуальная архитектура под B2B-продажи без тяжёлых шаблонов",
        "Локальные шрифты, 0 внешних трекеров, политика ПДн и оферта",
        "Развёртывание на российском хостинге и прогон в Playwright QA"
      ],
      keywords: "лендинг корпоративный сайт разработка под ключ html css js"
    },
    {
      id: "spa", cat: "sites", catLabel: "САЙТЫ И РЕДИЗАЙН",
      title: "Многостраничный сайт / SPA клиники с записью и Аа",
      price: 110000, priceLabel: "от 110 000 ₽", daysMin: 10, daysMax: 14, daysLabel: "10–14 р.д.", recurring: false,
      bullets: [
        "Каталог услуг, карточки врачей, прайс, поиск Ctrl+K и онлайн-запись",
        "Встроенная версия для слабовидящих по Приказу Минздрава 956н",
        "Подготовка под локальный хостинг в РФ без сторонних скриптов"
      ],
      keywords: "spa клиника стоматология медицина 956н слабовидящих каталог запись"
    },
    {
      id: "booking_bot", cat: "bots", catLabel: "ИИ-БОТЫ И КП",
      title: "Бот записи и приёма заявок (сайт + ВКонтакте)",
      price: 35000, priceLabel: "35 000 ₽", daysMin: 3, daysMax: 5, daysLabel: "3–5 р.д.", recurring: false,
      bullets: [
        "Круглосуточный приём заявок на сайте и в сообществе ВКонтакте",
        "Сбор согласия по 152-ФЗ, выбор услуги и удобного окна визита",
        "Мгновенная карточка заявки администратору и напоминание за 24 часа"
      ],
      keywords: "бот записи вк вконтакте виджет заявок 24/7"
    },
    {
      id: "ai_seller", cat: "bots", catLabel: "ИИ-БОТЫ И КП",
      title: "ИИ-консультант 24/7 по прайсу (ВК / сайт / Авито)",
      price: 45000, priceLabel: "от 45 000 ₽", daysMin: 4, daysMax: 7, daysLabel: "4–7 р.д.", recurring: false,
      bullets: [
        "Отвечает за 15 секунд строго по вашему прайс-листу и регламенту",
        "Квалифицирует заявку и передаёт горячий контакт менеджеру",
        "Развёртывание на российском сервере без VPN и лишних подписок"
      ],
      keywords: "ии продавец консультант менеджер чат-бот авито вк llm"
    },
    {
      id: "voice_calc", cat: "bots", catLabel: "ИИ-БОТЫ И КП",
      title: "Кастомный голосовой ИИ-сметчик и КП под бренд",
      price: 55000, priceLabel: "от 55 000 ₽", daysMin: 5, daysMax: 8, daysLabel: "5–8 р.д.", recurring: false,
      bullets: [
        "Голосовое описание замера/объекта → готовые позиции вашего прайса",
        "Математику считает строгий код: брендированный PDF + XLSX + счёт",
        "Внедрение под ваш бренд и CRM на базе движка «СметаГолосом»"
      ],
      keywords: "сметы кп голос pdf excel сметаголосом калькулятор"
    },
    {
      id: "fix152", cat: "audit", catLabel: "152-ФЗ И ПОДДЕРЖКА",
      title: "Техническая локализация сайта под 152-ФЗ / 956н",
      price: 19000, priceLabel: "от 19 000 ₽", daysMin: 1, daysMax: 3, daysLabel: "1–3 р.д.", recurring: false,
      bullets: [
        "Отключение или перенос на РФ-сервер Google Fonts, GTM, reCAPTCHA",
        "Cookie-уведомление, раздельные чекбоксы согласия в формах и версия Аа",
        "Технический отчёт «До и После» (без юридического представительства в РКН)"
      ],
      keywords: "152-фз роскомнадзор ркн шрифты google fonts куки техфикс 956н"
    },
    {
      id: "care_reviews", cat: "audit", catLabel: "152-ФЗ И ПОДДЕРЖКА",
      title: "Сопровождение сайта, 152-ФЗ и отзывы на карты",
      price: 15000, priceLabel: "15 000 ₽/мес", daysMin: 1, daysMax: 1, daysLabel: "ежемесячно", recurring: true,
      bullets: [
        "Регулярное обновление прайса, акций, документов и контроль доступности/SSL",
        "Мониторинг кода на появление сторонних скриптов и нарушений 152-ФЗ",
        "Механика пост-визитного сбора отзывов на Яндекс.Карты и 2ГИС"
      ],
      keywords: "поддержка сопровождение отзывы яндекс карты 2гис рейтинг ssl 152-фз"
    }
  ];

  var PRESETS = {
    "152fz": ["fix152", "care_reviews"],
    "clinic": ["spa", "booking_bot"],
    "ai": ["ai_seller", "voice_calc"],
    "upgrade": ["upgrade", "booking_bot"]
  };

  var NICHES = {
    remont: {
      dur: "0:34", speed: "24 сек", title: "КП-20261128-01 · Ремонт квартиры",
      quote: "«Ленинский, 42, заказчик Сергей. Комната 18 м², потолок 2.7: снять обои, штукатурка, покраска, ламинат. Санузел 4 м² — керамогранит и инсталляция. Черновые по прайсу»",
      worksLabel: "Основные работы (22 поз.)", works: 285164,
      matLabel: "Материалы и логистика", mat: 104500
    },
    detailing: {
      dur: "0:19", speed: "16 сек", title: "КП-20261128-02 · Детейлинг BMW X5",
      quote: "«BMW X5 G05 чёрный. Восстановительная полировка кузова, керамика в 2 слоя, оклейка зон риска полиуретаном, антидождь на все стёкла и химчистка салона»",
      worksLabel: "Работы студии (6 поз.)", works: 112000,
      matLabel: "Плёнка, керамика и расходники", mat: 38500
    },
    furniture: {
      dur: "0:27", speed: "19 сек", title: "КП-20261128-03 · Кухня на заказ 3,4 м",
      quote: "«Угловая кухня 3,4 метра, фасады МДФ эмаль, столешница компакт-плита, фурнитура Blum с доводчиками, встроенная подсветка, доставка и монтаж под ключ»",
      worksLabel: "Производство и монтаж (8 поз.)", works: 196000,
      matLabel: "Фурнитура Blum и столешница", mat: 78400
    },
    events: {
      dur: "0:22", speed: "17 сек", title: "КП-20261128-04 · Банкет на 50 гостей",
      quote: "«Юбилей на 50 человек: банкетное меню, приветственный фуршет, официанты 4 человека, аренда посуды и текстиля, звук со светом и ведущий на 5 часов»",
      worksLabel: "Программа, персонал и звук (7 поз.)", works: 138000,
      matLabel: "Меню, фуршет и аренда", mat: 164000
    }
  };

  /* ================= TOAST QUEUE (SONNER-STYLE) ================= */
  var toastsBox = $("#toasts");
  function toast(msg, type) {
    if (!toastsBox) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.style.setProperty("--tc", type === "error" ? "var(--danger)" : "var(--amber-hover)");
    el.innerHTML = '<svg class="ic sm"><use href="#i-' + (type === "error" ? "info" : "check") + '"/></svg><span>' + esc(msg) + "</span>";
    toastsBox.appendChild(el);
    while (toastsBox.children.length > 3) toastsBox.firstElementChild.remove();
    setTimeout(function () {
      el.classList.add("is-leaving");
      setTimeout(function () { el.remove(); }, 180);
    }, 3400);
  }

  /* ================= STATE ================= */
  var selectedIds = {};
  var activeCat = "all";
  var searchQuery = "";
  var simState = { niche: "remont", disc: 0, mat: true };

  function syncSegIndicator(container) {
    if (!container) return;
    var ind = container.querySelector(".seg-indicator");
    var active = container.querySelector('[aria-selected="true"]');
    if (!ind || !active) return;
    ind.style.opacity = "1";
    ind.style.width = active.offsetWidth + "px";
    ind.style.transform = "translate3d(" + active.offsetLeft + "px, 0, 0)";
  }

  /* ================= SERVICES GRID & QUOTE BUILDER ================= */
  function renderCatalog() {
    var grid = $("#servicesGrid");
    var empty = $("#servicesEmpty");
    if (!grid) return;
    var shown = 0;
    grid.innerHTML = SERVICES.filter(function (s) {
      var okCat = activeCat === "all" || s.cat === activeCat;
      var hay = (s.title + " " + s.catLabel + " " + s.bullets.join(" ") + " " + s.keywords).toLowerCase();
      var okQ = !searchQuery || hay.indexOf(searchQuery) !== -1;
      if (okCat && okQ) { shown++; return true; }
      return false;
    }).map(function (s) {
      var picked = !!selectedIds[s.id];
      return (
        '<article class="service-cell' + (picked ? " is-picked" : "") + '">' +
          '<span class="corner-notch" aria-hidden="true"></span>' +
          '<div>' +
            '<div class="svc-top">' +
              '<span class="svc-cat">' + esc(s.catLabel) + '</span>' +
            '</div>' +
            '<h3 class="svc-title">' + esc(s.title) + '</h3>' +
            '<ul class="svc-bullets">' + s.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul>' +
          '</div>' +
          '<div class="svc-foot">' +
            '<div>' +
              '<span class="svc-price">' + esc(s.priceLabel) + '</span>' +
              '<span class="svc-days">срок: ' + esc(s.daysLabel) + '</span>' +
            '</div>' +
            '<button class="scope-toggle-btn" type="button" data-toggle-scope="' + s.id + '" aria-pressed="' + String(picked) + '">' +
              (picked ? 'В смете <svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>' : "+ В смету") +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    if (empty) empty.hidden = shown > 0;
  }

  function renderBuilder() {
    var picker = $("#scopePickerList");
    if (picker) {
      var groups = [];
      SERVICES.forEach(function (svc) {
        var group = groups.filter(function (g) { return g.cat === svc.cat; })[0];
        if (!group) { group = {cat:svc.cat, label:svc.catLabel, items:[]}; groups.push(group); }
        group.items.push(svc);
      });
      picker.innerHTML = groups.map(function (group, index) {
        return '<section class="scope-group" aria-labelledby="scopeGroup' + index + '"><h3 class="scope-group-title" id="scopeGroup' + index + '">' + esc(group.label) + '</h3><div class="scope-group-items">' + group.items.map(function (svc) {
          var on = !!selectedIds[svc.id];
          return '<button class="scope-pick-item" type="button" data-toggle-scope="' + svc.id + '" aria-pressed="' + String(on) + '"><span><span class="scope-pick-title">' + esc(svc.title) + '</span><span class="scope-pick-meta">' + esc(svc.priceLabel) + ' · ' + esc(svc.daysLabel) + '</span></span><span class="scope-check-box" aria-hidden="true"><svg class="ic"><use href="#i-check"/></svg></span></button>';
        }).join('') + '</div></section>';
      }).join('');
    }
    var chosen = SERVICES.filter(function (svc) { return !!selectedIds[svc.id]; });
    var countEl = $("#scopeCount"), listEl = $("#scopeList"), totalEl = $("#scopeTotal"), daysEl = $("#scopeDays");
    if (countEl) countEl.textContent = String(chosen.length);
    if (listEl) {
      listEl.innerHTML = chosen.length ? chosen.map(function (svc) {
        return '<li><span>' + esc(svc.title) + '</span><strong>' + esc(svc.priceLabel) + '</strong></li>';
      }).join('') : '<li><span>Выберите сценарий или нужные пакеты выше</span><strong>0 ₽</strong></li>';
    }
    var oneTimeSum = 0, monthlySum = 0, minDays = 0, maxDays = 0;
    chosen.forEach(function (svc) {
      if (svc.recurring) monthlySum += svc.price;
      else { oneTimeSum += svc.price; minDays += svc.daysMin; maxDays += svc.daysMax; }
    });
    var totalText = !chosen.length ? "0 ₽" : oneTimeSum && monthlySum ? "от " + money(oneTimeSum) + " ₽ + " + money(monthlySum) + " ₽/мес" : monthlySum ? money(monthlySum) + " ₽/мес" : "от " + money(oneTimeSum) + " ₽";
    var daysText = !chosen.length ? "Выберите пакет" : !maxDays ? "Ежемесячное сопровождение" : Math.max(1, Math.round(minDays * 0.85)) + "–" + Math.max(2, Math.round(maxDays * 0.9)) + " р.д.";
    if (totalEl && totalEl.textContent !== totalText) { totalEl.textContent = totalText; animateUpdate(totalEl); }
    if (daysEl && daysEl.textContent !== daysText) { daysEl.textContent = daysText; animateUpdate(daysEl); }
  }

  function buildScopeRequestText() {
    var consent = $("#scopeConsent");
    var row = $("#scopeConsentRow");
    if (consent && !consent.checked) {
      if (row) row.classList.add("is-invalid");
      toast("Отметьте согласие на обработку ПДн (152-ФЗ)", "error");
      return null;
    }
    if (row) row.classList.remove("is-invalid");

    var chosen = SERVICES.filter(function (s) { return !!selectedIds[s.id]; });
    var siteVal = ($("#scopeSite") ? $("#scopeSite").value : "").trim();
    var contactVal = ($("#scopeContact") ? $("#scopeContact").value : "").trim();
    var note = ($("#scopeNote") ? $("#scopeNote").value : "").trim();

    if (!chosen.length && !siteVal) {
      toast("Выберите пакет или укажите ссылку на сайт", "error");
      return null;
    }

    var total = $("#scopeTotal") ? $("#scopeTotal").textContent : "";
    var days = $("#scopeDays") ? $("#scopeDays").textContent : "";
    var lines = ["Заявка в студию lone.ronin:"];
    if (chosen.length) {
      lines.push(chosen.map(function (s, idx) { return (idx + 1) + ". " + s.title + " — " + s.priceLabel + " (" + s.daysLabel + ")"; }).join("\n"));
      lines.push("Ориентировочный бюджет: " + total + " · Срок: " + days);
    }
    if (siteVal) lines.push("Сайт для разбора / PDF-аудита: " + siteVal);
    if (contactVal) lines.push("Контакт для ответа: " + contactVal);
    if (note) lines.push("Задача / комментарий: " + note);
    if (utmTag) lines.push("[Источник: " + utmTag + "]");
    return lines.join("\n");
  }

  function copyTextSilent(text, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { cb(true); }).catch(function () { cb(false); });
    } else {
      cb(false);
    }
  }

  function toggleService(id, notify) {
    var active = document.activeElement;
    var focusId = active && active.getAttribute("data-toggle-scope");
    var focusContainer = active ? active.parentElement : null;
    if (selectedIds[id]) delete selectedIds[id];
    else selectedIds[id] = true;
    $$(".preset-pill", $("#presetsRow")).forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
    renderCatalog();
    renderBuilder();
    if (focusId && focusContainer) {
      var replacement = focusContainer.querySelector('[data-toggle-scope="' + focusId + '"]');
      if (replacement) replacement.focus({preventScroll:true});
    }
    if (notify) {
      var svc = SERVICES.filter(function (s) { return s.id === id; })[0];
      if (svc) toast((selectedIds[id] ? "Добавлено в смету: " : "Убрано: ") + svc.title, selectedIds[id] ? "success" : "info");
    }
  }

  function applyPreset(key) {
    var list = PRESETS[key];
    if (!list) return;
    selectedIds = {};
    list.forEach(function (id) { selectedIds[id] = true; });
    $$(".preset-pill", $("#presetsRow")).forEach(function (b) {
      var on = b.getAttribute("data-preset") === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderCatalog();
    renderBuilder();
  }

  /* ================= SMETAGOLOSOM SIMULATOR ================= */
  function renderSim() {
    var d = NICHES[simState.niche] || NICHES.remont;
    var disc = Math.round(d.works * (simState.disc / 100));
    var mat = simState.mat ? d.mat : 0;
    var total = d.works - disc + mat;

    if ($("#simTitle")) $("#simTitle").textContent = d.title;
    if ($("#simMeta")) $("#simMeta").textContent = "ГОЛОС " + d.dur + " → PDF ЗА " + d.speed.toUpperCase();
    if ($("#simQuote")) $("#simQuote").textContent = d.quote;

    var rowsHtml = '<div class="sg-row"><span>' + esc(d.worksLabel) + '</span><strong>' + money(d.works) + ' ₽</strong></div>';
    if (simState.disc > 0) {
      rowsHtml += '<div class="sg-row is-disc"><span>Скидка на работы (−' + simState.disc + '%)</span><strong>−' + money(disc) + ' ₽</strong></div>';
    }
    if (simState.mat) {
      rowsHtml += '<div class="sg-row"><span>' + esc(d.matLabel) + '</span><strong>' + money(d.mat) + ' ₽</strong></div>';
    }
    if ($("#simRows")) $("#simRows").innerHTML = rowsHtml;
    if ($("#simTotal")) {
      $("#simTotal").textContent = money(total) + " ₽";
      animateUpdate($("#simTotal"));
    }
  }

  /* ================= COMMAND PALETTE (Ctrl+K, 0ms) ================= */
  function initCommandPalette() {
    var overlay = $("#cmdOverlay");
    var input = $("#cmdInput");
    var results = $("#cmdResults");
    var cmdBtn = $("#cmdBtn");
    if (!overlay || !input || !results) return;

    var items = SERVICES.map(function (s) {
      return {
        title: s.title,
        sub: s.priceLabel + " · срок " + s.daysLabel + " — добавить в смету",
        tag: s.catLabel,
        kw: s.keywords + " " + s.catLabel,
        action: function () {
          if (!selectedIds[s.id]) toggleService(s.id, false);
          renderCatalog();
          renderBuilder();
          var target = $("#builder");
          if (target) target.scrollIntoView({ behavior: "smooth" });
          toast("Добавлено в смету: " + s.title, "success");
        }
      };
    }).concat([
      { title: "Витрина 152-ФЗ и запрос PDF-аудита (/sites/)", sub: "Прайс, границы ответственности и заказ разбора", tag: "Раздел", kw: "витрина 152-фз сайты прайс аудит pdf", href: "/sites/" },
      { title: "Тест «СметаГолосом» во ВКонтакте", sub: "3 бесплатные сметы PDF + Excel без VPN", tag: "Продукт", kw: "сметаголосом вк бот голос кп", target: "#smetagolosom" },
      { title: "Публичная оферта и ЮKassa", sub: "Официальные условия оплаты 422-ФЗ", tag: "Документ", kw: "оферта юkassa возврат чек", href: "/offer.html" }
    ]);

    var selected = 0;
    var filtered = items.slice(0, 9);
    var previousFocus = null;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", "cmdResults");
    input.setAttribute("aria-expanded", "false");

    function render(q) {
      var clean = (q || "").trim().toLowerCase();
      filtered = items.filter(function (it) {
        if (!clean) return true;
        return (it.title + " " + it.sub + " " + it.tag + " " + (it.kw || "")).toLowerCase().indexOf(clean) !== -1;
      }).slice(0, 9);
      selected = 0;
      if (!filtered.length) {
        results.innerHTML = '<div class="cmd-empty cmd-item-sub" role="status">Ничего не найдено. Попробуйте «бот», «сайт» или «152-ФЗ».</div>';
        input.removeAttribute("aria-activedescendant");
        return;
      }
      results.innerHTML = filtered.map(function (it, idx) {
        return (
          '<button class="cmd-item' + (idx === 0 ? " is-selected" : "") + '" id="cmdOption' + idx + '" type="button" data-ci="' + idx + '" role="option" aria-selected="' + String(idx === 0) + '" tabindex="-1">' +
            '<span><span class="cmd-item-title">' + esc(it.title) + '</span><span class="cmd-item-sub">' + esc(it.sub) + '</span></span>' +
            '<span class="cmd-item-tag">' + esc(it.tag) + '</span>' +
          '</button>'
        );
      }).join("");
      input.setAttribute("aria-activedescendant", "cmdOption0");
      results.scrollTop = 0;
    }

    function openCmd() {
      previousFocus = document.activeElement;
      overlay.hidden = false;
      document.body.classList.add("lock");
      input.value = "";
      input.setAttribute("aria-expanded", "true");
      render("");
      input.focus({preventScroll:true});
    }
    function closeCmd() {
      overlay.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      document.body.classList.remove("lock");
      if (previousFocus && previousFocus.isConnected) previousFocus.focus({preventScroll:true});
    }
    function execItem(idx) {
      var it = filtered[idx];
      if (!it) return;
      closeCmd();
      if (it.action) it.action();
      else if (it.href) window.location.href = it.href;
      else if (it.target) {
        var el = $(it.target);
        if (el) el.scrollIntoView({ behavior: scrollBehavior() });
      }
    }

    if (cmdBtn) cmdBtn.addEventListener("click", openCmd);
    if ($("#mobileCmdBtn")) $("#mobileCmdBtn").addEventListener("click", openCmd);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeCmd();
      var itemBtn = e.target.closest("[data-ci]");
      if (itemBtn) execItem(parseInt(itemBtn.getAttribute("data-ci"), 10));
    });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (!filtered.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        selected = (selected + (e.key === "ArrowDown" ? 1 : -1) + filtered.length) % filtered.length;
        $$(".cmd-item", results).forEach(function (el, i) {
          el.classList.toggle("is-selected", i === selected);
          el.setAttribute("aria-selected", String(i === selected));
          if (i === selected) { input.setAttribute("aria-activedescendant", el.id); el.scrollIntoView({block:"nearest"}); }
        });
      } else if (e.key === "Enter") {
        e.preventDefault();
        execItem(selected);
      }
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay.hidden) openCmd(); else closeCmd();
      } else if (e.key === "Escape" && !overlay.hidden) {
        e.preventDefault(); closeCmd();
      } else if (e.key === "Tab" && !overlay.hidden) {
        var focusable = $$("input, button:not([tabindex=\"-1\"])", overlay);
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ================= CLOCK, SCROLL, FAQ, DRAWER, COOKIE, CAPTURE ================= */
  function updateClock() {
    try {
      var parts = new Intl.DateTimeFormat("ru-RU", {timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());
      var hh = parts.filter(function (p) { return p.type === "hour"; })[0].value;
      var mm = parts.filter(function (p) { return p.type === "minute"; })[0].value;
      if ($("#headerClockText")) $("#headerClockText").textContent = "МСК " + hh + ":" + mm;
    } catch (e) {}
  }

  function updateScrollBar() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if ($("#navProgress")) $("#navProgress").style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    if ($("#toTop")) $("#toTop").classList.toggle("show", y > 500);
    if ($("#mobileBar")) $("#mobileBar").classList.toggle("show", y > 320);
    var current = "";
    $$("main section[id]").forEach(function (section) { if (section.getBoundingClientRect().top <= 150) current = section.id; });
    $$(".nav-link").forEach(function (link) {
      var on = link.getAttribute("href") === "#" + current;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
    });
  }

  function initEvents() {
    var tabs = $("#serviceTabs");
    if (tabs) {
      tabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cat]");
        if (!btn) return;
        $$("[data-cat]", tabs).forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
        activeCat = btn.getAttribute("data-cat") || "all";
        $$(".seg-btn", tabs).forEach(function (b) { b.tabIndex = b === btn ? 0 : -1; });
        $("#servicesGrid").setAttribute("aria-labelledby", btn.id);
        btn.scrollIntoView({block:"nearest",inline:"nearest"});
        syncSegIndicator(tabs);
        renderCatalog();
      });
      tabs.addEventListener("keydown", function (e) {
        var buttons = $$(".seg-btn", tabs), index = buttons.indexOf(document.activeElement);
        if (index < 0) return;
        var next = index;
        if (e.key === "ArrowRight") next = (index + 1) % buttons.length;
        else if (e.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = buttons.length - 1;
        else return;
        e.preventDefault(); buttons[next].focus({preventScroll:true}); buttons[next].click();
      });
    }
    var searchInp = $("#serviceSearch");
    if (searchInp) {
      searchInp.addEventListener("input", function () {
        searchQuery = searchInp.value.trim().toLowerCase();
        renderCatalog();
      });
    }

    document.addEventListener("click", function (e) {
      var tgl = e.target.closest("[data-toggle-scope]");
      if (tgl) { toggleService(tgl.getAttribute("data-toggle-scope"), true); return; }

      var preset = e.target.closest("[data-preset]");
      if (preset) { applyPreset(preset.getAttribute("data-preset")); return; }

      var dlgTrg = e.target.closest("[data-open-dialog]");
      if (dlgTrg) {
        var dlg = document.getElementById(dlgTrg.getAttribute("data-open-dialog"));
        if (dlg && typeof dlg.showModal === "function") { dlg.showModal(); document.body.classList.add("lock"); }
        return;
      }
      var closeDlg = e.target.closest("[data-close-dialog]");
      if (closeDlg) { var d = closeDlg.closest("dialog"); if (d) d.close(); }
    });

    $$("dialog").forEach(function (dlg) {
      dlg.addEventListener("close", function () { document.body.classList.remove("lock"); });
      dlg.addEventListener("click", function (e) {
        if (e.target !== dlg) return;
        var r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
      });
    });
    if ($("#scopeConsent")) $("#scopeConsent").addEventListener("change", function () { $("#scopeConsentRow").classList.remove("is-invalid"); });
    if ($("#scopeClearBtn")) {
      $("#scopeClearBtn").addEventListener("click", function () {
        selectedIds = {};
        $$(".preset-pill", $("#presetsRow")).forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        renderCatalog();
        renderBuilder();
        toast("Смета очищена", "info");
      });
    }

    if ($("#sendTgBtn")) {
      $("#sendTgBtn").addEventListener("click", function (e) {
        e.preventDefault();
        var text = buildScopeRequestText();
        if (!text) return;
        var tgHref = "https://t.me/mynameronin?text=" + encodeURIComponent(text);
        e.currentTarget.setAttribute("href", tgHref);
        copyTextSilent(text, function () {});
        window.open(tgHref, "_blank", "noopener");
        toast("Заявка сформирована и передана в Telegram", "success");
      });
    }

    if ($("#sendMailBtn")) {
      $("#sendMailBtn").addEventListener("click", function (e) {
        e.preventDefault();
        var text = buildScopeRequestText();
        if (!text) return;
        var subj = "Заявка B2B в студию lone.ronin" + (utmTag ? " (" + utmTag + ")" : "");
        var mailHref = "mailto:lone.ronin@vk.com?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(text);
        e.currentTarget.setAttribute("href", mailHref);
        window.location.href = mailHref;
      });
    }

    if ($("#copyScopeBtn")) {
      $("#copyScopeBtn").addEventListener("click", function () {
        var text = buildScopeRequestText();
        if (!text) return;

        function fallbackCopy() {
          var field = document.createElement("textarea");
          field.value = text; field.setAttribute("readonly", "");
          field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(field); field.select();
          var copied = false;
          try { copied = document.execCommand("copy"); } catch (e) {}
          field.remove(); $("#copyScopeBtn").focus({preventScroll:true});
          if (copied) toast("ТЗ и расчёт скопированы — отправьте в мессенджер", "success");
          else {
            $("#copyFallbackText").value = text;
            $("#copyFallbackDialog").showModal();
            document.body.classList.add("lock");
            $("#copyFallbackText").focus(); $("#copyFallbackText").select();
          }
        }
        copyTextSilent(text, function (ok) {
          if (ok) toast("ТЗ и расчёт скопированы — отправьте в мессенджер", "success");
          else fallbackCopy();
        });
      });
    }

    // SmetaGolosom demo controls
    var nicheTabs = $("#sgNicheTabs");
    if (nicheTabs) {
      nicheTabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-niche]");
        if (!btn) return;
        $$("[data-niche]", nicheTabs).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        simState.niche = btn.getAttribute("data-niche");
        renderSim();
      });
    }
    var modTabs = $("#sgModTabs");
    if (modTabs) {
      modTabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-disc]");
        if (!btn) return;
        $$("[data-disc]", modTabs).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        simState.disc = parseInt(btn.getAttribute("data-disc"), 10) || 0;
        simState.mat = btn.getAttribute("data-mat") === "1";
        renderSim();
      });
    }

    // FAQ
    $$("#faqList .faq-item").forEach(function (it, index) {
      it.querySelector(".faq-trigger").setAttribute("aria-controls", "faqPanel" + index);
      it.querySelector(".faq-panel").id = "faqPanel" + index;
      it.querySelector(".faq-trigger").addEventListener("click", function () {
        var open = it.classList.contains("is-open");
        it.classList.toggle("is-open", !open);
        it.querySelector(".faq-trigger").setAttribute("aria-expanded", String(!open));
        it.querySelector(".faq-panel").hidden = open;
      });
    });

    // Mobile drawer
    var menuBtn = $("#menuToggle");
    var drawer = $("#mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        drawer.classList.toggle("is-open", !expanded);
        drawer.hidden = expanded;
      });
      $$("a", drawer).forEach(function (a) {
        a.addEventListener("click", function () {
          menuBtn.setAttribute("aria-expanded", "false");
          drawer.classList.remove("is-open");
          drawer.hidden = true;
        });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer && !drawer.hidden) {
        drawer.hidden = true; drawer.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus();
      }
    });

    // Cookie banner
    var cb = $("#cookieBanner");
    if (cb) {
      try { if (!localStorage.getItem(COOKIE_KEY)) cb.hidden = false; } catch (e) { cb.hidden = false; }
      $$("[data-cookie-choice]", cb).forEach(function (b) {
        b.addEventListener("click", function () {
          try { localStorage.setItem(COOKIE_KEY, b.getAttribute("data-cookie-choice") || "essential"); } catch (e) {}
          cb.hidden = true;
        });
      });
    }

    if ($("#toTop")) $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: scrollBehavior() }); });
    window.addEventListener("scroll", queueScrollUpdate, { passive: true });
    window.addEventListener("resize", function () {
      syncSegIndicator($("#serviceTabs"));
      if (window.innerWidth > 1024 && drawer && !drawer.hidden) { drawer.hidden = true; drawer.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  function initArchitecture() {
    var tabs = $("#archTabs");
    if (!tabs) return;
    var layers = {
      interface: ["Не просто красиво. Удобно пользоваться.", "Адаптивная сетка, локальная типографика, понятные сценарии и доступность с клавиатуры."],
      logic: ["Бизнес-логика, которая считает за вас.", "Запись, расчёт смет, приём заявок и интеграции. Проверяемые сценарии вместо декоративных кнопок."],
      infra: ["Ваш проект остаётся под вашим контролем.", "РФ-хостинг, локальные зависимости, исходники и инструкция по развёртыванию. Без привязки к зарубежным CDN."]
    };
    function activate(btn) {
      var key = btn.getAttribute("data-layer");
      $$(".arch-tab", tabs).forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); b.tabIndex = b === btn ? 0 : -1; });
      $$("[data-arch-layer]").forEach(function (layer) { layer.classList.toggle("is-active", layer.getAttribute("data-arch-layer") === key); });
      $("#archCaptionTitle").textContent = layers[key][0]; $("#archCaptionText").textContent = layers[key][1];
      $("#archCaption").setAttribute("aria-labelledby", btn.id);
    }
    tabs.addEventListener("click", function (e) { var btn = e.target.closest("[data-layer]"); if (btn) activate(btn); });
    tabs.addEventListener("keydown", function (e) {
      var buttons = $$(".arch-tab", tabs), index = buttons.indexOf(document.activeElement), next = index;
      if (e.key === "ArrowRight") next = (index + 1) % buttons.length;
      else if (e.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = buttons.length - 1;
      else return;
      e.preventDefault(); buttons[next].focus(); activate(buttons[next]);
    });
  }
  function initReveals() {
    if (motionQuery.matches || !("IntersectionObserver" in window)) return;
    var targets = $$(".section-head, .cases-grid, .process-grid, .payment-grid, .sg-demo-box, .footer-top");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.remove("reveal-pending"); entry.target.classList.add("reveal-visible"); observer.unobserve(entry.target); }
      });
    }, {threshold:0.06,rootMargin:"0px 0px -20px 0px"});
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute("data-reveal", ""); el.classList.add("reveal-pending"); observer.observe(el);
    });
    motionQuery.addEventListener("change", function () {
      if (motionQuery.matches) { targets.forEach(function (el) { el.classList.remove("reveal-pending"); }); observer.disconnect(); }
    });
  }
  var scrollFrame = 0;
  function queueScrollUpdate() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(function () { scrollFrame = 0; updateScrollBar(); });
  }

  /* ================= BOOT ================= */
  var bootPreset = "152fz";
  if (utmTag.indexOf("construction_repair") !== -1 || utmTag.indexOf("furniture_custom") !== -1) bootPreset = "ai";
  else if (utmTag.indexOf("detailing_auto") !== -1) bootPreset = "upgrade";
  applyPreset(bootPreset);
  renderSim();
  initCommandPalette();
  initEvents();
  initArchitecture();
  initReveals();
  updateClock();
  setInterval(updateClock, 1000);
  updateScrollBar();
  syncSegIndicator($("#serviceTabs"));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncSegIndicator($("#serviceTabs")); });
})();
