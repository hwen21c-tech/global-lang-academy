/* =====================================================================
   글로벌 언어유치원 v4 · songs & numbers
   🔢 외국어 숫자 세기(1~10 · 유아반 세기 / 초등반 덧셈·뺄셈)
   🎵 영·일·중 3개국 동요 15곡(Sing Along 가사 · 초등반 빈칸 채우기)
   class.js(1·4교시)와 views.js(🔁 복습)가 같은 데이터를 함께 쓴다.
   ===================================================================== */
window.SONGLAB = (function () {
  'use strict';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ================================================================ 숫자 */
  const NUM_WORDS = {
    en: [
      { n: 1, w: 'one', label: 'one', sub: '', ko: '하나' },
      { n: 2, w: 'two', label: 'two', sub: '', ko: '둘' },
      { n: 3, w: 'three', label: 'three', sub: '', ko: '셋' },
      { n: 4, w: 'four', label: 'four', sub: '', ko: '넷' },
      { n: 5, w: 'five', label: 'five', sub: '', ko: '다섯' },
      { n: 6, w: 'six', label: 'six', sub: '', ko: '여섯' },
      { n: 7, w: 'seven', label: 'seven', sub: '', ko: '일곱' },
      { n: 8, w: 'eight', label: 'eight', sub: '', ko: '여덟' },
      { n: 9, w: 'nine', label: 'nine', sub: '', ko: '아홉' },
      { n: 10, w: 'ten', label: 'ten', sub: '', ko: '열' }
    ],
    ja: [
      { n: 1, w: 'いち', label: 'いち', sub: 'ichi', ko: '하나' },
      { n: 2, w: 'に', label: 'に', sub: 'ni', ko: '둘' },
      { n: 3, w: 'さん', label: 'さん', sub: 'san', ko: '셋' },
      { n: 4, w: 'よん', label: 'よん', sub: 'yon', ko: '넷' },
      { n: 5, w: 'ご', label: 'ご', sub: 'go', ko: '다섯' },
      { n: 6, w: 'ろく', label: 'ろく', sub: 'roku', ko: '여섯' },
      { n: 7, w: 'なな', label: 'なな', sub: 'nana', ko: '일곱' },
      { n: 8, w: 'はち', label: 'はち', sub: 'hachi', ko: '여덟' },
      { n: 9, w: 'きゅう', label: 'きゅう', sub: 'kyū', ko: '아홉' },
      { n: 10, w: 'じゅう', label: 'じゅう', sub: 'jū', ko: '열' }
    ],
    zh: [
      { n: 1, w: '一', label: '一', sub: 'yī', ko: '하나' },
      { n: 2, w: '二', label: '二', sub: 'èr', ko: '둘' },
      { n: 3, w: '三', label: '三', sub: 'sān', ko: '셋' },
      { n: 4, w: '四', label: '四', sub: 'sì', ko: '넷' },
      { n: 5, w: '五', label: '五', sub: 'wǔ', ko: '다섯' },
      { n: 6, w: '六', label: '六', sub: 'liù', ko: '여섯' },
      { n: 7, w: '七', label: '七', sub: 'qī', ko: '일곱' },
      { n: 8, w: '八', label: '八', sub: 'bā', ko: '여덟' },
      { n: 9, w: '九', label: '九', sub: 'jiǔ', ko: '아홉' },
      { n: 10, w: '十', label: '十', sub: 'shí', ko: '열' }
    ]
  };

  /* 세기 놀이에 쓰는 사물 — 영어는 단수/복수, 중국어는 양사까지 */
  const COUNT_ITEMS = [
    { em: '🍎', en1: 'apple', en: 'apples', ja: 'りんご', zh: '苹果', mw: '个', ko: '사과', zhQ: '有几个苹果？' },
    { em: '⭐', en1: 'star', en: 'stars', ja: 'ほし', zh: '星星', mw: '颗', ko: '별', zhQ: '有几颗星星？' },
    { em: '🐥', en1: 'chick', en: 'chicks', ja: 'ひよこ', zh: '小鸡', mw: '只', ko: '병아리', zhQ: '有几只小鸡？' },
    { em: '🎈', en1: 'balloon', en: 'balloons', ja: 'ふうせん', zh: '气球', mw: '个', ko: '풍선', zhQ: '有几个气球？' },
    { em: '🍪', en1: 'cookie', en: 'cookies', ja: 'クッキー', zh: '饼干', mw: '块', ko: '쿠키', zhQ: '有几块饼干？' },
    { em: '🐟', en1: 'fish', en: 'fish', ja: 'さかな', zh: '鱼', mw: '条', ko: '물고기', zhQ: '有几条鱼？' },
    { em: '🌸', en1: 'flower', en: 'flowers', ja: 'おはな', zh: '花', mw: '朵', ko: '꽃', zhQ: '有几朵花？' },
    { em: '⚽', en1: 'ball', en: 'balls', ja: 'ボール', zh: '球', mw: '个', ko: '공', zhQ: '有几个球？' }
  ];

  const numOf = (lang, n) => NUM_WORDS[lang][Math.max(0, Math.min(9, n - 1))];
  const FALLBACK = { w: '', label: '', sub: '', ko: '' };
  function numWord(lang, n) { return (NUM_WORDS[lang] && NUM_WORDS[lang][n - 1]) || FALLBACK; }

  /* 정답 칭찬 — 화면에는 한국어, 목소리로는 그 나라 말 */
  function praise(lang, q) {
    const w = numWord(lang, q.res);
    if (q.kind === 'count') {
      const it = q.item;
      if (lang === 'en') return { text: 'Yes! ' + w.w + ' ' + (q.res === 1 ? it.en1 : it.en) + '. Great counting!', ko: '정답! ' + it.ko + ' ' + q.res + '개 — ‘' + w.label + '’' };
      if (lang === 'ja') return { text: 'せいかい！ ' + w.w + '。 すごい！', ko: '정답! ' + it.ko + ' ' + q.res + '개 — ‘' + w.label + '’' };
      return { text: '答对了！' + w.w + it.mw + it.zh + '。真棒！', ko: '정답! ' + it.ko + ' ' + q.res + '개 — ‘' + w.label + '’' };
    }
    if (lang === 'en') return { text: 'Yes! ' + w.w + '. Well done!', ko: '정답! 답은 ' + q.res + ' — ‘' + w.label + '’' };
    if (lang === 'ja') return { text: 'せいかい！ ' + w.w + '。 すごい！', ko: '정답! 답은 ' + q.res + ' — ‘' + w.label + '’' };
    return { text: '答对了！' + w.w + '。真棒！', ko: '정답! 답은 ' + q.res + ' — ‘' + w.label + '’' };
  }

  function options(lang, answer, showNumeral) {
    const pool = [answer];
    const others = shuffle(NUM_WORDS[lang].map(x => x.n).filter(n => n !== answer));
    others.slice(0, 3).forEach(n => pool.push(n));
    return shuffle(pool).map(n => {
      const w = numWord(lang, n);
      return { v: String(n), num: n, label: w.label, sub: w.sub, ko: w.ko, showNumeral: !!showNumeral };
    });
  }

  /* 한 문제 — band: 'pre'(세기) / 'elem'(덧셈·뺄셈) */
  function question(lang, band) {
    if (!NUM_WORDS[lang]) lang = 'en';
    if (band === 'pre') {
      const item = pick(COUNT_ITEMS);
      const n = 1 + Math.floor(Math.random() * 10);
      const w = numWord(lang, n);
      const prompt = lang === 'en' ? 'How many ' + (n === 1 ? item.en1 : item.en) + '?'
        : lang === 'ja' ? item.ja + 'は いくつ？'
          : item.zhQ;
      const q = {
        lang: lang, band: band, kind: 'count', em: item.em, n: n, res: n, item: item,
        prompt: prompt, promptKo: item.ko + '가 몇 개일까요? 숫자를 골라요.',
        answerWord: w, praise: '', praiseKo: ''
      };
      const p = praise(lang, q);
      q.praise = p.text; q.praiseKo = p.ko;
      q.opts = options(lang, n, true);
      return q;
    }
    let a, b, res, plus = Math.random() < 0.5;
    if (plus) {
      a = 1 + Math.floor(Math.random() * 7);           // 1~7
      b = 1 + Math.floor(Math.random() * (9 - a));     // 합이 10 이하
      res = a + b;
    } else {
      res = 1 + Math.floor(Math.random() * 8);         // 1~8
      b = 1 + Math.floor(Math.random() * (9 - res));
      a = res + b;
    }
    const prompt = lang === 'en' ? 'What is ' + a + (plus ? ' plus ' : ' minus ') + b + '?'
      : lang === 'ja' ? a + (plus ? ' たす ' : ' ひく ') + b + ' は？'
        : a + (plus ? ' 加 ' : ' 减 ') + b + ' 等于几？';
    const q = {
      lang: lang, band: band, kind: 'math', a: a, b: b, plus: plus, res: res,
      prompt: prompt,
      promptKo: a + (plus ? ' 더하기 ' : ' 빼기 ') + b + '는? 숫자 말을 골라요.',
      answerWord: numWord(lang, res), praise: '', praiseKo: ''
    };
    const p = praise(lang, q);
    q.praise = p.text; q.praiseKo = p.ko;
    q.opts = options(lang, res, false);
    return q;
  }

  /* 문제·선택지 마크업 — class(1교시)와 복습 탭이 같이 쓴다 */
  function numBoxHTML(q, st, p) {
    if (!q) return '';
    const state = (st && st.state) || '';
    const picks = (st && st.picked) != null ? st.picked : -1;
    let face = '';
    if (q.kind === 'count') {
      const row = Array.from({ length: q.n }, () => '<span>' + q.em + '</span>').join('');
      face = '<div class="num-stage"><div class="num-emojis">' + row + '</div></div>';
    } else {
      face = '<div class="num-stage"><div class="num-math">' + q.a + ' <b>' + (q.plus ? '+' : '−') + '</b> ' + q.b + ' = <i>?</i></div></div>';
    }
    const opts = q.opts.map((o, i) => {
      const cls = 'opt num-opt' + (o.showNumeral ? ' has-n' : '') + (state === 'ok' && o.v === String(q.res) ? ' good' : '') + (state === 'no' && i === picks ? ' bad' : '');
      return '<button class="' + cls + '" data-act="' + p.answer + '" data-i="' + i + '" type="button">' +
        (o.showNumeral ? '<span class="num-n">' + o.num + '</span>' : '') +
        '<b class="num-w">' + esc(o.label) + '</b>' +
        (o.sub ? '<span class="num-sub">' + esc(o.sub) + '</span>' : '') +
        '</button>';
    }).join('');
    return '<div class="num-box">' +
      '<div class="num-q">' + esc(q.prompt) + '</div>' +
      '<div class="num-qk">' + esc(q.promptKo) + '</div>' +
      face +
      '<div class="row" style="margin-top:8px">' +
        '<button class="btn sm soft" data-act="' + p.say + '" type="button">🔊 문제 듣기</button>' +
      '</div>' +
      '<div class="opts cols2 nums">' + opts + '</div>' +
      '<div class="feedback ' + (state === 'ok' ? 'ok' : state === 'no' ? 'no' : '') + '">' +
        (state === 'ok' ? '✓ ' + esc(q.praiseKo) : state === 'no' ? '다시! 정답은 ' + q.res + ' — ' + esc(numWord(q.lang, q.res).label) : '') +
      '</div>' +
      '<div class="row" style="margin-top:6px">' +
        (state === 'ok' ? '<button class="btn sm good" data-act="' + p.next + '" type="button">🔁 한 문제 더</button>' : '') +
        (state === 'no' ? '<button class="btn sm ghost" data-act="' + p.next + '" type="button">다른 문제로</button>' : '') +
      '</div>' +
    '</div>';
  }

  /* ================================================================ 동요 */
  const SONGS = [
    /* ---------------- 영어 ---------------- */
    {
      id: 'en-twinkle', lang: 'en', em: '⭐', title: 'Twinkle Twinkle Little Star', ko: '반짝반짝 작은 별',
      note: '세계에서 가장 많이 불리는 자장가',
      lines: [
        { t: 'Twinkle, twinkle, little star,', ko: '반짝반짝 작은 별,' },
        { t: 'How I wonder what you are.', ko: '너는 무엇일까 참 궁금해.' },
        { t: 'Up above the world so high,', ko: '세상 위로 아주 높이,' },
        { t: 'Like a diamond in the sky.', ko: '하늘의 다이아몬드 같아.' },
        { t: 'Twinkle, twinkle, little star,', ko: '반짝반짝 작은 별,' },
        { t: 'How I wonder what you are.', ko: '너는 무엇일까 참 궁금해.' }
      ],
      blanks: [
        { line: 0, word: 'Twinkle', opts: ['Twinkle', 'Wiggle', 'Jingle'], ko: '반짝반짝' },
        { line: 3, word: 'diamond', opts: ['diamond', 'rabbit', 'balloon'], ko: '다이아몬드' }
      ]
    },
    {
      id: 'en-happy', lang: 'en', em: '😊', title: "If You're Happy and You Know It", ko: '행복하다면 손뼉을 쳐요',
      note: '몸으로 따라 하는 율동 동요',
      lines: [
        { t: "If you're happy and you know it, clap your hands.", ko: '행복하고 알겠다면 손뼉을 쳐요.' },
        { t: "If you're happy and you know it, stomp your feet.", ko: '행복하고 알겠다면 발을 쿵쿵 굴러요.' },
        { t: "If you're happy and you know it, shout hooray!", ko: '행복하고 알겠다면 만세를 외쳐요!' },
        { t: "If you're happy and you know it, do all three.", ko: '행복하고 알겠다면 셋 다 해 봐요.' }
      ],
      blanks: [
        { line: 0, word: 'clap', opts: ['clap', 'sleep', 'eat'], ko: '손뼉 치다' },
        { line: 1, word: 'stomp', opts: ['stomp', 'sing', 'draw'], ko: '쿵쿵 밟다' }
      ]
    },
    {
      id: 'en-week', lang: 'en', em: '📅', title: 'Days of the Week Chant', ko: '요일 노래',
      note: '일주일 7일을 리듬으로',
      lines: [
        { t: 'Sunday, Monday, Tuesday, Wednesday,', ko: '일요일, 월요일, 화요일, 수요일,' },
        { t: 'Thursday, Friday, Saturday!', ko: '목요일, 금요일, 토요일!' },
        { t: 'Seven days are in a week,', ko: '한 주에는 7일이 있어요,' },
        { t: 'Sing them all along the way.', ko: '노래하며 하나씩 세어 봐요.' },
        { t: 'Sunday, Monday, Tuesday, Wednesday,', ko: '일요일, 월요일, 화요일, 수요일,' },
        { t: 'Thursday, Friday, Saturday!', ko: '목요일, 금요일, 토요일!' }
      ],
      blanks: [
        { line: 0, word: 'Sunday', opts: ['Sunday', 'Monday', 'Friday'], ko: '일요일' },
        { line: 2, word: 'Seven', opts: ['Seven', 'Five', 'Ten'], ko: '일곱' }
      ]
    },
    {
      id: 'en-head', lang: 'en', em: '🙆', title: 'Head Shoulders Knees and Toes', ko: '머리 어깨 무릎 발',
      note: '빨라지면 더 신 나는 율동 동요',
      lines: [
        { t: 'Head, shoulders, knees and toes, knees and toes.', ko: '머리, 어깨, 무릎, 발가락, 무릎, 발가락.' },
        { t: 'Head, shoulders, knees and toes, knees and toes.', ko: '머리, 어깨, 무릎, 발가락, 무릎, 발가락.' },
        { t: 'Eyes and ears and mouth and nose.', ko: '눈과 귀와 입과 코.' },
        { t: 'Head, shoulders, knees and toes, knees and toes.', ko: '머리, 어깨, 무릎, 발가락, 무릎, 발가락.' }
      ],
      blanks: [
        { line: 0, word: 'shoulders', opts: ['shoulders', 'fingers', 'elbows'], ko: '어깨' },
        { line: 2, word: 'eyes', opts: ['eyes', 'hands', 'feet'], ko: '눈' }
      ]
    },
    /* ---------------- 일본어 ---------------- */
    {
      id: 'ja-chocho', lang: 'ja', em: '🦋', title: 'ちょうちょう', ko: '나비',
      note: '봄에 부르는 일본 동요',
      lines: [
        { t: 'ちょうちょう ちょうちょう', ko: '나비야 나비야' },
        { t: '菜の葉に とまれ', ko: '배추잎에 앉으렴' },
        { t: '菜の葉に あいたら 桜に とまれ', ko: '배추잎에 앉았다면 벚꽃에 앉으렴' },
        { t: '桜の 花の 花から 花へ', ko: '벚꽃에서 벚꽃으로' },
        { t: 'とまれよ あそべ', ko: '앉으렴 놀자' },
        { t: 'あそべよ とまれ', ko: '놀자 앉으렴' }
      ],
      blanks: [
        { line: 0, word: 'ちょうちょう', opts: ['ちょうちょう', 'とんぼ', 'かえる'], ko: '나비' },
        { line: 1, word: 'とまれ', opts: ['とまれ', 'とべ', 'あるけ'], ko: '앉으렴' }
      ]
    },
    {
      id: 'ja-sakura', lang: 'ja', em: '🌸', title: 'さくらさくら', ko: '벚꽃 벚꽃',
      note: '봄 하늘을 노래하는 일본 전래 동요',
      lines: [
        { t: 'さくら さくら', ko: '벚꽃 벚꽃' },
        { t: 'やよいの 空は', ko: '봄 하늘은' },
        { t: '見わたす かぎり', ko: '바라보는 끝까지' },
        { t: 'かすみか くもか', ko: '안개인가 구름인가' },
        { t: 'においぞ いずる', ko: '향기가 나오네' },
        { t: 'いざや いざや 見に ゆかん', ko: '자 가자 보러 가자' }
      ],
      blanks: [
        { line: 0, word: 'さくら', opts: ['さくら', 'すみれ', 'あじさい'], ko: '벚꽃' },
        { line: 5, word: '見に', opts: ['見に', '食べに', '歌に'], ko: '보러' }
      ]
    },
    {
      id: 'ja-youbi', lang: 'ja', em: '🗓️', title: 'ようびのうた', ko: '요일 노래',
      note: '월~일 요일을 리듬으로 외워요',
      lines: [
        { t: 'にちようび げつようび', ko: '일요일 월요일' },
        { t: 'かようび すいようび', ko: '화요일 수요일' },
        { t: 'もくようび きんようび', ko: '목요일 금요일' },
        { t: 'どようびで おしまい', ko: '토요일로 끝' },
        { t: 'いっしゅうかんは ななにち', ko: '한 주는 7일' },
        { t: 'いっしょに うたおう', ko: '같이 노래해요' }
      ],
      blanks: [
        { line: 0, word: 'にちようび', opts: ['にちようび', 'どようび', 'きんようび'], ko: '일요일' },
        { line: 4, word: 'ななにち', opts: ['ななにち', 'いつか', 'とおか'], ko: '7일' }
      ]
    },
    /* ---------------- 중국어 ---------------- */
    {
      id: 'zh-tiger', lang: 'zh', em: '🐯', title: '两只老虎', ko: '두 마리 호랑이',
      note: '누구나 아는 멜로디의 중국 동요',
      lines: [
        { t: '两只老虎 两只老虎', ko: '두 마리 호랑이 두 마리 호랑이' },
        { t: '跑得快 跑得快', ko: '빨리 달려 빨리 달려' },
        { t: '一只没有耳朵', ko: '한 마리는 귀가 없고' },
        { t: '一只没有尾巴', ko: '한 마리는 꼬리가 없어' },
        { t: '真奇怪 真奇怪', ko: '참 이상하지 참 이상하지' }
      ],
      blanks: [
        { line: 0, word: '老虎', opts: ['老虎', '小猫', '小狗'], ko: '호랑이' },
        { line: 1, word: '跑得快', opts: ['跑得快', '睡得好', '吃得慢'], ko: '빨리 달려' }
      ]
    },
    {
      id: 'zh-star', lang: 'zh', em: '✨', title: '小星星', ko: '작은 별',
      note: '반짝반짝 작은 별 중국어판',
      lines: [
        { t: '一闪一闪亮晶晶', ko: '반짝반짝 빛나요' },
        { t: '满天都是小星星', ko: '하늘 가득 작은 별' },
        { t: '挂在天上放光明', ko: '하늘에 걸려 빛나요' },
        { t: '好像许多小眼睛', ko: '작은 눈이 많아 보여' }
      ],
      blanks: [
        { line: 0, word: '亮晶晶', opts: ['亮晶晶', '黑漆漆', '静悄悄'], ko: '반짝반짝' },
        { line: 3, word: '眼睛', opts: ['眼睛', '耳朵', '鼻子'], ko: '눈' }
      ]
    },
    {
      id: 'zh-week', lang: 'zh', em: '📆', title: '星期歌', ko: '요일 노래',
      note: '星期一부터 星期日까지',
      lines: [
        { t: '星期一 星期二', ko: '월요일 화요일' },
        { t: '星期三 星期四', ko: '수요일 목요일' },
        { t: '星期五 星期六', ko: '금요일 토요일' },
        { t: '星期天 休息天', ko: '일요일은 쉬는 날' },
        { t: '一个星期有七天', ko: '일주일은 7일' },
        { t: '我们一起数一数', ko: '우리 같이 세어 봐' }
      ],
      blanks: [
        { line: 0, word: '星期一', opts: ['星期一', '星期日', '星期五'], ko: '월요일' },
        { line: 4, word: '七天', opts: ['七天', '三天', '十天'], ko: '7일' }
      ]
    },
    /* ---------------- 4차 추가 동요 ---------------- */
    {
      id: 'en-row', lang: 'en', em: '🛶', title: 'Row, Row, Row Your Boat', ko: '노를 저어요',
      note: '천천히 노 젓는 리듬 동요',
      lines: [
        { t: 'Row, row, row your boat,', ko: '노를 저어 저어 배를 저어요,' },
        { t: 'Gently down the stream.', ko: '살살 시냇물을 따라가요.' },
        { t: 'Merrily, merrily, merrily, merrily,', ko: '즐겁게 즐겁게 즐겁게 즐겁게,' },
        { t: 'Life is but a dream.', ko: '인생은 한낱 꿈이래요.' }
      ],
      blanks: [
        { line: 0, word: 'boat', opts: ['boat', 'bus', 'bike'], ko: '배' },
        { line: 1, word: 'Gently', opts: ['Gently', 'Quickly', 'Loudly'], ko: '살살' }
      ]
    },
    {
      id: 'en-macdonald', lang: 'en', em: '🐄', title: 'Old MacDonald Had a Farm', ko: '맥도널드 농장',
      note: '동물 소리를 따라 하는 농장 동요',
      lines: [
        { t: 'Old MacDonald had a farm, E-I-E-I-O!', ko: '옛날 맥도널드 할아버지 농장이 있었어요, 이-아이-이-아이-오!' },
        { t: 'And on his farm he had a cow, E-I-E-I-O!', ko: '그 농장에는 소가 있었어요, 이-아이-이-아이-오!' },
        { t: 'With a moo moo here and a moo moo there,', ko: '여기서 음매 음매, 저기서 음매 음매,' },
        { t: 'Here a moo, there a moo, everywhere a moo moo.', ko: '여기도 음매, 저기도 음매, 어디서나 음매 음매.' },
        { t: 'Old MacDonald had a farm, E-I-E-I-O!', ko: '옛날 맥도널드 할아버지 농장이 있었어요, 이-아이-이-아이-오!' }
      ],
      blanks: [
        { line: 0, word: 'farm', opts: ['farm', 'park', 'shop'], ko: '농장' },
        { line: 1, word: 'cow', opts: ['cow', 'cat', 'duck'], ko: '소' }
      ]
    },
    {
      id: 'ja-kuri', lang: 'ja', em: '🌰', title: 'おおきな くりの きの したで', ko: '큰 밤나무 아래에서',
      note: '손으로 동그라미를 그리며 부르는 동요',
      lines: [
        { t: 'おおきな くりの きの したで', ko: '큰 밤나무 아래에서' },
        { t: 'あなたと わたし なかよく あそびましょう', ko: '너와 나 사이좋게 놀아요' },
        { t: 'おおきな くりの きの したで', ko: '큰 밤나무 아래에서' }
      ],
      blanks: [
        { line: 0, word: 'くりの', opts: ['くりの', 'ももの', 'りんごの'], ko: '밤' },
        { line: 1, word: 'なかよく', opts: ['なかよく', 'はやく', 'しずかに'], ko: '사이좋게' }
      ]
    },
    {
      id: 'ja-haru', lang: 'ja', em: '🌸', title: 'はるが きた', ko: '봄이 왔어요',
      note: '봄 낱말을 익히는 짧은 동요',
      lines: [
        { t: 'はるが きた はるが きた', ko: '봄이 왔어요 봄이 왔어요' },
        { t: 'どこに きた', ko: '어디에 왔을까' },
        { t: 'やまに きた さとに きた', ko: '산에 왔어요 마을에 왔어요' },
        { t: 'のにも きた はるが きた', ko: '들에도 왔어요 봄이 왔어요' }
      ],
      blanks: [
        { line: 0, word: 'はる', opts: ['はる', 'なつ', 'ふゆ'], ko: '봄' },
        { line: 2, word: 'やま', opts: ['やま', 'うみ', 'かわ'], ko: '산' }
      ]
    },
    {
      id: 'zh-shengri', lang: 'zh', em: '🎂', title: '祝你生日快乐', ko: '생일 축하 노래',
      note: '생일에 꼭 부르는 노래',
      lines: [
        { t: '祝你生日快乐', ko: '생일 축하해요' },
        { t: '祝你生日快乐', ko: '생일 축하해요' },
        { t: '祝你生日快乐', ko: '생일 축하해요' },
        { t: '祝你永远快乐', ko: '언제나 행복하길 바라요' }
      ],
      blanks: [
        { line: 0, word: '生日', opts: ['生日', '新年', '早安'], ko: '생일' },
        { line: 3, word: '快乐', opts: ['快乐', '高兴', '开心'], ko: '즐거운' }
      ]
    },
    {
      id: 'zh-duck', lang: 'zh', em: '🦆', title: '数鸭子', ko: '오리 세기',
      note: '하나 둘 셋, 오리를 세는 동요',
      lines: [
        { t: '门前大桥下', ko: '대문 앞 큰 다리 아래' },
        { t: '游过一群鸭', ko: '오리 떼가 헤엄쳐 가요' },
        { t: '快来快来数一数', ko: '어서 와서 세어 봐요' },
        { t: '二四六七八', ko: '둘 넷 여섯 일곱 여덟' }
      ],
      blanks: [
        { line: 1, word: '鸭', opts: ['鸭', '猫', '鱼'], ko: '오리' },
        { line: 3, word: '七八', opts: ['七八', '三四', '九十'], ko: '일곱 여덟' }
      ]
    },
  ];

  const byId = id => SONGS.filter(s => s.id === id)[0] || null;
  const listOf = lang => SONGS.filter(s => s.lang === lang);
  const allLangs = ['en', 'ja', 'zh'];
  function todayId(lang) {
    const list = listOf(lang);
    if (!list.length) return null;
    const day = Math.floor(Date.now() / 86400000);
    return list[day % list.length].id;
  }

  /* 가사 한 줄에서 단어 하나를 빈칸으로 — 3지선다 */
  function makeBlank(lang, song, avoidLine) {
    if (!song || !song.blanks || !song.blanks.length) return null;
    const rest = song.blanks.filter(b => b.line !== avoidLine);
    const src = pick(rest.length ? rest : song.blanks);
    const line = song.lines[src.line] || song.lines[0];
    const shown = String(line.t).replace(src.word, '_____');
    const opts = shuffle(src.opts.map((v, i) => ({ v: v, ok: v === src.word })));
    return {
      song: song.id, lineIdx: src.line, word: src.word, ko: src.ko,
      shown: shown, lineKo: line.ko, opts: opts, state: '', picked: null
    };
  }

  /* 동요 카드 마크업 — class(4교시)와 복습 탭이 같이 쓴다 */
  function chipsHTML(lang, curId, act) {
    return '<div class="song-chips">' + listOf(lang).map(s =>
      '<button class="song-chip' + (s.id === curId ? ' on' : '') + '" data-act="' + act + '" data-id="' + s.id + '" type="button">' +
        '<span class="em">' + s.em + '</span><b>' + esc(s.title) + '</b><span class="ko">' + esc(s.ko) + '</span></button>').join('') + '</div>';
  }

  function songCardHTML(song, st, p) {
    if (!song) return '';
    const playing = !!(st && st.playing);
    const idx = st && st.idx != null ? st.idx : -1;
    const lines = song.lines.map((l, i) =>
      '<button class="song-line' + (i === idx ? ' on' : '') + (idx >= 0 && i < idx ? ' sung' : '') + '" data-act="' + p.line + '" data-i="' + i + '" type="button">' +
        '<span class="sl-t">' + esc(l.t) + '</span>' + (window.G ? window.G.pronTag(l.t, song.lang) : '') + '<span class="sl-k">' + esc(l.ko) + '</span>' +
      '</button>').join('');
    return '<div class="song-card" id="' + esc(p.box) + '">' +
      '<div class="song-head"><span class="song-em">' + song.em + '</span>' +
        '<div><b>' + esc(song.title) + '</b><span>' + esc(song.ko) + (song.note ? ' · ' + esc(song.note) : '') + '</span></div></div>' +
      '<div class="song-lines">' + lines + '</div>' +
      '<div class="song-ctrl">' +
        (playing
          ? '<button class="btn primary" data-act="' + p.stop + '" type="button">⏹ 멈춤</button>'
          : '<button class="btn primary" data-act="' + p.play + '" type="button">▶ 같이 부르기</button>') +
        '<span class="tiny muted">' + (playing ? '한 줄씩 노란 줄에 불이 켜져요' : '줄을 눌러 한 줄만 들어도 돼요') + '</span>' +
      '</div>' +
    '</div>';
  }

  function blankHTML(b, p) {
    if (!b) return '';
    const opts = b.opts.map((o, i) => {
      const cls = 'opt blank-opt' + (b.state === 'ok' && o.ok ? ' good' : '') + (b.state === 'no' && i === b.picked ? ' bad' : '');
      return '<button class="' + cls + '" data-act="' + p.blank + '" data-i="' + i + '" type="button">' + esc(o.v) + '</button>';
    }).join('');
    return '<div class="blank-card">' +
      '<div class="blank-line">' + esc(b.shown) + '</div>' +
      '<div class="tiny muted">' + esc(b.lineKo) + (b.ko ? ' · ‘' + esc(b.ko) + '’' : '') + '</div>' +
      '<div class="opts cols3" style="margin-top:8px">' + opts + '</div>' +
      '<div class="feedback ' + (b.state === 'ok' ? 'ok' : b.state === 'no' ? 'no' : '') + '">' +
        (b.state === 'ok' ? '✓ 정답! 「' + esc(b.word) + '」' : b.state === 'no' ? '다시! 빈칸은 「' + esc(b.word) + '」' : '') +
      '</div>' +
      '<div class="row" style="margin-top:6px">' +
        '<button class="btn sm ghost" data-act="' + p.blankNext + '" type="button">✏️ 다른 줄로</button>' +
      '</div>' +
    '</div>';
  }

  return {
    LANGS: allLangs, NUM_WORDS, COUNT_ITEMS, SONGS,
    esc, shuffle, numWord, praise, question, numBoxHTML,
    byId, listOf, todayId, makeBlank, chipsHTML, songCardHTML, blankHTML
  };
})();
