# -*- coding: utf-8 -*-
"""글로벌 언어유치원 v6 — 🎤 따라 말하기 실브라우저 검증 (400px 모바일)
1·2교시 · 복습에 마이크 버튼 렌더 → 클릭 시 상태 전환(패널·듣기 표시) → 인식 결과 채점
콘솔 오류 0 · 페이지 오류 0 · 가로 스크롤 0 · 스크린샷 저장
"""
import functools, http.server, socketserver, threading, os, json, sys, time
from playwright.sync_api import sync_playwright

ROOT = '/workspace/global-lang-academy'
PORT = 8796
DL = '/workspace/downloads'
os.makedirs(DL, exist_ok=True)

errors, pageerrors = [], []
fails = []

def ok(cond, msg):
    print(('  ✓ ' if cond else '  ✗ ') + msg)
    if not cond:
        fails.append(msg)

def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), handler)
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

def hscroll(page, label):
    v = page.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
    good = v['sw'] <= v['iw'] + 1
    print(('  hscroll OK  ' if good else '  HSCROLL BAD ') + label + f"  ({v['sw']} <= {v['iw']})")
    return good

FAKE_SR = """
window.__recs = [];
window.SpeechRecognition = function(){
  this.lang=''; this.interimResults=false; this.continuous=false; this.maxAlternatives=1;
  var self=this;
  this.start=function(){ window.__recs.push(self); window.__last = self; };
  this.stop=function(){}; this.abort=function(){};
};
window.webkitSpeechRecognition = window.SpeechRecognition;
"""

def main():
    httpd = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={'width': 400, 'height': 900}, device_scale_factor=2,
                                  locale='ko-KR', is_mobile=True, has_touch=True)
        ctx.add_init_script(FAKE_SR)
        page = ctx.new_page()
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: pageerrors.append(str(e)))

        page.goto(f'http://127.0.0.1:{PORT}/index.html#/class/en', wait_until='networkidle')
        page.wait_for_timeout(700)

        print('[1교시]')
        ok(page.locator('[data-act="say"][data-kind="hello"]').count() == 1, '1교시 오늘 인사 🎤 버튼')
        ok(hscroll(page, '1교시'), '1교시 가로 스크롤 0')
        page.screenshot(path=f'{DL}/gla_v6_p1_mic_400.png', full_page=True)

        # 날씨·기분·요일 고르고 마이크 → 듣기 상태
        page.locator('[data-act="weather"]').first.click()
        page.locator('[data-act="mood"]').first.click()
        page.locator('[data-act="weekday"]').first.click()
        page.wait_for_timeout(300)
        page.locator('[data-act="say"][data-kind="hello"]').click()
        page.wait_for_timeout(400)
        hidden = page.evaluate("() => document.getElementById('sayPanel').hidden")
        note = page.evaluate("() => document.getElementById('sayNote').textContent")
        target = page.evaluate("() => document.getElementById('sayTarget').textContent")
        listening = page.evaluate("() => document.querySelector('[data-kind=\\'hello\\']').classList.contains('listening')")
        print('   패널 hidden=%s · note=%s · target=%s' % (hidden, note[:24], target[:40]))
        ok(hidden is False and '듣고 있어요' in note, '1교시 마이크 → 패널 + 듣기 안내')
        ok(listening, '버튼 듣기 상태(listening) 전환')
        page.screenshot(path=f'{DL}/gla_v6_p1_listening_400.png')
        # 인식 결과 → 채점
        page.evaluate("""() => {
          const r = window.__recs[window.__recs.length-1];
          r.onresult({resultIndex:0, results:[{0:{transcript: document.getElementById('sayTarget').textContent}, isFinal:true}]});
        }""")
        page.wait_for_timeout(1500)
        stars = page.evaluate("() => document.getElementById('sayStars').textContent")
        heard = page.evaluate("() => document.getElementById('sayHeard').textContent")
        print('   별=%s / 들린 말=%s' % (stars[:12], heard[:30]))
        ok('⭐' in stars, '1교시 인식 결과 별점 표시')
        ok('들린 말' in heard, '1교시 들린 말 표시')
        page.screenshot(path=f'{DL}/gla_v6_p1_result_400.png')

        print('[2교시 · 유아반]')
        page.evaluate("() => { document.getElementById('sayPanel').hidden = true; window.G.kid().band='pre'; window.G.save(); window.C.resetSession(); window.C.startClass('en'); window.C.SESSION.period=2; location.hash='#/class/en'; }")
        page.wait_for_timeout(700)
        page.evaluate("() => { if (!window.C.SESSION) window.C.startClass('en'); window.C.SESSION.period = 2; window.APP.paint(); }")
        page.wait_for_timeout(600)
        nword = page.locator('[data-act="say"][data-kind="word"]').count()
        nsent = page.locator('[data-act="say"][data-kind="sent"]').count()
        nbook = page.locator('[data-act="say"][data-kind="book"]').count()
        print('   낱말 %d · 문장 %d · 그림책 %d' % (nword, nsent, nbook))
        ok(nword >= 10 and nsent >= 4 and nbook >= 4, '유아반 🎤 버튼 렌더 (낱말·문장·그림책)')
        ok(hscroll(page, '2교시 유아반'), '2교시 가로 스크롤 0')
        page.screenshot(path=f'{DL}/gla_v6_p2_words_400.png', full_page=True)

        # 낱말 마이크 클릭 → 부분 일치 채점
        page.locator('[data-act="say"][data-kind="word"]').first.click()
        page.wait_for_timeout(400)
        page.screenshot(path=f'{DL}/gla_v6_p2_listening_400.png')
        tw = page.evaluate("() => document.getElementById('sayTarget').textContent")
        page.evaluate("""() => {
          const r = window.__recs[window.__recs.length-1];
          r.onresult({resultIndex:0, results:[{0:{transcript:'zzz'}, isFinal:true}]});
        }""")
        page.wait_for_timeout(1500)
        stars2 = page.evaluate("() => document.getElementById('sayStars').textContent")
        print('   대상=%s · 별=%s' % (tw[:20], stars2[:12]))
        ok('⭐' in stars2, '2교시 낱말 채점(별 1~3)')
        page.screenshot(path=f'{DL}/gla_v6_p2_result_400.png')

        print('[말하다 잠깐 멈춰도 이어 듣기]')
        page.evaluate("() => { document.getElementById('sayPanel').hidden = true; }")
        page.locator('[data-act="say"][data-kind="word"]').first.click()
        page.wait_for_timeout(300)
        target_word = page.evaluate("() => document.querySelector('[data-act=\\'say\\'][data-kind=\\'word\\']').dataset.text")
        cut = max(1, len(target_word) // 2)
        head, tail = target_word[:cut], target_word[cut:]
        page.evaluate("(h) => { const r=window.__recs[window.__recs.length-1]; r.onresult({resultIndex:0, results:[{0:{transcript:h}, isFinal:true}]}); r.onend(); }", head)
        page.wait_for_timeout(600)
        page.evaluate("(t) => { const r=window.__recs[window.__recs.length-1]; r.onresult({resultIndex:0, results:[{0:{transcript:t}, isFinal:true}]}); }", tail)
        page.wait_for_timeout(1900)
        heard2 = page.evaluate("() => document.getElementById('sayHeard').textContent")
        stars3 = page.evaluate("() => document.getElementById('sayStars').textContent")
        print('   대상=%s · 조각=%s|%s · 들린 말=%s · 별=%s' % (target_word, head, tail, heard2[:40], stars3[:10]))
        ok(head in heard2 and tail in heard2, '끊긴 뒤 이어 들은 말이 합쳐짐')
        ok('⭐⭐⭐' in stars3, '이어 들은 말로 만점 판정')

        print('[2교시 · 초등반]')
        page.evaluate("() => { document.getElementById('sayPanel').hidden = true; window.G.kid().band='elem'; window.G.save(); window.C.resetSession(); window.C.startClass('en'); window.C.SESSION.period=2; location.hash='#/class/en'; }")
        page.wait_for_timeout(700)
        page.evaluate("() => { if (!window.C.SESSION) window.C.startClass('en'); window.C.SESSION.period = 2; window.APP.paint(); }")
        page.wait_for_timeout(600)
        nword2 = page.locator('[data-act="say"][data-kind="word"]').count()
        nsent2 = page.locator('[data-act="say"][data-kind="sent"]').count()
        print('   낱말 %d · 문장 %d' % (nword2, nsent2))
        ok(nword2 >= 12 and nsent2 >= 6, '초등반 🎤 버튼 렌더')
        ok(hscroll(page, '2교시 초등반'), '2교시 초등반 가로 스크롤 0')
        page.screenshot(path=f'{DL}/gla_v6_p2_elem_400.png', full_page=True)

        print('[복습]')
        page.evaluate("""() => {
          const G=window.G, k=G.kid();
          G.recordLearned(k,'en',G.unitById('en','en1-a'),G.wordPack('en',G.unitById('en','en1-a'),'elem'));
          G.recordWrong(k,{lang:'en',unit:'en1-a',prompt:'테스트',answer:'apple',w:'apple',ko:'사과',em:'🍎'});
          location.hash='#/review/quiz';
        }""")
        page.wait_for_timeout(700)
        page.locator('[data-act="rv-start"]').first.click()
        page.wait_for_timeout(800)
        ok(page.locator('[data-act="rv-mic"]').count() == 1, '복습 퀴즈 🎤 말해보기')
        ok(hscroll(page, '복습 퀴즈'), '복습 가로 스크롤 0')
        page.locator('[data-act="rv-mic"]').click()
        page.wait_for_timeout(400)
        ok(page.evaluate("() => document.getElementById('sayPanel').hidden") is False, '복습 마이크 → 패널 표시')
        page.screenshot(path=f'{DL}/gla_v6_review_mic_400.png')
        page.locator('[data-act="say-close"]').click()
        page.wait_for_timeout(300)
        ok(page.evaluate("() => document.getElementById('sayPanel').hidden") is True, '닫기 버튼으로 패널 닫힘')

        print('[마이크 미지원 안내]')
        page2 = ctx.new_page()
        page2.add_init_script("delete window.SpeechRecognition; delete window.webkitSpeechRecognition; window.SpeechRecognition=undefined; window.webkitSpeechRecognition=undefined;")
        page2.goto(f'http://127.0.0.1:{PORT}/index.html#/class/en', wait_until='networkidle')
        page2.wait_for_timeout(500)
        page2.evaluate("() => { if (!window.C.SESSION) window.C.startClass('en'); window.C.SESSION.period = 2; window.APP.paint(); }")
        page2.wait_for_timeout(400)
        page2.locator('[data-act="say"][data-kind="word"]').first.click()
        page2.wait_for_timeout(300)
        note2 = page2.evaluate("() => document.getElementById('sayNote').textContent")
        print('   안내:', note2[:50])
        ok('지원하지 않' in note2, '미지원 브라우저 안내 문구')

        ok(len([e for e in errors if 'favicon' not in e]) == 0, '콘솔 오류 0건 ' + str(errors[:3]))
        ok(len(pageerrors) == 0, '페이지 오류 0건 ' + str(pageerrors[:3]))
        browser.close()
    httpd.shutdown()

    print('\n결과: 실패 %d' % len(fails))
    for f in fails:
        print('  -', f)
    sys.exit(1 if fails else 0)

main()
