/* =====================================================================
   글로벌 언어유치원 v2 · app (라우팅·이벤트·시작)
   ===================================================================== */
(function () {
  'use strict';

  const G = window.G, V = window.V, C = window.C;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const esc = G.esc;
  let LAST = '';

  function updateTop() {
    const k = G.kid();
    const el = document.getElementById('topAvatar');
    if (el) el.textContent = k.avatar;
    const nm = document.getElementById('topName');
    if (nm) nm.textContent = k.name;
    document.title = k.name + ' · 글로벌 언어유치원';
  }
  function setTab(name) {
    $$('#tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === name));
  }

  function paint(opts) {
    const keep = opts && opts.keepScroll;
    const y = window.scrollY;
    updateTop();
    G.applyPronBody();
    const h = (location.hash || '#/lobby').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    const name = parts[0] || 'lobby';
    const view = document.getElementById('view');
    if (!view) return;

    if (name === 'class') {
      const lang = G.LANGS[parts[1]] ? parts[1] : 'en';
      const wantUnit = parts[2] ? decodeURIComponent(parts.slice(2).join('/')) : null;
      const unitMiss = wantUnit && (!C.SESSION || C.SESSION.lang !== lang || C.SESSION.unitId !== wantUnit);
      if (unitMiss) C.startClass(lang, wantUnit);
      else if (!C.SESSION || C.SESSION.lang !== lang) C.startClass(lang);
      document.body.classList.add('class-mode');
      setTab('');
      view.innerHTML = C.renderClass();
      C.afterPaint();
      if (keep) window.scrollTo(0, y);
      LAST = 'class';
      return;
    }

    document.body.classList.remove('class-mode');
    if (LAST !== name) {
      V.stopRadio();
      V.stopLoop();
      V.stopBlendLoop();
      if (C.stopSong) C.stopSong();
      G.stopSpeak();
    }
    LAST = name;

    if (name === 'curriculum') { setTab('curriculum'); view.innerHTML = V.renderCurriculum(parts[1]); }
    else if (name === 'speed') { setTab(''); view.innerHTML = V.renderSpeed(parts[1]); }
    else if (name === 'phonics') { setTab('phonics'); view.innerHTML = V.renderPhonics(); V.afterPaint(); }
    else if (name === 'books') {
      setTab('books');
      const id = parts.length > 1 ? decodeURIComponent(parts.slice(1).join('/')) : null;
      view.innerHTML = V.renderBooks(id);
    } else if (name === 'review') { setTab('review'); view.innerHTML = V.renderReview(parts[1]); }
    else if (name === 'passport') { setTab(''); view.innerHTML = V.renderPassport(); }
    else { setTab('lobby'); view.innerHTML = V.renderLobby(); }
    if (!keep) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------ 학부모 */
  let PIN_BUF = '';
  let PARENT_TIMER = null;
  function renderPinDots() {
    $$('#pinDots i').forEach((el, i) => el.classList.toggle('on', i < PIN_BUF.length));
    const msg = $('#pinMsg');
    if (msg) msg.textContent = '';
  }
  function pinPress(key) {
    if (key === 'clear') PIN_BUF = '';
    else if (key === 'back') PIN_BUF = PIN_BUF.slice(0, -1);
    else if (PIN_BUF.length < 4) PIN_BUF += key;
    renderPinDots();
    if (PIN_BUF.length === 4) {
      if (PIN_BUF === G.PIN) {
        PIN_BUF = ''; renderPinDots();
        G.closeModal('pinModal');
        V.renderParentDash();
        G.openModal('parentModal');
        if (PARENT_TIMER) clearTimeout(PARENT_TIMER);
        PARENT_TIMER = setTimeout(() => { G.closeModal('parentModal'); G.toast('2분이 지나 알림장이 잠겼어요'); }, 120000);
      } else {
        const msg = $('#pinMsg');
        if (msg) msg.textContent = 'PIN이 달라요. 다시 눌러 주세요.';
        setTimeout(() => { PIN_BUF = ''; renderPinDots(); }, 600);
      }
    }
  }
  function payClaim(kidId, claimId) {
    const k = G.S.kids[kidId];
    if (!k) return;
    const c = k.claims.filter(x => String(x.id) === String(claimId))[0];
    if (!c) return;
    c.paid = true; c.paidAt = Date.now();
    G.save();
    V.renderParentDash();
    G.toast('지급 완료로 표시했어요');
  }
  window.APP = { paint, payClaim };

  /* ------------------------------------------------------------ 프로필 · 반 */
  function switchKid(id) {
    if (!G.S.kids[id]) return;
    G.stopSay();
    V.stopRadio();
    G.S.active = id;
    G.save();
    G.closeModal('profileModal');
    C.resetSession();
    if (location.hash === '#/lobby') paint();
    else location.hash = '#/lobby';
    G.toast(G.S.kids[id].name + ' 등원!');
  }
  function setBand(to) {
    if (!G.BANDS[to]) return;
    G.stopSay();
    const k = G.kid();
    k.band = to;
    k.draft = null;
    G.save();
    C.resetSession();
    V.renderProfileModal();
    paint({ keepScroll: true });
    G.toast(G.BANDS[to].emoji + ' ' + G.BANDS[to].name + '으로 바뀌었어요');
  }
  function addKid() {
    const nameEl = document.getElementById('newKidName'), avEl = document.getElementById('newKidAvatar'), bandEl = document.getElementById('newKidBand');
    const name = (nameEl.value || '').trim();
    if (!name) { G.toast('이름을 적어 주세요'); nameEl.focus(); return; }
    const id = 'k' + Date.now();
    G.S.kids[id] = G.blankKid(id, name.slice(0, 8), avEl.value || G.D.avatars[0], bandEl ? bandEl.value : 'pre');
    G.S.active = id;
    G.save();
    nameEl.value = '';
    G.closeModal('profileModal');
    C.resetSession();
    if (location.hash === '#/lobby') paint(); else location.hash = '#/lobby';
    G.toast(name + ' 등원! ' + G.BANDS[G.S.kids[id].band].name + ' 가방을 준비했어요');
  }

  /* ------------------------------------------------------------ 이벤트 */
  function handleApp(el) {
    const act = el.dataset.act;
    if (act === 'enter') { location.hash = '#/class/' + el.dataset.lang; return true; }
    if (act === 'open-profile') { V.renderProfileModal(); G.openModal('profileModal'); return true; }
    if (act === 'help') { G.openModal('helpModal'); return true; }
    if (act === 'toggle-band') { setBand(G.bandOf() === 'pre' ? 'elem' : 'pre'); return true; }
    if (act === 'set-band') { setBand(el.dataset.band); return true; }
    if (act === 'switch-kid') { switchKid(el.dataset.id); return true; }
    if (act === 'pay') { payClaim(el.dataset.kid, el.dataset.claim); return true; }
    if (act === 'rate') {
      const v = Number(el.dataset.v);
      G.setRate(v);
      G.toast('말하기 속도 · ' + G.rateLabel(G.rateOf()));
      paint({ keepScroll: true });
      if (C.SESSION && /#\/class\//.test(location.hash || '')) return true;
      return true;
    }
    if (act === 'pron') {
      G.setPron(!G.pronOn());
      G.applyPronBody();
      G.toast(G.pronOn() ? '🔤 한글 읽기를 켰어요' : '🔤 한글 읽기를 껐어요 — 글자만 보고 읽어요');
      paint({ keepScroll: true });
      return true;
    }
    if (act === 'say-close') { G.stopSay(); return true; }
    if (act === 'say-done') { G.finishSay(); return true; }
    if (act === 'say-again') { G.sayAgain(); return true; }
    if (act === 'reset') {
      const k = G.S.kids[el.dataset.kid];
      if (!k) return true;
      if (!window.confirm(k.name + '의 진도·도장·코인·복습 기록을 모두 지울까요? 되돌릴 수 없어요.')) return true;
      G.S.kids[el.dataset.kid] = G.blankKid(k.id, k.name, k.avatar, k.band);
      if (G.S.active === el.dataset.kid) C.resetSession();
      G.save(); V.renderParentDash(); updateTop();
      G.toast(k.name + ' 기록을 초기화했어요');
      return true;
    }
    return false;
  }

  document.addEventListener('click', e => {
    const speakEl = e.target.closest('[data-speak]');
    if (speakEl) {
      const kind = speakEl.dataset.speak;
      const i = speakEl.dataset.i !== undefined ? Number(speakEl.dataset.i) : 0;
      if (C.speakKind(kind, i, speakEl)) return;
      if (V.speakKind(kind, i, speakEl)) return;
      return;
    }
    const closeEl = e.target.closest('[data-close]');
    if (closeEl) G.closeModal(closeEl.dataset.close);
    const actEl = e.target.closest('[data-act]');
    if (actEl && actEl.tagName !== 'SELECT') {
      if (C.handleAct(actEl)) { e.preventDefault(); return; }
      if (V.handleAct(actEl)) { e.preventDefault(); return; }
      if (handleApp(actEl)) { e.preventDefault(); return; }
    }
  });

  document.addEventListener('change', e => {
    const sel = e.target.closest('select[data-act="rate"]');
    if (!sel) return;
    const k = G.S.kids[sel.dataset.kid];
    if (!k) return;
    const want = Number(sel.value);
    const hit = G.RATES.filter(x => x.v === Number(want.toFixed(2)))[0];
    k.rate = hit ? hit.v : G.RATE_DEFAULT;
    G.save();
    G.toast('말하기 속도를 ' + G.rateLabel(k.rate));
  });

  document.addEventListener('input', e => {
    if (e.target.id !== 'curSearch') return;
    V.CUR = e.target.value;
    const pos = e.target.selectionStart;
    paint({ keepScroll: true });
    const el = document.getElementById('curSearch');
    if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (err) { /* noop */ } }
  });

  document.addEventListener('keydown', e => {
    if (e.target.id === 'newKidName' && e.key === 'Enter') addKid();
  });

  /* ------------------------------------------------------------ 시작 */
  function boot() {
    updateTop();
    G.applyPronBody();
    V.renderProfileModal();
    if ('serviceWorker' in navigator) {
      // 네트워크 직통 갱신: sw.js 는 HTTP 캐시에서 읽지 않고(updateViaCache: 'none'), 열 때마다 새 버전을 확인한다.
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
          try { reg.update(); } catch (_) {}
          setInterval(() => { try { reg.update(); } catch (_) {} }, 30 * 60 * 1000);
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') { try { reg.update(); } catch (_) {} }
          });
        }).catch(() => { /* 오프라인 캐시는 덤 */ });
      });
    }
    const pb = document.getElementById('profileBtn');
    if (pb) pb.addEventListener('click', () => { V.renderProfileModal(); G.openModal('profileModal'); });
    const par = document.getElementById('parentBtn');
    if (par) par.addEventListener('click', () => { PIN_BUF = ''; renderPinDots(); G.openModal('pinModal'); });
    const add = document.getElementById('addKidBtn');
    if (add) add.addEventListener('click', addKid);
    const pad = document.getElementById('pinPad');
    if (pad) pad.addEventListener('click', e => {
      const b = e.target.closest('button[data-k]');
      if (b) pinPress(b.dataset.k);
    });
    $$('.modal').forEach(m => {
      m.addEventListener('click', e => { if (e.target === m) G.closeModal(m.id); });
    });
    window.addEventListener('hashchange', () => { G.stopSay(); paint(); });
    window.addEventListener('resize', () => {
      if (C.SESSION && C.SESSION.period === 3 && (location.hash || '').indexOf('#/class/') === 0) C.afterPaint();
    });
    if (!location.hash) location.hash = '#/lobby';
    paint();
  }
  document.addEventListener('DOMContentLoaded', boot);
  if (document.readyState !== 'loading') boot();
})();
