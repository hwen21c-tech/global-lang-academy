/* =====================================================================
   글로벌 언어유치원 v2 · core
   상태(localStorage) · 날짜 · 음성 · 단원/낱말 · 복습 기록 · 그림책
   ===================================================================== */
window.G = (function () {
  'use strict';

  const D = window.GLA_DATA;
  const LANGS = {};
  D.languages.forEach(l => { LANGS[l.key] = l; });
  const LKEYS = D.languages.map(l => l.key);
  const BANDS = D.bands;
  const KEY = 'gla.v1';
  const PIN = '0623';
  const COIN = 60;
  const DRAFT_V = 4;
  /* 말하기 속도 3단계 — 처음에는 '천천히(0.75x)'로 시작한다 */
  const RATES = [
    { v: 0.55, emoji: '🐢', label: '아주 천천히' },
    { v: 0.75, emoji: '🚶', label: '천천히' },
    { v: 0.95, emoji: '🐇', label: '보통' }
  ];
  const RATE_DEFAULT = 0.75;
  const OLD_RATE = { 0.7: 0.55, 0.85: 0.75, 1: 0.75, 1.15: 0.95, 0.55: 0.55, 0.75: 0.75, 0.95: 0.95 };

  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uniq = a => { const seen = {}; return a.filter(x => { if (!x || seen[x]) return false; seen[x] = 1; return true; }); };
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function chunk(a, n) { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }

  /* 국기 — 기기 이모지 폰트에 기대지 않도록 작은 SVG로 그린다 */
  const FLAG_SVG = {
    en: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#fff"/>' +
      '<g fill="#D9534F"><rect y="0" width="24" height="2.3"/><rect y="4.6" width="24" height="2.3"/>' +
      '<rect y="9.1" width="24" height="2.3"/><rect y="13.7" width="24" height="2.3"/></g>' +
      '<rect width="10" height="8.6" fill="#2B4C86"/>' +
      '<g fill="#fff"><circle cx="2" cy="2" r=".8"/><circle cx="5" cy="2" r=".8"/><circle cx="8" cy="2" r=".8"/>' +
      '<circle cx="3.5" cy="4.3" r=".8"/><circle cx="6.5" cy="4.3" r=".8"/><circle cx="2" cy="6.6" r=".8"/>' +
      '<circle cx="5" cy="6.6" r=".8"/><circle cx="8" cy="6.6" r=".8"/></g></svg>',
    ja: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#fff"/>' +
      '<circle cx="12" cy="8" r="4.4" fill="#D6363B"/></svg>',
    zh: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#DE2910"/>' +
      '<g fill="#FFDE00"><path d="M4.6 3.2l.9 2.6 2.7.1-2.2 1.6.8 2.6-2.2-1.5-2.2 1.5.8-2.6-2.2-1.6 2.7-.1z"/>' +
      '<circle cx="9.4" cy="2.4" r=".75"/><circle cx="10.7" cy="4.2" r=".75"/>' +
      '<circle cx="10.7" cy="6.4" r=".75"/><circle cx="9.4" cy="8.1" r=".75"/></g></svg>'
  };
  const flag = k => '<span class="flag" aria-hidden="true">' + (FLAG_SVG[k] || '') + '</span>';

  /* ------------------------------------------------------------ 상태 */
  function defaultBand(id) { return id === 'first' ? 'elem' : 'pre'; }
  function blankKid(id, name, avatar, band) {
    return {
      id, name, avatar,
      band: BANDS[band] ? band : defaultBand(id),
      done: { en: [], ja: [], zh: [] },
      stamps: [], claims: [],
      rate: RATE_DEFAULT, draft: null,
      review: { learned: [], wrong: [] },
      booksRead: [],
      mission: { d: '', text: '', say: '', lang: 'en', done: false }
    };
  }
  const DEFAULT = () => ({
    v: 3,
    course: 'step',
    active: 'first',
    pron: 1,
    kids: {
      first: blankKid('first', '첫째', '🦁'),
      second: blankKid('second', '둘째', '🐰'),
      guest: blankKid('guest', '게스트', '🐨')
    }
  });

  function load() {
    const base = DEFAULT();
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return base;
      if (p.active && (base.kids[p.active] || (p.kids && p.kids[p.active]))) base.active = p.active;
      if (p.course === 'speed' || p.course === 'step') base.course = p.course;
      base.pron = p.pron === 0 ? 0 : 1;
      Object.keys(p.kids || {}).forEach(id => {
        const src = p.kids[id];
        if (!src || typeof src !== 'object') return;
        const t = base.kids[id] || blankKid(id, String(src.name || '새 어린이'), D.avatars[0], src.band);
        t.name = String(src.name || t.name).slice(0, 12);
        t.avatar = D.avatars.indexOf(src.avatar) >= 0 ? src.avatar : t.avatar;
        t.band = BANDS[src.band] ? src.band : defaultBand(id);
        LKEYS.forEach(k => {
          if (Array.isArray(src.done && src.done[k])) t.done[k] = src.done[k].filter(x => typeof x === 'string');
        });
        if (Array.isArray(src.stamps)) t.stamps = src.stamps.filter(s => s && s.d && s.lang).slice(-600);
        if (Array.isArray(src.claims)) t.claims = src.claims.filter(c => c && typeof c.coins === 'number').slice(-200);
        t.rate = OLD_RATE[src.rate] !== undefined ? OLD_RATE[src.rate] : RATE_DEFAULT;
        if (src.draft && src.draft.v === DRAFT_V && src.draft.d && src.draft.lang && src.draft.unit) t.draft = src.draft;
        if (src.review && Array.isArray(src.review.learned)) {
          t.review.learned = src.review.learned.filter(x => x && x.lang && x.w).slice(-300);
        }
        if (src.review && Array.isArray(src.review.wrong)) {
          t.review.wrong = src.review.wrong.filter(x => x && x.lang && x.answer).slice(-150);
        }
        if (Array.isArray(src.booksRead)) t.booksRead = src.booksRead.filter(x => typeof x === 'string').slice(-200);
        if (src.mission && src.mission.d) t.mission = src.mission;
        base.kids[id] = t;
      });
      return base;
    } catch (e) { return base; }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장 실패는 조용히 */ }
  }
  const kid = () => S.kids[S.active] || S.kids.first;
  const bandOf = () => (BANDS[kid().band] ? kid().band : 'pre');
  const rateOf = () => {
    const r = kid().rate;
    return RATES.some(x => x.v === r) ? r : RATE_DEFAULT;
  };
  function setRate(v) {
    const n = Number(v);
    if (!RATES.some(x => x.v === n)) return;
    kid().rate = n; save();
  }
  const rateLabel = v => {
    const m = RATES.filter(x => x.v === v)[0];
    return m ? m.emoji + ' ' + v.toFixed(2) + 'x (' + m.label + ')' : '';
  };
  /* 한글 읽기 표시 (기본 ON) */
  const pronOn = () => S.pron !== 0;
  function setPron(on) { S.pron = on ? 1 : 0; save(); }
  /* 소리 화면 공통 바 — 속도 3단계 + 한글 읽기 ON/OFF */
  function soundBar() {
    const cur = rateOf();
    return '<div class="soundbar">' +
      '<span class="sb-label">말하기 속도</span>' +
      '<div class="sb-rates">' + RATES.map(r =>
        '<button class="sb-rate' + (r.v === cur ? ' on' : '') + '" data-act="rate" data-v="' + r.v + '" type="button">' +
          r.emoji + ' ' + r.v.toFixed(2) + 'x<span class="sb-sub">' + r.label + '</span></button>').join('') + '</div>' +
      '<button class="sb-pron' + (pronOn() ? ' on' : '') + '" data-act="pron" type="button" title="한글 읽는 법 표시">' +
        '🔤<span class="sb-pron-t"> 한글 읽기</span> ' + (pronOn() ? 'ON' : 'OFF') + '</button>' +
    '</div>';
  }
  function applyPronBody() {
    if (typeof document === 'undefined' || !document.body) return;
    document.body.classList.toggle('nopron', !pronOn());
  }

  /* ------------------------------------------------------------ 날짜 */
  const pad = n => (n < 10 ? '0' + n : '' + n);
  const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => dkey(new Date());
  function addDays(key, n) {
    const d = new Date(key + 'T00:00:00');
    d.setDate(d.getDate() + n);
    return dkey(d);
  }
  const shortDate = () => { const d = new Date(); return (d.getMonth() + 1) + '.' + d.getDate(); };
  const WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];
  const dateLabel = () => { const d = new Date(); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WEEKDAY[d.getDay()] + '요일'; };
  function weekStartKey() {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return dkey(d);
  }
  const monthPrefix = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const stampsOf = k => (k.stamps || []);
  const stampsToday = (k, lang) => stampsOf(k).some(s => s.d === today() && (!lang || s.lang === lang));

  /* ------------------------------------------------------------ 단원 */
  const unitById = (lang, id) => (LANGS[lang] ? LANGS[lang].units.filter(u => u.id === id)[0] : null) || null;
  const doneList = (k, lang) => (k.done[lang] || (k.done[lang] = []));
  const stepUnits = lang => LANGS[lang].units.filter(u => !u.spd);
  const nextUnit = lang => {
    const dn = doneList(kid(), lang);
    const list = stepUnits(lang);
    return list.filter(u => dn.indexOf(u.id) < 0)[0] || list[0];
  };
  const progOf = (k, lang) => {
    const list = stepUnits(lang);
    const t = list.length;
    const dn = doneList(k, lang);
    const n = list.filter(u => dn.indexOf(u.id) >= 0).length;
    return { done: n, total: t, pct: Math.round(n / t * 100) };
  };

  /* ------------------------------------------------------------ 코스(차근차근/스피드) */
  const course = () => (S.course === 'speed' ? 'speed' : 'step');
  function setCourse(c) { S.course = c === 'speed' ? 'speed' : 'step'; save(); }
  const speedMeta = lang => (D.speed && D.speed[lang]) || null;
  const speedUnits = lang => LANGS[lang].units.filter(u => u.spd);
  const speedDay = (lang, d) => speedUnits(lang).filter(u => u.day === d)[0] || null;
  function speedDone(k, lang) {
    const dn = doneList(k, lang);
    const list = speedUnits(lang);
    return { done: list.filter(u => dn.indexOf(u.id) >= 0).length, total: list.length };
  }
  function nextSpeedUnit(lang) {
    const dn = doneList(kid(), lang);
    const list = speedUnits(lang);
    return list.filter(u => dn.indexOf(u.id) < 0)[0] || null;
  }
  function speedNext(lang, unitId) {
    const list = speedUnits(lang);
    const i = list.map(u => u.id).indexOf(unitId);
    return i >= 0 && list[i + 1] ? list[i + 1] : null;
  }
  const traceText = u => {
    const g = String(u.glyph || '');
    return g.length > 6 ? g.split(/\s+/)[0] : g;
  };

  /* ------------------------------------------------------------ 낱말 묶음 */
  function cleanKo(s) {
    return String(s || '').replace(/\([^)]*\)/g, '').replace(/[.。!?！？~]+$/g, '').trim();
  }
  /* 한국어 조사 · 영어 a/an — 그림책 문장이 자연스럽게 읽히도록 */
  function hasBatchim(w) {
    const c = String(w || '').trim().slice(-1);
    const code = c.charCodeAt(0);
    return code >= 0xAC00 && code <= 0xD7A3 && ((code - 0xAC00) % 28) !== 0;
  }
  function josa(w, a, b) { return String(w) + (hasBatchim(w) ? a : b); }
  const josaSuf = (w, a, b) => (hasBatchim(w) ? a : b);
  function aW(w) { return (/^[aeiou]/i.test(String(w)) ? 'an ' : 'a ') + w; }
  function parseExtra(langKey, e) {
    const t = String(e || '').trim().split(/\s+/).filter(Boolean);
    if (!t.length) return { w: '', ko: '' };
    if (langKey === 'zh') {
      const hangul = t.filter(x => /[\uAC00-\uD7A3]/.test(x));
      const cjk = t.filter(x => /[\u4E00-\u9FFF]/.test(x));
      const w = cjk.length ? cjk.join(' ') : t[0];
      return { w: w, ko: cleanKo(hangul.join(' ')) };
    }
    return { w: t[0], ko: cleanKo(t.slice(1).join(' ')) };
  }
  function emojiFor(word, ko) {
    const a = D.wordEmoji[cleanKo(ko)];
    if (a) return a;
    return D.wordEmoji[String(word || '').toLowerCase()] || '';
  }
  function wordPack(lang, u, band) {
    const want = band === 'pre' ? 10 : 12;
    const out = [{ w: u.word, ko: cleanKo(u.wordKo), emoji: emojiFor(u.word, u.wordKo) }];
    (u.extras || []).forEach(e => {
      if (out.length >= want) return;
      const p = parseExtra(lang, e);
      if (!p.w || !p.ko) return;
      if (out.some(x => x.w === p.w || x.ko === p.ko)) return;
      out.push({ w: p.w, ko: p.ko, emoji: emojiFor(p.w, p.ko) });
    });
    if (out.length < want) {
      const sibs = LANGS[lang].units.filter(x => x.id !== u.id && x.sec === u.sec);
      const rest = LANGS[lang].units.filter(x => x.id !== u.id && x.sec !== u.sec);
      shuffle(sibs).concat(shuffle(rest)).forEach(x => {
        if (out.length >= want) return;
        const ko = cleanKo(x.wordKo), w = x.word;
        if (!w || !ko) return;
        if (out.some(y => y.w === w || y.ko === ko)) return;
        out.push({ w: w, ko: ko, emoji: emojiFor(w, ko) });
      });
    }
    return out;
  }
  /* ------------------------------------------------------------ 한글 읽는 법 */
  function reading(text, lang) {
    try {
      if (!window.GLA_PRON) return '';
      return String(window.GLA_PRON.read(String(text || ''), lang) || '').trim();
    } catch (e) { return ''; }
  }
  /* 화면에 붙이는 작은 표기 — <span class="pron">[애플]</span> */
  function pronTag(text, lang) {
    const src = String(text == null ? '' : text).trim();
    if (!src || !/[A-Za-z\u3040-\u30FF\u4E00-\u9FFF]/.test(src)) return '';
    const r = reading(src, lang);
    if (!r) return '';
    if (r.replace(/[\s.,!?~。！？，、'"“”‘’·:;[\]]/g, '') === src.replace(/[\s.,!?~。！？，、'"“”‘’·:;[\]]/g, '')) return '';
    return '<span class="pron">[' + esc(r) + ']</span>';
  }

  function frameSentence(lang, u) {
    if (lang === 'ja') return '「' + u.word + '」と いってみましょう。';
    if (lang === 'zh') return '请说「' + u.word + '」。';
    return 'Can you say “' + u.word + '”?';
  }
  function questionSentence(lang, u) {
    if (lang === 'ja') return 'これは「' + u.word + '」ですか。';
    if (lang === 'zh') return '这是' + zhWord(u) + '吗？';
    return 'Is this ' + aW(u.word) + '?';
  }
  function zhWord(u) {
    const t = String(u.word || '');
    if (/[\u4E00-\u9FFF]/.test(t)) return t;
    if (u.wordCh) return u.wordCh;
    const p = parseExtra('zh', (u.extras || [])[0]);
    return p.w || t;
  }
  /* 낱말로 만드는 짧은 문장 — 단원 문장이 모자랄 때 채운다 */
  function wordSentence(lang, w, i) {
    const ko = cleanKo(w.ko);
    if (lang === 'ja') {
      return i % 2 ? { s: w.w + 'を みます。', ko: josa(ko, '을', '를') + ' 봐요.' }
        : { s: w.w + 'が すきです。', ko: josa(ko, '을', '를') + ' 좋아해요.' };
    }
    if (lang === 'zh') {
      const c = /[\u4E00-\u9FFF]/.test(w.w) ? w.w : (w.ch || '');
      if (!c) return null;
      return i % 2 ? { s: '我看见' + c + '。', ko: '나는 ' + josa(ko, '을', '를') + ' 봐요.' }
        : { s: '我喜欢' + c + '。', ko: '나는 ' + josa(ko, '을', '를') + ' 좋아해요.' };
    }
    return i % 2 ? { s: 'I see ' + aW(w.w) + '.', ko: josa(ko, '이', '가') + ' 보여요.' }
      : { s: 'I like the ' + w.w + '.', ko: '나는 ' + josa(ko, '을', '를') + ' 좋아해요.' };
  }
  /* 문장 묶음 — 최대 n개(기본 6). 손으로 쓴 문장 → 대표 문장 → 틀·질문·낱말 문장 순서 */
  function sentencePack(lang, u, n) {
    const want = n || 6;
    const out = [];
    const push = x => {
      if (!x || !x.s) return;
      const s = String(x.s).trim();
      if (!s || out.some(y => y.s === s)) return;
      out.push({ s: s, ko: String(x.ko || '').trim() || s });
    };
    (u.sents || []).forEach(p => push({ s: p[0], ko: p[1] }));
    const raw = String(u.sent || '').trim();
    const koRaw = String(u.sentKo || '').trim();
    const parts = raw.split(/(?<=[.!?。！？])\s*/).filter(Boolean);
    const kparts = koRaw.split(/(?<=[.!?。！？])\s*/).filter(Boolean);
    const same = kparts.length === parts.length;
    parts.forEach((s, i) => push({ s: s, ko: same ? kparts[i] : koRaw }));
    if (out.length < want) push({ s: frameSentence(lang, u), ko: '‘' + cleanKo(u.wordKo) + '’라고 말해 봐요.' });
    if (out.length < want) push({ s: questionSentence(lang, u), ko: '이게 ‘' + cleanKo(u.wordKo) + '’인지 물어봐요.' });
    if (out.length < want) {
      const ws = wordPack(lang, u, 'elem');
      for (let i = 0; i < ws.length && out.length < want; i++) push(wordSentence(lang, ws[i], i));
    }
    return out.slice(0, want);
  }
  function tokenize(lang, s) {
    const t = String(s || '').trim().split(/\s+/).filter(Boolean);
    if (t.length >= 2) return t;
    const chars = Array.from(String(s || '').replace(/[。！？，、.,!?]/g, '')).filter(Boolean);
    return chars.length >= 2 ? chars : t;
  }

  /* ------------------------------------------------------------ 복습 기록 */
  const INTERVALS = [1, 3, 7, 14];
  function recordLearned(k, lang, u, words) {
    const r = k.review || (k.review = { learned: [], wrong: [] });
    const day = today();
    (words || []).forEach(w => {
      if (!w || !w.w) return;
      const hit = r.learned.filter(x => x.lang === lang && x.unit === u.id && x.w === w.w)[0];
      if (hit) return;
      r.learned.push({
        id: lang + '|' + u.id + '|' + w.w, lang: lang, unit: u.id, w: w.w, ko: w.ko, em: w.emoji || '',
        at: day, stage: 0, next: addDays(day, INTERVALS[0]), reps: 0, grad: false
      });
    });
    if (r.learned.length > 300) r.learned = r.learned.slice(-300);
  }
  function recordWrong(k, o) {
    const r = k.review || (k.review = { learned: [], wrong: [] });
    const day = today();
    const hit = r.wrong.filter(x => x.lang === o.lang && x.prompt === o.prompt && x.answer === o.answer && !x.fixed)[0];
    if (hit) { hit.times = (hit.times || 1) + 1; hit.at = day; }
    else {
      r.wrong.push({
        id: 'w' + Date.now() + Math.floor(Math.random() * 999),
        lang: o.lang, unit: o.unit || '', prompt: o.prompt || '', answer: String(o.answer || ''),
        w: o.w || '', ko: o.ko || '', em: o.em || '', at: day, times: 1, fixed: false
      });
    }
    if (r.wrong.length > 150) r.wrong = r.wrong.slice(-150);
  }
  function learnedYesterday(k, lang) {
    const y = addDays(today(), -1);
    return (k.review.learned || []).filter(x => x.lang === lang && x.at === y);
  }
  function dueItems(k, lang) {
    const day = today();
    const learned = (k.review.learned || []).filter(x => (!lang || x.lang === lang) && !x.grad && x.next && x.next <= day);
    const wrong = (k.review.wrong || []).filter(x => (!lang || x.lang === lang) && !x.fixed);
    return { learned: learned, wrong: wrong };
  }
  function markReview(k, item, ok) {
    if (!item) return;
    if (item.kind === 'wrong') {
      const hit = (k.review.wrong || []).filter(x => x.id === item.id)[0];
      if (hit) {
        if (ok) { hit.correct = (hit.correct || 0) + 1; if (hit.correct >= 1) hit.fixed = true; }
        else { hit.times = (hit.times || 1) + 1; hit.fixed = false; }
      }
      return;
    }
    const hit = (k.review.learned || []).filter(x => x.id === item.id)[0];
    if (!hit) return;
    if (ok) {
      hit.stage = (hit.stage || 0) + 1;
      hit.reps = (hit.reps || 0) + 1;
      hit.next = hit.stage >= INTERVALS.length ? '' : addDays(today(), INTERVALS[hit.stage]);
      if (hit.stage >= INTERVALS.length) hit.grad = true;
    } else {
      hit.stage = 0;
      hit.next = addDays(today(), 1);
      hit.reps = (hit.reps || 0) + 1;
    }
    save();
  }

  /* ------------------------------------------------------------ 생활 회화 미션 */
  function missionFor(lang, u) {
    const s = sentencePack(lang, u, 1)[0];
    return {
      lang: lang, say: s.s,
      text: '오늘 집에서 엄마·아빠에게 “' + s.s + '”라고 말해 보세요.'
    };
  }

  /* ------------------------------------------------------------ 그림책 */
  function speedUnitBook(lang, u) {
    const sounds = String(u.title || '').replace(/^Day \d+ · /, '');
    const reads = (u.read || []).slice(0, 4);
    let panels;
    if (lang === 'ja') {
      panels = [
        { em: '🔤', s: 'きょうは「' + sounds + '」。', ko: '오늘은 ' + sounds + '를 배워요.' },
        { em: '👂', s: 'こえに だして よみます。', ko: '소리 내어 읽어요.' },
        { em: '📖', s: u.sent, ko: u.sentKo },
        { em: '⭐', s: 'よめた！', ko: '읽었어요!' }
      ];
    } else if (lang === 'zh') {
      panels = [
        { em: '🔤', s: '今天学 ' + sounds + '。', ko: '오늘은 ' + sounds + '를 배워요.' },
        { em: '👂', s: '请跟我读。', ko: '따라 읽어 보세요.' },
        { em: '📖', s: u.sent, ko: u.sentKo },
        { em: '⭐', s: '我会读了！', ko: '나는 읽을 수 있어요!' }
      ];
    } else {
      panels = [
        { em: '🔤', s: 'Day ' + u.day + ': ' + reads.join(', ') + '.', ko: 'Day ' + u.day + ' — ' + reads.join(', ') + '를 읽어요.' },
        { em: '👂', s: 'Listen and say: ' + sounds + '.', ko: '듣고 따라 말해요: ' + sounds + '.' },
        { em: '📖', s: u.sent, ko: u.sentKo },
        { em: '⭐', s: 'I can read it!', ko: '나는 읽을 수 있어요!' }
      ];
    }
    const out = { id: 'u:' + lang + ':' + u.id, lang: lang, title: u.title, sub: '⚡ ' + sounds, cover: '⚡', unitId: u.id, panels: panels };
    if (window.SCN) panels.forEach((p, i) => { p.scene = window.SCN.forWord({ em: p.em, ko: p.ko, i: i }); });
    return out;
  }

  function makeUnitBook(lang, u) {
    if (u.spd) return speedUnitBook(lang, u);
    const w = wordPack(lang, u, 'elem');
    /* 손으로 쓴 단원 문장이 넉 장 이상이면 그 문장으로 그림책을 만든다 (문법이 자연스럽다) */
    if (u.sents && u.sents.length >= 4) {
      const emos = [w[0] && w[0].emoji, w[1] && w[1].emoji, w[2] && w[2].emoji, '😊'];
      const panels = u.sents.slice(0, 4).map((p, i) => ({ em: emos[i] || '📖', s: p[0], ko: p[1] }));
      const out = { id: 'u:' + lang + ':' + u.id, lang: lang, title: u.title, sub: u.word + ' · ' + cleanKo(u.wordKo), cover: panels[0].em, unitId: u.id, panels: panels };
      if (window.SCN) panels.forEach((p, i) => { p.scene = window.SCN.forWord({ em: p.em, ko: p.ko, i: i }); });
      return out;
    }
    const w0 = w[0], w1 = w[1] || w[0], w2 = w[2] || w[1] || w[0];
    let panels;
    if (lang === 'ja') {
      panels = [
        { em: w0.emoji || '📖', s: 'これは ' + w0.w + ' です。', ko: '이것은 ' + josa(w0.ko, '이에요', '예요') + '.' },
        { em: w1.emoji || '👀', s: w1.w + ' が みえます。', ko: josa(w1.ko, '이', '가') + ' 보여요.' },
        { em: w2.emoji || '👫', s: w0.w + ' と ' + w1.w + ' は ともだちです。', ko: josa(w0.ko, '과', '와') + ' ' + w1.ko + ', 둘은 친구예요.' },
        { em: '😊', s: w0.w + ' が すきです！', ko: '나는 ' + josa(w0.ko, '을', '를') + ' 좋아해요!' }
      ];
    } else if (lang === 'zh') {
      const c0 = zhWord(u);
      const c1 = /[\u4E00-\u9FFF]/.test(w1.w) ? w1.w : c0;
      const c2 = /[\u4E00-\u9FFF]/.test(w2.w) ? w2.w : c1;
      panels = [
        { em: w0.emoji || '📖', s: '这是' + c0 + '。', ko: '이것은 ' + josa(w0.ko, '이에요', '예요') + '.' },
        { em: w1.emoji || '👀', s: '我看见' + c1 + '。', ko: '나는 ' + josa(w1.ko, '을', '를') + ' 봐요.' },
        { em: w2.emoji || '👫', s: c0 + '和' + c1 + '是朋友。', ko: josa(w0.ko, '과', '와') + ' ' + w1.ko + ', 둘은 친구예요.' },
        { em: '😊', s: '我喜欢' + c2 + '！', ko: '나는 ' + josa(w2.ko, '을', '를') + ' 좋아해요!' }
      ];
    } else {
      panels = [
        { em: w0.emoji || '📖', s: 'This is ' + aW(w0.w) + '.', ko: '이것은 ' + josa(w0.ko, '이에요', '예요') + '.' },
        { em: w1.emoji || '👀', s: 'I see ' + aW(w1.w) + '.', ko: josa(w1.ko, '이', '가') + ' 보여요.' },
        { em: w2.emoji || '👫', s: 'The ' + w0.w + ' and the ' + w1.w + ' are friends.', ko: josa(w0.ko, '과', '와') + ' ' + w1.ko + ', 둘은 친구예요.' },
        { em: '😊', s: 'I like the ' + w0.w + '!', ko: '나는 ' + josa(w0.ko, '을', '를') + ' 좋아해요!' }
      ];
    }
    const out = { id: 'u:' + lang + ':' + u.id, lang: lang, title: u.title, sub: u.word + ' · ' + cleanKo(u.wordKo), cover: w0.emoji || '📖', unitId: u.id, panels: panels };
    if (window.SCN) {
      panels.forEach((p, i) => { p.scene = window.SCN.forWord({ em: p.em, ko: p.ko, i: i }); });
    }
    return out;
  }
  function themeBooks(lang) { return (D.themeBooks || []).filter(b => !lang || b.lang === lang); }
  function bookById(id) {
    if (!id) return null;
    const t = (D.themeBooks || []).filter(b => b.id === id)[0];
    if (t) return t;
    const parts = String(id).split(':');
    if (parts[0] === 'u' && parts.length === 3) {
      const u = unitById(parts[1], parts.slice(2).join(':'));
      if (u) return makeUnitBook(parts[1], u);
    }
    return null;
  }

  /* ------------------------------------------------------------ 음성 */
  let VOICES = [];
  const TTS = { audio: null, fails: 0, off: false, onend: null };
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    try { VOICES = window.speechSynthesis.getVoices() || []; } catch (e) { VOICES = []; }
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch (e) { window.speechSynthesis.onvoiceschanged = refreshVoices; }
  }
  function voiceFor(code) {
    if (!VOICES.length) refreshVoices();
    const base = String(code).split('-')[0].toLowerCase();
    return VOICES.filter(v => v.lang && v.lang.toLowerCase() === String(code).toLowerCase())[0]
      || VOICES.filter(v => v.lang && v.lang.toLowerCase().indexOf(base) === 0)[0] || null;
  }
  /* 기기 음성 팩이 없을 때 쓰는 온라인 음성 (Google TTS 오디오) */
  const TTS_LANG = { en: 'en', ja: 'ja', zh: 'zh-CN' };
  function effRate(o) {
    const base = o && o.rate ? o.rate : 1;
    const spd = o && o.rawRate ? 1 : rateOf();
    const r = base * spd;
    return Math.max(0.4, Math.min(1.4, Math.round(r * 100) / 100));
  }
  function ttsURL(text, langKey, rate) {
    const tl = TTS_LANG[langKey] || 'en';
    const speed = rate < 0.7 ? 0.24 : rate < 0.9 ? 0.4 : 1;
    return 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + encodeURIComponent(tl) +
      '&ttsspeed=' + speed + '&q=' + encodeURIComponent(String(text).slice(0, 180));
  }
  function stopAudio() {
    if (!TTS.audio) return;
    try { TTS.audio.pause(); } catch (e) { /* noop */ }
    try { TTS.audio.src = ''; } catch (e) { /* noop */ }
    TTS.audio = null;
  }
  /* 긴 문장은 170자 단위로 나눠 이어 재생 */
  function ttsChunks(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (t.length <= 170) return [t];
    const out = [];
    let buf = '';
    t.split(/(?<=[.!?。！？,、])\s*/).forEach(part => {
      if ((buf + part).length > 170 && buf) { out.push(buf.trim()); buf = ''; }
      if (part.length > 170) {
        let s = part;
        while (s.length > 170) { out.push(s.slice(0, 170)); s = s.slice(170); }
        buf = s;
      } else buf += part;
    });
    if (buf.trim()) out.push(buf.trim());
    return out.filter(Boolean);
  }
  /* 온라인 음성 재생 — 실패하면 false 를 돌려주고 부르는 쪽이 기기 음성으로 넘어간다 */
  function speakOnline(text, langKey, rate, o) {
    if (TTS.off || typeof Audio === 'undefined') return false;
    try {
      stopAudio();
      const chunks = ttsChunks(text);
      let settled = false;
      const fail = (code) => {
        if (settled) return;
        settled = true;
        try { document.body.dataset.ttsErr = String(code || 'x'); } catch (e) { /* noop */ }
        TTS.fails++;
        if (TTS.fails >= 3) TTS.off = true;
        TTS.audio = null;
        if (o && o.onerror) o.onerror();
        else synthSpeak(text, langKey, rate, o);
      };
      const playAt = i => {
        if (i >= chunks.length) {
          if (settled) return;
          settled = true;
          TTS.fails = 0;
          if (o && o.onend) o.onend();
          return;
        }
        const a = new Audio(ttsURL(chunks[i], langKey, rate));
        a.preload = 'auto';
        TTS.audio = a;
        a.onended = () => playAt(i + 1);
        a.onerror = () => fail(a.error ? a.error.code : 'err');
        let p = null;
        try { p = a.play(); } catch (e) { fail('throw'); return; }
        if (p && p.then) p.then(() => { try { document.body.dataset.tts = 'online'; } catch (e) { /* noop */ } }).catch(e2 => fail((e2 && e2.name) || 'play'));
      };
      playAt(0);
      return true;
    } catch (e) {
      try { document.body.dataset.ttsErr = 'catch:' + (e && e.message ? e.message : e); } catch (e2) { /* noop */ }
      return false;
    }
  }
  function synthSpeak(text, langKey, rate, o) {
    if (!('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = (LANGS[langKey] && LANGS[langKey].speech) || 'en-US';
      u.rate = rate;
      u.pitch = (o && o.pitch) || 1.04;
      const v = voiceFor(u.lang);
      if (v) u.voice = v;
      try { document.body.dataset.tts = v ? 'device' : 'device-default'; } catch (e) { /* noop */ }
      if (o && o.onend) u.onend = o.onend;
      if (o && o.onerror) u.onerror = o.onerror;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function voiceNote(langKey) {
    if (!VOICES.length) refreshVoices();
    if (!VOICES.length) return '';          /* 아직 음성 목록을 못 읽었을 때는 단정하지 않는다 */
    const sz = LANGS[langKey].speech;
    const has = voiceFor(sz);
    if (has) return '';
    if (TTS.off) return '이 기기에 ' + LANGS[langKey].name + ' 음성 팩이 없어 기본 음성으로 읽어요. 기기 설정 → 언어 → 음성 데이터에서 ' + LANGS[langKey].name + ' 음성을 내려받으면 발음이 좋아져요.';
    return '이 기기에 ' + LANGS[langKey].name + ' 음성 팩이 없어 온라인 음성으로 읽어요.';
  }
  function speak(text, langKey, opt) {
    if (!text) return false;
    const o = opt || {};
    const rate = effRate(o);
    const forceOnline = /(?:^|[?&])tts=online(?:&|$)/.test(String(location.search || ''));
    const v = forceOnline ? null : voiceFor((LANGS[langKey] && LANGS[langKey].speech) || 'en-US');
    /* 1순위: 기기 음성 → 2순위: 온라인 음성 → 3순위: 기기 기본 음성 */
    if (!v) {
      if (speakOnline(String(text), langKey, rate, o)) return true;
    }
    if (!('speechSynthesis' in window)) { toast('이 브라우저는 소리를 지원하지 않아요'); return false; }
    try { window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
    return synthSpeak(String(text), langKey, rate, o);
  }
  const stopSpeak = () => {
    stopAudio();
    try { window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
  };

  /* ------------------------------------------------------------ 🎤 따라 말하기 (Web Speech) */
  /* 4교시 롤플레이 밖에서도 아이가 직접 말해 볼 수 있게, 한 엔진을 모든 화면이 같이 쓴다.
     · 아이가 말하다 잠깐 멈춰도 1.2초는 더 기다리고, 인식이 끝나면 이어서 다시 듣는다(최대 9초).
     · 권한 거부·미지원 기기·네트워크 실패는 패널에 안내 문구로 알린다. */
  const SAY_BUDGET = 9000;
  const SAY = {
    rec: null, active: false, done: true, key: '', text: '', lang: 'en',
    said: '', prev: '', started: 0, settle: null, hard: null, btn: null, hooks: null, restarts: 0, err: ''
  };
  function sayApi() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  function sayPart(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function sayPanel(open) { const p = sayPart('sayPanel'); if (p) p.hidden = !open; }
  function sayNote(msg, kind) {
    const n = sayPart('sayNote');
    if (!n) return;
    n.className = 'sp-note' + (kind ? ' ' + kind : '');
    n.textContent = msg || '';
  }
  function sayBtnOn(btn) {
    if (!btn) { SAY.btn = null; return; }
    SAY.btn = btn;
    btn.classList.add('listening');
    btn.setAttribute('aria-pressed', 'true');
  }
  function sayBtnOff() {
    const b = SAY.btn;
    SAY.btn = null;
    if (!b) return;
    b.classList.remove('listening');
    b.setAttribute('aria-pressed', 'false');
  }
  function sayJudging() {
    const heard = String(SAY.said || '').trim();
    if (!heard) {
      sayNote(SAY.err === 'nospeech'
        ? '아직 아무 말도 못 들었어요. 마이크를 누르고 조금 크게 말해 볼까요?'
        : '아직 아무 말도 못 들었어요. 마이크를 누르고 다시 말해 볼까요?', 'warn');
      const hd = sayPart('sayHeard');
      if (hd) hd.textContent = '';
      return;
    }
    const ratio = similarity(SAY.text, heard, SAY.lang);
    const stars = ratio >= 0.72 ? 3 : ratio >= 0.4 ? 2 : 1;
    const pct = Math.round(ratio * 100);
    const fb = stars === 3 ? '발음이 아주 좋아요! 선생님이 박수! 👏'
      : stars === 2 ? '잘했어요! 조금만 더 또박또박 말해 봐요.'
        : '들었어요! 한 번 더 천천히 말해 볼까요?';
    const hd = sayPart('sayHeard');
    if (hd) hd.innerHTML = '들린 말 <b>“' + esc(heard) + '”</b>';
    const st = sayPart('sayStars');
    if (st) st.innerHTML = '<div class="stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
      '<div class="sp-pct">일치율 ' + pct + '% · ' + fb + '</div>';
    sayNote(stars === 3 ? '잘했어요!' : '', stars === 3 ? 'ok' : '');
    if (stars === 3) chimeGood(); else chimeSoft();
    if (ratio >= 0.4 && SAY.hooks && typeof SAY.hooks.onPass === 'function') {
      try { SAY.hooks.onPass({ ratio: ratio, stars: stars, heard: heard }); } catch (e) { /* noop */ }
    }
  }
  function sayEnd() {
    if (SAY.done) { sayBtnOff(); return; }
    SAY.done = true;
    SAY.active = false;
    clearTimeout(SAY.settle); clearTimeout(SAY.hard);
    SAY.settle = null; SAY.hard = null;
    const rec = SAY.rec;
    SAY.rec = null;
    if (rec) { try { rec.abort(); } catch (e) { /* noop */ } }
    sayBtnOff();
    sayJudging();
  }
  function sayFail() {
    if (SAY.done) return;
    SAY.done = true;
    SAY.active = false;
    clearTimeout(SAY.settle); clearTimeout(SAY.hard);
    SAY.settle = null; SAY.hard = null;
    const rec = SAY.rec;
    SAY.rec = null;
    if (rec) { try { rec.abort(); } catch (e) { /* noop */ } }
    sayBtnOff();
    const msg = SAY.err === 'denied'
      ? '마이크 권한이 꺼져 있어요. 주소창 옆 자물쇠(또는 ⋮ → 설정)에서 마이크를 ‘허용’으로 바꾼 뒤 다시 눌러 주세요. 🔊 듣기로도 연습할 수 있어요.'
      : SAY.err === 'nodevice'
        ? '마이크를 찾지 못했어요. 이 기기에 마이크가 있는지 확인해 주세요.'
        : '인터넷이 약해서 말을 알아듣지 못했어요. 연결을 확인하고 다시 눌러 주세요.';
    sayNote(msg, 'warn');
    const st = sayPart('sayStars');
    if (st) st.innerHTML = '';
  }
  function sayAbort(hide) {
    SAY.done = true;
    SAY.active = false;
    clearTimeout(SAY.settle); clearTimeout(SAY.hard);
    SAY.settle = null; SAY.hard = null;
    const rec = SAY.rec;
    SAY.rec = null;
    if (rec) { try { rec.abort(); } catch (e) { /* noop */ } }
    sayBtnOff();
    if (hide !== false) sayPanel(false);
  }
  function sayListen() {
    const SR = sayApi();
    if (!SR || SAY.done) return;
    if (SAY.err !== 'denied' && SAY.err !== 'nodevice' && SAY.err !== 'network') SAY.err = '';
    let rec;
    try { rec = new SR(); }
    catch (e) { sayNote('마이크를 열 수 없어요. 잠시 뒤 다시 눌러 주세요.', 'warn'); sayEnd(); return; }
    SAY.rec = rec;
    rec.lang = (LANGS[SAY.lang] && LANGS[SAY.lang].speech) || 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      let t = '';
      for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
      SAY.said = (SAY.prev ? SAY.prev + ' ' : '') + t;
      const hd = sayPart('sayHeard');
      if (hd && t) hd.innerHTML = '듣는 중 <b>“' + esc(String(t).trim()) + '”</b>';
      clearTimeout(SAY.settle);
      SAY.settle = setTimeout(() => {
        if (SAY.said && SAY.said.trim()) SAY.prev = SAY.said.trim();
        sayEnd();
      }, 1500);
    };
    rec.onerror = function (ev) {
      const err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') SAY.err = 'denied';
      else if (err === 'audio-capture') SAY.err = 'nodevice';
      else if (err === 'network') SAY.err = 'network';
      else if (err === 'no-speech') SAY.err = 'nospeech';
    };
    rec.onend = function () {
      if (SAY.done) return;
      if (SAY.err === 'denied' || SAY.err === 'nodevice' || SAY.err === 'network') { sayFail(); return; }
      if (SAY.err === 'nospeech') { sayEnd(); return; }
      if (Date.now() - SAY.started < SAY_BUDGET && SAY.restarts < 10) {
        SAY.restarts++;
        if (SAY.said && SAY.said.trim()) SAY.prev = SAY.said.trim();   /* 이어 듣기 전에 지금까지 들은 말을 보관 */
        setTimeout(() => { if (!SAY.done) sayListen(); }, 160);
        return;
      }
      sayEnd();
    };
    try { rec.start(); } catch (e) { sayEnd(); }
  }
  function startSay(opts, hooks) {
    const o = opts || {};
    const text = String(o.text == null ? '' : o.text).trim();
    const lang = LANGS[o.lang] ? o.lang : 'en';
    const key = String(o.key || (lang + ':' + text));
    const btn = o.btn || null;
    if (SAY.active && SAY.key === key) { sayAbort(true); return true; }
    sayAbort(false);
    SAY.active = true; SAY.done = false;
    SAY.key = key; SAY.text = text; SAY.lang = lang;
    SAY.said = ''; SAY.prev = ''; SAY.restarts = 0; SAY.err = ''; SAY.started = Date.now();
    SAY.hooks = hooks || {};
    sayPanel(true);
    const tg = sayPart('sayTarget');
    if (tg) tg.innerHTML = '<b>' + esc(text) + '</b>' + pronTag(text, lang);
    const hd = sayPart('sayHeard');
    if (hd) hd.textContent = '';
    const st = sayPart('sayStars');
    if (st) st.innerHTML = '';
    sayBtnOn(btn);
    if (!text) {
      sayNote('먼저 들을 낱말을 골라요.', 'warn');
      SAY.active = false; sayBtnOff();
      return false;
    }
    if (!sayApi()) {
      sayNote('이 브라우저는 마이크 말하기를 지원하지 않아요. 안드로이드 크롬에서 열면 돼요. 🔊 듣기로도 연습할 수 있어요.', 'warn');
      SAY.active = false; sayBtnOff();
      return false;
    }
    stopSpeak();
    sayNote('듣고 있어요… 크게 말해 보세요!', 'live');
    SAY.hard = setTimeout(sayEnd, SAY_BUDGET + 300);
    sayListen();
    return true;
  }

  /* ------------------------------------------------------------ 효과음 */
  let AC = null;
  function tone(freqs, gain) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      AC = AC || new Ctx();
      if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { /* noop */ } }
      freqs.forEach((f, i) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = 'sine'; o.frequency.value = f;
        o.connect(g); g.connect(AC.destination);
        const t0 = AC.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(gain || 0.16, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
        o.start(t0); o.stop(t0 + 0.36);
      });
    } catch (e) { /* 소리는 덤 */ }
  }
  const chimeGood = () => tone([523.25, 659.25, 783.99]);
  const chimeStamp = () => tone([392, 523.25, 659.25, 783.99, 1046.5]);
  const chimeSoft = () => tone([392, 494, 587], 0.1);

  function toast(msg) {
    const wrap = $('#toastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2100);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2500);
  }

  function confetti() {
    const c = $('#confetti');
    if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = window.innerWidth * dpr; c.height = window.innerHeight * dpr;
    c.style.width = window.innerWidth + 'px'; c.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.classList.add('on');
    const colors = ['#E07A39', '#D96F8C', '#C8503F', '#4C9A6A', '#F3C98B', '#7FA7D9'];
    const W = window.innerWidth, H = window.innerHeight;
    const ps = Array.from({ length: 64 }, () => ({
      x: W * 0.5 + (Math.random() - 0.5) * W * 0.3, y: H * 0.3,
      vx: (Math.random() - 0.5) * 9, vy: Math.random() * -8 - 2,
      r: 3 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0]
    }));
    let t = 0;
    (function loop() {
      t++;
      ctx.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.vy += 0.3; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.7);
        ctx.restore();
      });
      if (t < 100) requestAnimationFrame(loop);
      else { ctx.clearRect(0, 0, W, H); c.classList.remove('on'); }
    })();
  }

  /* ------------------------------------------------------------ 선생님 그림 */
  let svgSeq = 0;
  function teacherSVG(langKey) {
    const t = D.teachers[langKey];
    const id = 'av' + (++svgSeq);
    let hair = '', bang = '', pin = '', blouse = '#F3E6D2', scarf = t.accent;
    if (langKey === 'en') {
      hair = '<circle cx="82" cy="34" r="12" fill="#D9A155"/>';
      bang = '<path d="M33 58c1-19 12-30 27-30s26 11 27 30c-7-11-15-16-27-16s-20 5-27 16z" fill="#D9A155"/>';
      blouse = '#F6EAD5';
      pin = '<rect x="62" y="96" width="14" height="10" rx="2" fill="#3B6BB5"/><rect x="62" y="99" width="14" height="2" fill="#fff"/>';
    } else if (langKey === 'ja') {
      hair = '<rect x="30" y="50" width="11" height="36" rx="6" fill="#4B3A38"/><rect x="79" y="50" width="11" height="36" rx="6" fill="#4B3A38"/>';
      bang = '<path d="M33 56c0-18 12-28 27-28s27 10 27 28c-4-12-13-18-27-18s-23 6-27 18z" fill="#4B3A38"/>';
      blouse = '#F7DDE6';
      pin = '<g fill="#F08CA8"><circle cx="46" cy="36" r="4"/><circle cx="53" cy="33" r="4"/><circle cx="47" cy="29" r="4"/><circle cx="54" cy="38" r="4"/></g><circle cx="50" cy="34" r="2.6" fill="#FFE08A"/>';
    } else {
      hair = '<circle cx="60" cy="30" r="13" fill="#2F2724"/><rect x="29" y="48" width="11" height="42" rx="6" fill="#2F2724"/><rect x="80" y="48" width="11" height="42" rx="6" fill="#2F2724"/>';
      bang = '<path d="M33 57c2-18 12-29 27-29s25 11 27 29c-8-9-16-13-27-13s-19 4-27 13z" fill="#2F2724"/>';
      blouse = '#F3C9C0';
      pin = '<path d="M46 98l4 8 8-9" stroke="#F2D16B" stroke-width="2.4" fill="none"/>';
    }
    return '' +
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(t.ko) + '">' +
        '<defs><clipPath id="' + id + '"><rect width="120" height="120" rx="18"/></clipPath></defs>' +
        '<g clip-path="url(#' + id + ')">' +
          '<rect width="120" height="120" fill="' + t.soft + '"/>' +
          '<circle cx="30" cy="22" r="14" fill="#FFFFFF" opacity=".45"/>' +
          '<circle cx="98" cy="88" r="20" fill="#FFFFFF" opacity=".35"/>' +
          '<path d="M18 120c0-20 19-31 42-31s42 11 42 31z" fill="' + blouse + '"/>' +
          '<path d="M52 84h16v16a8 8 0 0 1-16 0z" fill="#EEC4A8"/>' +
          '<path d="M50 96l10 9 10-9" stroke="' + scarf + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          pin + hair +
          '<ellipse cx="60" cy="60" rx="24" ry="27" fill="#F8D6BF"/>' +
          bang +
          '<circle cx="36" cy="63" r="4.4" fill="#F8D6BF"/><circle cx="84" cy="63" r="4.4" fill="#F8D6BF"/>' +
          '<circle cx="51" cy="62" r="2.5" fill="#3E2F27"/><circle cx="69" cy="62" r="2.5" fill="#3E2F27"/>' +
          '<circle cx="52" cy="61" r=".8" fill="#fff"/><circle cx="70" cy="61" r=".8" fill="#fff"/>' +
          '<path d="M53 72q7 6 14 0" stroke="#B4674F" stroke-width="2.1" fill="none" stroke-linecap="round"/>' +
          '<ellipse cx="45" cy="70" rx="4.6" ry="2.6" fill="#F2A9A0" opacity=".55"/>' +
          '<ellipse cx="75" cy="70" rx="4.6" ry="2.6" fill="#F2A9A0" opacity=".55"/>' +
        '</g>' +
      '</svg>';
  }

  /* ------------------------------------------------------------ 모달 */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    if (!$$('.modal.open').length) document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------ 유사도 (발음 판정) */
  function normText(s, lang) {
    let t = String(s || '').toLowerCase();
    t = t.replace(/[\s.,!?~。！？，、'"“”‘’·:;]/g, '');
    if (lang === 'en') t = t.replace(/[^a-z0-9]/g, '');
    if (lang === 'zh') t = t.replace(/[^\u4E00-\u9FFF\uAC00-\uD7A3a-z0-9]/g, '');
    if (lang === 'ja') t = t.replace(/[^\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7A3a-z0-9]/g, '');
    return t;
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = [], cur = [];
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      const t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function similarity(target, said, lang) {
    const a = normText(target, lang), b = normText(said, lang);
    if (!a || !b) return 0;
    const d = lev(a, b);
    const r = 1 - d / Math.max(a.length, b.length);
    return Math.max(0, Math.min(1, r));
  }

  return {
    D, LANGS, LKEYS, BANDS, KEY, PIN, COIN, DRAFT_V,
    $, $$, esc, uniq, shuffle, chunk, flag, FLAG_SVG,
    get S() { return S; },
    set S(v) { S = v; },
    kid, bandOf, blankKid, DEFAULT, load, save,
    pad, dkey, today, addDays, shortDate, WEEKDAY, dateLabel, weekStartKey, monthPrefix,
    stampsOf, stampsToday,
    unitById, doneList, nextUnit, progOf, traceText, stepUnits,
    course, setCourse, speedMeta, speedUnits, speedDay, speedDone, nextSpeedUnit, speedNext,
    cleanKo, parseExtra, emojiFor, wordPack, sentencePack, tokenize, frameSentence, zhWord, josa, josaSuf, aW,
    INTERVALS, recordLearned, recordWrong, learnedYesterday, dueItems, markReview,
    missionFor, makeUnitBook, themeBooks, bookById,
    RATES, RATE_DEFAULT, rateOf, setRate, rateLabel, pronOn, setPron, soundBar, applyPronBody,
    reading, pronTag,
    refreshVoices, voiceFor, voiceNote, speak, speakOnline, stopSpeak, effRate,
    tone, chimeGood, chimeStamp, chimeSoft, toast, confetti, teacherSVG,
    startSay, finishSay() { if (SAY.done) sayAbort(true); else sayEnd(); }, stopSay() { sayAbort(true); },
    sayAgain() { if (SAY.text) startSay({ text: SAY.text, lang: SAY.lang, key: SAY.key }); },
    sayOpen: () => !SAY.done,
    openModal, closeModal, normText, similarity
  };
})();
