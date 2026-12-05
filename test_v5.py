# -*- coding: utf-8 -*-
"""글로벌 언어유치원 v5 — 정적 검증 (quickjs)
   데이터 무결성 · 중복 ID · 한글 읽기 누락 0 · 단원/그림책/동요 수 · 말하기 속도 로직"""
import quickjs, json, re, sys

ROOT = './'
ctx = quickjs.Context()
ctx.eval("var window={};var localStorage={getItem:function(){return null;},setItem:function(){}};"
         "var document={readyState:'loading',querySelector:function(){return null;},querySelectorAll:function(){return [];},"
         "createElement:function(){return {};},getElementById:function(){return null;},body:{classList:{toggle:function(){}}},addEventListener:function(){}};"
         "var navigator={};var document=document||{};")

fails = []
def ok(cond, msg):
    print(('  ✓ ' if cond else '  ✗ ') + msg)
    if not cond: fails.append(msg)

for f in ['js/data.js', 'js/stories.js', 'js/scene.js', 'js/pron.js', 'js/core.js', 'js/songs.js', 'js/views.js', 'js/class.js', 'js/app.js']:
    try:
        ctx.eval(open(ROOT + f, encoding='utf-8').read())
        print('load ok', f)
    except Exception as e:
        fails.append('load ' + f)
        print('LOAD FAIL', f, e)

D = json.loads(ctx.eval('JSON.stringify(window.GLA_DATA)'))
G = ctx.eval('window.G')

print('\n[단원]')
tot = 0
for L in D['languages']:
    step = [u for u in L['units'] if not u.get('spd')]
    spd = [u for u in L['units'] if u.get('spd')]
    secs = {}
    for u in step:
        secs[u['sec']] = secs.get(u['sec'], 0) + 1
    tot += len(step)
    print('  %s: 131→ %d단원(차근차근) + %d 스피드 · %s' % (L['key'], len(step), len(spd), secs))
    ok(len(step) >= 1, L['key'] + ' 단원 있음')
ok(tot >= 180, '총 단원 %d ≥ 180' % tot)

print('\n[ID 중복]')
ids = []
for L in D['languages']:
    ids += [u['id'] for u in L['units']]
dup = [i for i in set(ids) if ids.count(i) > 1]
ok(not dup, '단원 ID 중복 없음 ' + str(dup[:5]))
bids = [b['id'] for b in D['themeBooks']]
bdup = [i for i in set(bids) if bids.count(i) > 1]
ok(not bdup, '그림책 ID 중복 없음 ' + str(bdup[:5]))
sids = [s['id'] for s in json.loads(ctx.eval('JSON.stringify(window.SONGLAB.SONGS)'))]
ok(len(sids) == len(set(sids)), '동요 ID 중복 없음')

print('\n[그림책/동요]')
books = D['themeBooks']
langs = {k: len([b for b in books if b['lang'] == k]) for k in ['en', 'ja', 'zh']}
print('  그림책', len(books), langs)
ok(len(books) >= 28, '그림책 %d ≥ 28권' % len(books))
ok(all(len(b['panels']) >= 4 for b in books), '그림책 모두 4컷 이상')
songs = json.loads(ctx.eval('JSON.stringify(window.SONGLAB.SONGS)'))
print('  동요', len(songs), {k: len([s for s in songs if s['lang'] == k]) for k in ['en', 'ja', 'zh']})
ok(len(songs) >= 15, '동요 %d곡 ≥ 15' % len(songs))
bad_bl = [s['id'] for s in songs if any(b['line'] >= len(s['lines']) or b['word'].lower() not in s['lines'][b['line']]['t'].lower() for b in s['blanks'])]
ok(not bad_bl, '동요 빈칸 데이터 정상 ' + str(bad_bl[:3]))

print('\n[한글 읽기 누락]')
def read(lang, text):
    return ctx.eval('window.GLA_PRON.read(%s,%s)' % (json.dumps(text), json.dumps(lang)))

miss = []
n = 0
for L in D['languages']:
    lang = L['key']
    for u in L['units']:
        texts = [(u['word'], 'word'), (u['sent'], 'sent')]
        for p in (u.get('sents') or []):
            texts.append((p[0], 'sents'))
        for w, _ in texts:
            n += 1
            r = read(lang, w)
            if not r or not re.search(r'[\uac00-\ud7a3]', r):
                miss.append((lang, u['id'], w, r))
for b in D['themeBooks']:
    for p in b['panels']:
        n += 1
        r = read(b['lang'], p['s'])
        if not r or not re.search(r'[\uac00-\ud7a3]', r):
            miss.append((b['lang'], b['id'], p['s'], r))
for s in songs:
    for ln in s['lines']:
        n += 1
        r = read(s['lang'], ln['t'])
        if not r or not re.search(r'[\uac00-\ud7a3]', r):
            miss.append((s['lang'], s['id'], ln['t'], r))
print('  검사', n, '건 · 누락', len(miss))
for m in miss[:12]:
    print('   누락', m)
ok(len(miss) == 0, '한글 읽기 누락 0건')

print('\n[추출 낱말(extras) 읽기]')
miss2 = []
for L in D['languages']:
    lang = L['key']
    for u in L['units']:
        for e in (u.get('extras') or []):
            w = e.split()[0]
            if not re.search(r'[A-Za-z\u3040-\u30FF\u4E00-\u9FFF]', w):
                continue
            r = read(lang, w)
            if not r or not re.search(r'[\uac00-\ud7a3]', r):
                miss2.append((lang, u['id'], w))
print('  누락', len(miss2), miss2[:10])
ok(len(miss2) == 0, 'extras 낱말 읽기 누락 0건')

print('\n[말하기 속도]')
ok(ctx.eval('window.G.RATE_DEFAULT') == 0.75, '기본 속도 0.75x')
ok(ctx.eval('window.G.RATES.map(r=>r.v).join(",")') == '0.55,0.75,0.95', '속도 3단계 0.55/0.75/0.95')
ok(ctx.eval('window.G.rateOf()') == 0.75, '새 아이 rateOf()=0.75')
ok(abs(ctx.eval('window.G.effRate({rate:1})') - 0.75) < 0.001, 'effRate(1.0)=0.75 배율')
ok(abs(ctx.eval('window.G.effRate({rate:0.62})') - 0.47) < 0.001, '느리게 버튼 0.62→0.47')
sb = ctx.eval('window.G.soundBar()')
ok('0.55' in sb and '0.75' in sb and '0.95' in sb and '한글 읽기' in sb, '소리 바 마크업')

print('\n[낱말·문장·퀴즈 분량]')
def pack(lang, uid, band):
    return ctx.eval('JSON.stringify(window.G.wordPack(%s,window.G.unitById(%s,%s),%s))' % (json.dumps(lang), json.dumps(lang), json.dumps(uid), json.dumps(band)))
def spack(lang, uid, n):
    return json.loads(ctx.eval('JSON.stringify(window.G.sentencePack(%s,window.G.unitById(%s,%s),%d))' % (json.dumps(lang), json.dumps(lang), json.dumps(uid), n)))
L0 = D['languages'][0]['units']
sample = [u for u in L0 if not u.get('spd')][:6]
for u in sample:
    w = json.loads(pack('en', u['id'], 'elem'))
    s = spack('en', u['id'], 6)
    print('  %-14s 낱말 %2d · 문장 %d' % (u['id'], len(w), len(s)))
    ok(len(w) >= 10, u['id'] + ' 낱말 10개 이상')
    ok(len(s) >= 6, u['id'] + ' 문장 6개 이상')
for L in D['languages'][1:]:
    for u in [x for x in L['units'] if not x.get('spd')][:2]:
        s = spack(L['key'], u['id'], 6)
        ok(len(s) >= 6, L['key'] + ' ' + u['id'] + ' 문장 6개 이상')

print('\n[스피드 코스]')
for k in ['en', 'ja', 'zh']:
    days = D['speed'][k]['days']
    nread = len(days[0]['read']) + len(days[0].get('more', []))
    print('  %s %d일 · 첫날 read %d개' % (k, len(days), nread))
    ok(nread >= 8, k + ' 스피드 첫날 낱말 2배')
    ok(all(d.get('challenge') for d in days), k + ' 모든 회차 복습 챌린지')

print('\n[한글 읽기 토글]')
ok(ctx.eval('window.G.pronOn()') == True or ctx.eval('window.G.pronOn()') == 1, '기본 ON')
html = ctx.eval("window.G.pronTag('apple','en')")
ok('[애플]' in html, 'pronTag apple → [애플] ' + html)
html2 = ctx.eval("window.G.pronTag('りんご','ja')")
ok(html2.startswith('<span'), 'pronTag りんご ' + html2)
html3 = ctx.eval("window.G.pronTag('苹果','zh')")
ok(html3.startswith('<span'), 'pronTag 苹果 ' + html3)

print('\n결과: 실패 %d' % len(fails))
for f in fails: print('  -', f)
sys.exit(1 if fails else 0)
