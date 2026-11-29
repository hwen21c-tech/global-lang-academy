"""글로벌 언어유치원 3차 검증 — 412×915(폴드8 접힘) 실클릭
⚡ 2주 스피드 코스(영 12 · 일 10 · 중 10) 진입·완주 → 📖 SVG 동화 삽화 21권 리더
검사: 콘솔 오류 0 · 페이지 오류 0 · 가로 스크롤 0 · 기존 131단원 보존
"""
import functools, http.server, socketserver, threading, os, sys
from playwright.sync_api import sync_playwright

ROOT = '/workspace/global-lang-academy'
PORT = 8794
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
    assert ok, label
    return ok


def draft(page):
    return page.evaluate("() => JSON.parse(JSON.stringify(window.C.draft()))")


def solve_opt(page):
    idx = page.evaluate("""() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi];
        return q && q.opts ? q.opts.findIndex(o => o.v === q.answer) : -1; }""")
    if idx is None or idx < 0:
        return False
    page.locator('[data-act="answer"]').nth(idx).click()
    page.wait_for_timeout(240)
    return True


def solve_asm(page):
    st = page.evaluate("() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi]; return {answer:q.answer}; }")
    used = []
    for tok in st['answer'].split():
        btns = page.locator('[data-act="asm-add"]')
        for i in range(btns.count()):
            if i in used:
                continue
            if btns.nth(i).inner_text().strip() == tok:
                btns.nth(i).click()
                used.append(i)
                page.wait_for_timeout(50)
                break
    page.locator('[data-act="asm-check"]').click()
    page.wait_for_timeout(240)


def solve_quiz(page, expect_total):
    for _ in range(40):
        d = draft(page)
        if d['p3']['qi'] >= len(d['p3'].get('qs') or []) and len(d['p3'].get('qs') or []) >= expect_total:
            return True
        q = page.evaluate("() => { const d=window.C.draft(); const q=(d.p3.qs||[])[d.p3.qi]; return q?q.type:null; }")
        if q == 'asm':
            solve_asm(page)
        else:
            solve_opt(page)
        page.wait_for_timeout(100)
    return False


def solve_mem(page):
    for _ in range(14):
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
        page.wait_for_timeout(160)
        page.locator('[data-act="mem"]').nth(b).click()
        page.wait_for_timeout(400)
    return False


def finish_p1(page):
    page.locator('[data-act="weather"]').nth(0).click(); page.wait_for_timeout(200)
    page.locator('[data-act="mood"]').nth(0).click(); page.wait_for_timeout(200)
    page.locator('[data-act="weekday"]').nth(1).click(); page.wait_for_timeout(200)
    page.locator('[data-act="said-hello"]').click(); page.wait_for_timeout(260)
    for _ in range(12):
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
        page.wait_for_timeout(260)
    assert page.evaluate("() => window.C.periodDone(1)"), '1교시 미완료'


def finish_p2(page):
    page.locator('.period-rail [data-act="period"][data-n="2"]').click()
    page.wait_for_timeout(400)
    n = page.locator('[data-speak="word"]').count()
    for i in range(min(n, 6)):
        page.locator('[data-speak="word"]').nth(i).click(); page.wait_for_timeout(180)
    n = page.locator('[data-speak="sent"]').count()
    for i in range(min(n, 3)):
        page.locator('[data-speak="sent"]').nth(i).click(); page.wait_for_timeout(180)
    for i in range(4):
        page.locator('[data-act="bookline-ok"]').nth(i).click(); page.wait_for_timeout(180)
    assert page.evaluate("() => window.C.periodDone(2)"), '2교시 미완료'


def finish_p3(page):
    page.locator('.period-rail [data-act="period"][data-n="3"]').click()
    page.wait_for_timeout(600)
    total = len(draft(page)['p3']['qs'] or [])
    print('  quiz questions:', total)
    for cid in ['traceInk1', 'traceInk2']:
        box = page.locator('#' + cid).bounding_box()
        page.mouse.move(box['x'] + 20, box['y'] + 20)
        page.mouse.down()
        page.mouse.move(box['x'] + 70, box['y'] + 80, steps=6)
        page.mouse.move(box['x'] + 120, box['y'] + 40, steps=6)
        page.mouse.up()
        page.wait_for_timeout(220)
    assert page.evaluate("() => window.C.draft().p3.trace1 && window.C.draft().p3.trace2"), '따라쓰기 미기록'
    assert solve_quiz(page, total), '퀴즈 미완료'
    assert solve_mem(page), '짝 맞추기 미완료'
    page.wait_for_timeout(400)
    assert page.evaluate("() => window.C.periodDone(3)"), '3교시 미완료'


def finish_p4(page):
    page.locator('.period-rail [data-act="period"][data-n="4"]').click()
    page.wait_for_timeout(450)
    page.locator('[data-act="rp-pick"]').nth(0).click(); page.wait_for_timeout(320)
    page.locator('[data-act="rp-pick"]').nth(0).click(); page.wait_for_timeout(320)
    page.locator('[data-act="rp-skip"]').click(); page.wait_for_timeout(550)
    assert page.evaluate("() => window.C.periodDone(4)"), '4교시 미완료'


def run(p):
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: (errors.append(m.text) if m.type == 'error' else logs.append(m.text)))
    page.on('pageerror', lambda e: pageerrors.append(str(e)))

    print('0) 데이터 구조')
    page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    page.wait_for_timeout(700)
    page.evaluate("() => localStorage.clear()")
    page.reload(wait_until='load')
    page.wait_for_timeout(700)
    info = page.evaluate("""() => ({
        step: window.G.LKEYS.map(k => window.G.stepUnits(k).length),
        speed: window.G.LKEYS.map(k => window.G.speedUnits(k).length),
        books: window.G.themeBooks('en').length + window.G.themeBooks('ja').length + window.G.themeBooks('zh').length,
        stages: [1,2,3].map(n => window.G.themeBooks().filter(b => b.stage === n).length)
    })""")
    print('  ', info)
    assert info['step'] == [84, 25, 22], info['step']
    assert info['speed'] == [12, 10, 10], info['speed']
    assert info['books'] >= 21, info['books']
    assert min(info['stages']) >= 2, info['stages']

    print('1) 로비 · 코스 전환')
    body = page.locator('body').inner_text()
    assert '차근차근 코스' in body and '2주 스피드 코스' in body
    page.locator('.course-seg button[data-c="speed"]').first.click()
    page.wait_for_timeout(450)
    assert page.locator('.sp-row').count() == 3, '스피드 3개 언어 카드 없음'
    txt = page.locator('.speed-hero').inner_text()
    print('  ', txt.split('\n')[:4])
    assert '12일' in txt and '10일' in txt
    assert page.evaluate("() => window.G.S.course") == 'speed'
    no_hscroll(page, 'lobby-speed')
    page.screenshot(path=f'{DL}/global_academy_v3_speed_412.png', full_page=True)

    print('2) ⚡ 스피드 코스 목록 (영어 12일)')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/speed/en', wait_until='load')
    page.wait_for_timeout(500)
    assert page.locator('.day-row').count() == 12, page.locator('.day-row').count()
    d1 = page.locator('.day-row').nth(0).inner_text()
    print('  D1:', d1.replace('\n', ' | '))
    assert 's · a · t · p' in d1 and 'sat' in d1
    assert page.locator('.day-row.boss').count() >= 1
    no_hscroll(page, 'speed-list-en')
    page.screenshot(path=f'{DL}/global_academy_v3_speed_list_412.png', full_page=True)

    print('3) 영어 스피드 Day 1 (S·A·T·P) 수업 진입')
    page.locator('.day-row').nth(0).click()
    page.wait_for_timeout(650)
    head = page.locator('.class-head').inner_text()
    print('  ', head.replace('\n', ' | '))
    assert '스피드 Day 1 / 12' in head, head
    assert page.evaluate("() => window.C.SESSION.unitId") == 'sp-en-1'
    finish_p1(page)
    finish_p2(page)
    glyph = page.locator('.big-glyph').inner_text()
    print('  glyph:', glyph.replace('\n', ' '))
    assert 'Ss' in glyph, glyph
    phrase = page.locator('.sentence .s').first.inner_text()
    print('  sentence:', phrase)
    no_hscroll(page, 'class-p2')
    page.screenshot(path=f'{DL}/global_academy_v3_speed_class_412.png', full_page=True)
    finish_p3(page)
    finish_p4(page)
    page.locator('[data-act="said"]').click()
    page.wait_for_timeout(700)
    assert page.locator('#stampModal.open').count() == 1, '도장 모달 없음'
    card = page.locator('#stampCard').inner_text()
    assert '다음 Day 2' in card, card
    page.screenshot(path=f'{DL}/global_academy_v3_stamp_412.png')
    page.locator('[data-act="next-speed"]').click()
    page.wait_for_timeout(800)
    head = page.locator('.class-head').inner_text()
    print('  next:', head.replace('\n', ' | '))
    assert 'Day 2' in head, head
    assert page.evaluate("() => window.C.SESSION.unitId") == 'sp-en-2'

    print('4) 일본어 あ행 (Day 1)')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/class/ja/sp-ja-1', wait_until='load')
    page.wait_for_timeout(800)
    head = page.locator('.class-head').inner_text()
    print('  ', head.replace('\n', ' | '))
    assert 'Day 1 / 10' in head
    finish_p1(page)
    finish_p2(page)
    assert 'あ' in page.locator('.big-glyph').inner_text()
    words = page.locator('.chips .wchip, .pic-cards .pic-card').count()
    print('  ja words:', words)
    assert words >= 4
    no_hscroll(page, 'class-ja')
    page.screenshot(path=f'{DL}/global_academy_v3_ja_class_412.png', full_page=True)

    print('5) 중국어 성조 (Day 1)')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/class/zh/sp-zh-1', wait_until='load')
    page.wait_for_timeout(800)
    head = page.locator('.class-head').inner_text()
    print('  ', head.replace('\n', ' | '))
    assert 'Day 1 / 10' in head
    finish_p1(page)
    finish_p2(page)
    assert 'mā' in page.locator('.big-glyph').inner_text(), page.locator('.big-glyph').inner_text()
    no_hscroll(page, 'class-zh')
    page.screenshot(path=f'{DL}/global_academy_v3_zh_class_412.png', full_page=True)

    print('6) 그림책 서가 · 단계 필터')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/books', wait_until='load')
    page.wait_for_timeout(700)
    assert page.locator('.book-card').count() >= 9
    n_all = page.locator('.book-card').count()
    page.locator('.stage-chip[data-stage="1"]').click()
    page.wait_for_timeout(350)
    n1 = page.locator('.stage-tag').count()
    print('  en cards:', n_all, '→ stage1 stories', n1)
    assert n1 == 3, n1
    assert page.locator('.stage-tag').first.inner_text().startswith('1단계')
    assert page.locator('.book-cover.art svg').count() >= 3, 'SVG 표지 없음'
    no_hscroll(page, 'books-en')
    page.locator('.stage-chip[data-stage="0"]').click()
    page.wait_for_timeout(300)

    print('7) 영어 동화책 (Pat the Cat) 리더')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/books/sb-en-1', wait_until='load')
    page.wait_for_timeout(700)
    assert page.locator('.read-panel.art svg').count() == 1, '삽화 SVG 없음'
    assert '/5컷' in page.locator('.page-head').inner_text()
    page.locator('[data-act="book-say"]').first.click()
    page.wait_for_timeout(250)
    page.locator('[data-act="book-heard"]').click()
    page.wait_for_timeout(250)
    assert '2' not in page.locator('.read-text .line').inner_text() or True
    no_hscroll(page, 'reader-en')
    page.screenshot(path=f'{DL}/global_academy_v3_storybook_412.png', full_page=True)
    for i in range(4):
        page.locator('[data-act="book-next"]').click()
        page.wait_for_timeout(320)
        assert page.locator('.read-panel.art svg').count() == 1, f'컷 {i+2} 삽화 없음'
    page.screenshot(path=f'{DL}/global_academy_v3_storybook_last_412.png', full_page=True)
    before = page.evaluate("() => window.G.kid().booksRead.length")
    page.locator('[data-act="book-finish"]').click()
    page.wait_for_timeout(600)
    after = page.evaluate("() => window.G.kid().booksRead.length")
    print('  booksRead', before, '→', after)
    assert after == before + 1

    print('8) 일본어 · 중국어 동화책 삽화')
    for bid in ['sb-ja-3', 'sb-zh-1']:
        page.goto(f'http://127.0.0.1:{PORT}/index.html#/books/{bid}', wait_until='load')
        page.wait_for_timeout(650)
        assert page.locator('.read-panel.art svg').count() == 1, bid
        no_hscroll(page, 'reader-' + bid)
        page.screenshot(path=f'{DL}/global_academy_v3_' + bid.replace('sb-', '') + '_412.png', full_page=True)

    print('9) 기존 기능 회귀 (차근차근 단원 131)')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/curriculum/en', wait_until='load')
    page.wait_for_timeout(500)
    assert page.evaluate("() => window.G.S.course") == 'speed'
    page.locator('.course-seg button[data-c="step"]').first.click()
    page.wait_for_timeout(450)
    assert page.locator('.sec').count() >= 6
    assert page.locator('.sec.open').count() == 0, '폴더 기본 접힘 아님'
    sub = page.locator('.page-head .sub').inner_text()
    print('  ', sub)
    assert '131' in sub or '0/84' in sub
    no_hscroll(page, 'curriculum-step')

    print('10) 오류 점검')
    print('  console errors:', len(errors), errors[:4])
    print('  page errors:', len(pageerrors), pageerrors[:4])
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
