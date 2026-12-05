/* =====================================================================
   글로벌 언어유치원 · 3차 확장 데이터 (stories.js)
   ① 영·일·중 맞춤형 '⚡ 2주 스피드 완성 코스' (영어 12일 · 일본어 10일 · 중국어 10일)
   ② SVG 동화 삽화 그림책 21권 (1단계 음가동화 · 2단계 문장동화 · 3단계 생활동화)
   data.js 뒤, core.js 앞에서 읽는다. 스피드 회차는 기존 131단원과 섞이지 않도록
   sec:'SP' · spd:true 로 표시하고, 진도 계산에서는 제외한다.
   ===================================================================== */
(function () {
  'use strict';

  const D = window.GLA_DATA;
  if (!D) return;

  /* ================================================================
     ① 스피드 코스 — 하루 = 한 단원(1~4교시 그대로 완주)
  ================================================================ */
  const EN_DAYS = [
    { d: 1, sounds: ['s', 'a', 't', 'p'], glyph: 'Ss', word: 'sat', wordKo: '앉았다',
      extras: ['pat 토닥이다', 'tap 톡톡 치다', 'at ~에', 'sap 수액', 'as ~로서'],
      read: ['sat', 'pat', 'tap', 'at'],
      sent: 'Pat the cat. The cat sat.', sentKo: '고양이를 토닥여요. 고양이가 앉았어요.',
      tip: '사·아·트·프 소리를 한 번에! 오늘 바로 sat, pat, tap을 읽어요.' },
    { d: 2, sounds: ['i', 'n', 'c', 'k'], glyph: 'Ii', word: 'pin', wordKo: '핀',
      extras: ['tin 양철통', 'cat 고양이', 'kit 도구', 'nap 낮잠', 'ink 잉크'],
      read: ['pin', 'tin', 'cat', 'kit', 'nap'],
      sent: 'The pin is in the tin.', sentKo: '핀이 양철통 안에 있어요.',
      tip: '이·느·크 소리. pin과 tin은 첫소리만 다르다는 걸 눈으로 확인해요.' },
    { d: 3, sounds: ['e', 'h', 'r', 'm', 'd'], glyph: 'Ee', word: 'red', wordKo: '빨간',
      extras: ['hen 암탉', 'man 남자', 'hat 모자', 'dad 아빠', 'mad 화난'],
      read: ['red', 'hen', 'man', 'hat', 'dad'],
      sent: 'The red hen has a hat.', sentKo: '빨간 암탉이 모자를 썼어요.',
      tip: '에·흐·르·므·드. red, hen, hat으로 짧은 문장을 만들어요.' },
    { d: 4, sounds: ['g', 'o', 'u', 'l', 'f', 'b'], glyph: 'Gg', word: 'dog', wordKo: '강아지',
      extras: ['bug 벌레', 'sun 해', 'leg 다리', 'fun 재미', 'log 통나무'],
      read: ['dog', 'bug', 'sun', 'leg', 'fun'],
      sent: 'The dog has fun in the sun.', sentKo: '강아지가 해 아래서 신나게 놀아요.',
      tip: '남은 첫소리 6개를 오늘 다 깔아요. 이제 짧은 낱말은 거의 다 읽어요.' },
    { d: 5, sounds: ['j', 'z', 'w', 'v', 'y', 'x', 'q'], glyph: 'Jj', word: 'jam', wordKo: '잼',
      extras: ['zip 지퍼', 'wet 젖은', 'vet 수의사', 'yes 그래', 'box 상자', 'quit 그만두다'],
      read: ['jam', 'zip', 'wet', 'vet', 'yes', 'box'],
      sent: 'Yes, I like jam.', sentKo: '응, 나는 잼을 좋아해요.',
      tip: 'A~Z 26개 음가 완주일! 남은 j z w v y x q를 한 번에 정리해요.' },
    { d: 6, sounds: ['sh', 'ch', 'th'], glyph: 'sh', word: 'ship', wordKo: '배',
      extras: ['fish 물고기', 'chin 턱', 'this 이것', 'bath 목욕', 'wish 소원'],
      read: ['ship', 'fish', 'chin', 'this', 'bath'],
      sent: 'This ship has a fish.', sentKo: '이 배에는 물고기가 있어요.',
      tip: '두 글자가 한 소리! sh는 ‘쉬’, ch는 ‘취’, th는 ‘쓰’.' },
    { d: 7, sounds: ['ai', 'ee', 'oo'], glyph: 'ai', word: 'rain', wordKo: '비',
      extras: ['tree 나무', 'moon 달', 'seed 씨앗', 'boat 배', 'feed 먹이다'],
      read: ['rain', 'tree', 'moon', 'seed', 'boat'],
      sent: 'The rain falls on the tree.', sentKo: '비가 나무에 내려요.',
      tip: '이중모음 첫 묶음. ai·ee·oo는 아이들이 제일 먼저 만나는 소리예요.' },
    { d: 8, sounds: ['ar', 'or', 'er'], glyph: 'ar', word: 'star', wordKo: '별',
      extras: ['car 자동차', 'corn 옥수수', 'her 그녀의', 'farm 농장', 'hard 딱딱한'],
      read: ['star', 'car', 'corn', 'her', 'farm'],
      sent: 'A star is in the dark sky.', sentKo: '별이 어두운 하늘에 있어요.',
      tip: 'r이 붙으면 입이 동그래져요. ar은 ‘아’, or은 ‘오어’.' },
    { d: 9, sounds: ['ay', 'ea', 'igh'], glyph: 'ay', word: 'play', wordKo: '놀다',
      extras: ['day 날', 'sea 바다', 'night 밤', 'light 빛', 'week 주'],
      read: ['play', 'day', 'sea', 'night', 'light'],
      sent: 'We play all day.', sentKo: '우리는 하루 종일 놀아요.',
      tip: 'ay·ea·igh는 장모음 친구들이에요. 소리가 길게 늘어나요.' },
    { d: 10, sounds: ['oa', 'ow', 'oi'], glyph: 'oa', word: 'boat', wordKo: '배',
      extras: ['coat 코트', 'cow 소', 'coin 동전', 'town 마을', 'road 길'],
      read: ['boat', 'coat', 'cow', 'coin', 'town'],
      sent: 'The cow is in the boat.', sentKo: '소가 배 위에 있어요.',
      tip: 'oa·ow·oi. 같은 o라도 뒤에 오는 글자에 따라 소리가 달라져요.' },
    { d: 11, sounds: ['st', 'nd', 'mp', 'cr', 'bl'], glyph: 'st', word: 'stop', wordKo: '멈추다',
      extras: ['hand 손', 'jump 점프', 'crab 게', 'blue 파랑', 'clap 박수'],
      read: ['stop', 'hand', 'jump', 'crab', 'blue'],
      sent: 'Stop and jump!', sentKo: '멈추고 점프해요!',
      tip: '자음 두 개가 붙어도 각각 소리를 살려 읽어요. st-op, j-u-mp.' },
    { d: 12, sounds: ['I', 'the', 'like', 'have'], glyph: 'I', word: 'I', wordKo: '나',
      extras: ['the 그', 'like 좋아해요', 'have 가지고 있어요', 'you 너', 'we 우리'],
      read: ['I like the cat.', 'I have a hat.'],
      sent: 'I like the cat. I have a hat.', sentKo: '나는 고양이를 좋아해요. 나는 모자가 있어요.',
      tip: '마지막 날! 파닉스로 읽은 낱말에 사이트워드를 붙여 진짜 문장을 읽어요.',
      boss: true }
  ];

  const JA_DAYS = [
    { d: 1, sounds: ['あ', 'い', 'う', 'え', 'お'], glyph: 'あ', word: 'あい', wordKo: '사랑',
      extras: ['いえ 집', 'うえ 위', 'あお 파랑', 'え 그림', 'うた 노래'],
      read: ['あい', 'いえ', 'うえ', 'あお'],
      sent: 'あおい うみ。', sentKo: '푸른 바다.',
      tip: 'あ행 5글자를 한 번에. 오늘 ‘あおい うみ’를 읽어요.' },
    { d: 2, sounds: ['か', 'き', 'く', 'け', 'こ'], glyph: 'か', word: 'かさ', wordKo: '우산',
      extras: ['かお 얼굴', 'き 나무', 'くつ 신발', 'こえ 목소리', 'けむり 연기'],
      read: ['かさ', 'かお', 'き', 'くつ', 'こえ'],
      sent: 'あかい かさ。', sentKo: '빨간 우산.',
      tip: 'か행 5글자. かさ(우산), くつ(신발)처럼 바로 쓰는 낱말이 많아요.' },
    { d: 3, sounds: ['さ', 'し', 'す', 'せ', 'そ'], glyph: 'さ', word: 'さくら', wordKo: '벚꽃',
      extras: ['しお 소금', 'すし 초밥', 'せかい 세계', 'そら 하늘', 'せなか 등'],
      read: ['さくら', 'しお', 'すし', 'そら'],
      sent: 'さくらが さいた。', sentKo: '벚꽃이 피었어요.',
      tip: 'さ행 5글자. し는 ‘시’가 아니라 ‘し(shi)’ 소리예요.' },
    { d: 4, sounds: ['た', 'ち', 'つ', 'て', 'と'], glyph: 'た', word: 'たまご', wordKo: '달걀',
      extras: ['ちず 지도', 'つき 달', 'て 손', 'とり 새', 'たべる 먹다'],
      read: ['たまご', 'ちず', 'つき', 'て', 'とり'],
      sent: 'たまごを たべた。', sentKo: '달걀을 먹었어요.',
      tip: 'た행 5글자. ち·つ는 한국어에 없는 소리라 천천히 들어요.' },
    { d: 5, sounds: ['な', 'に', 'ぬ', 'ね', 'の'], glyph: 'な', word: 'なつ', wordKo: '여름',
      extras: ['にく 고기', 'ぬの 천', 'ねこ 고양이', 'のり 김', 'なみ 파도'],
      read: ['なつ', 'にく', 'ねこ', 'のり'],
      sent: 'なつは あつい。', sentKo: '여름은 더워요.',
      tip: 'な행 5글자. ねこ(고양이)는 아이들이 제일 좋아하는 낱말이에요.' },
    { d: 6, sounds: ['は', 'ひ', 'ふ', 'へ', 'ほ'], glyph: 'は', word: 'はな', wordKo: '꽃',
      extras: ['ひと 사람', 'ふね 배', 'へび 뱀', 'ほし 별', 'はる 봄'],
      read: ['はな', 'ひと', 'ふね', 'ほし'],
      sent: 'はなが さいた。', sentKo: '꽃이 피었어요.',
      tip: 'は행 5글자. は는 조사로 쓰일 때 ‘わ’로 읽어요(뒤에서 배워요).' },
    { d: 7, sounds: ['ま', 'み', 'む', 'め', 'も'], glyph: 'ま', word: 'まど', wordKo: '창문',
      extras: ['みず 물', 'むし 벌레', 'め 눈', 'もり 숲', 'まつり 축제'],
      read: ['まど', 'みず', 'むし', 'もり'],
      sent: 'まどを あけます。', sentKo: '창문을 열어요.',
      tip: 'ま행 5글자. みず(물), もり(숲)로 짧은 문장을 만들어요.' },
    { d: 8, sounds: ['や', 'ゆ', 'よ', 'ら', 'り', 'る', 'れ', 'ろ', 'わ', 'を', 'ん'], glyph: 'や', word: 'やま', wordKo: '산',
      extras: ['ゆき 눈(雪)', 'よる 밤', 'らいおん 사자', 'わに 악어', 'やさい 채소'],
      read: ['やま', 'ゆき', 'よる', 'らいおん', 'わに'],
      sent: 'ゆきの やま。', sentKo: '눈 덮인 산.',
      tip: 'や·ら·わ행과 ん까지 한 번에. 이제 히라가나 46자 완성!' },
    { d: 9, sounds: ['が', 'ざ', 'だ', 'ば', 'ぱ'], glyph: 'が', word: 'がっこう', wordKo: '학교',
      extras: ['ぎゅうにゅう 우유', 'ざっし 잡지', 'でんしゃ 전철', 'ぱん 빵', 'ごはん 밥'],
      read: ['がっこう', 'ぎゅうにゅう', 'でんしゃ', 'ぱん'],
      sent: 'がっこうへ いきます。', sentKo: '학교에 가요.',
      tip: '탁점(゛) 두 개로 소리가 바뀌어요. か→が, さ→ざ, は→ば/ぱ.' },
    { d: 10, sounds: ['あいさつ'], glyph: 'あ', word: 'おはよう', wordKo: '좋은 아침',
      extras: ['こんにちは 안녕', 'ありがとう 고마워', 'さようなら 잘 가', 'いただきます 잘 먹겠습니다', 'おやすみ 잘 자'],
      read: ['おはよう', 'こんにちは', 'ありがとう', 'さようなら'],
      sent: 'おはよう。げんき？', sentKo: '좋은 아침. 잘 지냈어?',
      tip: '마지막 날! 글자를 넘어 인사·생활 회화로 바로 써먹어요.', boss: true }
  ];

  const ZH_DAYS = [
    { d: 1, sounds: ['mā', 'má', 'mǎ', 'mà'], glyph: 'mā', word: 'māma', wordCh: '妈妈', wordKo: '엄마',
      extras: ['má 麻 삼베', 'mǎ 马 말', 'mà 骂 꾸짖다', 'ā 啊 아', 'mǎi 买 사다'],
      read: ['māma', 'mǎ', 'mà'],
      sent: '妈妈好。', sentKo: '엄마, 안녕.',
      tip: '4성 성조부터. 같은 ‘ma’도 높낮이로 뜻이 완전히 달라져요.' },
    { d: 2, sounds: ['b', 'p', 'm', 'f'], glyph: 'b', word: 'bàba', wordCh: '爸爸', wordKo: '아빠',
      extras: ['pá 爬 기다', 'māo 猫 고양이', 'fēi 飞 날다', 'bǐ 笔 붓', 'bēi 杯 잔'],
      read: ['bàba', 'māo', 'fēi'],
      sent: '爸爸好。', sentKo: '아빠, 안녕.',
      tip: '입술소리 b p m f. b는 ㅂ, p는 ㅍ처럼 입술로 터뜨려요.' },
    { d: 3, sounds: ['d', 't', 'n', 'l'], glyph: 'd', word: 'dà', wordCh: '大', wordKo: '크다',
      extras: ['tù 兔 토끼', 'nǐ 你 너', 'lǎo 老 늙은', 'dì 弟 동생', 'dà 大 크다'],
      read: ['dà', 'tù', 'nǐ', 'dì'],
      sent: '弟弟很好。', sentKo: '동생이 아주 착해요.',
      tip: '혀끝소리 d t n l. n은 콧소리, l은 혀를 붙였다 떼요.' },
    { d: 4, sounds: ['g', 'k', 'h'], glyph: 'g', word: 'gǒu', wordCh: '狗', wordKo: '개',
      extras: ['kāi 开 열다', 'hǎo 好 좋다', 'gē 哥 형', 'hē 喝 마시다', 'huā 花 꽃'],
      read: ['gǒu', 'kāi', 'hǎo', 'gē'],
      sent: '小狗很好。', sentKo: '강아지가 아주 착해요.',
      tip: '목소리 g k h. h는 한국어 ㅎ보다 목을 긁는 소리예요.' },
    { d: 5, sounds: ['j', 'q', 'x'], glyph: 'j', word: 'jiā', wordCh: '家', wordKo: '집',
      extras: ['qī 七 일곱', 'xǐ 洗 씻다', 'jiǔ 九 아홉', 'xiè 谢 고맙다', 'jiào 叫 부르다'],
      read: ['jiā', 'qī', 'xǐ', 'jiǔ'],
      sent: '这是我的家。', sentKo: '여기는 우리 집이에요.',
      tip: 'j q x는 입을 옆으로 당기고 ‘지·치·시’보다 얇게 소리 내요.' },
    { d: 6, sounds: ['zh', 'ch', 'sh', 'r'], glyph: 'zh', word: 'zhǐ', wordCh: '纸', wordKo: '종이',
      extras: ['chī 吃 먹다', 'shū 书 책', 'rì 日 날', 'shuǐ 水 물', 'zhōu 粥 죽'],
      read: ['zhǐ', 'chī', 'shū', 'shuǐ'],
      sent: '我吃米饭。', sentKo: '나는 밥을 먹어요.',
      tip: '혀를 말아 올리는 zh ch sh r. 한국어 ‘ㅈㅊㅅ’보다 두껍게!' },
    { d: 7, sounds: ['z', 'c', 's'], glyph: 'z', word: 'zǎo', wordCh: '早', wordKo: '이른',
      extras: ['cài 菜 채소', 'sān 三 셋', 'sì 四 넷', 'zuò 坐 앉다', 'zǒu 走 걷다'],
      read: ['zǎo', 'cài', 'sān', 'sì'],
      sent: '我吃菜。', sentKo: '나는 채소를 먹어요.',
      tip: '혀를 앞니 뒤에 붙이는 z c s. 6일차 zh ch sh와 비교해 들어요.' },
    { d: 8, sounds: ['nǐ hǎo', 'yī', 'shí'], glyph: 'nǐ', word: 'nǐhǎo', wordCh: '你好', wordKo: '안녕',
      extras: ['xièxie 谢谢 고마워', 'zàijiàn 再见 잘 가', 'yī 一 하나', 'shí 十 열', 'èr 二 둘'],
      read: ['nǐhǎo', 'xièxie', 'zàijiàn', 'yī', 'shí'],
      sent: '你好！你好吗？', sentKo: '안녕! 잘 지내?',
      tip: '인사와 숫자 1~10. 오늘부터는 병음을 통째로 말해요.' },
    { d: 9, sounds: ['wǒ', 'nǐ', 'tā'], glyph: 'wǒ', word: 'wǒ', wordCh: '我', wordKo: '나',
      extras: ['māma 妈妈 엄마', 'bàba 爸爸 아빠', 'gāoxìng 高兴 기쁘다', 'nánguò 难过 슬프다', 'péngyou 朋友 친구'],
      read: ['wǒ', 'nǐ', 'māma', 'bàba'],
      sent: '我很高兴。', sentKo: '나는 아주 기뻐요.',
      tip: '가족과 감정 말. ‘我(나) + 很(아주) + 형용사’만 알면 다 말해요.' },
    { d: 10, sounds: ['qǐng', 'duōshao'], glyph: 'qǐng', word: 'qǐng', wordCh: '请', wordKo: '청하다',
      extras: ['duōshao 多少 얼마', 'yào 要 원하다', 'míngtiān 明天 내일', 'zài 再 다시', 'hǎo chī 好吃 맛있다'],
      read: ['qǐng', 'duōshao', 'yào', 'míngtiān'],
      sent: '请给我水。', sentKo: '물 좀 주세요.',
      tip: '마지막 날! 부탁하고 묻고 대답하는 생활 회화를 총정리해요.', boss: true }
  ];

  const SPEED_META = {
    en: { title: '12일 파닉스 완주', sub: 'Jolly Phonics 사트핀 순서 · 하루 4~6음가',
      color: '#E07A39', why: 'A·B·C 순서가 아니라 가장 많이 쓰는 소리부터 묶어서, 첫날부터 낱말을 읽어요.' },
    ja: { title: '10일 히라가나 완주', sub: '행(行) 묶음 · 하루 5글자',
      color: '#D96F8C', why: '한 글자씩 끌지 않고 한 행(5글자)을 통째로 익혀 바로 낱말로 넘어가요.' },
    zh: { title: '10일 성조·병음 완주', sub: '성조 → 성모·운모 → 회화',
      color: '#C8503F', why: '한자 암기 전에 귀와 입부터. 4성 성조와 성모·운모를 묶어서 익혀요.' }
  };

  /* ================================================================
     ①-2 스피드 회차 확장 — 회차당 낱말·문장 2배 + 복습 챌린지
  ================================================================ */
  const SPEED_MORE = {
    'en-1': { read: ['sat', 'pat', 'tap', 'at', 'as', 'sap'], sents: [['Pat the cat.', '고양이를 토닥여요.'], ['The cat sat.', '고양이가 앉았어요.']], challenge: '어제 몰랐던 낱말 3개를 소리 내어 읽어 보세요.' },
    'en-2': { read: ['pin', 'tin', 'nap', 'kit', 'ink', 'pan'], sents: [['The cat naps.', '고양이가 낮잠을 자요.'], ['I have a pan.', '나는 냄비가 있어요.']], challenge: 'sat · pat · tap을 다시 읽어 보세요.' },
    'en-3': { read: ['red', 'hen', 'man', 'hat', 'dad', 'mad'], sents: [['The red hen has a hat.', '빨간 암탉이 모자를 썼어요.'], ['The man is mad.', '그 남자는 화났어요.']], challenge: 'pin · tin · nap을 다시 읽어 보세요.' },
    'en-4': { read: ['dog', 'bug', 'sun', 'leg', 'fun', 'log'], sents: [['The dog has fun.', '개가 신나게 놀아요.'], ['The bug is on the log.', '벌레가 통나무 위에 있어요.']], challenge: 'red · hen · hat을 다시 읽어 보세요.' },
    'en-5': { read: ['jam', 'zip', 'wet', 'vet', 'yes', 'box', 'quit'], sents: [['Yes, I like jam.', '응, 나는 잼을 좋아해요.'], ['The box is wet.', '상자가 젖었어요.']], challenge: 'dog · sun · fun을 다시 읽어 보세요.' },
    'en-6': { read: ['ship', 'fish', 'chin', 'this', 'bath', 'wish', 'shop'], sents: [['This ship has a fish.', '이 배에는 물고기가 있어요.'], ['I wish for a shop.', '나는 가게를 갖고 싶어요.']], challenge: 'jam · zip · yes를 다시 읽어 보세요.' },
    'en-7': { read: ['rain', 'tree', 'moon', 'seed', 'boat', 'feed', 'coat'], sents: [['The rain falls on the tree.', '비가 나무에 내려요.'], ['The boat is on the sea.', '배가 바다 위에 있어요.']], challenge: 'ship · fish · this를 다시 읽어 보세요.' },
    'en-8': { read: ['star', 'car', 'corn', 'her', 'farm', 'hard', 'park'], sents: [['A star is in the dark sky.', '별이 어두운 하늘에 있어요.'], ['The car is in the park.', '자동차가 공원에 있어요.']], challenge: 'rain · tree · moon을 다시 읽어 보세요.' },
    'en-9': { read: ['play', 'day', 'sea', 'night', 'light', 'week', 'rain'], sents: [['We play all day.', '우리는 하루 종일 놀아요.'], ['The light is on at night.', '밤에는 불이 켜져 있어요.']], challenge: 'star · car · corn을 다시 읽어 보세요.' },
    'en-10': { read: ['boat', 'coat', 'cow', 'coin', 'town', 'road', 'slow'], sents: [['The cow is in the boat.', '소가 배 위에 있어요.'], ['The road is slow today.', '오늘 길이 느려요.']], challenge: 'play · day · night를 다시 읽어 보세요.' },
    'en-11': { read: ['stop', 'hand', 'jump', 'crab', 'blue', 'clap', 'stand'], sents: [['Stop and jump!', '멈추고 점프해요!'], ['Clap your hands.', '손뼉을 쳐요.']], challenge: 'boat · coat · cow를 다시 읽어 보세요.' },
    'en-12': { read: ['I', 'the', 'like', 'have', 'you', 'we', 'my'], sents: [['I like the cat. I have a hat.', '나는 고양이를 좋아해요. 나는 모자가 있어요.'], ['We have a cat.', '우리는 고양이가 있어요.']], challenge: '12일 동안 읽은 낱말 중 5개를 골라 문장으로 말해 보세요.' },
    'ja-1': { read: ['あい', 'いえ', 'うえ', 'あお', 'うた', 'え'], sents: [['あおい うみ。', '푸른 바다.'], ['うえを みます。', '위를 봐요.']], challenge: 'あ行 5글자를 소리 내어 다시 읽어 보세요.' },
    'ja-2': { read: ['かさ', 'かお', 'き', 'くつ', 'こえ', 'け'], sents: [['あかい かさ。', '빨간 우산.'], ['かおを みます。', '얼굴을 봐요.']], challenge: 'あ · い · う · え · お를 다시 읽어 보세요.' },
    'ja-3': { read: ['さくら', 'しお', 'すし', 'せかい', 'そら', 'せなか'], sents: [['さくらが さいた。', '벚꽃이 피었어요.'], ['そらが あおい。', '하늘이 파래요.']], challenge: 'か行 5글자를 다시 읽어 보세요.' },
    'ja-4': { read: ['たまご', 'ちず', 'つき', 'て', 'とり', 'たべる'], sents: [['たまごを たべた。', '달걀을 먹었어요.'], ['つきが きれい。', '달이 예뻐요.']], challenge: 'さ行 5글자를 다시 읽어 보세요.' },
    'ja-5': { read: ['なつ', 'にく', 'ぬの', 'ねこ', 'のり', 'なみ'], sents: [['なつは あつい。', '여름은 더워요.'], ['ねこが ねている。', '고양이가 자고 있어요.']], challenge: 'た行 5글자를 다시 읽어 보세요.' },
    'ja-6': { read: ['はな', 'ひと', 'ふね', 'へび', 'ほし', 'はる'], sents: [['はなが さいた。', '꽃이 피었어요.'], ['ほしが きれい。', '별이 예뻐요.']], challenge: 'な行 5글자를 다시 읽어 보세요.' },
    'ja-7': { read: ['まど', 'みず', 'むし', 'め', 'もり', 'まつり'], sents: [['まどを あけます。', '창문을 열어요.'], ['みずを のみます。', '물을 마셔요.']], challenge: 'は行 5글자를 다시 읽어 보세요.' },
    'ja-8': { read: ['やま', 'ゆき', 'よる', 'らいおん', 'わに', 'やさい'], sents: [['ゆきの やま。', '눈 덮인 산.'], ['やまが たかい。', '산이 높아요.']], challenge: 'ま行 5글자를 다시 읽어 보세요.' },
    'ja-9': { read: ['がっこう', 'ぎゅうにゅう', 'ざっし', 'でんしゃ', 'ぱん', 'ごはん'], sents: [['がっこうへ いきます。', '학교에 가요.'], ['ぱんを たべます。', '빵을 먹어요.']], challenge: '히라가나 46자 중 10자를 골라 읽어 보세요.' },
    'ja-10': { read: ['おはよう', 'こんにちは', 'ありがとう', 'さようなら'], sents: [['おはよう。げんき？', '좋은 아침. 잘 지냈어?'], ['ありがとう！', '고마워!']], challenge: '오늘 배운 인사 4개를 가족에게 말해 보세요.' },
    'zh-1': { read: ['māma', 'mǎ', 'mà', 'ā', 'mǎi'], sents: [['妈妈好。', '엄마, 안녕.'], ['妈妈骂马。', '엄마가 말을 꾸짖어요.']], challenge: 'mā · má · mǎ · mà 네 성조를 다시 들어 보세요.' },
    'zh-2': { read: ['bàba', 'māo', 'fēi', 'bǐ', 'bēi'], sents: [['爸爸好。', '아빠, 안녕.'], ['猫飞。', '고양이가 날아요.']], challenge: 'mā · mǎ를 다시 들어 보세요.' },
    'zh-3': { read: ['dà', 'tù', 'nǐ', 'dì', 'lǎo'], sents: [['弟弟很好。', '동생이 아주 착해요.'], ['兔子大。', '토끼가 커요.']], challenge: 'bàba · māo를 다시 읽어 보세요.' },
    'zh-4': { read: ['gǒu', 'kāi', 'hǎo', 'gē', 'hē', 'huā'], sents: [['小狗很好。', '강아지가 아주 착해요.'], ['哥哥喝水。', '형이 물을 마셔요.']], challenge: 'dà · tù · nǐ를 다시 읽어 보세요.' },
    'zh-5': { read: ['jiā', 'qī', 'xǐ', 'jiǔ', 'xiè', 'jiào'], sents: [['这是我的家。', '여기는 우리 집이에요.'], ['我洗九。', '나는 아홉을 씻어요.']], challenge: 'gǒu · kāi · hǎo를 다시 읽어 보세요.' },
    'zh-6': { read: ['zhǐ', 'chī', 'shū', 'shuǐ', 'zhōu', 'rì'], sents: [['我吃米饭。', '나는 밥을 먹어요.'], ['我喝水。', '나는 물을 마셔요.']], challenge: 'jiā · qī · xiè를 다시 읽어 보세요.' },
    'zh-7': { read: ['zǎo', 'cài', 'sān', 'sì', 'zuò', 'zǒu'], sents: [['我吃菜。', '나는 채소를 먹어요.'], ['我坐。', '나는 앉아요.']], challenge: 'zhǐ · chī · shū를 다시 읽어 보세요.' },
    'zh-8': { read: ['nǐhǎo', 'xièxie', 'zàijiàn', 'yī', 'shí', 'èr'], sents: [['你好！你好吗？', '안녕! 잘 지내?'], ['谢谢！再见！', '고마워! 잘 가!']], challenge: 'zǎo · cài · sān을 다시 읽어 보세요.' },
    'zh-9': { read: ['wǒ', 'nǐ', 'tā', 'māma', 'bàba', 'gāoxìng'], sents: [['我很高兴。', '나는 아주 기뻐요.'], ['你是我的朋友。', '너는 내 친구예요.']], challenge: 'nǐhǎo · xièxie를 다시 읽어 보세요.' },
    'zh-10': { read: ['qǐng', 'duōshao', 'yào', 'míngtiān', 'zài'], sents: [['请给我水。', '물 좀 주세요.'], ['明天见！', '내일 봐요!']], challenge: '오늘 배운 부탁 표현 3개를 가족에게 말해 보세요.' },
  };

  function mkUnit(lang, day) {
    const more = SPEED_MORE[lang + '-' + day.d] || {};
    return {
      id: 'sp-' + lang + '-' + day.d,
      sec: 'SP', spd: true, spdLang: lang, day: day.d,
      glyph: day.glyph, title: 'Day ' + day.d + ' · ' + day.sounds.join(' '),
      word: day.word, wordCh: day.wordCh, wordKo: day.wordKo, extras: (day.extras || []).concat(more.read || []),
      sent: day.sent, sentKo: day.sentKo, read: (day.read || []).concat(more.read || []),
      sents: more.sents || null, challenge: more.challenge || '',
      tip: day.tip, boss: !!day.boss
    };
  }

  const SPEED = {};
  [['en', EN_DAYS], ['ja', JA_DAYS], ['zh', ZH_DAYS]].forEach(pair => {
    const lang = pair[0], days = pair[1];
    const meta = SPEED_META[lang];
    SPEED[lang] = {
      lang: lang, title: meta.title, sub: meta.sub, why: meta.why, color: meta.color,
      total: days.length,
      days: days.map(day => ({ d: day.d, sounds: day.sounds, read: day.read, tip: day.tip,
        more: (SPEED_MORE[lang + '-' + day.d] || {}).read || [],
        challenge: (SPEED_MORE[lang + '-' + day.d] || {}).challenge || '',
        title: day.sounds.join(' '), word: day.word, wordKo: day.wordKo, boss: !!day.boss,
        unitId: 'sp-' + lang + '-' + day.d }))
    };
    const L = (D.languages || []).filter(x => x.key === lang)[0];
    if (L) {
      days.forEach(day => L.units.push(mkUnit(lang, day)));
      L.sections.push({
        id: 'SP', name: '⚡ 스피드 코스 ' + meta.title, hint: meta.sub + ' · ' + days.length + '일',
        speed: true
      });
    }
  });
  D.speed = SPEED;

  /* ================================================================
     ② SVG 동화 삽화 그림책 21권
     panel: { s, ko, scene:{ bg, sky, a:[[who,x,y,scale,face,o]], p:[[kind,x,y,scale,front]] } }
  ================================================================ */
  const B = [];

  function book(o) { B.push(o); }

  /* ------------------------------------------------ 🇺🇸 영어 1단계 (음가동화) */
  book({
    id: 'sb-en-1', lang: 'en', stage: 1, cover: '🐱',
    title: 'Pat the Cat', sub: '고양이를 토닥토닥',
    note: 's · a · t · p 음가만으로 읽는 첫 책',
    keys: [['pat', '토닥이다'], ['cat', '고양이'], ['sat', '앉았다'], ['mat', '매트']],
    panels: [
      { s: 'Pat the cat.', ko: '고양이를 토닥여요.',
        scene: { bg: 'meadow', a: [['cat', 150, 152, 1.25, 'happy'], ['girl', 222, 152, 1.1, 'joy']], p: [['tree', 48, 152, 1.15], ['bush', 285, 156, 1]] } },
      { s: 'The cat sat on the mat.', ko: '고양이가 매트 위에 앉았어요.',
        scene: { bg: 'room', a: [['cat', 168, 150, 1.3, 'happy']], p: [['rug', 168, 168, 1.3, true], ['bed', 70, 150, 1]] } },
      { s: 'Pat, pat, pat!', ko: '토닥, 토닥, 토닥!',
        scene: { bg: 'room', a: [['girl', 122, 152, 1.15, 'joy'], ['cat', 198, 152, 1.2, 'joy']], p: [['rug', 166, 170, 1.25, true], ['chair', 50, 150, 1]] } },
      { s: 'The cat naps.', ko: '고양이가 낮잠을 자요.',
        scene: { bg: 'room', a: [['cat', 172, 150, 1.25, 'sleepy']], p: [['bed', 84, 150, 1.1], ['rug', 180, 172, 1.1, true]] } },
      { s: 'Good night, cat.', ko: '잘 자, 고양이.',
        scene: { bg: 'night', a: [['cat', 168, 152, 1.2, 'sleepy']], p: [['tree', 52, 152, 1], ['moon', 262, 96, 1, false]] } }
    ]
  });

  book({
    id: 'sb-en-2', lang: 'en', stage: 1, cover: '🐔',
    title: 'The Red Hen', sub: '빨간 암탉',
    note: 'e · h · r · m · d 음가로 읽는 동화',
    keys: [['hen', '암탉'], ['red', '빨간'], ['seed', '씨앗'], ['egg', '달걀'], ['nest', '둥지']],
    panels: [
      { s: 'A red hen pecks a seed.', ko: '빨간 암탉이 씨앗을 쪼아요.',
        scene: { bg: 'garden', a: [['hen', 150, 152, 1.35, 'happy']], p: [['seed', 206, 158, 1, false], ['fence', 60, 152, 1]] } },
      { s: 'The hen digs and digs.', ko: '암탉이 파고 또 파요.',
        scene: { bg: 'garden', a: [['hen', 146, 152, 1.3, 'joy']], p: [['sprout', 208, 156, 1.1], ['sunflower', 286, 152, 1]] } },
      { s: 'A little chick is here!', ko: '작은 병아리가 여기 있어요!',
        scene: { bg: 'garden', a: [['hen', 120, 152, 1.25, 'surprised'], ['chick', 200, 154, 1.15, 'joy']], p: [['bush', 60, 154, 1]] } },
      { s: 'The hen and the chick sit in the nest.', ko: '암탉과 병아리가 둥지에 앉아요.',
        scene: { bg: 'meadow', a: [['hen', 128, 150, 1.15, 'happy'], ['chick', 196, 154, 1.1, 'joy']], p: [['basket', 110, 156, 1.3], ['tree', 272, 152, 1.1]] } },
      { s: 'A red egg! A red egg!', ko: '빨간 달걀! 빨간 달걀!',
        scene: { bg: 'garden', a: [['hen', 132, 152, 1.25, 'joy'], ['chick', 196, 154, 1.05, 'surprised']], p: [['egg', 250, 158, 1.3, false]] } },
      { s: 'The hen is happy.', ko: '암탉은 행복해요.',
        scene: { bg: 'meadow', sky: 'dusk', a: [['hen', 150, 152, 1.35, 'joy'], ['chick', 216, 156, 1.1, 'joy']], p: [['flower', 60, 158, 1]] } }
    ]
  });

  book({
    id: 'sb-en-3', lang: 'en', stage: 1, cover: '🐛',
    title: 'Bug in a Cup', sub: '컵 속의 벌레',
    note: 'u · g · n · p 음가로 읽는 동화',
    keys: [['bug', '벌레'], ['cup', '컵'], ['mug', '머그컵'], ['run', '달리다'], ['fun', '재미']],
    panels: [
      { s: 'A bug is in the cup.', ko: '벌레가 컵 안에 있어요.',
        scene: { bg: 'kitchen', a: [['bug', 150, 150, 1.4, 'surprised']], p: [['cup', 190, 152, 1.5], ['table', 120, 152, 1.1]] } },
      { s: 'The bug can run.', ko: '벌레가 달릴 수 있어요.',
        scene: { bg: 'kitchen', a: [['bug', 196, 156, 1.35, 'joy']], p: [['table', 100, 152, 1], ['mug', 250, 152, 1.1]] } },
      { s: 'Run, bug, run!', ko: '달려라, 벌레야!',
        scene: { bg: 'meadow', a: [['bug', 206, 158, 1.35, 'joy'], ['boy', 118, 152, 1.1, 'joy']], p: [['ball', 60, 164, 1.1]] } },
      { s: 'The bug is in the mug.', ko: '벌레가 머그컵에 있어요.',
        scene: { bg: 'kitchen', a: [['bug', 148, 152, 1.3, 'happy']], p: [['mug', 196, 152, 1.5], ['pot', 66, 152, 1]] } },
      { s: 'Sip, sip! Fun, fun!', ko: '홀짝홀짝! 재미있어요!',
        scene: { bg: 'kitchen', a: [['girl', 118, 152, 1.15, 'joy'], ['bug', 246, 158, 1, 'joy']], p: [['cup', 196, 152, 1.3]] } }
    ]
  });

  /* ------------------------------------------------ 🇺🇸 영어 2단계 (문장동화) */
  book({
    id: 'sb-en-4', lang: 'en', stage: 2, cover: '🐷',
    title: 'The Three Little Pigs', sub: '아기 돼지 삼형제',
    note: '짧은 문장으로 읽는 세계 동화',
    keys: [['pig', '돼지'], ['wolf', '늑대'], ['house', '집'], ['house of bricks', '벽돌집']],
    panels: [
      { s: 'Three little pigs go out.', ko: '아기 돼지 세 마리가 집을 나서요.',
        scene: { bg: 'meadow', a: [['pig', 112, 152, 1.15, 'joy'], ['pig', 178, 154, 1.05, 'happy'], ['pig', 244, 152, 1, 'joy']], p: [['sign', 44, 152, 1]] } },
      { s: 'The first pig makes a straw house.', ko: '첫째 돼지는 짚으로 집을 지어요.',
        scene: { bg: 'meadow', a: [['pig', 92, 152, 1.2, 'happy']], p: [['houseStraw', 210, 154, 1.15]] } },
      { s: 'The wolf comes. Huff and puff!', ko: '늑대가 와요. 후욱, 후욱!',
        scene: { bg: 'meadow', a: [['wolf', 258, 152, 1.2, 'surprised'], ['pig', 86, 152, 1.1, 'scared']], p: [['houseStraw', 168, 154, 1.05]] } },
      { s: 'The straw house falls down.', ko: '짚으로 지은 집이 무너져요.',
        scene: { bg: 'meadow', a: [['wolf', 176, 152, 1.3, 'joy'], ['pig', 92, 152, 1.15, 'scared']], p: [['bush', 246, 158, 1]] } },
      { s: 'The brick house stands still.', ko: '벽돌집은 꿋꿋하게 서 있어요.',
        scene: { bg: 'meadow', a: [['wolf', 262, 152, 1.15, 'sad']], p: [['houseBrick', 136, 154, 1.2]] } },
      { s: 'Three pigs are safe and happy.', ko: '돼지 세 마리는 안전하고 행복해요.',
        scene: { bg: 'house', a: [['pig', 108, 152, 1.05, 'joy'], ['pig', 172, 154, 1.05, 'joy'], ['pig', 236, 152, 1.05, 'joy']], p: [['house', 58, 150, 0.9]] } }
    ]
  });

  book({
    id: 'sb-en-5', lang: 'en', stage: 2, cover: '🦢',
    title: 'The Ugly Duckling', sub: '미운 오리 새끼',
    note: '감정 낱말 sad · happy · surprised를 함께',
    keys: [['duck', '오리'], ['swan', '백조'], ['sad', '슬픈'], ['white', '하얀']],
    panels: [
      { s: 'A gray duckling is born.', ko: '회색 오리 새끼가 태어나요.',
        scene: { bg: 'garden', a: [['duck', 156, 150, 1.25, 'shy']], p: [['basket', 156, 158, 1.4], ['fence', 60, 152, 1]] } },
      { s: 'The other ducks laugh.', ko: '다른 오리들이 웃어요.',
        scene: { bg: 'sea', a: [['duck', 108, 150, 1.15, 'sad'], ['duck', 206, 150, 1.1, 'joy'], ['duck', 262, 150, 1, 'laugh']], p: [['pond', 180, 172, 1.2]] } },
      { s: 'The duckling runs away.', ko: '오리 새끼는 도망가요.',
        scene: { bg: 'forest', a: [['duck', 208, 154, 1.15, 'sad']], p: [['mushroom', 68, 160, 1.1], ['tree', 268, 154, 1]] } },
      { s: 'Winter comes. It is cold.', ko: '겨울이 와요. 아주 추워요.',
        scene: { bg: 'snow', a: [['duck', 158, 154, 1.2, 'sad']], p: [['snowman', 250, 156, 1.1], ['pine', 60, 156, 0.9]] } },
      { s: 'Spring! Look at the water.', ko: '봄이 왔어요! 물을 봐요.',
        scene: { bg: 'sea', a: [['duck', 158, 152, 1.25, 'surprised']], p: [['pond', 170, 170, 1.3], ['flower', 60, 158, 1]] } },
      { s: 'A white swan!', ko: '하얀 백조가 되었어요!',
        scene: { bg: 'sea', a: [['duck', 160, 152, 1.35, 'joy']], p: [['rainbow', 164, 96, 1.2, false], ['flower', 62, 158, 1]] } }
    ]
  });

  book({
    id: 'sb-en-6', lang: 'en', stage: 2, cover: '🐢',
    title: 'The Rabbit and the Tortoise', sub: '토끼와 거북이',
    note: 'fast · slow · win을 문장으로',
    keys: [['rabbit', '토끼'], ['tortoise', '거북이'], ['fast', '빠른'], ['slow', '느린']],
    panels: [
      { s: 'The rabbit runs fast.', ko: '토끼는 아주 빨라요.',
        scene: { bg: 'meadow', a: [['rabbit', 132, 152, 1.25, 'joy']], p: [['tree', 258, 152, 1.1]] } },
      { s: 'The tortoise walks slowly.', ko: '거북이는 천천히 걸어요.',
        scene: { bg: 'meadow', a: [['tortoise', 164, 152, 1.2, 'happy']], p: [['flower', 62, 158, 1.1], ['bush', 268, 156, 1]] } },
      { s: 'The rabbit takes a nap.', ko: '토끼는 낮잠을 자요.',
        scene: { bg: 'meadow', a: [['rabbit', 170, 152, 1.25, 'sleepy']], p: [['tree', 70, 152, 1.15]] } },
      { s: 'The tortoise keeps going.', ko: '거북이는 계속 걸어요.',
        scene: { bg: 'meadow', a: [['tortoise', 178, 152, 1.2, 'happy']], p: [['tree', 262, 152, 1]] } },
      { s: 'The tortoise wins!', ko: '거북이가 이겼어요!',
        scene: { bg: 'meadow', a: [['tortoise', 146, 152, 1.25, 'joy'], ['rabbit', 240, 152, 1.1, 'surprised']], p: [['star', 118, 104, 1]] } },
      { s: 'Slow and steady wins.', ko: '느리더라도 꾸준하면 이겨요.',
        scene: { bg: 'stage', a: [['tortoise', 140, 152, 1.25, 'joy'], ['rabbit', 208, 152, 1.05, 'shy']], p: [['star', 168, 96, 1.2, false]] } }
    ]
  });

  /* ------------------------------------------------ 🇺🇸 영어 3단계 (생활동화) */
  book({
    id: 'sb-en-7', lang: 'en', stage: 3, cover: '🎒',
    title: 'My First Day', sub: '나의 첫 등원',
    note: '등원·가방·친구 — 생활 문장 6개',
    keys: [['bag', '가방'], ['teacher', '선생님'], ['friend', '친구'], ['school', '학교']],
    panels: [
      { s: 'Today is my first day.', ko: '오늘은 나의 첫 등원이에요.',
        scene: { bg: 'room', a: [['girl', 164, 152, 1.2, 'shy']], p: [['bag', 100, 152, 1.2], ['bed', 248, 152, 1]] } },
      { s: 'Mom packs my bag.', ko: '엄마가 가방을 챙겨 주세요.',
        scene: { bg: 'kitchen', a: [['mom', 196, 152, 1.05, 'happy'], ['girl', 118, 152, 1.05, 'happy']], p: [['bag', 158, 154, 1.2]] } },
      { s: 'We ride the bus.', ko: '우리는 버스를 타요.',
        scene: { bg: 'house', a: [['girl', 110, 154, 1.05, 'joy'], ['mom', 206, 154, 1.05, 'happy']], p: [['bus', 168, 132, 1.15, true]] } },
      { s: 'Teacher Lily says hello.', ko: '릴리 선생님이 인사해요.',
        scene: { bg: 'classroom', a: [['teacher', 208, 152, 1.15, 'joy'], ['girl', 116, 152, 1.05, 'shy']], p: [['blackboard', 164, 122, 1]] } },
      { s: 'I make a new friend.', ko: '나는 새 친구를 만나요.',
        scene: { bg: 'classroom', a: [['girl', 128, 152, 1.1, 'joy'], ['boy', 200, 152, 1.1, 'joy']], p: [['rug', 164, 176, 1.2, true]] } },
      { s: 'See you tomorrow!', ko: '내일 만나요!',
        scene: { bg: 'house', sky: 'dusk', a: [['girl', 150, 154, 1.1, 'joy'], ['mom', 216, 154, 1.05, 'happy']], p: [['house', 62, 150, 0.95]] } }
    ]
  });

  book({
    id: 'sb-en-8', lang: 'en', stage: 3, cover: '🥕',
    title: "Grandma's Garden", sub: '할머니의 텃밭',
    note: '심고 · 물 주고 · 함께 먹기',
    keys: [['seed', '씨앗'], ['water', '물'], ['carrot', '당근'], ['grandma', '할머니']],
    panels: [
      { s: 'Grandma has a garden.', ko: '할머니는 텃밭이 있어요.',
        scene: { bg: 'garden', a: [['grandma', 168, 152, 1.1, 'happy']], p: [['fence', 58, 152, 1.1], ['sunflower', 280, 152, 1]] } },
      { s: 'We plant the seeds.', ko: '우리는 씨앗을 심어요.',
        scene: { bg: 'garden', a: [['grandma', 116, 152, 1.05, 'happy'], ['girl', 208, 152, 1.05, 'joy']], p: [['seed', 164, 166, 1.1]] } },
      { s: 'Water, water, water!', ko: '물을 주고 또 줘요!',
        scene: { bg: 'garden', a: [['girl', 200, 152, 1.15, 'joy'], ['grandma', 122, 152, 1, 'joy']], p: [['cup', 158, 152, 1.3]] } },
      { s: 'The sun is warm.', ko: '해가 따뜻해요.',
        scene: { bg: 'garden', a: [['grandma', 132, 152, 1.05, 'happy']], p: [['sprout', 200, 158, 1.1], ['sprout', 244, 160, 0.9], ['flower', 76, 158, 1]] } },
      { s: 'Look! A carrot!', ko: '봐요! 당근이에요!',
        scene: { bg: 'garden', a: [['girl', 196, 152, 1.15, 'surprised'], ['grandma', 122, 152, 1, 'joy']], p: [['carrot', 244, 154, 1.4]] } },
      { s: 'We eat together.', ko: '우리는 함께 먹어요.',
        scene: { bg: 'kitchen', a: [['grandma', 128, 152, 1.05, 'happy'], ['girl', 204, 152, 1.05, 'joy']], p: [['bowl', 166, 152, 1.15], ['carrot', 88, 156, 1]] } }
    ]
  });

  book({
    id: 'sb-en-9', lang: 'en', stage: 3, cover: '☂️',
    title: 'The Lost Umbrella', sub: '잃어버린 우산',
    note: '비 오는 날 · 빌리고 나누는 이야기',
    keys: [['rain', '비'], ['umbrella', '우산'], ['share', '나누다'], ['thank you', '고마워']],
    panels: [
      { s: 'It is raining.', ko: '비가 와요.',
        scene: { bg: 'rain', a: [['girl', 164, 152, 1.15, 'sad']], p: [['umbrella', 88, 152, 1.1], ['puddle', 240, 176, 1.1]] } },
      { s: 'Oh no! My umbrella is lost.', ko: '이런! 내 우산을 잃어버렸어요.',
        scene: { bg: 'rain', a: [['girl', 150, 152, 1.2, 'surprised']], p: [['puddle', 230, 174, 1.2], ['bush', 62, 156, 1]] } },
      { s: 'I look under the bench.', ko: '벤치 아래를 살펴봐요.',
        scene: { bg: 'park', a: [['girl', 150, 152, 1.15, 'sad']], p: [['rock', 226, 160, 1], ['flower', 66, 158, 1]] } },
      { s: 'A boy has my umbrella.', ko: '한 남자아이가 내 우산을 들고 있어요.',
        scene: { bg: 'rain', a: [['boy', 196, 152, 1.15, 'shy'], ['girl', 116, 152, 1.1, 'surprised']], p: [['umbrella', 206, 116, 1.25, true]] } },
      { s: 'We share the umbrella.', ko: '우리는 우산을 같이 써요.',
        scene: { bg: 'rain', a: [['boy', 132, 152, 1.05, 'happy'], ['girl', 198, 152, 1.05, 'joy']], p: [['umbrella', 164, 104, 1.6, true]] } },
      { s: 'Thank you, friend!', ko: '고마워, 친구!',
        scene: { bg: 'meadow', a: [['girl', 138, 152, 1.1, 'joy'], ['boy', 206, 152, 1.1, 'joy']], p: [['rainbow', 166, 94, 1.3]] } }
    ]
  });

  /* ------------------------------------------------ 🇯🇵 일본어 1단계 */
  book({
    id: 'sb-ja-1', lang: 'ja', stage: 1, cover: '🐱',
    title: 'ねこの あさ', sub: '고양이의 아침',
    note: 'あ행·か행 히라가나로 읽는 첫 책',
    keys: [['あさ', '아침'], ['ねこ', '고양이'], ['うみ', '바다'], ['さかな', '생선']],
    panels: [
      { s: 'あさです。', ko: '아침이에요.',
        scene: { bg: 'meadow', a: [['cat', 158, 152, 1.3, 'sleepy']], p: [['tree', 52, 152, 1.1], ['flower', 262, 158, 1]] } },
      { s: 'ねこが おきます。', ko: '고양이가 일어나요.',
        scene: { bg: 'room', a: [['cat', 168, 150, 1.3, 'happy']], p: [['bed', 86, 150, 1.1], ['rug', 176, 172, 1.1, true]] } },
      { s: 'あおい うみを みます。', ko: '푸른 바다를 봐요.',
        scene: { bg: 'sea', a: [['cat', 142, 152, 1.25, 'joy']], p: [['boat', 244, 128, 1.05]] } },
      { s: 'さかなを たべます。', ko: '생선을 먹어요.',
        scene: { bg: 'kitchen', a: [['cat', 150, 152, 1.25, 'joy']], p: [['bowl', 212, 152, 1.2], ['table', 130, 152, 1]] } },
      { s: 'おやすみなさい。', ko: '잘 자요.',
        scene: { bg: 'night', a: [['cat', 164, 152, 1.25, 'sleepy']], p: [['moon', 258, 92, 1.1, false], ['tree', 52, 152, 1]] } }
    ]
  });

  book({
    id: 'sb-ja-2', lang: 'ja', stage: 1, cover: '🐶',
    title: 'いぬと かさ', sub: '강아지와 우산',
    note: 'さ행·た행 히라가나 동화',
    keys: [['いぬ', '강아지'], ['かさ', '우산'], ['あめ', '비'], ['ねこ', '고양이']],
    panels: [
      { s: 'いぬが います。', ko: '강아지가 있어요.',
        scene: { bg: 'meadow', a: [['dog', 160, 152, 1.3, 'happy']], p: [['tree', 56, 152, 1.15], ['bush', 274, 156, 1]] } },
      { s: 'あめが ふります。', ko: '비가 내려요.',
        scene: { bg: 'rain', a: [['dog', 152, 152, 1.25, 'sad']], p: [['puddle', 236, 174, 1.1]] } },
      { s: 'かさを さします。', ko: '우산을 써요.',
        scene: { bg: 'rain', a: [['dog', 156, 152, 1.2, 'joy']], p: [['umbrella', 156, 106, 1.6, true]] } },
      { s: 'ねこが きました。', ko: '고양이가 왔어요.',
        scene: { bg: 'rain', a: [['dog', 118, 152, 1.1, 'joy'], ['cat', 214, 152, 1.1, 'shy']], p: [['umbrella', 160, 102, 1.5, true]] } },
      { s: 'いっしょに かえります。', ko: '같이 집에 돌아가요.',
        scene: { bg: 'house', a: [['dog', 128, 152, 1.05, 'joy'], ['cat', 196, 152, 1.05, 'happy']], p: [['house', 58, 150, 0.95]] } }
    ]
  });

  /* ------------------------------------------------ 🇯🇵 일본어 2단계 */
  book({
    id: 'sb-ja-3', lang: 'ja', stage: 2, cover: '🥬',
    title: 'おおきな かぶ', sub: '큰 무',
    note: '일본에서 가장 유명한 협동 동화',
    keys: [['かぶ', '무'], ['おおきな', '큰'], ['てつだって', '도와줘'], ['ぬけました', '뽑혔어요']],
    panels: [
      { s: 'おじいさんが かぶを うえました。', ko: '할아버지가 무를 심었어요.',
        scene: { bg: 'garden', a: [['grandpa', 150, 152, 1.1, 'happy']], p: [['seed', 220, 166, 1.1], ['fence', 56, 152, 1.1]] } },
      { s: 'おおきな かぶが できました。', ko: '큰 무가 자랐어요.',
        scene: { bg: 'garden', a: [['grandpa', 104, 152, 1.1, 'surprised']], p: [['turnip', 212, 154, 1.7]] } },
      { s: 'おばあさん、てつだって！', ko: '할머니, 도와주세요!',
        scene: { bg: 'garden', a: [['grandpa', 92, 152, 1.05, 'happy'], ['grandma', 196, 152, 1.05, 'joy']], p: [['turnip', 152, 154, 1.5]] } },
      { s: 'いぬも きました。', ko: '강아지도 왔어요.',
        scene: { bg: 'garden', a: [['grandpa', 76, 152, 1, 'joy'], ['grandma', 126, 152, 1, 'joy'], ['dog', 186, 152, 1, 'joy']], p: [['turnip', 250, 154, 1.4]] } },
      { s: 'うんとこしょ、どっこいしょ！', ko: '영차, 영차!',
        scene: { bg: 'garden', a: [['grandpa', 70, 152, 0.95, 'joy'], ['grandma', 114, 152, 0.95, 'joy'], ['dog', 158, 152, 0.95, 'joy'], ['cat', 206, 152, 0.95, 'joy']], p: [['turnip', 266, 154, 1.3]] } },
      { s: 'かぶが ぬけました！', ko: '무가 뽑혔어요!',
        scene: { bg: 'garden', sky: 'dusk', a: [['grandpa', 118, 152, 1, 'joy'], ['grandma', 168, 152, 1, 'joy'], ['dog', 218, 152, 0.95, 'joy']], p: [['turnip', 74, 148, 1.3, true]] } }
    ]
  });

  book({
    id: 'sb-ja-4', lang: 'ja', stage: 2, cover: '🌙',
    title: 'つきと うさぎ', sub: '달과 토끼',
    note: '밤 · 달 · 소원을 담은 짧은 동화',
    keys: [['つき', '달'], ['うさぎ', '토끼'], ['よる', '밤'], ['きれい', '예쁘다']],
    panels: [
      { s: 'よるです。', ko: '밤이에요.',
        scene: { bg: 'night', a: [['rabbit', 164, 152, 1.25, 'sleepy']], p: [['tree', 54, 152, 1]] } },
      { s: 'つきが きれいです。', ko: '달이 참 예뻐요.',
        scene: { bg: 'night', a: [['rabbit', 144, 152, 1.25, 'joy']], p: [['moon', 238, 96, 1.25, false]] } },
      { s: 'うさぎは つきに いきたいです。', ko: '토끼는 달에 가고 싶어요.',
        scene: { bg: 'night', a: [['rabbit', 156, 152, 1.2, 'shy']], p: [['star', 76, 88, 1], ['star', 112, 62, 0.7]] } },
      { s: 'はしごを つくります。', ko: '사다리를 만들어요.',
        scene: { bg: 'night', a: [['rabbit', 118, 152, 1.15, 'happy']], p: [['ladder', 224, 154, 1.2]] } },
      { s: 'つきの うえで ねます。', ko: '달 위에서 잠이 들어요.',
        scene: { bg: 'night', a: [['rabbit', 156, 132, 1.15, 'sleepy']], p: [['moon', 160, 128, 1.8, false]] } }
    ]
  });

  /* ------------------------------------------------ 🇯🇵 일본어 3단계 */
  book({
    id: 'sb-ja-5', lang: 'ja', stage: 3, cover: '🍱',
    title: 'はじめての えんそく', sub: '첫 소풍',
    note: '도시락 · 전철 · 산 — 생활 문장',
    keys: [['えんそく', '소풍'], ['おべんとう', '도시락'], ['でんしゃ', '전철'], ['やま', '산']],
    panels: [
      { s: 'きょうは えんそくです。', ko: '오늘은 소풍이에요.',
        scene: { bg: 'room', a: [['girl', 158, 152, 1.2, 'joy']], p: [['bag', 98, 152, 1.2], ['bed', 246, 152, 1]] } },
      { s: 'おべんとうを つくります。', ko: '도시락을 만들어요.',
        scene: { bg: 'kitchen', a: [['mom', 198, 152, 1.05, 'happy'], ['girl', 116, 152, 1.05, 'joy']], p: [['bowl', 158, 152, 1.2]] } },
      { s: 'でんしゃに のります。', ko: '전철을 타요.',
        scene: { bg: 'house', a: [['girl', 108, 154, 1.05, 'joy'], ['mom', 208, 154, 1.05, 'happy']], p: [['bus', 166, 132, 1.15, true]] } },
      { s: 'やまに つきました。', ko: '산에 도착했어요.',
        scene: { bg: 'forest', a: [['girl', 150, 152, 1.15, 'joy']], p: [['tree', 258, 152, 1.1], ['mushroom', 76, 160, 1]] } },
      { s: 'おべんとうが おいしいです！', ko: '도시락이 아주 맛있어요!',
        scene: { bg: 'meadow', a: [['girl', 136, 152, 1.1, 'joy'], ['mom', 206, 152, 1.05, 'happy']], p: [['basket', 166, 160, 1.2, true]] } },
      { s: 'たのしい えんそくでした。', ko: '즐거운 소풍이었어요.',
        scene: { bg: 'meadow', sky: 'dusk', a: [['girl', 150, 152, 1.15, 'joy']], p: [['kite', 250, 104, 1.1]] } }
    ]
  });

  book({
    id: 'sb-ja-6', lang: 'ja', stage: 3, cover: '🎂',
    title: 'おばあちゃんの たんじょうび', sub: '할머니 생신',
    note: '케이크 · 꽃 · 가족 — 생활 문장',
    keys: [['たんじょうび', '생일'], ['ケーキ', '케이크'], ['おはな', '꽃'], ['おめでとう', '축하해']],
    panels: [
      { s: 'きょうは おばあちゃんの たんじょうびです。', ko: '오늘은 할머니 생신이에요.',
        scene: { bg: 'room', a: [['girl', 150, 152, 1.15, 'joy']], p: [['cake', 220, 152, 1.1]] } },
      { s: 'ケーキを つくります。', ko: '케이크를 만들어요.',
        scene: { bg: 'kitchen', a: [['mom', 186, 152, 1.05, 'happy'], ['girl', 112, 152, 1.05, 'joy']], p: [['cake', 156, 152, 1.15]] } },
      { s: 'おはなを かいます。', ko: '꽃을 사요.',
        scene: { bg: 'park', a: [['girl', 148, 152, 1.15, 'joy']], p: [['flower', 208, 158, 1.2], ['flower', 244, 156, 1]] } },
      { s: 'おばあちゃん、おめでとう！', ko: '할머니, 축하드려요!',
        scene: { bg: 'room', a: [['grandma', 200, 152, 1.1, 'joy'], ['girl', 116, 152, 1.05, 'joy']], p: [['cake', 160, 152, 1.15]] } },
      { s: 'みんなで たべます。', ko: '다 같이 먹어요.',
        scene: { bg: 'room', a: [['grandma', 108, 152, 0.95, 'joy'], ['mom', 156, 152, 0.95, 'happy'], ['dad', 202, 152, 0.95, 'happy'], ['girl', 248, 152, 0.95, 'joy']] } },
      { s: 'しあわせです。', ko: '정말 행복해요.',
        scene: { bg: 'room', a: [['grandma', 148, 152, 1.1, 'joy']], p: [['gift', 212, 158, 1.2]] } }
    ]
  });

  /* ------------------------------------------------ 🇨🇳 중국어 1단계 (성조동화) */
  book({
    id: 'sb-zh-1', lang: 'zh', stage: 1, cover: '🐴',
    title: '妈妈的马', sub: '엄마의 말',
    note: 'mā · má · mǎ · mà 4성 성조 동화',
    keys: [['māma', '엄마'], ['mǎ', '말'], ['mà', '꾸짖다'], ['ài', '사랑']],
    panels: [
      { s: '妈妈有马。', ko: '엄마에게 말이 있어요.',
        scene: { bg: 'meadow', a: [['mom', 148, 152, 1.05, 'happy']], p: [['horse', 224, 152, 1.25]] } },
      { s: '马跑了。', ko: '말이 달아났어요.',
        scene: { bg: 'meadow', a: [['horse', 206, 152, 1.25, 'surprised'], ['mom', 108, 152, 1.05, 'surprised']] } },
      { s: '妈妈骂马。', ko: '엄마가 말을 꾸짖어요.',
        scene: { bg: 'meadow', a: [['mom', 122, 152, 1.1, 'sad'], ['horse', 210, 152, 1.2, 'sad']] } },
      { s: '马回来了。', ko: '말이 돌아왔어요.',
        scene: { bg: 'house', a: [['horse', 190, 152, 1.25, 'happy'], ['mom', 116, 152, 1.05, 'joy']], p: [['house', 56, 150, 0.9]] } },
      { s: '妈妈爱马。', ko: '엄마는 말을 사랑해요.',
        scene: { bg: 'meadow', sky: 'dusk', a: [['mom', 132, 152, 1.1, 'joy'], ['horse', 216, 152, 1.2, 'happy']], p: [['flower', 62, 158, 1.1]] } }
    ]
  });

  book({
    id: 'sb-zh-2', lang: 'zh', stage: 1, cover: '🐱',
    title: '小猫和小狗', sub: '고양이와 강아지',
    note: '성이 다른 낱말로 읽는 첫 동화',
    keys: [['māo', '고양이'], ['gǒu', '강아지'], ['hǎo', '좋다'], ['péngyou', '친구']],
    panels: [
      { s: '小猫很好。', ko: '고양이는 참 착해요.',
        scene: { bg: 'room', a: [['cat', 162, 152, 1.3, 'happy']], p: [['rug', 162, 172, 1.2, true], ['chair', 60, 152, 1]] } },
      { s: '小狗也很好。', ko: '강아지도 참 착해요.',
        scene: { bg: 'room', a: [['dog', 162, 152, 1.3, 'joy']], p: [['ball', 222, 164, 1.1], ['rug', 162, 174, 1.1, true]] } },
      { s: '他们玩球。', ko: '둘이 공을 가지고 놀아요.',
        scene: { bg: 'park', a: [['cat', 122, 152, 1.15, 'joy'], ['dog', 202, 152, 1.15, 'joy']], p: [['ball', 162, 168, 1.1, true]] } },
      { s: '小猫累了。', ko: '고양이가 지쳤어요.',
        scene: { bg: 'park', a: [['cat', 150, 152, 1.2, 'sleepy'], ['dog', 224, 152, 1.05, 'happy']], p: [['tree', 56, 152, 1.1]] } },
      { s: '他们是好朋友。', ko: '둘은 좋은 친구예요.',
        scene: { bg: 'meadow', sky: 'dusk', a: [['cat', 132, 152, 1.15, 'joy'], ['dog', 204, 152, 1.15, 'joy']], p: [['rainbow', 164, 92, 1.2]] } }
    ]
  });

  /* ------------------------------------------------ 🇨🇳 중국어 2단계 */
  book({
    id: 'sb-zh-3', lang: 'zh', stage: 2, cover: '🐰',
    title: '小兔子找月亮', sub: '토끼가 달을 찾아요',
    note: '짧은 문장 · 물속의 달 이야기',
    keys: [['yuèliang', '달'], ['tùzi', '토끼'], ['shuǐ', '물'], ['tiānshàng', '하늘 위']],
    panels: [
      { s: '小兔子看见月亮。', ko: '토끼가 달을 봐요.',
        scene: { bg: 'night', a: [['rabbit', 150, 152, 1.25, 'joy']], p: [['moon', 242, 92, 1.2, false]] } },
      { s: '月亮在水里！', ko: '달이 물속에 있어요!',
        scene: { bg: 'night', a: [['rabbit', 118, 152, 1.15, 'surprised']], p: [['pond', 208, 172, 1.3], ['moon', 208, 150, 0.8, false]] } },
      { s: '兔子跳进水里。', ko: '토끼가 물에 뛰어들어요.',
        scene: { bg: 'night', a: [['rabbit', 160, 150, 1.2, 'scared']], p: [['pond', 160, 172, 1.5], ['rock', 60, 160, 1]] } },
      { s: '月亮不见了。', ko: '달이 사라졌어요.',
        scene: { bg: 'night', a: [['rabbit', 162, 152, 1.2, 'sad']], p: [['pond', 162, 172, 1.4]] } },
      { s: '奶奶说：月亮在天上。', ko: '할머니가 말해요. 달은 하늘에 있단다.',
        scene: { bg: 'room', a: [['grandma', 196, 152, 1.05, 'happy'], ['rabbit', 120, 152, 1.1, 'sad']], p: [['book', 248, 158, 1.1]] } },
      { s: '兔子笑了。', ko: '토끼가 웃었어요.',
        scene: { bg: 'night', a: [['rabbit', 156, 152, 1.3, 'joy']], p: [['moon', 236, 92, 1.25, false], ['star', 76, 84, 0.8]] } }
    ]
  });

  book({
    id: 'sb-zh-4', lang: 'zh', stage: 2, cover: '🦆',
    title: '三个好朋友', sub: '세 명의 좋은 친구',
    note: '비 · 우산 · 우정',
    keys: [['péngyou', '친구'], ['xià yǔ', '비가 오다'], ['yìqǐ', '함께'], ['cǎihóng', '무지개']],
    panels: [
      { s: '小鸭、小猫和小狗。', ko: '오리, 고양이, 강아지.',
        scene: { bg: 'garden', a: [['duck', 100, 152, 1.15, 'happy'], ['cat', 164, 152, 1.15, 'joy'], ['dog', 228, 152, 1.15, 'joy']] } },
      { s: '他们去公园。', ko: '그들은 공원에 가요.',
        scene: { bg: 'park', a: [['duck', 118, 152, 1.1, 'joy'], ['cat', 180, 152, 1.1, 'happy'], ['dog', 242, 152, 1.1, 'joy']], p: [['swing', 62, 152, 1]] } },
      { s: '下雨了！', ko: '비가 와요!',
        scene: { bg: 'rain', a: [['duck', 116, 152, 1.1, 'surprised'], ['cat', 178, 152, 1.1, 'sad'], ['dog', 240, 152, 1.1, 'sad']], p: [['puddle', 70, 176, 1.1]] } },
      { s: '一起躲雨。', ko: '같이 비를 피해요.',
        scene: { bg: 'house', a: [['duck', 110, 152, 1.05, 'joy'], ['cat', 170, 152, 1.05, 'joy'], ['dog', 230, 152, 1.05, 'joy']], p: [['house', 58, 150, 0.9]] } },
      { s: '雨停了，有彩虹！', ko: '비가 그치고 무지개가 떴어요!',
        scene: { bg: 'meadow', a: [['duck', 110, 152, 1.05, 'joy'], ['cat', 170, 152, 1.05, 'joy'], ['dog', 230, 152, 1.05, 'joy']], p: [['rainbow', 166, 92, 1.5]] } }
    ]
  });

  /* ------------------------------------------------ 🇨🇳 중국어 3단계 */
  book({
    id: 'sb-zh-5', lang: 'zh', stage: 3, cover: '🎒',
    title: '第一次上学', sub: '처음 학교에 간 날',
    note: '등원 · 선생님 · 새 친구',
    keys: [['xuéxiào', '학교'], ['lǎoshī', '선생님'], ['péngyou', '친구'], ['míngtiān', '내일']],
    panels: [
      { s: '今天第一次上学。', ko: '오늘 처음 학교에 가요.',
        scene: { bg: 'room', a: [['boy', 160, 152, 1.2, 'shy']], p: [['bag', 100, 152, 1.2], ['bed', 248, 152, 1]] } },
      { s: '妈妈说：加油！', ko: '엄마가 말해요. 힘내!',
        scene: { bg: 'kitchen', a: [['mom', 196, 152, 1.05, 'happy'], ['boy', 118, 152, 1.05, 'happy']], p: [['bag', 158, 154, 1.15]] } },
      { s: '校车来了。', ko: '스쿨버스가 왔어요.',
        scene: { bg: 'house', a: [['boy', 108, 154, 1.05, 'surprised'], ['mom', 206, 154, 1.05, 'happy']], p: [['bus', 166, 132, 1.15, true]] } },
      { s: '老师很好。', ko: '선생님이 참 좋아요.',
        scene: { bg: 'classroom', a: [['teacher', 204, 152, 1.15, 'joy'], ['boy', 118, 152, 1.05, 'shy']], p: [['blackboard', 164, 122, 1]] } },
      { s: '我认识新朋友。', ko: '새 친구를 사귀었어요.',
        scene: { bg: 'classroom', a: [['boy', 130, 152, 1.1, 'joy'], ['girl', 200, 152, 1.1, 'joy']], p: [['rug', 164, 176, 1.2, true]] } },
      { s: '明天还去！', ko: '내일도 갈 거예요!',
        scene: { bg: 'house', sky: 'dusk', a: [['boy', 148, 152, 1.1, 'joy'], ['mom', 214, 152, 1.05, 'happy']], p: [['house', 58, 150, 0.9]] } }
    ]
  });

  book({
    id: 'sb-zh-6', lang: 'zh', stage: 3, cover: '🎁',
    title: '奶奶的生日', sub: '할머니 생신',
    note: '케이크 · 선물 · 가족 사랑',
    keys: [['nǎinai', '할머니'], ['shēngrì', '생일'], ['dàngāo', '케이크'], ['ài', '사랑']],
    panels: [
      { s: '今天是奶奶的生日。', ko: '오늘은 할머니 생신이에요.',
        scene: { bg: 'room', a: [['girl', 150, 152, 1.15, 'joy']], p: [['cake', 220, 152, 1.1]] } },
      { s: '我们做蛋糕。', ko: '우리는 케이크를 만들어요.',
        scene: { bg: 'kitchen', a: [['mom', 186, 152, 1.05, 'happy'], ['girl', 112, 152, 1.05, 'joy']], p: [['cake', 156, 152, 1.15]] } },
      { s: '奶奶来了。', ko: '할머니가 오셨어요.',
        scene: { bg: 'house', a: [['grandma', 198, 152, 1.1, 'joy'], ['girl', 118, 152, 1.05, 'joy']], p: [['house', 58, 150, 0.9]] } },
      { s: '奶奶，生日快乐！', ko: '할머니, 생신 축하드려요!',
        scene: { bg: 'room', a: [['grandma', 196, 152, 1.1, 'joy'], ['mom', 140, 152, 0.95, 'happy'], ['girl', 96, 152, 0.95, 'joy']], p: [['cake', 242, 152, 1.05, true]] } },
      { s: '我爱奶奶。', ko: '할머니를 사랑해요.',
        scene: { bg: 'room', a: [['grandma', 146, 152, 1.1, 'joy'], ['girl', 212, 152, 1.05, 'joy']], p: [['gift', 92, 158, 1.15]] } }
    ]
  });

  /* ================================================================
     ③ 4차 추가 그림책 9권 (영 3 · 일 3 · 중 3) — 총 30권
  ================================================================ */
  book({
    id: 'sb-en-10', lang: 'en', stage: 1, cover: '🐛',
    title: 'Hop, Bug, Hop!', sub: '폴짝, 벌레야!',
    note: 'u · g · p · s 음가로 읽는 짧은 동화',
    keys: [['hop', '폴짝 뛰다'], ['bug', '벌레'], ['mug', '머그컵'], ['sun', '해'], ['stop', '멈추다']],
    panels: [
      { s: 'A bug hops on a mug.', ko: '벌레가 머그컵 위로 폴짝 뛰어요.',
        scene: { bg: 'kitchen', a: [['bug', 150, 152, 1.35, 'joy']], p: [['mug', 200, 152, 1.4]] } },
      { s: 'Hop, hop, hop!', ko: '폴짝, 폴짝, 폴짝!',
        scene: { bg: 'kitchen', a: [['bug', 172, 156, 1.3, 'joy']], p: [['cup', 90, 152, 1.3], ['pot', 250, 152, 1]] } },
      { s: 'The bug hops to the sun.', ko: '벌레가 해를 향해 폴짝 뛰어요.',
        scene: { bg: 'meadow', a: [['bug', 158, 154, 1.3, 'joy']], p: [['sunflower', 70, 156, 1.1], ['flower', 250, 158, 1]] } },
      { s: 'Stop, bug! Sit on the rug.', ko: '멈춰, 벌레야! 카펫에 앉아요.',
        scene: { bg: 'room', a: [['bug', 160, 152, 1.3, 'happy'], ['girl', 96, 152, 1.05, 'surprised']], p: [['rug', 172, 172, 1.3, true]] } },
      { s: 'The bug naps on the rug.', ko: '벌레가 카펫에서 낮잠을 자요.',
        scene: { bg: 'room', sky: 'dusk', a: [['bug', 162, 152, 1.25, 'sleepy']], p: [['rug', 168, 172, 1.25, true], ['chair', 60, 150, 1]] } }
    ]
  });

  book({
    id: 'sb-en-11', lang: 'en', stage: 2, cover: '❄️',
    title: 'Snow Day', sub: '눈 오는 날',
    note: '겨울 · 날씨 낱말과 짧은 문장',
    keys: [['snow', '눈'], ['cold', '추운'], ['warm', '따뜻한'], ['snowman', '눈사람'], ['coat', '코트']],
    panels: [
      { s: 'It is snowing!', ko: '눈이 와요!',
        scene: { bg: 'snow', a: [['girl', 148, 152, 1.15, 'surprised']], p: [['snowman', 240, 156, 1.1], ['pine', 60, 156, 0.9]] } },
      { s: 'Brrr! It is cold.', ko: '으, 추워요.',
        scene: { bg: 'snow', a: [['boy', 160, 152, 1.1, 'shy']], p: [['pine', 250, 156, 1], ['tree', 54, 152, 0.9]] } },
      { s: 'I wear a warm coat.', ko: '나는 따뜻한 코트를 입어요.',
        scene: { bg: 'snow', a: [['girl', 150, 152, 1.15, 'happy']], p: [['snowman', 236, 156, 1.05]] } },
      { s: 'We make a snowman.', ko: '우리는 눈사람을 만들어요.',
        scene: { bg: 'snow', a: [['girl', 112, 152, 1.05, 'joy'], ['boy', 196, 152, 1.05, 'joy']], p: [['snowman', 154, 156, 1.25]] } },
      { s: 'The snowman smiles at us.', ko: '눈사람이 우리를 보고 웃어요.',
        scene: { bg: 'snow', sky: 'dusk', a: [['girl', 116, 152, 1.05, 'joy'], ['boy', 196, 152, 1.05, 'laugh']], p: [['snowman', 156, 156, 1.2], ['pine', 288, 156, 0.9]] } },
      { s: 'Good night, snowman.', ko: '잘 자, 눈사람.',
        scene: { bg: 'night', a: [['girl', 160, 152, 1.1, 'sleepy']], p: [['snowman', 232, 156, 1.1], ['moon', 62, 92, 1, false]] } }
    ]
  });

  book({
    id: 'sb-en-12', lang: 'en', stage: 3, cover: '🎂',
    title: 'My Birthday Party', sub: '내 생일 파티',
    note: '가족 · 친구 · 선물 이야기',
    keys: [['birthday', '생일'], ['party', '파티'], ['candle', '촛불'], ['present', '선물'], ['happy', '행복한']],
    panels: [
      { s: 'Today is my birthday!', ko: '오늘은 내 생일이에요!',
        scene: { bg: 'room', a: [['girl', 150, 152, 1.2, 'joy']], p: [['balloon', 84, 120, 1.1, false], ['balloon', 244, 116, 1, false]] } },
      { s: 'Mom makes a big cake.', ko: '엄마가 큰 케이크를 만들어요.',
        scene: { bg: 'kitchen', a: [['mom', 186, 152, 1.1, 'happy']], p: [['cake', 150, 152, 1.3], ['bowl', 78, 152, 1]] } },
      { s: 'There are six candles.', ko: '촛불이 여섯 개 있어요.',
        scene: { bg: 'room', a: [['girl', 150, 152, 1.15, 'surprised']], p: [['cake', 216, 152, 1.2]] } },
      { s: 'My friends come to my party.', ko: '친구들이 파티에 와요.',
        scene: { bg: 'room', a: [['boy', 108, 152, 1.05, 'joy'], ['girl', 168, 152, 1.05, 'joy'], ['girl', 228, 152, 1.05, 'laugh']], p: [['gift', 66, 158, 1.1]] } },
      { s: 'I blow out the candles.', ko: '나는 촛불을 불어요.',
        scene: { bg: 'room', a: [['girl', 154, 152, 1.2, 'joy']], p: [['cake', 220, 152, 1.25]] } },
      { s: 'Thank you! I am so happy.', ko: '고마워! 나는 정말 행복해요.',
        scene: { bg: 'room', sky: 'dusk', a: [['girl', 148, 152, 1.15, 'joy'], ['mom', 216, 152, 1.05, 'happy']], p: [['gift', 76, 158, 1.15]] } }
    ]
  });

  book({
    id: 'sb-ja-7', lang: 'ja', stage: 1, cover: '🐱',
    title: 'ねこが すき', sub: '고양이가 좋아요',
    note: 'あ행·か行 낱말로 읽는 첫 동화',
    keys: [['ねこ', '고양이'], ['すき', '좋아해요'], ['かお', '얼굴'], ['あかい', '빨간'], ['こえ', '목소리']],
    panels: [
      { s: 'ねこが います。', ko: '고양이가 있어요.',
        scene: { bg: 'room', a: [['cat', 158, 152, 1.35, 'happy']], p: [['rug', 166, 172, 1.25, true]] } },
      { s: 'ねこの かおは まるい。', ko: '고양이 얼굴은 동그래요.',
        scene: { bg: 'room', a: [['cat', 150, 152, 1.4, 'shy']], p: [['chair', 60, 150, 1]] } },
      { s: 'あかい ボールが すき。', ko: '빨간 공을 좋아해요.',
        scene: { bg: 'room', a: [['cat', 150, 152, 1.3, 'joy']], p: [['ball', 232, 160, 1.25]] } },
      { s: 'こえが かわいい。', ko: '목소리가 귀여워요.',
        scene: { bg: 'meadow', a: [['cat', 152, 152, 1.3, 'joy'], ['girl', 226, 152, 1.05, 'joy']], p: [['flower', 62, 158, 1]] } },
      { s: 'いっしょに あそびます。', ko: '함께 놀아요.',
        scene: { bg: 'meadow', sky: 'dusk', a: [['girl', 120, 152, 1.1, 'joy'], ['cat', 196, 154, 1.2, 'laugh']], p: [['tree', 272, 152, 1.05]] } }
    ]
  });

  book({
    id: 'sb-ja-8', lang: 'ja', stage: 2, cover: '⛄',
    title: 'ゆきの ひ', sub: '눈 오는 날',
    note: '겨울 · 날씨 낱말과 문장',
    keys: [['ゆき', '눈'], ['さむい', '추워요'], ['ゆきだるま', '눈사람'], ['あたたかい', '따뜻해요'], ['しろい', '하얀']],
    panels: [
      { s: 'ゆきが ふって います。', ko: '눈이 내려요.',
        scene: { bg: 'snow', a: [['girl', 152, 152, 1.15, 'surprised']], p: [['snowman', 240, 156, 1.05], ['pine', 58, 156, 0.9]] } },
      { s: 'とても さむいです。', ko: '아주 추워요.',
        scene: { bg: 'snow', a: [['boy', 158, 152, 1.1, 'shy']], p: [['pine', 248, 156, 1]] } },
      { s: 'あたたかい コートを きます。', ko: '따뜻한 코트를 입어요.',
        scene: { bg: 'snow', a: [['girl', 150, 152, 1.15, 'happy']], p: [['snowman', 236, 156, 1]] } },
      { s: 'ゆきだるまを つくります。', ko: '눈사람을 만들어요.',
        scene: { bg: 'snow', a: [['girl', 112, 152, 1.05, 'joy'], ['boy', 196, 152, 1.05, 'joy']], p: [['snowman', 154, 156, 1.25]] } },
      { s: 'しろい ゆきだるま。', ko: '하얀 눈사람.',
        scene: { bg: 'snow', sky: 'dusk', a: [['girl', 150, 152, 1.1, 'joy']], p: [['snowman', 208, 156, 1.2]] } },
      { s: 'おやすみなさい。', ko: '잘 자요.',
        scene: { bg: 'night', a: [['girl', 160, 152, 1.1, 'sleepy']], p: [['snowman', 230, 156, 1.1], ['moon', 60, 92, 1, false]] } }
    ]
  });

  book({
    id: 'sb-ja-9', lang: 'ja', stage: 3, cover: '🍱',
    title: 'おべんとう', sub: '도시락',
    note: '먹을 것 · 가족과 함께하는 점심',
    keys: [['おべんとう', '도시락'], ['たまご', '달걀'], ['ごはん', '밥'], ['おいしい', '맛있어요'], ['ありがとう', '고마워']],
    panels: [
      { s: 'おかあさんが おべんとうを つくります。', ko: '엄마가 도시락을 만들어요.',
        scene: { bg: 'kitchen', a: [['mom', 186, 152, 1.15, 'happy']], p: [['bowl', 128, 152, 1.2], ['egg', 226, 156, 1.05]] } },
      { s: 'たまごと ごはんが はいって います。', ko: '달걀과 밥이 들어 있어요.',
        scene: { bg: 'kitchen', a: [['mom', 190, 152, 1.05, 'happy']], p: [['bowl', 132, 152, 1.25]] } },
      { s: 'こうえんで たべます。', ko: '공원에서 먹어요.',
        scene: { bg: 'park', a: [['girl', 148, 152, 1.15, 'joy'], ['boy', 216, 152, 1.05, 'joy']], p: [['bench', 92, 152, 1.1]] } },
      { s: 'とても おいしいです！', ko: '아주 맛있어요!',
        scene: { bg: 'park', a: [['girl', 152, 152, 1.2, 'laugh']], p: [['basket', 228, 158, 1.1]] } },
      { s: 'おかあさん、ありがとう。', ko: '엄마, 고마워요.',
        scene: { bg: 'house', sky: 'dusk', a: [['girl', 148, 152, 1.15, 'joy'], ['mom', 216, 152, 1.05, 'happy']], p: [['house', 58, 150, 0.9]] } }
    ]
  });

  book({
    id: 'sb-zh-7', lang: 'zh', stage: 1, cover: '🐶',
    title: '小猫和小狗', sub: '고양이와 강아지',
    note: '猫 · 狗 · 大 · 小 기초 글자 동화',
    keys: [['māo', '고양이'], ['gǒu', '개'], ['dà', '큰'], ['xiǎo', '작은'], ['hǎo', '좋다']],
    panels: [
      { s: '小猫和小狗是朋友。', ko: '고양이와 강아지는 친구예요.',
        scene: { bg: 'meadow', a: [['cat', 116, 152, 1.15, 'happy'], ['dog', 200, 152, 1.2, 'joy']], p: [['bush', 62, 156, 1]] } },
      { s: '小猫很小。', ko: '고양이는 작아요.',
        scene: { bg: 'meadow', a: [['cat', 150, 152, 1.15, 'shy']], p: [['flower', 232, 158, 1]] } },
      { s: '小狗很大。', ko: '강아지는 커요.',
        scene: { bg: 'meadow', a: [['dog', 156, 152, 1.3, 'joy']], p: [['tree', 60, 152, 1.05]] } },
      { s: '它们一起玩球。', ko: '둘은 함께 공을 가지고 놀아요.',
        scene: { bg: 'park', a: [['cat', 108, 152, 1.05, 'joy'], ['dog', 202, 152, 1.15, 'laugh']], p: [['ball', 156, 160, 1.1]] } },
      { s: '它们很开心。', ko: '둘은 아주 즐거워요.',
        scene: { bg: 'park', sky: 'dusk', a: [['cat', 116, 152, 1.05, 'joy'], ['dog', 198, 152, 1.15, 'joy']], p: [['bench', 262, 152, 1]] } }
    ]
  });

  book({
    id: 'sb-zh-8', lang: 'zh', stage: 2, cover: '🌧️',
    title: '下雨天', sub: '비 오는 날',
    note: '날씨 · 우산 · 약속 이야기',
    keys: [['xiàyǔ', '비가 오다'], ['sǎn', '우산'], ['lěng', '춥다'], ['hóngsè', '빨간색'], ['míngtiān', '내일']],
    panels: [
      { s: '今天下雨了。', ko: '오늘 비가 와요.',
        scene: { bg: 'rain', a: [['girl', 150, 152, 1.15, 'surprised']], p: [['puddle', 226, 172, 1.2, true]] } },
      { s: '我拿红色的伞。', ko: '나는 빨간 우산을 들어요.',
        scene: { bg: 'rain', a: [['girl', 150, 152, 1.15, 'happy']], p: [['umbrella', 150, 118, 1.2, false]] } },
      { s: '天有点冷。', ko: '날씨가 조금 추워요.',
        scene: { bg: 'rain', a: [['boy', 158, 152, 1.1, 'shy']], p: [['puddle', 90, 172, 1.1, true]] } },
      { s: '我和朋友一起走。', ko: '나는 친구와 함께 걸어요.',
        scene: { bg: 'rain', a: [['girl', 116, 152, 1.05, 'joy'], ['boy', 200, 152, 1.05, 'joy']], p: [['umbrella', 158, 112, 1.3, false]] } },
      { s: '明天会晴吗？', ko: '내일은 맑을까요?',
        scene: { bg: 'rain', sky: 'dusk', a: [['girl', 156, 152, 1.1, 'happy']], p: [['house', 60, 150, 0.9]] } }
    ]
  });

  book({
    id: 'sb-zh-9', lang: 'zh', stage: 3, cover: '🎈',
    title: '我的生日', sub: '내 생일',
    note: '가족 · 친구 · 생일 파티',
    keys: [['shēngrì', '생일'], ['dàngāo', '케이크'], ['lǐwù', '선물'], ['péngyou', '친구'], ['kuàilè', '즐거운']],
    panels: [
      { s: '今天是我的生日。', ko: '오늘은 내 생일이에요.',
        scene: { bg: 'room', a: [['boy', 150, 152, 1.2, 'joy']], p: [['balloon', 84, 118, 1.1, false], ['balloon', 244, 114, 1, false]] } },
      { s: '妈妈做了蛋糕。', ko: '엄마가 케이크를 만들었어요.',
        scene: { bg: 'kitchen', a: [['mom', 186, 152, 1.1, 'happy']], p: [['cake', 150, 152, 1.3]] } },
      { s: '朋友送我礼物。', ko: '친구가 선물을 줬어요.',
        scene: { bg: 'room', a: [['girl', 116, 152, 1.05, 'joy'], ['boy', 190, 152, 1.1, 'joy']], p: [['gift', 246, 158, 1.15]] } },
      { s: '我们一起唱歌。', ko: '우리는 함께 노래해요.',
        scene: { bg: 'room', a: [['boy', 112, 152, 1.05, 'laugh'], ['girl', 176, 152, 1.05, 'joy'], ['mom', 236, 152, 1, 'happy']], p: [['cake', 66, 152, 1.05]] } },
      { s: '我很开心，谢谢大家！', ko: '나는 아주 기뻐요, 모두 고마워요!',
        scene: { bg: 'room', sky: 'dusk', a: [['boy', 150, 152, 1.15, 'joy']], p: [['gift', 232, 158, 1.15], ['balloon', 66, 120, 1, false]] } }
    ]
  });

  /* 단계 이름 */
  const STAGE_NAME = {
    1: '1단계 · 음가동화', 2: '2단계 · 문장동화', 3: '3단계 · 생활동화'
  };
  B.forEach(b => { b.stageName = STAGE_NAME[b.stage]; b.svg = true; });

  D.themeBooks = B;
  D.bookStages = [
    { id: 0, name: '전체', emoji: '📚' },
    { id: 1, name: '1단계 음가동화', emoji: '🔤' },
    { id: 2, name: '2단계 문장동화', emoji: '📖' },
    { id: 3, name: '3단계 생활동화', emoji: '🏡' }
  ];
})();
