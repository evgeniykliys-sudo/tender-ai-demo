/* ТендерИИ — интерактивный прототип системы анализа тендеров, подготовки заявок и поиска победителей */

const TENDERS = [
  {
    id: 't1',
    number: '0373100048226000142',
    law: '44-ФЗ · ЕИС',
    title: 'Поставка коммутационного и щитового оборудования для объекта капстроительства',
    customer: 'ГКУ «Дирекция инженерной инфраструктуры» (г. Москва)',
    deadline: '14.01.2027 10:00 МСК',
    nmck: 3480000,
    deliveryDaysRequired: 7,
    decision: 'participate',
    decisionLabel: 'Участвовать самим',
    confidence: 94,
    keyFinding: 'ТЗ п. 3.4.2 (≥10 кА) — заменён базовый автомат; Контракт п. 7.3 (7 дн.) — отсечён дешёвый поставщик',
    semanticTags: ['выключатель', 'автомат', 'аппарат защиты', 'шкаф', 'щит', 'оболочка', 'узип', 'гисп', '1875'],
    positions: [
      {
        customerName: 'Аппарат защиты модульный трёхполюсный 63А',
        matchedSku: 'ВА47-100 3P 63A х-ка C 10кА (IEK, ГИСП РФ)',
        rejectedSku: 'ВА47-29 3P 63A 4,5кА (1 180 ₽)',
        qty: 240,
        unit: 'шт',
        similarity: 96,
        synonymNote: 'Синоним: «аппарат защиты» → «автоматический выключатель»',
        status: 'replaced',
        statusLabel: 'Заменён по ТЗ п. 3.4.2',
        citeId: 'c1'
      },
      {
        customerName: 'Оболочка распределительная навесная герметичная 800×600×250',
        matchedSku: 'Шкаф монтажный ЩМП-4-0 IP65 УХЛ2 (сталь 1,5 мм, РФ)',
        rejectedSku: 'ЩМП-4 стандарт (сталь 1,2 мм)',
        qty: 45,
        unit: 'шт',
        similarity: 93,
        synonymNote: 'Синоним: «оболочка распределительная герметичная» → «шкаф монтажный IP65»',
        status: 'check',
        statusLabel: 'Проверить паспорт · п. 3.5.1',
        citeId: 'c4'
      },
      {
        customerName: 'Устройство защиты от импульсных перенапряжений класса II 3P+N',
        matchedSku: 'ОПС1-B 4P In=20кА (УЗИП класс II)',
        rejectedSku: null,
        qty: 90,
        unit: 'шт',
        similarity: 98,
        synonymNote: 'Аббревиатура: «УЗИП класс II» → «ОПС1-B»',
        status: 'ok',
        statusLabel: 'Полное соответствие',
        citeId: 'c3'
      }
    ],
    findings: [
      {
        id: 'c1',
        severity: 'critical',
        doc: 'ТЗ п. 3.4.2',
        title: 'Отключающая способность автомата не ниже 10 кА',
        impact: 'Дешёвый базовый аналог ВА47-29 (4,5 кА, 1 180 ₽) отклонён автоматически — подача с ним привела бы к отклонению заявки. Выбран ВА47-100 (10 кА, 2 890 ₽).',
        quoteBefore: '3.4.1. Номинальное рабочее напряжение 400 В, частота 50 Гц, крепление на DIN-рейку 35 мм.',
        quoteHighlight: '3.4.2. Номинальная предельная наибольшая отключающая способность (ПКС) аппаратов защиты на 63А — не менее 10 кА, времятоковая характеристика C, температурный диапазон эксплуатации от −40 до +50 °C.',
        quoteAfter: '3.4.3. Не допускается поставка изделий, бывших в эксплуатации или с истёкшим сроком хранения.'
      },
      {
        id: 'c2',
        severity: 'critical',
        doc: 'Контракт п. 7.3',
        title: 'Жёсткий срок поставки — 7 рабочих дней с даты подписания',
        impact: 'Самый дешёвый поставщик «ЭТМ-Про» (срок отгрузки 14 раб. дней) исключён системой, чтобы избежать штрафа и риска РНП. Выбран ТД «РусЭлектроСнаб» со складским наличием (3 дня).',
        quoteBefore: '7.2. Поставка осуществляется единой партией на склад грузополучателя в г. Москве.',
        quoteHighlight: '7.3. Срок поставки товара — не более 7 (семи) рабочих дней с даты заключения настоящего Контракта. За каждый день просрочки начисляется пеня в соответствии с ч. 7 ст. 34 Закона № 44-ФЗ.',
        quoteAfter: '7.4. Разгрузка товара на объекте осуществляется силами и средствами Поставщика.'
      },
      {
        id: 'c3',
        severity: 'warn',
        doc: 'Контракт п. 7.1',
        title: 'Применяется национальный режим по ПП РФ № 1875',
        impact: 'В составе заявки нужно указать номера реестровых записей ГИСП (РФ/ЕАЭС) для всех 3 позиций. Помечено как критичный документ в чек-листе заявки.',
        quoteBefore: '7.0. Требования к происхождению поставляемого оборудования.',
        quoteHighlight: '7.1. К закупке применяются ограничения и преимущества в соответствии с Постановлением Правительства РФ № 1875. Участник обязан приложить в заявке номера реестровых записей из реестра российской промышленной продукции (ГИСП).',
        quoteAfter: '7.2. При отсутствии подтверждения происхождения заявка приравнивается к иностранной.'
      },
      {
        id: 'c4',
        severity: 'info',
        doc: 'ТЗ п. 3.5.1',
        title: 'Усиленная толщина стали корпуса шкафа (≥ 1,5 мм, УХЛ2)',
        impact: 'Стандартный шкаф ЩМП-4 (1,2 мм) не проходит. Подобрана усиленная модификация ЩМП-4-0 (1,5 мм), добавлен вопрос на сверку паспорта.',
        quoteBefore: '3.5. Требования к распределительным оболочкам и шкафам.',
        quoteHighlight: '3.5.1. Степень защиты оболочки не ниже IP65 по ГОСТ 14254, климатическое исполнение УХЛ2, толщина листовой стали корпуса и двери — не менее 1,5 мм, порошковое покрытие RAL 7035.',
        quoteAfter: '3.5.2. В комплекте монтажная панель, замок с ключом и уплотнитель двери.'
      }
    ],
    questions: [
      { id: 'q1', text: 'Запросить у ТД «РусЭлектроСнаб» актуальные номера реестровых записей ГИСП по всем 3 позициям и проверить срок их действия.', done: false },
      { id: 'q2', text: 'Подтвердить резерв 45 усиленных шкафов ЩМП-4-0 (1,5 мм) на московском складе на 10 рабочих дней.', done: false },
      { id: 'q3', text: 'Уточнить стоимость разгрузки на объекте (Контракт п. 7.4) — включена ли в 38 000 ₽ доставки.', done: true }
    ],
    suppliers: [
      {
        id: 's1',
        name: 'ООО «ЭТМ-Про»',
        purchaseCost: 2410000,
        deliveryCost: 45000,
        leadDays: 14,
        gispReady: true,
        eligible: false,
        note: 'Отсечён: срок 14 раб. дней нарушает Контракт п. 7.3 (макс. 7 дней)'
      },
      {
        id: 's2',
        name: 'ТД «РусЭлектроСнаб»',
        purchaseCost: 2560000,
        deliveryCost: 38000,
        leadDays: 3,
        gispReady: true,
        eligible: true,
        recommended: true,
        note: 'Рекомендован: наличие на складе в Москве, ГИСП подтверждён'
      },
      {
        id: 's3',
        name: 'АО «ЭлектроКомплект»',
        purchaseCost: 2695000,
        deliveryCost: 0,
        leadDays: 5,
        gispReady: true,
        eligible: true,
        note: 'Проходит по ТЗ, бесплатная доставка, но итог дороже на 97 000 ₽'
      }
    ],
    defaultDiscountPct: 8,
    defaultSecurityPct: 5,
    defaultTaxPct: 6,
    defaultOverheadPct: 2,
    documents: [
      { id: 'd1', name: 'Согласие на поставку товара на условиях проекта контракта', ref: 'Извещение п. 14', status: 'ready' },
      { id: 'd2', name: 'Спецификация предлагаемых товаров (с марками и характеристиками)', ref: 'ТЗ п. 3.4–3.6', status: 'ready' },
      { id: 'd3', name: 'Номера реестровых записей ГИСП (РФ) по ПП РФ № 1875', ref: 'Контракт п. 7.1', status: 'missing', critical: true },
      { id: 'd4', name: 'Декларация соответствия ТР ТС 004/2011 на ВА47-100 и ОПС1', ref: 'ТЗ п. 3.7', status: 'ready' },
      { id: 'd5', name: 'Паспорт изделия ЩМП-4-0 (подтверждение стали 1,5 мм и IP65)', ref: 'ТЗ п. 3.5.1', status: 'warning' },
      { id: 'd6', name: 'Решение об одобрении крупной сделки (проверить лимит)', ref: 'Извещение п. 16', status: 'ready' }
    ],
    bidApproved: false
  },
  {
    id: 't2',
    number: '32614290815',
    law: '223-ФЗ · Росэлторг',
    title: 'Поставка огнестойких кабельно-проводниковых изделий для реконструкции ЦТП',
    customer: 'АО «Теплоэнергосервис» (г. Нижний Новгород)',
    deadline: '17.01.2027 12:00 МСК',
    nmck: 2150000,
    deliveryDaysRequired: 10,
    decision: 'participate',
    decisionLabel: 'Участвовать самим',
    confidence: 89,
    keyFinding: 'Контракт п. 6.2 (отсрочка оплаты 30 дн.) — учтена в цене; ТЗ п. 2.2 (пожарный сертификат ФЗ-123)',
    semanticTags: ['кабель', 'проводник', 'frls', 'ввгнг', 'лоток', 'пожарный'],
    positions: [
      {
        customerName: 'Проводник силовой медный с термическим барьером 5×16 мм²',
        matchedSku: 'Кабель ВВГнг(А)-FRLS 5×16 (ок)-0,66 (ГОСТ 31996)',
        rejectedSku: 'ВВГнг(А)-LS 5×16 (без огнестойкости)',
        qty: 1450,
        unit: 'м',
        similarity: 95,
        synonymNote: 'Синоним: «проводник с термическим барьером» → «кабель FRLS огнестойкий»',
        status: 'replaced',
        statusLabel: 'Уточнён индекс FRLS · п. 2.1',
        citeId: 'c21'
      },
      {
        customerName: 'Канал металлический перфорированный оцинкованный 200×50',
        matchedSku: 'Лоток кабельный ЛПМЗ 200×50×3000 (сталь 1,0 мм)',
        rejectedSku: null,
        qty: 320,
        unit: 'шт',
        similarity: 91,
        synonymNote: 'Синоним: «канал металлический перфорированный» → «лоток ЛПМЗ»',
        status: 'ok',
        statusLabel: 'Полное соответствие',
        citeId: 'c22'
      }
    ],
    findings: [
      {
        id: 'c21',
        severity: 'critical',
        doc: 'ТЗ п. 2.1–2.2',
        title: 'Обязательная огнестойкость 180 мин (FRLS) и сертификат по 123-ФЗ',
        impact: 'Обычный ВВГнг-LS отклонён. Подобран ВВГнг(А)-FRLS по ГОСТ 31996-2012 с действующим сертификатом пожарной безопасности.',
        quoteBefore: '2.0. Технические требования к кабельной продукции для систем противопожарной защиты ЦТП.',
        quoteHighlight: '2.1. Кабель силовой медный с термическим барьером (огнестойкость не менее 180 минут — индекс FRLS), сечение 5×16 мм². 2.2. При поставке и в заявке прикладывается действующий сертификат соответствия требованиям 123-ФЗ.',
        quoteAfter: '2.3. Поставка на барабанах с заводской маркировкой и протоколами испытаний.'
      },
      {
        id: 'c22',
        severity: 'warn',
        doc: 'Контракт п. 6.2',
        title: 'Отсрочка оплаты 30 календарных дней после подписания УПД',
        impact: 'Рекомендовано заложить +1,5% к коммерческим расходам на стоимость оборотного капитала.',
        quoteBefore: '6.1. Оплата производится по безналичному расчёту в рублях РФ.',
        quoteHighlight: '6.2. Срок оплаты поставленного товара составляет 30 (тридцать) календарных дней с даты подписания сторонами товарной накладной (УПД) без замечаний.',
        quoteAfter: '6.3. Авансирование настоящим договором не предусмотрено.'
      }
    ],
    questions: [
      { id: 'q21', text: 'Проверить срок действия пожарного сертификата 123-ФЗ у завода-изготовителя кабеля.', done: false },
      { id: 'q22', text: 'Уточнить возвратность кабельных барабанов в Нижнем Новгороде (стоимость тары).', done: false }
    ],
    suppliers: [
      {
        id: 's21',
        name: 'ООО «КабельСнаб»',
        purchaseCost: 1580000,
        deliveryCost: 52000,
        leadDays: 5,
        gispReady: true,
        eligible: true,
        recommended: true,
        note: 'Оптимальная цена с доставкой до Н. Новгорода, сертификат 123-ФЗ в наличии'
      },
      {
        id: 's22',
        name: 'ТД «МеталлКабель»',
        purchaseCost: 1645000,
        deliveryCost: 29000,
        leadDays: 4,
        gispReady: true,
        eligible: true,
        note: 'Дешевле доставка, но закупочная цена выше на 42 000 ₽ в итоге'
      }
    ],
    defaultDiscountPct: 7,
    defaultSecurityPct: 3,
    defaultTaxPct: 6,
    defaultOverheadPct: 2.5,
    documents: [
      { id: 'd21', name: 'Коммерческая и техническая часть заявки по форме 223-ФЗ', ref: 'Документация п. 9', status: 'ready' },
      { id: 'd22', name: 'Сертификат пожарной безопасности (123-ФЗ) на ВВГнг(А)-FRLS', ref: 'ТЗ п. 2.2', status: 'missing', critical: true },
      { id: 'd23', name: 'Справка об отсутствии в РНП и налоговой задолженности', ref: 'Документация п. 11', status: 'ready' }
    ],
    bidApproved: false
  },
  {
    id: 't3',
    number: '0173200001426000891',
    law: '44-ФЗ · ЕИС',
    title: 'Капитальный ремонт инженерных сетей и электроснабжения здания поликлиники',
    customer: 'ГБУЗ «Городская поликлиника № 14» (Московская обл.)',
    deadline: 'Протокол от 26.12.2026',
    nmck: 28400000,
    deliveryDaysRequired: 15,
    decision: 'winner_lead',
    decisionLabel: 'Предложить победителю',
    confidence: 92,
    keyFinding: 'Контракт п. 4.1 (СРО 2-й уровень + опыт ПП № 2571) — сами не участвуем, в смете наше оборудование на 4,25 млн ₽',
    semanticTags: ['сро', 'поликлиника', 'щит', 'кабель', 'субподряд', 'победитель', '2571'],
    positions: [
      {
        customerName: 'Раздел 4 сметы: ВРУ, этажные щиты, модульная автоматика',
        matchedSku: 'Комплект щитового оборудования (18 позиций каталога)',
        rejectedSku: null,
        qty: 1,
        unit: 'компл.',
        similarity: 90,
        synonymNote: 'Выделена профильная часть из строительной сметы (~2,85 млн ₽)',
        status: 'ok',
        statusLabel: 'Оффер победителю',
        citeId: 'c32'
      },
      {
        customerName: 'Раздел 4.2 сметы: Кабельные линии и лотки в коридорах',
        matchedSku: 'ВВГнг(А)-FRLS + лотки ЛПМЗ (11 позиций каталога)',
        rejectedSku: null,
        qty: 1,
        unit: 'компл.',
        similarity: 88,
        synonymNote: 'Профильная поставка по смете (~1,40 млн ₽)',
        status: 'ok',
        statusLabel: 'Оффер победителю',
        citeId: 'c32'
      }
    ],
    findings: [
      {
        id: 'c31',
        severity: 'critical',
        doc: 'Контракт п. 4.1',
        title: 'Требуется допуск СРО (2-й уровень) и опыт по ПП РФ № 2571',
        impact: 'Компания не проходит по квалификационному требованию. Система автоматически сняла лот с прямого участия и перевела победителя (ООО «СтройИнжМонтаж») в реестр продаж.',
        quoteBefore: '4.0. Дополнительные требования к участникам закупки на выполнение работ по капитальному ремонту.',
        quoteHighlight: '4.1. Участник должен являться членом СРО в области строительства (не ниже 2-го уровня ответственности) и подтвердить опыт исполнения контракта по ПП РФ № 2571 на сумму не менее 20% НМЦК (5 680 000 ₽).',
        quoteAfter: '4.2. Допускается привлечение субподрядчиков и поставщиков материалов по согласованию с заказчиком.'
      },
      {
        id: 'c32',
        severity: 'info',
        doc: 'ТЗ Прил. 2 (Раздел 4)',
        title: 'Профильная спецификация на 4,25 млн ₽ внутри генподряда',
        impact: 'Победитель — общестроительный подрядчик; по разделу 4 ТЗ ему понадобится быстрая комплектация щитами и кабелем FRLS под график работ.',
        quoteBefore: 'Сводный сметный расчёт · Раздел 4 «Внутреннее электроснабжение и освещение».',
        quoteHighlight: 'Позиции 4.1–4.29: ВРУ-1-17, щиты распределительные ЩР-1..ЩР-12, автоматы 10кА, кабель ВВГнг(А)-FRLS, лотки перфорированные. Сметная стоимость оборудования и материалов — 4 250 000 ₽.',
        quoteAfter: 'Срок начала монтажа по графику — 15-й день с даты подписания контракта.'
      }
    ],
    questions: [
      { id: 'q31', text: 'Связаться с отделом снабжения ООО «СтройИнжМонтаж» с готовым расчётом по разделу 4 сметы (4,25 млн ₽).', done: false }
    ],
    suppliers: [
      { id: 's31', name: 'Склад + ТД «РусЭлектроСнаб»', purchaseCost: 3420000, deliveryCost: 48000, leadDays: 4, gispReady: true, eligible: true, recommended: true, note: 'Ориентир себестоимости комплектации для КП победителю' }
    ],
    defaultDiscountPct: 5,
    defaultSecurityPct: 0,
    defaultTaxPct: 6,
    defaultOverheadPct: 2,
    documents: [],
    bidApproved: false
  },
  {
    id: 't4',
    number: '32614301190',
    law: '223-ФЗ · РТС-тендер',
    title: 'СМР по модернизации насосной станции с поставкой шкафов АСУ ТП',
    customer: 'МУП «Водоканал-Регион» (г. Екатеринбург)',
    deadline: 'Протокол от 24.12.2026',
    nmck: 19600000,
    deliveryDaysRequired: 20,
    decision: 'winner_lead',
    decisionLabel: 'Предложить победителю',
    confidence: 87,
    keyFinding: 'Комплексный СМР+ПНР: наш каталог закрывает 8 из 10 позиций спецификации шкафов АСУ ТП (3,12 млн ₽)',
    semanticTags: ['шкаф', 'асу', 'частотный', 'насос', 'победитель', 'субподряд', 'сро'],
    positions: [
      {
        customerName: 'Приложение №3: Шкафы управления насосами с ЧРП 30–55 кВт',
        matchedSku: 'Комплектующие ШУН: частотные преобразователи + коммутация (8 из 10 поз.)',
        rejectedSku: null,
        qty: 6,
        unit: 'компл.',
        similarity: 87,
        synonymNote: 'Выделена поставка комплектующих для сборки шкафов (~3,12 млн ₽)',
        status: 'ok',
        statusLabel: 'Оффер победителю',
        citeId: 'c41'
      }
    ],
    findings: [
      {
        id: 'c41',
        severity: 'info',
        doc: 'ТЗ Прил. 3 п. 1.2',
        title: 'СМР + ПНР, в спецификации 8 профильных позиций АСУ ТП',
        impact: 'Победитель — ООО «УралПромАвтоматика» (ИНН 6671094512). Выгружен в Excel-список с расчётом комплектации шкафов управления.',
        quoteBefore: 'Приложение №3 к Техническому заданию · Ведомость оборудования АСУ ТП.',
        quoteHighlight: 'Поз. 1–8: Преобразователи частоты 30–55 кВт IP54, модульная защита, шкафы управления IP65, датчики давления 4–20 мА. Требуемая отгрузка на площадку — в течение 20 рабочих дней.',
        quoteAfter: 'Поз. 9–10: Пусконаладочные работы и диспетчеризация SCADA.'
      }
    ],
    questions: [
      { id: 'q41', text: 'Отправить КП на поставку комплектующих ШУН победителю ООО «УралПромАвтоматика».', done: false }
    ],
    suppliers: [
      { id: 's41', name: 'ТД «ПромАвтоматика»', purchaseCost: 2490000, deliveryCost: 55000, leadDays: 6, gispReady: true, eligible: true, recommended: true, note: 'Себестоимость комплектации для предложения победителю' }
    ],
    defaultDiscountPct: 5,
    defaultSecurityPct: 0,
    defaultTaxPct: 6,
    defaultOverheadPct: 2,
    documents: [],
    bidApproved: false
  },
  {
    id: 't5',
    number: '0351100009526000318',
    law: '44-ФЗ · ЕИС',
    title: 'Поставка взрывозащищённых светильников и клеммных коробок для ГРС',
    customer: 'ФГБУ «Эксплуатация энергообъектов» (ЯНАО)',
    deadline: '12.01.2027 09:00 МСК',
    nmck: 1420000,
    deliveryDaysRequired: 12,
    decision: 'reject',
    decisionLabel: 'Не участвовать',
    confidence: 97,
    keyFinding: 'ТЗ п. 4.3 (Ex-взрывозащита, нет в каталоге) + Контракт п. 8.1 (автозимник ЯНАО → маржа −6,4%)',
    semanticTags: ['светильник', 'взрывозащита', 'ex', 'коробка', 'янао', 'отказ'],
    positions: [
      {
        customerName: 'Светильник светодиодный взрывозащищённый 1Ex d IIC T6 Gb',
        matchedSku: 'Нет полного аналога в каталоге (только IP65 общепром.)',
        rejectedSku: 'Светильник LED Пром-80 IP65',
        qty: 60,
        unit: 'шт',
        similarity: 58,
        synonymNote: 'Критическое несоответствие: нет сертификата ТР ТС 012/2011',
        status: 'rejected',
        statusLabel: 'Не проходит по ТЗ п. 4.3',
        citeId: 'c51'
      }
    ],
    findings: [
      {
        id: 'c51',
        severity: 'critical',
        doc: 'ТЗ п. 4.3',
        title: 'Требуется взрывозащита 1Ex d IIC T6 Gb (ТР ТС 012/2011)',
        impact: 'В каталоге компании отсутствуют сертифицированные Ex-светильники. Закупка у стороннего дилера съедает маржу.',
        quoteBefore: '4.2. Температура эксплуатации оборудования от −55 до +45 °C.',
        quoteHighlight: '4.3. Оборудование должно иметь маркировку взрывозащиты не ниже 1Ex d IIC T6 Gb и действующий сертификат соответствия ТР ТС 012/2011.',
        quoteAfter: '4.4. Гарантийный срок эксплуатации — 60 месяцев.'
      },
      {
        id: 'c52',
        severity: 'critical',
        doc: 'Контракт п. 8.1',
        title: 'Удалённая логистика в ЯНАО (автозимник) — 285 000 ₽',
        impact: 'С учётом логистики и закупки у дилера расчётная маржа составляет −6,4% (убыток). Система рекомендует не тратить время специалиста.',
        quoteBefore: '8.0. Условия транспортировки и сдачи груза.',
        quoteHighlight: '8.1. Доставка осуществляется силами Поставщика до площадки ГРС-4 (ЯНАО, Пуровский район, сезонный проезд / автозимник).',
        quoteAfter: '8.2. Риск случайной гибели груза до подписания акта несёт Поставщик.'
      }
    ],
    questions: [
      { id: 'q51', text: 'Проверить, нужно ли добавлять Ex-оборудование в матрицу исключений на будущее.', done: true }
    ],
    suppliers: [
      { id: 's51', name: 'ООО «СпецСвет-Дилер»', purchaseCost: 1180000, deliveryCost: 285000, leadDays: 10, gispReady: true, eligible: true, recommended: true, note: 'Даже при 0% снижения от НМЦК сделка убыточна из-за доставки в ЯНАО' }
    ],
    defaultDiscountPct: 0,
    defaultSecurityPct: 5,
    defaultTaxPct: 6,
    defaultOverheadPct: 2,
    documents: [],
    bidApproved: false
  }
];

const WINNERS = [
  {
    id: 'w1',
    company: 'ООО «СтройИнжМонтаж»',
    inn: '7724819204',
    region: 'Москва / МО',
    tenderNumber: '0173200001426000891',
    law: '44-ФЗ',
    object: 'Капремонт инженерных сетей поликлиники №14',
    contractPrice: 25840000,
    offer: 'Щитовое оборудование (ВРУ, ЩР-1..12), автоматы 10кА, кабель ВВГнг(А)-FRLS, лотки',
    reason: 'В разделе 4 ТЗ выделена электротехническая смета на 4,25 млн ₽; монтаж стартует через 15 дней, у нас наличие на складе в Москве за 3 дня и реестр ГИСП.',
    potential: 4250000,
    status: 'new',
    protocolDate: '26.12.2026'
  },
  {
    id: 'w2',
    company: 'ООО «УралПромАвтоматика»',
    inn: '6671094512',
    region: 'Свердловская обл.',
    tenderNumber: '32614301190',
    law: '223-ФЗ',
    object: 'Модернизация насосной станции с поставкой АСУ ТП',
    contractPrice: 18130000,
    offer: 'Комплектация 6 шкафов управления: ЧРП 30–55 кВт, оболочки IP65, модульная защита',
    reason: 'Приложение №3 ТЗ содержит 8 из 10 позиций нашего каталога; отгрузка нужна за 20 раб. дней — можем закрыть единой партией с паспортами.',
    potential: 3120000,
    status: 'draft',
    protocolDate: '24.12.2026'
  },
  {
    id: 'w3',
    company: 'АО «СибЭнергоСтрой»',
    inn: '5406782319',
    region: 'Новосибирская обл.',
    tenderNumber: '0351200004126000512',
    law: '44-ФЗ',
    object: 'Реконструкция котельной и автоматизация диспетчеризации',
    contractPrice: 34200000,
    offer: 'Кабель контрольный экранированный, датчики температуры/давления, щиты КИПиА',
    reason: 'Генподрядчик специализируется на тепломеханике; по разделу КИПиА (прил. 5 ТЗ) требуется поставка в течение 14 дней по ПП РФ № 1875.',
    potential: 2680000,
    status: 'sent',
    protocolDate: '22.12.2026'
  },
  {
    id: 'w4',
    company: 'ООО «ЮгИнжКомплект»',
    inn: '2310194827',
    region: 'Краснодарский край',
    tenderNumber: '32614275014',
    law: '223-ФЗ',
    object: 'Электроснабжение и освещение складского терминала',
    contractPrice: 14950000,
    offer: 'Светильники IP65, кабельные лотки 200×50, распределительные шкафы ЩМП',
    reason: 'Победитель снизился на 12,5% от НМЦК — ему критична минимальная закупочная цена на типовые лотки и шкафы (раздел 2 ведомости объёмов).',
    potential: 1940000,
    status: 'new',
    protocolDate: '20.12.2026'
  }
];

const PIPELINE_STEPS_TEMPLATE = [
  {
    title: '1. Чтение входных файлов (Excel, PDF/DOCX)',
    desc: 'Разобрано 5 закупок из выгрузки Excel, 10 документов ТЗ/контрактов (сохранены номера пунктов), каталог 1 840 SKU и 3 прайса поставщиков.',
    time: '1.2 с'
  },
  {
    title: '2. Семантический подбор номенклатуры (эмбеддинги + синонимы)',
    desc: 'Сопоставлено 14 позиций заказчиков, в том числе 5 нестандартных формулировок («аппарат защиты» → «автомат ВА47-100», «оболочка герметичная» → «шкаф ЩМП IP65»).',
    time: '2.4 с'
  },
  {
    title: '3. ИИ-аудит ТЗ и проектов контрактов со ссылками на пункты',
    desc: 'Найдено 6 критичных требований (10 кА, сталь 1,5 мм, нацрежим ПП № 1875, срок 7 дн., допуск СРО, взрывозащита Ex). Автоматически заменены 2 позиции каталога.',
    time: '3.8 с'
  },
  {
    title: '4. Детерминированный расчёт закупки, логистики и маржи (Python)',
    desc: 'Отсечены поставщики, не проходящие по срокам контракта; рассчитана закупочная стоимость с доставкой, минимальная цена заявки и маржа по сценариям.',
    time: '0.4 с'
  },
  {
    title: '5. Формирование вопросов специалисту и выгрузка Excel',
    desc: 'Сформировано 8 вопросов для проверки, 2 черновика заявок, 4 карточки победителей для отдела продаж. Готово к выгрузке в Excel.',
    time: '0.6 с'
  }
];

const state = {
  activeTab: 'ingest',
  selectedTenderId: 't1',
  marginTenderId: 't1',
  bidTenderId: 't1',
  searchQuery: '',
  decisionFilter: 'all',
  winnersFilter: 'all',
  selectedSupplierByTender: {
    t1: 's2',
    t2: 's21',
    t3: 's31',
    t4: 's41',
    t5: 's51'
  },
  marginParams: {
    t1: { discountPct: 5, deliveryCost: 38000, securityPct: 5, taxPct: 6, overheadPct: 2, targetMarginPct: 12 },
    t2: { discountPct: 5, deliveryCost: 52000, securityPct: 3, taxPct: 6, overheadPct: 2.5, targetMarginPct: 12 },
    t3: { discountPct: 5, deliveryCost: 48000, securityPct: 0, taxPct: 6, overheadPct: 2, targetMarginPct: 12 },
    t4: { discountPct: 5, deliveryCost: 55000, securityPct: 0, taxPct: 6, overheadPct: 2, targetMarginPct: 12 },
    t5: { discountPct: 0, deliveryCost: 285000, securityPct: 5, taxPct: 6, overheadPct: 2, targetMarginPct: 12 }
  },
  pipelineRunning: false,
  pipelineProgress: PIPELINE_STEPS_TEMPLATE.length
};

/* ===== Helpers ===== */
const fmtMoney = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
const fmtPct = (n) => `${n.toFixed(1).replace('.', ',')}%`;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function decisionBadge(decision, label) {
  if (decision === 'participate') return `<span class="badge badge--green">${escapeHtml(label)}</span>`;
  if (decision === 'winner_lead') return `<span class="badge badge--blue">${escapeHtml(label)}</span>`;
  return `<span class="badge badge--red">${escapeHtml(label)}</span>`;
}

function getTender(id) {
  return TENDERS.find((t) => t.id === id) || TENDERS[0];
}

function getSelectedSupplier(tender) {
  const sid = state.selectedSupplierByTender[tender.id];
  return tender.suppliers.find((s) => s.id === sid) || tender.suppliers[0];
}

function calcEconomics(tender, supplier, params, overrideDiscountPct = null) {
  const discountPct = overrideDiscountPct !== null ? overrideDiscountPct : params.discountPct;
  const bidPrice = Math.round(tender.nmck * (1 - discountPct / 100));
  const purchase = supplier.purchaseCost;
  const delivery = params.deliveryCost;
  // Стоимость заморозки/банковской гарантии ~ 15% от суммы обеспечения (упрощённая прозрачная формула)
  const securityBase = Math.round(tender.nmck * (params.securityPct / 100));
  const securityFee = Math.round(securityBase * 0.04); // комиссия БГ / стоимость денег
  const tax = Math.round(bidPrice * (params.taxPct / 100));
  const overhead = Math.round(bidPrice * (params.overheadPct / 100));
  const totalCost = purchase + delivery + securityFee + tax + overhead;
  const profit = bidPrice - totalCost;
  const marginPct = bidPrice > 0 ? (profit / bidPrice) * 100 : 0;

  // Минимальная цена заявки при целевой марже targetMarginPct:
  // bid * (1 - taxPct/100 - overheadPct/100 - targetMarginPct/100) = purchase + delivery + securityFee
  const denom = 1 - (params.taxPct + params.overheadPct + params.targetMarginPct) / 100;
  const minPriceForTarget = denom > 0 ? Math.ceil((purchase + delivery + securityFee) / denom) : 0;
  const maxSafeDiscountPct = tender.nmck > 0 ? ((tender.nmck - minPriceForTarget) / tender.nmck) * 100 : 0;

  return {
    discountPct,
    bidPrice,
    purchase,
    delivery,
    securityBase,
    securityFee,
    tax,
    overhead,
    totalCost,
    profit,
    marginPct,
    minPriceForTarget,
    maxSafeDiscountPct
  };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3000);
}

/* ===== Navigation ===== */
function setTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav__item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `tab-${tabName}`);
  });
  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderCurrentTab() {
  if (state.activeTab === 'ingest') renderIngest();
  if (state.activeTab === 'analysis') renderAnalysis();
  if (state.activeTab === 'margin') renderMargin();
  if (state.activeTab === 'bid') renderBid();
  if (state.activeTab === 'winners') renderWinners();
}

/* ===== TAB 1: INGEST (MVP PHASE 1) ===== */
function renderIngest() {
  const stepsEl = document.getElementById('pipeline-steps');
  const badgeEl = document.getElementById('pipeline-state-badge');

  badgeEl.textContent = state.pipelineRunning
    ? `Выполняется шаг ${state.pipelineProgress} из ${PIPELINE_STEPS_TEMPLATE.length}...`
    : 'Готово · 5 закупок разобрано';

  stepsEl.innerHTML = PIPELINE_STEPS_TEMPLATE.map((step, idx) => {
    const done = idx < state.pipelineProgress;
    const running = state.pipelineRunning && idx === state.pipelineProgress;
    return `
      <div class="pipe-step ${running ? 'is-running' : ''}">
        <div class="pipe-step__icon">${done ? '✓' : running ? '…' : idx + 1}</div>
        <div>
          <div class="pipe-step__title">${escapeHtml(step.title)}</div>
          <div class="pipe-step__desc">${escapeHtml(step.desc)}</div>
        </div>
        <div class="pipe-step__time">${done ? step.time : running ? 'работает' : 'ожидает'}</div>
      </div>
    `;
  }).join('');

  const participateCount = TENDERS.filter((t) => t.decision === 'participate').length;
  const winnerCount = TENDERS.filter((t) => t.decision === 'winner_lead').length;
  const rejectCount = TENDERS.filter((t) => t.decision === 'reject').length;
  const totalFindings = TENDERS.reduce((acc, t) => acc + t.findings.length, 0);

  document.getElementById('mvp-kpis').innerHTML = `
    <div class="kpi-box">
      <div class="kpi-box__label">Участвовать самим</div>
      <div class="kpi-box__val" style="color: var(--green);">${participateCount} лота</div>
      <div class="kpi-box__sub">НМЦК 5,63 млн ₽</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">Предложить победителю</div>
      <div class="kpi-box__val" style="color: var(--blue);">${winnerCount} лота</div>
      <div class="kpi-box__sub">Потенциал 7,37 млн ₽</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">Найдено требований ТЗ</div>
      <div class="kpi-box__val">${totalFindings} пунктов</div>
      <div class="kpi-box__sub">Со ссылками на цитаты</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">Отсечено (стоп-риск)</div>
      <div class="kpi-box__val" style="color: var(--red);">${rejectCount} лот</div>
      <div class="kpi-box__sub">Сэкономлено ~4 ч работы</div>
    </div>
  `;

  const tbody = document.querySelector('#mvp-summary-table tbody');
  tbody.innerHTML = TENDERS.map((t) => {
    const sup = getSelectedSupplier(t);
    const totalPurchase = sup.purchaseCost + sup.deliveryCost;
    return `
      <tr>
        <td>
          <div><code>${escapeHtml(t.number)}</code></div>
          <div class="muted" style="margin-top: 3px;">${escapeHtml(t.law)}</div>
        </td>
        <td>
          <div style="font-weight: 600;">${escapeHtml(t.title)}</div>
          <div class="muted">${escapeHtml(t.customer)}</div>
        </td>
        <td class="num"><strong>${fmtMoney(t.nmck)}</strong></td>
        <td class="num">${fmtMoney(totalPurchase)}</td>
        <td>${decisionBadge(t.decision, t.decisionLabel)}</td>
        <td style="max-width: 280px; font-size: 12.5px;">${escapeHtml(t.keyFinding)}</td>
        <td class="num">
          <button class="btn btn--sm btn--outline" data-jump-tender="${t.id}" data-jump-tab="analysis">Открыть</button>
        </td>
      </tr>
    `;
  }).join('');
}

function runPipelineAnimation() {
  if (state.pipelineRunning) return;
  setTab('ingest');
  state.pipelineRunning = true;
  state.pipelineProgress = 0;
  renderIngest();

  let step = 0;
  const tick = () => {
    step += 1;
    state.pipelineProgress = step;
    if (step >= PIPELINE_STEPS_TEMPLATE.length) {
      state.pipelineRunning = false;
      renderIngest();
      showToast('Пакет из 5 закупок разобран. Найдено 6 критичных требований ТЗ и 4 победителя.');
      return;
    }
    renderIngest();
    setTimeout(tick, 420);
  };
  setTimeout(tick, 350);
}

/* ===== TAB 2: SEARCH & TZ ANALYSIS ===== */
function filterTenders() {
  const q = state.searchQuery.trim().toLowerCase();
  return TENDERS.filter((t) => {
    if (state.decisionFilter !== 'all' && t.decision !== state.decisionFilter) return false;
    if (!q) return true;
    const hay = [
      t.number,
      t.title,
      t.customer,
      t.keyFinding,
      ...t.semanticTags,
      ...t.positions.map((p) => `${p.customerName} ${p.matchedSku} ${p.synonymNote}`)
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function renderAnalysis() {
  const filtered = filterTenders();
  if (!filtered.some((t) => t.id === state.selectedTenderId) && filtered.length > 0) {
    state.selectedTenderId = filtered[0].id;
  }

  const listEl = document.getElementById('tender-list');
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="card muted">По запросу «${escapeHtml(state.searchQuery)}» закупки не найдены. Попробуйте «выключатель», «шкаф», «кабель» или «СРО».</div>`;
    document.getElementById('tender-detail').innerHTML = '';
    return;
  }

  const q = state.searchQuery.trim().toLowerCase();
  listEl.innerHTML = filtered.map((t) => {
    const active = t.id === state.selectedTenderId;
    const matchedTag = q ? t.semanticTags.find((tag) => tag.includes(q) || q.includes(tag)) : null;
    return `
      <div class="tender-card ${active ? 'is-active' : ''}" data-select-tender="${t.id}">
        <div class="tender-card__top">
          <span class="tender-card__num">${escapeHtml(t.number)}</span>
          ${decisionBadge(t.decision, t.decisionLabel)}
        </div>
        <div class="tender-card__title">${escapeHtml(t.title)}</div>
        <div class="tender-card__meta">
          <span>${escapeHtml(t.law)}</span>
          <strong>${fmtMoney(t.nmck)}</strong>
        </div>
        ${matchedTag ? `<div class="tender-card__match">Семантическое совпадение: «${escapeHtml(matchedTag)}» · ${t.confidence}%</div>` : ''}
      </div>
    `;
  }).join('');

  const tender = getTender(state.selectedTenderId);
  const sup = getSelectedSupplier(tender);
  const params = state.marginParams[tender.id];
  const econ = calcEconomics(tender, sup, params);

  const detailEl = document.getElementById('tender-detail');
  detailEl.innerHTML = `
    <div class="card">
      <div class="card__head">
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <code>${escapeHtml(tender.number)}</code>
            <span class="badge badge--gray">${escapeHtml(tender.law)}</span>
            ${decisionBadge(tender.decision, tender.decisionLabel)}
            <span class="badge badge--teal">Уверенность ИИ: ${tender.confidence}%</span>
          </div>
          <h2>${escapeHtml(tender.title)}</h2>
          <p class="muted" style="margin-top:4px;">${escapeHtml(tender.customer)} · ${escapeHtml(tender.deadline)}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${tender.decision === 'participate' ? `
            <button class="btn btn--sm btn--primary" data-jump-tender="${tender.id}" data-jump-tab="margin">Рассчитать маржу →</button>
            <button class="btn btn--sm btn--outline" data-jump-tender="${tender.id}" data-jump-tab="bid">Черновик заявки</button>
          ` : tender.decision === 'winner_lead' ? `
            <button class="btn btn--sm btn--primary" data-jump-tab="winners">Открыть в реестре победителей →</button>
          ` : ''}
        </div>
      </div>

      <div class="kpi-stack kpi-stack--3">
        <div class="kpi-box">
          <div class="kpi-box__label">НМЦК</div>
          <div class="kpi-box__val">${fmtMoney(tender.nmck)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-box__label">Закупка + доставка (${escapeHtml(sup.name)})</div>
          <div class="kpi-box__val">${fmtMoney(sup.purchaseCost + sup.deliveryCost)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-box__label">Оценка маржи (при −${params.discountPct}%)</div>
          <div class="kpi-box__val" style="color:${econ.marginPct >= 12 ? 'var(--green)' : econ.marginPct >= 0 ? 'var(--amber)' : 'var(--red)'};">${fmtPct(econ.marginPct)}</div>
        </div>
      </div>
    </div>

    <!-- Таблица сопоставления каталога -->
    <div class="card">
      <div class="card__head">
        <div>
          <h3>Сопоставление позиций ТЗ с каталогом компании</h3>
          <p class="muted">Даже если заказчик использует другие термины, система находит синоним и проверяет ограничения ТЗ</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Формулировка в ТЗ заказчика</th>
              <th>Подобрано из каталога</th>
              <th class="num">Кол-во</th>
              <th>Статус / ссылка</th>
            </tr>
          </thead>
          <tbody>
            ${tender.positions.map((pos) => {
              const badgeCls = pos.status === 'ok' ? 'badge--green'
                : pos.status === 'replaced' ? 'badge--orange'
                : pos.status === 'check' ? 'badge--amber'
                : 'badge--red';
              return `
                <tr class="${pos.status === 'rejected' ? 'is-rejected-row' : ''}">
                  <td>
                    <div style="font-weight: 600;">${escapeHtml(pos.customerName)}</div>
                    <div class="muted" style="margin-top:3px;">${escapeHtml(pos.synonymNote)} (${pos.similarity}%)</div>
                  </td>
                  <td>
                    <div style="font-weight: 600;">${escapeHtml(pos.matchedSku)}</div>
                    ${pos.rejectedSku ? `<div style="font-size:12px; color:var(--red); margin-top:3px;">Отклонён базовый аналог: ${escapeHtml(pos.rejectedSku)}</div>` : ''}
                  </td>
                  <td class="num">${pos.qty} ${escapeHtml(pos.unit)}</td>
                  <td>
                    <div style="display:flex; flex-direction:column; align-items:flex-start; gap:5px;">
                      <span class="badge ${badgeCls}">${escapeHtml(pos.statusLabel)}</span>
                      <button class="cite-btn" data-open-cite="${tender.id}:${pos.citeId}">Показать цитату</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Расхождения и требования со ссылками на пункты -->
    <div class="card">
      <div class="card__head">
        <div>
          <h3>Найденные требования и расхождения (ТЗ и проект контракта)</h3>
          <p class="muted">Нажмите на кнопку пункта, чтобы открыть точную цитату из документа</p>
        </div>
      </div>
      <div class="finding-list">
        ${tender.findings.map((f) => {
          const cls = f.severity === 'critical' ? 'finding--critical' : f.severity === 'warn' ? 'finding--warn' : 'finding--info';
          return `
            <div class="finding ${cls}">
              <div class="finding__head">
                <div class="finding__title">${escapeHtml(f.title)}</div>
                <button class="cite-btn" data-open-cite="${tender.id}:${f.id}">${escapeHtml(f.doc)} · цитата</button>
              </div>
              <div class="finding__impact">${escapeHtml(f.impact)}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Вопросы специалисту -->
    <div class="card">
      <div class="card__head">
        <div>
          <h3>Вопросы для проверки специалистом</h3>
          <p class="muted">Формируются автоматически по неполным данным и пограничным пунктам ТЗ</p>
        </div>
      </div>
      <div class="checklist">
        ${tender.questions.map((q) => `
          <label class="check-row ${q.done ? 'is-done' : ''}">
            <input type="checkbox" data-toggle-q="${tender.id}:${q.id}" ${q.done ? 'checked' : ''}>
            <span class="check-row__text">${escapeHtml(q.text)}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;
}

/* ===== TAB 3: SUPPLIERS & MARGIN ===== */
function populateTenderSelects() {
  const mSel = document.getElementById('margin-tender-select');
  mSel.innerHTML = TENDERS.map((t) => `<option value="${t.id}" ${t.id === state.marginTenderId ? 'selected' : ''}>${t.number} — ${t.title.slice(0, 44)}…</option>`).join('');

  const bSel = document.getElementById('bid-tender-select');
  const bidTenders = TENDERS.filter((t) => t.decision === 'participate');
  if (!bidTenders.some((t) => t.id === state.bidTenderId)) {
    state.bidTenderId = bidTenders[0].id;
  }
  bSel.innerHTML = bidTenders.map((t) => `<option value="${t.id}" ${t.id === state.bidTenderId ? 'selected' : ''}>${t.number} — ${t.title.slice(0, 44)}…</option>`).join('');
}

function renderMargin() {
  populateTenderSelects();
  const tender = getTender(state.marginTenderId);
  const sup = getSelectedSupplier(tender);
  const params = state.marginParams[tender.id];
  const econ = calcEconomics(tender, sup, params);

  const scenarios = [0, 5, 10, 15, 20, 25].map((pct) => calcEconomics(tender, sup, params, pct));

  const el = document.getElementById('margin-workspace');
  el.innerHTML = `
    <!-- Сравнение поставщиков -->
    <div class="card">
      <div class="card__head">
        <div>
          <h2>Сравнение предложений поставщиков</h2>
          <p class="muted">Требуемый срок поставки по контракту: не более <strong>${tender.deliveryDaysRequired} раб. дней</strong>. Выберите поставщика для пересчёта маржи.</p>
        </div>
        <span class="badge badge--teal">Математика: Python-движок (без LLM)</span>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Выбор</th>
              <th>Поставщик</th>
              <th class="num">Закупка</th>
              <th class="num">Доставка</th>
              <th class="num">Итого поставка</th>
              <th class="num">Срок отгрузки</th>
              <th>Проверка по контракту</th>
            </tr>
          </thead>
          <tbody>
            ${tender.suppliers.map((s) => {
              const selected = s.id === sup.id;
              return `
                <tr class="${!s.eligible ? 'is-rejected-row' : selected ? 'is-selected-row' : ''}">
                  <td>
                    <input type="radio" name="supplier-choice" value="${s.id}" ${selected ? 'checked' : ''} ${!s.eligible ? 'disabled' : ''} data-select-supplier="${tender.id}:${s.id}">
                  </td>
                  <td>
                    <strong>${escapeHtml(s.name)}</strong>
                    ${s.recommended ? '<span class="badge badge--green" style="margin-left:6px;">Рекомендован</span>' : ''}
                  </td>
                  <td class="num">${fmtMoney(s.purchaseCost)}</td>
                  <td class="num">${fmtMoney(s.deliveryCost)}</td>
                  <td class="num"><strong>${fmtMoney(s.purchaseCost + s.deliveryCost)}</strong></td>
                  <td class="num">${s.leadDays} раб. дн.</td>
                  <td style="font-size:12.5px; color:${s.eligible ? 'var(--text-muted)' : 'var(--red)'};">${escapeHtml(s.note)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Метрики текущего сценария -->
    <div class="metric-strip">
      <div class="metric-card">
        <div class="metric-card__label">Цена нашей заявки (−${params.discountPct}% от НМЦК)</div>
        <div class="metric-card__val">${fmtMoney(econ.bidPrice)}</div>
        <div class="metric-card__sub">НМЦК: ${fmtMoney(tender.nmck)}</div>
      </div>
      <div class="metric-card">
        <div class="metric-card__label">Полная себестоимость</div>
        <div class="metric-card__val">${fmtMoney(econ.totalCost)}</div>
        <div class="metric-card__sub">Закупка + доставка + БГ + налоги</div>
      </div>
      <div class="metric-card ${econ.marginPct >= params.targetMarginPct ? 'metric-card--highlight' : econ.marginPct < 0 ? 'metric-card--danger' : ''}">
        <div class="metric-card__label">Чистая прибыль и маржа</div>
        <div class="metric-card__val">${fmtMoney(econ.profit)}</div>
        <div class="metric-card__sub">Маржа: <strong>${fmtPct(econ.marginPct)}</strong> (цель ≥ ${params.targetMarginPct}%)</div>
      </div>
      <div class="metric-card">
        <div class="metric-card__label">Стоп-цена (при марже ${params.targetMarginPct}%)</div>
        <div class="metric-card__val">${fmtMoney(econ.minPriceForTarget)}</div>
        <div class="metric-card__sub">Макс. снижение: <strong>${econ.maxSafeDiscountPct > 0 ? fmtPct(econ.maxSafeDiscountPct) : '0,0% (невыгодно)'}</strong></div>
      </div>
    </div>

    <!-- Интерактивные параметры и матрица сценариев -->
    <div class="grid-2-uneven">
      <div class="card">
        <h2>Параметры расчёта заявки</h2>
        <p class="muted" style="margin-top:4px;">Подвигайте ползунок снижения цены — маржа и стоп-порог пересчитаются мгновенно</p>

        <div style="margin-top:16px;">
          <div style="display:flex; justify-content:space-between; font-weight:700;">
            <span>Снижение цены от НМЦК</span>
            <span>−${params.discountPct}% (${fmtMoney(econ.bidPrice)})</span>
          </div>
          <div class="slider-row">
            <input type="range" class="range" min="0" max="30" step="0.5" value="${params.discountPct}" id="range-discount">
            <input type="number" class="input num" min="0" max="40" step="0.5" value="${params.discountPct}" id="num-discount">
          </div>
        </div>

        <div class="param-grid">
          <div class="field">
            <label for="param-delivery">Доставка и разгрузка (₽)</label>
            <input type="number" class="input num" id="param-delivery" step="1000" value="${params.deliveryCost}">
          </div>
          <div class="field">
            <label for="param-tax">Налог / УСН (%)</label>
            <input type="number" class="input num" id="param-tax" step="0.5" min="0" max="30" value="${params.taxPct}">
          </div>
          <div class="field">
            <label for="param-target">Целевая маржа (%)</label>
            <input type="number" class="input num" id="param-target" step="1" min="1" max="40" value="${params.targetMarginPct}">
          </div>
        </div>

        <div class="callout ${econ.marginPct >= params.targetMarginPct ? 'callout--teal' : econ.marginPct >= 0 ? 'callout--orange' : 'callout--red'}" style="margin-top:16px;">
          ${econ.marginPct >= params.targetMarginPct
            ? `<strong>Сценарий проходит:</strong> при снижении на ${params.discountPct}% маржа ${fmtPct(econ.marginPct)} выше целевого порога ${params.targetMarginPct}%. Резерв снижения на аукционе — до −${fmtPct(Math.max(0, econ.maxSafeDiscountPct))}.`
            : econ.marginPct >= 0
              ? `<strong>Внимание — ниже целевой маржи:</strong> прибыль положительная (${fmtMoney(econ.profit)}), но маржа ${fmtPct(econ.marginPct)} ниже целевых ${params.targetMarginPct}%. Стоп-цена — ${fmtMoney(econ.minPriceForTarget)}.`
              : `<strong>Убыточный сценарий:</strong> при этой цене компания теряет ${fmtMoney(Math.abs(econ.profit))}. Участвовать по этим условиям не рекомендуется.`}
        </div>
      </div>

      <div class="card">
        <h2>Матрица маржи по шагам снижения</h2>
        <p class="muted" style="margin-top:4px;">Готовый ориентир для специалиста перед подачей и аукционом</p>
        <div class="table-wrap" style="margin-top:12px;">
          <table class="table">
            <thead>
              <tr>
                <th>Снижение</th>
                <th class="num">Цена заявки</th>
                <th class="num">Прибыль</th>
                <th class="num">Маржа</th>
                <th>Вердикт</th>
              </tr>
            </thead>
            <tbody>
              ${scenarios.map((sc) => {
                const ok = sc.marginPct >= params.targetMarginPct;
                const warn = sc.marginPct >= 0 && !ok;
                const badge = ok ? '<span class="badge badge--green">Ок</span>'
                  : warn ? '<span class="badge badge--amber">Низкая</span>'
                  : '<span class="badge badge--red">Стоп</span>';
                return `
                  <tr>
                    <td><strong>−${sc.discountPct}%</strong></td>
                    <td class="num">${fmtMoney(sc.bidPrice)}</td>
                    <td class="num">${fmtMoney(sc.profit)}</td>
                    <td class="num"><strong>${fmtPct(sc.marginPct)}</strong></td>
                    <td>${badge}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // Bind inputs
  const updateDiscount = (val) => {
    const num = Math.max(0, Math.min(40, Number(val) || 0));
    state.marginParams[tender.id].discountPct = num;
    renderMargin();
  };
  document.getElementById('range-discount').addEventListener('input', (e) => updateDiscount(e.target.value));
  document.getElementById('num-discount').addEventListener('change', (e) => updateDiscount(e.target.value));
  document.getElementById('param-delivery').addEventListener('change', (e) => {
    state.marginParams[tender.id].deliveryCost = Math.max(0, Number(e.target.value) || 0);
    renderMargin();
  });
  document.getElementById('param-tax').addEventListener('change', (e) => {
    state.marginParams[tender.id].taxPct = Math.max(0, Math.min(30, Number(e.target.value) || 0));
    renderMargin();
  });
  document.getElementById('param-target').addEventListener('change', (e) => {
    state.marginParams[tender.id].targetMarginPct = Math.max(1, Math.min(50, Number(e.target.value) || 12));
    renderMargin();
  });
}

/* ===== TAB 4: BID DRAFT & DOCUMENTS ===== */
function buildBidDraftText(tender) {
  const sup = getSelectedSupplier(tender);
  const params = state.marginParams[tender.id];
  const econ = calcEconomics(tender, sup, params);
  const posLines = tender.positions.map((p, i) => (
    `${i + 1}. ${p.matchedSku} — ${p.qty} ${p.unit}\n   (в ответ на позицию ТЗ: «${p.customerName}»)`
  )).join('\n');

  const missingDocs = tender.documents.filter((d) => d.status === 'missing');
  const missingNote = missingDocs.length > 0
    ? `\n[ТРЕБУЕТСЯ ДОЗАГРУЗИТЬ ПЕРЕД ПОДАЧЕЙ]\n` + missingDocs.map((d) => `- ${d.name} (${d.ref})`).join('\n')
    : '\nВсе обязательные документы приложены и проверены специалистом.';

  return `ЧЕРНОВИК ЗАЯВКИ НА УЧАСТИЕ В ЗАКУПКЕ № ${tender.number}
Площадка / закон: ${tender.law}
Заказчик: ${tender.customer}
Предмет закупки: ${tender.title}

1. СОГЛАСИЕ УЧАСТНИКА
Участник закупки выражает согласие на поставку товаров на условиях, предусмотренных извещением, техническим заданием и проектом контракта (срок поставки — до ${tender.deliveryDaysRequired} рабочих дней с даты подписания контракта).

2. СПЕЦИФИКАЦИЯ ПРЕДЛАГАЕМЫХ ТОВАРОВ
${posLines}

3. ЦЕНОВОЕ ПРЕДЛОЖЕНИЕ (РАСЧЁТНЫЙ ОРИЕНТИР)
НМЦК: ${fmtMoney(tender.nmck)}
Предлагаемая цена заявки (−${params.discountPct}%): ${fmtMoney(econ.bidPrice)}
Базовый поставщик: ${sup.name} (срок отгрузки ${sup.leadDays} раб. дн.)
Ожидаемая маржа: ${fmtPct(econ.marginPct)} (${fmtMoney(econ.profit)})

4. КОНТРОЛЬ КОМПЛЕКТНОСТИ ДОКУМЕНТОВ${missingNote}

Статус утверждения: ${tender.bidApproved ? 'УТВЕРЖДЕНО СПЕЦИАЛИСТОМ' : 'ЧЕРНОВИК — ОЖИДАЕТ ПРОВЕРКИ СПЕЦИАЛИСТА'}`;
}

function renderBid() {
  populateTenderSelects();
  const tender = getTender(state.bidTenderId);
  const missingCritical = tender.documents.filter((d) => d.status === 'missing');

  const el = document.getElementById('bid-workspace');
  el.innerHTML = `
    <div class="grid-2-uneven">
      <div class="card">
        <div class="card__head">
          <div>
            <h2>Автоматически собранный черновик заявки</h2>
            <p class="muted">Подставлены утверждённые позиции каталога, расчётная цена и пометки о недостающих файлах</p>
          </div>
          ${tender.bidApproved
            ? '<span class="badge badge--green">Утверждено специалистом</span>'
            : '<span class="badge badge--amber">Ожидает проверки</span>'}
        </div>
        <div class="bid-doc-preview" id="bid-draft-text">${escapeHtml(buildBidDraftText(tender))}</div>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:14px; flex-wrap:wrap;">
          <span class="muted">
            ${missingCritical.length > 0
              ? `Утверждение заблокировано: отметьте загрузку ${missingCritical.length} критичного документа справа.`
              : 'Все обязательные документы отмечены. Заявку можно утверждать.'}
          </span>
          <button class="btn btn--primary" id="btn-approve-bid" ${missingCritical.length > 0 || tender.bidApproved ? 'disabled' : ''}>
            ${tender.bidApproved ? 'Заявка утверждена ✓' : 'Утвердить заявку специалистом'}
          </button>
        </div>
      </div>

      <div class="card">
        <div class="card__head">
          <div>
            <h2>Чек-лист документов заявки</h2>
            <p class="muted">Отметьте «Приложить файл», чтобы закрыть недостающий документ</p>
          </div>
        </div>
        <div>
          ${tender.documents.map((doc) => {
            const isMissing = doc.status === 'missing';
            const badge = doc.status === 'ready'
              ? '<span class="badge badge--green">Приложен</span>'
              : doc.status === 'warning'
                ? '<span class="badge badge--amber">Проверить</span>'
                : '<span class="badge badge--red">Не хватает</span>';
            return `
              <div class="doc-item ${isMissing ? 'doc-item--missing' : ''}">
                <div>
                  <div style="font-weight:600;">${escapeHtml(doc.name)}</div>
                  <div class="muted" style="margin-top:3px;">Основание: <code>${escapeHtml(doc.ref)}</code></div>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px; flex-shrink:0;">
                  ${badge}
                  ${doc.status !== 'ready'
                    ? `<button class="btn btn--sm btn--outline" data-attach-doc="${tender.id}:${doc.id}">Отметить приложенным</button>`
                    : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  const approveBtn = document.getElementById('btn-approve-bid');
  if (approveBtn) {
    approveBtn.addEventListener('click', () => {
      tender.bidApproved = true;
      renderBid();
      showToast(`Заявка по закупке ${tender.number} утверждена специалистом.`);
    });
  }
}

/* ===== TAB 5: WINNERS -> EXCEL ===== */
function renderWinners() {
  const totalPotential = WINNERS.reduce((s, w) => s + w.potential, 0);
  const newCount = WINNERS.filter((w) => w.status === 'new').length;
  const sentCount = WINNERS.filter((w) => w.status === 'sent').length;

  document.getElementById('winners-kpis').innerHTML = `
    <div class="kpi-box">
      <div class="kpi-box__label">Победителей в базе</div>
      <div class="kpi-box__val">${WINNERS.length} компании</div>
      <div class="kpi-box__sub">Определены по протоколам ЕИС</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">Потенциал субпоставок</div>
      <div class="kpi-box__val" style="color:var(--teal);">${fmtMoney(totalPotential)}</div>
      <div class="kpi-box__sub">По сметам профильных разделов</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">Новых к проработке</div>
      <div class="kpi-box__val">${newCount}</div>
      <div class="kpi-box__sub">Готовы к отправке КП</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-box__label">КП уже отправлено</div>
      <div class="kpi-box__val" style="color:var(--green);">${sentCount}</div>
      <div class="kpi-box__sub">Контроль в Excel / CRM</div>
    </div>
  `;

  const list = state.winnersFilter === 'all'
    ? WINNERS
    : WINNERS.filter((w) => w.status === state.winnersFilter);

  const tbody = document.querySelector('#winners-table tbody');
  tbody.innerHTML = list.map((w) => `
    <tr>
      <td>
        <div style="font-weight:700;">${escapeHtml(w.company)}</div>
        <div class="muted">ИНН ${escapeHtml(w.inn)} · ${escapeHtml(w.region)}</div>
      </td>
      <td>
        <div><code>${escapeHtml(w.tenderNumber)}</code> <span class="muted">${escapeHtml(w.law)}</span></div>
        <div style="font-size:12.5px; margin-top:3px;">${escapeHtml(w.object)}</div>
        <div class="muted">Контракт: ${fmtMoney(w.contractPrice)}</div>
      </td>
      <td style="max-width:240px; font-size:13px;"><strong>${escapeHtml(w.offer)}</strong></td>
      <td style="max-width:270px; font-size:12.5px; color:var(--text-muted);">${escapeHtml(w.reason)}</td>
      <td class="num"><strong>${fmtMoney(w.potential)}</strong></td>
      <td>
        <select class="select" data-winner-status="${w.id}" style="padding:5px 8px; font-size:12.5px;">
          <option value="new" ${w.status === 'new' ? 'selected' : ''}>Новый</option>
          <option value="draft" ${w.status === 'draft' ? 'selected' : ''}>КП готово</option>
          <option value="sent" ${w.status === 'sent' ? 'selected' : ''}>Отправлено</option>
        </select>
      </td>
      <td class="num">
        <button class="btn btn--sm btn--outline" data-open-pitch="${w.id}">Письмо / КП</button>
      </td>
    </tr>
  `).join('');
}

/* ===== Modals ===== */
function openModal(eyebrow, title, bodyHtml) {
  document.getElementById('modal-eyebrow').textContent = eyebrow;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-backdrop').hidden = false;
}

function closeModal() {
  document.getElementById('modal-backdrop').hidden = true;
}

function openCitationModal(tenderId, citeId) {
  const tender = getTender(tenderId);
  const f = tender.findings.find((item) => item.id === citeId);
  if (!f) return;
  openModal(
    `Закупка ${tender.number} · ${f.doc}`,
    f.title,
    `
      <div class="quote-box">
        <p class="muted">${escapeHtml(f.quoteBefore)}</p>
        <p style="margin:8px 0;"><span class="quote-mark">${escapeHtml(f.quoteHighlight)}</span></p>
        <p class="muted">${escapeHtml(f.quoteAfter)}</p>
      </div>
      <div class="callout callout--teal">
        <strong>Как это повлияло на подбор / решение системы:</strong>
        <p style="margin-top:4px;">${escapeHtml(f.impact)}</p>
      </div>
    `
  );
}

function openWinnerPitchModal(winnerId) {
  const w = WINNERS.find((item) => item.id === winnerId);
  if (!w) return;
  const pitch = `Добрый день!

Поздравляем с победой в закупке № ${w.tenderNumber} (${w.object}).

По спецификации ТЗ на этот объект требуется поставка: ${w.offer}.
Мы поставляем данную номенклатуру напрямую со склада с подтверждением происхождения (реестр ГИСП РФ / сертификаты).

Предварительная оценка комплектации по вашему разделу сметы — около ${fmtMoney(w.potential)}.
Готовы за 2 часа направить точный расчёт с разбивкой по позициям сметы и гарантированным сроком отгрузки под ваш график работ.

С уважением, отдел комплектации`;

  openModal(
    `Черновик обращения · ИНН ${w.inn}`,
    `Предложение для ${w.company}`,
    `
      <div class="callout callout--teal">
        <strong>Аргументация ИИ:</strong> ${escapeHtml(w.reason)}
      </div>
      <div class="bid-doc-preview">${escapeHtml(pitch)}</div>
    `
  );
}

/* ===== Real Exports (.xls HTML-Excel, .csv UTF-8 BOM, .doc) ===== */
function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportExcelTable(filename, title, headers, rows) {
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="UTF-8"><style>
      table { border-collapse: collapse; font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
      th { background: #0f766e; color: #ffffff; font-weight: bold; padding: 8px; border: 1px solid #cbd5e1; text-align: left; }
      td { padding: 6px 8px; border: 1px solid #cbd5e1; vertical-align: top; }
    </style></head>
    <body>
      <h3>${escapeHtml(title)}</h3>
      <table>
        <thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>
          ${rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </body></html>
  `;
  downloadBlob('\ufeff' + html, filename, 'application/vnd.ms-excel;charset=utf-8');
}

function exportWinnersXls() {
  const statusMap = { new: 'Новый', draft: 'КП готово', sent: 'Отправлено' };
  exportExcelTable(
    'pobediteli_tenderov_offers.xls',
    'Реестр победителей тендеров для предложения поставки / субподряда',
    ['Победитель', 'ИНН', 'Регион', '№ закупки', 'Закон', 'Объект', 'Цена контракта, ₽', 'Что предложить', 'Почему актуально', 'Потенциал, ₽', 'Статус'],
    WINNERS.map((w) => [w.company, w.inn, w.region, w.tenderNumber, w.law, w.object, w.contractPrice, w.offer, w.reason, w.potential, statusMap[w.status]])
  );
  showToast('Файл pobediteli_tenderov_offers.xls скачан.');
}

function exportWinnersCsv() {
  const statusMap = { new: 'Новый', draft: 'КП готово', sent: 'Отправлено' };
  const headers = ['Победитель', 'ИНН', 'Регион', '№ закупки', 'Объект', 'Цена контракта', 'Что предложить', 'Почему актуально', 'Потенциал', 'Статус'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map(esc).join(';'),
    ...WINNERS.map((w) => [w.company, w.inn, w.region, w.tenderNumber, w.object, w.contractPrice, w.offer, w.reason, w.potential, statusMap[w.status]].map(esc).join(';'))
  ];
  downloadBlob('\ufeff' + lines.join('\r\n'), 'pobediteli_tenderov_offers.csv', 'text/csv;charset=utf-8');
  showToast('Файл pobediteli_tenderov_offers.csv скачан.');
}

function exportMvpSummaryXls() {
  exportExcelTable(
    'mvp_analiz_zakupok.xls',
    'Результаты локального разбора закупок (Этап 1 — MVP)',
    ['№ закупки', 'Закон', 'Предмет', 'Заказчик', 'НМЦК, ₽', 'Поставщик', 'Закупка + доставка, ₽', 'Решение ИИ', 'Ключевые находки и пункты ТЗ'],
    TENDERS.map((t) => {
      const s = getSelectedSupplier(t);
      return [t.number, t.law, t.title, t.customer, t.nmck, s.name, s.purchaseCost + s.deliveryCost, t.decisionLabel, t.keyFinding];
    })
  );
  showToast('Отчёт первой версии mvp_analiz_zakupok.xls скачан.');
}

function exportSelectedTenderXls() {
  const t = getTender(state.selectedTenderId);
  exportExcelTable(
    `razbor_${t.number}.xls`,
    `Разбор ТЗ и подбор номенклатуры · Закупка № ${t.number}`,
    ['Позиция в ТЗ', 'Подобрано из каталога', 'Кол-во', 'Ед.', 'Совпадение %', 'Синоним / комментарий', 'Статус'],
    t.positions.map((p) => [p.customerName, p.matchedSku, p.qty, p.unit, p.similarity, p.synonymNote, p.statusLabel])
  );
  showToast(`Разбор закупки ${t.number} скачан в Excel.`);
}

function downloadBidDoc() {
  const t = getTender(state.bidTenderId);
  const text = buildBidDraftText(t);
  const html = `<html><head><meta charset="UTF-8"><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;white-space:pre-wrap;line-height:1.5;}</style></head><body>${escapeHtml(text)}</body></html>`;
  downloadBlob('\ufeff' + html, `chernovik_zayavki_${t.number}.doc`, 'application/msword;charset=utf-8');
  showToast(`Черновик заявки chernovik_zayavki_${t.number}.doc скачан.`);
}

/* ===== Global Event Listeners ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Sidebar tabs
  document.querySelectorAll('.nav__item').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // Top & MVP buttons
  document.getElementById('btn-run-mvp-top').addEventListener('click', runPipelineAnimation);
  document.getElementById('btn-run-pipeline').addEventListener('click', runPipelineAnimation);
  document.getElementById('btn-export-winners-top').addEventListener('click', exportWinnersXls);
  document.getElementById('btn-export-mvp-report').addEventListener('click', exportMvpSummaryXls);
  document.getElementById('btn-export-tender-xls').addEventListener('click', exportSelectedTenderXls);
  document.getElementById('btn-export-winners-xls').addEventListener('click', exportWinnersXls);
  document.getElementById('btn-export-winners-csv').addEventListener('click', exportWinnersCsv);
  document.getElementById('btn-download-bid').addEventListener('click', downloadBidDoc);

  // Search & chips
  const searchInput = document.getElementById('tender-search');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderAnalysis();
  });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.searchQuery = chip.dataset.search;
      searchInput.value = chip.dataset.search;
      renderAnalysis();
    });
  });

  // Decision filters
  document.getElementById('decision-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.decisionFilter = btn.dataset.filter;
    document.querySelectorAll('#decision-filters .filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderAnalysis();
  });

  // Winners filters
  document.getElementById('winners-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.winnersFilter = btn.dataset.wfilter;
    document.querySelectorAll('#winners-filters .filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderWinners();
  });

  // Selectors
  document.getElementById('margin-tender-select').addEventListener('change', (e) => {
    state.marginTenderId = e.target.value;
    renderMargin();
  });
  document.getElementById('bid-tender-select').addEventListener('change', (e) => {
    state.bidTenderId = e.target.value;
    renderBid();
  });

  // Delegated clicks across panels
  document.body.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-tab]');
    if (jumpBtn) {
      const tid = jumpBtn.dataset.jumpTender;
      const tab = jumpBtn.dataset.jumpTab;
      if (tid) {
        state.selectedTenderId = tid;
        if (tab === 'margin') state.marginTenderId = tid;
        if (tab === 'bid') state.bidTenderId = tid;
      }
      setTab(tab);
      return;
    }

    const selectCard = e.target.closest('[data-select-tender]');
    if (selectCard) {
      state.selectedTenderId = selectCard.dataset.selectTender;
      renderAnalysis();
      return;
    }

    const citeBtn = e.target.closest('[data-open-cite]');
    if (citeBtn) {
      const [tid, cid] = citeBtn.dataset.openCite.split(':');
      openCitationModal(tid, cid);
      return;
    }

    const attachBtn = e.target.closest('[data-attach-doc]');
    if (attachBtn) {
      const [tid, did] = attachBtn.dataset.attachDoc.split(':');
      const tender = getTender(tid);
      const doc = tender.documents.find((d) => d.id === did);
      if (doc) {
        doc.status = 'ready';
        renderBid();
        showToast(`Документ «${doc.name.slice(0, 42)}…» отмечен как приложенный.`);
      }
      return;
    }

    const pitchBtn = e.target.closest('[data-open-pitch]');
    if (pitchBtn) {
      openWinnerPitchModal(pitchBtn.dataset.openPitch);
      return;
    }
  });

  // Delegated changes (checkboxes, radio, selects)
  document.body.addEventListener('change', (e) => {
    const qInput = e.target.closest('[data-toggle-q]');
    if (qInput) {
      const [tid, qid] = qInput.dataset.toggleQ.split(':');
      const tender = getTender(tid);
      const q = tender.questions.find((item) => item.id === qid);
      if (q) {
        q.done = qInput.checked;
        renderAnalysis();
      }
      return;
    }

    const supRadio = e.target.closest('[data-select-supplier]');
    if (supRadio) {
      const [tid, sid] = supRadio.dataset.selectSupplier.split(':');
      const tender = getTender(tid);
      const sup = tender.suppliers.find((s) => s.id === sid);
      if (sup && sup.eligible) {
        state.selectedSupplierByTender[tid] = sid;
        state.marginParams[tid].deliveryCost = sup.deliveryCost;
        renderMargin();
      }
      return;
    }

    const wSel = e.target.closest('[data-winner-status]');
    if (wSel) {
      const w = WINNERS.find((item) => item.id === wSel.dataset.winnerStatus);
      if (w) {
        w.status = wSel.value;
        renderWinners();
        showToast(`Статус компании ${w.company} обновлён.`);
      }
    }
  });

  // Modal close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-ok').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Initial render
  populateTenderSelects();
  renderIngest();
});
