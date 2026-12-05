# -*- coding: utf-8 -*-
"""글로벌 언어유치원 v6 — 실서버(GitHub Pages) 400px 검증
2교시 낱말/문장 🎤 렌더 → 클릭 상태 전환 → 채점 · 콘솔 오류 0 · 가로 스크롤 0 · 스크린샷
"""
import os, sys, json
from playwright.sync_api import sync_playwright

BASE = 'https://hwen21c-tech.github.io/global-lang-academy/index.html'
DL = '/workspace/downloads'
os.makedirs(DL, exist_ok=True)
errors, pageerrors, fails = [], [], []

def ok(cond, msg):
    print(('  ✓ ' if cond else '  ✗ ') + msg)
    if not cond:
        fails.append(msg)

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
  this.start=function(){ window.__recs.push(self); };
  this.stop=function(){}; this.abort=function(){};
};
window.webkitSpeechRecognition = window.SpeechRecognition;
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 400, 'height': 900}, device_scale_factor=2,
                              locale='ko-KR', is_mobile=True, has_touch=True)
    ctx.add_init_script(FAKE_SR)
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: pageerrors.append(str(e)))
    page.goto(BASE + '#/class/en', wait_until='load', timeout=60000)
    page.wait_for_timeout(1200)
    ver = page.evaluate("() => document.querySelector('link[rel=stylesheet]').getAttribute('href')")
    ok('v=1205o' in ver, '실서버 자산 버전 ' + ver)

    print('[1교시 · 실서버]')
    ok(page.locator('[data-act="say"][data-kind="hello"]').count() == 1, '1교시 오늘 인사 🎤')
    ok(hscroll(page, '1교시'), '1교시 가로 스크롤 0')

    print('[2교시 · 실서버]')
    page.evaluate("() => { window.C.startClass('en'); window.C.SESSION.period = 2; window.APP.paint(); }")
    page.wait_for_timeout(700)
    nword = page.locator('[data-act="say"][data-kind="word"]').count()
    nsent = page.locator('[data-act="say"][data-kind="sent"]').count()
    nbook = page.locator('[data-act="say"][data-kind="book"]').count()
    print('   낱말 %d · 문장 %d · 그림책 %d' % (nword, nsent, nbook))
    ok(nword >= 10 and nsent >= 6 and nbook >= 4, '실서버 2교시 🎤 렌더')
    ok(hscroll(page, '2교시'), '2교시 가로 스크롤 0')
    page.screenshot(path=f'{DL}/gla_v6_live_p2_400.png', full_page=True)

    page.locator('[data-act="say"][data-kind="word"]').first.click()
    page.wait_for_timeout(500)
    state = page.evaluate("""() => ({
      hidden: document.getElementById('sayPanel').hidden,
      note: document.getElementById('sayNote').textContent,
      target: document.getElementById('sayTarget').textContent,
      listening: !!document.querySelector('.say-mini.listening')
    })""")
    print('   상태', json.dumps(state, ensure_ascii=False)[:120])
    ok(state['hidden'] is False and '듣고 있어요' in state['note'], '클릭 → 패널 열림 + 듣기 안내')
    ok(state['listening'], '클릭한 버튼 listening 상태')
    page.screenshot(path=f'{DL}/gla_v6_live_listening_400.png')

    page.evaluate("""() => {
      const r = window.__recs[window.__recs.length-1];
      r.onresult({resultIndex:0, results:[{0:{transcript: document.querySelector('[data-act=\\'say\\'][data-kind=\\'word\\']').dataset.text}, isFinal:true}]});
    }""")
    page.wait_for_timeout(1600)
    res = page.evaluate("""() => ({
      stars: document.getElementById('sayStars').textContent,
      heard: document.getElementById('sayHeard').textContent,
      marker: document.getElementById('sayPanel').hidden
    })""")
    print('   채점', json.dumps(res, ensure_ascii=False)[:120])
    ok('⭐' in res['stars'] and '일치율' in res['stars'], '말하면 별점+일치율')
    ok('들린 말' in res['heard'], '들린 말 표시')
    page.screenshot(path=f'{DL}/gla_v6_live_result_400.png')

    # 문장 카드도 눌러 보기
    page.locator('[data-act="say"][data-kind="sent"]').first.click()
    page.wait_for_timeout(400)
    ok(page.evaluate("() => document.getElementById('sayPanel').hidden") is False, '문장 카드 🎤 동작')

    ok(len([e for e in errors if 'favicon' not in e]) == 0, '콘솔 오류 0건 ' + str(errors[:3]))
    ok(len(pageerrors) == 0, '페이지 오류 0건 ' + str(pageerrors[:3]))
    browser.close()

print('\n결과: 실패 %d' % len(fails))
for f in fails:
    print('  -', f)
sys.exit(1 if fails else 0)
