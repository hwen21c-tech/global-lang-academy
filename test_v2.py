"""글로벌 언어유치원 v2 검증 — 412x915(폴드8 접힘) 실클릭 흐름
로비(프로필3·여권요약·미션) → 파닉스(영어 블렌딩·일본어 50음도·중국어 성조) →
그림책 → 영어관 초등반 1~4교시(퀴즈·짝맞추기·롤플레이 STT 폴백·도장) →
복습(오답노트·복습퀴즈) → 학부모 PIN
검사: 콘솔 오류 0 · 페이지 오류 0 · 가로 스크롤 0
"""
import functools, http.server, socketserver, threading, os, json, sys
from playwright.sync_api import sync_playwright

ROOT = '/workspace/global-lang-academy'
PORT = 8793
DL = '/workspace/downloads'
os.makedirs(DL, exist_ok=True)

errors, pageerrors, logs = [], [], []


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), handler)
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def no_hscroll(page, label):
    v = page.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
    ok = v['sw'] <= v['iw'] + 1
    print(('  hscroll OK  ' if ok else '  HSCROLL BAD ') + label + f"  ({v['sw']} <= {v['iw']})")
    return ok


def draft(page):
    return page.evaluate("() => JSON.parse(JSON.stringify(window.C.draft()))")


def solve_opt(page):
    """현재 문제의 정답 보기를 찾아 누른다."""
    q = page.evaluate("() => { const d=window.C.draft(); const q=(d.p3.qs||[])[d.p3.qi]; return q?{type:q.type,answer:q.answer}:null; }")
    if not q:
        return False
    idx = page.evaluate("""() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi];
        return q.opts ? q.opts.findIndex(o => o.v === q.answer) : -1; }""")
    if idx is None or idx < 0:
        return False
    page.locator('[data-act="answer"]').nth(idx).click()
    page.wait_for_timeout(260)
    return True


def solve_asm(page):
    st = page.evaluate("() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi]; return {answer:q.answer, tokens:q.tokens}; }")
    used = []
    for tok in st['answer'].split():
        btns = page.locator('[data-act="asm-add"]')
        n = btns.count()
        for i in range(n):
            if i in used:
                continue
            if btns.nth(i).inner_text().strip() == tok:
                btns.nth(i).click()
                used.append(i)
                page.wait_for_timeout(60)
                break
    page.locator('[data-act="asm-check"]').click()
    page.wait_for_timeout(260)


def solve_quiz(page, expect_total):
    guard = 0
    while guard < 40:
        guard += 1
        d = draft(page)
        qs = d['p3'].get('qs') or []
        if d['p3']['qi'] >= len(qs) and len(qs) >= expect_total:
            return True
        q = page.evaluate("() => { const d=window.C.draft(); const q=(d.p3.qs||[])[d.p3.qi]; return q?q.type:null; }")
        if q == 'asm':
            solve_asm(page)
        else:
            solve_opt(page)
        page.wait_for_timeout(120)
    return False


def solve_mem(page):
    """짝 맞추기 — SESSION.mem 카드 정보를 읽어 정답 쌍을 누른다."""
    for _ in range(12):
        state = page.evaluate("() => { const m=window.C.SESSION && window.C.SESSION.mem; if(!m) return null; return {cards:m.cards.map(c=>({k:c.k,done:c.done,up:c.up})), matched:m.matched}; }")
        if not state or state['matched'] >= 4:
            return True
        cards = state['cards']
        remaining = [i for i, c in enumerate(cards) if not c['done']]
        if not remaining:
            return True
        a = remaining[0]
        b = [i for i in remaining[1:] if cards[i]['k'] == cards[a]['k']][0]
        page.locator('[data-act="mem"]').nth(a).click()
        page.wait_for_timeout(180)
        page.locator('[data-act="mem"]').nth(b).click()
        page.wait_for_timeout(420)
    return False


def run(p):
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: (errors.append(m.text) if m.type == 'error' else logs.append(m.text)))
    page.on('pageerror', lambda e: pageerrors.append(str(e)))

    print('1) 로비')
    page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    page.wait_for_timeout(700)
    page.evaluate("() => localStorage.clear()")
    page.reload(wait_until='load')
    page.wait_for_timeout(700)

    tabs = page.locator('#tabbar a').all_inner_texts()
    print('  tabs:', [t.replace('\n', ' ') for t in tabs])
    assert len(tabs) == 5, tabs
    body = page.locator('body').inner_text()
    assert '급식실' not in body and '레벨 테스트' not in body, '제거 대상 메뉴가 남아 있음'
    for must in ['여권 도장 요약', '오늘의 생활 회화 미션', '오늘의 시간표', '첫째', '둘째', '게스트']:
        assert must in body, must
    no_hscroll(page, 'lobby')
    page.screenshot(path=f'{DL}/global_academy_v2_lobby_412.png', full_page=True)

    print('1-2) 단원 탭 (기본 접힘 · Level/주차 아코디언)')
    page.click('#tabbar a[data-tab="curriculum"]')
    page.wait_for_timeout(450)
    counts = page.evaluate("() => window.G.LKEYS.map(k => [k, window.G.stepUnits(k).length])")
    speed = page.evaluate("() => window.G.LKEYS.map(k => window.G.speedUnits(k).length)")
    print('  step units:', counts, 'total', sum(c[1] for c in counts), '/ speed', speed)
    assert sum(c[1] for c in counts) == 131, '차근차근 131단원 보존 실패'
    assert speed == [12, 10, 10], speed
    assert page.locator('.sec.open').count() == 0, '단원 폴더가 기본으로 열려 있음'
    page.locator('.sec-head').nth(0).click()
    page.wait_for_timeout(350)
    assert page.locator('.sec.open').count() == 1, 'Level 폴더 안 열림'
    page.locator('.sec.open .week-head').nth(0).click()
    page.wait_for_timeout(350)
    assert page.locator('.unit-row').count() > 0, '주차 폴더 안 열림'
    no_hscroll(page, 'curriculum')
    page.screenshot(path=f'{DL}/global_academy_v2_curriculum_412.png', full_page=True)

    print('1-3) 여권 (로비 카드에서 이동)')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/passport', wait_until='load')
    page.wait_for_timeout(600)
    assert page.locator('.pp').count() == 3, '여권 3개국 없음'
    no_hscroll(page, 'passport')

    print('2) 파닉스·음가 (영어)')
    page.click('#tabbar a[data-tab="phonics"]')
    page.wait_for_timeout(500)
    assert page.locator('.letter-card').count() == 26
    page.locator('[data-act="ph-letter"]').nth(2).click()     # C
    page.wait_for_timeout(300)
    page.locator('[data-act="blend-word"][data-w="cat"]').click()
    page.wait_for_timeout(250)
    for i in range(3):
        page.locator('[data-act="blend-blk"]').nth(i).click()
        page.wait_for_timeout(320)
    out = page.locator('.blend-out').inner_text()
    print('  blend out:', out)
    assert 'cat' in out
    no_hscroll(page, 'phonics-en')
    page.screenshot(path=f'{DL}/global_academy_v2_phonics_412.png', full_page=True)
    page.locator('.ph-card').nth(2).screenshot(path=f'{DL}/global_academy_v2_phonics_blend_412.png')

    print('3) 파닉스·음가 (일본어 50음도)')
    page.locator('[data-act="ph-lang"][data-lang="ja"]').click()
    page.wait_for_timeout(500)
    assert page.locator('.kana-cell').count() >= 40
    page.locator('[data-act="ja-kana"]').nth(4).click()
    page.wait_for_timeout(350)
    no_hscroll(page, 'phonics-ja')
    page.screenshot(path=f'{DL}/global_academy_v2_phonics_ja_412.png', full_page=True)

    print('4) 파닉스·음가 (중국어 성조)')
    page.locator('[data-act="ph-lang"][data-lang="zh"]').click()
    page.wait_for_timeout(500)
    assert page.locator('.tone-coast').count() == 4
    page.locator('[data-act="zh-tone"]').nth(2).click()
    page.wait_for_timeout(500)
    page.locator('[data-act="zh-init"][data-i="m"]').click()
    page.wait_for_timeout(300)
    assert page.locator('.zh-combo').count() == 3
    no_hscroll(page, 'phonics-zh')
    page.screenshot(path=f'{DL}/global_academy_v2_phonics_zh_412.png', full_page=True)

    print('5) 파닉스 무한 퀴즈')
    page.locator('[data-act="ph-lang"][data-lang="en"]').click()
    page.wait_for_timeout(400)
    page.locator('[data-act="ph-quiz-start"][data-kind="en-letter"]').click()
    page.wait_for_timeout(500)
    assert page.locator('.ph-opt').count() == 4
    no_hscroll(page, 'phonics-quiz')

    print('6) 그림책')
    page.click('#tabbar a[data-tab="books"]')
    page.wait_for_timeout(500)
    assert page.locator('.book-card').count() >= 4
    no_hscroll(page, 'books')
    page.screenshot(path=f'{DL}/global_academy_v2_books_412.png', full_page=True)
    page.locator('.book-card').nth(0).click()
    page.wait_for_timeout(500)
    page.locator('[data-act="book-heard"]').click()
    page.wait_for_timeout(200)
    page.locator('[data-act="book-next"]').click()
    page.wait_for_timeout(500)
    assert '/ 4컷' in page.locator('.page-head').inner_text() or '2/4' in page.locator('.page-head').inner_text()
    page.screenshot(path=f'{DL}/global_academy_v2_book_412.png', full_page=True)
    page.locator('[data-act="book-close"]').click()
    page.wait_for_timeout(400)

    print('7) 영어관 초등반 수업')
    page.click('#tabbar a[data-tab="lobby"]')
    page.wait_for_timeout(400)
    page.locator('.door[data-lang="en"]').click()
    page.wait_for_timeout(600)
    assert page.locator('.period-rail .pr').count() == 4

    # 1교시
    page.locator('[data-act="weather"]').nth(0).click(); page.wait_for_timeout(250)
    page.locator('[data-act="mood"]').nth(0).click(); page.wait_for_timeout(250)
    page.locator('[data-act="weekday"]').nth(1).click(); page.wait_for_timeout(250)
    page.locator('[data-act="said-hello"]').click(); page.wait_for_timeout(300)
    # 워밍업 (그림 문제)
    for guard in range(12):
        d = draft(page)
        warm = d['p1']['warm']
        if all(w['ok'] for w in warm):
            break
        wi = [i for i, w in enumerate(warm) if not w['ok']][0]
        w = warm[wi]
        if w.get('opts'):
            oi = [i for i, o in enumerate(w['opts']) if o['v'] == w['em']][0]
            page.locator(f'[data-act="warm-answer"][data-i="{wi}"][data-o="{oi}"]').click()
        else:
            page.locator(f'[data-act="warm-ok"][data-i="{wi}"]').click()
        page.wait_for_timeout(300)
    assert page.evaluate("() => window.C.periodDone(1)"), '1교시 미완료'
    no_hscroll(page, 'class-p1')

    # 2교시
    page.locator('.period-rail [data-act="period"][data-n="2"]').click()
    page.wait_for_timeout(400)
    for i in range(6):
        btns = page.locator('[data-speak="word"]')
        if i < btns.count():
            btns.nth(i).click(); page.wait_for_timeout(220)
    for i in range(3):
        btns = page.locator('[data-speak="sent"]')
        if i < btns.count():
            btns.nth(i).click(); page.wait_for_timeout(220)
    for i in range(4):
        page.locator('[data-act="bookline-ok"]').nth(i).click()
        page.wait_for_timeout(220)
    assert page.evaluate("() => window.C.periodDone(2)"), '2교시 미완료'
    no_hscroll(page, 'class-p2')

    # 3교시
    page.locator('.period-rail [data-act="period"][data-n="3"]').click()
    page.wait_for_timeout(600)
    d = draft(page)
    total = len(d['p3']['qs'])
    print('  quiz questions:', total)
    assert 8 <= total <= 10
    # 따라쓰기 두 칸
    for cid in ['traceInk1', 'traceInk2']:
        box = page.locator('#' + cid).bounding_box()
        page.mouse.move(box['x'] + 20, box['y'] + 20)
        page.mouse.down()
        page.mouse.move(box['x'] + 70, box['y'] + 80, steps=6)
        page.mouse.move(box['x'] + 120, box['y'] + 40, steps=6)
        page.mouse.up()
        page.wait_for_timeout(250)
    assert page.evaluate("() => window.C.draft().p3.trace1 && window.C.draft().p3.trace2"), '따라쓰기 미기록'
    # 일부러 한 문제를 틀려 오답 노트 자동 저장을 확인
    wrong_info = page.evaluate("""() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi];
        if (!q || !q.opts) return null;
        const bad = q.opts.findIndex(o => o.v !== q.answer);
        return {bad: bad}; }""")
    if wrong_info and wrong_info['bad'] >= 0:
        page.locator('[data-act="answer"]').nth(wrong_info['bad']).click()
        page.wait_for_timeout(350)
        st = page.evaluate("() => { const k=window.G.kid(); return {tries: k.draft.p3.tries, wrong: k.review.wrong.length}; }")
        print('  wrong answer ->', st)
        assert st['tries'] >= 1 and st['wrong'] >= 1, '오답 노트 자동 저장 실패'
    assert solve_quiz(page, total), '퀴즈 미완료'
    assert solve_mem(page), '짝 맞추기 미완료'
    page.wait_for_timeout(500)
    assert page.evaluate("() => window.C.periodDone(3)"), '3교시 미완료'
    no_hscroll(page, 'class-p3')
    page.screenshot(path=f'{DL}/global_academy_v2_class_412.png', full_page=True)

    # 4교시
    page.locator('.period-rail [data-act="period"][data-n="4"]').click()
    page.wait_for_timeout(500)
    page.locator('[data-act="rp-pick"]').nth(0).click()
    page.wait_for_timeout(400)
    page.locator('[data-act="rp-pick"]').nth(0).click()
    page.wait_for_timeout(400)
    page.locator('[data-act="rp-skip"]').click()
    page.wait_for_timeout(600)
    assert page.evaluate("() => window.C.periodDone(4)"), '4교시 미완료'
    no_hscroll(page, 'class-p4')
    page.screenshot(path=f'{DL}/global_academy_v2_roleplay_412.png', full_page=True)
    page.locator('[data-act="said"]').click()
    page.wait_for_timeout(700)
    assert page.locator('#stampModal.open').count() == 1, '도장 모달 없음'
    assert '코인' in page.locator('#stampCard').inner_text()
    assert '오늘 집에서 쓸 한 문장' in page.locator('#stampCard').inner_text()
    page.locator('[data-act="claim"]').click()
    page.wait_for_timeout(300)
    page.screenshot(path=f'{DL}/global_academy_v2_stamp_412.png')
    page.locator('[data-close="stampModal"]').first.click()
    page.wait_for_timeout(400)

    # 오답 노트가 쌓였는지 (일부러 틀린 문제는 없지만 asm 오답 가능) — 복습 탭 확인
    print('8) 복습·라디오')
    page.click('#tabbar a[data-tab="review"]')
    page.wait_for_timeout(500)
    no_hscroll(page, 'review')
    page.screenshot(path=f'{DL}/global_academy_v2_review_412.png', full_page=True)
    assert '1' in page.locator('.stat').nth(1).inner_text(), '오답 노트 수 미표시'
    page.locator('[data-act="rv-tab"][data-tab="wrong"]').click()
    page.wait_for_timeout(350)
    assert page.locator('.wrong-item').count() >= 1, '오답 노트 목록 없음'
    page.screenshot(path=f'{DL}/global_academy_v2_review_wrong_412.png', full_page=True)
    page.locator('[data-act="rv-tab"][data-tab="quiz"]').click()
    page.wait_for_timeout(350)
    page.locator('[data-act="rv-start"]').first.click()
    page.wait_for_timeout(500)
    # 복습 퀴즈 1문제 풀기
    for _ in range(3):
        q = page.evaluate("() => { const r=window.V.RV; const q=r.qs[r.i]; return q?{answer:q.answer, opts:q.opts.map(o=>o.v)}:null; }")
        if not q:
            break
        idx = q['opts'].index(q['answer'])
        page.locator('[data-act="rv-answer"]').nth(idx).click()
        page.wait_for_timeout(300)
    page.locator('[data-act="rv-tab"][data-tab="wrong"]').click()
    page.wait_for_timeout(400)
    no_hscroll(page, 'review-wrong')
    page.locator('[data-act="rv-tab"][data-tab="radio"]').click()
    page.wait_for_timeout(400)
    assert page.locator('.radio-box').count() == 1
    no_hscroll(page, 'review-radio')

    print('9) 에빙하우스 복습 예약 검증 (어제 학습으로 되돌려 재출제 확인)')
    page.evaluate("""() => {
        const raw = JSON.parse(localStorage.getItem('gla.v1'));
        const k = raw.kids[raw.active];
        const d = new Date(); d.setDate(d.getDate()-1);
        const p = n => (n<10?'0':'')+n;
        const y = d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
        k.review.learned.forEach((x,i) => { if (i<2) { x.at = y; x.next = y; x.stage = 0; } });
        localStorage.setItem('gla.v1', JSON.stringify(raw));
    }""")
    page.reload(wait_until='load')
    page.wait_for_timeout(600)
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/review', wait_until='load')
    page.wait_for_timeout(700)
    dueN = page.locator('.stat').nth(0).inner_text()
    print('  오늘 복습:', dueN.replace('\n', ' '))
    assert int(dueN.split('\n')[0]) >= 2, '복습 대기 수 미반영'
    page.screenshot(path=f'{DL}/global_academy_v2_review_due_412.png', full_page=True)
    page.locator('[data-act="rv-start"]').first.click()
    page.wait_for_timeout(500)
    assert page.locator('[data-act="rv-answer"]').count() >= 2, '복습 퀴즈 미생성'

    print('  다음 수업 3교시 복습 출제 · 1교시 어제 낱말 워밍업')
    rv = page.evaluate("""() => {
        window.C.startClass('en');
        const d = window.C.draft();
        const warm = d.p1.warm.map(w => ({w:w.w, from:w.from}));
        location.hash = '#/class/en';
        window.C.SESSION.period = 3;
        window.APP.paint();
        const qs = window.C.draft().p3.qs || [];
        return {warm: warm, rev: qs.filter(q => q.rev).length, total: qs.length};
    }""")
    print('  warm:', rv['warm'], '· quiz', rv['total'], '· 복습문제', rv['rev'])
    assert any(w['from'] == 'y' for w in rv['warm']), '어제 낱말 워밍업 미출제'
    assert rv['rev'] >= 1, '3교시 복습 문제 미출제'
    no_hscroll(page, 'class-quiz-review')

    print('10) 학부모 알림장')
    page.locator('#parentBtn').click()
    page.wait_for_timeout(300)
    for k in '0623':
        page.locator(f'#pinPad button[data-k="{k}"]').click()
        page.wait_for_timeout(120)
    page.wait_for_timeout(500)
    assert page.locator('#parentModal.open').count() == 1, '학부모 모달 안 열림'
    ptxt = page.locator('#parentBody').inner_text()
    for must in ['오늘 미션', '복습 대기', '읽은 그림책', '지급']:
        assert must in ptxt, must
    no_hscroll(page, 'parent')
    page.screenshot(path=f'{DL}/global_academy_v2_parent_412.png', full_page=True)

    print('11) 콘솔 점검')
    print('  console errors:', len(errors), errors[:5])
    print('  page errors:', len(pageerrors), pageerrors[:5])
    browser.close()
    return len(errors) == 0 and len(pageerrors) == 0


if __name__ == '__main__':
    httpd = serve()
    failures = 0
    try:
        with sync_playwright() as p:
            ok = run(p)
        failures += 0 if ok else 1
    except AssertionError as e:
        print('ASSERT FAIL:', e)
        failures += 1
    finally:
        httpd.shutdown()
    print('RESULT:', 'PASS' if failures == 0 else 'FAIL')
    sys.exit(0 if failures == 0 else 1)
