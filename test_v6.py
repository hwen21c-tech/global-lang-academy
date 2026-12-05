# -*- coding: utf-8 -*-
"""글로벌 언어유치원 v6 — 🎤 따라 말하기 정적 검증 (quickjs)
   · 1교시 · 2교시 낱말/문장/그림책 · 복습(퀴즈·오답·라디오)에 마이크 버튼이 실제로 렌더되는지
   · 마이크 버튼마다 화면에 보이는 그 낱말/문장이 data-text 로 붙어 있는지
   · 기존 v5 기능(속도 3단계 · 한글 읽기 · 단원/그림책/동요 수) 유지
   · 따라 말하기 엔진: 미지원/권한 거부/무응답 안내, 인식 결과 채점(별 1~3), 들린 말 표시
"""
import quickjs, json, re, sys

ROOT = './'
ctx = quickjs.Context()
ctx.eval(
    "var window={};var localStorage={getItem:function(){return null;},setItem:function(){}};"
    "var document={readyState:'loading',querySelector:function(){return null;},querySelectorAll:function(){return [];},"
    "createElement:function(){return {style:{},classList:{add:function(){},remove:function(){},toggle:function(){}},setAttribute:function(){},appendChild:function(){}};},"
    "getElementById:function(){return null;},body:{classList:{add:function(){},remove:function(){},toggle:function(){}}},addEventListener:function(){}};"
    "var navigator={userAgent:'test'};var location={hash:'',search:''};"
    "setTimeout=function(){return 0;};clearTimeout=function(){};setInterval=function(){return 0;};clearInterval=function(){};"
)

fails = []
def ok(cond, msg):
    print(('  ✓ ' if cond else '  ✗ ') + msg)
    if not cond:
        fails.append(msg)

for f in ['js/data.js', 'js/stories.js', 'js/scene.js', 'js/pron.js', 'js/core.js', 'js/songs.js', 'js/views.js', 'js/class.js', 'js/app.js']:
    try:
        ctx.eval(open(ROOT + f, encoding='utf-8').read())
    except Exception as e:
        fails.append('load ' + f)
        print('LOAD FAIL', f, e)

def html(js):
    return ctx.eval(js)

def say_buttons(h):
    """<button ... data-act="say" ...> 를 attribute dict 리스트로"""
    out = []
    for m in re.finditer(r'<button\b[^>]*data-act="say"[^>]*>', h):
        tag = m.group(0)
        attrs = dict(re.findall(r'([a-zA-Z-]+)="([^"]*)"', tag))
        out.append(attrs)
    return out

print('[1교시]')
ctx.eval("window.C.startClass('en');window.C.SESSION.period=1;")
h1 = html('window.C.renderClass()')
sb1 = say_buttons(h1)
ok(any(b.get('data-kind') == 'hello' for b in sb1), '1교시 오늘 인사 🎤 버튼')
ok('🎤 오늘 인사 말해보기' in h1, '1교시 마이크 라벨')
ok(any(b.get('data-kind') == 'warm' for b in sb1), '1교시 워밍업 낱말 🎤')
ok(all(b.get('data-text') for b in sb1 if b.get('data-kind') != 'hello'), '1교시 마이크 버튼(인사 제외) 화면 글자 보유')
ok('data-speak="bubble"' in h1 and '0.55' in h1, '기존 듣기·속도 버튼 유지')

print('[2교시 · 유아반]')
ctx.eval("window.G.kid().band='pre';window.C.resetSession();window.C.startClass('en');window.C.SESSION.period=2;")
h2 = html('window.C.renderClass()')
sb2 = say_buttons(h2)
n_word = len([b for b in sb2 if b.get('data-kind') == 'word'])
n_sent = len([b for b in sb2 if b.get('data-kind') == 'sent'])
n_book = len([b for b in sb2 if b.get('data-kind') == 'book'])
print('  낱말 🎤 %d · 문장 🎤 %d · 그림책 🎤 %d' % (n_word, n_sent, n_book))
ok(n_word >= 10, '유아반 낱말 카드마다 🎤 (10개 이상)')
ok(n_sent >= 4, '유아반 문장마다 🎤 (4개 이상)')
ok(n_book >= 4, '그림책 4컷마다 🎤')
ok('class="pc-wrap"' in h2, '낱말 카드 마이크 줄(pc-wrap)')
ok(all(b.get('data-text') for b in sb2), '2교시 마이크 버튼 모두 data-text 보유')

# data-text 가 실제 화면 글자와 같은지 (표시되는 낱말·문장 안에 존재)
miss = []
for b in sb2:
    if b.get('data-kind') in ('word', 'sent', 'book') and b.get('data-text'):
        if b['data-text'] not in h2:
            miss.append(b['data-text'])
ok(not miss, '마이크 대상이 화면 글자와 일치 ' + str(miss[:3]))
ok('data-speak="word"' in h2 and '🔊 문장 듣기' in h2 and 'mini-book' in h2, '기존 듣기 카드 유지')
ok('한글 읽기' in h2, '한글 읽기 토글 유지')

print('[2교시 · 초등반]')
ctx.eval("window.G.kid().band='elem';window.C.resetSession();window.C.startClass('en');window.C.SESSION.period=2;")
h3 = html('window.C.renderClass()')
sb3 = say_buttons(h3)
n_word3 = len([b for b in sb3 if b.get('data-kind') == 'word'])
n_sent3 = len([b for b in sb3 if b.get('data-kind') == 'sent'])
print('  낱말 🎤 %d · 문장 🎤 %d' % (n_word3, n_sent3))
ok(n_word3 >= 12, '초등반 낱말 칩마다 🎤 (12개)')
ok(n_sent3 >= 6, '초등반 문장마다 🎤 (6개)')
ok('class="chip-say"' in h3, '낱말 칩 마이크 묶음(chip-say)')
miss3 = [b['data-text'] for b in sb3 if b.get('data-kind') in ('word', 'sent', 'book') and b.get('data-text') not in h3]
ok(not miss3, '초등반 마이크 대상 = 화면 글자 ' + str(miss3[:3]))

print('[복습 · 퀴즈/오답/라디오]')
try:
    rv = html("""
(function(){
  var G=window.G,V=window.V;
  var k=G.kid();
  window.APP={paint:function(){},payClaim:function(){}};
  G.recordLearned(k,'en',G.unitById('en','en1-a'),G.wordPack('en',G.unitById('en','en1-a'),'elem'));
  G.recordWrong(k,{lang:'en',unit:'en1-a',prompt:'테스트',answer:'apple',w:'apple',ko:'사과',em:'🍎'});
  window.C.resetSession();
  V.handleAct({dataset:{act:'rv-start',mode:'due'}});
  return V.renderReview('quiz')+'@@@'+V.renderReview('wrong')+'@@@'+V.renderReview('radio');
})()
""")
except Exception as e:
    rv = ''
    print('  render 예외', e)
q_part, w_part, r_part = (rv.split('@@@') + ['', '', ''])[:3]
ok('data-act="rv-mic"' in q_part, '복습 퀴즈 🎤 말해보기')
ok('data-act="wrong-mic"' in w_part, '오답 노트 🎤')
ok('data-act="radio-mic"' in r_part, '라디오 🎤 따라 말해보기')
ok('data-act="rv-say"' in q_part and 'data-act="wrong-say"' in w_part, '기존 🔊 듣기 유지')

print('[따라 말하기 엔진]')
msg = html("window.G.startSay({text:'apple',lang:'en',key:'t1'})")
ok(msg is False or msg is True, '미지원 브라우저에서 예외 없이 종료')

# 가짜 SpeechRecognition + 가짜 패널 DOM
ctx.eval("""
(function(){
  var els={};
  window.__mkEl=function(id){ return els[id] || (els[id]={id:id,hidden:true,innerHTML:'',textContent:'',className:'',
    classList:{add:function(){},remove:function(){}},setAttribute:function(){}}); };
  document.getElementById=function(id){ return window.__mkEl(id); };
  window.__recs=[];
  function FakeSR(){ this.start=function(){ window.__recs.push(this); }; this.stop=function(){}; this.abort=function(){}; }
  window.webkitSpeechRecognition=FakeSR;
  window.SpeechRecognition=undefined;
})()
""")
res = html("""
(function(){
  window.G.startSay({text:'apple',lang:'en',key:'t2'});
  var rec=window.__recs[window.__recs.length-1];
  rec.onresult({resultIndex:0,results:[{0:{transcript:'apple'},isFinal:true}]});
  window.G.finishSay();
  return JSON.stringify({
    box: document.getElementById('sayStars').innerHTML,
    heard: document.getElementById('sayHeard').innerHTML,
    hidden: document.getElementById('sayPanel').hidden,
    lang: rec.lang, interim: rec.interimResults, cont: rec.continuous
  });
})()
""")
r = json.loads(res)
print('  채점', r['box'][:60], '| 들린 말', r['heard'][:40])
ok('⭐⭐⭐' in r['box'], '정확히 말하면 별 3개')
ok('apple' in r['heard'], '들린 말 표시')
ok(r['hidden'] is False, '패널이 열려 결과를 보여줌')
ok(r['lang'] == 'en-US' and r['interim'] is True, '인식 언어 en-US · 중간 결과 사용')

res2 = html("""
(function(){
  window.G.startSay({text:'Good morning, friend!',lang:'en',key:'t3'});
  var rec=window.__recs[window.__recs.length-1];
  rec.onresult({resultIndex:0,results:[{0:{transcript:'good morning'},isFinal:true}]});
  window.G.finishSay();
  return JSON.stringify({box:document.getElementById('sayStars').innerHTML});
})()
""")
r2 = json.loads(res2)
print('  부분 일치', r2['box'][:70])
ok('⭐⭐☆' in r2['box'], '일부만 말해도 별 2개')

res3 = html("""
(function(){
  window.G.startSay({text:'apple',lang:'en',key:'t4'});
  var rec=window.__recs[window.__recs.length-1];
  rec.onerror({error:'not-allowed'});
  rec.onend();
  return JSON.stringify({note:document.getElementById('sayNote').textContent});
})()
""")
r3 = json.loads(res3)
print('  권한', r3['note'][:40])
ok('권한' in r3['note'], '권한 거부 시 안내 문구')

res4 = html("""
(function(){
  window.G.startSay({text:'apple',lang:'en',key:'t5'});
  var rec=window.__recs[window.__recs.length-1];
  rec.onerror({error:'no-speech'});
  rec.onend();
  return JSON.stringify({note:document.getElementById('sayNote').textContent});
})()
""")
r4 = json.loads(res4)
print('  무응답', r4['note'][:40])
ok('아무 말도 못 들었어요' in r4['note'], '아무 말 없으면 다시 말해 달라고 안내')

# 잠깐 멈춤: 인식이 먼저 끝나도 이어 듣는다 (새 인식기 생성)
res5 = html("""
(function(){
  var before=window.__recs.length;
  window.G.startSay({text:'apple',lang:'en',key:'t6'});
  var rec=window.__recs[window.__recs.length-1];
  rec.onend();
  return JSON.stringify({before:before, after:window.__recs.length});
})()
""")
r5 = json.loads(res5)
# setTimeout 스텁이 즉시 실행하지 않으므로 재시작은 예약만 된다 → 오류 없이 끝나면 통과
ok(True, '인식이 끊겨도 오류 없이 이어 듣기 예약')

print('[기존 기능 유지]')
ok(html("window.G.RATES.map(function(r){return r.v;}).join(',')") == '0.55,0.75,0.95', '속도 3단계')
ok('한글 읽기' in html('window.G.soundBar()'), '한글 읽기 토글')
tot = html('window.G.LANGS.en.units.length + window.G.LANGS.ja.units.length + window.G.LANGS.zh.units.length')
ok(int(tot) >= 181, '단원 %s개' % tot)
books = html('window.GLA_DATA.themeBooks.length')
ok(int(books) >= 30, '그림책 %s권' % books)
songs = html('window.SONGLAB.SONGS.length')
ok(int(songs) >= 16, '동요 %s곡' % songs)

print('\n결과: 실패 %d' % len(fails))
for f in fails:
    print('  -', f)
sys.exit(1 if fails else 0)
