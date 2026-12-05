# -*- coding: utf-8 -*-
"""실서버 400px 스크린샷 — 1교시 · 복습 마이크 (보고용)"""
import os
from playwright.sync_api import sync_playwright

BASE = 'https://hwen21c-tech.github.io/global-lang-academy/index.html'
DL = '/workspace/downloads'
FAKE_SR = """
window.__recs=[];
window.SpeechRecognition=function(){this.lang='';this.interimResults=false;this.continuous=false;this.maxAlternatives=1;
 var s=this;this.start=function(){window.__recs.push(s);};this.stop=function(){};this.abort=function(){};};
window.webkitSpeechRecognition=window.SpeechRecognition;
"""
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 400, 'height': 900}, device_scale_factor=2,
                        locale='ko-KR', is_mobile=True, has_touch=True)
    ctx.add_init_script(FAKE_SR)
    pg = ctx.new_page()
    pg.goto(BASE + '#/class/en', wait_until='load', timeout=60000)
    pg.wait_for_timeout(1500)
    pg.screenshot(path=f'{DL}/gla_v6_live_p1_400.png', full_page=True)
    pg.locator('[data-act="weather"]').first.click()
    pg.locator('[data-act="mood"]').first.click()
    pg.locator('[data-act="weekday"]').first.click()
    pg.wait_for_timeout(400)
    pg.locator('[data-act="say"][data-kind="hello"]').click()
    pg.wait_for_timeout(400)
    pg.screenshot(path=f'{DL}/gla_v6_live_p1_listening_400.png')
    pg.evaluate("""() => { const r=window.__recs[window.__recs.length-1];
      r.onresult({resultIndex:0, results:[{0:{transcript:"It's sunny! I'm happy! Today is Sunday."}, isFinal:true}]}); }""")
    pg.wait_for_timeout(1800)
    pg.screenshot(path=f'{DL}/gla_v6_live_p1_result_400.png')
    # 복습
    pg.evaluate("""() => { const G=window.G,k=G.kid();
      G.recordLearned(k,'en',G.unitById('en','en1-a'),G.wordPack('en',G.unitById('en','en1-a'),'elem'));
      G.recordWrong(k,{lang:'en',unit:'en1-a',prompt:'테스트',answer:'apple',w:'apple',ko:'사과',em:'🍎'});
      location.hash='#/review/quiz'; }""")
    pg.wait_for_timeout(900)
    pg.locator('[data-act="rv-start"]').first.click()
    pg.wait_for_timeout(900)
    pg.screenshot(path=f'{DL}/gla_v6_live_review_400.png', full_page=True)
    pg.locator('[data-act="rv-mic"]').click()
    pg.wait_for_timeout(400)
    pg.screenshot(path=f'{DL}/gla_v6_live_review_mic_400.png')
    # 라디오 탭
    pg.locator('[data-act="say-close"]').click()
    pg.locator('[data-act="rv-tab"][data-tab="radio"]').click()
    pg.wait_for_timeout(600)
    pg.screenshot(path=f'{DL}/gla_v6_live_radio_400.png', full_page=True)
    b.close()
print('shots done')
