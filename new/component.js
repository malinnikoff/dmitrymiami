
class Component extends DCLogic {
  jump(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
  bindScroll() {
    if (this._bound) return;
    this._bound = true;
    const onScroll = (e) => {
      let t = e.target;
      if (t === document || !t || t.nodeType !== 1) t = document.scrollingElement || document.documentElement;
      const max = t.scrollHeight - t.clientHeight;
      if (max < 50) return;
      const p = Math.min(1, Math.max(0, t.scrollTop / max));
      this.setP(p);
    };
    document.addEventListener('scroll', onScroll, true);
  }
  details() {
    return {
      cons: { isCons: true, title: 'Консультация по переезду', lead: 'Час разговора со мной лично. Расскажу, что вас ждёт в США, и подготовлю к переезду, чтобы вы не повторили ошибки, которые делает большинство иммигрантов.', pain: 'Большинство иммигрантов приезжают неподготовленными: не знают ни цен, ни правил, ни с чего начать. Я и сам когда-то был таким. Ошибки на старте стоят дорого.', gains: ['Узнаете, что на самом деле ждёт вас в США и к чему быть готовым', 'Поймёте, сколько стоит жизнь: жильё, машина, страховка, продукты', 'Разберётесь, как работают аренда, покупка машины и кредитная история', 'Получите понятные шаги под вашу ситуацию: что делать сначала, что потом'], cta: 'Выбрать время', note: 'Отвечу в течение 24 часов' },
      auto: { title: 'Машина', lead: 'Поможем купить машину от начала до конца: найдём, договоримся о цене, оформим документы и передадим ключи.', pain: 'Выбирать машину в США непросто: десятки дилеров, разные цены, длинные договоры. Легко потерять время и переплатить.', gains: ['Находим машину, которую вы хотите, под ваш бюджет', 'Договариваемся с дилером и добиваемся для вас лучшей цены', 'Убираем из договора лишнее: допы, дорогие страховки и ненужные гарантии', 'Помогаем оформить кредит или лизинг под лучшие проценты', 'Помогаем с документами и получением машины', 'Не ездите по дилерам сами: мы с вами от поиска до ключей'], cta: 'Хочу купить машину', note: 'Сначала позвоню вам, дальше всё делаем мы' },
      home: { title: 'Жильё', lead: 'Найдём жильё в хорошем районе под ваш бюджет и договоримся о лучших условиях.', pain: 'Непонятно, какой район выбрать, где искать и кому доверять. Много времени уходит на просмотры, а цену легко переплатить.', gains: ['Хороший район под вашу жизнь: работа, школа, дорога и бюджет', 'Показываем только подходящие варианты, без лишних поездок на просмотры', 'Читаем договор аренды вместо вас и объясняем простыми словами, что в нём написано', 'Сопровождаем вас и договариваемся о минимальном депозите и скидках на первые месяцы', 'Помогаем от поиска до ключей'], cta: 'Найти жильё', note: 'Сначала позвоню вам, дальше всё делаем мы' },
      credit: { title: 'Кредитная история', lead: 'Построим кредитную историю с нуля, поднимем скор или почистим её, чтобы вам одобряли аренду, карты и машину.', pain: 'Истории нет совсем или она испорчена: отказывают в карте, аренде и машине, а если одобряют, то на плохих условиях.', gains: ['Поймёте, почему вам отказывают и что с этим делать', 'Получите план: построить историю с нуля, поднять скор или почистить её', 'Больше шансов на одобрение карты, аренды и машины на хороших условиях'], cta: 'Улучшить кредит', note: 'Сначала позвоню вам, дальше всё делаем мы. Результат зависит от вашей ситуации' },
      visa: { title: 'Визы и юридическая помощь', lead: 'Подберём вам визу и подготовим документы: виза талантов, рабочая виза, воссоединение семьи, грин-карта.', pain: 'Одна ошибка в документах, и это отказ, потерянные месяцы и деньги. Плохой юрист возьмёт деньги, а визы не будет.', gains: ['Поймёте, какая виза вам подходит: талантов, рабочая, воссоединение семьи или другая', 'Юристы нашей команды подготовят документы под ваш случай', 'Не рискуете деньгами и временем, не ищете юриста вслепую', 'Понятные шаги на каждом этапе, без догадок'], cta: 'Узнать, какая виза мне подходит', note: 'Сначала позвоню вам. Я сам не юрист, юридическую часть ведут юристы нашей команды' },
      study: { title: 'Учёба в США', lead: 'Поможем выбрать программу и подготовиться к поступлению и студенческой визе.', pain: 'Непонятно, куда поступать, как подать документы и что нужно для студенческой визы. Ошибка на этом пути стоит года и денег.', gains: ['Программа и учебное заведение под вашу цель и бюджет', 'Документы и подготовка к студенческой визе без ошибок', 'Понятный путь от выбора программы до приезда в США'], cta: 'Узнать про учёбу', note: 'Визу выдаёт консульство, мы помогаем подготовиться' },
      work: { title: 'Работа и профессия', lead: 'Если у вас есть специальность, познакомим с работодателями. Если нет, подберём профессию и обучение.', pain: 'Нет связей и непонятно, куда идти со своей специальностью. А иногда специальности нет вообще, и неясно, чему учиться.', gains: ['Есть специальность: знакомим с работодателями, которых знаем лично', 'Специальности нет: подберём профессию и обучение, онлайн или офлайн, например барбер, Amazon, недвижимость, handyman, стройка', 'После обучения поможем выйти на работу или начать своё дело'], cta: 'Найти работу или профессию', note: 'Сначала позвоню вам, дальше всё делаем мы' }
    };
  }
  openDetail(id) {
    this.setState({ detail: id, svc: [id], menu: false, ...(['auto', 'home', 'credit'].includes(id) ? { status: 'in' } : {}) });
    setTimeout(() => this.toPageTop(), 80);
  }
  startBooking() {
    this.setState({ book: true, bookDone: false, svc: ['cons'] });
    setTimeout(() => this.toPageTop(), 80);
  }
  startFromDetail() {
    const skip = this.state.detail && this.state.detail !== 'cons';
    this.setState({ detail: null, step: skip ? 2 : 1, skip: !!skip, sent: false });
    setTimeout(() => this.scrollToForm(), 80);
  }
  toPageTop() {
    const bar = document.getElementById('topbar');
    let el = bar ? bar.parentElement : null;
    while (el && el !== document.body && el.scrollHeight <= el.clientHeight + 1) el = el.parentElement;
    const target = el && el !== document.body ? el : (document.scrollingElement || document.documentElement);
    target.scrollTop = 0;
    window.scrollTo(0, 0);
  }
  scrollToForm() {
    const go = () => {
      const el = document.getElementById('form');
      if (!el) return;
      const bar = document.getElementById('topbar');
      let c = bar ? bar.parentElement : null;
      while (c && c !== document.body && c.scrollHeight <= c.clientHeight + 1) c = c.parentElement;
      const root = c && c !== document.body ? c : (document.scrollingElement || document.documentElement);
      const base = root === document.scrollingElement || root === document.documentElement ? 0 : root.getBoundingClientRect().top;
      const barH = bar ? bar.getBoundingClientRect().height : 96;
      const d = el.getBoundingClientRect().top - base - barH - 8;
      root.scrollTop += d;
      if (base === 0) window.scrollBy(0, 0);
    };
    go();
    setTimeout(go, 120);
    setTimeout(go, 400);
  }
  pill(on) {
    return on ? { bg: '#FFF1A8', fg: '#0A0A0A' } : { bg: '#FFFFFF', fg: '#0A0A0A' };
  }
  enter(page) {
    const us = page === 'us';
    this.setState({ page, status: us ? 'in' : 'plan', hideStatus: !!page, svc: us ? [] : ['cons'], step: 1, skip: false, sent: false, detail: null, book: false, menu: false });
    setTimeout(() => this.toPageTop(), 80);
  }
  open(patch) {
    this.setState({ step: 1, skip: false, hideStatus: false, sent: false, detail: null, book: false, ...patch });
    this.scrollToForm();
  }

  checkData() {
    const book = 'Помогаем с этим: записаться на консультацию';
    return {
      before: [
        { title: '', items: [
          { t: 'Соберите документы и переведите их', h: 'Это основа всего остального', l: ['Паспорт, свидетельства о рождении и браке, диплом, свои водительские права.', 'Всё, что не на английском, нужно перевести. В переводе должна быть подпись переводчика, что перевод точный.', 'Оригиналы везите с собой в ручной клади, копии храните в телефоне.'] },
          { t: 'Уточните свой статус и право работать', h: 'От него зависит почти всё', l: ['От статуса зависит, можно ли работать, получить номер SSN и открыть некоторые карты.', 'Если визы ещё нет, начинайте с неё. Ошибка в документах стоит месяцев.'], help: 'Подберём путь и подготовим документы' },
          { t: 'Решите, где жить первые недели', h: 'Не подписывайте годовой договор вслепую', l: ['Первое жильё лучше снять на короткий срок: так вы осмотритесь и выберете район.', 'Не переводите деньги за жильё, которого не видели.'], help: 'Подберём жильё до вашего приезда' },
          { t: 'Подготовьте деньги на старт', h: 'В первые месяцы расходов больше, чем кажется', l: ['Деньги нужны на депозит и первый месяц аренды, на машину и на жизнь, пока нет дохода.', 'Сколько именно, зависит от города, семьи и от того, будет ли у вас работа сразу.'] },
          { t: 'Проверьте диплом, если хотите работать по специальности', h: 'Это занимает время', l: ['Работодателям и университетам часто нужна оценка иностранного диплома. Её делают специальные компании, например WES.', 'Лучше заказать до отъезда.'] },
          { t: 'Возьмите права и медицинские справки', h: 'Пригодятся в первый же месяц', l: ['Свои права пригодятся. Во Флориде на получение местных даётся 30 дней после переезда.', 'Справки о прививках и медицинские документы, особенно на детей.'] }
        ] }
      ],
      after: [
        { title: 'Первая неделя', items: [
          { t: 'Оформите американский номер телефона', h: 'Без него сложно открыть банк и снять жильё', l: ['Берите предоплаченный тариф, например Mint, Visible, T-Mobile или AT&T. Проверка кредита не нужна.', 'Обычно хватает паспорта. Цена от $15 до $40 в месяц.'] },
          { t: 'Откройте банковский счёт', h: 'Chase или Bank of America', l: ['Возьмите паспорт, документ о статусе и документ с вашим именем и адресом в США.', 'Банки просят SSN или ITIN, но правила у всех разные. Надёжнее прийти в отделение.', 'Сразу просите дебетовую карту.'], help: 'Подскажем, какой банк выбрать под вашу ситуацию' },
          { t: 'Узнайте, какой налоговый номер вам нужен', h: 'SSN или ITIN', l: ['SSN выдают тем, кому разрешена работа.', 'Если SSN вам не положен, для банка и налогов есть ITIN.'] }
        ] },
        { title: 'Первый месяц', items: [
          { t: 'Найдите жильё и прочитайте договор до подписи', h: 'Аренду можно получить и без кредитной истории', l: ['Что помогает: больший депозит, поручитель (co-signer), справка о доходах, частный владелец вместо большой компании.', 'Читайте договор: депозит, штраф за досрочный выезд, кто платит коммунальные.', 'Не переводите деньги за жильё, которого не видели.'], help: 'Подберём жильё и прочитаем договор вместе с вами' },
          { t: 'Получите права штата', h: 'Во Флориде на это 30 дней', l: ['Возьмите паспорт, документ о статусе и два документа с вашим адресом.', 'Свои права возьмите тоже: иногда они упрощают экзамен.'] },
          { t: 'Оформите медицинскую страховку', h: 'Без неё один визит к врачу стоит очень дорого', l: ['Варианты: страховка от работодателя или план на рынке страховок (Marketplace).', 'После получения статуса, например грин-карты, есть 60 дней, чтобы оформить план вне общего сезона.', 'Условия зависят от вашего статуса.'], help: 'Подскажем, с чего начать' },
          { t: 'Откройте карту с залогом или стартовую карту', h: 'Первый шаг к кредитной истории', l: ['Вариант 1: карта с залогом (secured card). Вы вносите депозит, и он становится вашим лимитом.', 'Вариант 2: стартовая карта банка, где вы уже клиент, например Chase Freedom Rise. Если на счёте в Chase лежит хотя бы $250, шансов на одобрение больше.', 'Одобрение решает банк, гарантии нет. Могут попросить права штата и SSN.'], help: 'Расскажем, какую карту взять именно вам' },
          { t: 'Пользуйтесь картой правильно', h: 'От этого зависит ваш будущий скор', l: ['Платите вовремя и каждый месяц гасите весь долг.', 'Не берите на карту больше, чем сможете вернуть.', 'Первый кредитный скор обычно появляется примерно через 6 месяцев.'] },
          { t: 'Купите первую машину подержанной, без кредита', h: 'Кредит без истории обойдётся очень дорого', l: ['У людей с низким скором ставка по кредиту на подержанную машину в среднем около 19-22% годовых, у людей с хорошей историей около 6-9%.', 'Поэтому первую машину лучше взять недорогую и без кредита, например Toyota Corolla или Camry.', 'Когда история появится, её можно продать и взять нужную машину в кредит на нормальных условиях.', 'Перед покупкой проверьте историю по VIN и покажите машину механику.'], help: 'Подберём машину и проверим договор' },
          { t: 'Оформите страховку на машину', h: 'Во Флориде без неё ездить нельзя', l: ['Минимум: $10,000 страховки на ваши травмы (PIP) и $10,000 на чужое имущество (PDL).', 'Цены у компаний сильно отличаются, сравните несколько.', 'После получения местных прав цена может снизиться.'] }
        ] },
        { title: 'Через 6 месяцев', items: [
          { t: 'Проверьте скор и попросите банк поднять лимит', h: 'Теперь условия станут лучше', l: ['Примерно через 6 месяцев у вас появится первый скор.', 'Попросите банк поднять лимит или перейти на обычную карту.', 'С историей можно брать машину в кредит и снимать жильё на лучших условиях.'], help: 'Составим план под вашу ситуацию' }
        ] }
      ]
    };
  }
  renderVals() {
    const S = this.state || {};
    this.bindScroll();
    const p = S.p ?? 0.08;
    const step = S.step ?? 1;
    const status = S.status ?? 'in';
    const svc = S.svc ?? ['cons'];
    const when = S.when ?? (status === 'plan' ? 'm3' : 'month');
    const sent = !!S.sent;
    const ctab = S.ctab ?? 'before';
    const CKD = this.checkData();
    let ckn = 0;
    const ctabs = [{ id: 'before', label: 'До переезда' }, { id: 'after', label: 'Уже в США' }].map((x) => ({ label: x.label, on: ctab === x.id, ...this.pill(ctab === x.id), pick: () => { this.openDet = []; this.setState({ ctab: x.id }); } }));
    const checkGroups = CKD[ctab].map((g) => ({
      title: g.title,
      hasTitle: !!g.title,
      items: g.items.map((it) => ({ n: ++ckn, t: it.t, h: it.h, lines: it.l.map((x) => ({ text: x })), help: it.help ? { label: it.help, go: () => this.startBooking() } : null }))
    }));

    const statusItems = [
      { id: 'in', label: 'Уже в США' },
      { id: 'plan', label: 'Планирую переезд' }
    ].map((x) => ({ label: (status === x.id ? '✓ ' : '') + x.label, on: status === x.id, ...this.pill(status === x.id), pick: () => this.setState({ status: x.id }) }));
    const svcItems = [
      { id: 'cons', label: 'Консультация' },
      { id: 'auto', label: 'Машина' },
      { id: 'home', label: 'Жильё' },
      { id: 'credit', label: 'Кредитная история' },
      { id: 'visa', label: 'Визы и юристы' },
      { id: 'study', label: 'Учёба в США' },
      { id: 'work', label: 'Работа и профессия' },
      { id: 'other', label: 'Другое' }
    ].filter((x) => (status === 'plan' ? !(x.id === 'auto' || x.id === 'credit') : !(x.id === 'cons' || x.id === 'study'))).map((x) => {
      const on = svc.includes(x.id);
      return { label: (on ? '✓ ' : '') + x.label, on, ...this.pill(on), toggle: () => this.setState({ svc: on ? svc.filter((i) => i !== x.id) : svc.concat(x.id) }) };
    });
    const isPlan = status === 'plan';
    const money = S.money ?? '';
    const purpose = S.purpose ?? 'live';
    const entry = S.entry ?? 'have';
    const law = S.law ?? 'no';
    const who = S.who ?? 'one';
    const mk = (arr, cur, key) => arr.map((x) => ({ label: (cur === x.id ? '✓ ' : '') + x.label, on: cur === x.id, ...this.pill(cur === x.id), pick: () => this.setState({ [key]: x.id }) }));
    const moneyItems = mk([{ id: 'lt5', label: 'Меньше $5,000' }, { id: 'm5', label: '$5,000-$10,000' }, { id: 'm10', label: '$10,000-$20,000' }, { id: 'm20', label: 'Больше $20,000' }, { id: 'other', label: 'Платит кто-то другой' }], money, 'money');
    const purposeItems = mk([{ id: 'live', label: 'Переехать жить' }, { id: 'tour', label: 'Приехать туристом' }], purpose, 'purpose');
    const entryItems = mk([{ id: 'have', label: 'Есть виза или статус' }, { id: 'need', label: 'Нужна помощь с оформлением' }, { id: 'unk', label: 'Пока не знаю' }], entry, 'entry');
    const lawItems = mk([{ id: 'no', label: 'Нет' }, { id: 'yes', label: 'Да' }, { id: 'unk', label: 'Не уверен(а)' }], law, 'law');
    const fromItems = mk([{ id: 'ua', label: 'Украина' }, { id: 'ru', label: 'Россия' }, { id: 'eu', label: 'Европа' }, { id: 'oth', label: 'Другая страна' }], S.from ?? '', 'from');
    const A = (arr) => arr.map(([id, label]) => ({ id, label }));
    const carCondItems = mk(A([['new', 'Новая'], ['used', 'С пробегом'], ['any', 'Не важно']]), S.carCond ?? '', 'carCond');
    const carPayItems = mk(A([['credit', 'Кредит'], ['lease', 'Лизинг'], ['cash', 'Наличные'], ['unk', 'Пока не знаю']]), S.carPay ?? '', 'carPay');
    const scoreItems = mk(A([['s1', 'Ниже 580'], ['s2', '580-669'], ['s3', '670-739'], ['s4', '740 и выше'], ['s0', 'Не знаю']]), S.score ?? '', 'score');
    const ssnItems = mk(A([['y', 'Да'], ['n', 'Пока нет']]), S.ssn ?? '', 'ssn');
    const tradeItems = mk(A([['no', 'Нет'], ['yes', 'Есть']]), S.trade ?? '', 'trade');
    const homeKindItems = mk(A([['rent', 'Аренда'], ['buy', 'Покупка'], ['unk', 'Пока не знаю']]), S.homeKind ?? '', 'homeKind');
    const homeWhoItems = mk(A([['one', 'Один'], ['two', 'Пара'], ['fam', 'Семья с детьми']]), S.hwho ?? '', 'hwho');
    const petsItems = mk(A([['no', 'Нет'], ['yes', 'Да']]), S.pets ?? '', 'pets');
    const incomeItems = mk(A([['yes', 'Да, есть'], ['no', 'Пока нет']]), S.income ?? '', 'income');
    const visaKindItems = mk(A([['talent', 'Виза талантов'], ['work', 'Рабочая виза'], ['family', 'Воссоединение семьи'], ['green', 'Грин-карта'], ['unk', 'Пока не знаю']]), S.visaKind ?? '', 'visaKind');
    const visaNowItems = mk(A([['valid', 'Есть действующая виза'], ['ending', 'Виза заканчивается или закончилась'], ['none', 'Нет статуса']]), S.visaNow ?? '', 'visaNow');
    const chan = S.chan ?? 'wa';
    const chanItems = mk(A([['wa', 'WhatsApp'], ['tg', 'Telegram'], ['call', 'Звонок']]), chan, 'chan');
    const goals = S.goals ?? [];
    const goalItems = [['build', 'Построить с нуля'], ['score', 'Поднять скор'], ['clean', 'Почистить историю'], ['unk', 'Пока не знаю']].map(([id, label]) => { const on = goals.includes(id); return { label: (on ? '✓ ' : '') + label, on, ...this.pill(on), pick: () => this.setState({ goals: on ? goals.filter((g) => g !== id) : goals.concat(id) }) }; });
    const negItems = mk(A([['yes', 'Да'], ['no', 'Нет'], ['unk', 'Не знаю']]), S.neg ?? '', 'neg');
    const cardsItems = mk(A([['yes', 'Да'], ['no', 'Нет']]), S.cards ?? '', 'cards');
    const payItems = mk(A([['p1', 'До $500'], ['p2', '$500-$800'], ['p3', '$800-$1,200'], ['p4', '$1,200-$1,800'], ['p5', 'Больше $1,800'], ['p0', 'Свой вариант']]), S.pay ?? '', 'pay');
    const financed = S.carPay === 'credit' || S.carPay === 'lease';
    const showCar = !isPlan && svc.includes('auto');
    const showVisa = !isPlan && svc.includes('visa');
    const showHome = !isPlan && svc.includes('home');
    const showCredit = !isPlan && svc.includes('credit');
    const showPay = showCar && S.carPay !== 'cash';
    const showScore = showCredit || (showCar && financed);
    const showSsn = showCredit || showHome || (showCar && financed);
    const whoItems = mk([{ id: 'one', label: 'Один' }, { id: 'fam', label: 'С мужем или женой' }, { id: 'kids', label: 'Семья с детьми' }], who, 'who');
    const svcP = svc.filter((x) => x !== 'auto' && x !== 'credit');
    const noHome = isPlan && svcP.length > 0 && svcP.every((x) => x === 'home') && when !== 'm3' && when !== 'later';
    let introText = 'Мы работаем с теми, кто уже в США или переезжает в ближайший год.';
    if (isPlan) {
      introText = svcP.includes('home') ? 'Мы работаем с теми, кто переезжает в ближайший год. Жильё подбираем тем, кто переезжает в ближайшие 3 месяца.' : introText;
    } else {
      const parts = [];
      if (svc.includes('auto')) parts.push('Машину подбираем только тем, кто уже живёт в США.');
      if (svc.includes('home')) parts.push('Жильё подбираем тем, кто уже живёт в США или переезжает в ближайшие 3 месяца.');
      if (svc.includes('credit')) parts.push('Кредитную историю строим только тем, кто уже живёт в США.');
      if (parts.length) introText = parts.join(' ');
    }
    introText += ' Ответьте на несколько вопросов, и мы поймём, можем ли вам помочь.';
    const noUS = isPlan && svc.length > 0 && svc.every((x) => x === 'auto' || x === 'credit');
    const noWhen = isPlan && when === 'later';
    const noMoney = isPlan && money === 'lt5';
    const noTour = isPlan && purpose === 'tour';
    const noLaw = isPlan && law === 'yes';
    const verdictNo = noWhen || noMoney || noLaw || noTour || noHome || noUS;
    const reasons = [];
    if (noTour) reasons.push('мы помогаем тем, кто переезжает жить, а с поездками в качестве туриста не помогаем');
    if (noLaw) reasons.push('при судимости или запрете на въезд нужен иммиграционный юрист, а такие случаи мы не берём');
    if (noUS) reasons.push('машину и кредитную историю мы делаем только тем, кто уже живёт в США');
    if (noHome) reasons.push('жильё мы подбираем тем, кто уже живёт в США или переезжает в ближайшие 3 месяца');
    if (noWhen) reasons.push('мы работаем с теми, кто переезжает в ближайший год, а у вас срок позже или пока не определён');
    if (noMoney) reasons.push('для переезда нужно иметь хотя бы $5,000 на первые месяцы, а у вас сейчас меньше');
    const noText = 'Извините, сейчас мы не сможем вам помочь, потому что ' + (reasons[0] || '') + '.';
    const whenList = isPlan
      ? [{ id: 'm3', label: 'В ближайшие 3 месяца' }, { id: 'm6', label: '3-6 месяцев' }, { id: 'y', label: '6-12 месяцев' }, { id: 'later', label: 'Позже или пока изучаю' }]
      : [{ id: 'now', label: 'Срочно' }, { id: 'month', label: 'В этом месяце' }, { id: 'q', label: '1-3 месяца' }, { id: 'later', label: 'Пока изучаю' }];
    const whenItems = whenList.map((x) => ({ label: (when === x.id ? '✓ ' : '') + x.label, on: when === x.id, ...this.pill(when === x.id), pick: () => this.setState({ when: x.id }) }));
    const days = this.makeDays();
    const times = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];
    const bDay = S.bDay ?? 'd2';
    const bTime = S.bTime ?? '11:30';
    const bookDays = days.map((x) => ({ dow: x.dow, num: x.num, on: bDay === x.id, bg: bDay === x.id ? '#FFD600' : '#FFFFFF', pick: () => this.setState({ bDay: x.id }) }));
    const bookSlots = times.map((t) => ({ label: t, on: bTime === t, bg: bTime === t ? '#FFD600' : '#FFFFFF', pick: () => this.setState({ bTime: t }) }));
    const DET = this.details();
    const VISA_IN = { title: 'Иммиграция и визы', lead: 'Найдём вам путь к легальному статусу в США и подготовим документы: виза талантов, рабочая виза, воссоединение семьи, грин-карта.', pain: 'Многие живут в США годами без визы или статуса, который ведёт дальше. Одна ошибка в документах, и это отказ. Плохой юрист заберёт и деньги, и время.', gains: ['Поймёте, какой статус вам доступен: виза талантов, рабочая виза, воссоединение семьи, грин-карта', 'Юристы нашей команды подготовят документы под ваш случай', 'Не рискуете деньгами и временем, не ищете юриста вслепую', 'Понятные шаги на каждом этапе, без догадок'], cta: 'Узнать, какой путь мне подходит' };
    const base = DET[S.detail] || DET.cons;
    const d = (S.detail === 'visa' && status === 'in') ? { ...base, ...VISA_IN } : base;
    const menuItems = [
      { label: 'С чем помогаем', id: 'services' },
      { label: 'Как это работает', id: 'how' },
      { label: 'Ответить на вопросы', id: 'form' },
      { label: 'Частые вопросы', id: 'faq' }
    ].map((x) => ({ label: x.label, go: () => { this.setState({ menu: false, detail: null }); setTimeout(() => this.jump(x.id), 60); } }));
    const menuList = S.page ? menuItems : [{ label: 'Я уже в США', go: () => this.enter('us') }, { label: 'Планирую переезд', go: () => this.enter('move') }];
    return {
      menuItems: menuList,
      pageEntry: !S.page, pageUs: S.page === 'us', pageMove: S.page === 'move', hasPage: !!S.page,
      menuOpen: !!S.menu,
      toggleMenu: () => this.setState({ menu: !S.menu }),
      toTop: () => { this.setState({ menu: false, check: false, detail: null, book: false, page: null, hideStatus: false }); setTimeout(() => this.toPageTop(), 60); },
      toForm: () => { if (!S.page) { this.setState({ menu: false }); setTimeout(() => this.toPageTop(), 60); return; } this.setState({ menu: false, check: false, detail: null, book: false, step: 1, skip: false, sent: false }); setTimeout(() => this.scrollToForm(), 80); },
      d: { isCons: !!d.isCons, title: d.title, lead: d.lead, pain: d.pain, cta: d.cta, note: d.note, gains: d.gains.map((t) => ({ text: t })) },
      detailOpen: !!S.detail && !S.book && !S.check,
      checkOpen: !!S.check && !S.book,
      ctabs, checkGroups,
      openCheck: () => { this.setState({ check: true, detail: null, book: false, menu: false }); setTimeout(() => this.toPageTop(), 80); },
      bookFromCheck: () => this.startBooking(),
      closeCheck: () => { this.setState({ check: false }); setTimeout(() => this.scrollToForm(), 80); },
      homeOpen: !S.detail && !S.book && !S.check,
      bookOpen: !!S.book,
      bookForm: !S.bookDone,
      bookDone: !!S.bookDone,
      primaryAction: () => (d.isCons ? this.startBooking() : this.startFromDetail()),
      startFromDetail: () => this.startFromDetail(),
      closeBook: () => { this.setState({ book: false, bookDone: false }); setTimeout(() => this.toPageTop(), 80); },
      confirmBook: () => { this.setState({ bookDone: true }); setTimeout(() => this.toPageTop(), 80); },
      bookDays, bookSlots,
      bookSummary: (days.find((x) => x.id === bDay) || days[0]).full + ', ' + bTime + ' по вашему времени.',
      closeDetail: () => { this.setState({ detail: null }); setTimeout(() => this.jump('services'), 60); },
      pickCons: () => this.openDetail('cons'),
      pickAuto: () => this.openDetail('auto'),
      pickHome: () => this.openDetail('home'),
      pickCredit: () => this.openDetail('credit'),
      pickVisa: () => this.openDetail('visa'),
      pickWork: () => this.openDetail('work'),
      pickStudy: () => this.openDetail('study'),
      passX: 'calc((100% - 44px) * ' + p.toFixed(3) + ')',
      roadFill: 'calc((100% - 0px) * ' + p.toFixed(3) + ' + 8px)',
      goIn: () => this.enter('us'),
      backEntry: () => this.enter(null),
      goPlan: () => this.enter('move'),
      statusItems, svcItems, introText, whenItems, moneyItems, purposeItems, fromItems, carCondItems, carPayItems, payItems, showPay,  showTrade: showCar && S.trade === 'yes', showPayOwn: showPay && S.pay === 'p0', scoreItems, ssnItems, tradeItems, homeKindItems, homeWhoItems, petsItems, incomeItems, goalItems, negItems, cardsItems, chanItems, chanWa: chan === 'wa', chanTg: chan === 'tg', chanCall: chan === 'call', showCar, showVisa, visaKindItems, visaNowItems, showHome, showCredit, showScore, showSsn, entryItems, lawItems, whoItems, isPlan,
      cityLabel: isPlan ? 'В какой город или штат хотите приехать' : 'Город и штат',
      noText,
      sentOk: sent && !verdictNo,
      sentNo: sent && verdictNo,
      step1: step === 1, step2: step === 2, step3: step === 3,
      stepLabel: S.skip ? 'Шаг ' + (step - 1) + ' из 2' : 'Шаг ' + step + ' из 3',
      progress: Math.round((S.skip ? (step - 1) / 2 : step / 3) * 100) + '%',
      canBack: step > (S.skip ? 2 : 1),
      canNext: step < 3,
      isLast: step === 3,
      showStatus: !S.hideStatus,
      next: () => { this.setState({ step: Math.min(3, step + 1) }); setTimeout(() => this.scrollToForm(), 80); },
      back: () => { this.setState({ step: Math.max(1, step - 1) }); setTimeout(() => this.scrollToForm(), 80); },
      showOk2: !isPlan,
      ok1: S.ok1 ?? true,
      ok2: S.ok2 ?? false,
      toggleOk1: () => this.setState({ ok1: !(S.ok1 ?? true) }),
      toggleOk2: () => this.setState({ ok2: !(S.ok2 ?? false) }),
      submit: () => { this.setState({ sent: true }); setTimeout(() => this.scrollToForm(), 80); },
      reset: () => this.setState({ sent: false, step: 1 }),
      sent,
      notSent: !sent
    };
  }
}
