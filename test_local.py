"""글로벌 언어유치원 로컬 검증 — 412x915(폴드8 접힘) 실기기 클릭 흐름
확인: 로비 → 영어관(초등반) 4교시 → 문장 조립 → 도장/코인 → 커리큘럼 폴더 →
      둘째(유아반) 일본어 그림 퀴즈 → 반 전환 → 중국어 → 학부모 PIN → 급식실 → 라디오
"""
import functools, http.server, socketserver, threading, os, json
from playwright.sync_api import sync_playwright

ROOT = '/workspace/global-lang-academy'
PORT = 8791
DL = '/workspace/downloads'
os.makedirs(DL, exist_ok=True)


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), handler)
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


col = {'console': [], 'errors': [], 'failed': []}


def state(page):
    return page.evaluate("""() => {
      const s = JSON.parse(localStorage.getItem('gla.v1') || '{}');
      const k = s.kids && s.kids[s.active];
      return k ? {name: k.name, band: k.band, draft: k.draft, stamps: k.stamps, claims: k.claims, done: k.done, snacks: k.snacks} : null;
    }""")


def solve_opt(page):
    """현재 문제의 정답을 눌러 다음 문제로 넘긴다."""
    before = state(page)['draft']['p3']['correct']
    n = page.locator('[data-act="answer"]').count()
    for i in range(n):
        page.locator('[data-act="answer"]').nth(i).click()
        page.wait_for_timeout(240)
        if state(page)['draft']['p3']['correct'] > before:
            return True
    return False


def solve_asm(page, sent):
    toks = [t for t in sent.split() if t]
    used = []
    for t in toks:
        btns = page.locator('[data-act="asm-add"]')
        for i in range(btns.count()):
            b = btns.nth(i)
            if b.inner_text().strip() == t and i not in used:
                b.click()
                used.append(i)
                page.wait_for_timeout(60)
                break
    page.click('[data-act="asm-check"]')
    page.wait_for_timeout(300)


def main():
    serve()
    out = {}
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 412, 'height': 915}, device_scale_factor=2,
                            is_mobile=True, has_touch=True, locale='ko-KR')
        page = ctx.new_page()
        page.on('console', lambda m: col['console'].append((m.type, m.text)) if m.type == 'error' else None)
        page.on('pageerror', lambda e: col['errors'].append(str(e)))
        page.on('requestfailed', lambda r: col['failed'].append(r.url))
        page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='networkidle')
        page.wait_for_timeout(700)

        out['title'] = page.title()
        out['doors'] = page.locator('.door').count()
        out['door_flags'] = page.locator('.door .flag svg').count()
        out['overflow_lobby'] = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        page.screenshot(path=f'{DL}/global_academy_lobby_412.png')

        # ---------------- 첫째 · 영어관 (초등반) ----------------
        page.click('.door[data-lang="en"]')
        page.wait_for_timeout(400)
        out['first_band'] = state(page)['band']
        page.click('[data-act="weather"][data-i="1"]')
        page.wait_for_timeout(150)
        page.click('[data-act="mood"][data-i="0"]')
        page.wait_for_timeout(150)
        page.click('[data-act="said-hello"]')
        page.wait_for_timeout(300)
        page.click('[data-act="period"][data-n="2"]')
        page.wait_for_timeout(300)
        out['elem_words'] = page.locator('.chips .wchip').count()
        out['elem_sents'] = page.locator('.sentence').count()
        # 낱말 3개 + 문장 1개 듣기 → 2교시 완료
        for i in range(3):
            page.locator('.chips .wchip').nth(i).click()
            page.wait_for_timeout(120)
        page.locator('.sentence [data-speak="sent"]').first.click()
        page.wait_for_timeout(300)
        out['p2_done'] = page.locator('.period-rail .pr.done').count()
        page.wait_for_timeout(2400)
        page.screenshot(path=f'{DL}/global_academy_class_412.png')

        # 3교시: 따라쓰기 + 5문제 (문장 조립 포함)
        page.click('[data-act="period"][data-n="3"]')
        page.wait_for_timeout(400)
        box = page.locator('#traceInk').bounding_box()
        page.mouse.move(box['x'] + 70, box['y'] + 70)
        page.mouse.down()
        for t in range(1, 14):
            page.mouse.move(box['x'] + 70 + t * 6, box['y'] + 70 + t * 5)
        page.mouse.up()
        page.wait_for_timeout(250)
        out['trace_ok'] = state(page)['draft']['p3']['trace']

        sents = page.evaluate("""() => {
          const s = JSON.parse(localStorage.getItem('gla.v1'));
          const k = s.kids[s.active], d = k.draft;
          const L = window.GLA_DATA.languages.find(l => l.key === d.lang);
          const u = L.units.find(x => x.id === d.unit);
          const parts = u.sent.split(/(?<=[.!?。！？])\s*/).filter(Boolean);
          let out = parts.length >= 2 ? [parts[0], parts.slice(1).join(' ')]
            : [u.sent, d.lang === 'ja' ? '「' + u.word + '」と いってみましょう。'
              : d.lang === 'zh' ? '请说「' + u.word + '」。' : 'Can you say “' + u.word + '”?'];
          return out;
        }""")
        sent = sents[0]
        asm_seen = 0
        asm_ok = 0
        for _ in range(14):
            if state(page)['draft']['p3']['correct'] >= 5:
                break
            if page.locator('[data-act="asm-add"]').count():
                asm_seen += 1
                if asm_seen == 1:
                    page.wait_for_timeout(300)
                    page.screenshot(path=f'{DL}/global_academy_assembly_412.png')
                before = state(page)['draft']['p3']['correct']
                for cand in sents:
                    solve_asm(page, cand)
                    if state(page)['draft']['p3']['correct'] > before:
                        asm_ok += 1
                        break
                    page.click('[data-act="asm-clear"]')
                    page.wait_for_timeout(120)
            else:
                solve_opt(page)
        out['asm_steps'] = asm_seen
        out['asm_ok'] = asm_ok
        out['p3_correct'] = state(page)['draft']['p3']['correct']

        # 4교시 → 발표 → 도장
        page.click('[data-act="period"][data-n="4"]')
        page.wait_for_timeout(400)
        page.screenshot(path=f'{DL}/global_academy_showtell_412.png')
        page.click('[data-act="said"]')
        page.wait_for_timeout(1000)
        out['stamp_open'] = page.locator('#stampModal.open').count() > 0
        if page.locator('[data-act="claim"]').count():
            page.click('[data-act="claim"]')
            page.wait_for_timeout(2600)
        d = state(page)
        out['stamps'] = len(d['stamps'])
        out['claims'] = len(d['claims'])
        out['done_en'] = len(d['done']['en'])
        page.screenshot(path=f'{DL}/global_academy_stamp_412.png')
        page.click('#stampCard a[href="#/lobby"]')
        page.wait_for_timeout(500)

        # ---------------- 커리큘럼 폴더 ----------------
        page.goto(f'http://127.0.0.1:{PORT}/index.html#/curriculum', wait_until='networkidle')
        page.wait_for_timeout(500)
        out['levels'] = page.locator('.sec').count()
        out['levels_open_default'] = page.locator('.sec-body:visible').count()
        page.locator('.sec-head').first.click()
        page.wait_for_timeout(300)
        out['weeks'] = page.locator('.week').count()
        out['weeks_open_default'] = page.locator('.week-body:visible').count()
        page.locator('.week-head').first.click()
        page.wait_for_timeout(300)
        out['units_visible'] = page.locator('.unit-row:visible').count()
        out['overflow_curriculum'] = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
        page.screenshot(path=f'{DL}/global_academy_curriculum_412.png')
        # 검색
        page.fill('#curSearch', 'apple')
        page.wait_for_timeout(400)
        out['search_rows'] = page.locator('.unit-row:visible').count()
        page.fill('#curSearch', '')
        page.wait_for_timeout(300)

        # ---------------- 둘째 · 일본어관 (유아반) ----------------
        page.click('#profileBtn')
        page.wait_for_timeout(300)
        page.click('.kid-row[data-id="second"]')
        page.wait_for_timeout(600)
        out['second_band'] = state(page)['band']
        page.click('.door[data-lang="ja"]')
        page.wait_for_timeout(500)
        page.click('[data-act="period"][data-n="2"]')
        page.wait_for_timeout(400)
        out['pre_pic_cards'] = page.locator('.pic-card').count()
        page.click('[data-act="period"][data-n="3"]')
        page.wait_for_timeout(500)
        out['pre_quiz_pic'] = page.locator('.opt.pic').count()
        out['pre_quiz_opts'] = page.locator('[data-act="answer"]').count()
        page.wait_for_timeout(2200)
        page.screenshot(path=f'{DL}/global_academy_preschool_412.png')
        # 반 전환
        page.click('[data-act="toggle-band"]')
        page.wait_for_timeout(400)
        out['toggled_band'] = page.locator('[data-act="toggle-band"]').inner_text()
        out['elem_words_after_toggle'] = page.locator('.chips .wchip').count() if page.locator('[data-act="period"][data-n="2"]').count() else 0
        page.click('[data-act="period"][data-n="2"]')
        page.wait_for_timeout(300)
        out['elem_words_after_toggle'] = page.locator('.chips .wchip').count()

        # ---------------- 중국어 성조 수업 ----------------
        page.goto(f'http://127.0.0.1:{PORT}/index.html#/lobby', wait_until='networkidle')
        page.wait_for_timeout(400)
        page.click('.door[data-lang="zh"]')
        page.wait_for_timeout(400)
        page.click('[data-act="period"][data-n="2"]')
        page.wait_for_timeout(400)
        out['zh_tones'] = page.locator('.tone-card svg').count()
        out['overflow_class'] = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")

        # ---------------- 학부모 PIN ----------------
        page.click('#parentBtn')
        page.wait_for_timeout(300)
        for k in '0623':
            page.click(f'#pinPad button[data-k="{k}"]')
            page.wait_for_timeout(70)
        page.wait_for_timeout(400)
        out['parent_open'] = page.locator('#parentModal.open').count() > 0
        out['parent_kids'] = page.locator('.pk').count()
        out['parent_claims'] = page.locator('.claim').count()
        page.screenshot(path=f'{DL}/global_academy_parent_412.png')
        if page.locator('.claim .btn').count():
            page.locator('.claim .btn').first.click()
            page.wait_for_timeout(300)
            out['paid_after_click'] = page.locator('.claim').count()
        page.click('#parentModal [data-close="parentModal"]')
        page.wait_for_timeout(200)

        # ---------------- 급식실 · 라디오 ----------------
        page.goto(f'http://127.0.0.1:{PORT}/index.html#/snack', wait_until='networkidle')
        page.wait_for_timeout(400)
        page.click('[data-act="order"]')
        page.wait_for_timeout(400)
        out['tray'] = page.locator('.tray').count()
        page.screenshot(path=f'{DL}/global_academy_snack_412.png')
        page.goto(f'http://127.0.0.1:{PORT}/index.html#/radio', wait_until='networkidle')
        page.wait_for_timeout(400)
        out['tracks'] = page.locator('.track').count()
        page.click('[data-act="radio-play"]')
        page.wait_for_timeout(500)
        out['overflow_all'] = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")

        out['console_errors'] = col['console']
        out['page_errors'] = col['errors']
        out['request_failed'] = col['failed']
        b.close()
    print(json.dumps(out, ensure_ascii=False, indent=1))


main()
