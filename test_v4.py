"""글로벌 언어유치원 4차 검증 — 412×915(폴드8 접힘) 실클릭
🔢 1교시 1분 외국어 숫자 세기(유아반 세기 · 초등반 덧셈/뺄셈)
🎵 4교시 하원 동요 Sing Along(줄 하이라이트 · 줄 듣기 · 초등반 가사 빈칸)
🔁 복습·라디오 탭 🎵 3개국 동요관 · 🔢 외국어 숫자 놀이
검사: 콘솔 오류 0 · 페이지 오류 0 · 가로 스크롤 0 · 기존 4교시 도장 흐름 보존
"""
import functools, http.server, socketserver, threading, os, sys
from playwright.sync_api import sync_playwright

sys.path.insert(0, '/workspace/global-lang-academy')
from test_v3 import finish_p1, finish_p2, finish_p3, finish_p4, draft  # noqa: E402

ROOT = '/workspace/global-lang-academy'
PORT = 8796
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


def num_state(page):
    return page.evaluate("() => { const d = window.C.draft(); return JSON.parse(JSON.stringify(d.p1.num)); }")


def click_center(page, sel, idx=0):
    page.locator(sel).nth(idx).scroll_into_view_if_needed()
    page.locator(sel).nth(idx).click()
    page.wait_for_timeout(260)


def switch_kid(page, kid_id):
    page.locator('#profileBtn').click()
    page.wait_for_timeout(350)
    page.locator(f'.kid-row[data-act="switch-kid"][data-id="{kid_id}"]').first.click()
    page.wait_for_timeout(450)


def blank_answer_index(page):
    """현재 화면 가사 빈칸의 정답 보기 index — 곡 데이터와 화면 문장을 맞춰 찾는다"""
    return page.evaluate("""() => {
        const card = document.querySelector('.blank-card');
        if (!card) return -1;
        const shown = card.querySelector('.blank-line').textContent.trim();
        const opts = [...card.querySelectorAll('.blank-opt')].map(b => b.textContent.trim());
        for (const s of window.SONGLAB.SONGS) {
          for (const b of (s.blanks || [])) {
            const line = (s.lines[b.line] || {}).t || '';
            if (line.replace(b.word, '_____') === shown) return opts.indexOf(b.word);
          }
        }
        return -1;
    }""")


def run(p):
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: (errors.append(m.text) if m.type == 'error' else logs.append(m.text)))
    page.on('pageerror', lambda e: pageerrors.append(str(e)))

    print('0) 데이터 · 자산')
    page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    page.wait_for_timeout(700)
    page.evaluate("() => localStorage.clear()")
    page.reload(wait_until='load')
    page.wait_for_timeout(700)
    info = page.evaluate("""() => ({
        songs: window.SONGLAB.SONGS.length,
        per: window.G.LKEYS.map(k => window.SONGLAB.listOf(k).length),
        words: window.G.LKEYS.map(k => window.SONGLAB.NUM_WORDS[k].length),
        blanks: window.SONGLAB.SONGS.filter(s => (s.blanks || []).length === 2).length
    })""")
    print('  ', info)
    assert info['songs'] == 10, info['songs']
    assert info['per'] == [4, 3, 3], info['per']
    assert info['words'] == [10, 10, 10], info['words']
    assert info['blanks'] == 10, info['blanks']

    print('1) 유아반 · 1교시 🔢 숫자 세기')
    switch_kid(page, 'second')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/class/en', wait_until='load')
    page.wait_for_timeout(800)
    assert page.locator('#numWarmBox').count() == 1, '숫자 워밍업 박스 없음'
    body = page.locator('.period-card').inner_text()
    assert '1분 외국어 숫자 세기' in body, body[:200]
    st = num_state(page)
    print('  ', st['q']['kind'], st['q']['prompt'], 'answer', st['q']['res'])
    assert st['q']['kind'] == 'count', '유아반은 세기 문제여야 함'
    em = page.locator('#numWarmBox .num-emojis').inner_text().strip()
    print('  emoji row:', em, '| n =', st['q']['n'])
    assert em.count(st['q']['em']) == st['q']['n'], '이모지 개수 불일치'
    assert page.locator('#numWarmBox [data-act="cnum-answer"]').count() == 4, '보기 4개 아님'
    assert page.locator('.num-chips .numchip').count() == 10, '숫자 카드 10개 아님'
    no_hscroll(page, 'p1-num-pre')
    # 오답 → 정답 → 다음 문제
    wrong = [i for i, o in enumerate(st['q']['opts']) if o['v'] != str(st['q']['res'])][0]
    page.locator(f'[data-act="cnum-answer"][data-i="{wrong}"]').click()
    page.wait_for_timeout(320)
    assert '다시!' in page.locator('#numWarmBox .feedback').inner_text()
    assert num_state(page)['state'] == 'no'
    page.locator('[data-act="cnum-next"]').click()
    page.wait_for_timeout(320)
    st = num_state(page)
    right = [i for i, o in enumerate(st['q']['opts']) if o['v'] == str(st['q']['res'])][0]
    page.locator(f'[data-act="cnum-answer"][data-i="{right}"]').click()
    page.wait_for_timeout(320)
    assert '✓' in page.locator('#numWarmBox .feedback').inner_text()
    assert num_state(page)['ok'] == 1, '정답 카운트 없음'
    print('  정답 피드백:', page.locator('#numWarmBox .feedback').inner_text())
    # 1교시는 숫자 놀이 없이도 끝난다(블로킹 없음)
    assert page.evaluate("() => window.C.periodDone(1)") is False
    finish_p1(page)
    assert page.evaluate("() => window.C.periodDone(1)") is True, '1교시 완료 조건이 막힘'
    page.locator('#numWarmBox').scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    no_hscroll(page, 'p1-num-pre-shot')
    page.screenshot(path=f'{DL}/global_academy_v4_math_412.png')

    print('2) 초등반 · 1교시 🔢 외국어 셈')
    switch_kid(page, 'first')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/class/en', wait_until='load')
    page.wait_for_timeout(800)
    st = num_state(page)
    print('  ', st['q']['kind'], st['q']['prompt'], 'answer', st['q']['res'])
    assert st['q']['kind'] == 'math', '초등반은 덧셈·뺄셈이어야 함'
    assert page.locator('.num-math').count() == 1
    assert page.evaluate("() => !!document.querySelector('#numWarmBox .num-opt .num-w')")
    assert page.locator('#numWarmBox .num-n').count() == 0, '초등반 보기에 숫자자가 보이면 안 됨'
    right = [i for i, o in enumerate(st['q']['opts']) if o['v'] == str(st['q']['res'])][0]
    page.locator(f'[data-act="cnum-answer"][data-i="{right}"]').click()
    page.wait_for_timeout(320)
    assert num_state(page)['state'] == 'ok'
    assert st['q']['res'] <= 10
    page.locator('#numWarmBox').scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    no_hscroll(page, 'p1-num-elem-shot')
    page.screenshot(path=f'{DL}/global_academy_v4_math_elem_412.png')

    print('3) 4교시 🎵 하원 동요 Sing Along')
    finish_p1(page)
    finish_p2(page)
    finish_p3(page)
    finish_p4(page)
    page.wait_for_timeout(400)
    page.locator('[data-act="said"]').click()
    page.wait_for_timeout(600)
    assert page.locator('#stampModal.open').count() == 1, '도장 모달 없음'
    assert page.locator('[data-act="song-open"]').count() == 1, '도장 카드에 동요 버튼 없음'
    page.locator('[data-act="song-open"]').click()
    page.wait_for_timeout(900)
    assert page.locator('#stampModal.open').count() == 0, '도장 모달이 닫히지 않음'
    assert page.locator('#songCard').count() == 1, '동요 카드 없음'
    assert page.locator('.song-chips .song-chip').count() == 4, '영어 동요 4곡 아님'
    title = page.locator('#songCard .song-head b').inner_text()
    print('  오늘의 동요:', title)
    lines = page.locator('#songCard .song-line')
    print('  가사 줄:', lines.count())
    assert lines.count() >= 4
    # ▶ 같이 부르기 → 첫 줄 하이라이트
    page.locator('[data-act="csong-play"]').click()
    page.wait_for_timeout(700)
    on_idx = page.evaluate("""() => { const els=[...document.querySelectorAll('#songCard .song-line')];
        const i = els.findIndex(e => e.classList.contains('on')); return {i, n: els.filter(e=>e.classList.contains('on')).length}; }""")
    print('  하이라이트:', on_idx)
    assert on_idx['i'] == 0 and on_idx['n'] == 1, '첫 줄 하이라이트 없음'
    assert '멈춤' in page.locator('#songCard .song-ctrl .btn').inner_text()
    hi = page.evaluate("""() => { const e=document.querySelector('#songCard .song-line.on'); const s=getComputedStyle(e);
        return {bg:s.backgroundColor, border:s.borderColor}; }""")
    print('  강조 색:', hi)
    assert hi['bg'] != 'rgba(0, 0, 0, 0)'
    # 자동으로 다음 줄로 넘어가는지(음성 onend 또는 폴백 타이머)
    moved = False
    for _ in range(14):
        page.wait_for_timeout(500)
        idx = page.evaluate("() => [...document.querySelectorAll('#songCard .song-line')].findIndex(e=>e.classList.contains('on'))")
        if idx >= 1:
            moved = True
            break
    print('  다음 줄로 이동:', moved)
    assert moved, '한 줄씩 넘어가지 않음'
    page.locator('#songCard').scroll_into_view_if_needed()
    page.wait_for_timeout(250)
    page.screenshot(path=f'{DL}/global_academy_v4_song_playing_412.png')
    page.locator('[data-act="csong-stop"]').click()
    page.wait_for_timeout(300)
    assert page.locator('#songCard .song-line.on').count() == 0, '멈춤 후 하이라이트 남음'
    assert '같이 부르기' in page.locator('#songCard .song-ctrl .btn').inner_text()
    # 줄 개별 듣기
    page.locator('[data-act="csong-line"]').nth(2).click()
    page.wait_for_timeout(400)
    idx = page.evaluate("() => [...document.querySelectorAll('#songCard .song-line')].findIndex(e=>e.classList.contains('on'))")
    assert idx == 2, '줄 탭 듣기 하이라이트 실패'
    # 가사 빈칸 채우기(초등반)
    assert page.locator('.blank-card').count() == 1, '빈칸 카드 없음'
    shown = page.locator('.blank-line').inner_text()
    print('  빈칸:', shown)
    assert '_____' in shown, shown
    assert page.locator('.blank-opt').count() == 3, '3지선다 아님'
    ai = blank_answer_index(page)
    print('  정답 index:', ai)
    assert ai >= 0
    page.locator('.blank-opt').nth(ai).click()
    page.wait_for_timeout(320)
    assert '✓ 정답' in page.locator('.blank-card .feedback').inner_text()
    assert page.evaluate("() => window.C.SESSION.song.blank.state") == 'ok'
    before = page.locator('.blank-line').inner_text()
    page.locator('[data-act="csong-blank-next"]').click()
    page.wait_for_timeout(350)
    assert page.locator('.blank-line').inner_text() != before, '다른 줄로 안 바뀜'
    # 곡 바꾸기
    page.locator('[data-act="csong-pick"][data-id="en-happy"]').click()
    page.wait_for_timeout(500)
    assert 'Happy' in page.locator('#songCard .song-head b').inner_text()
    print('  곡 전환 OK')
    page.locator('#songCard').scroll_into_view_if_needed()
    page.wait_for_timeout(350)
    no_hscroll(page, 'p4-song')
    page.screenshot(path=f'{DL}/global_academy_v4_song_412.png')

    print('4) 🔁 복습·라디오 · 🎵 동요관 + 🔢 숫자 놀이')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/review', wait_until='load')
    page.wait_for_timeout(700)
    tabs = page.locator('.lang-tabs.wrap button')
    print('  복습 탭:', tabs.count(), tabs.all_inner_texts())
    assert tabs.count() == 5, '복습 하위 탭 5개 아님'
    assert page.locator('#tabbar a').count() == 5, '하단 5개 탭 유지 실패'
    page.locator('[data-act="rv-tab"][data-tab="song"]').click()
    page.wait_for_timeout(600)
    assert page.locator('.song-rows .song-row').count() == 4, '영어 동요 목록 4곡 아님'
    assert page.locator('#rsongCard').count() == 1
    page.locator('[data-act="rsong-play"]').click()
    page.wait_for_timeout(650)
    assert page.locator('#rsongCard .song-line.on').count() == 1, '동요관 재생 하이라이트 없음'
    page.locator('[data-act="rsong-stop"]').click()
    page.wait_for_timeout(250)
    page.locator('[data-act="rsong-lang"][data-lang="ja"]').click()
    page.wait_for_timeout(500)
    assert page.locator('.song-rows .song-row').count() == 3, '일본어 동요 3곡 아님'
    assert 'ちょうちょう' in page.locator('.song-rows').inner_text()
    page.locator('[data-act="rsong-pick"][data-id="ja-chocho"]').click()
    page.wait_for_timeout(400)
    assert 'ちょうちょう' in page.locator('#rsongCard .song-head b').inner_text()
    page.locator('#rsongCard .song-line').nth(1).click()
    page.wait_for_timeout(400)
    assert page.evaluate("() => window.V.RS.idx") == 1
    no_hscroll(page, 'review-song')

    page.locator('[data-act="rv-tab"][data-tab="num"]').click()
    page.wait_for_timeout(600)
    assert page.locator('#numPlayBox').count() == 1
    q = page.evaluate("() => JSON.parse(JSON.stringify(window.V.RNU.q))")
    print('  숫자놀이:', q['lang'], q['kind'], q['prompt'], q['res'])
    assert q['kind'] == 'math', '첫째(초등반)는 셈이어야 함'
    assert page.locator('#numPlayBox [data-act="rnum-answer"]').count() == 4
    right = [i for i, o in enumerate(q['opts']) if o['v'] == str(q['res'])][0]
    page.locator(f'[data-act="rnum-answer"][data-i="{right}"]').click()
    page.wait_for_timeout(320)
    assert page.evaluate("() => window.V.RNU.state") == 'ok'
    assert page.evaluate("() => window.V.RNU.ok") == 1
    old = page.locator('#numPlayBox .num-q').inner_text()
    page.locator('[data-act="rnum-next"]').click()
    page.wait_for_timeout(320)
    assert page.evaluate("() => window.V.RNU.state") == ''
    page.locator('[data-act="rnum-lang"][data-lang="ja"]').click()
    page.wait_for_timeout(500)
    q = page.evaluate("() => JSON.parse(JSON.stringify(window.V.RNU.q))")
    print('  일본어 숫자놀이:', q['prompt'])
    assert q['lang'] == 'ja' and 'は？' in q['prompt']
    assert page.locator('.num-chips .numchip').count() == 10
    # 숫자 카드 누르면 그 나라 말로 읽기(오류 없이)
    page.locator('.num-chips .numchip').nth(2).click()
    page.wait_for_timeout(250)
    no_hscroll(page, 'review-num')
    page.screenshot(path=f'{DL}/global_academy_v4_review_412.png')

    print('5) 유아반 복습 숫자 놀이(세기) · 기존 기능 회귀')
    switch_kid(page, 'second')
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/review/num', wait_until='load')
    page.wait_for_timeout(700)
    q = page.evaluate("() => JSON.parse(JSON.stringify(window.V.RNU.q))")
    print('  ', q['kind'], q['prompt'])
    assert q['kind'] == 'count', '유아반은 세기여야 함'
    print('  emojis', page.locator('#numPlayBox .num-emojis').count(), 'num-n', page.locator('#numPlayBox .num-n').count())
    assert page.locator('#numPlayBox .num-emojis').count() == 1, '유아반 이모지 줄 없음'
    assert page.locator('#numPlayBox .num-n').count() == 4, '유아반 보기에 숫자자 표시 필요'
    page.goto(f'http://127.0.0.1:{PORT}/index.html#/lobby', wait_until='load')
    page.wait_for_timeout(500)
    assert page.locator('#tabbar a').count() == 5, '하단 5개 탭 유지 실패'
    assert '복습' in page.locator('#tabbar').inner_text()

    print('6) 오류 점검')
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
