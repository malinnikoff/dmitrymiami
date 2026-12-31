/* Адаптер: заявки, история, ссылки под рилсы, фото */
(function () {
  const CFG = window.SITE_CONFIG || {};
  const ROOT = () => document.getElementById('app');
  const TPL = () => document.getElementById('tpl');
  const CONTACT_IDS = ['ig', 'nm', 'ph', 'phtg', 'ph2', 'bn', 'bp', 'bptg', 'bp2', 'trPhotos'];
  const CHAN = { wa: 'WhatsApp', tg: 'Telegram', call: 'Звонок' };
  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const DOW = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const DOWF = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const clean = (el) => { const c = el.cloneNode(true); c.querySelectorAll('span').forEach((s) => s.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const track = (name, p) => { try { if (window.gtag) window.gtag('event', name, p || {}); } catch (e) {} };

  class Site extends Component {
    constructor() {
      super();
      this.vals = {}; this.ans = {}; this.files = []; this.openDet = [];
      this._shown = null; this._viewKey = ''; this.source = this.readSource();
      const igq = (new URLSearchParams(location.search).get('ig') || '').trim(); if (igq) this.vals.ig = igq;
    }
    readSource() {
      const q = new URLSearchParams(location.search); const o = [];
      const PG = { move: 'переезд', us: 'я уже в США', cons: 'консультация', check: 'чек-лист', book: 'запись на консультацию', auto: 'авто', home: 'жильё', credit: 'кредитная история', visa: 'визы', bizvisa: 'бизнес-визы', work: 'работа', prof: 'обучение профессии', study: 'учёба', first: 'первые шаги', health: 'здоровье' };
      const to = q.get('to') || (/\/check\/?$/.test(location.pathname) ? 'check' : '');
      if (to) o.push('Сайт, ' + (PG[to] || to));
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ref'].forEach((k) => { if (q.get(k)) o.push(k + '=' + q.get(k)); });
      return o.join(', ');
    }
    makeDays() {
      const now = new Date(); const out = [];
      for (let i = 1; i <= 6; i++) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        out.push({ id: 'd' + i, dow: DOW[d.getDay()], num: String(d.getDate()), full: DOWF[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] });
      }
      return out;
    }
    setP(p) {
      this.state.p = p;
      const a = document.querySelector('[data-pass]'); const b = document.querySelector('[data-road]');
      if (a) a.style.left = 'calc((100% - 44px) * ' + p.toFixed(3) + ')';
      if (b) b.style.width = 'calc((100% - 0px) * ' + p.toFixed(3) + ' + 8px)';
    }
    /* сохраняем то, что человек ввёл, до перерисовки */
    harvest() {
      const root = ROOT(); if (!root) return;
      root.querySelectorAll('input[id],textarea[id]').forEach((el) => {
        if (el.type === 'file' || el.type === 'checkbox') return;
        this.vals[el.id] = el.value;
      });
      this.openDet = Array.prototype.map.call(root.querySelectorAll('details'), (d) => d.open);
      const form = root.querySelector('#form');
      if (!form || this.state.sent || !this._shown) return;
      const a = {};
      form.querySelectorAll('button[aria-pressed="true"]').forEach((b) => {
        const g = b.parentElement; const t = g && g.previousElementSibling;
        if (!t) return;
        const title = clean(t);
        if (!title || /Как с вами связаться|Как вас зовут|^Где вы сейчас|^Что нужно\?/.test(title)) return;
        const text = b.textContent.replace(/^✓\s*/, '').trim();
        a[title] = a[title] ? a[title] + ', ' + text : text;
      });
      form.querySelectorAll('input[id],textarea[id]').forEach((el) => {
        if (el.type === 'file' || el.type === 'checkbox' || CONTACT_IDS.indexOf(el.id) >= 0) return;
        const v = el.value.trim(); if (!v) return;
        const lab = form.querySelector('label[for="' + el.id + '"]');
        let title = lab ? clean(lab) : '';
        if (!title) { const p = el.previousElementSibling; title = p ? clean(p) : (el.placeholder || el.id); }
        a[title] = v;
      });
      this.ans[this._shown] = a;
    }
    _paint() {
      this.harvest();
      const root = ROOT(); const act = document.activeElement;
      const focusId = act && act.id ? act.id : null;
      const sel = act && typeof act.selectionStart === 'number' ? [act.selectionStart, act.selectionEnd] : null;
      const vals = this.renderVals();
      window.__dcRender(TPL(), vals, root);
      this._shown = vals.step1 ? 1 : vals.step2 ? 2 : vals.step3 ? 3 : null;
      root.querySelectorAll('input[id],textarea[id]').forEach((el) => {
        if (el.type !== 'file' && el.type !== 'checkbox' && this.vals[el.id] != null) el.value = this.vals[el.id];
      });
      root.querySelectorAll('details').forEach((d, i) => { if (this.openDet[i]) d.open = true; });
      if (focusId) { const el = document.getElementById(focusId); if (el) { try { el.focus({ preventScroll: true }); if (sel) el.setSelectionRange(sel[0], sel[1]); } catch (e) {} } }
      this.setP(this.state.p ?? 0.08);
      this.syncHistory();
    }
    /* кнопка «назад» в браузере */
    view() { const s = this.state; return { page: s.page || null, detail: s.detail || null, check: !!s.check, book: !!s.book }; }
    syncHistory() {
      const v = this.view(); const k = JSON.stringify(v);
      if (k === this._viewKey) return;
      if (this._popping) { this._viewKey = k; return; }
      try { if (this._viewKey === '') history.replaceState(v, ''); else history.pushState(v, ''); } catch (e) {}
      this._viewKey = k;
    }
    mount() {
      this.state = {}; this._viewKey = '';
      window.addEventListener('popstate', (e) => {
        const v = e.state || { page: null, detail: null, check: false, book: false };
        this._popping = true;
        this.setState({ page: v.page, detail: v.detail, check: v.check, book: v.book, menu: false, hideStatus: !!v.page, bookDone: false, sent: false });
        setTimeout(() => { this._popping = false; this._viewKey = JSON.stringify(v); window.scrollTo(0, 0); }, 30);
      });
      document.addEventListener('change', (e) => {
        const t = e.target;
        if (t && t.id === 'trPhotos' && t.files) {
          this.files = this.files.concat(Array.prototype.slice.call(t.files)).slice(0, 8);
          this.setState({ photos: this.files.length });
        }
      });
      this.routeFromUrl();
      this._paint();
      track('site_open', { source: this.source });
    }
    routeFromUrl() {
      const to = new URLSearchParams(location.search).get('to') || (/\/check\/?$/.test(location.pathname) ? 'check' : null);
      if (!to) return;
      const SVC = ['auto', 'home', 'credit', 'visa', 'work', 'prof', 'study', 'first', 'health', 'bizvisa'];
      if (to === 'move') this.state = Object.assign(this.state, { page: 'move', status: 'plan', hideStatus: true, svc: ['cons'] });
      else if (to === 'us') this.state = Object.assign(this.state, { page: 'us', status: 'in', hideStatus: true, svc: [] });
      else if (SVC.indexOf(to) >= 0) this.state = Object.assign(this.state, { page: 'us', status: 'in', hideStatus: true, svc: [to], detail: to });
      else if (to === 'cons') this.state = Object.assign(this.state, { page: 'move', status: 'plan', hideStatus: true, svc: ['cons'], detail: 'cons' });
      else if (to === 'check') this.state = Object.assign(this.state, { page: 'move', status: 'plan', hideStatus: true, check: true, ctab: new URLSearchParams(location.search).get('t') === 'after' ? 'after' : 'before' });
      else if (to === 'book') this.state = Object.assign(this.state, { page: 'move', status: 'plan', hideStatus: true, book: true, svc: ['cons'] });
    }
    /* ===== отправка ===== */
    contact(prefix) {
      const chan = this.state.chan ?? 'wa';
      const id = prefix + (chan === 'wa' ? (prefix === 'b' ? 'p' : 'h') : chan === 'tg' ? (prefix === 'b' ? 'ptg' : 'htg') : (prefix === 'b' ? 'p2' : 'h2'));
      const map = { bp: 'bp', bptg: 'bptg', bp2: 'bp2', ph: 'ph', phtg: 'phtg', ph2: 'ph2' };
      const key = prefix === 'b' ? (chan === 'wa' ? 'bp' : chan === 'tg' ? 'bptg' : 'bp2') : (chan === 'wa' ? 'ph' : chan === 'tg' ? 'phtg' : 'ph2');
      return { chan, value: (this.vals[map[key]] || '').trim() };
    }
    check(prefix) {
      const name = ((prefix === 'b' ? this.vals.bn : this.vals.nm) || '').trim();
      const c = this.contact(prefix);
      if (name.length < 2) return 'Напишите, как вас зовут.';
      if (c.chan === 'tg') {
        if (!/^@?[A-Za-z0-9_]{5,32}$/.test(c.value.replace(/^https?:\/\/t\.me\//i, ''))) return 'Проверьте ник в Telegram: от 5 символов, латиницей.';
      } else if (c.value.replace(/\D/g, '').length < 10) return 'Проверьте номер: с кодом страны, например +1 305 123 4567.';
      return '';
    }
    async resize(file) {
      try {
        const bmp = await createImageBitmap(file); const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
        return blob || file;
      } catch (e) { return file; }
    }
    async deliver(text, withFiles, buttons) {
      const chan = this.state.chan ?? 'wa';
      if (!CFG.leadUrl) {
        text = text.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        const link = chan === 'wa' ? 'https://wa.me/19544772740?text=' + encodeURIComponent(text.slice(0, 1500)) : 'https://t.me/dmtriy_miami?text=' + encodeURIComponent(text.slice(0, 1500));
        const w = window.open(link, '_blank'); if (!w) location.href = link;
        this.state.fallback = true; return;
      }
      const fd = new FormData(); fd.append('text', text); fd.append('hp', ''); fd.append('buttons', JSON.stringify(buttons || []));
      if (withFiles) { for (let i = 0; i < this.files.length; i++) { const b = await this.resize(this.files[i]); fd.append('photo' + i, b, 'photo' + i + '.jpg'); } }
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 25000);
      try {
        const r = await fetch(CFG.leadUrl, { method: 'POST', body: fd, signal: ctl.signal });
        if (!r.ok) throw new Error('bad ' + r.status);
      } finally { clearTimeout(to); }
    }
    igLink() {
      const raw = (this.vals.ig || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
      return /^[A-Za-z0-9._]{1,30}$/.test(raw) ? { nick: raw, url: 'https://instagram.com/' + raw } : null;
    }
    chatLink(c) {
      const digits = c.value.replace(/\D/g, '');
      if (c.chan === 'wa') return digits ? 'https://wa.me/' + digits : '';
      if (c.chan === 'tg') { const u = c.value.replace(/^@/, '').replace(/^https?:\/\/t\.me\//i, ''); return /^[A-Za-z0-9_]{4,}$/.test(u) ? 'https://t.me/' + u : (digits ? 'https://t.me/+' + digits : ''); }
      return '';
    }
    leadText() {
      const S = this.state; const rv = this.renderVals();
      const c = this.contact('f'); const L = []; const B = [];
      const E = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const TYPES = { auto: '🚗 Машина', home: '🏠 Жильё', credit: '💳 Кредитная история', visa: '🛂 Визы', bizvisa: '💼 Бизнес-визы', work: '💼 Работа', study: '🎓 Учёба', prof: '🎓 Обучение профессии', first: '🧭 Первые недели', health: '🩺 Медицина и страховка', cons: '📞 Консультация' };
      const tp = (S.svc || []).map((k) => (k === 'visa' && S.visaKind === 'biz' ? TYPES.bizvisa : TYPES[k])).filter(Boolean);
      const HR = '━━━━━━━━━━━━━━';
      const CI = { wa: '💬', tg: '✉️', call: '📞' };
      L.push(rv.curious ? '<b>👀 ЛЮБОПЫТНО</b>' : '<b>🔥 ГОРЯЧАЯ ЗАЯВКА</b>');
      L.push('<b>' + E(tp.length ? tp.join(' + ') : (S.status === 'plan' ? '✈️ Переезд' : '🆕 Заявка')) + '</b>');
      if (!((S.svc || []).length && (S.svc || []).every((k) => k === 'prof'))) L.push(S.status === 'plan' ? '✈️ Планирует переезд' : '🇺🇸 Уже в США');
      if ((S.svc || []).some((k) => ['first', 'health', 'visa', 'bizvisa'].indexOf(k) >= 0)) L.push((S.svc || []).some((k) => k === 'visa' || k === 'bizvisa') ? '⚠️ Нет партнёра: подобрать адвоката, ответить лично' : '⚠️ Нет партнёра: ответить лично, подобрать человека');
      L.push(HR);
      L.push('👤 <b>' + E((this.vals.nm || '').trim()) + '</b>');
      L.push(CI[c.chan] + ' ' + E(CHAN[c.chan]) + ': ' + E(c.value));
      const cl = this.chatLink(c);
      if (cl) B.push({ text: c.chan === 'wa' ? '💬 WhatsApp' : '💬 Telegram', url: cl });
      const ig = this.igLink();
      if (ig) { B.push({ text: '📷 Instagram', url: ig.url }); L.push('📷 Instagram: @' + E(ig.nick)); }
      const ansL = [];
      const shortQ = (k) => { const t = String(k).trim(); const i = t.indexOf('?'); return (i > 0 ? t.slice(0, i) : t.replace(/[:.]$/, '')).trim(); };
      const LABELS = [['С кем переезжа', 'Кто едет'], ['Когда планируете', 'Сроки'], ['Сколько денег', 'Бюджет'], ['Есть ли у вас виза', 'Виза'], ['Из какой страны', 'Откуда'], ['В какой город', 'Город'], ['Ваша ситуация', 'Ситуация'], ['Что нужно', 'Тема']];
      const shortLabel = (k) => { const t = shortQ(k); for (const [p, l] of LABELS) if (t.startsWith(p)) return l; return t; };
      [1, 2, 3].forEach((n) => { const a = this.ans[n]; if (a) Object.keys(a).forEach((k) => ansL.push(E(shortLabel(k)) + ': <b>' + E(a[k]) + '</b>')); });
      if (ansL.length) { L.push(HR); ansL.forEach((x) => L.push(x)); }
      if (this.files.length) { L.push(''); L.push('📎 Фото: ' + this.files.length + ' шт. (ниже)'); }
      if (rv.sentNo) L.push('\n⚠️ Сайт показал отказ: ' + E(rv.noText));
      if (this.source) { L.push(''); L.push('<i>Источник: ' + E(this.source) + '</i>'); }
      this._buttons = B;
      return L.join('\n');
    }
    async doSubmit() {
      if (this.state.sending) return;
      this.harvest();
      if (!(this.state.ok1 ?? true)) { this.setState({ sendErr: 'Отметьте согласие внизу.' }); return; }
      const err = this.check('f');
      if (err) { this.setState({ sendErr: err }); return; }
      const text = this.leadText();
      this.setState({ sending: true, sendErr: '' });
      try {
        await this.deliver(text, true, this._buttons);
        track('lead_sent', { source: this.source });
        this.setState({ sending: false, sent: true });
        setTimeout(() => this.scrollToForm(), 80);
      } catch (e) {
        this.setState({ sending: false, sendErr: 'Не получилось отправить. Проверьте интернет и нажмите ещё раз или напишите мне в Telegram: @dmtriy_miami' });
      }
    }
    async doBook() {
      if (this.state.sending) return;
      this.harvest();
      const err = this.check('b');
      if (err) { this.setState({ sendErr: err }); return; }
      const c = this.contact('b'); const rv = this.renderVals();
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
      const igb = this.igLink(); const cb = this.chatLink(c);
      const E = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const when = rv.bookSummary.replace(' по вашему времени.', '');
      const HR = '━━━━━━━━━━━━━━'; const CI = { wa: '💬', tg: '✉️', call: '📞' };
      const tL = ['<b>💰 КОНСУЛЬТАЦИЯ $150</b>', '📅 <b>' + E(when) + '</b>', '<i>время клиента' + (tz ? ', ' + E(tz) : '') + '</i>', HR, '👤 <b>' + E((this.vals.bn || '').trim()) + '</b>', CI[c.chan] + ' ' + E(CHAN[c.chan]) + ': ' + E(c.value)];
      const bB = [];
      if (cb) bB.push({ text: c.chan === 'wa' ? '💬 WhatsApp' : '💬 Telegram', url: cb });
      if (igb) { bB.push({ text: '📷 Instagram', url: igb.url }); tL.push('📷 Instagram: @' + E(igb.nick)); }
      if (this.source) { tL.push(''); tL.push('<i>Источник: ' + E(this.source) + '</i>'); }
      const text = tL.join('\n');
      this.setState({ sending: true, sendErr: '' });
      try {
        await this.deliver(text, false, bB);
        track('book_sent', { source: this.source });
        this.setState({ sending: false, bookDone: true });
        setTimeout(() => this.toPageTop(), 80);
      } catch (e) {
        this.setState({ sending: false, sendErr: 'Не получилось отправить. Проверьте интернет и нажмите ещё раз или напишите мне в Telegram: @dmtriy_miami' });
      }
    }
    renderVals() {
      const v = super.renderVals();
      const S = this.state; const chan = S.chan ?? 'wa';
      const n = this.files.length;
      const svcs = S.svc || [];
      const onlyMe = svcs.length > 0 && svcs.every((k) => ['cons', 'auto', 'work'].indexOf(k) >= 0);
      const we = chan === 'tg' ? 'Мы напишем вам в Telegram' : chan === 'call' ? 'Мы позвоним вам' : 'Мы свяжемся с вами';
      const me = chan === 'tg' ? 'Я напишу вам в Telegram' : chan === 'call' ? 'Я позвоню вам' : 'Я свяжусь с вами';
      const thanks = S.fallback
        ? 'Откроется чат со мной. Нажмите «Отправить», и заявка придёт ко мне.'
        : (onlyMe ? me : we) + ' в ближайшее время.';
      return Object.assign(v, {
        photoLabel: n ? 'Выбрано фото: ' + n + '. Добавить ещё' : 'Добавить фото',
        thanksText: thanks,
        sendErr: S.sendErr || '',
        submitLabel: S.sending ? 'Отправляю…' : 'Отправить ответы',
        bookLabel: S.sending ? 'Отправляю…' : 'Отправить запрос',
        submit: () => this.doSubmit(),
        confirmBook: () => this.doBook()
      });
    }
  }
  function start() {
    const app = new Site();
    window.__site = app;
    app.mount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
