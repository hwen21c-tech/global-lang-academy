"""일본어·중국어·유아반 수업 퀴즈 회귀 검증 (412x915)"""
import functools, http.server, socketserver, threading, os, sys
from playwright.sync_api import sync_playwright

ROOT = '/workspace/global-lang-academy'
PORT = 8794
DL = '/workspace/downloads'
errors, pageerrors = [], []


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), handler)
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def solve_current(page):
    t = page.evaluate("() => { const d=window.C.draft(); const q=(d.p3.qs||[])[d.p3.qi]; return q?q.type:null; }")
    if t == 'asm':
        st = page.evaluate("() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi]; return {answer:q.answer}; }")
        used = []
        for tok in st['answer'].split():
            btns = page.locator('[data-act="asm-add"]')
            n = btns.count()
            for i in range(n):
                if i in used:
                    continue
                if btns.nth(i).inner_text().strip() == tok:
                    btns.nth(i).click(); used.append(i); page.wait_for_timeout(50); break
        page.locator('[data-act="asm-check"]').click()
    elif t:
        idx = page.evaluate("() => { const d=window.C.draft(); const q=d.p3.qs[d.p3.qi]; return q.opts?q.opts.findIndex(o=>o.v===q.answer):-1; }")
        if idx is not None and idx >= 0:
            page.locator('[data-act="answer"]').nth(idx).click()
    page.wait_for_timeout(180)


def solve_mem(page):
    for _ in range(12):
        st = page.evaluate("() => { const m=window.C.SESSION && window.C.SESSION.mem; if(!m) return null; return {cards:m.cards.map(c=>({k:c.k,done:c.done})), matched:m.matched}; }")
        if not st or st['matched'] >= 4:
            return True
        cards = st['cards']
        rem = [i for i, c in enumerate(cards) if not c['done']]
        if not rem:
            return True
        a = rem[0]
        b = [i for i in rem[1:] if cards[i]['k'] == cards[a]['k']][0]
        page.locator('[data-act="mem"]').nth(a).click(); page.wait_for_timeout(150)
        page.locator('[data-act="mem"]').nth(b).click(); page.wait_for_timeout(380)
    return False


def run_one(page, lang, band, shot):
    page.evaluate("() => localStorage.clear()")
    page.reload(wait_until='load'); page.wait_for_timeout(600)
    page.evaluate(f"() => {{ window.G.kid().band = '{band}'; window.G.save(); window.C.resetSession(); }}")
    page.evaluate(f"() => {{ location.hash = '#/class/{lang}'; window.C.startClass('{lang}'); window.C.SESSION.period = 3; window.APP.paint(); }}")
    page.wait_for_timeout(600)
    info = page.evaluate("() => { const d=window.C.draft(); return {total:(d.p3.qs||[]).length, types:(d.p3.qs||[]).map(q=>q.type)}; }")
    print(f'  [{lang}/{band}] quiz {info["total"]} · {info["types"]}')
    assert info['total'] in (8, 10), info
    guard = 0
    while guard < 30:
        guard += 1
        d = page.evaluate("() => { const d=window.C.draft(); return {qi:d.p3.qi, n:(d.p3.qs||[]).length}; }")
        if d['qi'] >= d['n']:
            break
        solve_current(page)
    assert page.evaluate("() => window.C.draft().p3.qi >= window.C.draft().p3.qs.length"), 'quiz stuck'
    for cid in ['traceInk1', 'traceInk2']:
        box = page.locator('#' + cid).bounding_box()
        page.mouse.move(box['x'] + 18, box['y'] + 18)
        page.mouse.down()
        page.mouse.move(box['x'] + 60, box['y'] + 70, steps=5)
        page.mouse.move(box['x'] + 105, box['y'] + 35, steps=5)
        page.mouse.up()
        page.wait_for_timeout(200)
    assert solve_mem(page), 'memory incomplete'
    assert page.evaluate("() => window.C.periodDone(3)"), 'period3 not done'
    page.screenshot(path=f'{DL}/{shot}', full_page=True)
    sw = page.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
    print(f'  hscroll {sw["sw"]} <= {sw["iw"]}')
    assert sw['sw'] <= sw['iw'] + 1
    # 4교시 → 도장
    page.evaluate("() => { window.C.SESSION.period = 4; window.APP.paint(); }")
    page.wait_for_timeout(400)
    page.locator('[data-act="rp-pick"]').nth(0).click(); page.wait_for_timeout(300)
    page.locator('[data-act="rp-pick"]').nth(0).click(); page.wait_for_timeout(300)
    page.locator('[data-act="rp-skip"]').click(); page.wait_for_timeout(400)
    page.locator('[data-act="said"]').click()
    page.wait_for_timeout(500)
    assert page.locator('#stampModal.open').count() == 1
    print('  stamp OK ·', page.locator('#stampCard').inner_text().split('\n')[0])


def run(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2,
                        locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: pageerrors.append(str(e)))
    page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='load')
    page.wait_for_timeout(600)
    print('일본어 초등반'); run_one(page, 'ja', 'elem', 'global_academy_v2_class_ja_412.png')
    print('중국어 초등반'); run_one(page, 'zh', 'elem', 'global_academy_v2_class_zh_412.png')
    print('영어 유아반'); run_one(page, 'en', 'pre', 'global_academy_v2_class_pre_412.png')
    print('errors:', len(errors), errors[:5], '| pageerrors:', len(pageerrors), pageerrors[:5])
    b.close()
    return not errors and not pageerrors


if __name__ == '__main__':
    srv = serve()
    ok = False
    try:
        with sync_playwright() as p:
            ok = run(p)
    except AssertionError as e:
        print('ASSERT FAIL:', e)
    finally:
        srv.shutdown()
    print('RESULT:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)
