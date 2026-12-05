/* =====================================================================
   글로벌 언어유치원 v2 · class
   4교시 수업 엔진 (분량 2배) · 퀴즈 12/16 · 짝 맞추기 · 따라쓰기 · 롤플레이 STT
   ===================================================================== */
window.C = (function () {
  'use strict';

  const G = window.G, D = G.D;
  const esc = G.esc, shuffle = G.shuffle, uniq = G.uniq;
  const LANGS = G.LANGS, BANDS = G.BANDS;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const flag = G.flag;
  const COIN = G.COIN;
  const repaint = o => window.APP.paint(o);

  let SESSION = null;
  let REC = null;

  /* ------------------------------------------------------------ 세션 */
  function bandOf() { return G.bandOf(); }
  const kid = () => G.kid();

  function freshDraft(lang, u) {
    const band = bandOf(), k = kid();
    const words = G.wordPack(lang, u, band);
    const yest = G.learnedYesterday(k, lang).slice(-2);
    let warm = yest.map(x => ({ w: x.w, ko: x.ko, em: x.em, from: 'y' }));
    if (warm.length < 2) {
      words.forEach(w => {
        if (warm.length < 2 && !warm.some(x => x.w === w.w)) warm.push({ w: w.w, ko: w.ko, em: w.emoji, from: 't' });
      });
    }
    const warmCards = warm.map(x => {
      const ex = emojiPairs(lang, 2, x.em);
      let opts = null;
      if (x.em && ex.length >= 2) {
        opts = shuffle([{ v: x.em, ko: x.ko, em: x.em }].concat(ex.map(e => ({ v: e.em, ko: e.ko, em: e.em }))));
      }
      return { w: x.w, ko: x.ko, em: x.em || '📝', opts: opts, ok: false, from: x.from };
    });
    return {
      v: G.DRAFT_V, d: G.today(), lang: lang, unit: u.id,
      p1: { w: null, m: null, wd: null, said: false, warm: warmCards, num: { q: null, lang: '', band: '', ok: 0, state: '', picked: null } },
      p2: { words: [], sents: [], book: [] },
      p3: { trace1: false, trace2: false, qi: 0, correct: 0, tries: 0, qs: null, meta: null, mem: false },
      p4: { rp: [], stars: 0, said: false }
    };
  }
  function ensureDraft(lang, u) {
    const k = kid();
    const d = k.draft;
    if (d && d.v === G.DRAFT_V && d.d === G.today() && d.lang === lang && d.unit === u.id) {
      if (!Array.isArray(d.p1.warm)) d.p1.warm = [];
      if (!d.p1.num || typeof d.p1.num !== 'object') d.p1.num = { q: null, lang: '', band: '', ok: 0, state: '', picked: null };
      if (!Array.isArray(d.p2.book)) d.p2.book = [];
      if (!d.p3 || !Array.isArray(d.p3.qs) && d.p3.qs !== null) d.p3 = { trace1: false, trace2: false, qi: 0, correct: 0, tries: 0, qs: null, meta: null, mem: false };
      if (!d.p4 || !Array.isArray(d.p4.rp)) d.p4 = { rp: [], stars: 0, said: false };
      return d;
    }
    k.draft = freshDraft(lang, u);
    G.save();
    return k.draft;
  }
  function startClass(lang, unitId) {
    if (!LANGS[lang]) lang = 'en';
    const k = kid();
    let u = unitId ? G.unitById(lang, unitId) : null;
    if (!u) {
      const dr = k.draft;
      if (dr && dr.v === G.DRAFT_V && dr.d === G.today() && dr.lang === lang && dr.p4 && dr.p4.rp && dr.p4.rp.length < 3) {
        u = G.unitById(lang, dr.unit);
      }
    }
    if (!u) u = G.nextUnit(lang);
    SESSION = {
      lang: lang, unitId: u.id, period: 1,
      fb: '', fbClass: '', asm: [], mem: null, rpPick: null, rx: null,
      song: { id: window.SONGLAB ? window.SONGLAB.todayId(lang) : null, playing: false, idx: -1, blank: null }
    };
    ensureDraft(lang, u);
    return SESSION;
  }
  function ensureSession() {
    if (SESSION) return SESSION;
    startClass('en');
    return SESSION;
  }
  const unit = () => LANGS[SESSION.lang].units.filter(u => u.id === SESSION.unitId)[0] || LANGS[SESSION.lang].units[0];
  const draft = () => ensureDraft(SESSION.lang, unit());
  const speechLang = () => LANGS[SESSION.lang].speech;

  /* ------------------------------------------------------------ 낱말 · 문장 */
  function wordsNow() { return G.wordPack(SESSION.lang, unit(), bandOf()); }
  function sentsNow(n) { return G.sentencePack(SESSION.lang, unit(), n || (bandOf() === 'pre' ? 4 : 6)); }
  function emojiPairs(lang, n, excludeEmoji) {
    const seen = {}, out = [];
    shuffle(LANGS[lang].units).forEach(x => {
      const ko = G.cleanKo(x.wordKo), em = G.emojiFor(x.word, x.wordKo);
      if (!em || em === excludeEmoji || seen[em]) return;
      seen[em] = 1; out.push({ ko: ko, em: em });
    });
    return out.slice(0, n);
  }
  function distrVals(keyFn, answer, n) {
    const lang = SESSION.lang, cur = unit().id;
    const vals = uniq(LANGS[lang].units.filter(x => x.id !== cur).map(keyFn)
      .filter(v => v && v !== answer && String(v).length <= 24 && String(v).split(/\s+/).length <= 3));
    return shuffle(vals).slice(0, n);
  }
  function traceTargets(u) {
    const lang = SESSION.lang, w = wordsNow()[0] || { w: u.word };
    if (lang === 'en') {
      const g = String(u.glyph || 'A');
      const m = g.match(/^([A-Za-z])([a-z])$/);
      if (m) return [m[1], m[2]];
      const ch = g.slice(0, 2);
      return [ch, String(w.w).slice(0, 2)];
    }
    if (lang === 'ja') return [G.traceText(u), String(w.w).slice(0, 2)];
    const ch = G.zhWord(u);
    return [ch, String(w.w).slice(0, 3)];
  }

  /* ------------------------------------------------------------ 퀴즈 문제 만들기 */
  function qPic(w) {
    const ex = emojiPairs(SESSION.lang, 2, w.emoji);
    if (!w.emoji || ex.length < 2) return null;
    return {
      type: 'pic', prompt: '🔊 듣고 같은 그림을 찾아요', audio: w.w, answer: w.emoji,
      w: w.w, ko: w.ko, em: w.emoji,
      opts: shuffle([{ v: w.emoji, label: w.ko, emoji: w.emoji }].concat(ex.map(e => ({ v: e.em, label: e.ko, emoji: e.em }))))
    };
  }
  function qWord(w) {
    return {
      type: 'word', prompt: '🔊 들려주는 낱말과 같은 카드를 골라요', audio: w.w, answer: w.w,
      w: w.w, ko: w.ko, em: w.emoji,
      opts: shuffle([w.w].concat(distrVals(x => x.word, w.w, 2))).map(v => ({ v: v, label: v }))
    };
  }
  function qGlyph(u) {
    const g = G.traceText(u);
    return {
      type: 'glyph', prompt: '🔊 들려주는 말의 글자를 찾아요', audio: u.word, answer: g, w: u.word, ko: G.cleanKo(u.wordKo), big: true,
      opts: shuffle([{ v: g, big: true }].concat(distrVals(x => G.traceText(x), g, 2).map(v => ({ v: v, big: true }))))
    };
  }
  function qMean(w) {
    const ko = w.ko;
    const cands = uniq(LANGS[SESSION.lang].units.map(x => G.cleanKo(x.wordKo)))
      .filter(v => v && v !== ko && /^[가-힣]{1,8}$/.test(v));
    const opts = [ko].concat(shuffle(cands).slice(0, 2));
    while (opts.length < 3) opts.push('—');
    return {
      type: 'mean', prompt: '🔊 들려주는 낱말의 뜻을 골라요', audio: w.w, answer: ko, w: w.w, ko: ko, em: w.emoji,
      opts: shuffle(opts).map(v => ({ v: v, label: v }))
    };
  }
  function qFill(s) {
    const lang = SESSION.lang;
    const raw = String(s.s || '').trim();
    if (!raw) return null;
    let shown = '', answer = '', pool = [];
    if (lang === 'ja') {
      const toks = raw.split(/\s+/).filter(Boolean);
      if (toks.length < 2) return null;
      const last = toks[toks.length - 1];
      const m = last.match(/^(.*?)([。！？]?)$/);
      answer = m[1]; const tail = m[2] || '';
      shown = toks.slice(0, -1).join(' ') + ' ____' + tail;
      LANGS[lang].units.forEach(x => String(x.sent || '').split(/\s+/).forEach(t => {
        const c = t.replace(/[。！？]/g, '');
        if (c && c !== answer && c.length <= 10) pool.push(c);
      }));
    } else if (lang === 'zh') {
      const chars = Array.from(raw.replace(/[。！？，、]/g, ''));
      if (chars.length < 3) return null;
      const i = chars.length - 1;
      answer = chars[i];
      const tail = /[。！？]$/.test(raw) ? raw.slice(-1) : '';
      shown = chars.slice(0, i).join('') + '___' + tail;
      LANGS[lang].units.forEach(x => Array.from(String(x.sent || '').replace(/[。！？，、]/g, '')).forEach(c => {
        if (c && c !== answer) pool.push(c);
      }));
    } else {
      const toks = raw.split(/\s+/).filter(Boolean);
      if (toks.length < 3) return null;
      const i = toks.length - 1;
      answer = toks[i].replace(/[.,!?]$/, '');
      shown = toks.slice(0, i).join(' ') + ' ____' + (toks[i].match(/[.,!?]$/) ? toks[i].slice(-1) : '');
      LANGS[lang].units.forEach(x => {
        String(x.sent || '').split(/\s+/).forEach(t => {
          const c = t.replace(/[.,!?]/g, '');
          if (c && c !== answer && c.length <= 10) pool.push(c);
        });
      });
    }
    const opts = shuffle(uniq(pool)).slice(0, 2);
    if (!opts.length) return null;
    return {
      type: 'fill', prompt: '✏️ 빈칸에 알맞은 말을 골라요', audio: raw, answer: answer,
      sent: shown, ko: s.ko, w: answer,
      opts: shuffle([answer].concat(opts)).map(v => ({ v: v, label: v }))
    };
  }
  function qAsm(s) {
    const toks = G.tokenize(SESSION.lang, s.s);
    if (toks.length < 2) return null;
    return {
      type: 'asm', prompt: '🧩 낱말 블록을 순서대로 놓아 문장을 만들어요',
      sent: s.s, ko: s.ko, tokens: shuffle(toks), answer: toks.join(' ')
    };
  }
  function qReview(it, kind) {
    const k = kind || (Math.random() < 0.5 ? 'mean' : 'word');
    if (k === 'mean') {
      const cands = uniq(LANGS[SESSION.lang].units.map(x => G.cleanKo(x.wordKo))).filter(v => v && v !== it.ko && /^[가-힣]{1,8}$/.test(v));
      const opts = shuffle([it.ko].concat(shuffle(cands).slice(0, 2))).map(v => ({ v: v, label: v }));
      return {
        type: 'mean', prompt: '🧠 복습 · 들려주는 낱말의 뜻을 골라요', audio: it.w, answer: it.ko, w: it.w, ko: it.ko, em: it.em || '', rev: it, opts: opts
      };
    }
    const cands = distrVals(x => x.word, it.w, 2);
    return {
      type: 'word', prompt: '🧠 복습 · 들려주는 낱말과 같은 것을 골라요', audio: it.w, answer: it.w, w: it.w, ko: it.ko, em: it.em || '', rev: it,
      opts: shuffle([it.w].concat(cands)).map(v => ({ v: v, label: v }))
    };
  }
  function reviewPool(n) {
    const k = kid(), lang = SESSION.lang;
    const due = G.dueItems(k, lang);
    let pool = [];
    due.wrong.forEach(w => pool.push({ w: w.w || w.answer, ko: w.ko || w.answer, em: w.em, kind: 'wrong', id: w.id }));
    due.learned.forEach(x => pool.push({ w: x.w, ko: x.ko, em: x.em, kind: 'learned', id: x.id }));
    G.learnedYesterday(k, lang).forEach(x => pool.push({ w: x.w, ko: x.ko, em: x.em, kind: 'learned', id: x.id }));
    const seen = {};
    pool = pool.filter(x => { if (!x.w || !x.ko || seen[x.w]) return false; seen[x.w] = 1; return true; });
    return shuffle(pool).slice(0, n);
  }
  function buildQuiz(u, band) {
    const lang = SESSION.lang;
    const words = G.wordPack(lang, u, band);
    const sents = G.sentencePack(lang, u, band === 'pre' ? 4 : 6);
    const total = band === 'pre' ? 12 : 16;
    const qs = [];
    const push = q => { if (q && qs.length < total) qs.push(q); };

    /* ⚡ 스피드 코스는 어제 배운 낱말 복습 챌린지를 먼저 푼다 */
    if (u.spd && u.day > 1) {
      const prev = G.speedDay(lang, u.day - 1);
      if (prev) {
        const pw = G.wordPack(lang, prev, band).filter(w => w.w && w.ko).slice(0, 2);
        pw.forEach((w, i) => push(i % 2 ? qWord(w) : qMean(w)));
      }
    }

    if (band === 'pre') {
      push(qPic(words[0]));
      push(qPic(words[1] || words[0]));
      push(qWord(words[2] || words[0]));
      push(qGlyph(u));
      push(qPic(words[3] || words[0]));
      push(qFill(sents[0]) || qMean(words[0]));
      push(qPic(words[4] || words[0]));
      push(qMean(words[5] || words[1] || words[0]));
    } else {
      push(qMean(words[0]));
      push(qGlyph(u));
      push(qWord(words[1] || words[0]));
      push(qFill(sents[0]));
      push(qAsm(sents[0]));
      push(qMean(words[2] || words[0]));
      push(qFill(sents[1] || sents[0]) || qWord(words[3] || words[0]));
      push(qAsm(sents[1] || sents[0]));
      push(qWord(words[4] || words[0]));
      push(qFill(sents[2] || sents[0]) || qMean(words[5] || words[0]));
      push(qAsm(sents[2] || sents[1] || sents[0]));
    }
    const rev = reviewPool(3);
    rev.forEach(it => push(qReview(it)));
    let guard = 0;
    while (qs.length < total && guard++ < 40) {
      const r = (Math.random() * 4) | 0;
      if (r === 0) push(qMean(words[(Math.random() * words.length) | 0]));
      else if (r === 1) push(qWord(words[(Math.random() * words.length) | 0]));
      else if (r === 2) push(qFill(sents[(Math.random() * sents.length) | 0]));
      else push(qPic(words[(Math.random() * words.length) | 0]));
    }
    return qs.slice(0, total);
  }
  function ensureQuiz() {
    const d = draft(), u = unit(), band = bandOf();
    if (!d.p3.qs || !d.p3.meta || d.p3.meta.unit !== u.id || d.p3.meta.band !== band || d.p3.meta.lang !== SESSION.lang) {
      d.p3.qs = buildQuiz(u, band);
      d.p3.meta = { unit: u.id, band: band, lang: SESSION.lang };
      d.p3.qi = 0; d.p3.correct = 0; d.p3.tries = 0;
      G.save();
    }
    return d.p3.qs;
  }

  /* ------------------------------------------------------------ 완료 판정 */
  function periodDone(n) {
    const d = draft(), b = bandOf();
    if (n === 1) {
      const warmOk = d.p1.warm.every(w => w.ok);
      return d.p1.w !== null && d.p1.m !== null && d.p1.wd !== null && d.p1.said && warmOk;
    }
    if (n === 2) {
      const needW = b === 'pre' ? 6 : 8;
      const needS = b === 'pre' ? 2 : 4;
      return d.p2.words.length >= needW && d.p2.sents.length >= needS && d.p2.book.length >= 4;
    }
    if (n === 3) {
      const qs = d.p3.qs || [];
      return d.p3.trace1 && d.p3.trace2 && (d.p3.qs ? d.p3.qi >= qs.length : false) && d.p3.mem;
    }
    return d.p4.rp.length >= 3;
  }
  function stageProgress() {
    const d = draft();
    if (d.p4.rp.length >= 3) return 4;
    if (periodDone(3)) return 3;
    if (periodDone(2)) return 2;
    return 1;
  }

  /* ------------------------------------------------------------ 화면 */
  function periodRail() {
    const names = ['아침 인사', '핵심 수업', '놀이', '발표'];
    const reach = stageProgress();
    return '<div class="period-rail">' + [1, 2, 3, 4].map(n => {
      const done = periodDone(n), on = SESSION.period === n;
      const locked = n > reach && n > 1;
      return '<button class="pr' + (on ? ' on' : '') + (done && !on ? ' done' : '') + '" data-act="period" data-n="' + n + '" type="button">' +
        '<span class="n">' + (done ? '✓' : n) + '</span>' + names[n - 1] + '</button>';
    }).join('') + '</div>';
  }
  function paintRailOnly() {
    const rail = document.querySelector('.period-rail');
    if (!rail) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = periodRail();
    if (tmp.firstChild) rail.replaceWith(tmp.firstChild);
  }

  function renderClass() {
    const L = LANGS[SESSION.lang], t = D.teachers[SESSION.lang], u = unit(), b = BANDS[bandOf()];
    const stepList = G.stepUnits(SESSION.lang);
    const idx = stepList.indexOf(u) + 1;
    const note = G.voiceNote(SESSION.lang);
    const meta = G.speedMeta(SESSION.lang);
    const where = u.spd && meta
      ? '⚡ 스피드 Day ' + u.day + ' / ' + meta.total + ' · ' + esc(u.title.replace(/^Day \d+ · /, ''))
      : esc(u.title) + ' · ' + idx + '/' + stepList.length + '단원';
    let inner = '';
    if (SESSION.period === 1) inner = period1HTML();
    else if (SESSION.period === 2) inner = period2HTML();
    else if (SESSION.period === 3) inner = period3HTML();
    else inner = period4HTML();
    return '' +
      '<div class="class-head">' +
        '<a class="back-btn" href="' + (u.spd ? '#/speed/' + SESSION.lang : '#/lobby') + '">← ' + (u.spd ? '스피드' : '로비') + '</a>' +
        '<div class="who"><b>' + flag(L.key) + ' ' + t.room + ' · ' + esc(t.name) + '</b><span>' + where + '</span></div>' +
        '<button class="pill" data-act="toggle-band" type="button">' + b.emoji + ' ' + b.name + '</button>' +
      '</div>' +
      periodRail() +
      G.soundBar() +
      (note ? '<p class="tiny muted" style="margin:-4px 2px 10px">ℹ️ ' + esc(note) + '</p>' : '') +
      inner;
  }

  function teacherBubble(text, ko) {
    return '<div class="teacher-line">' +
      '<span class="teacher-ava">' + G.teacherSVG(SESSION.lang) + '</span>' +
      '<div class="bubble">' +
        '<div class="tl">' + esc(text) + G.pronTag(text, SESSION.lang) + '</div>' +
        '<div class="tk">' + esc(ko) + '</div>' +
        '<div class="row">' +
          '<button class="btn sm soft" data-speak="bubble" data-text="' + esc(text) + '" type="button">🔊 선생님 말</button>' +
          '<button class="btn sm ghost" data-speak="bubble-slow" data-text="' + esc(text) + '" type="button">🐢 느리게</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------ 1교시 */
  function period1HTML() {
    const t = D.teachers[SESSION.lang], M = D.morning[SESSION.lang], d = draft();
    const W = D.weekdays[SESSION.lang];
    const wdNow = new Date().getDay();
    return teacherBubble(t.hello, t.helloKo) +
      '<div class="period-card">' +
        '<h2>🔔 1교시 · 아침 루틴</h2>' +
        '<p class="lead">인사 · 날씨 · 요일을 말하고, 어제 배운 낱말 2개로 몸을 풀어요.</p>' +
        '<div class="kicker" style="margin-top:10px">① 오늘 날씨</div>' +
        '<div class="pick-grid">' + M.weather.map((w, i) =>
          '<button class="pick' + (d.p1.w === i ? ' on' : '') + '" data-act="weather" data-i="' + i + '" type="button">' +
            '<span class="em">' + w.emoji + '</span><span><b>' + esc(w.text) + '</b>' + G.pronTag(w.text, SESSION.lang) + '<span>' + esc(w.kr) + '</span></span></button>').join('') + '</div>' +
        '<div class="kicker" style="margin-top:12px">② 오늘 기분</div>' +
        '<div class="pick-grid">' + M.mood.map((mo, i) =>
          '<button class="pick' + (d.p1.m === i ? ' on' : '') + '" data-act="mood" data-i="' + i + '" type="button">' +
            '<span class="em">' + mo.emoji + '</span><span><b>' + esc(mo.text) + '</b>' + G.pronTag(mo.text, SESSION.lang) + '<span>' + esc(mo.kr) + '</span></span></button>').join('') + '</div>' +
        '<div class="kicker" style="margin-top:12px">③ 오늘 요일</div>' +
        '<div class="weekday-grid">' + W.names.map((n, i) =>
          '<button class="wd' + (d.p1.wd === i ? ' on' : '') + (i === wdNow ? ' today' : '') + '" data-act="weekday" data-i="' + i + '" type="button">' +
            '<b>' + esc(W.ko[i]) + '</b><span>' + esc(n) + '</span>' + G.pronTag(n, SESSION.lang) + '</button>').join('') + '</div>' +
        '<div class="row" style="margin-top:14px">' +
          '<button class="btn primary wide" data-act="said-hello" type="button">🗣 따라 말했어요</button>' +
        '</div>' +
        '<div class="row" style="margin-top:8px">' +
          '<button class="btn ghost wide" data-act="say" data-kind="hello" type="button">🎤 오늘 인사 말해보기</button>' +
        '</div>' +
        '<div class="tiny muted" style="margin-top:4px">🎤 를 누르고 “' +
          (d.p1.w === null || d.p1.m === null || d.p1.wd === null ? '날씨 · 기분 · 요일' : '오늘 인사') + '”를 따라 말해요.</div>' +
        (periodDone(1) ? '<div class="row" style="margin-top:8px"><button class="btn good wide" data-act="period" data-n="2" type="button">2교시로 가기 →</button></div>' : '') +
        '<div id="warmBox">' + warmHTML() + '</div>' +
        numberWarmHTML() +
      '</div>';
  }

  /* ---------------- 🔢 1분 외국어 숫자 세기 (필수 아님 · 가볍게) ---------------- */
  const NUM_P = { answer: 'cnum-answer', next: 'cnum-next', say: 'cnum-say' };
  function ensureNum() {
    const d = draft(), band = bandOf();
    if (!d.p1.num) d.p1.num = { q: null, lang: '', band: '', ok: 0, state: '', picked: null };
    const nq = d.p1.num;
    if (!nq.q || nq.lang !== SESSION.lang || nq.band !== band) {
      nq.q = window.SONGLAB.question(SESSION.lang, band);
      nq.lang = SESSION.lang; nq.band = band; nq.state = ''; nq.picked = null;
      G.save();
    }
    return nq;
  }
  function numberWarmHTML() {
    const nq = ensureNum(), band = bandOf();
    const chips = window.SONGLAB.NUM_WORDS[SESSION.lang].map(w =>
      '<button class="wchip numchip" data-speak="numword" data-i="' + (w.n - 1) + '" type="button">' +
        '<b>' + w.n + '</b> ' + esc(w.w) + (w.sub ? ' <span class="tiny muted">' + esc(w.sub) + '</span>' : '') + G.pronTag(w.w, SESSION.lang) + '</button>').join('');
    return '<div class="kicker" style="margin-top:16px">⑤ 🔢 1분 외국어 숫자 세기</div>' +
      '<div class="tiny muted" style="margin-top:2px;word-break:keep-all">' +
        (band === 'pre' ? '그림을 세어 봐요' : '외국어로 셈해 봐요') + ' · 안 풀고 넘어가도 돼요 · 맞힌 문제 ' + (nq.ok || 0) + '개 · 숫자 카드를 누르면 그 나라 말로 읽어 줘요.</div>' +
      '<div id="numWarmBox">' + window.SONGLAB.numBoxHTML(nq.q, nq, NUM_P) + '</div>' +
      '<div class="num-chips">' + chips + '</div>';
  }
  function paintNumBox() {
    const box = document.getElementById('numWarmBox');
    const nq = ensureNum();
    if (box) box.innerHTML = window.SONGLAB.numBoxHTML(nq.q, nq, NUM_P);
    return nq;
  }

  function warmHTML() {
    const d = draft();
    if (!d.p1.warm.length) return '';
    return '<div class="kicker" style="margin-top:16px">④ 어제 배운 낱말 복습 워밍업</div>' +
      '<div class="tiny muted" style="margin-top:2px">어제 배운 말이 기억나는지 그림으로 확인해요.</div>' +
      d.p1.warm.map((w, wi) =>
        '<div class="warm-card' + (w.ok ? ' ok' : '') + '">' +
          '<div class="wc-head"><span class="wc-badge">' + (w.ok ? '✓' : (wi + 1)) + '</span>' +
            '<span class="wc-nm"><b>' + (w.from === 'y' ? '어제 배운 낱말' : '오늘 미리 만나는 낱말') + '</b><span>' + esc(w.ko) + '</span></span>' +
            '<button class="say-mini" data-act="say" data-kind="warm" data-i="' + wi + '" data-text="' + esc(w.w) + '" type="button" aria-label="' + esc(w.w) + ' 따라 말하기">🎤</button>' +
            '<button class="btn sm ghost" data-act="warm-say" data-i="' + wi + '" type="button">🔊</button></div>' +
          (w.ok
            ? '<div class="feedback ok">✓ 기억하고 있어요!</div>'
            : w.opts
              ? '<div class="opts cols2" style="margin-top:6px">' + w.opts.map((o, oi) =>
                  '<button class="opt' + (o.em && o.em.length > 2 ? ' pic' : '') + '" data-act="warm-answer" data-i="' + wi + '" data-o="' + oi + '" type="button">' +
                    '<span class="oem">' + o.em + '</span></button>').join('') + '</div>'
              : '<div class="row" style="margin-top:6px"><button class="btn sm soft" data-act="warm-ok" data-i="' + wi + '" type="button">듣고 따라 했어요 ✓</button></div>') +
        '</div>').join('');
  }

  /* ------------------------------------------------------------ 2교시 */
  function period2HTML() {
    const u = unit(), lang = SESSION.lang, band = bandOf(), d = draft();
    const words = wordsNow(), sents = sentsNow();
    const wantW = band === 'pre' ? 10 : 12;
    const needW = band === 'pre' ? 6 : 8;
    const needS = band === 'pre' ? 2 : 4;
    const book = G.makeUnitBook(lang, u);
    let body = '';

    if (band === 'pre') {
      body = '<div class="kicker" style="margin-top:10px">① 오늘의 그림 낱말 ' + words.length + '개 · 눌러서 들어요</div>' +
        '<div class="tiny muted" style="margin-top:2px">🔊 는 듣기 · 🎤 는 따라 말하기</div>' +
        '<div class="pic-cards">' + words.map((w, i) =>
          '<div class="pc-wrap">' +
            '<button class="pic-card' + (d.p2.words.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="word" data-i="' + i + '" type="button">' +
              '<span class="em">' + (w.emoji || '🔊') + '</span><b>' + esc(w.w) + '</b>' + G.pronTag(w.w, lang) + '<span>' + esc(w.ko) + '</span></button>' +
            '<button class="say-mini" data-act="say" data-kind="word" data-i="' + i + '" data-text="' + esc(w.w) + '" type="button" aria-label="' + esc(w.w) + ' 따라 말하기">🎤 따라 말하기</button>' +
          '</div>').join('') + '</div>';
    } else {
      body = '<div class="kicker" style="margin-top:10px">① 오늘의 낱말 ' + words.length + '개 · 눌러서 들어요 (같은 주제 낱말도 함께)</div>' +
        '<div class="tiny muted" style="margin-top:2px">🔊 는 듣기 · 🎤 는 따라 말하기</div>' +
        '<div class="chips" style="margin-top:6px">' + words.map((w, i) =>
          '<span class="chip-say">' +
            '<button class="wchip' + (d.p2.words.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="word" data-i="' + i + '" type="button">' +
              (w.emoji ? w.emoji + ' ' : '') + esc(w.w) + ' <span class="tiny muted">· ' + esc(w.ko) + '</span>' + G.pronTag(w.w, lang) + '</button>' +
            '<button class="say-mini" data-act="say" data-kind="word" data-i="' + i + '" data-text="' + esc(w.w) + '" type="button" aria-label="' + esc(w.w) + ' 따라 말하기">🎤</button>' +
          '</span>').join('') + '</div>';
    }

    body += '<div class="kicker" style="margin-top:12px">② 오늘의 문장 ' + Math.min(sents.length, band === 'pre' ? 4 : 6) + '개 · 따라 말해요</div>' +
      sents.slice(0, band === 'pre' ? 4 : 6).map((s, i) =>
        '<div class="sentence">' +
          '<div class="s">' + esc(s.s) + '</div>' + G.pronTag(s.s, lang) + '<div class="k">' + esc(s.ko) + '</div>' +
          '<div class="row">' +
            '<button class="btn sm soft' + (d.p2.sents.indexOf(i) >= 0 ? ' on' : '') + '" data-speak="sent" data-i="' + i + '" type="button">🔊 문장 듣기</button>' +
            '<button class="btn sm ghost" data-speak="sent-slow" data-i="' + i + '" type="button">🐢 느리게</button>' +
            '<button class="btn sm ghost" data-act="say" data-kind="sent" data-i="' + i + '" data-text="' + esc(s.s) + '" type="button">🎤 말해보기</button>' +
          '</div>' +
        '</div>').join('');

    body += '<div class="kicker" style="margin-top:16px">③ 오늘의 미니 그림책 · 4컷</div>' +
      '<div class="tiny muted" style="margin-top:2px">한 줄씩 듣고 따라 읽어요. 모두 읽으면 2교시 완료!</div>' +
      '<div class="mini-book">' + book.panels.map((p, i) => {
        const heard = d.p2.book.indexOf(i) >= 0;
        return '<div class="mini-page' + (heard ? ' heard' : '') + (i === 0 ? ' first' : '') + '">' +
          '<span class="mp-em">' + p.em + '</span>' +
          '<div class="mp-txt"><b>' + esc(p.s) + '</b>' + G.pronTag(p.s, lang) + '<span>' + esc(p.ko) + '</span></div>' +
          '<div class="mp-act">' +
            '<button class="btn sm soft" data-speak="bookline" data-i="' + i + '" type="button">🔊</button>' +
            '<button class="btn sm ghost" data-speak="bookline" data-i="' + i + '" data-slow="1" type="button">🐢</button>' +
            '<button class="say-mini" data-act="say" data-kind="book" data-i="' + i + '" data-text="' + esc(p.s) + '" type="button" aria-label="이 줄 따라 말하기">🎤</button>' +
            '<button class="btn sm ' + (heard ? 'good' : '') + '" data-act="bookline-ok" data-i="' + i + '" type="button">' + (heard ? '✓' : '따라 읽기') + '</button>' +
          '</div></div>';
      }).join('') + '</div>';

    const ok = periodDone(2);
    return teacherBubble(lessonWord(SESSION.lang, u), '오늘은 ‘' + G.cleanKo(u.wordKo) + '’' + G.josaSuf(G.cleanKo(u.wordKo), '을', '를') + ' 배워요.') +
      '<div class="period-card">' +
        '<h2>📖 2교시 · 핵심 수업</h2>' +
        '<p class="lead">' + esc(u.title) + ' · ' + BANDS[band].emoji + ' ' + BANDS[band].name + ' 분량 (' + (band === 'pre' ? '낱말 10 · 문장 4 · 그림책 4컷' : '낱말 12 · 문장 6 · 그림책 4컷') + ')</p>' +
        '<div class="big-glyph">' +
          '<div class="g" style="' + (lang === 'zh' ? 'font-size:clamp(26px,9vw,52px)' : '') + '">' + esc(u.glyph) + '</div>' +
          '<div class="w">' + esc(u.word) + ' <span class="k">· ' + esc(G.cleanKo(u.wordKo)) + '</span></div>' +
          G.pronTag(u.word, lang) +
        '</div>' +
        '<div class="row">' +
          '<button class="btn primary" data-speak="word" data-i="0" type="button">🔊 대표 낱말</button>' +
          '<button class="btn" data-speak="word-slow" data-i="0" type="button">🐢 느리게</button>' +
          '<button class="btn" data-act="say" data-kind="glyph" data-text="' + esc(u.word) + '" type="button">🎤 말해보기</button>' +
        '</div>' +
        body +
        teachPanel(u) +
        (ok
          ? '<div class="row" style="margin-top:12px"><button class="btn good wide" data-act="period" data-n="3" type="button">3교시로 가기 →</button></div>'
          : '<p class="tiny" style="margin-top:10px;color:#8A6A3A;font-weight:800">낱말 ' + d.p2.words.length + '/' + needW + ' · 문장 ' + d.p2.sents.length + '/' + needS + ' · 그림책 ' + d.p2.book.length + '/4 — 다 들으면 2교시 완료!</p>') +
      '</div>';
  }
  function lessonWord(lang, u) {
    if (lang === 'ja') return 'きょうは「' + u.word + '」を いっしょに べんきょうしましょう！';
    if (lang === 'zh') return '今天我们一起学「' + u.word + '」。';
    return 'Let us learn “' + u.word + '” together!';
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
      const rowIdx = D.kanaRows.findIndex(row => row.indexOf(G.traceText(u)) >= 0);
      if (rowIdx < 0) return '<div class="tone-card"><div class="kicker">오늘은 회화 단원</div><p class="tiny muted">문장을 통째로 듣고 따라 말해요. 글자는 파닉스·음가 탭의 50음도에서 만나요.</p></div>';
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
      '<p class="tiny" style="margin-top:4px;color:var(--ink-soft)">‘' + esc(G.traceText(u)) + '’ 소리를 먼저 듣고, 낱말 속에서 다시 찾아봐요. 소리 합치기는 🔤 파닉스 탭에서!</p></div>';
  }

  /* ------------------------------------------------------------ 3교시 */
  function period3HTML() {
    const u = unit(), d = draft(), band = bandOf();
    const tt = traceTargets(u);
    return teacherBubble(D.teachers[SESSION.lang].cheer, band === 'pre' ? '손가락으로 따라 쓰고, 그림을 찾아봐요.' : '따라 쓰고, 문장 블록도 맞춰 봐요.') +
      '<div class="period-card">' +
        '<h2>🎨 3교시 · 놀이·연습</h2>' +
        '<p class="lead">① 따라쓰기 → ② 퀴즈 ' + (d.p3.qs ? d.p3.qs.length : (band === 'pre' ? 12 : 16)) + '문제 → ③ 카드 짝 맞추기</p>' +
        '<div class="kicker" style="margin-top:10px">① 따라 쓰기 · ' + esc(tt[0]) + ' / ' + esc(tt[1]) + '</div>' +
        '<div class="trace-grid">' +
          '<div class="trace-wrap"><span class="hint-line">' + esc(tt[0]) + '</span><canvas id="traceBase1"></canvas><canvas id="traceInk1"></canvas></div>' +
          '<div class="trace-wrap"><span class="hint-line">' + esc(tt[1]) + '</span><canvas id="traceBase2"></canvas><canvas id="traceInk2"></canvas></div>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:8px">' +
          '<button class="btn sm" data-act="clearInk" type="button">🧽 지우개</button>' +
          '<span class="tiny" id="traceState">' + (d.p3.trace1 && d.p3.trace2 ? '✓ 잘 썼어요' : '점선을 손가락으로 따라 써 보세요') + '</span>' +
        '</div>' +
        '<div id="quizBox">' + quizBoxHTML() + '</div>' +
        memoryHTML() +
      '</div>';
  }

  function quizBoxHTML() {
    const d = draft();
    ensureQuiz();
    const total = d.p3.qs.length;
    if (d.p3.qi >= total) {
      return '<div class="feedback ok" style="margin-top:14px">🎉 ' + total + '문제 모두 맞혔어요!</div>' +
        (d.p3.mem
          ? '<div class="row" style="margin-top:8px"><button class="btn good wide" data-act="period" data-n="4" type="button">4교시로 가기 →</button></div>'
          : '<p class="tiny muted" style="margin-top:4px">아래 카드 짝 맞추기까지 하면 3교시 완료!</p>');
    }
    const st = d.p3.qs[d.p3.qi];
    if (!st) return '';
    const head = '<div class="kicker" style="margin-top:14px">② 퀴즈 ' + (d.p3.qi + 1) + ' / ' + total + ' 문제 · 맞힌 ' + d.p3.correct + '</div>' +
      '<div class="quiz-q">' + st.prompt + (st.rev ? ' <span class="pill">복습</span>' : '') + '</div>';

    if (st.type === 'asm') {
      const toks = st.tokens;
      return head +
        '<div class="asm-ko">' + esc(st.ko) + '</div>' +
        '<div class="asm-line">' + (SESSION.asm.length ? SESSION.asm.map((t, i) =>
          '<button class="asm-tok" data-act="asm-remove" data-i="' + i + '" type="button">' + esc(t) + '</button>').join('')
          : '<span class="asm-ph">낱말 블록을 차례로 눌러 문장을 만들어요</span>') + '</div>' +
        '<div class="asm-pool">' + toks.map((t, i) => {
          const used = SESSION.asm.filter(x => x === t).length, tot = toks.filter(x => x === t).length;
          const off = used >= tot;
          return '<button class="asm-tok' + (off ? ' used' : '') + '" data-act="asm-add" data-i="' + i + '" type="button">' + esc(t) + '</button>';
        }).join('') + '</div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="btn sm" data-act="asm-clear" type="button">지우기</button>' +
          '<button class="btn primary" data-act="asm-check" type="button">확인</button>' +
          '<button class="btn sm ghost" data-speak="step" type="button">🔊 듣기</button>' +
        '</div>' +
        '<div class="feedback ' + (SESSION.fbClass || '') + '">' + esc(SESSION.fb || '') + '</div>';
    }

    const extra = st.type === 'fill' ? '<div class="fill-sent">' + esc(st.sent) + '</div><div class="tiny muted">' + esc(st.ko) + '</div>' : '';
    return head +
      '<div class="row" style="margin-top:6px"><button class="btn sm soft" data-speak="quiz" type="button">🔊 다시 듣기</button>' +
        '<button class="btn sm ghost" data-speak="quiz-slow" type="button">🐢 느리게</button></div>' +
      extra +
      '<div class="opts' + (st.type === 'pic' ? ' pics' : '') + (st.big ? ' cols3' : '') + '">' + st.opts.map((o, i) =>
        '<button class="opt' + (o.emoji && !o.big ? ' pic' : '') + '" data-act="answer" data-i="' + i + '" type="button" aria-label="' + esc(o.label || o.v) + '">' +
          (o.emoji ? '<span class="oem">' + o.emoji + '</span>' : '') +
          (o.big ? '<span class="obig">' + esc(o.v) + '</span>' : (o.emoji ? '<span class="olabel">' + esc(o.label || '') + '</span>' : '<span>' + esc(o.v) + '</span>')) +
        '</button>').join('') + '</div>' +
      '<div class="feedback ' + (SESSION.fbClass || '') + '">' + esc(SESSION.fb || '') + '</div>';
  }
  function refreshQuiz() {
    const box = document.getElementById('quizBox');
    if (box) box.innerHTML = quizBoxHTML();
    paintRailOnly();
  }

  /* ---------------- 카드 짝 맞추기 ---------------- */
  function ensureMem() {
    const d = draft(), band = bandOf(), u = unit();
    const words = G.wordPack(SESSION.lang, u, band).slice(0, 4);
    const sig = SESSION.lang + u.id + band;
    if (!SESSION.mem || SESSION.mem.sig !== sig) {
      const cards = [];
      words.forEach((w, i) => {
        cards.push({ k: i, face: 'em', txt: w.emoji || '📝', done: false, up: false });
        cards.push({ k: i, face: 'word', txt: w.w, done: false, up: false });
      });
      SESSION.mem = { sig: sig, cards: shuffle(cards), open: [], lock: false, matched: d.p3.mem ? 4 : 0 };
      if (d.p3.mem) SESSION.mem.cards.forEach(c => { c.done = true; });
    }
    return SESSION.mem;
  }
  function memoryHTML() {
    const d = draft(), m = ensureMem();
    return '<div class="kicker" id="memKicker" style="margin-top:16px">③ 카드 짝 맞추기 <span class="tiny muted">· ' + m.matched + '/4 짝</span></div>' +
      '<div id="memGrid" class="mem-grid">' + memCardsHTML() + '</div>' +
      (d.p3.mem ? '<div class="feedback ok">✓ 짝을 모두 맞췄어요!</div>' : '<div class="tiny muted">그림 카드와 낱말 카드를 짝지어요.</div>');
  }
  function memCardsHTML() {
    const m = ensureMem();
    return m.cards.map((c, i) =>
      '<button class="mem-card' + (c.up || c.done ? ' up' : '') + (c.done ? ' done' : '') + (c.face === 'word' ? ' word' : '') + '" data-act="mem" data-i="' + i + '" type="button">' +
        '<span>' + (c.up || c.done ? esc(c.txt) : '❓') + '</span></button>').join('');
  }
  function paintMem() {
    const grid = document.getElementById('memGrid');
    if (grid) grid.innerHTML = memCardsHTML();
    const d = draft(), m = SESSION.mem;
    const kicker = document.getElementById('memKicker');
    if (kicker) kicker.innerHTML = '③ 카드 짝 맞추기 <span class="tiny muted">· ' + m.matched + '/4 짝</span>';
    if (m.matched >= 4) {
      const note = grid && grid.nextElementSibling;
      if (note) note.outerHTML = '<div class="feedback ok">✓ 짝을 모두 맞췄어요!</div>';
      paintRailOnly();
      refreshQuiz();
    }
  }
  function memTap(i) {
    const m = ensureMem(), c = m.cards[i];
    if (!c || m.lock || c.done || c.up) return;
    c.up = true;
    m.open.push(i);
    G.chimeSoft();
    if (m.open.length === 2) {
      const [a, b] = m.open;
      const ca = m.cards[a], cb = m.cards[b];
      if (ca.k === cb.k && ca.face !== cb.face) {
        ca.done = cb.done = true;
        m.matched++;
        m.open = [];
        G.chimeGood();
        if (m.matched >= 4) { draft().p3.mem = true; G.save(); G.toast('짝 맞추기 완료!'); }
        paintMem();
      } else {
        m.lock = true;
        paintMem();
        setTimeout(() => {
          ca.up = cb.up = false;
          m.open = []; m.lock = false;
          paintMem();
        }, 760);
      }
      return;
    }
    paintMem();
  }

  /* ---------------- 따라쓰기 ---------------- */
  function initTrace(base, ink, text, onDone) {
    if (!base || !ink) return;
    const wrap = base.parentElement;
    const w = Math.max(160, (wrap && wrap.clientWidth) || 260);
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

    const txt = String(text || 'A');
    let size = w * 0.66;
    if (txt.length === 2) size = w * 0.5;
    if (txt.length > 2) size = w * (txt.length > 6 ? 0.26 : 0.36);
    bctx.font = '900 ' + Math.round(size) + 'px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';
    bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
    bctx.fillStyle = 'rgba(90,74,56,.17)';
    bctx.fillText(txt, w / 2, w / 2 + size * 0.02);

    let drawing = false, lx = 0, ly = 0, inkLen = 0, fired = false;
    const pos = e => {
      const r = ink.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      return { x: (p.clientX - r.left) * (w / r.width), y: (p.clientY - r.top) * (w / r.height) };
    };
    const down = e => { e.preventDefault(); drawing = true; const p = pos(e); lx = p.x; ly = p.y; ictx.fillStyle = '#3C6FB0'; ictx.beginPath(); ictx.arc(p.x, p.y, Math.max(3, w * 0.014), 0, Math.PI * 2); ictx.fill(); };
    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      ictx.strokeStyle = '#3C6FB0'; ictx.lineWidth = Math.max(5, w * 0.026); ictx.lineCap = 'round'; ictx.lineJoin = 'round';
      ictx.beginPath(); ictx.moveTo(lx, ly); ictx.lineTo(p.x, p.y); ictx.stroke();
      inkLen += Math.hypot(p.x - lx, p.y - ly);
      lx = p.x; ly = p.y;
      if (inkLen > 70 && !fired) { fired = true; if (onDone) onDone(); }
    };
    const up = () => { drawing = false; };
    ink.addEventListener('pointerdown', down);
    ink.addEventListener('pointermove', move);
    ink.addEventListener('pointerup', up);
    ink.addEventListener('pointerleave', up);
    ink.addEventListener('pointercancel', up);
    ink.__clear = () => { ictx.clearRect(0, 0, w, w); inkLen = 0; fired = false; };
    ink.__text = txt;
  }
  function clearTrace(id) {
    const ink = document.getElementById(id);
    if (ink && ink.__clear) ink.__clear();
  }
  function setupTrace() {
    const u = unit(), d = draft();
    const tt = traceTargets(u);
    initTrace(document.getElementById('traceBase1'), document.getElementById('traceInk1'), tt[0], () => {
      if (!draft().p3.trace1) { draft().p3.trace1 = true; G.save(); traceNote(); paintRailOnly(); }
    });
    initTrace(document.getElementById('traceBase2'), document.getElementById('traceInk2'), tt[1], () => {
      if (!draft().p3.trace2) { draft().p3.trace2 = true; G.save(); traceNote(); paintRailOnly(); }
    });
  }
  function traceNote() {
    const el = document.getElementById('traceState');
    if (!el) return;
    const d = draft();
    if (d.p3.trace1 && d.p3.trace2) {
      el.textContent = '✓ 잘 썼어요';
      el.style.color = '#2F6B48';
      el.style.fontWeight = '900';
      refreshQuiz();
    } else {
      el.textContent = (d.p3.trace1 ? '첫 칸 ✓ · ' : '') + (d.p3.trace2 ? '둘째 칸 ✓' : '점선을 손가락으로 따라 써 보세요');
    }
  }

  /* ------------------------------------------------------------ 4교시 */
  function roleplayData() {
    const u = unit(), lang = SESSION.lang;
    const words = wordsNow();
    const sents = sentsNow(6);
    const s0 = sents[0].s, s1 = (sents[1] || sents[0]).s;
    const w0 = words[0], w1 = words[1] || words[0];
    if (lang === 'ja') {
      return [
        { q: 'これは なんですか。', qko: '이것은 무엇인가요?', opts: [
          { t: w0.w + ' です。', ko: w0.ko + ' 예요.', ok: true },
          { t: w1.w + ' です。', ko: w1.ko + ' 예요.', ok: false },
          { t: 'わかりません。', ko: '모르겠어요.', ok: false }
        ] },
        { q: 'そうですね。' + w0.w + ' が すきですか。', qko: '맞아요. ' + w0.ko + '를 좋아하나요?', opts: [
          { t: 'はい、すきです。', ko: '네, 좋아해요.', ok: true },
          { t: 'いいえ、すきじゃないです。', ko: '아니요, 좋아하지 않아요.', ok: true }
        ] },
        { q: 'とても いいですね。「' + s1 + '」と いってみましょう。', qko: '아주 좋아요. 이 문장을 말해 봐요.', stt: s1 },
        { q: 'では、いってみましょう。「' + s0 + '」', qko: '그럼 말해 봐요.', stt: s0 }
      ];
    }
    if (lang === 'zh') {
      const c0 = G.zhWord(u);
      const c1 = /[\u4E00-\u9FFF]/.test(w1.w) ? w1.w : c0;
      return [
        { q: '这是什么？', qko: '이것은 무엇이에요?', opts: [
          { t: '这是' + c0 + '。', ko: '이것은 ' + w0.ko + '예요.', ok: true },
          { t: '这是' + c1 + '。', ko: '이것은 ' + w1.ko + '예요.', ok: false },
          { t: '我不知道。', ko: '모르겠어요.', ok: false }
        ] },
        { q: '很好！你喜欢' + c0 + '吗？', qko: '좋아요! ' + w0.ko + '를 좋아해요?', opts: [
          { t: '喜欢！', ko: '좋아해요!', ok: true },
          { t: '不喜欢。', ko: '좋아하지 않아요.', ok: true }
        ] },
        { q: '请跟我说：' + s1, qko: '따라 말해 봐요.', stt: s1 },
        { q: '请跟我说：' + s0, qko: '따라 말해 봐요.', stt: s0 }
      ];
    }
    return [
      { q: 'Hello! Look at this. What is it?', qko: '안녕! 이걸 봐. 이게 뭐지?', opts: [
        { t: 'It is ' + G.aW(w0.w) + '.', ko: w0.ko + '예요.', ok: true },
        { t: 'It is ' + G.aW(w1.w) + '.', ko: w1.ko + '예요.', ok: false },
        { t: 'I do not know.', ko: '모르겠어요.', ok: false }
      ] },
      { q: 'Good! Do you like the ' + w0.w + '?', qko: '좋아! ' + w0.ko + '를 좋아하니?', opts: [
        { t: 'Yes, I do!', ko: '응, 좋아해!', ok: true },
        { t: 'No, I do not.', ko: '아니, 별로야.', ok: true }
      ] },
      { q: 'Great job! Now say: “' + s1 + '”', qko: '잘했어! 이제 이렇게 말해 봐.', stt: s1 },
      { q: 'One more. Say: “' + s0 + '”', qko: '한 번 더. 이렇게 말해 봐.', stt: s0 }
    ];
  }

  function period4HTML() {
    const u = unit(), t = D.teachers[SESSION.lang], band = bandOf(), d = draft();
    const rp = roleplayData();
    const doneN = d.p4.rp.length;
    const words = wordsNow();
    const mission = G.missionFor(SESSION.lang, u);
    const turnHtml = rp.map((turn, i) => {
      if (i > doneN) return '';
      const picked = d.p4.rp[i];
      let body = '<div class="rp-turn">' +
        '<div class="rp-q"><span class="rp-ava">' + G.teacherSVG(SESSION.lang) + '</span><div><b>' + esc(turn.q) + '</b>' + G.pronTag(turn.q, SESSION.lang) + '<span>' + esc(turn.qko) + '</span></div>' +
          '<button class="btn sm ghost" data-act="rp-say" data-i="' + i + '" type="button">🔊</button></div>';
      if (picked) {
        body += '<div class="rp-a"><b>' + esc(picked.t) + '</b><span>' + esc(picked.ko || '') + '</span>' + (picked.stars ? '<em class="stars">' + '⭐'.repeat(picked.stars) + '</em>' : '') + '</div>';
        if (i === 2 && picked.pct) body += '<div class="tiny muted">일치율 ' + picked.pct + '% · ' + esc(picked.fb || '') + '</div>';
      } else if (turn.opts) {
        body += '<div class="rp-opts">' + turn.opts.map((o, oi) =>
          '<button class="rp-opt" data-act="rp-pick" data-i="' + i + '" data-o="' + oi + '" type="button"><b>' + esc(o.t) + '</b><span>' + esc(o.ko) + '</span></button>').join('') + '</div>';
      } else {
        body += '<div class="speaking">' +
          '<button class="mic-btn" data-act="rp-mic" type="button" aria-label="마이크로 말하기">🎤</button>' +
          '<div class="tiny muted" id="micNote">마이크를 누르고 “' + esc(turn.stt) + '”라고 말해 보세요</div>' +
          '<div class="transcript" id="transcript">…</div>' +
          '<div class="stars-box" id="starsBox"></div>' +
          '<button class="btn sm ghost" data-act="rp-skip" type="button">마이크가 안 되면 · 직접 따라 말했어요</button>' +
        '</div>';
      }
      return body + '</div>';
    }).join('');

    const ready = doneN >= 3;
    return teacherBubble(t.praise, '이제 선생님과 실전 대화를 해 볼까요?') +
      '<div class="period-card">' +
        '<h2>🎤 4교시 · 발표 &amp; 롤플레이</h2>' +
        '<p class="lead">선생님과 ' + rp.length + '턴 대화를 하고, 마이크로 발음을 확인해요. 마이크가 없어도 괜찮아요.</p>' +
        (band === 'pre'
          ? '<div class="chips" style="margin-top:8px">' + words.map((w, i) =>
              '<button class="wchip" data-speak="word" data-i="' + i + '" type="button">' + (w.emoji || '🔊') + ' ' + esc(w.w) + '</button>').join('') + '</div>'
          : '') +
        '<div class="roleplay">' + turnHtml + '</div>' +
        (ready
          ? '<div class="mission-note"><div class="kicker">🏠 오늘 집에서 써먹는 한 문장</div><div class="mn-say">' + esc(mission.say) + '</div>' +
              '<div class="tiny muted">' + esc(mission.text) + '</div>' +
              '<button class="btn sm soft" data-act="mission4" type="button">🔊 듣기</button></div>' +
            '<div class="row" style="margin-top:12px"><button class="btn good wide" data-act="said" type="button">하원 도장 받기 + 🪙 ' + COIN + '코인</button></div>'
          : '<p class="tiny" style="margin-top:8px;color:#8A6A3A;font-weight:800">대화 ' + doneN + ' / ' + rp.length + '턴 — 3턴을 마치면 도장을 받을 수 있어요.</p>') +
        '<p class="tiny muted" style="margin-top:8px">마치면 ' + flag(SESSION.lang) + ' 여권에 도장이 쾅! 오늘의 도장과 <b>아빠에게 ' + COIN + '코인</b>을 받아요.</p>' +
        songHTML() +
      '</div>';
  }

  /* ---------------- 🎵 하원 동요 시간 (Sing Along) ---------------- */
  function songState() {
    if (!SESSION.song) SESSION.song = { id: null, playing: false, idx: -1, blank: null };
    const s = SESSION.song;
    const list = window.SONGLAB.listOf(SESSION.lang);
    const cur = s.id ? window.SONGLAB.byId(s.id) : null;
    if (!cur || cur.lang !== SESSION.lang) {
      const today = window.SONGLAB.todayId(SESSION.lang);
      s.id = today || (list[0] && list[0].id) || null;
      s.playing = false; s.idx = -1; s.blank = null;
    }
    return s;
  }
  function ensureBlank() {
    const s = songState();
    if (!s.blank || s.blank.song !== s.id) s.blank = window.SONGLAB.makeBlank(SESSION.lang, window.SONGLAB.byId(s.id));
    return s.blank;
  }
  function songHTML() {
    const s = songState(), song = window.SONGLAB.byId(s.id);
    if (!song) return '';
    const elem = bandOf() === 'elem';
    return '<div class="song-wrap">' +
      '<div class="kicker" style="margin-top:16px">🎵 하원 동요 시간 · Sing Along</div>' +
      '<div class="tiny muted" style="margin-top:2px">오늘의 하원 동요를 한 줄씩 따라 불러요. 노래로 오늘 수업을 신나게 마무리!</div>' +
      window.SONGLAB.chipsHTML(SESSION.lang, s.id, 'csong-pick') +
      window.SONGLAB.songCardHTML(song, s, { box: 'songCard', line: 'csong-line', play: 'csong-play', stop: 'csong-stop' }) +
      (elem
        ? '<div class="kicker" style="margin-top:14px">✏️ 가사 빈칸 채우기 <span class="tiny muted">· 초등반 보너스</span></div>' +
          window.SONGLAB.blankHTML(ensureBlank(), { blank: 'csong-blank', blankNext: 'csong-blank-next' })
        : '<p class="tiny muted" style="margin-top:8px">가사 빈칸 채우기는 ' + BANDS.elem.emoji + ' 초등반에서 열려요.</p>') +
    '</div>';
  }
  function paintSong() {
    const s = SESSION && SESSION.song;
    const card = document.getElementById('songCard');
    if (!s || !card) return;
    const lines = card.querySelectorAll('.song-line');
    Array.prototype.forEach.call(lines, (el, i) => {
      el.classList.toggle('on', s.idx >= 0 && i === s.idx);
      el.classList.toggle('sung', s.idx >= 0 && i < s.idx);
    });
    const main = card.querySelector('.song-ctrl .btn');
    if (main) {
      main.textContent = s.playing ? '⏹ 멈춤' : '▶ 같이 부르기';
      main.dataset.act = s.playing ? 'csong-stop' : 'csong-play';
    }
  }
  function songPlay(from) {
    const s = songState();
    if (!window.SONGLAB.byId(s.id)) return;
    s.playing = true;
    s.idx = Math.max(0, from || 0);
    playSongLine();
  }
  let SONG_SEQ = 0;
  function playSongLine() {
    const s = SESSION && SESSION.song;
    const song = s ? window.SONGLAB.byId(s.id) : null;
    if (!s || !song) return;
    if (s.idx >= song.lines.length) {
      s.playing = false; s.idx = -1;
      paintSong();
      G.chimeStamp();
      G.toast('한 곡 다 불렀어요! 🎵');
      return;
    }
    paintSong();
    const line = song.lines[s.idx];
    const my = ++SONG_SEQ;
    let moved = false;
    const next = () => {
      if (moved || !s.playing || s.tok !== my) return;
      moved = true;
      s.idx++;
      setTimeout(() => { if (s.playing) playSongLine(); }, 240);
    };
    s.tok = my;
    const okSpeech = G.speak(line.t, SESSION.lang, { rate: 0.9, onend: next });
    if (!okSpeech) { s.playing = false; s.idx = -1; paintSong(); return; }
    /* 음성 onend가 안 오는 브라우저에서도 한 줄씩 넘어가게 */
    setTimeout(next, 1500 + String(line.t).length * 110);
  }
  function stopSong() {
    if (!SESSION || !SESSION.song) return;
    SESSION.song.playing = false;
    SESSION.song.idx = -1;
    G.stopSpeak();
    paintSong();
  }

  function rpPick(turnIdx, optIdx) {
    const rp = roleplayData();
    const turn = rp[turnIdx], o = turn && turn.opts ? turn.opts[optIdx] : null;
    if (!o) return;
    const d = draft();
    if (d.p4.rp[turnIdx]) return;
    d.p4.rp[turnIdx] = { t: o.t, ko: o.ko, ok: !!o.ok };
    G.save();
    G.speak(turn.opts[optIdx].t, SESSION.lang, { rate: 0.95 });
    if (o.ok) G.chimeGood(); else G.chimeSoft();
    repaint({ keepScroll: true });
  }

  function startMic(target) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micNote = document.getElementById('micNote');
    const tr = document.getElementById('transcript');
    const starsBox = document.getElementById('starsBox');
    const btn = document.querySelector('[data-act="rp-mic"]');
    if (!SR) {
      if (micNote) micNote.textContent = '이 브라우저는 마이크 인식이 없어요. 아래 ‘직접 따라 말했어요’를 눌러 주세요.';
      return;
    }
    try {
      if (REC) { try { REC.abort(); } catch (e) { /* noop */ } }
      REC = new SR();
      REC.lang = speechLang();
      REC.interimResults = true;
      REC.maxAlternatives = 1;
      if (btn) btn.classList.add('listening');
      if (micNote) micNote.textContent = '듣고 있어요… 크게 말해 보세요!';
      if (starsBox) starsBox.innerHTML = '';
      REC.onresult = ev => {
        let text = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) text += ev.results[i][0].transcript;
        if (tr) tr.textContent = text || '…';
        if (String(text).replace(/[\s.,!?~]/g, '').length >= 1) {
          if (btn) btn.classList.remove('listening');
          try { REC.stop(); } catch (e) { /* noop */ }
          judgeSpeech(text, target);
        }
      };
      REC.onerror = ev => {
        if (btn) btn.classList.remove('listening');
        if (micNote) micNote.textContent = ev.error === 'not-allowed' ? '마이크 권한이 꺼져 있어요. ‘직접 따라 말했어요’로 완료해요.'
          : '잘 안 들렸어요. 다시 누르거나 ‘직접 따라 말했어요’를 눌러요.';
        if (starsBox) starsBox.innerHTML = '<span class="tiny muted">마이크를 쓸 수 없어 폴백으로 진행해요.</span>';
      };
      REC.onend = () => { if (btn) btn.classList.remove('listening'); };
      REC.start();
    } catch (e) {
      if (btn) btn.classList.remove('listening');
      if (micNote) micNote.textContent = '마이크를 열 수 없어요. ‘직접 따라 말했어요’로 완료해요.';
    }
  }

  function judgeSpeech(spoken, target) {
    const lang = SESSION.lang;
    const ratio = G.similarity(target, spoken, lang);
    const stars = ratio >= 0.72 ? 3 : ratio >= 0.4 ? 2 : 1;
    const pct = Math.round(ratio * 100);
    const fb = stars === 3 ? '발음이 아주 좋아요! 선생님이 박수! 👏' : stars === 2 ? '잘했어요! 조금만 더 또박또박 말해 봐요.' : '들었어요! 한 번 더 천천히 말해 볼까요?';
    const box = document.getElementById('starsBox');
    if (box) box.innerHTML = '<div class="stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><div class="tiny">일치율 ' + pct + '% · ' + fb + '</div>';
    const rp = roleplayData();
    const target0 = rp[2].stt;
    pushTurn({ t: spoken || target0, ko: '내가 말한 문장', ok: true, stars: stars, pct: pct, fb: fb });
  }

  function pushTurn(turn) {
    const d = draft();
    if (d.p4.rp.length < 3) d.p4.rp[2] = turn;
    d.p4.stars = Math.max(d.p4.stars || 0, turn.stars || 0);
    G.save();
    G.chimeStamp();
    repaint({ keepScroll: true });
  }

  /* ------------------------------------------------------------ 마무리 */
  function finishLesson() {
    const k = kid(), lang = SESSION.lang, u = unit();
    const dn = G.doneList(k, lang);
    if (dn.indexOf(u.id) < 0) dn.push(u.id);
    let fresh = false;
    if (!G.stampsToday(k, lang)) {
      k.stamps.push({ d: G.today(), lang: lang, unit: u.id, at: Date.now() });
      fresh = true;
    }
    const d = draft();
    d.p4.said = true;
    G.recordLearned(k, lang, u, G.wordPack(lang, u, bandOf()));
    const m = G.missionFor(lang, u);
    k.mission = { d: G.today(), text: m.text, say: m.say, lang: lang, done: false };
    G.save();
    G.chimeStamp();
    G.confetti();
    showStamp(lang, u, fresh, d.p4.stars);
  }

  function showStamp(lang, u, fresh, stars) {
    const L = LANGS[lang], t = D.teachers[lang];
    const k = kid();
    const m = k.mission;
    const nextSpd = u.spd ? G.speedNext(lang, u.id) : null;
    const page = document.getElementById('stampCard');
    page.innerHTML = '' +
      '<h2>' + (fresh ? '🎉 오늘의 도장 쾅!' : '🎉 복습 도장!') + '</h2>' +
      '<p class="tiny muted" style="margin-top:4px">' + flag(lang) + ' ' + esc(t.room) + ' · ' + esc(u.title) + '</p>' +
      (stars ? '<div class="stars" style="margin-top:6px">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><div class="tiny muted">발음 별점 ' + stars + ' / 3</div>' : '') +
      '<div class="passport-page" style="--dc:' + t.accent + '">' +
        '<span class="country">' + flag(lang) + ' LITTLE GLOBAL · ' + esc(String(L.sub).toUpperCase()) + '</span>' +
        '<div class="stamp-mark" style="--dc:' + t.accent + '">' +
          '<span><b class="fbig">' + flag(lang) + '</b>' + G.shortDate() + '<br>' + esc(t.ko.split(' ')[0]) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="mission-note" style="text-align:left">' +
        '<div class="kicker">🏠 오늘 집에서 쓸 한 문장</div>' +
        '<div class="mn-say">' + esc(m.say) + '</div>' +
        '<div class="tiny muted">' + esc(m.text) + '</div>' +
      '</div>' +
      '<div class="row" style="justify-content:center;margin:10px 0">' +
        (fresh
          ? '<button class="coin-badge" data-act="claim" type="button">🪙 아빠에게 ' + COIN + '코인 받기</button>'
          : '<span class="coin-badge">이미 오늘 도장을 받았어요 · 내일 또!</span>') +
      '</div>' +
      (nextSpd
        ? '<div class="row" style="margin:0 0 10px"><button class="btn primary wide" data-act="next-speed" data-lang="' + lang + '" data-unit="' + esc(nextSpd.id) + '" type="button">⚡ 다음 Day ' + nextSpd.day + ' 바로 시작 →</button></div>'
        : (u.spd ? '<div class="feedback ok" style="margin-bottom:10px">🎉 ' + esc(G.speedMeta(lang) ? G.speedMeta(lang).title : '스피드 코스') + ' 완주!</div>' : '')) +
      '<div class="row">' +
        '<a class="btn wide" href="#/passport" data-close="stampModal">🛂 여권 보기</a>' +
        '<a class="btn primary wide" href="#/lobby" data-close="stampModal">로비로</a>' +
      '</div>' +
      '<div class="row" style="margin:0 0 4px">' +
        '<button class="btn wide" data-act="song-open" type="button">🎵 오늘의 하원 동요 부르기</button>' +
      '</div>';
    G.openModal('stampModal');
    if (fresh) setTimeout(() => G.tone([659.25, 880]), 260);
  }

  /* ------------------------------------------------------------ 말하기 */
  function speakKind(kind, i, el) {
    if (!SESSION) return false;
    const lang = SESSION.lang, u = unit(), band = bandOf();
    const words = wordsNow(), sents = sentsNow(3);
    if (kind === 'bubble' || kind === 'bubble-slow') {
      return G.speak((el && el.dataset.text) || D.teachers[lang].hello, lang, { rate: kind === 'bubble-slow' ? 0.65 : 1 });
    }
    if (kind === 'word' || kind === 'glyph') {
      const w = words[i] || words[0];
      const d = draft();
      if (d.p2.words.indexOf(i) < 0) { d.p2.words.push(i); G.save(); setTimeout(() => repaint({ keepScroll: true }), 0); }
      return G.speak(w.w, lang, { rate: 1 });
    }
    if (kind === 'word-slow') {
      const w = words[i] || words[0];
      const d = draft();
      if (d.p2.words.indexOf(i) < 0) { d.p2.words.push(i); G.save(); }
      return G.speak(w.w, lang, { rate: 0.62 });
    }
    if (kind === 'sent' || kind === 'sent-slow') {
      const s = sents[i] || sents[0];
      const d = draft();
      if (d.p2.sents.indexOf(i) < 0) { d.p2.sents.push(i); G.save(); setTimeout(() => repaint({ keepScroll: true }), 0); }
      return G.speak(s.s, lang, { rate: kind === 'sent-slow' ? 0.62 : 1 });
    }
    if (kind === 'bookline') {
      const b = G.makeUnitBook(lang, u);
      return G.speak(b.panels[i].s, lang, { rate: el && el.dataset.slow ? 0.62 : 1 });
    }
    if (kind === 'tone') return G.speak((el && el.dataset.text) || u.word, lang, { rate: 0.9 });
    if (kind === 'numword') {
      const lg = el && el.dataset.lang ? el.dataset.lang : lang;
      const nw = window.SONGLAB.numWord(lg, (i || 0) + 1);
      return G.speak(nw.w, lg, { rate: 0.85 });
    }
    if (kind === 'step') {
      const st = (draft().p3.qs || [])[draft().p3.qi];
      if (!st) return false;
      return G.speak(st.sent || st.audio || '', lang, { rate: 0.95 });
    }
    if (kind === 'quiz' || kind === 'quiz-slow') {
      const st = (draft().p3.qs || [])[draft().p3.qi];
      return G.speak(st ? st.audio : u.word, lang, { rate: kind === 'quiz-slow' ? 0.6 : 1 });
    }
    return false;
  }

  /* ------------------------------------------------------------ 액션 */
  function correct(step) {
    const d = draft();
    d.p3.correct = Math.min(d.p3.qs.length, d.p3.correct + 1);
    d.p3.qi = Math.min(d.p3.qs.length, d.p3.qi + 1);
    SESSION.fb = '정답! ' + (step.answer || ''); SESSION.fbClass = 'ok';
    SESSION.asm = [];
    G.save();
    G.chimeGood();
    refreshQuiz();
  }
  function wrong(step, el) {
    const d = draft();
    d.p3.tries++;
    SESSION.fb = '다시 들어 볼까요? 🎧'; SESSION.fbClass = 'no';
    G.recordWrong(kid(), {
      lang: SESSION.lang, unit: unit().id, prompt: step.prompt, answer: step.answer,
      w: step.w || '', ko: step.ko || '', em: step.em || ''
    });
    G.save();
    if (el) { el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 460); }
    G.speak(step.audio || step.answer, SESSION.lang, { rate: 0.6 });
    const fb = document.querySelector('.feedback');
    if (fb) { fb.className = 'feedback no'; fb.textContent = SESSION.fb; }
  }

  /* ------------------------------------------------------------ 🎤 따라 말하기 */
  function sayTargetOf(kind, i) {
    const lang = SESSION.lang;
    if (kind === 'word') { const w = wordsNow()[i]; return w ? { text: w.w, lang: lang, key: 'c-word-' + i } : null; }
    if (kind === 'sent') { const s = sentsNow()[i]; return s ? { text: s.s, lang: lang, key: 'c-sent-' + i } : null; }
    if (kind === 'book') { const b = G.makeUnitBook(lang, unit()); const p = b.panels[i]; return p ? { text: p.s, lang: lang, key: 'c-book-' + i } : null; }
    if (kind === 'warm') { const w = draft().p1.warm[i]; return w ? { text: w.w, lang: lang, key: 'c-warm-' + i } : null; }
    if (kind === 'glyph') return { text: unit().word, lang: lang, key: 'c-glyph' };
    if (kind === 'hello') {
      const d = draft(), M = D.morning[lang], W = D.weekdays[lang];
      if (d.p1.w === null || d.p1.m === null || d.p1.wd === null) return null;
      return { text: M.weather[d.p1.w].text + ' ' + M.mood[d.p1.m].text + ' ' + W.sentence(W.names[d.p1.wd]), lang: lang, key: 'c-hello' };
    }
    return null;
  }
  /* 잘 알아들었으면 그 낱말·문장을 ‘들은 것’으로도 체크해 준다. */
  function sayPassed(kind, i) {
    const d = draft();
    let changed = false;
    if (kind === 'word' && d.p2.words.indexOf(i) < 0) { d.p2.words.push(i); changed = true; }
    else if (kind === 'sent' && d.p2.sents.indexOf(i) < 0) { d.p2.sents.push(i); changed = true; }
    else if (kind === 'book' && d.p2.book.indexOf(i) < 0) { d.p2.book.push(i); changed = true; }
    else if (kind === 'warm' && d.p1.warm[i] && !d.p1.warm[i].ok) { d.p1.warm[i].ok = true; changed = true; }
    else if (kind === 'hello' && !d.p1.said) { d.p1.said = true; changed = true; }
    if (!changed) return;
    G.save();
    setTimeout(() => { if (SESSION) repaint({ keepScroll: true }); }, 900);
  }

  function handleAct(el) {
    const act = el.dataset.act;
    if (!SESSION) return false;
    const d = draft();
    if (act === 'say') {
      const kind = el.dataset.kind, i = Number(el.dataset.i || 0);
      if (kind === 'hello' && (d.p1.w === null || d.p1.m === null || d.p1.wd === null)) {
        G.toast('날씨·기분·요일을 모두 골라요'); return true;
      }
      const t = sayTargetOf(kind, i);
      const text = String(el.dataset.text || (t && t.text) || '').trim();
      if (!text) return true;
      G.startSay({ text: text, lang: t ? t.lang : SESSION.lang, key: (t && t.key) || ('c-' + kind + '-' + i), btn: el },
        { onPass: () => sayPassed(kind, i) });
      return true;
    }
    if (act === 'period') {
      const n = Number(el.dataset.n);
      if (n > stageProgress() && n > 1) {
        const need = n === 2 ? '1교시를' : n === 3 ? '2교시' + (periodDone(2) ? '' : '를') : '3교시를';
        if (n === 3 && !periodDone(2)) { G.toast('2교시를 먼저 마쳐요'); return true; }
        if (n === 4 && !periodDone(3)) { G.toast('3교시 퀴즈와 짝 맞추기를 먼저 마쳐요'); return true; }
        if (n === 2 && !periodDone(1)) { G.toast('1교시를 먼저 마쳐요'); return true; }
      }
      stopSong();
      G.stopSay();
      SESSION.period = n;
      repaint();
      return true;
    }
    if (act === 'weather') {
      d.p1.w = Number(el.dataset.i); G.save();
      G.speak(D.morning[SESSION.lang].weather[d.p1.w].text, SESSION.lang, { rate: 1 });
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'mood') {
      d.p1.m = Number(el.dataset.i); G.save();
      G.speak(D.morning[SESSION.lang].mood[d.p1.m].text, SESSION.lang, { rate: 1 });
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'weekday') {
      d.p1.wd = Number(el.dataset.i); G.save();
      G.speak(D.weekdays[SESSION.lang].sentence(D.weekdays[SESSION.lang].names[d.p1.wd]), SESSION.lang, { rate: 0.95 });
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'said-hello') {
      if (d.p1.w === null || d.p1.m === null || d.p1.wd === null) { G.toast('날씨·기분·요일을 모두 골라요'); return true; }
      d.p1.said = true; G.save();
      G.chimeGood();
      const M = D.morning[SESSION.lang], W = D.weekdays[SESSION.lang];
      G.speak(M.weather[d.p1.w].text + ' ' + M.mood[d.p1.m].text + ' ' + W.sentence(W.names[d.p1.wd]), SESSION.lang, { rate: 0.95 });
      G.toast('선생님이 박수! 1교시 인사 완료');
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'warm-say') {
      const w = d.p1.warm[Number(el.dataset.i)];
      if (w) G.speak(w.w, SESSION.lang, { rate: 0.9 });
      return true;
    }
    if (act === 'warm-answer') {
      const wi = Number(el.dataset.i), oi = Number(el.dataset.o);
      const w = d.p1.warm[wi];
      if (!w || !w.opts || w.ok) return true;
      const o = w.opts[oi];
      if (o.v === w.em) {
        w.ok = true; G.save(); G.chimeGood(); G.speak(w.w, SESSION.lang, { rate: 0.9 });
        const box = document.getElementById('warmBox');
        if (box) box.innerHTML = warmHTML();
        paintRailOnly();
      } else {
        G.chimeSoft();
        G.speak(w.w, SESSION.lang, { rate: 0.6 });
        el.classList.add('bad');
        setTimeout(() => el.classList.remove('bad'), 460);
      }
      return true;
    }
    if (act === 'warm-ok') {
      const w = d.p1.warm[Number(el.dataset.i)];
      if (w) { w.ok = true; G.save(); G.chimeGood(); }
      const box = document.getElementById('warmBox');
      if (box) box.innerHTML = warmHTML();
      paintRailOnly();
      return true;
    }
    if (act === 'bookline-ok') {
      const i = Number(el.dataset.i);
      if (d.p2.book.indexOf(i) < 0) { d.p2.book.push(i); G.save(); }
      G.chimeSoft();
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'clearInk') { clearTrace('traceInk1'); clearTrace('traceInk2'); return true; }
    if (act === 'answer') {
      ensureQuiz();
      const st = d.p3.qs[d.p3.qi];
      if (!st) return true;
      const o = st.opts[Number(el.dataset.i)];
      if (o && o.v === st.answer) correct(st);
      else wrong(st, el);
      return true;
    }
    if (act === 'asm-add') {
      ensureQuiz();
      const st = d.p3.qs[d.p3.qi];
      if (!st || st.type !== 'asm') return true;
      const t = st.tokens[Number(el.dataset.i)];
      const used = SESSION.asm.filter(x => x === t).length, tot = st.tokens.filter(x => x === t).length;
      if (used < tot) SESSION.asm.push(t);
      refreshQuiz();
      return true;
    }
    if (act === 'asm-remove') { SESSION.asm.splice(Number(el.dataset.i), 1); refreshQuiz(); return true; }
    if (act === 'asm-clear') { SESSION.asm = []; refreshQuiz(); return true; }
    if (act === 'asm-check') {
      ensureQuiz();
      const st = d.p3.qs[d.p3.qi];
      if (!st || st.type !== 'asm') return true;
      const norm = s => String(s).replace(/[\s.,!?。！？，、]/g, '');
      if (norm(SESSION.asm.join(' ')) === norm(st.answer) && SESSION.asm.length === st.tokens.length) correct(st);
      else {
        SESSION.fb = '순서를 다시 생각해 볼까요? 블록을 다시 놓아 봐요.';
        SESSION.fbClass = 'no';
        G.recordWrong(kid(), { lang: SESSION.lang, unit: unit().id, prompt: st.prompt, answer: st.sent, w: st.sent, ko: st.ko });
        G.save();
        G.tone([330, 294]);
        refreshQuiz();
      }
      return true;
    }
    if (act === 'mem') { memTap(Number(el.dataset.i)); return true; }
    if (act === 'rp-say') {
      const rp = roleplayData();
      const turn = rp[Number(el.dataset.i)];
      if (turn) G.speak(turn.q, SESSION.lang, { rate: 0.95 });
      return true;
    }
    if (act === 'rp-pick') { rpPick(Number(el.dataset.i), Number(el.dataset.o)); return true; }
    if (act === 'rp-mic') { startMic(roleplayData()[2].stt); return true; }
    if (act === 'cnum-answer') {
      const nq = ensureNum(), q = nq.q;
      if (!q || nq.state) return true;
      const o = q.opts[Number(el.dataset.i)];
      nq.picked = Number(el.dataset.i);
      if (o && o.v === String(q.res)) {
        nq.state = 'ok'; nq.ok = (nq.ok || 0) + 1;
        G.save(); G.chimeGood();
        G.speak(q.praise, SESSION.lang, { rate: 0.95 });
      } else {
        nq.state = 'no';
        G.save(); G.chimeSoft();
        G.speak(q.answerWord.w, SESSION.lang, { rate: 0.7 });
      }
      paintNumBox();
      return true;
    }
    if (act === 'cnum-next') {
      const nq = ensureNum();
      nq.q = window.SONGLAB.question(SESSION.lang, bandOf());
      nq.state = ''; nq.picked = null;
      G.save(); paintNumBox();
      return true;
    }
    if (act === 'cnum-say') {
      const nq = ensureNum();
      if (nq.q) G.speak(nq.q.prompt, SESSION.lang, { rate: 0.92 });
      return true;
    }
    if (act === 'csong-pick') {
      stopSong();
      const s = songState();
      const song = window.SONGLAB.byId(el.dataset.id);
      if (song && song.lang === SESSION.lang) { s.id = song.id; s.blank = null; s.idx = -1; }
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'csong-play') { songPlay(0); return true; }
    if (act === 'csong-stop') { stopSong(); return true; }
    if (act === 'csong-line') {
      const s = songState();
      const i = Number(el.dataset.i);
      const song = window.SONGLAB.byId(s.id);
      if (!song || !song.lines[i]) return true;
      stopSong();
      s.idx = i;
      paintSong();
      G.speak(song.lines[i].t, SESSION.lang, { rate: 0.9 });
      return true;
    }
    if (act === 'csong-blank') {
      const b = ensureBlank();
      if (!b || b.state) return true;
      const i = Number(el.dataset.i), o = b.opts[i];
      b.picked = i;
      b.state = o && o.ok ? 'ok' : 'no';
      if (b.state === 'ok') { G.chimeGood(); G.speak(b.word, SESSION.lang, { rate: 0.9 }); }
      else { G.chimeSoft(); G.speak(b.word, SESSION.lang, { rate: 0.7 }); }
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'csong-blank-next') {
      const s = songState();
      const prev = s.blank && s.blank.lineIdx;
      s.blank = window.SONGLAB.makeBlank(SESSION.lang, window.SONGLAB.byId(s.id), prev);
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'song-open') {
      G.closeModal('stampModal');
      SESSION.period = 4;
      repaint({ keepScroll: true });
      setTimeout(() => {
        const card = document.getElementById('songCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        songPlay(0);
      }, 120);
      return true;
    }
    if (act === 'rp-skip') {
      const t2 = roleplayData()[2];
      pushTurn({ t: t2.stt, ko: '직접 따라 말했어요', ok: true, stars: 0 });
      G.toast('직접 따라 말했어요! 발표 완료');
      return true;
    }
    if (act === 'mission4') {
      const m = G.missionFor(SESSION.lang, unit());
      G.speak(m.say, SESSION.lang, { rate: 1 });
      return true;
    }
    if (act === 'said') {
      if (!periodDone(3)) { G.toast('3교시 퀴즈와 짝 맞추기를 먼저 마쳐요'); return true; }
      if (d.p4.rp.length < 3) { G.toast('롤플레이 3턴을 먼저 마쳐요'); return true; }
      finishLesson();
      return true;
    }
    if (act === 'next-speed') {
      const lang = el.dataset.lang || SESSION.lang;
      const id = el.dataset.unit;
      G.closeModal('stampModal');
      SESSION = null;
      location.hash = '#/class/' + lang + '/' + id;
      return true;
    }
    if (act === 'claim') {
      const k = kid();
      k.claims.push({ id: 'c' + Date.now(), at: Date.now(), coins: COIN, lang: SESSION.lang, unit: SESSION.unitId, paid: false });
      G.save();
      el.outerHTML = '<span class="coin-badge">✅ 청구 완료 · 아빠 알림장에서 지급해요</span>';
      G.toast('아빠 알림장에 ' + COIN + '코인을 청구했어요');
      return true;
    }
    return false;
  }

  function afterPaint() {
    if (!SESSION) return;
    if (SESSION.period === 3) {
      setupTrace();
      ensureQuiz();
    }
    if (SESSION.period === 2 || SESSION.period === 3) ensureMem();
  }

  return {
    get SESSION() { return SESSION; },
    set SESSION(v) { SESSION = v; },
    startClass, ensureSession, ensureDraft, renderClass, handleAct, speakKind, afterPaint,
    periodDone, stageProgress, unit, draft, initTrace, clearTrace, finishLesson, showStamp,
    stopSong, songPlay,
    resetSession() { SESSION = null; }
  };
})();
