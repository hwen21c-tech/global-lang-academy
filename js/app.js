/* =====================================================================
   글로벌 언어유치원 · Little Global Language Academy
   포켓몬 없는 4교시 실제 유치원 루틴 + 131단원 + 연령별 반(유아·초등)
   ===================================================================== */
(function () {
  'use strict';

  const D = window.GLA_DATA;
  const LANGS = {};
  D.languages.forEach(l => { LANGS[l.key] = l; });
  const LKEYS = D.languages.map(l => l.key);
  const BANDS = D.bands;
  const KEY = 'gla.v1';
  const PIN = '0623';
  const COIN = 60;
  const STEP_GOAL = 5;

  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uniq = a => { const seen = {}; return a.filter(x => { if (!x || seen[x]) return false; seen[x] = 1; return true; }); };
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

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  /* ------------------------------------------------------------ 상태 */
  function defaultBand(id) {
    if (id === 'first') return 'elem';
    return 'pre';
  }
  function blankKid(id, name, avatar, band) {
    return {
      id, name, avatar,
      band: BANDS[band] ? band : defaultBand(id),
      done: { en: [], ja: [], zh: [] },
      stamps: [], claims: [], snacks: [],
      rate: 1, draft: null
    };
  }
  const DEFAULT = () => ({
    v: 2,
    active: 'first',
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
        if (Array.isArray(src.snacks)) t.snacks = src.snacks.filter(s => s && s.id).slice(-200);
        t.rate = [0.7, 0.85, 1, 1.15].indexOf(src.rate) >= 0 ? src.rate : 1;
        if (src.draft && src.draft.d && src.draft.lang && src.draft.unit) t.draft = src.draft;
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

  /* ------------------------------------------------------------ 날짜 */
  const pad = n => (n < 10 ? '0' + n : '' + n);
  const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => dkey(new Date());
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
  const unitById = (lang, id) => LANGS[lang].units.filter(u => u.id === id)[0] || null;
  const doneList = (k, lang) => k.done[lang] || (k.done[lang] = []);
  const nextUnit = lang => {
    const dn = doneList(kid(), lang);
    return LANGS[lang].units.filter(u => dn.indexOf(u.id) < 0)[0] || LANGS[lang].units[0];
  };
  const progOf = (k, lang) => {
    const t = LANGS[lang].units.length;
    return { done: doneList(k, lang).length, total: t, pct: Math.round(doneList(k, lang).length / t * 100) };
  };

  /* ------------------------------------------------------------ 음성 */
  let VOICES = [];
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
  function voiceNote(langKey) {
    if (!('speechSynthesis' in window)) return '이 브라우저에서는 소리 듣기가 안 돼요. 글자로 먼저 익혀요.';
    if (!VOICES.length) return '';
    return voiceFor(LANGS[langKey].speech) ? '' : '이 기기에 ' + LANGS[langKey].name + ' 음성 팩이 없어 기본 음성으로 읽어요.';
  }
  function speak(text, langKey, opt) {
    if (!text) return false;
    if (!('speechSynthesis' in window)) { toast('이 브라우저는 소리를 지원하지 않아요'); return false; }
    const o = opt || {};
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = LANGS[langKey].speech;
      u.rate = (o.rate || 1) * (kid().rate || 1);
      u.pitch = 1.04;
      const v = voiceFor(LANGS[langKey].speech);
      if (v) u.voice = v;
      if (o.onend) u.onend = o.onend;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  const stopSpeak = () => { try { window.speechSynthesis.cancel(); } catch (e) { /* noop */ } };

  /* ------------------------------------------------------------ 효과음 */
  let AC = null;
  function tone(freqs) {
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
        g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
        o.start(t0); o.stop(t0 + 0.36);
      });
    } catch (e) { /* 소리는 덤 */ }
  }
  const chimeGood = () => tone([523.25, 659.25, 783.99]);
  const chimeStamp = () => tone([392, 523.25, 659.25, 783.99, 1046.5]);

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

  /* ------------------------------------------------------------ 세션 */
  let SESSION = null;
  let PARENT_TIMER = null;

  function freshDraft(lang, u) {
    return {
      d: today(), lang: lang, unit: u.id,
      p1: { w: null, m: null, said: false },
      p2: { words: [], sents: [] },
      p3: { trace: false, correct: 0 },
      p4: false
    };
  }
  function ensureDraft(lang, u) {
    const k = kid();
    const d = k.draft;
    if (d && d.d === today() && d.lang === lang && d.unit === u.id) {
      // 예전 형식 보정
      if (!d.p2 || Array.isArray(d.p2.extra)) d.p2 = { words: [], sents: [] };
      if (!Array.isArray(d.p2.words)) d.p2.words = [];
      if (!Array.isArray(d.p2.sents)) d.p2.sents = [];
      return d;
    }
    k.draft = freshDraft(lang, u);
    save();
    return k.draft;
  }
  function startClass(lang, unitId) {
    if (!LANGS[lang]) lang = 'en';
    const k = kid();
    let u = unitId ? unitById(lang, unitId) : null;
    if (!u) {
      const d = k.draft;
      if (d && d.d === today() && d.lang === lang && !d.p4) u = unitById(lang, d.unit);
    }
    if (!u) u = nextUnit(lang);
    SESSION = {
      lang: lang, unitId: u.id, period: 1,
      steps: null, stepBand: null, stepUnit: null,
      asm: [], fb: '', fbClass: '',
      radio: (SESSION && SESSION.radio) || { lang: 'all', idx: 0, playing: false, auto: true },
      snack: (SESSION && SESSION.snack) || { lang: lang, item: D.snacks[0].id },
      place: (SESSION && SESSION.place) || { lang: lang, step: 0, score: 0 }
    };
    ensureDraft(lang, u);
    return SESSION;
  }
  function ensureSession() {
    if (SESSION) return SESSION;
    SESSION = {
      lang: 'en', unitId: null, period: 1,
      steps: null, stepBand: null, stepUnit: null,
      asm: [], fb: '', fbClass: '',
      radio: { lang: 'all', idx: 0, playing: false, auto: true },
      snack: { lang: 'en', item: D.snacks[0].id },
      place: { lang: 'en', step: 0, score: 0 }
    };
    return SESSION;
  }
  const unit = () => LANGS[SESSION.lang].units.filter(u => u.id === SESSION.unitId)[0] || LANGS[SESSION.lang].units[0];
  const draft = () => ensureDraft(SESSION.lang, unit());

  const traceText = u => {
    const g = String(u.glyph || '');
    return g.length > 6 ? g.split(/\s+/)[0] : g;
  };

  function periodDone(n) {
    const d = draft(), b = bandOf();
    if (n === 1) return !!(d.p1.w !== null && d.p1.m !== null && d.p1.said);
    if (n === 2) return d.p2.words.length >= (b === 'pre' ? 2 : 3) && (b === 'pre' || d.p2.sents.length >= 1);
    if (n === 3) return !!(d.p3.trace && d.p3.correct >= STEP_GOAL);
    return !!d.p4;
  }

  /* ------------------------------------------------------------ 낱말 묶음 */
  function cleanKo(s) {
    return String(s || '').replace(/\([^)]*\)/g, '').replace(/[.。!?！？~]+$/g, '').trim();
  }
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
  function wordPack(u, band) {
    const lang = SESSION.lang;
    const want = band === 'pre' ? 3 : 4;
    const out = [{ w: u.word, ko: cleanKo(u.wordKo), emoji: emojiFor(u.word, u.wordKo) }];
    (u.extras || []).forEach(e => {
      if (out.length >= want) return;
      const p = parseExtra(lang, e);
      if (!p.w || !p.ko) return;
      if (out.some(x => x.w === p.w || x.ko === p.ko)) return;
      out.push({ w: p.w, ko: p.ko, emoji: emojiFor(p.w, p.ko) });
    });
    // 낱말이 모자라면 같은 단원 묶음(주차/레벨)의 낱말로 채운다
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
  function frameSentence(u) {
    const lang = SESSION.lang;
    if (lang === 'ja') return '「' + u.word + '」と いってみましょう。';
    if (lang === 'zh') return '请说「' + u.word + '」。';
    return 'Can you say “' + u.word + '”?';
  }
  function sentencePack(u) {
    const raw = String(u.sent || '').trim();
    const koRaw = String(u.sentKo || '').trim();
    const parts = raw.split(/(?<=[.!?。！？])\s*/).filter(Boolean);
    const kparts = koRaw.split(/(?<=[.!?])\s*/).filter(Boolean);
    const out = [];
    if (parts.length >= 2) {
      out.push({ s: parts[0], ko: kparts.length === parts.length ? kparts[0] : koRaw });
      out.push({ s: parts.slice(1).join(' '), ko: kparts.length === parts.length ? kparts.slice(1).join(' ') : koRaw });
    } else {
      out.push({ s: raw, ko: koRaw });
      out.push({ s: frameSentence(u), ko: '‘' + cleanKo(u.wordKo) + '’라고 말해 봐요.' });
    }
    return out.slice(0, 2);
  }
  function tokenize(s) {
    const lang = SESSION.lang;
    const t = String(s || '').trim().split(/\s+/).filter(Boolean);
    if (t.length >= 2) return t;
    const chars = Array.from(String(s || '').replace(/[。！？，、.,!?]/g, '')).filter(Boolean);
    return chars.length >= 2 ? chars : t;
  }

  /* ------------------------------------------------------------ 퀴즈 다섯 문제 */
  function distr(keyFn, answer, n) {
    const lang = SESSION.lang, cur = unit().id;
    const vals = uniq(LANGS[lang].units.filter(x => x.id !== cur).map(keyFn)
      .filter(v => v && v !== answer && String(v).length <= 24 && String(v).split(/\s+/).length <= 3));
    return shuffle(vals).slice(0, n);
  }
  function emojiPairs(n, excludeEmoji) {
    const lang = SESSION.lang;
    const seen = {}, out = [];
    shuffle(LANGS[lang].units).forEach(x => {
      const ko = cleanKo(x.wordKo), em = emojiFor(x.word, x.wordKo);
      if (!em || em === excludeEmoji || seen[em]) return;
      seen[em] = 1; out.push({ ko: ko, em: em });
    });
    return out.slice(0, n);
  }
  function optStep(prompt, audio, answer, values) {
    return { type: 'opt', prompt: prompt, audio: audio, answer: answer, opts: shuffle(values.map(v => typeof v === 'string' ? { v: v } : v)) };
  }
  function meanStep(u) {
    const ko = cleanKo(u.wordKo);
    const cands = uniq(LANGS[SESSION.lang].units.filter(x => x.id !== u.id).map(x => cleanKo(x.wordKo)))
      .filter(v => v && v !== ko && /^[가-힣]{1,6}$/.test(v));
    const opts = [ko].concat(shuffle(cands).slice(0, 2));
    while (opts.length < 3) opts.push('—');
    return optStep('🔊 들려주는 낱말의 뜻을 골라요', u.word, ko, opts);
  }
  function buildSteps() {
    const u = unit(), band = bandOf(), lang = SESSION.lang;
    const words = wordPack(u, band);
    const sents = sentencePack(u);
    const steps = [];

    if (band === 'pre') {
      // 1·2 그림 찾기, 3 낱말 카드, 4 글자 카드, 5 그림 찾기
      const picStep = w => {
        const ex = emojiPairs(2, w.emoji);
        if (w.emoji && ex.length === 2) {
          return {
            type: 'opt', prompt: '🔊 듣고 같은 그림을 찾아요', audio: w.w, answer: w.emoji, pic: true,
            opts: shuffle([{ v: w.emoji, label: w.ko, emoji: w.emoji }].concat(ex.map(e => ({ v: e.em, label: e.ko, emoji: e.em }))))
          };
        }
        return null;
      };
      words.slice(0, 2).forEach(w => {
        const s = picStep(w);
        if (s) steps.push(s);
        else steps.push(optStep('🔊 들려주는 말과 같은 카드를 골라요', w.w, w.w, [w.w].concat(distr(x => x.word, w.w, 2))));
      });
      const w3 = words[2] || words[0];
      steps.push(optStep('🔊 들려주는 말과 같은 카드를 골라요', w3.w, w3.w, [w3.w].concat(distr(x => x.word, w3.w, 2))));

      const glyph = traceText(u);
      steps.push({
        type: 'opt', prompt: '🔊 들려주는 말의 글자를 찾아요', audio: u.word, answer: glyph, big: true,
        opts: shuffle([{ v: glyph, big: true }].concat(distr(x => traceText(x), glyph, 2).map(v => ({ v: v, big: true }))))
      });

      const again = picStep(words[0]);
      if (again) { again.prompt = '🔊 마지막! 그림을 다시 찾아봐요'; steps.push(again); }
      else steps.push(meanStep(u));
    } else {
      steps.push(meanStep(u));
      const glyph = traceText(u);
      steps.push({
        type: 'opt', prompt: '🔊 들려주는 말의 글자를 골라요', audio: u.word, answer: glyph, big: true,
        opts: shuffle([{ v: glyph, big: true }].concat(distr(x => traceText(x), glyph, 2).map(v => ({ v: v, big: true }))))
      });
      const w2 = words[1] || words[0];
      steps.push(optStep('🔊 들려주는 낱말과 똑같은 카드를 골라요', w2.w, w2.w, [w2.w].concat(distr(x => x.word, w2.w, 2))));

      sents.forEach((s, i) => {
        const tokens = tokenize(s.s);
        if (tokens.length >= 2) {
          steps.push({
            type: 'asm', prompt: '🧩 낱말 블록을 순서대로 놓아 문장을 만들어요 · ' + (i + 1) + '/2',
            sent: s.s, ko: s.ko, tokens: shuffle(tokens), answer: tokens.join(' ')
          });
        } else {
          steps.push(meanStep(i === 0 ? u : (words[2] || u)));
        }
      });
      while (steps.length < STEP_GOAL) steps.push(meanStep(u));
    }
    return steps.slice(0, STEP_GOAL);
  }
  function ensureSteps() {
    const u = unit(), band = bandOf();
    if (!SESSION.steps || SESSION.stepUnit !== u.id || SESSION.stepBand !== band) {
      SESSION.steps = buildSteps();
      SESSION.stepUnit = u.id;
      SESSION.stepBand = band;
      SESSION.asm = [];
      SESSION.fb = ''; SESSION.fbClass = '';
      const d = draft();
      if (d.p3.correct > SESSION.steps.length) d.p3.correct = SESSION.steps.length;
    }
  }

  /* ------------------------------------------------------------ 상단 · 라우팅 */
  function updateTop() {
    const k = kid();
    $('#topAvatar').textContent = k.avatar;
    $('#topName').textContent = k.name;
    document.title = k.name + ' · 글로벌 언어유치원';
  }
  function setTab(name) {
    $$('#tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === name));
  }
  function paint(opts) {
    const keep = opts && opts.keepScroll;
    const y = window.scrollY;
    updateTop();
    const h = (location.hash || '#/lobby').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    const name = parts[0] || 'lobby';
    const view = $('#view');
    if (name === 'class') {
      if (!SESSION || SESSION.lang !== parts[1]) startClass(parts[1]);
      document.body.classList.add('class-mode');
      setTab('');
      view.innerHTML = renderClass();
      afterClassPaint();
      if (keep) window.scrollTo(0, y);
      return;
    }
    document.body.classList.remove('class-mode');
    if (SESSION) stopRadio();
    if (name === 'curriculum') { setTab('curriculum'); view.innerHTML = renderCurriculum(parts[1]); }
    else if (name === 'passport') { setTab('passport'); view.innerHTML = renderPassport(); }
    else if (name === 'snack') { setTab('snack'); ensureSession(); view.innerHTML = renderSnack(); }
    else if (name === 'radio') { setTab('radio'); ensureSession(); view.innerHTML = renderRadio(); }
    else if (name === 'placement') { setTab(''); ensureSession(); view.innerHTML = renderPlacement(); }
    else { setTab('lobby'); view.innerHTML = renderLobby(); }
    if (!keep) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------ 로비 */
  function renderLobby() {
    const k = kid(), b = BANDS[bandOf()];
    const todayStamps = stampsOf(k).filter(s => s.d === today()).length;
    const week = stampsOf(k).filter(s => s.d >= weekStartKey()).length;
    const pending = k.claims.filter(c => !c.paid).reduce((a, c) => a + c.coins, 0);
    return '' +
      '<section class="hero">' +
        '<div class="hero-top">' +
          '<div class="hero-avatar">' + esc(k.avatar) + '</div>' +
          '<div style="min-width:0">' +
            '<h1>' + esc(k.name) + ', 좋은 아침!</h1>' +
            '<div class="date">' + dateLabel() + ' · ' + b.emoji + ' ' + b.name + ' (' + b.ages + ')</div>' +
          '</div>' +
          '<button class="pill" data-act="open-profile" type="button" style="margin-left:auto">반 바꾸기</button>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><b>' + todayStamps + '</b><span>오늘 도장</span></div>' +
          '<div class="hero-stat"><b>' + week + '</b><span>이번 주 도장</span></div>' +
          '<div class="hero-stat"><b>' + pending + '</b><span>받을 코인 🪙</span></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-title"><h2>오늘 열 교실</h2><span class="hint">' + b.emoji + ' ' + b.name + ' 수업으로 열려요</span></div>' +
      '<div class="doors">' + LKEYS.map(doorCard).join('') + '</div>' +

      '<div class="section-title"><h2>오늘의 시간표</h2><span class="hint">10분 알차게</span></div>' +
      '<div class="timeline">' + [
        ['🔔', '1교시 · 아침 인사', '날씨와 기분을 말해요', 'Morning Circle'],
        ['📖', '2교시 · 핵심 수업', bandOf() === 'pre' ? '그림 낱말 3개를 배워요' : '핵심 낱말 4개 + 문장 2개', 'Core Class'],
        ['🎨', '3교시 · 놀이', '따라 쓰고 ' + STEP_GOAL + '문제를 풀어요', 'Play & Practice'],
        ['🎤', '4교시 · 발표', '말하고 여권 도장을 받아요', 'Show & Tell']
      ].map((x, i) =>
        '<div class="tl-item"><span class="tl-num">' + (i + 1) + '</span>' +
        '<div class="tl-main"><b>' + x[0] + ' ' + x[1].split(' · ')[1] + '</b><span>' + x[2] + '</span></div>' +
        '<span class="state">' + x[0] + '</span></div>').join('') + '</div>' +

      '<div class="section-title"><h2>캠퍼스 시설</h2><span class="hint">수업 끝나고 놀아요</span></div>' +
      '<div class="facilities">' + [
        ['🛂', '글로벌 여권', '3개국 도장 모으기', '#/passport'],
        ['🍱', '급식실', '외국어로 간식 주문', '#/snack'],
        ['🎧', '흘려듣기 라디오', '배운 말 계속 듣기', '#/radio'],
        ['📚', '131단원', '영84 · 일25 · 중22', '#/curriculum'],
        ['🎓', '입학 레벨 테스트', '3문제로 반 정하기', '#/placement'],
        ['📘', '사용 설명서', '처음이면 여기부터', 'help']
      ].map(f => f[3] === 'help'
        ? '<button class="fac" data-act="help" type="button"><span class="em">' + f[0] + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></button>'
        : '<a class="fac" href="' + f[3] + '"><span class="em">' + f[0] + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></a>').join('') +
      '</div>' +

      '<p class="tiny muted" style="margin:16px 4px 0;line-height:1.6">이름·진도·도장은 이 기기 브라우저에만 저장돼요. 아이 사진과 위치는 쓰지 않아요.</p>';
  }

  function doorCard(langKey) {
    const t = D.teachers[langKey], L = LANGS[langKey], k = kid();
    const p = progOf(k, langKey), nt = nextUnit(langKey);
    const ok = stampsToday(k, langKey);
    return '<button class="door" data-lang="' + langKey + '" data-act="enter" type="button">' +
      '<span class="face">' + teacherSVG(langKey) + '</span>' +
      '<span class="body">' +
        '<span class="room"><span class="fl">' + flag(L.key) + '</span>' + t.room + '</span>' +
        '<span class="tname">' + esc(t.name) + '</span>' +
        '<span class="line">오늘: ' + esc(nt.title) + '</span>' +
        '<span class="go"><span class="mini-bar"><i style="width:' + p.pct + '%"></i></span>' +
          p.done + '/' + p.total + (ok ? ' <b class="today-ok">✓</b>' : '') +
        '</span>' +
      '</span>' +
    '</button>';
  }

  /* ------------------------------------------------------------ 수업 */
  function periodRail() {
    const names = ['아침 인사', '핵심 수업', '놀이', '발표'];
    return '<div class="period-rail">' + [1, 2, 3, 4].map(n => {
      const done = periodDone(n), on = SESSION.period === n;
      return '<button class="pr' + (on ? ' on' : '') + (done && !on ? ' done' : '') + '" data-act="period" data-n="' + n + '" type="button">' +
        '<span class="n">' + (done ? '✓' : n) + '</span>' + names[n - 1] + '</button>';
    }).join('') + '</div>';
  }

  function renderClass() {
    const L = LANGS[SESSION.lang], t = D.teachers[SESSION.lang], u = unit(), b = BANDS[bandOf()];
    const idx = L.units.indexOf(u) + 1;
    const note = voiceNote(SESSION.lang);
    let inner = '';
    if (SESSION.period === 1) inner = period1HTML();
    else if (SESSION.period === 2) inner = period2HTML();
    else if (SESSION.period === 3) inner = period3HTML();
    else inner = period4HTML();
    return '' +
      '<div class="class-head">' +
        '<a class="back-btn" href="#/lobby">← 로비</a>' +
        '<div class="who"><b>' + flag(L.key) + ' ' + t.room + ' · ' + esc(t.name) + '</b><span>' + esc(u.title) + ' · ' + idx + '/' + L.units.length + '단원</span></div>' +
        '<button class="pill" data-act="toggle-band" type="button">' + b.emoji + ' ' + b.name + '</button>' +
      '</div>' +
      periodRail() +
      (note ? '<p class="tiny muted" style="margin:-4px 2px 10px">ℹ️ ' + esc(note) + '</p>' : '') +
      inner;
  }

  function teacherBubble(text, ko, langKey) {
    return '<div class="teacher-line">' +
      '<span class="teacher-ava">' + teacherSVG(langKey) + '</span>' +
      '<div class="bubble">' +
        '<div class="tl">' + esc(text) + '</div>' +
        '<div class="tk">' + esc(ko) + '</div>' +
        '<div class="row">' +
          '<button class="btn sm soft" data-speak="bubble" data-text="' + esc(text) + '" type="button">🔊 선생님 말</button>' +
          '<button class="btn sm ghost" data-speak="bubble-slow" data-text="' + esc(text) + '" type="button">🐢 느리게</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function period1HTML() {
    const t = D.teachers[SESSION.lang], M = D.morning[SESSION.lang], d = draft();
    return teacherBubble(t.hello, t.helloKo, SESSION.lang) +
      '<div class="period-card">' +
        '<h2>🔔 1교시 · 아침 인사</h2>' +
        '<p class="lead">오늘 날씨와 기분을 골라 선생님께 말해요.</p>' +
        '<div class="kicker" style="margin-top:10px">오늘 날씨</div>' +
        '<div class="pick-grid">' + M.weather.map((w, i) =>
          '<button class="pick' + (d.p1.w === i ? ' on' : '') + '" data-act="weather" data-i="' + i + '" type="button">' +
            '<span class="em">' + w.emoji + '</span><span><b>' + esc(w.text) + '</b><span>' + esc(w.kr) + '</span></span></button>').join('') + '</div>' +
        '<div class="kicker" style="margin-top:12px">오늘 기분</div>' +
        '<div class="pick-grid">' + M.mood.map((mo, i) =>
          '<button class="pick' + (d.p1.m === i ? ' on' : '') + '" data-act="mood" data-i="' + i + '" type="button">' +
            '<span class="em">' + mo.emoji + '</span><span><b>' + esc(mo.text) + '</b><span>' + esc(mo.kr) + '</span></span></button>').join('') + '</div>' +
        '<div class="row" style="margin-top:14px">' +
          '<button class="btn primary wide" data-act="said-hello" type="button">🗣 따라 말했어요</button>' +
        '</div>' +
        (periodDone(1) ? '<div class="row" style="margin-top:8px"><button class="btn good wide" data-act="period" data-n="2" type="button">2교시로 가기 →</button></div>' : '') +
      '</div>';
  }

  function lessonLine(u) {
    const lang = SESSION.lang, w = u.word;
    if (lang === 'ja') return 'きょうは「' + w + '」を いっしょに べんきょうしましょう！';
    if (lang === 'zh') return '今天我们一起学「' + w + '」。';
    return 'Let us learn “' + w + '” together!';
  }
  function period2HTML() {
    const u = unit(), lang = SESSION.lang, band = bandOf(), d = draft();
    const words = wordPack(u, band), sents = sentencePack(u);
    const wordGoal = band === 'pre' ? 2 : 3;
    let body = '';

    if (band === 'pre') {
      body = '<div class="kicker" style="margin-top:10px">오늘의 그림 낱말 3개 · 눌러서 들어요</div>' +
        '<div class="pic-cards">' + words.map((w, i) =>
          '<button class="pic-card' + (d.p2.words.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="word" data-i="' + i + '" type="button">' +
            '<span class="em">' + (w.emoji || '🔊') + '</span><b>' + esc(w.w) + '</b><span>' + esc(w.ko) + '</span></button>').join('') + '</div>' +
        '<div class="sentence" style="margin-top:10px">' +
          '<div class="s">' + esc(sents[0].s) + '</div><div class="k">' + esc(sents[0].ko) + '</div>' +
          '<div class="row"><button class="btn sm soft" data-speak="sent" data-i="0" type="button">🔊 문장 듣기</button>' +
          '<button class="btn sm ghost" data-speak="sent-slow" data-i="0" type="button">🐢 느리게</button></div>' +
        '</div>';
    } else {
      body = '<div class="kicker" style="margin-top:10px">오늘의 핵심 낱말 4개 · 눌러서 들어요</div>' +
        '<div class="chips" style="margin-top:6px">' + words.map((w, i) =>
          '<button class="wchip' + (d.p2.words.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="word" data-i="' + i + '" type="button">' +
            (w.emoji ? w.emoji + ' ' : '') + esc(w.w) + ' <span class="tiny muted">· ' + esc(w.ko) + '</span></button>').join('') + '</div>' +
        '<div class="kicker" style="margin-top:12px">오늘의 문장 2개 · 따라 말해요</div>' +
        sents.map((s, i) =>
          '<div class="sentence">' +
            '<div class="s">' + esc(s.s) + '</div><div class="k">' + esc(s.ko) + '</div>' +
            '<div class="row">' +
              '<button class="btn sm soft' + (d.p2.sents.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="sent" data-i="' + i + '" type="button">🔊 문장 듣기</button>' +
              '<button class="btn sm ghost" data-speak="sent-slow" data-i="' + i + '" type="button">🐢 느리게</button>' +
            '</div>' +
          '</div>').join('');
    }

    return teacherBubble(lessonLine(u), '오늘은 ‘' + cleanKo(u.wordKo) + '’를 배워요.', lang) +
      '<div class="period-card">' +
        '<h2>📖 2교시 · 핵심 수업</h2>' +
        '<p class="lead">' + esc(u.title) + ' · ' + BANDS[band].emoji + ' ' + BANDS[band].name + ' 분량</p>' +
        '<div class="big-glyph">' +
          '<div class="g" style="' + (lang === 'zh' ? 'font-size:clamp(26px,9vw,52px)' : '') + '">' + esc(u.glyph) + '</div>' +
          '<div class="w">' + esc(u.word) + ' <span class="k">· ' + esc(cleanKo(u.wordKo)) + '</span></div>' +
        '</div>' +
        '<div class="row">' +
          '<button class="btn primary" data-speak="word" data-i="0" type="button">🔊 대표 낱말</button>' +
          '<button class="btn" data-speak="word-slow" data-i="0" type="button">🐢 느리게</button>' +
        '</div>' +
        body +
        teachPanel(u) +
        (periodDone(2)
          ? '<div class="row" style="margin-top:12px"><button class="btn good wide" data-act="period" data-n="3" type="button">3교시로 가기 →</button></div>'
          : '<p class="tiny muted" style="margin-top:10px">낱말 ' + wordGoal + '개 이상을 듣고' + (band === 'elem' ? ' 문장도 1개' : '') + ' 들으면 2교시 완료! (' +
            d.p2.words.length + '/' + wordGoal + (band === 'elem' ? ' · 문장 ' + Math.min(1, d.p2.sents.length) + '/1' : '') + ')</p>') +
      '</div>';
  }

  function toneOfSyllable(s) {
    const map = { 1: 'āēīōūǖ', 2: 'áéíóúǘ', 3: 'ǎěǐǒǔǚ', 4: 'àèìòùǜ' };
    const str = String(s || '');
    for (let n = 1; n <= 4; n++) for (let i = 0; i < str.length; i++) if (map[n].indexOf(str[i]) >= 0) return n;
    return 0;
  }
  const TONE_STYLE = {
    1: { color: '#E0533F', path: 'M 8 26 L 96 26', label: '높고 평평' },
    2: { color: '#E58A2C', path: 'M 8 40 L 96 14', label: '올라가기' },
    3: { color: '#3E9E63', path: 'M 8 30 Q 52 52 96 18', label: '내렸다 올라오기' },
    4: { color: '#3B72C4', path: 'M 8 14 L 96 42', label: '뚝 떨어지기' },
    0: { color: '#9A8A78', path: 'M 8 28 L 96 28', label: '가벼운 소리' }
  };

  function teachPanel(u) {
    const lang = SESSION.lang;
    if (lang === 'ja') {
      const rowIdx = D.kanaRows.findIndex(row => row.indexOf(traceText(u)) >= 0);
      if (rowIdx < 0) return '<div class="tone-card"><div class="kicker">오늘은 회화 단원</div><p class="tiny muted">문장을 통째로 듣고 따라 말해요. 글자는 ‘히라가나 46자’ 단원에서 만나요.</p></div>';
      return '<div class="tone-card"><div class="kicker">히라가나 50음도 · 오늘의 줄</div>' +
        '<div class="kana-board">' + D.kanaRows.map((row, ri) =>
          '<div class="kana-row">' + row.map(ch => ch ? '<span class="' + (ri === rowIdx ? 'hit' : '') + '">' + ch + '</span>' : '<span class="empty"></span>').join('') + '</div>').join('') +
        '</div></div>';
    }
    if (lang === 'zh') {
      if (u.toneDemo) {
        return '<div class="tone-card"><div class="kicker">성조 롤러코스터 · 같은 소리, 다른 뜻</div>' +
          u.toneDemo.map(tt => {
            const st = TONE_STYLE[tt.n] || TONE_STYLE[0];
            return '<div class="tone-row" style="margin-top:6px">' +
              '<button class="tone-syl" data-speak="tone" data-text="' + esc(tt.py) + '" type="button" style="color:' + st.color + '">' + esc(tt.py) + '</button>' +
              '<div><svg viewBox="0 0 104 56" aria-hidden="true"><path d="' + st.path + '" fill="none" stroke="' + st.color + '" stroke-width="3.2" stroke-linecap="round"/></svg>' +
              '<div class="tiny" style="color:' + st.color + ';font-weight:800">' + tt.n + '성 · ' + esc(tt.ko) + ' · ' + st.label + '</div></div>' +
            '</div>';
          }).join('') + '</div>';
      }
      const syls = String(u.word || '').split(/\s+/).filter(Boolean);
      return '<div class="tone-card"><div class="kicker">성조 컬러</div><div class="chips" style="margin-top:6px">' +
        syls.map(s => {
          const n = toneOfSyllable(s), st = TONE_STYLE[n];
          return '<button class="wchip" data-speak="tone" data-text="' + esc(s) + '" type="button" style="color:' + st.color + ';border-color:' + st.color + '55">' + esc(s) +
            '<span class="tiny" style="color:inherit;opacity:.8"> ' + (n ? n + '성' : '') + '</span></button>';
        }).join('') + '</div>' +
        '<p class="tiny muted" style="margin-top:6px">색을 누르면 그 소리만 들려요. 1성 빨강 · 2성 주황 · 3성 초록 · 4성 파랑</p></div>';
    }
    return '<div class="tone-card"><div class="kicker">파닉스 포인트</div>' +
      '<p class="tiny" style="margin-top:4px;color:var(--ink-soft)">‘' + esc(traceText(u)) + '’ 소리를 먼저 듣고, 낱말 속에서 다시 찾아봐요.</p></div>';
  }

  function period3HTML() {
    const u = unit(), d = draft(), band = bandOf();
    ensureSteps();
    return teacherBubble(D.teachers[SESSION.lang].cheer, band === 'pre' ? '손가락으로 따라 쓰고, 그림을 찾아봐요.' : '따라 쓰고, 문장 블록도 맞춰 봐요.', SESSION.lang) +
      '<div class="period-card">' +
        '<h2>🎨 3교시 · 놀이</h2>' +
        '<p class="lead">① 따라 쓰기 → ② ' + STEP_GOAL + '문제 (' + d.p3.correct + '/' + STEP_GOAL + ')</p>' +
        '<div class="kicker" style="margin-top:10px">① 따라 쓰기 · ' + esc(traceText(u)) + '</div>' +
        '<div class="trace-wrap" id="traceWrap">' +
          '<span class="hint-line">점선을 손가락으로 따라 써 보세요</span>' +
          '<canvas id="traceBase"></canvas>' +
          '<canvas id="traceInk" aria-label="따라 쓰기 칸"></canvas>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:8px">' +
          '<button class="btn sm" data-act="clearInk" type="button">🧽 지우개</button>' +
          '<span class="tiny" id="traceState">' + (d.p3.trace ? '✓ 잘 썼어요' : '아직이에요') + '</span>' +
        '</div>' +
        '<div id="quizBox">' + quizBoxHTML() + '</div>' +
      '</div>';
  }

  function quizBoxHTML() {
    const d = draft();
    ensureSteps();
    if (d.p3.correct >= STEP_GOAL) {
      return '<div class="feedback ok" style="margin-top:12px">🎉 ' + STEP_GOAL + '문제 모두 맞혔어요! 3교시 완료</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn good wide" data-act="period" data-n="4" type="button">4교시로 가기 →</button></div>';
    }
    const st = SESSION.steps[d.p3.correct];
    if (!st) return '';
    const head = '<div class="kicker" style="margin-top:14px">② ' + (d.p3.correct + 1) + ' / ' + STEP_GOAL + ' 문제</div>' +
      '<div class="quiz-q">' + st.prompt + '</div>';

    if (st.type === 'asm') {
      const used = SESSION.asm;
      return head +
        '<div class="asm-ko">' + esc(st.ko) + '</div>' +
        '<div class="asm-line">' + (used.length ? used.map((t, i) =>
          '<button class="asm-tok" data-act="asm-remove" data-i="' + i + '" type="button">' + esc(t) + '</button>').join('')
          : '<span class="asm-ph">낱말 블록을 차례로 눌러 문장을 만들어요</span>') + '</div>' +
        '<div class="asm-pool">' + st.tokens.map((t, i) => {
          const n = used.filter(x => x === t).length, total = st.tokens.filter(x => x === t).length;
          const off = used.indexOf(t) >= 0 && n >= total;
          return '<button class="asm-tok' + (off ? ' used' : '') + '" data-act="asm-add" data-i="' + i + '" type="button">' + esc(t) + '</button>';
        }).join('') + '</div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="btn sm" data-act="asm-clear" type="button">지우기</button>' +
          '<button class="btn primary" data-act="asm-check" type="button">확인</button>' +
          '<button class="btn sm ghost" data-speak="step" type="button">🔊 듣기</button>' +
        '</div>' +
        '<div class="feedback ' + (SESSION.fbClass || '') + '" id="fb">' + esc(SESSION.fb || '') + '</div>';
    }

    return head +
      '<div class="row" style="margin-top:6px"><button class="btn sm soft" data-speak="quiz" type="button">🔊 다시 듣기</button>' +
        '<button class="btn sm ghost" data-speak="quiz-slow" type="button">🐢 느리게</button></div>' +
      '<div class="opts' + (st.pic ? ' pics' : '') + '">' + st.opts.map((o, i) =>
        '<button class="opt' + (st.pic ? ' pic' : '') + '" data-act="answer" data-i="' + i + '" type="button" aria-label="' + esc(o.label || o.v) + '">' +
          (o.emoji ? '<span class="oem">' + o.emoji + '</span>' : '') +
          (o.big ? '<span class="obig">' + esc(o.v) + '</span>' : (o.emoji ? '' : '<span>' + esc(o.v) + '</span>')) +
        '</button>').join('') + '</div>' +
      '<div class="feedback ' + (SESSION.fbClass || '') + '" id="fb">' + esc(SESSION.fb || '') + '</div>';
  }

  function period4HTML() {
    const u = unit(), t = D.teachers[SESSION.lang], band = bandOf();
    const words = wordPack(u, band), sents = sentencePack(u);
    const ready = periodDone(2) && periodDone(3);
    return teacherBubble(t.praise, '이제 선생님 앞에서 발표해 볼까요?', SESSION.lang) +
      '<div class="period-card">' +
        '<h2>🎤 4교시 · 발표 (Show &amp; Tell)</h2>' +
        '<p class="lead">' + (band === 'pre' ? '오늘의 낱말과 문장을 크게 말해요.' : '오늘 배운 문장 두 개를 이어서 말해요.') + ' 마이크가 없어도 괜찮아요.</p>' +
        (band === 'pre'
          ? '<div class="chips" style="margin-top:8px">' + words.map((w, i) =>
              '<button class="wchip" data-speak="word" data-i="' + i + '" type="button">' + (w.emoji || '🔊') + ' ' + esc(w.w) + '</button>').join('') + '</div>'
          : '') +
        '<div class="sentence">' +
          '<div class="s">' + esc(sents[0].s) + '</div>' +
          '<div class="k">' + esc(sents[0].ko) + '</div>' +
          '<div class="row">' +
            '<button class="btn sm soft" data-speak="sent" data-i="0" type="button">🔊 먼저 듣기</button>' +
            '<button class="btn sm ghost" data-speak="sent-slow" data-i="0" type="button">🐢 느리게</button>' +
          '</div>' +
        '</div>' +
        (band === 'elem' ? '<div class="sentence">' +
          '<div class="s">' + esc(sents[1].s) + '</div>' +
          '<div class="k">' + esc(sents[1].ko) + '</div>' +
          '<div class="row"><button class="btn sm soft" data-speak="sent" data-i="1" type="button">🔊 듣기</button></div>' +
        '</div>' : '') +
        '<div class="speaking">' +
          '<button class="mic-btn" id="micBtn" data-act="mic" type="button" aria-label="마이크로 말하기"' + (ready ? '' : ' disabled') + '>🎤</button>' +
          '<div class="tiny muted" id="micNote">마이크를 누르고 따라 말해 보세요</div>' +
          '<div class="transcript" id="transcript">…</div>' +
        '</div>' +
        '<div class="row" style="margin-top:12px">' +
          '<button class="btn good wide" data-act="said" type="button"' + (ready ? '' : ' disabled') + '>' + (ready ? '직접 따라 말했어요!' : '2·3교시를 먼저 마쳐요') + '</button>' +
        '</div>' +
        (ready ? '' : '<p class="tiny" style="margin-top:6px;color:#B4553F;font-weight:800">2교시 ' + (periodDone(2) ? '✓' : '아직') + ' · 3교시 ' + Math.min(STEP_GOAL, draft().p3.correct) + '/' + STEP_GOAL + ' 문제 — 다 마치면 도장을 받을 수 있어요.</p>') +
        '<p class="tiny muted" style="margin-top:8px">마치면 ' + flag(SESSION.lang) + ' 여권에 도장이 쾅! 오늘의 도장과 <b>아빠에게 60코인</b>을 받아요.</p>' +
      '</div>';
  }

  function afterClassPaint() {
    if (SESSION.period === 3) setupTrace(unit());
  }

  /* ------------------------------------------------------------ 따라쓰기 */
  let clearInkFn = null;
  function setupTrace(u) {
    const wrap = $('#traceWrap'), base = $('#traceBase'), ink = $('#traceInk');
    if (!wrap || !base || !ink) return;
    const w = Math.max(220, wrap.clientWidth || 300);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [base, ink].forEach(c => { c.width = Math.round(w * dpr); c.height = Math.round(w * dpr); });
    const bctx = base.getContext('2d'), ictx = ink.getContext('2d');
    [bctx, ictx].forEach(ctx => ctx.setTransform(dpr, 0, 0, dpr, 0, 0));
    bctx.clearRect(0, 0, w, w);

    bctx.strokeStyle = 'rgba(150,130,110,.16)';
    bctx.lineWidth = 1;
    bctx.setLineDash([5, 5]);
    bctx.beginPath();
    bctx.moveTo(0, w / 2); bctx.lineTo(w, w / 2);
    bctx.moveTo(w / 2, 0); bctx.lineTo(w / 2, w);
    bctx.moveTo(0, 0); bctx.lineTo(w, w);
    bctx.moveTo(w, 0); bctx.lineTo(0, w);
    bctx.stroke();
    bctx.setLineDash([]);

    const text = traceText(u);
    let size = w * 0.66;
    if (text.length > 2) size = w * (text.length > 6 ? 0.26 : 0.38);
    bctx.font = '900 ' + Math.round(size) + 'px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
    bctx.fillStyle = 'rgba(90,74,56,.17)';
    bctx.fillText(text, w / 2, w / 2 + size * 0.02);
    bctx.setLineDash([]);

    let drawing = false, lx = 0, ly = 0, inkLen = 0;
    const pos = e => {
      const r = ink.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      return { x: (p.clientX - r.left) * (w / r.width), y: (p.clientY - r.top) * (w / r.height) };
    };
    const dot = p => {
      ictx.fillStyle = '#3C6FB0';
      ictx.beginPath(); ictx.arc(p.x, p.y, Math.max(3, w * 0.014), 0, Math.PI * 2); ictx.fill();
      inkLen += 6;
    };
    const down = e => { e.preventDefault(); drawing = true; const p = pos(e); lx = p.x; ly = p.y; dot(p); };
    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      ictx.strokeStyle = '#3C6FB0';
      ictx.lineWidth = Math.max(5, w * 0.026);
      ictx.lineCap = 'round'; ictx.lineJoin = 'round';
      ictx.beginPath(); ictx.moveTo(lx, ly); ictx.lineTo(p.x, p.y); ictx.stroke();
      inkLen += Math.hypot(p.x - lx, p.y - ly);
      lx = p.x; ly = p.y;
      if (inkLen > 80) markTraced();
    };
    const up = () => { drawing = false; };
    ink.addEventListener('pointerdown', down);
    ink.addEventListener('pointermove', move);
    ink.addEventListener('pointerup', up);
    ink.addEventListener('pointerleave', up);
    ink.addEventListener('pointercancel', up);
    clearInkFn = () => { ictx.clearRect(0, 0, w, w); inkLen = 0; };
  }
  function markTraced() {
    const d = draft();
    if (d.p3.trace) return;
    d.p3.trace = true; save();
    const el = $('#traceState');
    if (el) { el.textContent = '✓ 잘 썼어요'; el.style.color = '#2F6B48'; el.style.fontWeight = '900'; }
    paintRailOnly();
  }
  function paintRailOnly() {
    const rail = document.querySelector('.period-rail');
    if (!rail) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = periodRail();
    rail.replaceWith(tmp.firstChild);
  }

  /* ------------------------------------------------------------ 발표 */
  let REC = null;
  function startMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const lang = LANGS[SESSION.lang].speech;
    const micBtn = $('#micBtn'), note = $('#micNote'), tr = $('#transcript');
    if (!SR) {
      if (note) note.textContent = '이 브라우저는 마이크 인식이 없어요. 아래 ‘직접 따라 말했어요’로 완료해요.';
      return;
    }
    try {
      if (REC) { try { REC.abort(); } catch (e) { /* noop */ } }
      REC = new SR();
      REC.lang = lang;
      REC.interimResults = true;
      REC.maxAlternatives = 1;
      let got = false;
      if (micBtn) micBtn.classList.add('listening');
      if (note) note.textContent = '듣고 있어요… 크게 말해 보세요!';
      REC.onresult = ev => {
        let text = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) text += ev.results[i][0].transcript;
        if (tr) tr.textContent = text || '…';
        if (String(text).replace(/[\s.,!?~]/g, '').length >= 1 && !got) {
          got = true;
          if (micBtn) micBtn.classList.remove('listening');
          chimeGood();
          setTimeout(finishLesson, 420);
        }
      };
      REC.onerror = ev => {
        if (micBtn) micBtn.classList.remove('listening');
        if (note) note.textContent = ev.error === 'not-allowed' ? '마이크 권한이 꺼져 있어요. ‘직접 따라 말했어요’로 완료해요.'
          : '잘 안 들렸어요. 다시 누르거나 ‘직접 따라 말했어요’를 눌러요.';
      };
      REC.onend = () => { if (micBtn) micBtn.classList.remove('listening'); };
      REC.start();
    } catch (e) {
      if (micBtn) micBtn.classList.remove('listening');
      if (note) note.textContent = '마이크를 열 수 없어요. ‘직접 따라 말했어요’로 완료해요.';
    }
  }

  function finishLesson() {
    const k = kid(), lang = SESSION.lang, u = unit();
    const dn = doneList(k, lang);
    if (dn.indexOf(u.id) < 0) dn.push(u.id);
    let fresh = false;
    if (!stampsToday(k, lang)) {
      k.stamps.push({ d: today(), lang: lang, unit: u.id, at: Date.now() });
      fresh = true;
    }
    const d = draft(); d.p4 = true;
    save();
    chimeStamp();
    confetti();
    showStamp(lang, u, fresh);
  }

  function showStamp(lang, u, fresh) {
    const L = LANGS[lang], t = D.teachers[lang];
    const page = $('#stampCard');
    page.innerHTML = '' +
      '<h2>' + (fresh ? '🎉 오늘의 도장 쾅!' : '🎉 복습 도장!') + '</h2>' +
      '<p class="tiny muted" style="margin-top:4px">' + flag(lang) + ' ' + esc(t.room) + ' · ' + esc(u.title) + '</p>' +
      '<div class="passport-page" style="--dc:' + t.accent + '">' +
        '<span class="country">' + flag(lang) + ' LITTLE GLOBAL · ' + esc(String(L.sub).toUpperCase()) + '</span>' +
        '<div class="stamp-mark" style="--dc:' + t.accent + '">' +
          '<span><b class="fbig">' + flag(lang) + '</b>' + shortDate() + '<br>' + esc(t.ko.split(' ')[0]) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="row" style="justify-content:center;margin-bottom:10px">' +
        (fresh
          ? '<button class="coin-badge" data-act="claim" type="button">🪙 아빠에게 60코인 받기</button>'
          : '<span class="coin-badge">이미 오늘 도장을 받았어요 · 내일 또!</span>') +
      '</div>' +
      '<div class="row">' +
        '<a class="btn wide" href="#/passport" data-close="stampModal">🛂 여권 보기</a>' +
        '<a class="btn primary wide" href="#/lobby" data-close="stampModal">로비로</a>' +
      '</div>';
    openModal('stampModal');
    if (fresh) setTimeout(() => tone([659.25, 880]), 260);
  }

  /* ------------------------------------------------------------ 커리큘럼 (Level → 주차 폴더) */
  const SEC_OPEN = {};
  function chunk(a, n) {
    const out = [];
    for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
    return out;
  }
  function renderCurriculum(langArg) {
    const lang = LANGS[langArg] ? langArg : (SESSION ? SESSION.lang : 'en');
    const L = LANGS[lang], k = kid(), t = D.teachers[lang];
    const q = (window.__curQ || '');
    const lower = q.trim().toLowerCase();
    const p = progOf(k, lang);
    const match = u => !lower || (u.word + ' ' + u.wordKo + ' ' + u.title + ' ' + u.glyph).toLowerCase().indexOf(lower) >= 0;
    const dn = doneList(k, lang);

    return '' +
      '<div class="page-head"><div><h1>📚 단원</h1><div class="sub">' + t.room + ' · ' + esc(t.name) + ' · ' + p.done + '/' + p.total + '단원 (' + p.pct + '%)</div></div>' +
      '<button class="back-btn" data-act="resume" data-lang="' + lang + '" type="button">오늘 이어서 ▶</button></div>' +
      '<div class="lang-tabs">' + LKEYS.map(lk => {
        const pl = progOf(k, lk);
        return '<button class="' + (lk === lang ? 'on' : '') + '" data-act="curl" data-lang="' + lk + '" type="button">' + flag(lk) + ' ' + LANGS[lk].name + ' ' + pl.done + '/' + pl.total + '</button>';
      }).join('') + '</div>' +
      '<div class="bar" style="margin-bottom:10px"><i style="width:' + p.pct + '%;background:' + t.accent + '"></i></div>' +
      '<div class="search-row"><input id="curSearch" type="search" placeholder="낱말·글자로 찾기 (예: apple, あ, 你好)" value="' + esc(q) + '" /></div>' +
      L.sections.map((sec, si) => {
        const unitsAll = L.units.filter(u => u.sec === sec.id);
        const units = unitsAll.filter(match);
        if (q && !units.length) return '';
        const doneN = unitsAll.filter(u => dn.indexOf(u.id) >= 0).length;
        const secKey = lang + sec.id;
        const secOpen = !!SEC_OPEN[secKey] || !!q;
        const size = units.length > 20 ? 7 : units.length > 12 ? 6 : 5;
        const weeks = chunk(units, size);
        return '<div class="sec' + (secOpen ? ' open' : '') + '">' +
          '<button class="sec-head" data-act="sec" data-sec="' + secKey + '" type="button">' +
            '<span class="level-badge">' + (sec.id === 'L1' ? 'L1' : sec.id === 'L2' ? 'L2' : sec.id === 'L3' ? 'L3' : sec.id === 'L4' ? 'L4' : sec.id === 'L5' ? 'L5' : sec.id === 'L6' ? 'L6' : sec.id === 'kana' ? 'あ' : sec.id === 'daku' ? 'が' : sec.id === 'talk' ? '💬' : sec.id === 'tone' ? 'ˉˊˇˋ' : '•') + '</span>' +
            '<span class="nm"><b>' + esc(sec.name) + '</b><span>' + esc(sec.hint) + ' · ' + doneN + '/' + unitsAll.length + '</span></span>' +
            '<span class="chev">▼</span>' +
          '</button>' +
          (secOpen ? '<div class="sec-body">' + weeks.map((wk, wi) => {
            const wKey = secKey + 'w' + wi;
            const wOpen = !!SEC_OPEN[wKey] || !!q;
            const wDone = wk.filter(u => dn.indexOf(u.id) >= 0).length;
            const allDone = wDone === wk.length;
            const label = (wi + 1) + '주차 · ' + String(wk[0].glyph).slice(0, 4) + (wk.length > 1 ? ' ~ ' + String(wk[wk.length - 1].glyph).slice(0, 4) : '');
            return '<div class="week' + (wOpen ? ' open' : '') + '">' +
              '<button class="week-head" data-act="sec" data-sec="' + wKey + '" type="button">' +
                '<span class="wk-num">' + (allDone ? '✓' : wi + 1) + '</span>' +
                '<span class="nm"><b>' + esc(label) + '</b><span>' + wk.length + '단원 · ' + wDone + '/' + wk.length + '</span></span>' +
                '<span class="chev">▼</span>' +
              '</button>' +
              (wOpen ? '<div class="week-body">' + wk.map(u =>
                '<button class="unit-row" data-act="unit" data-lang="' + lang + '" data-unit="' + esc(u.id) + '" type="button">' +
                  '<span class="g">' + esc(String(u.glyph).length > 5 ? String(u.glyph).slice(0, 5) : u.glyph) + '</span>' +
                  '<span class="t"><b>' + esc(u.word) + ' · ' + esc(cleanKo(u.wordKo)) + '</b><span>' + esc(u.title) + '</span></span>' +
                  (dn.indexOf(u.id) >= 0 ? '<span class="ok">✓</span>' : '<span class="todo">▶</span>') +
                '</button>').join('') + '</div>' : '') +
            '</div>';
          }).join('') + '</div>' : '') +
        '</div>';
      }).join('') +
      (q && !L.units.filter(match).length ? '<p class="empty-note">‘' + esc(q) + '’에 맞는 단원이 없어요.</p>' : '');
  }

  /* ------------------------------------------------------------ 여권 */
  function renderPassport() {
    const k = kid();
    const pages = LKEYS.map(lk => {
      const L = LANGS[lk], t = D.teachers[lk];
      const st = stampsOf(k).filter(s => s.lang === lk);
      const cells = [];
      for (let i = 0; i < 8; i++) {
        const s = st[i];
        cells.push(s ? '<div class="stamp-cell got" style="--dc:' + t.accent + '"><b class="fbig">' + flag(lk) + '</b>' + s.d.slice(5).replace('-', '.') + '</div>'
          : '<div class="stamp-cell">도장<br>자리</div>');
      }
      return '<div class="pp" style="--dc:' + t.accent + '">' +
        '<div class="pp-head">' + flag(lk) + '<div><b>' + esc(t.room) + '</b><span>' + esc(t.name) + '</span></div>' +
          '<span class="count">' + st.length + '개</span></div>' +
        '<div class="stamp-grid">' + cells.join('') + '</div>' +
      '</div>';
    }).join('');
    const countries = LKEYS.filter(lk => stampsOf(k).some(s => s.lang === lk)).length;
    return '' +
      '<div class="page-head"><div><h1>🛂 글로벌 여권</h1><div class="sub">' + esc(k.name) + '의 도장 ' + stampsOf(k).length + '개 · ' + countries + '/3 나라</div></div></div>' +
      '<div class="badge-banner" style="margin-bottom:10px"><span class="em">' + (countries === 3 ? '🏅' : '🛂') + '</span>' +
        '<div><b style="font-size:13.5px">' + (countries === 3 ? '트리플 링구얼 패스포트!' : '세 나라 도장을 모아요') + '</b>' +
        '<p class="tiny muted">' + (countries === 3 ? '영어·일본어·중국어 세 나라를 모두 다녀왔어요.' : '4교시 발표를 마치면 그 나라 도장을 받아요. 지금 ' + countries + '/3 나라.') + '</p></div></div>' +
      '<div class="passport-grid">' + pages + '</div>' +
      '<p class="tiny muted" style="margin-top:12px">도장은 하루에 한 언어관씩 찍혀요. 같은 날 다시 해도 도장은 하나, 코인도 한 번이에요.</p>';
  }

  /* ------------------------------------------------------------ 급식실 */
  function renderSnack() {
    const st = SESSION && SESSION.snack ? SESSION.snack : { lang: 'en', item: D.snacks[0].id };
    const item = D.snacks.filter(s => s.id === st.item)[0] || D.snacks[0];
    const lang = LANGS[st.lang] ? st.lang : 'en';
    const phrase = item[lang];
    const t = D.teachers[lang];
    return '' +
      '<div class="page-head"><div><h1>🍱 급식실</h1><div class="sub">' + flag(lang) + ' ' + esc(t.room) + ' 말로 간식 주문하기</div></div></div>' +
      '<div class="lang-tabs">' + LKEYS.map(lk =>
        '<button class="' + (lk === lang ? 'on' : '') + '" data-act="snacklang" data-lang="' + lk + '" type="button">' + flag(lk) + ' ' + LANGS[lk].name + '</button>').join('') + '</div>' +
      '<div class="snack-grid">' + D.snacks.map(s =>
        '<button class="snack' + (s.id === item.id ? ' on' : '') + '" data-act="snackitem" data-id="' + s.id + '" type="button">' +
          '<span class="em">' + s.emoji + '</span><b>' + s.kr + '</b></button>').join('') + '</div>' +
      '<div class="order-box">' +
        '<div class="kicker">' + flag(lang) + ' 이렇게 말해요</div>' +
        '<div class="order-say" style="margin-top:8px">' + item.emoji + ' ' + esc(phrase) + '</div>' +
        '<div class="row" style="justify-content:center;margin-top:10px">' +
          '<button class="btn primary" data-speak="snack" type="button">🔊 듣고 따라 말하기</button>' +
          '<button class="btn ghost" data-speak="snack-slow" type="button">🐢 느리게</button>' +
        '</div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="btn good wide" data-act="order" type="button">🙋 선생님께 주문하기</button>' +
        '</div>' +
        '<p class="tiny muted" style="margin-top:8px">연습용 놀이예요. 진짜 음식은 나오지 않아요 😊</p>' +
      '</div>' +
      (kid().snacks.length ? '<p class="tiny muted" style="margin-top:12px">지금까지 주문한 간식 ' + kid().snacks.length + '개</p>' : '');
  }

  /* ------------------------------------------------------------ 라디오 */
  function radioTracks(langFilter) {
    const k = kid();
    const all = [];
    LKEYS.forEach(lk => {
      if (langFilter !== 'all' && langFilter !== lk) return;
      D.radioIntro[lk].forEach(x => all.push({ lang: lk, text: x.text, kr: x.kr }));
      const done = doneList(k, lk);
      LANGS[lk].units.filter(u => done.indexOf(u.id) >= 0).slice(-8).forEach(u => {
        all.push({ lang: lk, text: u.word, kr: cleanKo(u.wordKo) });
        if (u.sent && u.sent.length < 60) all.push({ lang: lk, text: u.sent, kr: u.sentKo });
      });
    });
    return all.length ? all : [{ lang: 'en', text: 'Good morning!', kr: '좋은 아침!' }];
  }
  function renderRadio() {
    const r = SESSION && SESSION.radio ? SESSION.radio : { lang: 'all', idx: 0, playing: false, auto: true };
    const tracks = radioTracks(r.lang);
    const idx = r.idx % tracks.length;
    const tr = tracks[idx];
    return '' +
      '<div class="page-head"><div><h1>🎧 흘려듣기 라디오</h1><div class="sub">배운 낱말과 문장을 계속 들려줘요</div></div></div>' +
      '<div class="lang-tabs">' + ['all'].concat(LKEYS).map(lk =>
        '<button class="' + (r.lang === lk ? 'on' : '') + '" data-act="radiolang" data-lang="' + lk + '" type="button">' + (lk === 'all' ? '🌍 전체' : flag(lk) + ' ' + LANGS[lk].name) + '</button>').join('') + '</div>' +
      '<div class="radio-box">' +
        '<div class="src">' + flag(tr.lang) + ' ' + esc(D.teachers[tr.lang].name) + ' · ' + (idx + 1) + '/' + tracks.length + '</div>' +
        '<div class="txt">' + esc(tr.text) + '</div>' +
        '<div class="kr">' + esc(tr.kr) + '</div>' +
        '<div class="wave' + (r.playing ? ' play' : '') + '"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="radio-ctrl">' +
          '<button class="rbtn" data-act="radio-prev" type="button" aria-label="이전">⏮</button>' +
          '<button class="rbtn main" data-act="radio-play" type="button" aria-label="재생">' + (r.playing ? '⏸' : '▶') + '</button>' +
          '<button class="rbtn" data-act="radio-next" type="button" aria-label="다음">⏭</button>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:10px">' +
          '<button class="btn sm ghost" data-act="radio-auto" type="button" style="color:#FFF7EA;border-color:rgba(255,255,255,.3)">' + (r.auto ? '🔁 자동 이어듣기 켜짐' : '➡️ 자동 이어듣기 꺼짐') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="track-list">' + tracks.slice(0, 24).map((x, i) =>
        '<button class="track' + (i === idx ? ' on' : '') + '" data-act="radio-go" data-i="' + i + '" type="button">' +
          '<span class="no">' + (i + 1) + '</span><span><b>' + esc(x.text) + '</b><br><span>' + esc(x.kr) + '</span></span>' +
          '<span>' + flag(x.lang) + '</span>' +
        '</button>').join('') + '</div>' +
      (kid().stamps.length ? '' : '<p class="tiny muted" style="margin-top:10px">수업을 마칠수록 라디오에 내가 배운 말이 늘어나요.</p>');
  }
  function radioPlay() {
    const r = SESSION.radio;
    const tracks = radioTracks(r.lang);
    if (!tracks.length) return;
    const tr = tracks[r.idx % tracks.length];
    r.playing = true;
    paintRadioLight();
    speak(tr.text, tr.lang, {
      onend: () => {
        if (!SESSION || !SESSION.radio || !SESSION.radio.playing) return;
        if (!SESSION.radio.auto) { SESSION.radio.playing = false; paintRadioLight(); return; }
        SESSION.radio.idx = (SESSION.radio.idx + 1) % tracks.length;
        setTimeout(() => { if (SESSION && SESSION.radio && SESSION.radio.playing) { paint(); radioPlay(); } }, 700);
      }
    });
  }
  function stopRadio() {
    if (SESSION && SESSION.radio && SESSION.radio.playing) {
      SESSION.radio.playing = false;
      stopSpeak();
    }
  }
  function paintRadioLight() {
    const wave = document.querySelector('.wave');
    if (wave && SESSION && SESSION.radio) wave.classList.toggle('play', SESSION.radio.playing);
    const main = document.querySelector('[data-act="radio-play"]');
    if (main && SESSION && SESSION.radio) main.textContent = SESSION.radio.playing ? '⏸' : '▶';
  }

  /* ------------------------------------------------------------ 레벨 테스트 */
  function renderPlacement() {
    const p = SESSION && SESSION.place ? SESSION.place : { lang: 'en', step: 0, score: 0 };
    const qs = D.placement[p.lang];
    const done = p.step >= qs.length;
    return '' +
      '<div class="page-head"><div><h1>🎓 입학 레벨 테스트</h1><div class="sub">3문제로 시작 반을 정해요</div></div><a class="back-btn" href="#/lobby">← 로비</a></div>' +
      '<div class="lang-tabs">' + LKEYS.map(lk =>
        '<button class="' + (lk === p.lang ? 'on' : '') + '" data-act="placelang" data-lang="' + lk + '" type="button">' + flag(lk) + ' ' + LANGS[lk].name + '</button>').join('') + '</div>' +
      (done ? (function () {
        const rec = p.score >= 3 ? '초등반 · L6 심화 독해' : p.score === 2 ? '초등반 · L4 사이트워드' : p.score === 1 ? '유아반 · L2 단모음' : '유아반 · L1 알파벳 음가';
        return '<div class="card pad" style="text-align:center">' +
          '<div style="font-size:34px">' + (p.score >= 3 ? '🏆' : p.score >= 2 ? '🌟' : '🌱') + '</div>' +
          '<h2 style="font-size:17px;margin-top:6px">' + p.score + ' / ' + qs.length + ' 문제</h2>' +
          '<p style="margin-top:6px;font-size:12.5px;color:var(--ink-soft)">추천 시작점: <b>' + rec + '</b></p>' +
          '<div class="row" style="justify-content:center;margin-top:12px">' +
            '<button class="btn primary" data-act="place-restart" type="button">다시 하기</button>' +
            '<a class="btn" href="#/curriculum/' + p.lang + '">단원 보기</a>' +
          '</div></div>';
      })() :
        '<div class="period-card">' +
          '<div class="kicker">' + flag(p.lang) + ' ' + (p.step + 1) + ' / ' + qs.length + ' 문제</div>' +
          '<h2 style="margin-top:6px;font-size:16px">' + esc(qs[p.step].q) + '</h2>' +
          '<div class="opts" style="margin-top:10px">' + qs[p.step].opts.map((o, i) =>
            '<button class="opt" data-act="place-answer" data-i="' + i + '" type="button">' + esc(o) + '</button>').join('') + '</div>' +
        '</div>');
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
  function renderProfileModal() {
    const list = $('#kidList');
    const k = kid(), b = BANDS[bandOf()];
    list.innerHTML = Object.keys(S.kids).map(id => {
      const x = S.kids[id], bb = BANDS[x.band] || BANDS.pre;
      const p = progOf(x, 'en');
      return '<button class="kid-row' + (id === S.active ? ' on' : '') + '" data-act="switch-kid" data-id="' + id + '" type="button">' +
        '<span class="av">' + esc(x.avatar) + '</span>' +
        '<span><b>' + esc(x.name) + ' <span class="band-tag">' + bb.emoji + ' ' + bb.name + '</span></b>' +
        '<span>도장 ' + stampsOf(x).length + ' · 영어 ' + p.done + '/' + p.total + '</span></span>' +
        (id === S.active ? '<span class="now">등원 중</span>' : '') +
      '</button>';
    }).join('');
    const bandBox = $('#bandSwitch');
    if (bandBox) {
      bandBox.innerHTML = '<p class="tiny muted" style="margin-bottom:6px">' + esc(k.name) + '의 반 · ' + b.desc + '</p>' +
        ['pre', 'elem'].map(id => '<button class="band-btn' + (kid().band === id ? ' on' : '') + '" data-act="set-band" data-band="' + id + '" type="button">' +
          BANDS[id].emoji + ' ' + BANDS[id].name + ' <span>' + BANDS[id].ages + '</span></button>').join('');
    }
    const sel = $('#newKidAvatar');
    if (sel && !sel.options.length) sel.innerHTML = D.avatars.map(a => '<option value="' + a + '">' + a + '</option>').join('');
  }

  /* ------------------------------------------------------------ 학부모 */
  let PIN_BUF = '';
  function renderPinDots() {
    $$('#pinDots i').forEach((el, i) => el.classList.toggle('on', i < PIN_BUF.length));
    $('#pinMsg').textContent = '';
  }
  function pinPress(key) {
    if (key === 'clear') PIN_BUF = '';
    else if (key === 'back') PIN_BUF = PIN_BUF.slice(0, -1);
    else if (PIN_BUF.length < 4) PIN_BUF += key;
    renderPinDots();
    if (PIN_BUF.length === 4) {
      if (PIN_BUF === PIN) {
        PIN_BUF = ''; renderPinDots(); closeModal('pinModal'); openParent();
      } else {
        $('#pinMsg').textContent = 'PIN이 달라요. 다시 눌러 주세요.';
        setTimeout(() => { PIN_BUF = ''; renderPinDots(); }, 600);
      }
    }
  }
  function openParent() {
    renderParentDash();
    openModal('parentModal');
    if (PARENT_TIMER) clearTimeout(PARENT_TIMER);
    PARENT_TIMER = setTimeout(() => { closeModal('parentModal'); toast('2분이 지나 알림장이 잠겼어요'); }, 120000);
  }
  function renderParentDash() {
    const body = $('#parentBody');
    if (!body) return;
    body.innerHTML = Object.keys(S.kids).map(id => {
      const k = S.kids[id], bb = BANDS[k.band] || BANDS.pre;
      const todayLangs = LKEYS.filter(l => stampsToday(k, l));
      const week = stampsOf(k).filter(s => s.d >= weekStartKey()).length;
      const month = stampsOf(k).filter(s => s.d.indexOf(monthPrefix()) === 0).length;
      const claims = k.claims.filter(c => !c.paid);
      return '<div class="pk">' +
        '<div class="pk-head"><span class="av">' + esc(k.avatar) + '</span><b>' + esc(k.name) + '</b>' +
          '<span class="band-tag">' + bb.emoji + ' ' + bb.name + '</span>' +
          '<span class="now">' + (todayLangs.length ? '오늘 ✓ ' + todayLangs.map(l => flag(l)).join('') : '오늘 아직') + '</span></div>' +
        '<div class="pk-stats">' +
          '<div class="pk-stat"><b>' + week + '</b><span>이번 주 도장</span></div>' +
          '<div class="pk-stat"><b>' + month + '</b><span>이번 달</span></div>' +
          '<div class="pk-stat"><b>' + stampsOf(k).length + '</b><span>전체 도장</span></div>' +
        '</div>' +
        LKEYS.map(l => {
          const p = progOf(k, l);
          return '<div class="pk-lang"><span class="nm">' + flag(l) + ' ' + LANGS[l].name + '</span>' +
            '<span class="bar"><i style="width:' + p.pct + '%;background:' + D.teachers[l].accent + '"></i></span>' +
            '<span class="tiny" style="text-align:right">' + p.done + '/' + p.total + '</span></div>';
        }).join('') +
        (claims.length ? '<div class="claim-list">' + claims.map(c =>
          '<div class="claim"><b>🪙 ' + c.coins + '코인</b> <span class="tiny muted">' + esc(c.lang ? LANGS[c.lang].name : '') + ' · ' + String(c.at ? ((new Date(c.at).getMonth() + 1) + '.' + new Date(c.at).getDate()) : '') + '</span>' +
          '<button class="btn sm good" data-act="pay" data-kid="' + id + '" data-claim="' + c.id + '" type="button">지급 완료</button></div>').join('') + '</div>'
          : '<div class="empty-note">받을 코인 청구가 없어요.</div>') +
        '<div class="pk-actions">' +
          '<label class="tiny muted" for="rate-' + id + '">말하기 속도</label>' +
          '<select id="rate-' + id + '" data-act="rate" data-kid="' + id + '">' +
            [0.7, 0.85, 1, 1.15].map(v => '<option value="' + v + '"' + (k.rate === v ? ' selected' : '') + '>' + v.toFixed(2) + 'x</option>').join('') +
          '</select>' +
          '<button class="btn sm ghost" data-act="reset" data-kid="' + id + '" type="button" style="margin-left:auto">진도 초기화</button>' +
        '</div>' +
      '</div>';
    }).join('') +
    '<p class="tiny muted">도장·진도는 이 기기 브라우저에만 저장돼요. 초기화하면 되돌릴 수 없어요.</p>' +
    '<div class="row" style="margin-top:6px"><button class="btn wide" data-close="parentModal" type="button">닫기</button></div>';
  }
  function payClaim(kidId, claimId) {
    const k = S.kids[kidId];
    if (!k) return;
    const c = k.claims.filter(x => String(x.id) === String(claimId))[0];
    if (!c) return;
    c.paid = true; c.paidAt = Date.now();
    save(); renderParentDash();
    toast('지급 완료로 표시했어요');
  }

  /* ------------------------------------------------------------ 말하기 */
  function speakKind(kind, i, el) {
    const lang = SESSION.lang, u = unit(), band = bandOf();
    const words = wordPack(u, band), sents = sentencePack(u);
    if (kind === 'bubble' || kind === 'bubble-slow') {
      return speak((el && el.dataset.text) || D.teachers[lang].hello, lang, { rate: kind === 'bubble-slow' ? 0.65 : 1 });
    }
    if (kind === 'hello') return speak(D.teachers[lang].hello, lang, { rate: 1 });
    if (kind === 'hello-slow') return speak(D.teachers[lang].hello, lang, { rate: 0.65 });
    if (kind === 'word' || kind === 'glyph') {
      const w = words[i] || words[0];
      const d = draft();
      if (kind === 'word' && d.p2.words.indexOf(i) < 0) { d.p2.words.push(i); save(); setTimeout(() => paint({ keepScroll: true }), 0); }
      return speak(w.w, lang, { rate: 1 });
    }
    if (kind === 'word-slow') {
      const w = words[i] || words[0];
      const d = draft();
      if (d.p2.words.indexOf(i) < 0) { d.p2.words.push(i); save(); }
      return speak(w.w, lang, { rate: 0.62 });
    }
    if (kind === 'sent' || kind === 'sent-slow') {
      const s = sents[i] || sents[0];
      const d = draft();
      if (d.p2.sents.indexOf(i) < 0) { d.p2.sents.push(i); save(); setTimeout(() => paint({ keepScroll: true }), 0); }
      return speak(s.s, lang, { rate: kind === 'sent-slow' ? 0.62 : 1 });
    }
    if (kind === 'tone') return speak((el && el.dataset.text) || u.word, lang, { rate: 0.9 });
    if (kind === 'step') {
      ensureSteps();
      const st = SESSION.steps[draft().p3.correct];
      if (!st) return false;
      return speak(st.sent || st.audio || '', lang, { rate: 0.95 });
    }
    if (kind === 'quiz' || kind === 'quiz-slow') {
      ensureSteps();
      const st = SESSION.steps[draft().p3.correct];
      return speak(st ? st.audio : u.word, lang, { rate: kind === 'quiz-slow' ? 0.6 : 1 });
    }
    if (kind === 'snack' || kind === 'snack-slow') {
      const it = D.snacks.filter(s => s.id === SESSION.snack.item)[0] || D.snacks[0];
      return speak(it[SESSION.snack.lang] || it.en, SESSION.snack.lang, { rate: kind === 'snack-slow' ? 0.6 : 1 });
    }
    return false;
  }

  /* ------------------------------------------------------------ 이벤트 */
  function handleAct(el) {
    const act = el.dataset.act;
    if (act === 'enter') { location.hash = '#/class/' + el.dataset.lang; return true; }
    if (act === 'open-profile') { renderProfileModal(); openModal('profileModal'); return true; }
    if (act === 'help') { openModal('helpModal'); return true; }
    if (act === 'toggle-band' || act === 'set-band') {
      const to = act === 'toggle-band' ? (bandOf() === 'pre' ? 'elem' : 'pre') : el.dataset.band;
      kid().band = to;
      save();
      if (SESSION) { SESSION.steps = null; }
      renderProfileModal();
      paint({ keepScroll: true });
      toast(BANDS[to].emoji + ' ' + BANDS[to].name + '으로 바뀌었어요');
      return true;
    }
    if (act === 'resume') { location.hash = '#/class/' + el.dataset.lang; return true; }
    if (act === 'period') { SESSION.period = Number(el.dataset.n); paint(); return true; }
    if (act === 'weather') {
      const d = draft(); d.p1.w = Number(el.dataset.i); save();
      speak(D.morning[SESSION.lang].weather[d.p1.w].text, SESSION.lang, { rate: 1 });
      paint({ keepScroll: true }); return true;
    }
    if (act === 'mood') {
      const d = draft(); d.p1.m = Number(el.dataset.i); save();
      speak(D.morning[SESSION.lang].mood[d.p1.m].text, SESSION.lang, { rate: 1 });
      paint({ keepScroll: true }); return true;
    }
    if (act === 'said-hello') {
      const d = draft();
      if (d.p1.w === null || d.p1.m === null) { toast('날씨와 기분을 먼저 골라요'); return true; }
      d.p1.said = true; save();
      chimeGood();
      const M = D.morning[SESSION.lang];
      speak(M.weather[d.p1.w].text + ' ' + M.mood[d.p1.m].text, SESSION.lang, { rate: 0.95 });
      toast('선생님이 박수! 1교시 완료');
      paint({ keepScroll: true }); return true;
    }
    if (act === 'clearInk') { if (clearInkFn) clearInkFn(); return true; }
    if (act === 'answer') {
      ensureSteps();
      const d = draft();
      const st = SESSION.steps[d.p3.correct];
      if (!st || st.type !== 'opt') return true;
      const opt = st.opts[Number(el.dataset.i)];
      if (opt && opt.v === st.answer) {
        d.p3.correct = Math.min(STEP_GOAL, d.p3.correct + 1);
        SESSION.fb = ''; SESSION.fbClass = '';
        save(); chimeGood();
        paint({ keepScroll: true });
      } else {
        SESSION.fb = '다시 들어 볼까요? 🎧'; SESSION.fbClass = 'no';
        const fb = $('#fb');
        if (fb) { fb.className = 'feedback no'; fb.textContent = SESSION.fb; }
        el.classList.add('bad');
        setTimeout(() => el.classList.remove('bad'), 480);
        speak(st.audio, SESSION.lang, { rate: 0.6 });
      }
      return true;
    }
    if (act === 'asm-add') {
      ensureSteps();
      const d = draft(), st = SESSION.steps[d.p3.correct];
      const i = Number(el.dataset.i);
      if (!st || st.type !== 'asm') return true;
      const t = st.tokens[i];
      const used = SESSION.asm.filter(x => x === t).length;
      const total = st.tokens.filter(x => x === t).length;
      if (used < total) SESSION.asm.push(t);
      paint({ keepScroll: true });
      return true;
    }
    if (act === 'asm-remove') {
      SESSION.asm.splice(Number(el.dataset.i), 1);
      paint({ keepScroll: true });
      return true;
    }
    if (act === 'asm-clear') { SESSION.asm = []; paint({ keepScroll: true }); return true; }
    if (act === 'asm-check') {
      ensureSteps();
      const d = draft(), st = SESSION.steps[d.p3.correct];
      if (!st || st.type !== 'asm') return true;
      const mine = SESSION.asm.join(' ');
      const norm = s => String(s).replace(/[\s.,!?。！？，、]/g, '');
      if (norm(mine) === norm(st.answer) && SESSION.asm.length === st.tokens.length) {
        d.p3.correct = Math.min(STEP_GOAL, d.p3.correct + 1);
        SESSION.asm = []; SESSION.fb = ''; SESSION.fbClass = '';
        save(); chimeGood(); paint({ keepScroll: true });
      } else {
        SESSION.fb = '순서를 다시 생각해 볼까요? 블록을 다시 놓아 봐요.';
        SESSION.fbClass = 'no';
        const fb = $('#fb');
        if (fb) { fb.className = 'feedback no'; fb.textContent = SESSION.fb; }
        tone([330, 294]);
      }
      return true;
    }
    if (act === 'mic') { if (!(periodDone(2) && periodDone(3))) { toast('2·3교시를 먼저 마쳐요'); return true; } startMic(); return true; }
    if (act === 'said') {
      if (!(periodDone(2) && periodDone(3))) { toast('2교시와 3교시 5문제를 먼저 마쳐요'); return true; }
      finishLesson(); return true;
    }
    if (act === 'claim') {
      const k = kid();
      k.claims.push({ id: 'c' + Date.now(), at: Date.now(), coins: COIN, lang: SESSION.lang, unit: SESSION.unitId, paid: false });
      save();
      el.outerHTML = '<span class="coin-badge">✅ 청구 완료 · 아빠 알림장에서 지급해요</span>';
      toast('아빠 알림장에 60코인을 청구했어요');
      return true;
    }
    if (act === 'sec') {
      const key = el.dataset.sec;
      SEC_OPEN[key] = !SEC_OPEN[key];
      paint({ keepScroll: true });
      return true;
    }
    if (act === 'curl') { window.__curQ = ''; location.hash = '#/curriculum/' + el.dataset.lang; return true; }
    if (act === 'unit') {
      startClass(el.dataset.lang, el.dataset.unit);
      SESSION.period = 1;
      if (location.hash === '#/class/' + el.dataset.lang) paint(); else location.hash = '#/class/' + el.dataset.lang;
      return true;
    }
    if (act === 'snacklang') { ensureSession(); SESSION.snack.lang = el.dataset.lang; paint(); return true; }
    if (act === 'snackitem') { ensureSession(); SESSION.snack.item = el.dataset.id; paint(); return true; }
    if (act === 'order') {
      const it = D.snacks.filter(s => s.id === SESSION.snack.item)[0];
      const lang = SESSION.snack.lang;
      speak(it[lang], lang, { rate: 0.95 });
      const k = kid();
      k.snacks.push({ id: it.id, at: Date.now() });
      save(); chimeGood(); confetti();
      const box = document.querySelector('.order-box');
      if (box) {
        const tray = document.createElement('div');
        tray.className = 'tray';
        tray.textContent = '🍽️ → ' + it.emoji + ' 맛있게 드세요!';
        box.appendChild(tray);
      }
      toast(it.emoji + ' ' + it.kr + ' 주문 성공!');
      return true;
    }
    if (act === 'radiolang') { ensureSession(); SESSION.radio.lang = el.dataset.lang; SESSION.radio.idx = 0; stopSpeak(); SESSION.radio.playing = false; paint(); return true; }
    if (act === 'radio-play') {
      if (SESSION.radio.playing) { SESSION.radio.playing = false; stopSpeak(); paintRadioLight(); }
      else radioPlay();
      return true;
    }
    if (act === 'radio-next') { stopSpeak(); SESSION.radio.playing = false; SESSION.radio.idx += 1; paint(); return true; }
    if (act === 'radio-prev') { stopSpeak(); SESSION.radio.playing = false; SESSION.radio.idx = Math.max(0, SESSION.radio.idx - 1); paint(); return true; }
    if (act === 'radio-go') { stopSpeak(); SESSION.radio.playing = false; SESSION.radio.idx = Number(el.dataset.i); paint(); radioPlay(); return true; }
    if (act === 'radio-auto') { SESSION.radio.auto = !SESSION.radio.auto; paint(); return true; }
    if (act === 'placelang') { ensureSession(); SESSION.place = { lang: el.dataset.lang, step: 0, score: 0 }; paint(); return true; }
    if (act === 'place-answer') {
      ensureSession();
      const p = SESSION.place, qs = D.placement[p.lang];
      if (qs[p.step].ans === Number(el.dataset.i)) p.score++;
      p.step++;
      chimeGood();
      paint(); return true;
    }
    if (act === 'place-restart') { SESSION.place = { lang: SESSION.place.lang, step: 0, score: 0 }; paint(); return true; }
    if (act === 'switch-kid') {
      stopRadio();
      S.active = el.dataset.id; save();
      closeModal('profileModal');
      SESSION = null;
      location.hash = '#/lobby';
      paint();
      toast(S.kids[S.active].name + ' 등원!');
      return true;
    }
    if (act === 'pay') { payClaim(el.dataset.kid, el.dataset.claim); return true; }
    if (act === 'reset') {
      const k = S.kids[el.dataset.kid];
      if (!k) return true;
      if (!window.confirm(k.name + '의 진도·도장·코인 기록을 모두 지울까요? 되돌릴 수 없어요.')) return true;
      S.kids[el.dataset.kid] = blankKid(k.id, k.name, k.avatar, k.band);
      if (S.active === el.dataset.kid) SESSION = null;
      save(); renderParentDash(); updateTop();
      toast(k.name + ' 기록을 초기화했어요');
      return true;
    }
    return false;
  }

  document.addEventListener('click', e => {
    const speakEl = e.target.closest('[data-speak]');
    if (speakEl && SESSION) {
      const kind = speakEl.dataset.speak;
      const i = speakEl.dataset.i !== undefined ? Number(speakEl.dataset.i) : 0;
      speakKind(kind, i, speakEl);
      return;
    }
    const closeEl = e.target.closest('[data-close]');
    if (closeEl) { closeModal(closeEl.dataset.close); }
    const actEl = e.target.closest('[data-act]');
    if (actEl && actEl.tagName !== 'SELECT') {
      if (handleAct(actEl)) { e.preventDefault(); }
    }
  });

  document.addEventListener('change', e => {
    const sel = e.target.closest('select[data-act="rate"]');
    if (sel) {
      const k = S.kids[sel.dataset.kid];
      if (!k) return;
      k.rate = Number(sel.value) || 1;
      save();
      toast('말하기 속도를 ' + k.rate.toFixed(2) + 'x로 바꿨어요');
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'curSearch') {
      window.__curQ = e.target.value;
      const pos = e.target.selectionStart;
      paint({ keepScroll: true });
      const el = $('#curSearch');
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (err) { /* noop */ } }
    }
  });

  document.addEventListener('keydown', e => {
    if (e.target.id === 'newKidName' && e.key === 'Enter') addKid();
  });

  function addKid() {
    const nameEl = $('#newKidName'), avEl = $('#newKidAvatar'), bandEl = $('#newKidBand');
    const name = (nameEl.value || '').trim();
    if (!name) { toast('이름을 적어 주세요'); nameEl.focus(); return; }
    const id = 'k' + Date.now();
    S.kids[id] = blankKid(id, name.slice(0, 8), avEl.value || D.avatars[0], bandEl ? bandEl.value : 'pre');
    S.active = id;
    save();
    nameEl.value = '';
    closeModal('profileModal');
    SESSION = null;
    location.hash = '#/lobby';
    paint();
    toast(name + ' 등원! ' + BANDS[S.kids[id].band].name + ' 가방을 준비했어요');
  }

  /* ------------------------------------------------------------ 시작 */
  function boot() {
    updateTop();
    renderProfileModal();
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* 오프라인 캐시는 덤 */ }); });
    }
    $('#profileBtn').addEventListener('click', () => { renderProfileModal(); openModal('profileModal'); });
    $('#parentBtn').addEventListener('click', () => { PIN_BUF = ''; renderPinDots(); openModal('pinModal'); });
    $('#addKidBtn').addEventListener('click', addKid);
    $('#pinPad').addEventListener('click', e => {
      const b = e.target.closest('button[data-k]');
      if (b) pinPress(b.dataset.k);
    });
    $$('.modal').forEach(m => {
      m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
    });
    window.addEventListener('hashchange', paint);
    window.addEventListener('resize', () => {
      if (SESSION && SESSION.period === 3 && (location.hash || '').indexOf('#/class/') === 0) setupTrace(unit());
    });
    if (!location.hash) location.hash = '#/lobby';
    paint();
  }
  document.addEventListener('DOMContentLoaded', boot);
  if (document.readyState !== 'loading') boot();
})();
