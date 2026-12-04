/* Ординатор · ВКК — кабинет главврача (13 пунктов формы 043/у + оценка риска КоАП / ЗоЗПП) */
'use strict';

const DEMO_CARDS = [
  {
    id: 'К-101',
    doctorId: 'doc1',
    doctorName: 'Врач №1 · Хирург',
    visitTitle: 'Удаление 38 и 37 (объединённый дневник)',
    time: '09:40',
    rawText: 'Прием хирурга. Жал: ноющ боль в обл 38,37. Об: слизистая без отека, 38 полуретенирован, 37 разрушен на 2/3. КТ смотрел: корни 38 дистопиров., близко к н/ч каналу, 37 - периапик очаг. Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37. Анамнез: аллерг. отрицает, ГБ и СД нет. ИДС на удаление подп. Под проводн. анестезией Ультракаином удалены 38 и 37 атравм, лунки кюретир., гемостаз альвостазом, швы викрил 4-0. Назн: найз при болях, полоскания мирамистином. Рекомендации даны устно. Явка 10.12 снятие швов.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: ноющ боль в обл 38,37. Об: слизистая без отека, 38 полуретенирован, 37 разрушен на 2/3.', note: 'Жалобы и локальный статус указаны.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'ok', label: 'ОК', quote: 'Дз: K01.1 Ретенция 38, K04.5 Хр периодонтит 37.', note: 'Коды МКБ-10 для обоих зубов указаны.' },
      { name: '3. Описание снимка / КТ ДО', status: 'ok', label: 'ОК', quote: 'КТ смотрел: корни 38 дистопиров., близко к н/ч каналу, 37 - периапик очаг.', note: 'Положение корней и очаг до удаления описаны.' },
      { name: '4. Аллергоанамнез', status: 'ok', label: 'ОК', quote: 'Анамнез: аллерг. отрицает', note: 'Отсутствие аллергии зафиксировано.' },
      { name: '5. Хронические заболевания', status: 'ok', label: 'ОК', quote: 'ГБ и СД нет.', note: 'Сопутствующий статус отражён.' },
      { name: '6. Согласованный план лечения и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Нет записи о согласовании плана лечения/этапов и подписи пациента.' },
      { name: '7. Вид анестезии', status: 'ok', label: 'ОК', quote: 'Под проводн. анестезией', note: 'Проводниковая анестезия указана.' },
      { name: '8. Препарат, % и мл анестетика', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Ультракаином', note: 'Дописать концентрацию (напр. 4% 1:100 000) и объём (мл).' },
      { name: '9. ИДС на основное вмешательство', status: 'ok', label: 'ОК', quote: 'ИДС на удаление подп.', note: 'Подтверждено.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'ИДС на удаление подп.', note: 'Не выделено отдельное подписанное ИДС на местную анестезию.' },
      { name: '11. Ход манипуляции и материалы', status: 'ok', label: 'ОК', quote: 'удалены 38 и 37 атравм, лунки кюретир., гемостаз альвостазом, швы викрил 4-0.', note: 'Этапы удаления и материалы указаны.' },
      { name: '12. Дозировки и длительность назначений', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Назн: найз при болях, полоскания мирамистином.', note: 'Указать дозировку (мг), кратность приёма и длительность.' },
      { name: '13. Письменные рекомендации и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Рекомендации даны устно.', note: 'Нет письменной памятки и подписи пациента об ознакомлении.' }
    ]
  },
  {
    id: 'К-102',
    doctorId: 'doc2',
    doctorName: 'Врач №2 · Терапевт',
    visitTitle: 'Пульпит 16 + кариес 15 (сокращения)',
    time: '10:30',
    rawText: 'Жал: боль от гор. 16з. Об: 16 глубокая кар. полость, перкус +/-, 15 медиально кариес дентина. Дз: К04.0, К02.1. Анест. Скандонест 3% 1.8мл. 16 экстирп. пульпы, 3 канала пройд., расш., мед.обр. NaOCl 3%, пломб. гуттаперчей + АН+, вр.пломба. 15 преп., пломба Estelite. Рентген-контроль каналов ОК. На дом лекарства не назначались. Явка через 5дн.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: боль от гор. 16з. Об: 16 глубокая кар. полость, перкус +/-, 15 медиально кариес дентина.', note: 'Жалобы и объективный статус обоих зубов есть.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'ok', label: 'ОК', quote: 'Дз: К04.0, К02.1.', note: 'Коды МКБ-10 указаны.' },
      { name: '3. Описание снимка / КТ ДО', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Рентген-контроль каналов ОК.', note: 'Есть только контроль пломбировки, но нет описания исходного снимка ДО лечения.' },
      { name: '4. Аллергоанамнез', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Добавить переносимость анестетиков / отсутствие аллергий.' },
      { name: '5. Хронические заболевания', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Нет сведений о сопутствующих заболеваниях.' },
      { name: '6. Согласованный план лечения и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Не зафиксирован согласованный план лечения и подпись пациента.' },
      { name: '7. Вид анестезии', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Анест. Скандонест 3% 1.8мл.', note: 'Указать буквальный способ обезболивания (инфильтрационная / проводниковая).' },
      { name: '8. Препарат, % и мл анестетика', status: 'ok', label: 'ОК', quote: 'Скандонест 3% 1.8мл.', note: 'Препарат, 3% и 1.8 мл указаны.' },
      { name: '9. ИДС на основное вмешательство', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Отметка об ИДС на эндодонтическое лечение отсутствует.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Отметка об ИДС на анестезию отсутствует.' },
      { name: '11. Ход манипуляции и материалы', status: 'ok', label: 'ОК', quote: '16 экстирп. пульпы, 3 канала пройд... пломб. гуттаперчей + АН+, 15 пломба Estelite.', note: 'Протокол каналов и пломбирования описан.' },
      { name: '12. Дозировки и длительность назначений', status: 'na', label: 'НЕ ТРЕБУЕТСЯ', quote: 'На дом лекарства не назначались.', note: 'Врач явно зафиксировал, что медикаменты не назначались.' },
      { name: '13. Письменные рекомендации и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Явка через 5дн.', note: 'Нет письменных рекомендаций (режим, тревожные симптомы) и подписи.' }
    ]
  },
  {
    id: 'К-103',
    doctorId: 'doc3',
    doctorName: 'Врач №3 · Имплантолог',
    visitTitle: 'Имплантация 36 + синус-лифтинг 26',
    time: '12:00',
    rawText: 'Пац 49л. Жал: отсутствие жевательных зубов слева. Об: дефекты зубного ряда в обл 26, 36. План лечения (имплантация 26, 36 и последующее протезирование) согласован и подписан пациентом. Д-з K08.1 Отсутствие 36, 26. КЛКТ от 01.12.26. ИДС на операцию и ИДС на анестезию подписаны. Под инфильтрационной анестезией Ubistesin forte 4% 1:100000 3,4 мл проведен закрытый синус-лифтинг в обл 26 с графтом Bio-Oss 0.5г и установка имплантата 4.1x10 в поз 26 и 4.8x10 в поз 36, формирователи десны, ушито нейлоном 5-0. Назн: Амоксиклав 875/125 мг по 1 таб 2р/д 5 дней, Ибупрофен 400 мг до 2р/д при боли 3 дня. Письменная памятка выдана на руки, подпись пациента получена.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: отсутствие жевательных зубов слева. Об: дефекты зубного ряда в обл 26, 36.', note: 'Указано.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'ok', label: 'ОК', quote: 'Д-з K08.1 Отсутствие 36, 26.', note: 'Полное совпадение.' },
      { name: '3. Описание снимка / КТ ДО', status: 'warn', label: 'ЧАСТИЧНО', quote: 'КЛКТ от 01.12.26.', note: 'Указана только дата КЛКТ — дописать высоту кости и состояние пазухи.' },
      { name: '4. Аллергоанамнез', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Не указан аллергоанамнез (критично при назначении Амоксиклава).' },
      { name: '5. Хронические заболевания', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Не указаны сопутствующие заболевания.' },
      { name: '6. Согласованный план лечения и подпись', status: 'ok', label: 'ОК', quote: 'План лечения (имплантация 26, 36...) согласован и подписан пациентом.', note: 'План согласован под подпись.' },
      { name: '7. Вид анестезии', status: 'ok', label: 'ОК', quote: 'Под инфильтрационной анестезией', note: 'Способ обезболивания указан.' },
      { name: '8. Препарат, % и мл анестетика', status: 'ok', label: 'ОК', quote: 'Ubistesin forte 4% 1:100000 3,4 мл', note: 'Полный протокол.' },
      { name: '9. ИДС на основное вмешательство', status: 'ok', label: 'ОК', quote: 'ИДС на операцию', note: 'Подтверждено.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'ok', label: 'ОК', quote: 'и ИДС на анестезию подписаны.', note: 'Подтверждено.' },
      { name: '11. Ход манипуляции и материалы', status: 'ok', label: 'ОК', quote: 'закрытый синус-лифтинг с Bio-Oss 0.5г, имплантаты 4.1x10 и 4.8x10, нейлон 5-0.', note: 'Подробный операционный протокол.' },
      { name: '12. Дозировки и длительность назначений', status: 'ok', label: 'ОК', quote: 'Амоксиклав 875/125 мг по 1 таб 2р/д 5 дней...', note: 'Препараты, дозы и длительность на месте.' },
      { name: '13. Письменные рекомендации и подпись', status: 'ok', label: 'ОК', quote: 'Письменная памятка выдана на руки, подпись пациента получена.', note: 'Зафиксировано.' }
    ]
  },
  {
    id: 'К-104',
    doctorId: 'doc4',
    doctorName: 'Врач №4 · Хирург',
    visitTitle: 'Периапикальный абсцесс 46 (эталон 13/13)',
    time: '13:30',
    rawText: 'Пац., 56л. Жал: острая пульсирующая боль в 46. Об: зубная формула — коронка 46 разрушена ниже уровня десны, перкуссия резко болезненна. Дз: K04.6 Периапикальный абсцесс 46 зуба. КЛКТ от 03.12: на дистальном корне 46 очаг деструкции 6х5 мм, до нижнечелюстного канала 3.5 мм. Анамнез: СД 2 типа компенсированный (метформин 1000 мг), аллергий на лекарства не отмечает. План лечения (атравматичное удаление 46, смета этапов) согласован, подпись пациента под планом имеется. Оформлены и подписаны отдельные ИДС на удаление зуба и на местную анестезию. Проводниковая + инфильтрационная анестезия Артикаин Инибса 4% 1:100000 3.4 мл. Ход: удаление 46 с разъединением корней, кюретаж лунки, швы кетгут 4-0. Назн: Ципрофлоксацин 500 мг 2р/сут 5 дней, Нимесил 100 мг 1-2р/сут 3 дня. Письменные рекомендации (холод, щадящая диета, запрет полосканий 24ч, красные флаги) выданы на руки, подпись пациента в карте имеется.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: острая пульсирующая боль в 46. Об: зубная формула — коронка 46 разрушена...', note: 'Жалобы, статус и формула на месте.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'ok', label: 'ОК', quote: 'Дз: K04.6 Периапикальный абсцесс 46 зуба.', note: 'Заполнено полностью.' },
      { name: '3. Описание снимка / КТ ДО', status: 'ok', label: 'ОК', quote: 'очаг деструкции 6х5 мм, до нижнечелюстного канала 3.5 мм.', note: 'Размеры и анатомия описаны.' },
      { name: '4. Аллергоанамнез', status: 'ok', label: 'ОК', quote: 'аллергий на лекарства не отмечает.', note: 'Указано.' },
      { name: '5. Хронические заболевания', status: 'ok', label: 'ОК', quote: 'СД 2 типа компенсированный (метформин 1000 мг)', note: 'Зафиксировано с базовой терапией.' },
      { name: '6. Согласованный план лечения и подпись', status: 'ok', label: 'ОК', quote: 'План лечения согласован, подпись пациента под планом имеется.', note: 'Подтверждено.' },
      { name: '7. Вид анестезии', status: 'ok', label: 'ОК', quote: 'Проводниковая + инфильтрационная анестезия', note: 'Указаны оба способа.' },
      { name: '8. Препарат, % и мл анестетика', status: 'ok', label: 'ОК', quote: 'Артикаин Инибса 4% 1:100000 3.4 мл.', note: 'Полный протокол.' },
      { name: '9. ИДС на основное вмешательство', status: 'ok', label: 'ОК', quote: 'отдельные ИДС на удаление зуба', note: 'Подписано.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'ok', label: 'ОК', quote: 'и на местную анестезию.', note: 'Подписано.' },
      { name: '11. Ход манипуляции и материалы', status: 'ok', label: 'ОК', quote: 'удаление 46 с разъединением корней, кюретаж лунки, швы кетгут 4-0.', note: 'Полный протокол операции.' },
      { name: '12. Дозировки и длительность назначений', status: 'ok', label: 'ОК', quote: 'Ципрофлоксацин 500 мг 2р/сут 5 дней, Нимесил 100 мг 1-2р/сут 3 дня.', note: 'Полностью.' },
      { name: '13. Письменные рекомендации и подпись', status: 'ok', label: 'ОК', quote: 'Письменные рекомендации... выданы на руки, подпись пациента в карте имеется.', note: 'Полностью.' }
    ]
  },
  {
    id: 'К-105',
    doctorId: 'doc2',
    doctorName: 'Врач №2 · Терапевт',
    visitTitle: 'Кариес 26 + клиновидный дефект 27',
    time: '15:10',
    rawText: 'Жал: реакция на холодное 26, 27. Об: 26 кариозная полость на жевательной пов., 27 дефект в пришеечной обл. Дз: K02.1 Кариес дентина 26 зуба, также проведено лечение клиновидного дефекта 27 зуба. ОПТГ до лечения: на 26 глубокая кариозная полость без сообщения с полостью зуба, периапикально без изменений. Аллерг. анамнез не отягощен, хрон. заболеваний со слов нет. План лечения 26 и 27 обсуждён. ИДС на терапевтическое лечение и анестезию подписаны. Инфильтрационная анестезия Септанест 4% 1:100000 1.7 мл. Преп, адгезив, пломбирование Filtek Ultimate. Письменные рекомендации по уходу выданы на руки, подпись пациента имеется.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'ok', label: 'ОК', quote: 'Жал: реакция на холодное 26, 27. Об: 26 кариозная полость... 27 дефект', note: 'Статус указан.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'warn', label: 'ЧАСТИЧНО', quote: 'K02.1 Кариес дентина 26 зуба, также проведено лечение клиновидного дефекта 27', note: 'Для зуба 27 не проставлен код МКБ-10 (K03.1).' },
      { name: '3. Описание снимка / КТ ДО', status: 'ok', label: 'ОК', quote: 'ОПТГ до лечения: на 26 глубокая кариозная полость... периапикально без изменений.', note: 'Снимок до лечения описан.' },
      { name: '4. Аллергоанамнез', status: 'ok', label: 'ОК', quote: 'Аллерг. анамнез не отягощен', note: 'Зафиксировано.' },
      { name: '5. Хронические заболевания', status: 'ok', label: 'ОК', quote: 'хрон. заболеваний со слов нет.', note: 'Зафиксировано.' },
      { name: '6. Согласованный план лечения и подпись', status: 'warn', label: 'ЧАСТИЧНО', quote: 'План лечения 26 и 27 обсуждён.', note: 'Указано «обсуждён», но нет отметки о письменной подписи пациента под планом.' },
      { name: '7. Вид анестезии', status: 'ok', label: 'ОК', quote: 'Инфильтрационная анестезия', note: 'Способ указан.' },
      { name: '8. Препарат, % и мл анестетика', status: 'ok', label: 'ОК', quote: 'Септанест 4% 1:100000 1.7 мл.', note: 'Полный протокол.' },
      { name: '9. ИДС на основное вмешательство', status: 'ok', label: 'ОК', quote: 'ИДС на терапевтическое лечение', note: 'Оформлено.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'ok', label: 'ОК', quote: 'и анестезию подписаны.', note: 'Оформлено.' },
      { name: '11. Ход манипуляции и материалы', status: 'ok', label: 'ОК', quote: 'Преп, адгезив, пломбирование Filtek Ultimate.', note: 'Материалы и этапы описаны.' },
      { name: '12. Дозировки и длительность назначений', status: 'na', label: 'НЕ ТРЕБУЕТСЯ', quote: 'Пломбирование Filtek Ultimate', note: 'Препараты на дом не требовались.' },
      { name: '13. Письменные рекомендации и подпись', status: 'ok', label: 'ОК', quote: 'Письменные рекомендации... выданы на руки, подпись пациента имеется.', note: 'Зафиксировано.' }
    ]
  },
  {
    id: 'К-106',
    doctorId: 'doc1',
    doctorName: 'Врач №1 · Хирург',
    visitTitle: 'Острая боль 46 («укол и лекарство»)',
    time: '17:20',
    rawText: 'Пац., острая боль. Зуб 46 болит при накусывании. Сделали укол, вскрыли, полож. лекарство, постав. временную. Аллергия на новокаин! Сказал пить обезбол и прийти в пт. Снимок потом сделаем.',
    checks: [
      { name: '1. Жалобы, статус и зубная формула', status: 'warn', label: 'ЧАСТИЧНО', quote: 'острая боль. Зуб 46 болит при накусывании.', note: 'Указана жалоба, но отсутствует объективный статус и зубная формула.' },
      { name: '2. Диагноз МКБ-10 по каждому зубу', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Зуб 46 болит при накусывании.', note: 'Указать диагноз и код МКБ-10 (напр. K04.4 / K04.5).' },
      { name: '3. Описание снимка / КТ ДО', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Снимок потом сделаем.', note: 'Вмешательство выполнено без диагностического снимка.' },
      { name: '4. Аллергоанамнез', status: 'ok', label: 'ОК', quote: 'Аллергия на новокаин!', note: 'Аллергия отмечена.' },
      { name: '5. Хронические заболевания', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Не указаны сопутствующие заболевания.' },
      { name: '6. Согласованный план лечения и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Нет согласованного плана лечения и подписи.' },
      { name: '7. Вид анестезии', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Сделали укол', note: 'Указать вид обезболивания (проводниковая / инфильтрационная).' },
      { name: '8. Препарат, % и мл анестетика', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'Сделали укол', note: 'Критичный пропуск при аллергии на новокаин: нет препарата, % и мл!' },
      { name: '9. ИДС на основное вмешательство', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Нет отметки о подписанном ИДС.' },
      { name: '10. Отдельное ИДС на анестезию', status: 'miss', label: 'ПРОПУЩЕНО', quote: '—', note: 'Нет отдельного ИДС на анестезию.' },
      { name: '11. Ход манипуляции и материалы', status: 'warn', label: 'ЧАСТИЧНО', quote: 'вскрыли, полож. лекарство, постав. временную.', note: 'Не указаны названия девитализирующей пасты/препарата и пломбировочного материала.' },
      { name: '12. Дозировки и длительность назначений', status: 'warn', label: 'ЧАСТИЧНО', quote: 'Сказал пить обезбол', note: 'Указать препарат, дозу в мг, кратность и курс.' },
      { name: '13. Письменные рекомендации и подпись', status: 'miss', label: 'ПРОПУЩЕНО', quote: 'и прийти в пт.', note: 'Нет письменных рекомендаций и подписи пациента.' }
    ]
  }
];

let cardsState = JSON.parse(JSON.stringify(DEMO_CARDS));
let selectedDoctorId = 'all';
let statusFilter = 'all';
let selectedCardId = cardsState[0].id;
let localApiOnline = false;

document.addEventListener('DOMContentLoaded', () => {
  probeLocalServer();
  renderAll();
  initCustomCheck();
});

async function probeLocalServer() {
  if (!window.location.search.includes('local=1')) return;
  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 900);
    const r = await fetch('http://127.0.0.1:8780/health', { signal: ctrl.signal });
    if (r.ok) {
      localApiOnline = true;
      const pill = document.getElementById('conn-pill');
      if (pill) {
        pill.innerHTML = '<span class="dot dot-local"></span> Локальный контур MedGemma подключён (127.0.0.1)';
      }
    }
  } catch (_) {}
}

function classifyCard(card) {
  const missCount = card.checks.filter(x => x.status === 'miss').length;
  const warnCount = card.checks.filter(x => x.status === 'warn').length;
  const okCount = card.checks.filter(x => x.status === 'ok' || x.status === 'na').length;
  const tier = missCount > 0 ? 'miss' : (warnCount > 0 ? 'warn' : 'ok');

  // Правовой риск по ст. 14.1 КоАП РФ и ЗоЗПП (пункты 3=снимок, 8=%/мл, 9=ИДС леч., 10=ИДС анест.)
  const s3 = card.checks[2]?.status;
  const s8 = card.checks[7]?.status;
  const s9 = card.checks[8]?.status;
  const s10 = card.checks[9]?.status;
  const highRisk = s9 === 'miss' || s10 === 'miss' || s3 === 'miss' || s8 === 'miss';

  let legalRisk = {
    level: 'low',
    cls: 'badge-ok',
    short: 'Защищена (13/13)',
    badge: 'Минимальный риск · форма 043/у закрыта',
    summary: 'Все 13 пунктов подтверждены: карта выдержит проверку Росздравнадзора и экспертизу качества в суде.'
  };
  if (highRisk) {
    legalRisk = {
      level: 'high',
      cls: 'badge-miss',
      short: 'Риск до 200 тыс. ₽',
      badge: 'Риск до 200 000 ₽ (ч. 4 ст. 14.1 КоАП + иск по ЗоЗПП)',
      summary: 'Отсутствуют ключевые ИДС/снимок/детали анестезии — возможна квалификация как грубого нарушения (до 200 тыс. ₽ или приостановка) и взыскание по ЗоЗПП.'
    };
  } else if (missCount > 0 || warnCount > 0) {
    legalRisk = {
      level: 'medium',
      cls: 'badge-warn',
      short: 'Риск 30–40 тыс. ₽',
      badge: 'Риск 30 000–40 000 ₽ (ч. 3 ст. 14.1 КоАП + ЗоЗПП)',
      summary: 'ИДС на месте, но неполные графы (код 2-го зуба / подпись плана / дозы / статус) несут риск штрафа по ч. 3 ст. 14.1 КоАП и ослабляют защиту клиники в суде.'
    };
  }

  return { missCount, warnCount, okCount, tier, pct: Math.round((okCount / card.checks.length) * 100), legalRisk };
}

const AMENDMENT_TEMPLATES = {
  1: 'Жалобы и статус: жалобы — [указать жалобы]; объективно — [указать осмотр, перкуссию, слизистую]; зубная формула — [указать состояние поражённых зубов].',
  2: 'Диагноз по МКБ-10: [указать код МКБ-10 и номер каждого зуба, напр. K02.1 / K04.5].',
  3: 'Лучевая диагностика ДО вмешательства: [указать вид снимка: визиограмма / ОПТГ / КЛКТ и дату]; описание — [указать состояние корней, периапикальных тканей, кости/пазухи или письменный отказ пациента].',
  4: 'Аллергоанамнез: [указать выявленные аллергии или «аллергические реакции на медикаменты со слов пациента отрицает»].',
  5: 'Хронические и сопутствующие заболевания: [указать СД, ГБ, ИБС и др. или «со слов пациента отрицает»].',
  6: 'План лечения: [указать этапы, альтернативы и риски лечения]; план согласован с пациентом до начала работ, подпись пациента под планом — [указать: получена / дата].',
  7: 'Вид анестезии: [указать: инфильтрационная / проводниковая / аппликационная / анестезия не проводилась].',
  8: 'Анестетик и дозировка: [указать препарат], концентрация [указать %], объём [указать мл] (при наличии вазоконстриктора — [указать 1:100000 / 1:200000]).',
  9: 'ИДС на основное вмешательство: информированное добровольное согласие на [указать вмешательство] разъяснено и подписано пациентом — [указать: да / дата].',
  10: 'Отдельное ИДС на анестезию: информированное добровольное согласие на местную анестезию разъяснено и подписано отдельно — [указать: да / дата].',
  11: 'Ход манипуляции и материалы: [указать этапы вмешательства, обработку каналов/лунки, применённые пломбировочные/шовные материалы или имплантаты].',
  12: 'Назначения на дом: [указать препарат, дозировку в мг, кратность и длительность курса в днях, либо «медикаментозное лечение на дом не назначалось»].',
  13: 'Рекомендации: письменная памятка с рекомендациями выдана пациенту на руки, подпись пациента об ознакомлении — [указать: получена / дата].'
};

function buildAmendmentDraft(checks) {
  const lines = [];
  checks.forEach((item, idx) => {
    const pid = idx + 1;
    if ((item.status === 'miss' || item.status === 'warn') && AMENDMENT_TEMPLATES[pid]) {
      lines.push(`- ${AMENDMENT_TEMPLATES[pid]}`);
    }
  });
  if (!lines.length) return '';
  return 'ЧЕРНОВИК ДОРАБОТКИ (заполните [указать ...] реальными данными врача перед вставкой в МИС):\n' + lines.join('\n');
}

function copyTextWithToast(text, successMsg) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => {
        fallbackCopy(text);
        showToast(successMsg);
      }
    );
  } else {
    fallbackCopy(text);
    showToast(successMsg);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  ta.remove();
}

function renderAll() {
  renderKpi();
  renderDoctorsMatrix();
  renderCardsList();
  renderInspector();
}

function renderKpi() {
  const total = cardsState.length;
  let pureOk = 0, partial = 0, critical = 0;
  cardsState.forEach(c => {
    const { legalRisk } = classifyCard(c);
    if (legalRisk.level === 'low') pureOk++;
    else if (legalRisk.level === 'medium') partial++;
    else critical++;
  });
  setText('kpi-total', String(total));
  setText('kpi-ok', String(pureOk));
  setText('kpi-warn', String(partial));
  setText('kpi-miss', String(critical));
}

function renderDoctorsMatrix() {
  const wrap = document.getElementById('doctors-matrix');
  if (!wrap) return;

  const map = new Map();
  cardsState.forEach(c => {
    if (!map.has(c.doctorId)) {
      map.set(c.doctorId, { id: c.doctorId, name: c.doctorName, cards: [], ok: 0, checks: 0, misses: 0, warns: 0, high: 0 });
    }
    const g = map.get(c.doctorId);
    g.cards.push(c);
    const s = classifyCard(c);
    g.ok += s.okCount;
    g.checks += c.checks.length;
    g.misses += s.missCount;
    g.warns += s.warnCount;
    if (s.legalRisk.level === 'high') g.high++;
  });

  const docs = Array.from(map.values());
  wrap.innerHTML = docs.map(d => {
    const pct = d.checks ? Math.round((d.ok / d.checks) * 100) : 100;
    const badgeCls = d.high > 0 ? 'badge-miss' : ((d.misses > 0 || d.warns > 0) ? 'badge-warn' : 'badge-ok');
    const active = selectedDoctorId === d.id;
    return `
      <button type="button" class="doc-stat-card ${active ? 'is-active' : ''}" data-doc-filter="${d.id}">
        <div class="doc-stat-top">
          <span class="doc-stat-name">${d.name}</span>
          <span class="badge ${badgeCls}">${pct}% ОК</span>
        </div>
        <div class="doc-stat-meta">Карт в смене: <strong>${d.cards.length}</strong></div>
        <div class="doc-stat-tags">
          ${d.misses ? `<span class="badge badge-miss">Пропуски: ${d.misses}</span>` : ''}
          ${d.warns ? `<span class="badge badge-warn">Уточнить: ${d.warns}</span>` : ''}
          ${!d.misses && !d.warns ? `<span class="badge badge-ok">Без замечаний</span>` : ''}
        </div>
      </button>
    `;
  }).join('');

  wrap.querySelectorAll('[data-doc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-doc-filter');
      selectedDoctorId = selectedDoctorId === id ? 'all' : id;
      const matching = getFilteredCards();
      if (matching.length && !matching.some(x => x.id === selectedCardId)) {
        selectedCardId = matching[0].id;
      }
      renderAll();
    });
  });
}

function getFilteredCards() {
  return cardsState.filter(c => {
    if (selectedDoctorId !== 'all' && c.doctorId !== selectedDoctorId) return false;
    const { legalRisk } = classifyCard(c);
    if (statusFilter === 'high' && legalRisk.level !== 'high') return false;
    if (statusFilter === 'medium' && legalRisk.level !== 'medium') return false;
    if (statusFilter === 'low' && legalRisk.level !== 'low') return false;
    return true;
  });
}

function renderCardsList() {
  const filtersWrap = document.getElementById('card-status-filters');
  if (filtersWrap) {
    const opts = [
      { id: 'all', label: 'Все карты' },
      { id: 'high', label: 'Риск до 200 тыс.' },
      { id: 'medium', label: 'Риск 30–40 тыс.' },
      { id: 'low', label: 'Защищены (13/13)' }
    ];
    filtersWrap.innerHTML = opts.map(o => `
      <button type="button" class="chip-btn ${statusFilter === o.id ? 'is-active' : ''}" data-st-filter="${o.id}">${o.label}</button>
    `).join('');
    if (selectedDoctorId !== 'all') {
      filtersWrap.innerHTML += `<button type="button" class="chip-btn" id="clear-doc-btn">Сбросить фильтр врача ✕</button>`;
    }
    filtersWrap.querySelectorAll('[data-st-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        statusFilter = btn.getAttribute('data-st-filter');
        const list = getFilteredCards();
        if (list.length && !list.some(x => x.id === selectedCardId)) selectedCardId = list[0].id;
        renderCardsList();
        renderInspector();
      });
    });
    document.getElementById('clear-doc-btn')?.addEventListener('click', () => {
      selectedDoctorId = 'all';
      renderAll();
    });
  }

  const listWrap = document.getElementById('cards-list');
  if (!listWrap) return;
  const filtered = getFilteredCards();
  if (!filtered.length) {
    listWrap.innerHTML = '<div style="padding:16px; color:var(--muted); font-size:0.86rem;">Нет карт по выбранному фильтру.</div>';
    return;
  }

  listWrap.innerHTML = filtered.map(c => {
    const st = classifyCard(c);
    return `
      <button type="button" class="record-btn ${c.id === selectedCardId ? 'is-active' : ''}" data-card-id="${c.id}">
        <div class="record-top">
          <span class="record-id">${c.id} · ${c.visitTitle}</span>
          <span class="badge ${st.legalRisk.cls}">${st.legalRisk.short}</span>
        </div>
        <div class="record-doc">${c.doctorName} · ${c.time} · ОК ${st.okCount}/${c.checks.length}</div>
        <div class="record-snippet">${c.rawText}</div>
      </button>
    `;
  }).join('');

  listWrap.querySelectorAll('[data-card-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCardId = btn.getAttribute('data-card-id');
      renderCardsList();
      renderInspector();
      if (window.innerWidth < 1024) {
        document.getElementById('card-inspector')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function renderInspector() {
  const box = document.getElementById('card-inspector');
  if (!box) return;
  const c = cardsState.find(x => x.id === selectedCardId) || cardsState[0];
  if (!c) return;
  const st = classifyCard(c);
  const draftText = typeof c.amendmentDraft === 'string' ? c.amendmentDraft : buildAmendmentDraft(c.checks);

  const draftHtml = draftText
    ? `
      <div class="draft-box">
        <div class="draft-head">
          <strong style="font-size:0.86rem; color:var(--pine);">Безопасный черновик доработки для врача</strong>
          <span class="badge badge-warn">Врач заполняет [указать ...]</span>
        </div>
        <p class="draft-hint">«Ординатор» сам ничего в карту не дописывает и не выдумывает дозы или подписи — ниже готовый шаблон по пропущенным пунктам. Врач вписывает реальные данные и переносит блок в МИС.</p>
        <textarea id="draft-textarea" class="draft-textarea" rows="5" aria-label="Черновик доработки карты">${escapeHtml(draftText)}</textarea>
        <div class="draft-foot">
          <button type="button" class="btn btn-primary" id="copy-draft-btn">Скопировать черновик в МИС</button>
          <button type="button" class="btn btn-soft" id="reset-draft-btn">Сбросить шаблон</button>
        </div>
      </div>
    `
    : `<div class="draft-box draft-ok">Доработка не требуется — все 13 пунктов формы № 043/у подтверждены.</div>`;

  box.innerHTML = `
    <div class="panel-head" style="margin-bottom:8px;">
      <div>
        <div style="font-size:0.75rem; font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:0.06em;">${c.id} · ${c.doctorName} · ${c.time}</div>
        <h3 class="panel-title">${c.visitTitle}</h3>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
        <span class="badge badge-ok">ОК: ${st.okCount}</span>
        ${st.warnCount ? `<span class="badge badge-warn">Частично: ${st.warnCount}</span>` : ''}
        ${st.missCount ? `<span class="badge badge-miss">Пропущено: ${st.missCount}</span>` : ''}
      </div>
    </div>

    <div class="risk-banner risk-${st.legalRisk.level}">
      <strong style="display:block; margin-bottom:2px;">${st.legalRisk.badge}</strong>
      <span>${st.legalRisk.summary}</span>
    </div>

    <div class="raw-box">
      <strong style="display:block; font-size:0.76rem; color:var(--muted); margin-bottom:4px; text-transform:uppercase;">Текст записи из карты:</strong>
      ${escapeHtml(c.rawText)}
    </div>

    ${draftHtml}

    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
      <strong style="font-size:0.9rem; color:var(--pine);">Разбор по 13 пунктам (форма № 043/у):</strong>
      <button type="button" class="btn btn-soft" id="copy-remarks-btn">Скопировать замечания врачу</button>
    </div>

    <div class="checklist-items">
      ${c.checks.map(item => `
        <div class="chk-item st-${item.status}">
          <div class="chk-item-top">
            <span class="chk-name">${item.name}</span>
            <span class="badge badge-${item.status}">${item.label}</span>
          </div>
          <div class="chk-quote">${escapeHtml(item.quote)}</div>
          <div class="chk-note">${item.note}</div>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('copy-draft-btn')?.addEventListener('click', () => {
    const ta = document.getElementById('draft-textarea');
    const val = (ta?.value || '').trim();
    if (!val) {
      showToast('Поле черновика пустое');
      return;
    }
    const msg = /\[указать/i.test(val)
      ? 'Черновик скопирован — замените поля [указать ...] реальными данными перед вставкой в МИС'
      : 'Готовая доработка скопирована для вставки в МИС';
    copyTextWithToast(val, msg);
  });

  document.getElementById('reset-draft-btn')?.addEventListener('click', () => {
    const ta = document.getElementById('draft-textarea');
    if (ta) {
      ta.value = draftText;
      showToast('Шаблон черновика восстановлен');
    }
  });

  document.getElementById('copy-remarks-btn')?.addEventListener('click', () => {
    const gaps = c.checks.filter(x => x.status === 'miss' || x.status === 'warn');
    const txt = gaps.length === 0
      ? `Карта ${c.id} (${c.visitTitle}) проверена: замечаний нет (13/13 ОК).`
      : `Доработка карты ${c.id} (${c.visitTitle}, ${c.doctorName}) — ${st.legalRisk.badge}:\n` +
        gaps.map((g, idx) => `${idx + 1}) ${g.name} [${g.label}]: ${g.note}`).join('\n');

    copyTextWithToast(txt, 'Замечания для врача скопированы');
  });
}

// ==========================================
// ЧЕСТНАЯ ПРЕДПРОВЕРКА СВОЕЙ ЗАПИСИ В БРАУЗЕРЕ (13 ПУНКТОВ)
// ==========================================
function initCustomCheck() {
  const runBtn = document.getElementById('custom-run-btn');
  const fileInp = document.getElementById('custom-file');
  const txtEl = document.getElementById('custom-input');

  fileInp?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (txtEl && typeof reader.result === 'string') {
        txtEl.value = reader.result.slice(0, 6000);
        showToast(`Файл «${f.name}» загружен в форму`);
      }
    };
    reader.readAsText(f, 'utf-8');
  });

  runBtn?.addEventListener('click', async () => {
    const raw = (txtEl?.value || '').trim();
    if (raw.length < 15) {
      showToast('Вставьте текст записи карты (не менее 15 символов)');
      return;
    }

    let checks = null;
    let amendmentDraft = null;
    if (localApiOnline) {
      try {
        const res = await fetch('http://127.0.0.1:8780/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: raw })
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.checks)) checks = data.checks;
          if (typeof data.amendment_draft === 'string') amendmentDraft = data.amendment_draft;
        }
      } catch (_) {}
    }

    if (!checks) {
      checks = runBrowserRuleCheck(raw);
    }

    const newId = `П-${100 + cardsState.length + 1}`;
    const newCard = {
      id: newId,
      doctorId: 'custom',
      doctorName: 'Своя проверка (обезличенно)',
      visitTitle: 'Загруженная запись',
      time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      rawText: raw,
      checks,
      ...(typeof amendmentDraft === 'string' ? { amendmentDraft } : {})
    };
    cardsState.unshift(newCard);
    selectedDoctorId = 'all';
    statusFilter = 'all';
    selectedCardId = newId;
    renderAll();
    showToast(`Запись ${newId} добавлена в разбор`);
  });
}

function runBrowserRuleCheck(text) {
  const findQuote = (re) => {
    const m = text.match(re);
    return m ? m[0].trim().replace(/^[.,;:\s]+|[.,;:\s]+$/g, '') : '—';
  };
  const hasCompl = /(?:жал:|жалоб)/i.test(text);
  const hasObjStatus = /(?:об:|объектив|формул|слизист|перкус|разрушен|полост)/i.test(text);
  const hasMkb = /[KК]\s*\d{2}(?:\.\d+)?/i.test(text);
  const hasXray = /(?:^|[^А-Яа-яЁё])(кт|клкт|оптг|рентген|визиогр|снимок)/i.test(text);
  const hasXrayDesc = /(очаг|деструкц|канал|корен|корн|пазух|кост|периапик|без изменен|без особен)/i.test(text);
  const hasAllergy = /(аллерг|непереносим)/i.test(text);
  const hasChronic = /(хрон|сопутств|диабет|гипертенз|заболев|(?:^|[^А-Яа-яЁё])(сд|гб|ибс|хсн)(?=$|[^А-Яа-яЁё]))/i.test(text);
  const hasPlan = /план\w*\s+лечен|этап\w*\s+лечен/i.test(text);
  const hasPlanSign = /(план[^\n.!?]{0,70}(?:подпис|соглас|утвержд)|(?:подпис|соглас)[^\n.!?]{0,50}план)/i.test(text);
  const hasAnesthType = /(инфильтрац|проводников|аппликац|торусальн|мандибуляр|интралигам)/i.test(text);
  const hasAnesthDrugName = /(артикаин|ультракаин|убистезин|ubistesin|септанест|скандонест|мепивакаин|лидокаин|новокаин)/i.test(text);
  const hasAnesthGeneric = hasAnesthDrugName || /(анестез|анест)/i.test(text);
  const hasAnesthDose = /(%|1:\d{4,6})/.test(text) && /(мл|ml)/i.test(text);
  const hasIdsMain = /(идс|информирован\w*\s+соглас)/i.test(text);
  const hasIdsAnesth = /(идс[^\n.!?]{0,80}анестез|анестез[^\n.!?]{0,40}идс|отдельн\w*\s+идс)/i.test(text);
  const hasProcDetails = /(преп|удален|кюретаж|швы|канал|пломб|имплант|синус|адгезив|экстирп|разъединен|ход[:\s])/i.test(text);
  const hasProcMaterial = /(гуттаперч|estelite|filtek|викрил|кетгут|нейлон|bio-oss|straumann|ab dental|натрия|naocl|альвостаз|пломб)/i.test(text);
  const hasNoRx = /(не\s+назначал|лекарства\s+не\s+треб)/i.test(text);
  const hasRx = /(назн|рек:|амокси|ципро|найз|нимесил|ибупроф|кеторол|мирамист|хлоргексид)/i.test(text);
  const hasRxDose = /(\d+\s*(?:мг|г|таб|капс|р\/д|р\/сут|раз))/.test(text) && /(\d+\s*(?:дн|сут|нед))/.test(text);
  const hasOralMemo = /(устно)/i.test(text);
  const hasWrittenSign = /(письмен|памятк)[^\n.!?]{0,90}(подпис|ознаком|получен|выдан)/i.test(text) && !hasOralMemo;

  return [
    {
      name: '1. Жалобы, статус и зубная формула',
      status: (hasCompl && hasObjStatus) ? 'ok' : ((hasCompl || hasObjStatus) ? 'warn' : 'miss'),
      label: (hasCompl && hasObjStatus) ? 'ОК' : ((hasCompl || hasObjStatus) ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(/(?:жал|об:|формул)(?:(?!\.\s|\.$)[^\n;!?]){0,70}/i),
      note: (hasCompl && hasObjStatus) ? 'Жалобы и объективный статус / формула найдены.' : 'Нужны и жалобы, и объективный осмотр / зубная формула.'
    },
    {
      name: '2. Диагноз МКБ-10 по каждому зубу',
      status: hasMkb ? 'ok' : (/зуб/i.test(text) ? 'warn' : 'miss'),
      label: hasMkb ? 'ОК' : (/зуб/i.test(text) ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(/(?:Д-?з[:\s]+)?(?:(?!\.\s|\.$)[^\n;!?]){0,25}[KК]\s*\d{2}(?:\.\d+)?(?:(?!\.\s|\.$)[^\n;!?]){0,35}/i),
      note: hasMkb ? 'Обнаружен код МКБ-10 (проверьте, указан ли код для каждого зуба).' : 'Не найден код МКБ-10 (напр. K02.1, K04.5).'
    },
    {
      name: '3. Описание снимка / КТ ДО',
      status: hasXray ? (hasXrayDesc ? 'ok' : 'warn') : 'miss',
      label: hasXray ? (hasXrayDesc ? 'ОК' : 'ЧАСТИЧНО') : 'ПРОПУЩЕНО',
      quote: findQuote(/(?:^|[^А-Яа-яЁё])(?:кт|клкт|оптг|рентген|визиогр|снимок)(?:(?!\.\s|\.$)[^\n;!?]){0,70}/i),
      note: hasXray ? (hasXrayDesc ? 'Снимок и описание анатомии найдены.' : 'Снимок упомянут — проверьте, есть ли описание корней/очага/пазухи.') : 'Нет упоминания снимка или его описания.'
    },
    {
      name: '4. Аллергоанамнез',
      status: hasAllergy ? 'ok' : 'miss',
      label: hasAllergy ? 'ОК' : 'ПРОПУЩЕНО',
      quote: findQuote(/(?:аллерг|непереносим)[^\n;,!?]{0,35}/i),
      note: hasAllergy ? 'Аллергостатус зафиксирован.' : 'Не отмечена переносимость препаратов / отрицание аллергий.'
    },
    {
      name: '5. Хронические заболевания',
      status: hasChronic ? 'ok' : 'miss',
      label: hasChronic ? 'ОК' : 'ПРОПУЩЕНО',
      quote: findQuote(/(?:хрон[^\n;,!?]{0,40}|сопутств[^\n;,!?]{0,40}|(?:диабет|гипертенз|(?:^|[^А-Яа-яЁё])(?:сд|гб|ибс|хсн)(?=$|[^А-Яа-яЁё]))[^\n;,!?]{0,30})/i),
      note: hasChronic ? 'Хронический статус указан.' : 'Отсутствует запись о сопутствующих заболеваниях (СД, ГБ и др.).'
    },
    {
      name: '6. Согласованный план лечения и подпись',
      status: hasPlan ? (hasPlanSign ? 'ok' : 'warn') : 'miss',
      label: hasPlan ? (hasPlanSign ? 'ОК' : 'ЧАСТИЧНО') : 'ПРОПУЩЕНО',
      quote: findQuote(/план\w*\s+лечен(?:(?!\.\s|\.$)[^\n;!?]){0,65}/i),
      note: hasPlan ? (hasPlanSign ? 'План лечения согласован под подпись пациента.' : 'План упомянут — добавьте отметку о подписи/согласовании пациентом.') : 'Не зафиксирован согласованный план лечения и подпись.'
    },
    {
      name: '7. Вид анестезии',
      status: hasAnesthType ? 'ok' : (hasAnesthGeneric ? 'warn' : 'miss'),
      label: hasAnesthType ? 'ОК' : (hasAnesthGeneric ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(hasAnesthType ? /(?:инфильтрац|проводников|аппликац|торусальн|мандибуляр|интралигам)(?:(?!\.\s|\.$)[^\n;!?]){0,55}/i : /(?:анестез|анест)(?:(?!\.\s|\.$)[^\n;!?]){0,55}/i),
      note: hasAnesthType ? 'Способ анестезии указан.' : 'Уточните буквальный вид анестезии (инфильтрационная / проводниковая).'
    },
    {
      name: '8. Препарат, % и мл анестетика',
      status: (hasAnesthGeneric && hasAnesthDose) ? 'ok' : (hasAnesthGeneric ? 'warn' : 'miss'),
      label: (hasAnesthGeneric && hasAnesthDose) ? 'ОК' : (hasAnesthGeneric ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(hasAnesthDrugName ? /(?:артикаин|ультракаин|убистезин|ubistesin|септанест|скандонест|мепивакаин|лидокаин|новокаин)(?:(?!\.\s|\.$)[^\n;!?]){0,45}/i : /(?:анестез|анест)(?:(?!\.\s|\.$)[^\n;!?]){0,55}/i),
      note: (hasAnesthGeneric && hasAnesthDose) ? 'Препарат, % и мл присутствуют.' : 'Укажите препарат, концентрацию (%) и точный объём (мл).'
    },
    {
      name: '9. ИДС на основное вмешательство',
      status: hasIdsMain ? 'ok' : 'miss',
      label: hasIdsMain ? 'ОК' : 'ПРОПУЩЕНО',
      quote: findQuote(/(?:идс|информирован\w*\s+соглас)(?:(?!\.\s|\.$)[^\n;!?]){0,65}/i),
      note: hasIdsMain ? 'Упоминание ИДС найдено.' : 'Не найдена отметка о подписанном ИДС.'
    },
    {
      name: '10. Отдельное ИДС на анестезию',
      status: hasIdsAnesth ? 'ok' : (hasIdsMain ? 'warn' : 'miss'),
      label: hasIdsAnesth ? 'ОК' : (hasIdsMain ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(/(?:идс(?:(?!\.\s|\.$)[^\n;!?]){0,70}анестез|отдельн\w*\s+идс)(?:(?!\.\s|\.$)[^\n;!?]){0,30}/i),
      note: hasIdsAnesth ? 'Отдельное ИДС на анестезию указано.' : 'Проверьте наличие отдельного ИДС на местную анестезию.'
    },
    {
      name: '11. Ход манипуляции и материалы',
      status: (hasProcDetails && hasProcMaterial) ? 'ok' : (hasProcDetails ? 'warn' : 'miss'),
      label: (hasProcDetails && hasProcMaterial) ? 'ОК' : (hasProcDetails ? 'ЧАСТИЧНО' : 'ПРОПУЩЕНО'),
      quote: findQuote(/(?:ход[:\s]|удален|преп|канал|пломб|синус|имплант)(?:(?!\.\s|\.$)[^\n;!?]){0,70}/i),
      note: (hasProcDetails && hasProcMaterial) ? 'Этапы и материалы зафиксированы.' : 'Укажите этапы лечения и применённые материалы/препараты.'
    },
    {
      name: '12. Дозировки и длительность назначений',
      status: hasNoRx ? 'na' : (hasRx ? (hasRxDose ? 'ok' : 'warn') : 'miss'),
      label: hasNoRx ? 'НЕ ТРЕБУЕТСЯ' : (hasRx ? (hasRxDose ? 'ОК' : 'ЧАСТИЧНО') : 'ПРОПУЩЕНО'),
      quote: findQuote(/(?:назн|не\s+назначал|амокси|ципро|найз|нимесил|ибупроф)(?:(?!\.\s|\.$)[^\n;!?]){0,75}/i),
      note: hasNoRx ? 'Назначения не требовались.' : (hasRxDose ? 'Дозы и курс указаны.' : 'При назначениях укажите дозу в мг, кратность и число дней.')
    },
    {
      name: '13. Письменные рекомендации и подпись',
      status: hasWrittenSign ? 'ok' : 'miss',
      label: hasWrittenSign ? 'ОК' : 'ПРОПУЩЕНО',
      quote: findQuote(/(?:письмен[^\n;.!?]{0,80}|памятк[^\n;.!?]{0,80}|рекомендац[^\n;.!?]{0,80})/i),
      note: hasWrittenSign ? 'Письменные рекомендации с подписью отмечены.' : 'Нужна фиксация выдачи письменной памятки и подписи пациента.'
    }
  ];
}

// ==========================================
// ЭКСПОРТ В CSV ДЛЯ EXCEL
// ==========================================
window.exportCsvReport = function () {
  const sep = ';';
  const rows = [['Карта', 'Врач', 'Визит', 'Полнота %', 'Пропущено', 'Частично', 'Правовой риск', 'Основные замечания', 'Черновик доработки']];
  cardsState.forEach(c => {
    const st = classifyCard(c);
    const notes = c.checks
      .filter(x => x.status === 'miss' || x.status === 'warn')
      .map(x => `${x.name}: ${x.note}`)
      .join(' | ');
    const draft = (typeof c.amendmentDraft === 'string' ? c.amendmentDraft : buildAmendmentDraft(c.checks)) || 'Доработка не требуется';
    rows.push([
      c.id,
      c.doctorName,
      c.visitTitle,
      String(st.pct),
      String(st.missCount),
      String(st.warnCount),
      st.legalRisk.badge,
      notes || 'Замечаний нет',
      draft.replace(/\n/g, ' ')
    ]);
  });

  const csv = '\uFEFF' + rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(sep)).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ordinator-vkk-smena.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('Сводка смены выгружена в CSV для Excel');
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__demoToastTimer);
  window.__demoToastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}
