/* =====================================================================
   글로벌 언어유치원 v2 · views
   로비 · 단원 · 여권 · 파닉스·음가 연습실 · 그림책 · 복습·라디오 · 학부모
   ===================================================================== */
window.V = (function () {
  'use strict';

  const G = window.G, D = G.D;
  const esc = G.esc, shuffle = G.shuffle, uniq = G.uniq, chunk = G.chunk;
  const LANGS = G.LANGS, LKEYS = G.LKEYS, BANDS = G.BANDS;
  const flag = G.flag;

  const SEC_OPEN = {};
  const CUR = { lang: 'en', q: '' };
  const PH = { lang: 'en', jaset: 'seion', kana: 'あ', zhInit: 'b', letterIdx: 0 };
  const PHQ = { kind: '', q: null, score: 0, tries: 0 };
  const LOOP = { on: false, kind: '', i: 0, timer: null };
  const BLEND = { w: 'cat', tapped: 0, on: false, timer: null };
  const BOOK = { id: null, panel: 0, heard: {} };
  const RV = { i: 0, qs: [], score: 0, done: false, tries: 0 };
  const RADIO = { lang: 'all', idx: 0, playing: false, auto: true };
  const RS = { lang: 'en', id: null, playing: false, idx: -1, blank: null };
  const RNU = { lang: 'all', q: null, state: '', picked: null, ok: 0, tries: 0 };
  const NUM_P = { answer: 'rnum-answer', next: 'rnum-next', say: 'rnum-say' };
  const MISSION_LANG = { v: 'en' };
  const BOOKS = { stage: 0 };
  let PASS_OPEN = false;
  const repaint = o => window.APP.paint(o);

  /* ================================================================ 코스 전환 */
  function courseSwitch(where) {
    const c = G.course();
    return '<div class="course-seg" role="tablist" aria-label="수업 코스">' +
      '<button class="' + (c === 'step' ? 'on' : '') + '" data-act="course" data-c="step" type="button">🐢 차근차근 코스</button>' +
      '<button class="' + (c === 'speed' ? 'on' : '') + '" data-act="course" data-c="speed" type="button">⚡ 2주 스피드 코스</button>' +
    '</div>';
  }

  function speedBoard() {
    const rows = LKEYS.map(lang => {
      const meta = G.speedMeta(lang);
      if (!meta) return '';
      const p = G.speedDone(G.kid(), lang);
      const nu = G.nextSpeedUnit(lang);
      const pct = p.total ? Math.round(p.done / p.total * 100) : 0;
      const day = nu ? nu.day : p.total;
      return '<div class="sp-row">' +
        '<span class="sp-fl">' + flag(lang) + '</span>' +
        '<div class="sp-main">' +
          '<b>' + LANGS[lang].name + ' · ' + meta.title + '</b>' +
          '<span>' + p.done + ' / ' + p.total + '일 · ' + (nu ? '다음 Day ' + day : '완주! 🎉') + '</span>' +
          '<div class="mini-bar"><i style="width:' + pct + '%;background:' + meta.color + '"></i></div>' +
        '</div>' +
        '<button class="btn sm primary sp-go" data-act="sp-go" data-lang="' + lang + '"' + (nu ? '' : ' disabled') + ' type="button">' +
          (nu ? 'Day ' + day + ' ▶' : '완주 ✓') + '</button>' +
      '</div>';
    }).join('');
    return '<div class="speed-hero">' +
      '<div class="sp-title"><span class="badge">⚡</span><div><b>2주 스피드 완성 코스</b>' +
        '<span>영어 12일 · 일본어 10일 · 중국어 10일 — 하루 한 회차, 4교시 그대로</span></div></div>' +
      rows +
      '<div class="row" style="margin-top:8px">' +
        '<a class="btn sm ghost wide" href="#/speed/' + (G.speedMeta('en') ? 'en' : 'en') + '">날짜별 전체 보기 →</a>' +
      '</div>' +
    '</div>';
  }

  function speedListHTML(lang) {
    const meta = G.speedMeta(lang);
    if (!meta) return '<div class="empty-note">스피드 코스가 없어요.</div>';
    const k = G.kid(), dn = G.doneList(k, lang);
    const p = G.speedDone(k, lang);
    const pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    const nu = G.nextSpeedUnit(lang);
    return '<div class="speed-card" style="--spc:' + meta.color + '">' +
      '<div class="spc-head"><b>' + flag(lang) + ' ' + esc(meta.title) + '</b><span>' + esc(meta.sub) + '</span></div>' +
      '<p class="tiny muted" style="margin-top:4px">' + esc(meta.why) + '</p>' +
      '<div class="sp-progress"><span>' + p.done + ' / ' + p.total + '일</span><div class="bar"><i style="width:' + pct + '%;background:' + meta.color + '"></i></div><b>' + pct + '%</b></div>' +
      (nu ? '<button class="btn primary wide sp-cta" data-act="sp-go" data-lang="' + lang + '" type="button">⚡ ' + (dn.length ? '이어서 ' : '시작 ') + 'Day ' + nu.day + ' · ' + esc(nu.title.replace(/^Day \d+ · /, '')) + ' ▶</button>' : '<div class="feedback ok">🎉 ' + meta.total + '일 완주! 파닉스 마스터!</div>') +
      '<div class="day-list">' + meta.days.map(day => {
        const u = G.speedDay(lang, day.d);
        const ok = u && dn.indexOf(u.id) >= 0;
        return '<button class="day-row' + (ok ? ' ok' : '') + (day.boss ? ' boss' : '') + '" data-act="sp-go" data-lang="' + lang + '" data-unit="' + esc(u ? u.id : '') + '" type="button">' +
          '<span class="dnum">' + (ok ? '✓' : 'D' + day.d) + '</span>' +
          '<span class="dmain"><b>' + (day.boss ? '👑 ' : '') + esc(day.sounds.join(' · ')) + '</b>' +
            '<span>바로 읽기 · ' + esc(day.read.join(', ')) + '</span></span>' +
          '<span class="dgo">' + (ok ? '다시' : '▶') + '</span>' +
        '</button>';
      }).join('') + '</div>' +
      '<p class="tiny muted" style="margin-top:8px">스피드 회차도 1~4교시(인사 → 음가·낱말·문장 → 따라쓰기·퀴즈·짝맞추기 → 롤플레이·도장)로 똑같이 완주해요. 진도·도장은 차근차근 코스와 따로 쌓여요.</p>' +
    '</div>';
  }

  /* ================================================================ 로비 */
  function renderLobby() {
    const k = G.kid(), b = BANDS[G.bandOf()];
    const todayStamps = G.stampsOf(k).filter(s => s.d === G.today()).length;
    const week = G.stampsOf(k).filter(s => s.d >= G.weekStartKey()).length;
    const pending = k.claims.filter(c => !c.paid).reduce((a, c) => a + c.coins, 0);
    const stampTotal = G.stampsOf(k).length;
    const countries = LKEYS.filter(l => G.stampsOf(k).some(s => s.lang === l));

    return '' +
      '<section class="hero">' +
        '<div class="hero-top">' +
          '<div class="hero-avatar">' + esc(k.avatar) + '</div>' +
          '<div style="min-width:0">' +
            '<h1>' + esc(k.name) + ', 좋은 아침!</h1>' +
            '<div class="date">' + G.dateLabel() + ' · ' + b.emoji + ' ' + b.name + ' (' + b.ages + ')</div>' +
          '</div>' +
          '<button class="pill" data-act="open-profile" type="button" style="margin-left:auto">반 바꾸기</button>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><b>' + todayStamps + '</b><span>오늘 도장</span></div>' +
          '<div class="hero-stat"><b>' + week + '</b><span>이번 주 도장</span></div>' +
          '<div class="hero-stat"><b>' + pending + '</b><span>받을 코인 🪙</span></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-title"><h2>수업 코스</h2><span class="hint">오늘은 어떤 속도로?</span></div>' +
      courseSwitch('lobby') +
      (G.course() === 'speed' ? speedBoard() : '') +

      /* 프로필 3명 */
      '<div class="section-title"><h2>오늘 등원한 친구</h2><span class="hint">눌러서 가방 바꾸기</span></div>' +
      '<div class="profile-strip">' + Object.keys(G.S.kids).map(id => {
        const x = G.S.kids[id], bb = BANDS[x.band] || BANDS.pre;
        return '<button class="pchip' + (id === G.S.active ? ' on' : '') + '" data-act="switch-kid" data-id="' + id + '" type="button">' +
          '<span class="av">' + esc(x.avatar) + '</span>' +
          '<span class="nm"><b>' + esc(x.name) + '</b><i>' + bb.emoji + ' ' + bb.name + '</i></span>' +
          (id === G.S.active ? '<span class="on-dot">등원 중</span>' : '') +
        '</button>';
      }).join('') +
      '<button class="pchip add" data-act="open-profile" type="button"><span class="av">＋</span><span class="nm"><b>새 친구</b><i>추가하기</i></span></button>' +
      '</div>' +

      /* 여권 도장 요약 */
      '<div class="section-title"><h2>🛂 여권 도장 요약</h2><span class="hint">' + stampTotal + '개 · ' + countries.length + '/3 나라</span></div>' +
      '<div class="stamp-summary">' +
        '<button class="ss-head" data-act="pass-toggle" type="button">' +
          '<span class="ss-badge">' + (countries.length === 3 ? '🏅' : '🛂') + '</span>' +
          '<span class="ss-main"><b>' + (countries.length === 3 ? '트리플 링구얼 패스포트!' : '세 나라 도장 모으기') + '</b>' +
          '<span>' + LKEYS.map(l => flag(l) + ' ' + G.stampsOf(k).filter(s => s.lang === l).length).join(' · ') + '</span></span>' +
          '<span class="chev">' + (PASS_OPEN ? '▲' : '▼') + '</span>' +
        '</button>' +
        (PASS_OPEN ? '<div class="ss-body">' + LKEYS.map(l => {
          const st = G.stampsOf(k).filter(s => s.lang === l).slice(-8);
          return '<div class="ss-row">' + flag(l) + '<b>' + G.LANGS[l].name + '</b>' +
            '<span class="ss-dots">' + st.map(s => '<i style="--dc:' + D.teachers[l].accent + '">' + s.d.slice(5).replace('-', '.') + '</i>').join('') +
            (st.length ? '' : '<em>아직 도장이 없어요</em>') + '</span></div>';
        }).join('') +
        '<a class="btn sm wide" href="#/passport">여권 전체 보기 →</a></div>' : '') +
      '</div>' +

      /* 오늘의 그림책 + 미션 */
      '<div class="section-title"><h2>오늘의 생활 회화 미션</h2><span class="hint">집에서 엄마·아빠와</span></div>' +
      missionCard() +

      /* 시간표 */
      '<div class="section-title"><h2>오늘의 시간표</h2><span class="hint">10~15분 몰입 수업</span></div>' +
      '<div class="timeline">' + [
        ['🔔', '아침 루틴', '인사·날씨·요일 + 어제 낱말 2개 복습', '약 3분', 'p1'],
        ['📖', '핵심 수업', (G.bandOf() === 'pre' ? '낱말 10개 + 문장 4개' : '낱말 12개 + 문장 6개') + ' + 미니 그림책 4컷', '약 7분', 'p2'],
        ['🎨', '놀이·연습', (G.bandOf() === 'pre' ? '따라쓰기 + 퀴즈 12문제' : '따라쓰기 + 퀴즈 16문제') + ' + 짝 맞추기', '약 6분', 'p3'],
        ['🎤', '발표·롤플레이', '선생님과 4턴 대화 + 발음 판정 + 도장', '약 3분', 'p4']
      ].map((x, i) =>
        '<div class="tl-item"><span class="tl-num">' + (i + 1) + '</span>' +
        '<div class="tl-main"><b>' + x[0] + ' ' + x[1] + '</b><span>' + x[2] + '</span></div>' +
        '<span class="state">' + x[3] + '</span></div>').join('') + '</div>' +

      '<div class="section-title"><h2>오늘 열 교실</h2><span class="hint">' + b.emoji + ' ' + b.name + ' 수업으로 열려요</span></div>' +
      '<div class="doors">' + LKEYS.map(doorCard).join('') + '</div>' +

      '<div class="section-title"><h2>바로 가기</h2><span class="hint">오늘 할 일</span></div>' +
      '<div class="facilities">' + [
        ['🔤', '파닉스·음가', '영·일·중 무한 반복', '#/phonics'],
        ['📖', '그림책', '배운 낱말로 읽기', '#/books'],
        ['🔁', '복습·라디오', '오답 노트 · 자동 복습', '#/review'],
        ['📘', '사용 설명서', '처음이면 여기부터', 'help']
      ].map(f => f[3] === 'help'
        ? '<button class="fac" data-act="help" type="button"><span class="em">' + f[0] + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></button>'
        : '<a class="fac" href="' + f[3] + '"><span class="em">' + f[0] + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span></a>').join('') +
      '</div>' +

      '<p class="tiny muted" style="margin:16px 4px 0;line-height:1.6">이름·진도·도장은 이 기기 브라우저에만 저장돼요. 아이 사진과 위치는 쓰지 않아요.</p>';
  }

  function missionCard() {
    const lang = MISSION_LANG.v;
    const u = G.nextUnit(lang);
    const m = G.missionFor(lang, u);
    const miss = G.kid().mission;
    const done = !!(miss && miss.d === G.today() && miss.done && miss.lang === lang);
    return '<div class="mission-card">' +
      '<div class="lang-tabs mini">' + LKEYS.map(l =>
        '<button class="' + (l === lang ? 'on' : '') + '" data-act="mission-lang" data-lang="' + l + '" type="button">' + flag(l) + ' ' + LANGS[l].name + '</button>').join('') + '</div>' +
      '<div class="mission-body">' +
        '<div class="kicker">' + flag(lang) + ' 오늘의 한 문장</div>' +
        '<div class="mission-say">' + esc(m.say) + '</div>' +
        '<div class="tiny muted">' + esc(m.text) + '</div>' +
        '<div class="row" style="margin-top:8px">' +
          '<button class="btn sm soft" data-act="mission-say" type="button">🔊 듣기</button>' +
          '<button class="btn sm ghost" data-act="mission-say" data-slow="1" type="button">🐢 느리게</button>' +
          '<button class="btn sm ' + (done ? 'good' : '') + '" data-act="mission-check" type="button">' + (done ? '✓ 오늘 말했어요' : '말했어요 ✓') + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function doorCard(langKey) {
    const t = D.teachers[langKey], L = LANGS[langKey], k = G.kid();
    const p = G.progOf(k, langKey), nt = G.nextUnit(langKey);
    const ok = G.stampsToday(k, langKey);
    return '<button class="door" data-lang="' + langKey + '" data-act="enter" type="button">' +
      '<span class="face">' + G.teacherSVG(langKey) + '</span>' +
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

  /* ================================================================ 단원 */
  function speedLangTabs(lang) {
    return '<div class="lang-tabs">' + LKEYS.map(lk => {
      const sp = G.speedDone(G.kid(), lk);
      return '<button class="' + (lk === lang ? 'on' : '') + '" data-act="curl-sp" data-lang="' + lk + '" type="button">' + flag(lk) + ' ' + LANGS[lk].name + ' ' + sp.done + '/' + sp.total + '</button>';
    }).join('') + '</div>';
  }

  function renderSpeed(langArg) {
    const lang = LANGS[langArg] ? langArg : (LANGS[CUR.lang] ? CUR.lang : 'en');
    CUR.lang = lang;
    return '' +
      '<div class="page-head"><div><h1>⚡ 스피드 코스</h1><div class="sub">영어 12일 · 일본어 10일 · 중국어 10일 · 하루 한 회차 4교시</div></div>' +
      '<a class="back-btn" href="#/lobby">← 로비</a></div>' +
      courseSwitch('speed') +
      speedLangTabs(lang) +
      speedListHTML(lang);
  }

  function renderCurriculum(langArg) {
    const lang = LANGS[langArg] ? langArg : CUR.lang;
    CUR.lang = lang;
    if (G.course() === 'speed') {
      const t = D.teachers[lang], k = G.kid();
      const step = G.progOf(k, lang), sp = G.speedDone(k, lang);
      return '' +
        '<div class="page-head"><div><h1>📚 단원</h1><div class="sub">⚡ 스피드 코스 · ' + esc(t.room) + ' · ' + sp.done + '/' + sp.total + '일 (차근차근 ' + step.done + '/' + step.total + '단원도 그대로 남아 있어요)</div></div></div>' +
        courseSwitch('curriculum') +
        speedLangTabs(lang) +
        speedListHTML(lang);
    }

    const L = LANGS[lang], k = G.kid(), t = D.teachers[lang];
    const q = CUR.q || '';
    const lower = q.trim().toLowerCase();
    const p = G.progOf(k, lang);
    const match = u => !lower || (u.word + ' ' + u.wordKo + ' ' + u.title + ' ' + u.glyph).toLowerCase().indexOf(lower) >= 0;
    const dn = G.doneList(k, lang);

    return '' +
      '<div class="page-head"><div><h1>📚 단원</h1><div class="sub">' + t.room + ' · ' + esc(t.name) + ' · ' + p.done + '/' + p.total + '단원 (' + p.pct + '%)</div></div>' +
      '<button class="back-btn" data-act="resume" data-lang="' + lang + '" type="button">오늘 이어서 ▶</button></div>' +
      '<div class="lang-tabs">' + LKEYS.map(lk => {
        const pl = G.progOf(k, lk);
        return '<button class="' + (lk === lang ? 'on' : '') + '" data-act="curl" data-lang="' + lk + '" type="button">' + flag(lk) + ' ' + LANGS[lk].name + ' ' + pl.done + '/' + pl.total + '</button>';
      }).join('') + '</div>' +
      '<div class="bar" style="margin-bottom:10px"><i style="width:' + p.pct + '%;background:' + t.accent + '"></i></div>' +
      '<div class="search-row"><input id="curSearch" type="search" placeholder="낱말·글자로 찾기 (예: apple, あ, 你好)" value="' + esc(q) + '" /></div>' +
      L.sections.map(sec => {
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
            '<span class="level-badge">' + ({ L1: 'L1', L2: 'L2', L3: 'L3', L4: 'L4', L5: 'L5', L6: 'L6', L7: 'L7', L8: 'L8', kana: 'あ', daku: 'が', talk: '💬', tone: 'ˉˊˇˋ', topic: '🏠', SP: '⚡' }[sec.id] || '•') + '</span>' +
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
                  '<span class="t"><b>' + esc(u.word) + ' · ' + esc(G.cleanKo(u.wordKo)) + '</b>' + G.pronTag(u.word, lang) + '<span>' + esc(u.title) + '</span></span>' +
                  (dn.indexOf(u.id) >= 0 ? '<span class="ok">✓</span>' : '<span class="todo">▶</span>') +
                '</button>').join('') + '</div>' : '') +
            '</div>';
          }).join('') + '</div>' : '') +
        '</div>';
      }).join('') +
      (q && !L.units.filter(match).length ? '<p class="empty-note">‘' + esc(q) + '’에 맞는 단원이 없어요.</p>' : '');
  }

  /* ================================================================ 여권 */
  function renderPassport() {
    const k = G.kid();
    const pages = LKEYS.map(lk => {
      const t = D.teachers[lk];
      const st = G.stampsOf(k).filter(s => s.lang === lk);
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
    const countries = LKEYS.filter(lk => G.stampsOf(k).some(s => s.lang === lk)).length;
    return '' +
      '<div class="page-head"><div><h1>🛂 글로벌 여권</h1><div class="sub">' + esc(k.name) + '의 도장 ' + G.stampsOf(k).length + '개 · ' + countries + '/3 나라</div></div>' +
      '<a class="back-btn" href="#/lobby">← 로비</a></div>' +
      '<div class="badge-banner" style="margin-bottom:10px"><span class="em">' + (countries === 3 ? '🏅' : '🛂') + '</span>' +
        '<div><b style="font-size:13.5px">' + (countries === 3 ? '트리플 링구얼 패스포트!' : '세 나라 도장을 모아요') + '</b>' +
        '<p class="tiny muted">' + (countries === 3 ? '영어·일본어·중국어 세 나라를 모두 다녀왔어요.' : '4교시 발표를 마치면 그 나라 도장을 받아요. 지금 ' + countries + '/3 나라.') + '</p></div></div>' +
      '<div class="passport-grid">' + pages + '</div>' +
      '<p class="tiny muted" style="margin-top:12px">도장은 하루에 한 언어관씩 찍혀요. 같은 날 다시 해도 도장은 하나, 코인도 한 번이에요.</p>';
  }

  /* ================================================================ 파닉스·음가 */
  function renderPhonics() {
    const lang = PH.lang;
    const head = '' +
      '<div class="page-head"><div><h1>🔤 파닉스·음가</h1><div class="sub">영·일·중 기초 음가 무한 반복 연습실</div></div></div>' +
      '<div class="lang-tabs">' + LKEYS.map(l =>
        '<button class="' + (l === lang ? 'on' : '') + '" data-act="ph-lang" data-lang="' + l + '" type="button">' + flag(l) + ' ' + LANGS[l].name + '</button>').join('') + '</div>' +
      G.soundBar();
    if (G.course() === 'speed') {
      return head + courseSwitch('phonics') + speedListHTML(lang);
    }
    return head + courseSwitch('phonics') +
      (lang === 'en' ? phonicsEN() : lang === 'ja' ? phonicsJA() : phonicsZH());
  }

  function loopBar(kind, label) {
    const on = LOOP.on && LOOP.kind === kind;
    return '<div class="row" style="margin-top:8px">' +
      '<button class="btn sm ' + (on ? 'primary' : 'soft') + '" data-act="ph-loop" data-kind="' + kind + '" type="button">' +
        (on ? '⏹ 이어듣기 멈춤' : '🔁 ' + label + ' 이어듣기') + '</button>' +
      '<button class="btn sm ghost" data-act="ph-quiz-start" data-kind="' + kind + '" type="button">🎯 소리 듣고 고르기</button>' +
    '</div>';
  }

  function phonicsEN() {
    const P = D.phonics;
    const sel = P.letters[PH.letterIdx] || P.letters[0];
    const blend = P.blends.filter(b => b.w === BLEND.w)[0] || P.blends[0];
    const parts = blend.w.split('').map(ch => {
      const L = P.letters.filter(x => x.l === ch)[0] || { kr: '', say: ch };
      return { ch: ch, kr: L.kr, say: L.say };
    });
    return '' +
      '<section class="ph-card">' +
        '<div class="ph-head"><h2>🇺🇸 영어 파닉스</h2><span>A~Z 음가 카드 · 누르면 소리</span></div>' +
        '<div class="letter-grid">' + P.letters.map((l, i) =>
          '<button class="letter-card' + (i === PH.letterIdx ? ' on' : '') + '" id="phc-' + i + '" data-act="ph-letter" data-i="' + i + '" type="button">' +
            '<b>' + l.up + '</b><span class="kr">[' + l.kr + ']</span><span class="wd">' + l.em + ' ' + l.word + '</span></button>').join('') + '</div>' +
        '<div class="ph-pick">' +
          '<div class="ph-big"><b>' + sel.up + '</b><span>[' + sel.kr + ']</span><em>' + sel.em + ' ' + sel.word + ' · ' + sel.ko + '</em></div>' +
          '<div class="row"><button class="btn sm primary" data-act="ph-say-letter" type="button">🔊 음가</button>' +
          '<button class="btn sm soft" data-act="ph-say-word" type="button">🔊 낱말</button></div>' +
        '</div>' +
        loopBar('en-letter', '음가') +
      '</section>' +

      '<section class="ph-card">' +
        '<div class="ph-head"><h2>이중자음·이중모음</h2><span>sh ch th ai ee oo …</span></div>' +
        '<div class="digraph-grid">' + P.digraphs.map((g, i) =>
          '<button class="digraph-card" data-act="ph-digraph" data-i="' + i + '" type="button">' +
            '<b>' + g.g + '</b><span>[' + g.kr + ']</span><em>' + g.em + ' ' + g.word + '</em></button>').join('') + '</div>' +
        '<div class="tiny muted" style="margin-top:8px">카드를 누르면 소리와 낱말을 차례로 들려줘요.</div>' +
        '<div class="row" style="margin-top:6px"><button class="btn sm ghost" data-act="ph-quiz-start" data-kind="en-digraph" type="button">🎯 이중자음 소리 고르기</button></div>' +
      '</section>' +

      '<section class="ph-card">' +
        '<div class="ph-head"><h2>🧩 소리 합치기 보드</h2><span>[크] + [애] + [트] → cat!</span></div>' +
        '<div class="blend-chips">' + P.blends.map(b =>
          '<button class="bchip' + (b.w === BLEND.w ? ' on' : '') + '" data-act="blend-word" data-w="' + b.w + '" type="button">' + b.em + ' ' + b.w + '</button>').join('') + '</div>' +
        '<div class="blend-board">' + parts.map((p, i) =>
          '<button class="blk' + (i < BLEND.tapped ? ' hit' : '') + '" data-act="blend-blk" data-i="' + i + '" type="button">' +
            '<b>' + p.ch + '</b><span>[' + p.kr + ']</span></button>').join('') +
        '</div>' +
        '<div class="blend-out' + (BLEND.tapped >= parts.length ? ' on' : '') + '">' +
          (BLEND.tapped >= parts.length ? '→ ' + blend.w + '! ' + blend.em : '블록을 차례로 눌러 소리를 이어 보세요') + '</div>' +
        '<div class="row" style="margin-top:8px">' +
          '<button class="btn sm soft" data-act="blend-play" type="button">🔊 이어 듣기</button>' +
          '<button class="btn sm ghost" data-act="blend-reset" type="button">↺ 다시</button>' +
          '<button class="btn sm ' + (BLEND.on ? 'primary' : 'ghost') + '" data-act="blend-loop" type="button">' + (BLEND.on ? '⏹ 반복 멈춤' : '🔁 계속 반복') + '</button>' +
        '</div>' +
        '<div class="tiny muted" style="margin-top:6px">' + blend.ko + ' · ' + parts.map(p => '[' + p.kr + ']').join(' + ') + ' → ' + blend.w + '</div>' +
      '</section>' +

      '<div id="phQuizBox">' + phQuizHTML() + '</div>';
  }

  function phonicsJA() {
    const rows = PH.jaset === 'daku' ? D.dakuonRows : PH.jaset === 'katakana' ? D.katakanaRows : D.kanaRows;
    const tabs = [['seion', '히라가나'], ['daku', '탁음'], ['katakana', '가타카나']];
    return '' +
      '<section class="ph-card">' +
        '<div class="ph-head"><h2>🇯🇵 일본어 50음도</h2><span>누르면 ja-JP 원어민 음성</span></div>' +
        '<div class="lang-tabs mini">' + tabs.map(t =>
          '<button class="' + (PH.jaset === t[0] ? 'on' : '') + '" data-act="ja-set" data-set="' + t[0] + '" type="button">' + t[1] + '</button>').join('') + '</div>' +
        '<div class="kana-board">' + rows.map(row =>
          '<div class="kana-row">' + row.map(ch => ch
            ? '<button class="kana-cell' + (ch === PH.kana ? ' hit' : '') + '" data-act="ja-kana" data-ch="' + esc(ch) + '" type="button">' + ch + '</button>'
            : '<span class="empty"></span>').join('') + '</div>').join('') + '</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn sm soft" data-act="ja-say" type="button">🔊 선택한 글자</button>' +
          '<button class="btn sm ghost" data-act="ph-quiz-start" data-kind="ja-kana" type="button">🎯 소리 듣고 글자 맞추기</button></div>' +
        loopBar('ja-kana', '50음도') +
      '</section>' +
      '<section class="ph-card">' +
        '<div class="ph-head"><h2>✍️ 따라쓰기</h2><span>' + esc(PH.kana) + ' 를 손가락으로</span></div>' +
        '<div class="trace-wrap small"><canvas id="kanaBase"></canvas><canvas id="kanaInk"></canvas></div>' +
        '<div class="row" style="justify-content:center;margin-top:6px"><button class="btn sm ghost" data-act="ja-clear" type="button">🧽 지우개</button>' +
        '<span class="tiny muted">점선 글자를 따라 써 보세요</span></div>' +
      '</section>' +
      '<section class="ph-card">' +
        '<div class="ph-head"><h2>요음</h2><span>きゃ しゅ ちょ …</span></div>' +
        '<div class="chips">' + D.yoon.map(y =>
          '<button class="wchip" data-act="ja-kana" data-ch="' + y + '" type="button">' + y + '</button>').join('') + '</div>' +
      '</section>' +
      '<div id="phQuizBox">' + phQuizHTML() + '</div>';
  }

  function phonicsZH() {
    const T = D.zhTones;
    const init = D.zhInitials.filter(x => x.i === PH.zhInit)[0] || D.zhInitials[0];
    return '' +
      '<section class="ph-card">' +
        '<div class="ph-head"><h2>🇨🇳 4성 성조 롤러코스터</h2><span>같은 소리, 다른 뜻</span></div>' +
        T.map(t =>
          '<div class="tone-coast" data-tone="' + t.n + '">' +
            '<button class="tone-syl" data-act="zh-tone" data-n="' + t.n + '" type="button">' + t.py + '</button>' +
            '<svg viewBox="0 0 120 60" aria-hidden="true">' +
              '<path id="tonePath' + t.n + '" d="' + t.path + '" fill="none" stroke="' + toneColor(t.n) + '" stroke-width="3.4" stroke-linecap="round"/>' +
              '<circle id="toneBall' + t.n + '" cx="12" cy="30" r="6" fill="' + toneColor(t.n) + '"/>' +
            '</svg>' +
            '<div class="tone-meta"><b>' + t.n + '성</b><span>' + t.ch + ' · ' + t.ko + '</span><em>' + t.desc + '</em></div>' +
          '</div>').join('') +
        '<div class="row" style="margin-top:8px"><button class="btn sm soft" data-act="zh-tone-all" type="button">🔊 네 성조 이어 듣기</button>' +
        '<button class="btn sm ghost" data-act="ph-quiz-start" data-kind="zh-tone" type="button">🎧 성조 귀 트기</button></div>' +
      '</section>' +

      '<section class="ph-card">' +
        '<div class="ph-head"><h2>성모 · 운모 조합판</h2><span>성모를 고르고 조합을 눌러요</span></div>' +
        '<div class="zh-initials">' + D.zhInitials.map(x =>
          '<button class="zh-init' + (x.i === init.i ? ' on' : '') + '" data-act="zh-init" data-i="' + x.i + '" type="button">' + x.i + '</button>').join('') + '</div>' +
        '<div class="kicker" style="margin-top:10px">' + init.i + ' + 운모</div>' +
        '<div class="zh-combos">' + init.rows.map(c =>
          '<button class="zh-combo" data-act="zh-combo" data-ch="' + esc(c.ch) + '" type="button">' +
            '<b>' + c.py + '</b><span>' + c.ch + '</span><em>' + c.ko + '</em></button>').join('') + '</div>' +
        '<div class="tiny muted" style="margin-top:8px">성모 b p m f d t n l g k h j q x zh ch sh r z c s y w · 운모 a e i o u ü</div>' +
      '</section>' +

      '<div id="phQuizBox">' + phQuizHTML() + '</div>';
  }

  function toneColor(n) {
    return { 1: '#E0533F', 2: '#E58A2C', 3: '#3E9E63', 4: '#3B72C4' }[n] || '#9A8A78';
  }

  /* ---------------- 파닉스 퀴즈 (무한 반복) ---------------- */
  function phItems(kind) {
    const P = D.phonics;
    if (kind === 'en-letter') return P.letters.map(l => ({ label: l.up, hint: l.kr, em: l.em, speak: l.say, word: l.word }));
    if (kind === 'en-digraph') return P.digraphs.map(g => ({ label: g.g, hint: g.kr, em: g.em, speak: g.say, word: g.word }));
    if (kind === 'ja-kana') {
      const rows = PH.jaset === 'daku' ? D.dakuonRows : PH.jaset === 'katakana' ? D.katakanaRows : D.kanaRows;
      const out = [];
      rows.forEach(r => r.forEach(ch => { if (ch) out.push({ label: ch, speak: ch, hint: '' }); }));
      return out;
    }
    return [];
  }

  function buildPhQ(kind) {
    PHQ.kind = kind;
    PHQ.tries = 0;
    if (kind === 'zh-tone') {
      const grp = D.zhToneGroups[(Math.random() * D.zhToneGroups.length) | 0];
      const n = 1 + ((Math.random() * 4) | 0);
      return { kind: kind, grp: grp, n: n, speak: grp.ch[n - 1], prompt: '🔊 들려주는 소리는 몇 성일까요?', opts: [1, 2, 3, 4] };
    }
    const pool = phItems(kind);
    const ans = pool[(Math.random() * pool.length) | 0];
    const others = shuffle(pool.filter(x => x.label !== ans.label)).slice(0, 3);
    return { kind: kind, ans: ans, speak: ans.speak, prompt: '🔊 소리를 듣고 같은 것을 골라요', opts: shuffle([ans].concat(others)) };
  }

  function phQuizHTML() {
    if (!PHQ.q) {
      return '<div class="ph-hint-card">🎯 위의 <b>소리 듣고 고르기</b>를 누르면 무한 반복 퀴즈가 시작돼요. 틀려도 바로 다음에 다시 나와요.</div>';
    }
    const q = PHQ.q;
    const head = '<div class="ph-head"><h2>🎯 무한 반복 퀴즈</h2><span>점수 ' + PHQ.score + ' · 다시 ' + PHQ.tries + '</span></div>' +
      '<div class="quiz-q">' + q.prompt + '</div>' +
      '<div class="row" style="margin-top:6px"><button class="btn sm soft" data-act="ph-quiz-say" type="button">🔊 다시 듣기</button>' +
      '<button class="btn sm ghost" data-act="ph-quiz-start" data-kind="' + q.kind + '" type="button">다른 문제</button></div>';
    if (q.kind === 'zh-tone') {
      return '<section class="ph-card">' + head + '<div class="opts cols4">' + q.opts.map(n =>
        '<button class="opt tone-opt" data-act="ph-quiz-answer" data-v="' + n + '" type="button"><b>' + n + '성</b><span>' + q.grp.sy[n - 1] + '</span></button>').join('') + '</div>' +
        '<div class="feedback ' + (PHQ.fbClass || '') + '">' + esc(PHQ.fb || '') + '</div></section>';
    }
    return '<section class="ph-card">' + head + '<div class="opts' + (q.kind === 'ja-kana' ? ' cols4' : '') + '">' + q.opts.map((o, i) =>
      '<button class="opt ph-opt" data-act="ph-quiz-answer" data-i="' + i + '" type="button">' +
        '<b class="obig">' + esc(o.label) + '</b>' + (o.hint ? '<span class="k">[' + esc(o.hint) + ']</span>' : '') + (o.em ? '<span class="oem">' + o.em + '</span>' : '') +
      '</button>').join('') + '</div>' +
      '<div class="feedback ' + (PHQ.fbClass || '') + '">' + esc(PHQ.fb || '') + '</div></section>';
  }

  function repaintPhQuiz() {
    const box = document.getElementById('phQuizBox');
    if (box) box.innerHTML = phQuizHTML();
  }

  /* ---------------- 음가 이어듣기 루프 ---------------- */
  function stopLoop() {
    LOOP.on = false;
    if (LOOP.timer) { clearTimeout(LOOP.timer); LOOP.timer = null; }
    document.querySelectorAll('.letter-card.looping').forEach(el => el.classList.remove('looping'));
  }
  function loopStep() {
    if (!LOOP.on) return;
    const items = phItems(LOOP.kind);
    if (!items.length) { stopLoop(); return; }
    LOOP.i = LOOP.i % items.length;
    const it = items[LOOP.i];
    document.querySelectorAll('.letter-card.looping').forEach(el => el.classList.remove('looping'));
    const el = document.getElementById('phc-' + LOOP.i);
    if (el) el.classList.add('looping');
    const lang = LOOP.kind === 'ja-kana' ? 'ja' : 'en';
    G.speak(it.speak, lang, { rate: 0.92, onend: () => { if (LOOP.on) LOOP.timer = setTimeout(loopStep, 500); }, onerror: () => { if (LOOP.on) LOOP.timer = setTimeout(loopStep, 700); } });
    if (!('speechSynthesis' in window)) { LOOP.timer = setTimeout(loopStep, 900); }
    LOOP.i++;
  }

  /* ---------------- 블렌딩 ---------------- */
  function blendParts() {
    const P = D.phonics, b = P.blends.filter(x => x.w === BLEND.w)[0] || P.blends[0];
    return {
      b: b,
      parts: b.w.split('').map(ch => {
        const L = P.letters.filter(x => x.l === ch)[0] || { kr: '', say: ch };
        return { ch: ch, kr: L.kr, say: L.say };
      })
    };
  }
  function blendPlay(i) {
    const { b, parts } = blendParts();
    BLEND.tapped = 0;
    const step = n => {
      if (n >= parts.length) {
        BLEND.tapped = parts.length;
        window.APP.paint({ keepScroll: true });
        setTimeout(() => G.speak(b.w, 'en', { rate: 1 }), 120);
        return;
      }
      BLEND.tapped = n;
      window.APP.paint({ keepScroll: true });
      G.speak(parts[n].say, 'en', { rate: 0.95, onend: () => setTimeout(() => step(n + 1), 180), onerror: () => setTimeout(() => step(n + 1), 320) });
      if (!('speechSynthesis' in window)) setTimeout(() => step(n + 1), 500);
    };
    step(0);
  }
  function stopBlendLoop() {
    BLEND.on = false;
    if (BLEND.timer) { clearTimeout(BLEND.timer); BLEND.timer = null; }
  }

  /* ---------------- 성조 애니메이션 ---------------- */
  function playTone(n) {
    const t = D.zhTones.filter(x => x.n === n)[0];
    if (!t) return;
    const path = document.getElementById('tonePath' + n);
    const ball = document.getElementById('toneBall' + n);
    if (path && ball) {
      const len = path.getTotalLength();
      const t0 = performance.now();
      const dur = 1100;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        const pt = path.getPointAtLength(len * p);
        ball.setAttribute('cx', pt.x); ball.setAttribute('cy', pt.y);
        if (p < 1) requestAnimationFrame(tick);
      };
      ball.setAttribute('cx', 12); ball.setAttribute('cy', 30);
      requestAnimationFrame(tick);
    }
    G.speak(t.ch, 'zh', { rate: 0.85 });
  }

  /* ================================================================ 그림책 */
  function renderBooks(arg) {
    if (arg) {
      const b = G.bookById(arg);
      if (b) return renderReader(b);
      BOOK.id = null;
    }
    const lang = BOOK.lang || 'en';
    BOOK.lang = lang;
    const k = G.kid();
    const nt = G.nextUnit(lang);
    const todayBook = G.makeUnitBook(lang, nt);
    const stories = G.themeBooks(lang);
    const stage = BOOKS.stage || 0;
    const shown = stage ? stories.filter(b => b.stage === stage) : stories;
    const dn = G.doneList(k, lang);
    const mine = G.LANGS[lang].units.filter(u => dn.indexOf(u.id) >= 0).slice(-10).reverse();
    const readN = (k.booksRead || []).length;
    const stages = D.bookStages || [];
    const groups = stage ? [{ id: stage, name: (stages.filter(s => s.id === stage)[0] || {}).name, list: shown }]
      : [1, 2, 3].map(n => ({ id: n, name: (stages.filter(s => s.id === n)[0] || {}).name, list: stories.filter(b => b.stage === n) }));
    return '' +
      '<div class="page-head"><div><h1>📖 그림책</h1><div class="sub">직접 그린 SVG 동화 삽화 · ' + stories.length + '권 (+배운 낱말 그림책) · ' + readN + '권 읽음</div></div></div>' +
      '<div class="lang-tabs">' + LKEYS.map(l =>
        '<button class="' + (l === lang ? 'on' : '') + '" data-act="book-lang" data-lang="' + l + '" type="button">' + flag(l) + ' ' + LANGS[l].name + ' ' + G.themeBooks(l).length + '권</button>').join('') + '</div>' +
      G.soundBar() +
      '<div class="stage-chips">' + stages.map(s => {
        const n = s.id ? stories.filter(b => b.stage === s.id).length : stories.length;
        return '<button class="stage-chip' + (stage === s.id ? ' on' : '') + '" data-act="book-stage" data-stage="' + s.id + '" type="button">' + s.emoji + ' ' + esc(s.name) + ' <b>' + n + '</b></button>';
      }).join('') + '</div>' +
      '<div class="section-title" style="margin-top:8px"><h2>오늘의 낱말 그림책</h2><span class="hint">' + esc(nt.title) + '</span></div>' +
      bookCover(todayBook, (k.booksRead || []).indexOf(todayBook.id) >= 0) +
      groups.map(g => g.list.length ? (
        '<div class="section-title"><h2>' + esc(g.name) + '</h2><span class="hint">' + g.list.length + '권</span></div>' +
        '<div class="book-shelf">' + g.list.map(b => bookCover(b, (k.booksRead || []).indexOf(b.id) >= 0)).join('') + '</div>'
      ) : '').join('') +
      '<div class="section-title"><h2>배운 단어 그림책</h2><span class="hint">' + mine.length + '권</span></div>' +
      (mine.length
        ? '<div class="book-shelf">' + mine.map(u => bookCover(G.makeUnitBook(lang, u), (k.booksRead || []).indexOf('u:' + lang + ':' + u.id) >= 0)).join('') + '</div>'
        : '<div class="empty-note">수업을 마치면 그 단원 낱말로 만든 그림책이 여기 쌓여요.</div>');
  }

  function bookCover(b, read) {
    const sc = window.SCN && b.panels && b.panels[0] && b.panels[0].scene ? window.SCN.cover(b.panels[0].scene) : null;
    return '<button class="book-card" data-act="book-open" data-id="' + esc(b.id) + '" type="button">' +
      '<span class="book-cover' + (sc ? ' art' : '') + '">' + (sc || (b.cover || '📖')) + '</span>' +
      '<span class="book-nm"><b>' + esc(b.title) + '</b><i>' + esc(b.sub || '') + '</i>' +
        (b.stageName ? '<em class="stage-tag">' + esc(b.stageName) + '</em>' : '') + '</span>' +
      (read ? '<span class="read-ok">✓ 읽었어요</span>' : '<span class="read-todo">읽기 ▶</span>') +
    '</button>';
  }

  function renderReader(b) {
    BOOK.id = b.id;
    if (BOOK.lastId !== b.id) { BOOK.lastId = b.id; BOOK.panel = 0; }
    if (!BOOK.heard[b.id]) BOOK.heard[b.id] = {};
    const i = Math.min(BOOK.panel, b.panels.length - 1);
    const p = b.panels[i];
    const heard = BOOK.heard[b.id][i];
    const art = p.scene && window.SCN ? window.SCN.scene(p.scene) : '<div class="em">' + p.em + '</div>';
    return '' +
      '<div class="page-head"><div><h1>📖 ' + esc(b.title) + '</h1><div class="sub">' + flag(b.lang) + ' ' + esc(b.sub || '') +
        (b.stageName ? ' · ' + esc(b.stageName) : '') + ' · ' + (i + 1) + '/' + b.panels.length + '컷</div></div>' +
      '<button class="back-btn" data-act="book-close" type="button">← 서가</button></div>' +
      G.soundBar() +
      '<div class="reader">' +
        '<div class="read-panel art">' + art + '</div>' +
        '<div class="read-text">' +
          '<div class="line">' + esc(p.s) + '</div>' +
          G.pronTag(p.s, b.lang) +
          '<div class="ko">' + esc(p.ko) + '</div>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:10px">' +
          '<button class="btn sm soft" data-act="book-say" data-i="' + i + '" type="button">🔊 듣기</button>' +
          '<button class="btn sm ghost" data-act="book-say" data-slow="1" data-i="' + i + '" type="button">🐢 느리게</button>' +
          '<button class="btn sm ' + (heard ? 'good' : '') + '" data-act="book-heard" data-i="' + i + '" type="button">' + (heard ? '✓ 따라 읽었어요' : '따라 읽었어요') + '</button>' +
        '</div>' +
        '<div class="panel-dots">' + b.panels.map((x, n) => '<i class="' + (n === i ? 'on' : '') + (BOOK.heard[b.id][n] ? ' heard' : '') + '"></i>').join('') + '</div>' +
        (b.keys && b.keys.length ? '<div class="book-keys"><div class="kicker">이 책의 낱말</div>' +
          '<div class="chips">' + b.keys.map(kk =>
            '<button class="wchip" data-act="book-key" data-w="' + esc(kk[0]) + '" type="button">' + esc(kk[0]) + ' <span class="tiny muted">· ' + esc(kk[1]) + '</span></button>').join('') + '</div></div>' : '') +
        '<div class="row" style="justify-content:space-between;margin-top:12px">' +
          '<button class="btn sm" data-act="book-prev" type="button"' + (i === 0 ? ' disabled' : '') + '>← 이전</button>' +
          (i < b.panels.length - 1
            ? '<button class="btn sm primary" data-act="book-next" type="button">다음 컷 →</button>'
            : '<button class="btn sm good" data-act="book-finish" type="button">다 읽었어요 ✓</button>') +
        '</div>' +
        (b.note ? '<p class="tiny muted" style="margin-top:8px">' + esc(b.note) + '</p>' : '') +
        '<p class="tiny muted" style="margin-top:6px">컷마다 🔊 듣기 · 🐢 느리게 · 따라 읽었어요를 눌러요. 마지막 컷에서 ‘다 읽었어요’를 누르면 서가에 도장이 생겨요.</p>' +
      '</div>';
  }

  /* ================================================================ 복습·라디오 */
  function renderReview(sub) {
    const k = G.kid();
    const due = G.dueItems(k);
    const wrongs = k.review.wrong || [];
    const learned = k.review.learned || [];
    const view = sub || RV.tab || 'quiz';
    RV.tab = view;
    const head = '' +
      '<div class="page-head"><div><h1>🔁 복습·라디오</h1><div class="sub">에빙하우스 자동 복습 · 오답 노트 · 흘려듣기 · 3개국 동요 · 숫자 놀이</div></div></div>' +
      '<div class="stat-row">' +
        '<div class="stat"><b>' + (due.learned.length + due.wrong.length) + '</b><span>오늘 복습</span></div>' +
        '<div class="stat"><b>' + wrongs.filter(w => !w.fixed).length + '</b><span>오답 노트</span></div>' +
        '<div class="stat"><b>' + learned.length + '</b><span>배운 낱말</span></div>' +
      '</div>' +
      G.soundBar() +
      '<div class="lang-tabs wrap">' + [['quiz', '🧠 복습 퀴즈'], ['wrong', '📕 오답 노트'], ['radio', '🎧 라디오'], ['song', '🎵 동요관'], ['num', '🔢 숫자 놀이']].map(t =>
        '<button class="' + (view === t[0] ? 'on' : '') + '" data-act="rv-tab" data-tab="' + t[0] + '" type="button">' + t[1] + '</button>').join('') + '</div>';
    if (view === 'wrong') return head + wrongList();
    if (view === 'radio') return head + radioHTML();
    if (view === 'song') return head + songGalleryHTML();
    if (view === 'num') return head + numPlayHTML();
    return head + reviewQuizHTML();
  }

  /* ---------------- 🎵 3개국 동요관 (수업 밖에서도) ---------------- */
  function songGalleryHTML() {
    const lang = LANGS[RS.lang] ? RS.lang : 'en';
    RS.lang = lang;
    const list = window.SONGLAB.listOf(lang);
    let song = RS.id ? window.SONGLAB.byId(RS.id) : null;
    if (!song || song.lang !== lang) { song = list[0]; RS.id = song.id; RS.idx = -1; RS.playing = false; RS.blank = null; }
    const elem = G.bandOf() === 'elem';
    return '<div class="lang-tabs mini">' + LKEYS.map(k =>
        '<button class="' + (lang === k ? 'on' : '') + '" data-act="rsong-lang" data-lang="' + k + '" type="button">' + flag(k) + ' ' + LANGS[k].name + '</button>').join('') + '</div>' +
      '<div class="song-rows">' + list.map(s =>
        '<button class="song-row' + (s.id === song.id ? ' on' : '') + '" data-act="rsong-pick" data-id="' + s.id + '" type="button">' +
          '<span class="em">' + s.em + '</span>' +
          '<span class="sr-t"><b>' + esc(s.title) + '</b><span>' + esc(s.ko) + '</span></span>' +
          '<span class="tiny muted">' + s.lines.length + '줄</span>' +
        '</button>').join('') + '</div>' +
      window.SONGLAB.songCardHTML(song, RS, { box: 'rsongCard', line: 'rsong-line', play: 'rsong-play', stop: 'rsong-stop' }) +
      (elem
        ? '<div class="kicker" style="margin-top:14px">✏️ 가사 빈칸 채우기 <span class="tiny muted">· 초등반 보너스</span></div>' +
          window.SONGLAB.blankHTML(ensureRSongBlank(), { blank: 'rsong-blank', blankNext: 'rsong-blank-next' })
        : '<p class="tiny muted" style="margin-top:10px">🦋 동요는 유아반도 그대로 불러요. 가사 빈칸 채우기는 ' + BANDS.elem.emoji + ' 초등반에서 열려요.</p>');
  }
  function ensureRSongBlank() {
    if (!RS.blank || RS.blank.song !== RS.id) RS.blank = window.SONGLAB.makeBlank(RS.lang, window.SONGLAB.byId(RS.id));
    return RS.blank;
  }
  function paintRSong() {
    const card = document.getElementById('rsongCard');
    if (!card) return;
    const lines = card.querySelectorAll('.song-line');
    Array.prototype.forEach.call(lines, (el, i) => {
      el.classList.toggle('on', RS.idx >= 0 && i === RS.idx);
      el.classList.toggle('sung', RS.idx >= 0 && i < RS.idx);
    });
    const main = card.querySelector('.song-ctrl .btn');
    if (main) {
      main.textContent = RS.playing ? '⏹ 멈춤' : '▶ 같이 부르기';
      main.dataset.act = RS.playing ? 'rsong-stop' : 'rsong-play';
    }
  }
  function rsongPlay(from) {
    const song = window.SONGLAB.byId(RS.id);
    if (!song) return;
    RS.playing = true;
    RS.idx = Math.max(0, from || 0);
    rsongStep();
  }
  let RSONG_SEQ = 0;
  function rsongStep() {
    const song = window.SONGLAB.byId(RS.id);
    if (!song || !RS.playing) return;
    if (RS.idx >= song.lines.length) {
      RS.playing = false; RS.idx = -1;
      paintRSong();
      G.chimeStamp();
      G.toast('한 곡 다 불렀어요! 🎵');
      return;
    }
    paintRSong();
    const line = song.lines[RS.idx];
    const my = ++RSONG_SEQ;
    let moved = false;
    RS.tok = my;
    const next = () => {
      if (moved || !RS.playing || RS.tok !== my) return;
      moved = true;
      RS.idx++;
      setTimeout(() => { if (RS.playing) rsongStep(); }, 240);
    };
    const okSpeech = G.speak(line.t, RS.lang, { rate: 0.9, onend: next });
    if (!okSpeech) { RS.playing = false; RS.idx = -1; paintRSong(); return; }
    setTimeout(next, 1500 + String(line.t).length * 110);
  }
  function stopSong() {
    RS.playing = false;
    RS.idx = -1;
    G.stopSpeak();
    paintRSong();
  }

  /* ---------------- 🔢 외국어 숫자 놀이 (수업 밖에서도) ---------------- */
  function nextNum() {
    const lang = RNU.lang === 'all' ? LKEYS[Math.floor(Math.random() * LKEYS.length)] : RNU.lang;
    RNU.band = G.bandOf();
    RNU.q = window.SONGLAB.question(lang, RNU.band);
    RNU.state = ''; RNU.picked = null;
    return RNU.q;
  }
  function ensureRNum() {
    if (!RNU.q) nextNum();
    else if (RNU.band !== G.bandOf()) nextNum();
    else if (RNU.lang !== 'all' && RNU.q.lang !== RNU.lang) nextNum();
    return RNU.q;
  }
  function numPlayHTML() {
    const q = ensureRNum();
    const band = G.bandOf();
    const chips = window.SONGLAB.NUM_WORDS[q.lang].map(w =>
      '<button class="wchip numchip" data-speak="numword" data-i="' + (w.n - 1) + '" data-lang="' + q.lang + '" type="button">' +
        '<b>' + w.n + '</b> ' + esc(w.w) + (w.sub ? ' <span class="tiny muted">' + esc(w.sub) + '</span>' : '') + '</button>').join('');
    return '<div class="lang-tabs mini">' + ['all'].concat(LKEYS).map(k =>
        '<button class="' + (RNU.lang === k ? 'on' : '') + '" data-act="rnum-lang" data-lang="' + k + '" type="button">' + (k === 'all' ? '🌍 전체' : flag(k) + ' ' + LANGS[k].name) + '</button>').join('') + '</div>' +
      '<div class="card pad">' +
        '<div class="kicker">' + flag(q.lang) + ' ' + BANDS[band].emoji + ' ' + BANDS[band].name + ' 숫자 놀이 · 맞힌 ' + (RNU.ok || 0) + '문제</div>' +
        '<div class="tiny muted" style="margin-top:2px">' + (band === 'pre' ? '그림을 세고 그 나라 말 숫자를 골라요.' : '외국어 숫자 말로 셈을 풀어요.') + ' 풀 때마다 새 문제가 나와요.</div>' +
        '<div id="numPlayBox">' + window.SONGLAB.numBoxHTML(q, RNU, NUM_P) + '</div>' +
        '<div class="num-chips">' + chips + '</div>' +
      '</div>';
  }
  function paintNumPlay() {
    const box = document.getElementById('numPlayBox');
    if (box) box.innerHTML = window.SONGLAB.numBoxHTML(ensureRNum(), RNU, NUM_P);
  }

  function wrongList() {
    const k = G.kid();
    const ws = (k.review.wrong || []).slice().reverse();
    if (!ws.length) return '<div class="empty-note">아직 오답이 없어요. 3교시 퀴즈에서 틀린 문제가 여기 자동으로 쌓여요.</div>';
    return '<div class="wrong-list">' + ws.map(w =>
      '<div class="wrong-item' + (w.fixed ? ' fixed' : '') + '">' +
        '<div class="wi-head"><span class="em">' + (w.em || '📝') + '</span>' +
          '<div><b>' + esc(w.w || w.answer) + '</b><span>' + esc(w.prompt) + '</span></div>' +
          '<span class="times">' + (w.fixed ? '✓ 고침' : (w.times || 1) + '번') + '</span></div>' +
        '<div class="wi-foot"><span class="tiny muted">' + flag(w.lang) + ' ' + esc(w.at || '') + ' · 정답 ' + esc(w.answer) + '</span>' +
          '<span class="row" style="gap:6px">' +
            '<button class="say-mini" data-act="wrong-mic" data-id="' + w.id + '" type="button" aria-label="따라 말하기">🎤</button>' +
            '<button class="btn sm ghost" data-act="wrong-say" data-id="' + w.id + '" type="button">🔊</button>' +
            '<button class="btn sm ghost" data-act="wrong-del" data-id="' + w.id + '" type="button">지우기</button>' +
          '</span></div>' +
      '</div>').join('') + '</div>' +
      '<div class="row" style="margin-top:10px"><button class="btn sm primary" data-act="rv-start-wrong" type="button">틀린 문제만 다시 풀기</button>' +
      '<button class="btn sm ghost" data-act="wrong-clear" type="button">오답 노트 비우기</button></div>';
  }

  function reviewQueue(mode) {
    const k = G.kid();
    const due = G.dueItems(k);
    const items = [];
    due.learned.forEach(x => items.push({ kind: 'learned', id: x.id, lang: x.lang, w: x.w, ko: x.ko, em: x.em, unit: x.unit }));
    due.wrong.forEach(x => items.push({ kind: 'wrong', id: x.id, lang: x.lang, w: x.w || x.answer, ko: x.ko || '', em: x.em, unit: x.unit, answer: x.answer }));
    let pool = items;
    if (mode === 'wrong') pool = items.filter(x => x.kind === 'wrong');
    if (!pool.length) {
      pool = (k.review.learned || []).slice(-8).reverse().map(x => ({ kind: 'learned', id: x.id, lang: x.lang, w: x.w, ko: x.ko, em: x.em, unit: x.unit }));
    }
    const qs = shuffle(pool).slice(0, 8).map(it => {
      const isMean = Math.random() < 0.5 && !!it.ko;
      const answer = isMean ? it.ko : (it.kind === 'wrong' ? it.answer : it.w);
      let opts;
      if (isMean) {
        const others = uniq(G.LANGS[it.lang].units.map(u => G.cleanKo(u.wordKo))).filter(v => v && v !== it.ko && v.length <= 8);
        opts = shuffle([it.ko].concat(shuffle(others).slice(0, 3))).map(v => ({ v: v, label: v }));
      } else {
        const others = uniq(G.LANGS[it.lang].units.map(u => u.word)).filter(v => v && v !== answer);
        opts = shuffle([answer].concat(shuffle(others).slice(0, 3))).map(v => ({ v: v, label: v }));
      }
      return {
        item: it, lang: it.lang,
        prompt: isMean ? '🔊 이 낱말의 뜻을 골라요' : '🔊 들려주는 낱말과 같은 것을 골라요',
        audio: it.w || answer, answer: answer, opts: opts
      };
    });
    return qs;
  }

  function reviewQuizHTML() {
    const k = G.kid();
    if (!RV.qs.length && !RV.done) {
      const due = G.dueItems(k);
      const n = due.learned.length + due.wrong.length;
      return '<div class="card pad" style="text-align:center">' +
        '<div style="font-size:34px">🧠</div>' +
        '<h2 style="font-size:16px;margin-top:6px">' + (n ? '오늘 복습할 낱말 ' + n + '개' : '오늘은 새로 복습할 낱말이 없어요') + '</h2>' +
        '<p class="tiny muted" style="margin-top:4px">' + (n ? '어제·3일 전·7일 전에 배운 낱말과 틀린 문제가 기다리고 있어요.' : '배운 낱말로 가볍게 연습해 볼 수 있어요.') + '</p>' +
        '<div class="row" style="justify-content:center;margin-top:12px">' +
          '<button class="btn primary" data-act="rv-start" data-mode="due" type="button">' + (n ? '복습 시작 🧠' : '배운 낱말로 연습') + '</button>' +
          ((k.review.wrong || []).filter(w => !w.fixed).length ? '<button class="btn" data-act="rv-start" data-mode="wrong" type="button">틀린 문제만</button>' : '') +
        '</div>' +
        '<p class="tiny muted" style="margin-top:10px">복습 일정: 배운 날 → 1일 뒤 → 3일 뒤 → 7일 뒤 → 14일 뒤</p>' +
      '</div>';
    }
    if (RV.done) {
      return '<div class="card pad" style="text-align:center">' +
        '<div style="font-size:34px">' + (RV.score >= RV.qs.length ? '🏆' : '🌟') + '</div>' +
        '<h2 style="font-size:16px;margin-top:6px">복습 완료 · ' + RV.score + ' / ' + RV.qs.length + '</h2>' +
        '<p class="tiny muted" style="margin-top:4px">맞힌 낱말은 다음 복습일이 뒤로 밀려요. 틀린 낱말은 내일 다시 만나요.</p>' +
        '<div class="row" style="justify-content:center;margin-top:12px">' +
          '<button class="btn primary" data-act="rv-restart" type="button">한 번 더</button>' +
          '<button class="btn" data-act="rv-tab" data-tab="radio" type="button">🎧 라디오 듣기</button>' +
        '</div></div>';
    }
    const q = RV.qs[RV.i];
    if (!q) return '<div class="empty-note">문제가 없어요.</div>';
    return '<div class="period-card">' +
      '<div class="kicker">' + flag(q.lang) + ' ' + (RV.i + 1) + ' / ' + RV.qs.length + ' 문제 · 맞힌 ' + RV.score + '</div>' +
      '<div class="quiz-q">' + q.prompt + '</div>' +
      '<div class="row" style="margin-top:6px"><button class="btn sm soft" data-act="rv-say" type="button">🔊 다시 듣기</button>' +
        '<button class="btn sm ghost" data-act="rv-mic" type="button">🎤 말해보기</button></div>' +
      '<div class="opts">' + q.opts.map((o, i) =>
        '<button class="opt" data-act="rv-answer" data-i="' + i + '" type="button">' + esc(o.label) + '</button>').join('') + '</div>' +
      '<div class="feedback ' + (RV.fbClass || '') + '">' + esc(RV.fb || '') + '</div>' +
    '</div>';
  }

  function startReview(mode) {
    RV.qs = reviewQueue(mode);
    RV.i = 0; RV.score = 0; RV.done = false; RV.fb = ''; RV.fbClass = ''; RV.tries = 0;
    repaint();
    setTimeout(() => { const q = RV.qs[0]; if (q) G.speak(q.audio, q.lang, { rate: 0.95 }); }, 200);
  }

  /* ---------------- 라디오 ---------------- */
  function radioTracks(langFilter) {
    const k = G.kid();
    const all = [];
    LKEYS.forEach(lk => {
      if (langFilter !== 'all' && langFilter !== lk) return;
      D.radioIntro[lk].forEach(x => all.push({ lang: lk, text: x.text, kr: x.kr }));
      const learned = (k.review.learned || []).filter(x => x.lang === lk).slice(-10);
      learned.forEach(x => all.push({ lang: lk, text: x.w, kr: x.ko }));
      const done = G.doneList(k, lk);
      G.LANGS[lk].units.filter(u => done.indexOf(u.id) >= 0).slice(-6).forEach(u => {
        if (u.sent && u.sent.length < 60) all.push({ lang: lk, text: u.sent, kr: u.sentKo });
      });
    });
    return all.length ? all : [{ lang: 'en', text: 'Good morning!', kr: '좋은 아침!' }];
  }
  function radioHTML() {
    const r = RADIO;
    const tracks = radioTracks(r.lang);
    const idx = r.idx % tracks.length;
    const tr = tracks[idx];
    return '' +
      '<div class="lang-tabs mini">' + ['all'].concat(LKEYS).map(lk =>
        '<button class="' + (r.lang === lk ? 'on' : '') + '" data-act="radio-lang" data-lang="' + lk + '" type="button">' + (lk === 'all' ? '🌍 전체' : flag(lk) + ' ' + LANGS[lk].name) + '</button>').join('') + '</div>' +
      '<div class="radio-box">' +
        '<div class="src">' + flag(tr.lang) + ' ' + esc(D.teachers[tr.lang].name) + ' · ' + (idx + 1) + '/' + tracks.length + '</div>' +
        '<div class="txt">' + esc(tr.text) + '</div>' +
        G.pronTag(tr.text, tr.lang) +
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
        '<div class="row" style="justify-content:center;margin-top:6px">' +
          '<button class="btn sm" data-act="radio-mic" type="button" style="background:#FFF6E9;color:#B4553F">🎤 따라 말해보기</button>' +
        '</div>' +
      '</div>' +
      '<div class="track-list">' + tracks.slice(0, 24).map((x, i) =>
        '<button class="track' + (i === idx ? ' on' : '') + '" data-act="radio-go" data-i="' + i + '" type="button">' +
          '<span class="no">' + (i + 1) + '</span><span><b>' + esc(x.text) + '</b><br><span>' + esc(x.kr) + '</span></span>' +
          '<span>' + flag(x.lang) + '</span>' +
        '</button>').join('') + '</div>';
  }
  function radioPlay() {
    const r = RADIO;
    const tracks = radioTracks(r.lang);
    if (!tracks.length) return;
    const tr = tracks[r.idx % tracks.length];
    r.playing = true;
    paintRadioLight();
    G.speak(tr.text, tr.lang, {
      onend: () => {
        if (!r.playing) return;
        if (!r.auto) { r.playing = false; paintRadioLight(); return; }
        r.idx = (r.idx + 1) % tracks.length;
        setTimeout(() => { if (r.playing) { repaint({ keepScroll: true }); radioPlay(); } }, 700);
      }
    });
  }
  function stopRadio() { RADIO.playing = false; G.stopSpeak(); }
  function paintRadioLight() {
    const wave = document.querySelector('.wave');
    if (wave) wave.classList.toggle('play', RADIO.playing);
    const main = document.querySelector('[data-act="radio-play"]');
    if (main) main.textContent = RADIO.playing ? '⏸' : '▶';
  }

  /* ================================================================ 학부모 */
  function renderParentDash() {
    const body = document.getElementById('parentBody');
    if (!body) return;
    body.innerHTML = Object.keys(G.S.kids).map(id => {
      const k = G.S.kids[id], bb = BANDS[k.band] || BANDS.pre;
      const todayLangs = LKEYS.filter(l => G.stampsToday(k, l));
      const week = G.stampsOf(k).filter(s => s.d >= G.weekStartKey()).length;
      const month = G.stampsOf(k).filter(s => s.d.indexOf(G.monthPrefix()) === 0).length;
      const claims = k.claims.filter(c => !c.paid);
      const due = G.dueItems(k);
      const wrongs = (k.review.wrong || []).filter(w => !w.fixed);
      return '<div class="pk">' +
        '<div class="pk-head"><span class="av">' + esc(k.avatar) + '</span><b>' + esc(k.name) + '</b>' +
          '<span class="band-tag">' + bb.emoji + ' ' + bb.name + '</span>' +
          '<span class="now">' + (todayLangs.length ? '오늘 ✓ ' + todayLangs.map(l => flag(l)).join('') : '오늘 아직') + '</span></div>' +
        '<div class="pk-stats">' +
          '<div class="pk-stat"><b>' + week + '</b><span>이번 주 도장</span></div>' +
          '<div class="pk-stat"><b>' + month + '</b><span>이번 달</span></div>' +
          '<div class="pk-stat"><b>' + G.stampsOf(k).length + '</b><span>전체 도장</span></div>' +
        '</div>' +
        '<div class="pk-lines">' +
          '<div class="pk-line"><span>오늘 미션</span><b>' + (k.mission && k.mission.d === G.today() && k.mission.text ? esc(k.mission.text) : '아직 없어요') + '</b></div>' +
          '<div class="pk-line"><span>복습 대기</span><b>' + (due.learned.length + due.wrong.length) + '개 · 오답 ' + wrongs.length + '</b></div>' +
          '<div class="pk-line"><span>읽은 그림책</span><b>' + (k.booksRead || []).length + '권</b></div>' +
          '<div class="pk-line"><span>⚡ 스피드(일)</span><b>' + LKEYS.map(l => flag(l) + ' ' + G.speedDone(k, l).done + '/' + G.speedDone(k, l).total).join(' · ') + '</b></div>' +
          '<div class="pk-line"><span>여권 도장</span><b>' + LKEYS.map(l => flag(l) + ' ' + G.stampsOf(k).filter(s => s.lang === l).length).join(' · ') + '</b></div>' +
        '</div>' +
        LKEYS.map(l => {
          const p = G.progOf(k, l);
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
            G.RATES.map(r => '<option value="' + r.v + '"' + (k.rate === r.v ? ' selected' : '') + '>' + r.emoji + ' ' + r.v.toFixed(2) + 'x · ' + r.label + '</option>').join('') +
          '</select>' +
          '<button class="btn sm ghost" data-act="reset" data-kid="' + id + '" type="button" style="margin-left:auto">진도 초기화</button>' +
        '</div>' +
      '</div>';
    }).join('') +
    '<p class="tiny muted">도장·진도·복습 기록은 이 기기 브라우저에만 저장돼요. 초기화하면 되돌릴 수 없어요.</p>' +
    '<div class="row" style="margin-top:6px"><button class="btn wide" data-close="parentModal" type="button">닫기</button></div>';
  }

  /* ================================================================ 프로필 */
  function renderProfileModal() {
    const list = document.getElementById('kidList');
    if (!list) return;
    const k = G.kid(), b = BANDS[G.bandOf()];
    list.innerHTML = Object.keys(G.S.kids).map(id => {
      const x = G.S.kids[id], bb = BANDS[x.band] || BANDS.pre;
      const p = G.progOf(x, 'en');
      return '<button class="kid-row' + (id === G.S.active ? ' on' : '') + '" data-act="switch-kid" data-id="' + id + '" type="button">' +
        '<span class="av">' + esc(x.avatar) + '</span>' +
        '<span><b>' + esc(x.name) + ' <span class="band-tag">' + bb.emoji + ' ' + bb.name + '</span></b>' +
        '<span>도장 ' + G.stampsOf(x).length + ' · 영어 ' + p.done + '/' + p.total + '</span></span>' +
        (id === G.S.active ? '<span class="now">등원 중</span>' : '') +
      '</button>';
    }).join('');
    const bandBox = document.getElementById('bandSwitch');
    if (bandBox) {
      bandBox.innerHTML = '<p class="tiny muted" style="margin-bottom:6px">' + esc(k.name) + '의 반 · ' + b.desc + '</p>' +
        ['pre', 'elem'].map(id => '<button class="band-btn' + (k.band === id ? ' on' : '') + '" data-act="set-band" data-band="' + id + '" type="button">' +
          BANDS[id].emoji + ' ' + BANDS[id].name + ' <span>' + BANDS[id].ages + '</span></button>').join('');
    }
    const sel = document.getElementById('newKidAvatar');
    if (sel && !sel.options.length) sel.innerHTML = D.avatars.map(a => '<option value="' + a + '">' + a + '</option>').join('');
  }

  /* ================================================================ 액션 */
  function speakKind(kind, i, el) {
    if (kind === 'mission') {
      const u = G.nextUnit(MISSION_LANG.v);
      return G.speak(G.sentencePack(MISSION_LANG.v, u, 1)[0].s, MISSION_LANG.v, { rate: el && el.dataset.slow ? 0.62 : 1 });
    }
    if (kind === 'book') {
      const b = G.bookById(BOOK.id);
      if (!b) return false;
      return G.speak(b.panels[i].s, b.lang, { rate: el && el.dataset.slow ? 0.62 : 1 });
    }
    if (kind === 'rv') {
      const q = RV.qs[RV.i];
      return q ? G.speak(q.audio, q.lang, { rate: 0.95 }) : false;
    }
    if (kind === 'numword') {
      const lang = el && el.dataset.lang ? el.dataset.lang : 'en';
      const nw = window.SONGLAB.numWord(lang, (i || 0) + 1);
      return G.speak(nw.w, lang, { rate: 0.85 });
    }
    if (kind === 'wrong') {
      const k = G.kid();
      const w = (k.review.wrong || []).filter(x => x.id === el.dataset.id)[0];
      return w ? G.speak(w.w || w.answer, w.lang, { rate: 0.9 }) : false;
    }
    return false;
  }

  function handleAct(el) {
    const act = el.dataset.act;
    if (act === 'course') { G.setCourse(el.dataset.c); repaint(); return true; }
    if (act === 'curl-sp') {
      CUR.lang = el.dataset.lang;
      PH.lang = el.dataset.lang;
      location.hash = '#/speed/' + el.dataset.lang;
      repaint();
      return true;
    }
    if (act === 'sp-go') {
      const lang = LANGS[el.dataset.lang] ? el.dataset.lang : (LANGS[CUR.lang] ? CUR.lang : 'en');
      const u = el.dataset.unit ? G.unitById(lang, el.dataset.unit) : G.nextSpeedUnit(lang);
      if (!u) { G.toast('스피드 코스를 모두 완주했어요! 🎉'); return true; }
      location.hash = '#/class/' + lang + '/' + u.id;
      return true;
    }
    if (act === 'book-stage') { BOOKS.stage = Number(el.dataset.stage) || 0; repaint({ keepScroll: true }); return true; }
    if (act === 'book-key') {
      const b = G.bookById(BOOK.id);
      if (b) G.speak(el.dataset.w, b.lang, { rate: 0.9 });
      return true;
    }
    if (act === 'mission-lang') { MISSION_LANG.v = el.dataset.lang; repaint({ keepScroll: true }); return true; }
    if (act === 'mission-say') {
      const u = G.nextUnit(MISSION_LANG.v);
      G.speak(G.sentencePack(MISSION_LANG.v, u, 1)[0].s, MISSION_LANG.v, { rate: el.dataset.slow ? 0.62 : 1 });
      return true;
    }
    if (act === 'mission-check') {
      const k = G.kid(), lang = MISSION_LANG.v, u = G.nextUnit(lang);
      const m = G.missionFor(lang, u);
      k.mission = { d: G.today(), text: m.text, say: m.say, lang: lang, done: true };
      G.save(); G.chimeGood(); G.toast('오늘의 생활 회화 미션 완료!');
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'pass-toggle') { PASS_OPEN = !PASS_OPEN; repaint({ keepScroll: true }); return true; }
    if (act === 'sec') { SEC_OPEN[el.dataset.sec] = !SEC_OPEN[el.dataset.sec]; repaint({ keepScroll: true }); return true; }
    if (act === 'curl') { CUR.q = window.__curQ = ''; CUR.lang = el.dataset.lang; location.hash = '#/curriculum/' + CUR.lang; repaint(); return true; }
    if (act === 'resume') { location.hash = '#/class/' + el.dataset.lang; return true; }

    /* ---- 파닉스 ---- */
    if (act === 'ph-lang') { stopLoop(); stopBlendLoop(); PH.lang = el.dataset.lang; PHQ.q = null; PHQ.fb = ''; repaint({ keepScroll: true }); return true; }
    if (act === 'ph-letter') {
      PH.letterIdx = Number(el.dataset.i);
      const l = D.phonics.letters[PH.letterIdx];
      G.speak(l.say, 'en', { rate: 0.9 });
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'ph-say-letter') { const l = D.phonics.letters[PH.letterIdx]; G.speak(l.say, 'en', { rate: 0.85 }); return true; }
    if (act === 'ph-say-word') { const l = D.phonics.letters[PH.letterIdx]; G.speak(l.word, 'en', { rate: 0.95 }); return true; }
    if (act === 'ph-digraph') {
      const g = D.phonics.digraphs[Number(el.dataset.i)];
      G.speak(g.say, 'en', { rate: 0.9, onend: () => setTimeout(() => G.speak(g.word, 'en', { rate: 0.95 }), 260) });
      G.chimeSoft();
      return true;
    }
    if (act === 'ph-loop') {
      const kind = el.dataset.kind;
      if (LOOP.on && LOOP.kind === kind) { stopLoop(); repaint({ keepScroll: true }); return true; }
      stopLoop();
      LOOP.on = true; LOOP.kind = kind; LOOP.i = 0;
      repaint({ keepScroll: true });
      setTimeout(loopStep, 200);
      return true;
    }
    if (act === 'ph-quiz-start') {
      stopLoop();
      const kind = el.dataset.kind;
      PHQ.q = buildPhQ(kind); PHQ.fb = ''; PHQ.fbClass = ''; PHQ.tries = 0;
      repaintPhQuiz();
      setTimeout(() => G.speak(PHQ.q.speak, kind === 'ja-kana' ? 'ja' : kind === 'zh-tone' ? 'zh' : 'en', { rate: 0.9 }), 260);
      return true;
    }
    if (act === 'ph-quiz-say') {
      const q = PHQ.q; if (!q) return true;
      G.speak(q.speak, q.kind === 'ja-kana' ? 'ja' : q.kind === 'zh-tone' ? 'zh' : 'en', { rate: 0.9 });
      return true;
    }
    if (act === 'ph-quiz-answer') {
      const q = PHQ.q; if (!q) return true;
      let ok = false;
      if (q.kind === 'zh-tone') ok = Number(el.dataset.v) === q.n;
      else ok = q.opts[Number(el.dataset.i)] && q.opts[Number(el.dataset.i)].label === q.ans.label;
      if (ok) {
        PHQ.score++; PHQ.fb = '정답! ' + (q.kind === 'zh-tone' ? q.grp.sy[q.n - 1] + ' · ' + q.grp.ko[q.n - 1] + ' (' + q.n + '성)' : (q.ans.label + (q.ans.hint ? ' [' + q.ans.hint + ']' : '')));
        PHQ.fbClass = 'ok';
        G.chimeGood();
        const nextKind = q.kind;
        setTimeout(() => {
          PHQ.q = buildPhQ(nextKind); PHQ.fb = ''; PHQ.fbClass = ''; PHQ.tries = 0;
          repaintPhQuiz();
          setTimeout(() => { const nq = PHQ.q; if (nq) G.speak(nq.speak, nq.kind === 'ja-kana' ? 'ja' : nq.kind === 'zh-tone' ? 'zh' : 'en', { rate: 0.9 }); }, 220);
        }, 850);
      } else {
        PHQ.tries++;
        PHQ.fb = '다시 들어 볼까요? 🎧'; PHQ.fbClass = 'no';
        el.classList.add('bad');
        setTimeout(() => el.classList.remove('bad'), 460);
        G.speak(q.speak, q.kind === 'ja-kana' ? 'ja' : q.kind === 'zh-tone' ? 'zh' : 'en', { rate: 0.62 });
        repaintPhQuiz();
      }
      return true;
    }
    if (act === 'blend-word') {
      stopBlendLoop();
      BLEND.w = el.dataset.w; BLEND.tapped = 0;
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'blend-blk') {
      const i = Number(el.dataset.i);
      const { parts } = blendParts();
      if (i === BLEND.tapped) {
        BLEND.tapped = i + 1;
        G.speak(parts[i].say, 'en', { rate: 0.9 });
        if (BLEND.tapped >= parts.length && !BLEND.on) {
          setTimeout(() => G.speak(parts.map(p => p.say).join(' ') + ' ' + BLEND.w, 'en', { rate: 0.9 }), 420);
          G.chimeGood();
        }
        repaint({ keepScroll: true });
      } else {
        G.speak(parts[i].say, 'en', { rate: 0.9 });
      }
      return true;
    }
    if (act === 'blend-reset') { BLEND.tapped = 0; repaint({ keepScroll: true }); return true; }
    if (act === 'blend-play') { blendPlay(0); return true; }
    if (act === 'blend-loop') {
      if (BLEND.on) { stopBlendLoop(); repaint({ keepScroll: true }); return true; }
      BLEND.on = true;
      const tick = () => {
        if (!BLEND.on) return;
        blendPlay(0);
        const { parts } = blendParts();
        BLEND.timer = setTimeout(tick, 1400 + parts.length * 900);
      };
      repaint({ keepScroll: true });
      tick();
      return true;
    }
    if (act === 'ja-set') { PH.jaset = el.dataset.set; PHQ.q = null; repaint({ keepScroll: true }); if (window.C) window.C.afterPaint(); return true; }
    if (act === 'ja-kana') {
      PH.kana = el.dataset.ch;
      G.speak(PH.kana, 'ja', { rate: 0.85 });
      repaint({ keepScroll: true });
      if (window.C) setTimeout(window.C.afterPaint, 0);
      return true;
    }
    if (act === 'ja-say') { G.speak(PH.kana, 'ja', { rate: 0.8 }); return true; }
    if (act === 'ja-clear') { if (window.C) window.C.clearTrace('kanaInk'); return true; }
    if (act === 'zh-tone') { playTone(Number(el.dataset.n)); return true; }
    if (act === 'zh-tone-all') {
      const list = D.zhTones;
      list.forEach((t, i) => setTimeout(() => playTone(t.n), i * 1400));
      return true;
    }
    if (act === 'zh-init') { PH.zhInit = el.dataset.i; repaint({ keepScroll: true }); return true; }
    if (act === 'zh-combo') {
      G.speak(el.dataset.ch, 'zh', { rate: 0.85 });
      return true;
    }

    /* ---- 그림책 ---- */
    if (act === 'book-lang') { BOOK.lang = el.dataset.lang; repaint({ keepScroll: true }); return true; }
    if (act === 'book-open') {
      BOOK.id = el.dataset.id; BOOK.panel = 0;
      location.hash = '#/books/' + encodeURIComponent(BOOK.id);
      return true;
    }
    if (act === 'book-close') { BOOK.id = null; location.hash = '#/books'; repaint(); return true; }
    if (act === 'book-say') {
      const b = G.bookById(BOOK.id);
      if (b) G.speak(b.panels[Number(el.dataset.i)].s, b.lang, { rate: el.dataset.slow ? 0.62 : 1 });
      return true;
    }
    if (act === 'book-heard') {
      const b = G.bookById(BOOK.id);
      if (!b) return true;
      const i = Number(el.dataset.i);
      BOOK.heard[b.id][i] = !BOOK.heard[b.id][i];
      G.chimeSoft();
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'book-prev') { BOOK.panel = Math.max(0, BOOK.panel - 1); repaint({ keepScroll: true }); return true; }
    if (act === 'book-next') {
      const b = G.bookById(BOOK.id);
      if (!b) return true;
      BOOK.panel = Math.min(b.panels.length - 1, BOOK.panel + 1);
      repaint({ keepScroll: true });
      setTimeout(() => G.speak(b.panels[BOOK.panel].s, b.lang, { rate: 1 }), 200);
      return true;
    }
    if (act === 'book-finish') {
      const b = G.bookById(BOOK.id);
      if (!b) return true;
      const k = G.kid();
      if ((k.booksRead || []).indexOf(b.id) < 0) k.booksRead.push(b.id);
      G.save(); G.chimeStamp(); G.confetti();
      G.toast('그림책 한 권을 읽었어요! 📖');
      BOOK.id = null; location.hash = '#/books'; repaint();
      return true;
    }

    /* ---- 복습·라디오 ---- */
    if (act === 'rv-tab') { G.stopSay(); stopRadio(); stopSong(); RV.tab = el.dataset.tab; repaint({ keepScroll: true }); return true; }
    if (act === 'rsong-lang') { stopSong(); RS.lang = el.dataset.lang; RS.id = null; RS.blank = null; repaint({ keepScroll: true }); return true; }
    if (act === 'rsong-pick') {
      stopSong();
      RS.id = el.dataset.id; RS.idx = -1; RS.blank = null;
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'rsong-play') { rsongPlay(0); return true; }
    if (act === 'rsong-stop') { stopSong(); return true; }
    if (act === 'rsong-line') {
      const i = Number(el.dataset.i);
      const song = window.SONGLAB.byId(RS.id);
      if (!song || !song.lines[i]) return true;
      stopSong();
      RS.idx = i;
      paintRSong();
      G.speak(song.lines[i].t, RS.lang, { rate: 0.9 });
      return true;
    }
    if (act === 'rsong-blank') {
      const b = ensureRSongBlank();
      if (!b || b.state) return true;
      const i = Number(el.dataset.i), o = b.opts[i];
      b.picked = i;
      b.state = o && o.ok ? 'ok' : 'no';
      if (b.state === 'ok') { G.chimeGood(); G.speak(b.word, RS.lang, { rate: 0.9 }); }
      else { G.chimeSoft(); G.speak(b.word, RS.lang, { rate: 0.7 }); }
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'rsong-blank-next') {
      const prev = RS.blank && RS.blank.lineIdx;
      RS.blank = window.SONGLAB.makeBlank(RS.lang, window.SONGLAB.byId(RS.id), prev);
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'rnum-lang') {
      RNU.lang = el.dataset.lang;
      RNU.q = null; RNU.state = ''; RNU.picked = null;
      repaint({ keepScroll: true });
      return true;
    }
    if (act === 'rnum-answer') {
      const q = ensureRNum();
      if (!q || RNU.state) return true;
      const i = Number(el.dataset.i), o = q.opts[i];
      RNU.picked = i;
      if (o && o.v === String(q.res)) {
        RNU.state = 'ok'; RNU.ok = (RNU.ok || 0) + 1;
        G.chimeGood();
        G.speak(q.praise, q.lang, { rate: 0.95 });
      } else {
        RNU.state = 'no'; RNU.tries = (RNU.tries || 0) + 1;
        G.chimeSoft();
        G.speak(q.answerWord.w, q.lang, { rate: 0.7 });
      }
      paintNumPlay();
      return true;
    }
    if (act === 'rnum-next') { nextNum(); paintNumPlay(); return true; }
    if (act === 'rnum-say') {
      const q = ensureRNum();
      if (q) G.speak(q.prompt, q.lang, { rate: 0.92 });
      return true;
    }
    if (act === 'rv-start') { startReview(el.dataset.mode || 'due'); return true; }
    if (act === 'rv-start-wrong') { RV.tab = 'quiz'; startReview('wrong'); return true; }
    if (act === 'rv-restart') { startReview('due'); return true; }
    if (act === 'rv-say') { const q = RV.qs[RV.i]; if (q) G.speak(q.audio, q.lang, { rate: 0.95 }); return true; }
    if (act === 'rv-mic') {
      const q = RV.qs[RV.i];
      if (!q || !q.audio) return true;
      G.startSay({ text: q.audio, lang: q.lang, key: 'rv-' + RV.i, btn: el });
      return true;
    }
    if (act === 'rv-answer') {
      const q = RV.qs[RV.i];
      if (!q) return true;
      const o = q.opts[Number(el.dataset.i)];
      if (o && o.v === q.answer) {
        RV.score++;
        G.markReview(G.kid(), { kind: q.item.kind, id: q.item.id }, true);
        RV.fb = '정답! ' + q.answer; RV.fbClass = 'ok';
        G.chimeGood();
        RV.i++;
        if (RV.i >= RV.qs.length) RV.done = true;
        repaint({ keepScroll: true });
        setTimeout(() => { const nq = RV.qs[RV.i]; if (nq && !RV.done) G.speak(nq.audio, nq.lang, { rate: 0.95 }); }, 500);
      } else {
        RV.tries++;
        G.markReview(G.kid(), { kind: q.item.kind, id: q.item.id }, false);
        if (q.item.kind !== 'wrong') {
          G.recordWrong(G.kid(), { lang: q.lang, unit: q.item.unit, prompt: q.prompt, answer: q.answer, w: q.item.w, ko: q.item.ko, em: q.item.em });
        }
        RV.fb = '다시 들어 볼까요? 🎧'; RV.fbClass = 'no';
        el.classList.add('bad');
        setTimeout(() => el.classList.remove('bad'), 460);
        G.speak(q.audio, q.lang, { rate: 0.6 });
      }
      return true;
    }
    if (act === 'wrong-say') {
      const w = (G.kid().review.wrong || []).filter(x => x.id === el.dataset.id)[0];
      if (w) G.speak(w.w || w.answer, w.lang, { rate: 0.9 });
      return true;
    }
    if (act === 'wrong-mic') {
      const w = (G.kid().review.wrong || []).filter(x => x.id === el.dataset.id)[0];
      if (w) G.startSay({ text: w.w || w.answer, lang: w.lang, key: 'wrong-' + w.id, btn: el });
      return true;
    }
    if (act === 'wrong-del') {
      const k = G.kid();
      k.review.wrong = k.review.wrong.filter(x => x.id !== el.dataset.id);
      G.save(); repaint({ keepScroll: true });
      return true;
    }
    if (act === 'wrong-clear') {
      const k = G.kid();
      if (!window.confirm('오답 노트를 모두 지울까요?')) return true;
      k.review.wrong = []; G.save(); repaint({ keepScroll: true });
      return true;
    }
    if (act === 'radio-lang') { stopRadio(); RADIO.lang = el.dataset.lang; RADIO.idx = 0; repaint({ keepScroll: true }); return true; }
    if (act === 'radio-play') {
      if (RADIO.playing) { RADIO.playing = false; G.stopSpeak(); paintRadioLight(); }
      else radioPlay();
      return true;
    }
    if (act === 'radio-next') { stopRadio(); RADIO.idx += 1; repaint({ keepScroll: true }); return true; }
    if (act === 'radio-prev') { stopRadio(); RADIO.idx = Math.max(0, RADIO.idx - 1); repaint({ keepScroll: true }); return true; }
    if (act === 'radio-go') { stopRadio(); RADIO.idx = Number(el.dataset.i); repaint({ keepScroll: true }); radioPlay(); return true; }
    if (act === 'radio-auto') { RADIO.auto = !RADIO.auto; repaint({ keepScroll: true }); return true; }
    if (act === 'radio-mic') {
      const r = RADIO;
      const tracks = radioTracks(r.lang);
      const tr = tracks[r.idx % tracks.length];
      if (tr) G.startSay({ text: tr.text, lang: tr.lang, key: 'radio-' + (r.idx % tracks.length), btn: el });
      return true;
    }

    if (act === 'pay') { window.APP.payClaim(el.dataset.kid, el.dataset.claim); return true; }
    return false;
  }

  function afterPaint() {
    if (PH.lang === 'ja') {
      const ink = document.getElementById('kanaInk');
      if (ink && window.C && !ink.__ready) {
        ink.__ready = true;
        window.C.initTrace(document.getElementById('kanaBase'), ink, PH.kana);
      } else if (ink && window.C && ink.__text !== PH.kana) {
        ink.__text = PH.kana;
        window.C.initTrace(document.getElementById('kanaBase'), ink, PH.kana);
      }
    }
  }

  return {
    renderLobby, renderCurriculum, renderPassport, renderPhonics, renderSpeed, renderBooks, renderReview,
    renderParentDash, renderProfileModal, handleAct, speakKind, afterPaint,
    get PH() { return PH; }, get PHQ() { return PHQ; }, get RV() { return RV; }, get RADIO() { return RADIO; },
    get RS() { return RS; }, get RNU() { return RNU; },
    stopRadio, stopLoop, stopBlendLoop, radioPlay, startReview, repaintPhQuiz, stopSong, rsongPlay,
    set CUR(q) { CUR.q = q; }
  };
})();
