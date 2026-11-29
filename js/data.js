/* 글로벌 언어유치원 — 커리큘럼 데이터
   영어 6레벨 84단원 · 일본어 25단원 · 중국어 22단원 */
(function () {
  'use strict';

  const L = [];

  /* ---------------------------------------------------------------- 영어 */
  const en1 = [
    ['a', 'Aa', 'A · 애플', 'apple', '사과', ['ant 개미', 'alligator 악어'], 'A is for apple.', 'A는 사과(apple)의 첫 글자예요.'],
    ['b', 'Bb', 'B · 볼', 'ball', '공', ['bear 곰', 'bird 새'], 'B is for ball. I bounce my ball.', 'B는 공(ball)의 첫 글자예요. 나는 공을 튀겨요.'],
    ['c', 'Cc', 'C · 캣', 'cat', '고양이', ['cake 케이크', 'car 자동차'], 'C is for cat. My cat is cute.', 'C는 고양이(cat)의 첫 글자예요. 우리 고양이는 귀여워요.'],
    ['d', 'Dd', 'D · 독', 'dog', '개', ['duck 오리', 'doll 인형'], 'D is for dog. The dog can run.', 'D는 개(dog)의 첫 글자예요. 그 개는 달릴 수 있어요.'],
    ['e', 'Ee', 'E · 에그', 'egg', '달걀', ['elephant 코끼리', 'elbow 팔꿈치'], 'E is for egg. I have an egg.', 'E는 달걀(egg)의 첫 글자예요. 나는 달걀이 있어요.'],
    ['f', 'Ff', 'F · 피시', 'fish', '물고기', ['frog 개구리', 'flower 꽃'], 'F is for fish. The fish can swim.', 'F는 물고기(fish)의 첫 글자예요. 물고기는 헤엄칠 수 있어요.'],
    ['g', 'Gg', 'G · 고트', 'goat', '염소', ['gum 껌', 'gift 선물'], 'G is for goat. The goat is white.', 'G는 염소(goat)의 첫 글자예요. 염소는 흰색이에요.'],
    ['h', 'Hh', 'H · 햇', 'hat', '모자', ['hand 손', 'house 집'], 'H is for hat. I wear a hat.', 'H는 모자(hat)의 첫 글자예요. 나는 모자를 써요.'],
    ['i', 'Ii', 'I · 인섹트', 'insect', '곤충', ['igloo 얼음집', 'ink 잉크'], 'I is for insect. The insect is small.', 'I는 곤충(insect)의 첫 글자예요. 곤충은 작아요.'],
    ['j', 'Jj', 'J · 잼', 'jam', '잼', ['juice 주스', 'jump 점프'], 'J is for jam. I like jam.', 'J는 잼(jam)의 첫 글자예요. 나는 잼을 좋아해요.'],
    ['k', 'Kk', 'K · 킹', 'king', '왕', ['kite 연', 'key 열쇠'], 'K is for king. The king is kind.', 'K는 왕(king)의 첫 글자예요. 왕은 친절해요.'],
    ['l', 'Ll', 'L · 라이언', 'lion', '사자', ['leaf 잎', 'lemon 레몬'], 'L is for lion. The lion is big.', 'L은 사자(lion)의 첫 글자예요. 사자는 커요.'],
    ['m', 'Mm', 'M · 문', 'moon', '달', ['milk 우유', 'mango 망고'], 'M is for moon. The moon is up.', 'M은 달(moon)의 첫 글자예요. 달이 떠 있어요.'],
    ['n', 'Nn', 'N · 노즈', 'nose', '코', ['nest 둥지', 'nine 아홉'], 'N is for nose. Touch your nose.', 'N은 코(nose)의 첫 글자예요. 코를 만져 보세요.'],
    ['o', 'Oo', 'O · 옥토퍼스', 'octopus', '문어', ['orange 오렌지', 'ox 소'], 'O is for octopus. It has eight legs.', 'O는 문어(octopus)의 첫 글자예요. 다리가 여덟 개예요.'],
    ['p', 'Pp', 'P · 피그', 'pig', '돼지', ['pen 펜', 'panda 판다'], 'P is for pig. The pig is pink.', 'P는 돼지(pig)의 첫 글자예요. 돼지는 분홍색이에요.'],
    ['q', 'Qq', 'Q · 퀸', 'queen', '여왕', ['quilt 이불', 'quick 빠른'], 'Q is for queen. The queen smiles.', 'Q는 여왕(queen)의 첫 글자예요. 여왕이 웃어요.'],
    ['r', 'Rr', 'R · 래빗', 'rabbit', '토끼', ['rain 비', 'red 빨강'], 'R is for rabbit. The rabbit hops.', 'R은 토끼(rabbit)의 첫 글자예요. 토끼가 깡충 뛰어요.'],
    ['s', 'Ss', 'S · 선', 'sun', '해', ['sock 양말', 'star 별'], 'S is for sun. The sun is hot.', 'S는 해(sun)의 첫 글자예요. 해는 뜨거워요.'],
    ['t', 'Tt', 'T · 타이거', 'tiger', '호랑이', ['tree 나무', 'toy 장난감'], 'T is for tiger. The tiger runs fast.', 'T는 호랑이(tiger)의 첫 글자예요. 호랑이는 빨리 달려요.'],
    ['u', 'Uu', 'U · 엄브렐라', 'umbrella', '우산', ['up 위로', 'under 아래에'], 'U is for umbrella. It is raining.', 'U는 우산(umbrella)의 첫 글자예요. 비가 와요.'],
    ['v', 'Vv', 'V · 밴', 'van', '밴', ['violin 바이올린', 'vest 조끼'], 'V is for van. The van is blue.', 'V는 밴(van)의 첫 글자예요. 밴은 파란색이에요.'],
    ['w', 'Ww', 'W · 워터', 'water', '물', ['wolf 늑대', 'window 창문'], 'W is for water. I drink water.', 'W는 물(water)의 첫 글자예요. 나는 물을 마셔요.'],
    ['x', 'Xx', 'X · 폭스', 'fox', '여우', ['box 상자', 'six 여섯'], 'X is in fox. The fox is orange.', 'X는 여우(fox) 안에 있어요. 여우는 주황색이에요.'],
    ['y', 'Yy', 'Y · 옐로', 'yellow', '노랑', ['yo-yo 요요', 'yes 그래'], 'Y is for yellow. The sun is yellow.', 'Y는 노랑(yellow)의 첫 글자예요. 해는 노란색이에요.'],
    ['z', 'Zz', 'Z · 지브라', 'zebra', '얼룩말', ['zoo 동물원', 'zip 지퍼'], 'Z is for zebra. The zebra runs.', 'Z는 얼룩말(zebra)의 첫 글자예요. 얼룩말이 달려요.']
  ].map(u => ({ id: 'en1-' + u[0], sec: 'L1', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));

  /* Level 1: 글자마다 세 번째 낱말을 더해 초등반 '핵심 낱말 4개'를 채운다 */
  const EN1_EXTRA = {
    a: 'arm 팔', b: 'bus 버스', c: 'cow 소', d: 'desk 책상', e: 'ear 귀',
    f: 'fox 여우', g: 'girl 소녀', h: 'hen 암탉', i: 'ice 얼음', j: 'jar 항아리',
    k: 'kid 아이', l: 'leg 다리', m: 'map 지도', n: 'nut 견과', o: 'owl 올빼미',
    p: 'pot 냄비', q: 'quiet 조용한', r: 'rat 쥐', s: 'snake 뱀', t: 'ten 열',
    u: 'uncle 삼촌', v: 'vet 수의사', w: 'wagon 수레', x: 'x-ray 엑스레이', y: 'yarn 실', z: 'zero 영'
  };
  en1.forEach(u => {
    const w = EN1_EXTRA[u.id.slice(4)];
    if (w && u.extras.indexOf(w) < 0) u.extras.push(w);
  });

  const en2 = [
    ['at', '-at', '-at · 캣 패밀리', 'cat', '고양이', ['bat 박쥐', 'hat 모자', 'mat 매트'], 'A cat sat on a mat.', '고양이가 매트 위에 앉았어요.'],
    ['an', '-an', '-an · 팬 패밀리', 'can', '할 수 있다', ['man 남자', 'fan 부채', 'pan 냄비'], 'I can see a fan.', '나는 부채를 볼 수 있어요.'],
    ['ap', '-ap', '-ap · 캡 패밀리', 'cap', '모자', ['map 지도', 'nap 낮잠', 'lap 무릎'], 'The cap is on the map.', '모자가 지도 위에 있어요.'],
    ['en', '-en', '-en · 펜 패밀리', 'pen', '펜', ['hen 암탉', 'ten 열', 'den 굴'], 'I have a red pen.', '나는 빨간 펜이 있어요.'],
    ['et', '-et', '-et · 넷 패밀리', 'net', '그물', ['pet 반려동물', 'wet 젖은', 'jet 제트기'], 'My pet is wet.', '내 반려동물이 젖었어요.'],
    ['ig', '-ig', '-ig · 피그 패밀리', 'pig', '돼지', ['big 큰', 'dig 파다', 'wig 가발'], 'The pig is big.', '돼지가 커요.'],
    ['in', '-in', '-in · 핀 패밀리', 'pin', '핀', ['fin 지느러미', 'win 이기다', 'bin 쓰레기통'], 'I can win this game.', '나는 이 게임에서 이길 수 있어요.'],
    ['ip', '-ip', '-ip · 립 패밀리', 'lip', '입술', ['zip 지퍼', 'tip 끝', 'sip 홀짝이다'], 'The zip is on my bag.', '지퍼가 내 가방에 있어요.'],
    ['ot', '-ot', '-ot · 팟 패밀리', 'pot', '냄비', ['hot 뜨거운', 'dot 점', 'cot 작은 침대'], 'The pot is hot.', '냄비가 뜨거워요.'],
    ['og', '-og', '-og · 독 패밀리', 'dog', '개', ['log 통나무', 'fog 안개', 'jog 가볍게 달리다'], 'The dog can run.', '개가 달릴 수 있어요.'],
    ['op', '-op', '-op · 맙 패밀리', 'mop', '대걸레', ['top 꼭대기', 'hop 깡충 뛰다', 'pop 톡 터지다'], 'I hop with my dog.', '나는 개와 깡충 뛰어요.'],
    ['un', '-un', '-un · 선 패밀리', 'sun', '해', ['run 달리다', 'fun 재미', 'bun 빵'], 'Run in the sun!', '해 아래서 달려요!'],
    ['ug', '-ug', '-ug · 벅 패밀리', 'bug', '벌레', ['mug 컵', 'hug 안아주기', 'rug 카펫'], 'Give me a big hug.', '나를 꼭 안아줘요.'],
    ['ut', '-ut', '-ut · 컷 패밀리', 'cut', '자르다', ['nut 견과', 'hut 오두막', 'but 그러나'], 'Cut the nut, please.', '견과를 잘라 주세요.'],
    ['aei', 'a·e·i', '단모음 1 · a e i', 'cat', '고양이', ['hen 암탉', 'pig 돼지'], 'Cat, hen, pig. They are friends.', '고양이, 암탉, 돼지. 셋은 친구예요.'],
    ['ou', 'o·u', '단모음 2 · o u', 'dog', '개', ['sun 해', 'box 상자'], 'Dog and sun. The dog likes the sun.', '개와 해. 개는 해를 좋아해요.']
  ].map(u => ({ id: 'en2-' + u[0], sec: 'L2', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));

  const en3 = [
    ['sh', 'sh', 'sh · 쉬', 'ship', '배', ['shop 가게', 'fish 물고기', 'shoe 신발'], 'The ship is on the sea.', '배가 바다 위에 있어요.'],
    ['ch', 'ch', 'ch · 취', 'chair', '의자', ['cheese 치즈', 'lunch 점심', 'chin 턱'], 'I sit on a chair.', '나는 의자에 앉아요.'],
    ['th', 'th', 'th · 쓰', 'three', '셋', ['mother 엄마', 'bath 목욕', 'thumb 엄지'], 'Three cats are here.', '고양이 세 마리가 여기 있어요.'],
    ['wh', 'wh', 'wh · 워', 'whale', '고래', ['wheel 바퀴', 'white 흰색', 'why 왜'], 'The whale is white.', '고래는 흰색이에요.'],
    ['ckng', 'ck·ng', 'ck · ng', 'duck', '오리', ['king 왕', 'ring 반지', 'sock 양말'], 'The duck can swim fast.', '오리는 빨리 헤엄칠 수 있어요.'],
    ['ae', 'a_e', '장모음 a_e', 'cake', '케이크', ['name 이름', 'game 게임', 'gate 문'], 'I like cake.', '나는 케이크를 좋아해요.'],
    ['ie', 'i_e', '장모음 i_e', 'bike', '자전거', ['kite 연', 'time 시간', 'nine 아홉'], 'I ride my bike.', '나는 내 자전거를 타요.'],
    ['oe', 'o_e', '장모음 o_e', 'bone', '뼈', ['home 집', 'nose 코', 'rose 장미'], 'The dog has a bone.', '개가 뼈를 가지고 있어요.'],
    ['ue', 'u_e', '장모음 u_e', 'cube', '정육면체', ['cute 귀여운', 'tube 튜브', 'mule 노새'], 'A cube has six sides.', '정육면체는 면이 여섯 개예요.'],
    ['eeea', 'ee·ea', 'ee · ea', 'tree', '나무', ['sea 바다', 'green 초록', 'sleep 잠'], 'The tree is green.', '나무는 초록색이에요.'],
    ['oo', 'oo', 'oo · 우', 'moon', '달', ['book 책', 'food 음식', 'pool 수영장'], 'The moon is up.', '달이 떠 있어요.'],
    ['ar', 'ar', 'ar · 아', 'star', '별', ['car 자동차', 'park 공원', 'farm 농장'], 'I see a star.', '나는 별을 봐요.']
  ].map(u => ({ id: 'en3-' + u[0], sec: 'L3', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));

  const en4 = [
    ['i', 'I', '사이트워드 · I', 'I am happy.', '나는 행복해요.', ['my 나의', 'me 나를'], 'I am happy.', '나는 행복해요.'],
    ['you', 'you', '사이트워드 · you', 'You are my friend.', '너는 내 친구예요.', ['your 너의', 'we 우리'], 'You are my friend.', '너는 내 친구예요.'],
    ['we', 'we', '사이트워드 · we', 'We go to school.', '우리는 학교에 가요.', ['us 우리를', 'they 그들'], 'We go to school.', '우리는 학교에 가요.'],
    ['they', 'they', '사이트워드 · they', 'They play in the park.', '그들은 공원에서 놀아요.', ['them 그들을', 'he 그'], 'They play in the park.', '그들은 공원에서 놀아요.'],
    ['like', 'like', '사이트워드 · like', 'I like apples.', '나는 사과를 좋아해요.', ['love 사랑해요', 'want 원해요'], 'I like apples.', '나는 사과를 좋아해요.'],
    ['have', 'have', '사이트워드 · have', 'I have a dog.', '나는 개가 있어요.', ['has 가지고 있다', 'give 주다'], 'I have a dog.', '나는 개가 있어요.'],
    ['see', 'see', '사이트워드 · see', 'I see a bird.', '나는 새를 봐요.', ['look 봐요', 'watch 지켜봐요'], 'I see a bird.', '나는 새를 봐요.'],
    ['go', 'go', '사이트워드 · go', 'Let us go home.', '집에 가요.', ['come 와요', 'stop 멈춰요'], 'Let us go home.', '집에 가요.'],
    ['the', 'the', '사이트워드 · the', 'The cat is black.', '그 고양이는 검은색이에요.', ['a 하나의', 'an 하나의'], 'The cat is black.', '그 고양이는 검은색이에요.'],
    ['isare', 'is·are', '사이트워드 · is are', 'This is my mom. They are cats.', '이분은 우리 엄마예요. 저것들은 고양이예요.', ['am 이에요', 'be 이다'], 'This is my mom. They are cats.', '이분은 우리 엄마예요. 저것들은 고양이예요.'],
    ['and', 'and', '사이트워드 · and', 'I like milk and bread.', '나는 우유와 빵을 좋아해요.', ['or 또는', 'but 그러나'], 'I like milk and bread.', '나는 우유와 빵을 좋아해요.'],
    ['story1', '📖', '짧은 동화 · The Red Hen', 'The hen finds a seed.', '암탉이 씨앗을 찾았어요.', ['hen 암탉', 'seed 씨앗', 'help 도와주기'], 'The hen finds a seed. She asks for help. Nobody helps, so she eats it.', '암탉이 씨앗을 찾았어요. 도와줄 사람을 물었지만 아무도 돕지 않았어요. 그래서 혼자 먹었어요.']
  ].map(u => ({ id: 'en4-' + u[0], sec: 'L4', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));

  const en5 = [
    ['name', 'My name is …', '생활 문형 · 이름', 'My name is Arin.', '내 이름은 아린이에요.', ['Nice to meet you. 만나서 반가워요'], 'My name is Arin. Nice to meet you.', '내 이름은 아린이에요. 만나서 반가워요.'],
    ['like5', 'I like …', '생활 문형 · 좋아하는 것', 'I like pizza.', '나는 피자를 좋아해요.', ['Do you like pizza? 피자 좋아해?'], 'I like pizza. Do you like pizza?', '나는 피자를 좋아해요. 너도 피자 좋아해?'],
    ['this5', 'This is …', '생활 문형 · 이것은', 'This is my toy.', '이것은 내 장난감이에요.', ['It is a robot. 로봇이에요.'], 'This is my toy. It is a robot.', '이것은 내 장난감이에요. 로봇이에요.'],
    ['can5', 'I can …', '생활 문형 · 할 수 있어요', 'I can jump.', '나는 점프할 수 있어요.', ['Can you jump? 점프할 수 있어?'], 'I can jump. Can you jump?', '나는 점프할 수 있어요. 너도 할 수 있어?'],
    ['how', 'How are you?', '생활 문형 · 안부', 'How are you?', '어떻게 지내?', ['I am fine, thank you. 잘 지내, 고마워.'], 'How are you? I am fine, thank you.', '어떻게 지내? 잘 지내, 고마워.'],
    ['where', 'Where is …?', '생활 문형 · 어디에', 'Where is my cat?', '내 고양이가 어디 있지?', ['in 안에', 'under 아래에'], 'Where is my cat? It is under the bed.', '내 고양이가 어디 있지? 침대 아래에 있어요.'],
    ['canihave', 'Can I have …?', '생활 문형 · 부탁하기', 'Can I have water, please?', '물 좀 주시겠어요?', ['Here you are. 여기 있어요.'], 'Can I have water, please? Here you are.', '물 좀 주시겠어요? 여기 있어요.'],
    ['want', 'I want to …', '생활 문형 · 하고 싶어요', 'I want to play.', '나는 놀고 싶어요.', ['Let us play! 같이 놀자!'], 'I want to play with you.', '나는 너와 놀고 싶어요.'],
    ['show', 'Show & Tell', '생활 문형 · 쇼앤텔', 'This is my favorite toy.', '이것은 내가 가장 좋아하는 장난감이에요.', ['favorite 가장 좋아하는', 'because 왜냐하면'], 'This is my favorite toy. I like it because it is soft.', '이것은 내가 가장 좋아하는 장난감이에요. 폭신해서 좋아해요.'],
    ['num', '1 – 20', '숫자와 색깔', 'I have ten red apples.', '나는 빨간 사과 열 개가 있어요.', ['one 하나', 'twenty 스물'], 'I have ten red apples. One, two, three!', '나는 빨간 사과 열 개가 있어요. 하나, 둘, 셋!']
  ].map(u => ({ id: 'en5-' + u[0], sec: 'L5', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));

  const en6 = [
    ['plural', 'cats · dogs', '문법 · 복수 -s', 'Two cats and three dogs.', '고양이 두 마리와 개 세 마리.', ['cat 고양이 한 마리', 'dog 개 한 마리'], 'Two cats and three dogs are in the yard.', '고양이 두 마리와 개 세 마리가 마당에 있어요.'],
    ['aan', 'a · an', '문법 · a와 an', 'I have an apple and a book.', '나는 사과 하나와 책 한 권이 있어요.', ['a book 책 한 권', 'an egg 달걀 하나'], 'I have an apple and a book.', '나는 사과 하나와 책 한 권이 있어요.'],
    ['be', 'am · is · are', '문법 · be동사', 'I am happy. She is kind.', '나는 행복해요. 그녀는 친절해요.', ['They are friends. 그들은 친구예요.'], 'I am happy. She is kind. They are friends.', '나는 행복해요. 그녀는 친절해요. 그들은 친구예요.'],
    ['present', 'play · plays', '문법 · 현재형', 'He plays soccer.', '그는 축구를 해요.', ['I play. 나는 해요', 'She reads. 그녀는 읽어요'], 'I play soccer. He plays soccer.', '나는 축구를 해요. 그는 축구를 해요.'],
    ['cancant', 'can · cannot', '문법 · can과 cannot', 'I can swim, but I cannot fly.', '나는 수영할 수 있지만 날 수는 없어요.', ['can 할 수 있다', 'cannot 할 수 없다'], 'I can swim, but I cannot fly.', '나는 수영할 수 있지만 날 수는 없어요.'],
    ['prep', 'in · on · under', '문법 · 위치 말', 'The cat is on the box.', '고양이가 상자 위에 있어요.', ['in 안에', 'under 아래에'], 'The cat is on the box. The dog is under the table.', '고양이는 상자 위에 있어요. 개는 탁자 아래에 있어요.'],
    ['thisthat', 'this · that', '문법 · this와 that', 'This is a pen. That is a star.', '이것은 펜이에요. 저것은 별이에요.', ['this 이것', 'that 저것'], 'This is a pen. That is a star.', '이것은 펜이에요. 저것은 별이에요.'],
    ['read1', '📖', '짧은 독해 · Tom’s Day', 'Tom has a red ball.', '톰은 빨간 공이 있어요.', ['park 공원', 'happy 행복한'], 'Tom has a red ball. He plays with it in the park. His dog runs after the ball. Tom is happy.', '톰은 빨간 공이 있어요. 공원에서 공을 가지고 놀아요. 그의 개가 공을 쫓아 달려요. 톰은 행복해요.']
  ].map(u => ({ id: 'en6-' + u[0], sec: 'en6', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7] }));
  // sec 이름 통일 (L1~L6)
  en6.forEach(u => { u.sec = 'L6'; });

  L.push({
    key: 'en', flag: '🇺🇸', name: '영어', sub: 'English', speech: 'en-US',
    theme: { accent: '#FF7C66', ink: '#203A5B', soft: '#FFE8E2', chip: '#FFF1ED' },
    sections: [
      { id: 'L1', name: 'Level 1 · 알파벳 음가', hint: 'A~Z 26단원 · 글자와 소리' },
      { id: 'L2', name: 'Level 2 · 단모음 & CVC', hint: '짧은 모음으로 단어 만들기 16단원' },
      { id: 'L3', name: 'Level 3 · 이중자음 & 장모음', hint: 'sh ch th · cake bike 12단원' },
      { id: 'L4', name: 'Level 4 · 사이트워드 & 짧은 동화', hint: '자주 쓰는 말과 문장 12단원' },
      { id: 'L5', name: 'Level 5 · 생활 문형 & Show and Tell', hint: '학교에서 쓰는 말 10단원' },
      { id: 'L6', name: 'Level 6 · 기초 문법 & 독해', hint: '문법과 짧은 지문 8단원' }
    ],
    units: en1.concat(en2, en3, en4, en5, en6)
  });

  /* -------------------------------------------------------------- 일본어 */
  const ja = [];
  const kanaRows = [
    ['a', 'あ', 'あ行 · 모음', 'あめ', '비', ['あめ 비', 'いぬ 개', 'うみ 바다', 'えき 역', 'おにぎり 주먹밥'], 'あめが ふります。', '비가 내려요.', ['あ', 'い', 'う', 'え', 'お']],
    ['ka', 'か', 'か行', 'かさ', '우산', ['かさ 우산', 'き 나무', 'くるま 자동차', 'けむり 연기', 'こえ 목소리'], 'かさを さします。', '우산을 써요.', ['か', 'き', 'く', 'け', 'こ']],
    ['sa', 'さ', 'さ行', 'さくら', '벚꽃', ['さくら 벚꽃', 'しお 소금', 'すし 초밥', 'せかい 세계', 'そら 하늘'], 'さくらが さきます。', '벚꽃이 피어요.', ['さ', 'し', 'す', 'せ', 'そ']],
    ['ta', 'た', 'た行', 'たまご', '달걀', ['たまご 달걀', 'ちず 지도', 'つき 달', 'て 손', 'とり 새'], 'たまごを たべます。', '달걀을 먹어요.', ['た', 'ち', 'つ', 'て', 'と']],
    ['na', 'な', 'な行', 'なつ', '여름', ['なつ 여름', 'にく 고기', 'ぬの 천', 'ねこ 고양이', 'のり 김'], 'なつは あついです。', '여름은 더워요.', ['な', 'に', 'ぬ', 'ね', 'の']],
    ['ha', 'は', 'は行', 'はな', '꽃', ['はな 꽃', 'ひと 사람', 'ふね 배', 'へび 뱀', 'ほし 별'], 'はなが きれいです。', '꽃이 예뻐요.', ['は', 'ひ', 'ふ', 'へ', 'ほ']],
    ['ma', 'ま', 'ま行', 'まど', '창문', ['まど 창문', 'みず 물', 'むし 벌레', 'め 눈', 'もり 숲'], 'まどを あけます。', '창문을 열어요.', ['ま', 'み', 'む', 'め', 'も']],
    ['ya', 'や', 'や行', 'やま', '산', ['やま 산', 'ゆき 눈(雪)', 'よる 밤'], 'やまが たかいです。', '산이 높아요.', ['や', 'ゆ', 'よ', 'わ']],
    ['ra', 'ら', 'ら行', 'らいおん', '사자', ['らいおん 사자', 'りんご 사과', 'るす 부재중', 'れい 인사', 'ろく 여섯'], 'らいおんは つよいです。', '사자는 힘이 세요.', ['ら', 'り', 'る', 'れ', 'ろ']],
    ['wa', 'わ', 'わ行 · ん', 'わに', '악어', ['わに 악어', 'を 조사', 'ほん 책'], 'わにが います。', '악어가 있어요.', ['わ', 'を', 'ん', 'は']]
  ];
  kanaRows.forEach(r => ja.push({
    id: 'ja-' + r[0], sec: 'kana', glyph: r[1], title: r[2], word: r[3], wordKo: r[4],
    extras: r[5], sent: r[6], sentKo: r[7],
    q: { options: r[8], answer: r[1], audio: r[3] }
  }));

  const jaDaku = [
    ['ga', 'が', 'が行 · 탁음', 'がっこう', '학교', ['がっこう 학교', 'ぎゅうにゅう 우유', 'げんき 건강', 'ごはん 밥'], 'がっこうへ いきます。', '학교에 가요.', ['が', 'ざ', 'だ', 'ば']],
    ['za', 'ざ', 'ざ行 · 탁음', 'ざっし', '잡지', ['ざっし 잡지', 'じかん 시간', 'ずぼん 바지', 'ぞう 코끼리'], 'ざっしを よみます。', '잡지를 읽어요.', ['が', 'ざ', 'だ', 'ぱ']],
    ['da', 'だ', 'だ行 · 탁음', 'だんご', '경단', ['だんご 경단', 'でんしゃ 전철', 'どうぶつ 동물', 'どりょく 노력'], 'でんしゃに のります。', '전철을 타요.', ['が', 'ざ', 'だ', 'ば']],
    ['bapa', 'ば', 'ば·ぱ行 · 탁음', 'ばなな', '바나나', ['ばなな 바나나', 'ぱん 빵', 'ぼうし 모자', 'ぺん 펜'], 'ばななを たべます。', '바나나를 먹어요.', ['ば', 'ぱ', 'だ', 'ざ']],
    ['kya', 'きゃ', '요음', 'きょう', '오늘', ['きょう 오늘', 'しゃしん 사진', 'ぎゅうにゅう 우유', 'りょこう 여행'], 'きょうは いい てんきです。', '오늘은 날씨가 좋아요.', ['きゃ', 'しゃ', 'ぎゅ', 'りょ']]
  ];
  jaDaku.forEach(r => ja.push({
    id: 'ja-' + r[0], sec: 'daku', glyph: r[1], title: r[2], word: r[3], wordKo: r[4],
    extras: r[5], sent: r[6], sentKo: r[7],
    q: { options: r[8], answer: r[1], audio: r[3] }
  }));

  const jaTalk = [
    ['g1', 'あいさつ · 아침', 'おはよう', '좋은 아침', ['おはよう 좋은 아침', 'こんにちは 안녕(낮)', 'こんばんは 안녕(밤)'], 'おはよう！ おかあさん。', '좋은 아침! 엄마.'],
    ['g2', 'ありがとう', 'ありがとう', '고마워', ['ありがとう 고마워', 'どういたしまして 천만에요'], 'ありがとう！', '고마워!'],
    ['g3', 'さようなら', 'さようなら', '잘 가', ['さようなら 잘 가', 'また あした 내일 봐'], 'また あした！', '내일 봐!'],
    ['g4', 'すうじ 1–10', 'いち に さん', '하나 둘 셋', ['いち 하나', 'に 둘', 'さん 셋', 'じゅう 열'], 'いち、に、さん、し、ご。', '하나, 둘, 셋, 넷, 다섯.'],
    ['g5', 'じこしょうかい', 'わたしは アリンです', '나는 아린이에요', ['よろしく おねがいします 잘 부탁해요'], 'わたしは アリンです。よろしく おねがいします。', '나는 아린이에요. 잘 부탁해요.'],
    ['g6', 'かぞく', 'かぞく', '가족', ['おかあさん 엄마', 'おとうさん 아빠', 'おにいさん 형', 'いもうと 여동생'], 'これは わたしの かぞくです。', '이것은 우리 가족이에요.'],
    ['g7', 'いろ', 'あか', '빨강', ['あか 빨강', 'あお 파랑', 'きいろ 노랑', 'みどり 초록'], 'りんごは あかいです。', '사과는 빨간색이에요.'],
    ['g8', 'たべもの', 'ごはん', '밥', ['みず 물', 'りんご 사과', 'パン 빵', 'おいしい 맛있어요'], 'これは おいしいです！', '이건 맛있어요!'],
    ['g9', 'でんしゃ · えき', 'えきは どこですか', '역이 어디예요?', ['きっぷを ください 표 주세요', 'でんしゃ 전철'], 'えきは どこですか。', '역이 어디예요?'],
    ['g10', 'かいもの', 'いくらですか', '얼마예요?', ['これを ください 이거 주세요'], 'これを ください。', '이거 주세요.']
  ];
  jaTalk.forEach(r => ja.push({
    id: 'ja-' + r[0], sec: 'talk', glyph: r[2], title: r[1], word: r[2], wordKo: r[3],
    extras: r[4], sent: r[5], sentKo: r[6]
  }));

  L.push({
    key: 'ja', flag: '🇯🇵', name: '일본어', sub: 'にほんご', speech: 'ja-JP',
    theme: { accent: '#F095AE', ink: '#3B3B7A', soft: '#FCE6EE', chip: '#FDF0F4' },
    sections: [
      { id: 'kana', name: '히라가나 46자', hint: '행별 10단원 · 글자와 낱말' },
      { id: 'daku', name: '탁음 · 요음', hint: 'が ざ だ ば ぱ · きゃ 5단원' },
      { id: 'talk', name: '인사 · 숫자 · 여행 회화', hint: '바로 써먹는 말 10단원' }
    ],
    units: ja
  });

  /* -------------------------------------------------------------- 중국어 */
  const zh = [];
  zh.push({
    id: 'zh-tone', sec: 'tone', glyph: 'mā má mǎ mà', title: '4성 성조 · 엄마 말',
    word: 'mā', wordKo: '엄마(妈)', extras: ['mā 妈 엄마', 'má 麻 삼베', 'mǎ 马 말', 'mà 骂 꾸짖다'],
    sent: 'māma mà mǎ.', sentKo: '엄마가 말을 꾸짖어요. (같은 소리, 다른 성조!)',
    toneDemo: [
      { py: 'mā', ch: '妈', ko: '엄마', n: 1, path: '높게 평평하게' },
      { py: 'má', ch: '麻', ko: '삼베', n: 2, path: '올라가며' },
      { py: 'mǎ', ch: '马', ko: '말', n: 3, path: '내려갔다 올라오며' },
      { py: 'mà', ch: '骂', ko: '꾸짖다', n: 4, path: '뚝 떨어지며' }
    ]
  });

  const zhPy = [
    ['bpmf', 'b p m f', '성모 · b p m f', 'bā', '여덟(八)', ['bā 八 여덟', 'pí 皮 껍질', 'māo 猫 고양이', 'fēi 飞 날다'], '妈妈买八。', '엄마가 여덟 개를 사요.'],
    ['dtnl', 'd t n l', '성모 · d t n l', 'dà', '크다(大)', ['dà 大 크다', 'tù 兔 토끼', 'nǐ 你 너', 'lè 乐 즐겁다'], '兔子大。', '토끼가 커요.'],
    ['gkh', 'g k h', '성모 · g k h', 'gǒu', '개(狗)', ['gǒu 狗 개', 'kāi 开 열다', 'hǎo 好 좋다'], '小狗很可爱。', '강아지가 아주 귀여워요.'],
    ['jqx', 'j q x', '성모 · j q x', 'jiā', '집(家)', ['jiā 家 집', 'qī 七 일곱', 'xiè 谢 고맙다'], '这是我的家。', '여기는 우리 집이에요.'],
    ['zhchshr', 'zh ch sh r', '성모 · zh ch sh r', 'chī', '먹다(吃)', ['zhǐ 纸 종이', 'chī 吃 먹다', 'shū 书 책', 'rì 日 날'], '我吃米饭。', '나는 밥을 먹어요.'],
    ['zcs', 'z c s', '성모 · z c s', 'sān', '셋(三)', ['zǎo 早 아침', 'cài 菜 채소', 'sān 三 셋'], '我吃菜。', '나는 채소를 먹어요.'],
    ['single', 'a o e i u ü', '단운모 · a o e i u ü', 'wǔ', '다섯(五)', ['a 啊 아', 'wǒ 我 나', 'é 鹅 거위', 'yī 一 하나', 'wǔ 五 다섯', 'yú 鱼 물고기'], '我有五条鱼。', '나는 물고기 다섯 마리가 있어요.'],
    ['diph', 'ai ei ao ou', '복운모 · ai ei ao ou', 'ài', '사랑(爱)', ['ài 爱 사랑', 'mèi 妹 여동생', 'hǎo 好 좋다', 'gǒu 狗 개'], '我爱你。', '나는 너를 사랑해요.'],
    ['nasal', 'an en ang eng', '비음 · an en ang eng', 'kàn', '보다(看)', ['kàn 看 보다', 'mén 门 문', 'táng 糖 사탕', 'fēng 风 바람'], '妈妈看我。', '엄마가 나를 봐요.'],
    ['iuu', 'ia iu uan üe', '운모 조합 · ia iu uan üe', 'liù', '여섯(六)', ['jiā 家 집', 'liù 六 여섯', 'shuǐ 水 물', 'yuè 月 달'], '我喝水。', '나는 물을 마셔요.'],
    ['sandhi', 'nǐ hǎo → ní hǎo', '성조 변화 · 3성+3성', 'nǐ hǎo', '안녕', ['nǐ 你 너', 'hǎo 好 좋다', '3성+3성 → 앞이 2성으로'], '你好，妈妈！', '안녕, 엄마!']
  ];
  zhPy.forEach(r => zh.push({
    id: 'zh-' + r[0], sec: 'pinyin', glyph: r[1], title: r[2], word: r[3], wordKo: r[4],
    extras: r[5], sent: r[6], sentKo: r[7]
  }));

  const zhTalk = [
    ['t1', '你好 · 인사', 'nǐ hǎo', '안녕', ['nǐ hǎo ma 你好吗 잘 지내?', 'hěn hǎo 很好 아주 좋아'], '你好！你好吗？', '안녕! 잘 지내?'],
    ['t2', '谢谢 · 고마워', 'xièxie', '고마워', ['bú kèqi 不客气 천만에요'], '谢谢你！', '고마워!'],
    ['t3', '再见 · 잘 가', 'zàijiàn', '잘 가', ['míngtiān jiàn 明天见 내일 봐'], '再见，老师！', '안녕히 계세요, 선생님!'],
    ['t4', '숫자 1–10', 'yī èr sān', '하나 둘 셋', ['sì 四 넷', 'wǔ 五 다섯', 'shí 十 열'], '一二三，四五六七八九十。', '하나 둘 셋, 넷 다섯 여섯 일곱 여덟 아홉 열.'],
    ['t5', '이름 · 자기소개', 'wǒ jiào Ālín', '내 이름은 아린', ['nǐ jiào shénme míngzi 你叫什么名字 이름이 뭐야?'], '我叫阿林。你叫什么名字？', '내 이름은 아린이야. 이름이 뭐야?'],
    ['t6', '家人 · 가족', 'māma', '엄마', ['bàba 爸爸 아빠', 'gēge 哥哥 형', 'jiějie 姐姐 누나'], '这是我的妈妈。', '이분은 우리 엄마예요.'],
    ['t7', '颜色 · 색깔', 'hóngsè', '빨간색', ['lánsè 蓝色 파란색', 'huángsè 黄色 노란색', 'lǜsè 绿色 초록색'], '苹果是红色的。', '사과는 빨간색이에요.'],
    ['t8', '食物 · 음식', 'mǐfàn', '밥', ['píngguǒ 苹果 사과', 'miàntiáo 面条 국수', 'hǎochī 好吃 맛있다'], '米饭很好吃。', '밥이 아주 맛있어요.'],
    ['t9', '购物 · 쇼핑', 'duōshao qián', '얼마예요?', ['wǒ yào zhège 我要这个 이거 주세요'], '多少钱？我要这个。', '얼마예요? 이거 주세요.'],
    ['t10', '我爱你 · 잘 자', 'wǒ ài nǐ', '사랑해', ['wǎn ān 晚安 잘 자'], '我爱你，晚安！', '사랑해, 잘 자!']
  ];
  zhTalk.forEach(r => zh.push({
    id: 'zh-' + r[0], sec: 'talk', glyph: r[2], title: r[1], word: r[2], wordKo: r[3],
    extras: r[4], sent: r[5], sentKo: r[6]
  }));

  L.push({
    key: 'zh', flag: '🇨🇳', name: '중국어', sub: '中文', speech: 'zh-CN',
    theme: { accent: '#DE4A3C', ink: '#7A5115', soft: '#FBE3DC', chip: '#FDF2EE' },
    sections: [
      { id: 'tone', name: '4성 성조와 병음', hint: '성조 체험 1 + 성모·운모 11단원' },
      { id: 'talk', name: '기초 인사 · 숫자 · 생활 회화', hint: '바로 쓰는 말 10단원' }
    ],
    units: zh
  });
  // 중국어 병음 11단원은 '성조와 병음' 섹션에 함께 묶는다
  zh.forEach(u => { if (u.sec === 'pinyin') u.sec = 'tone'; });

  /* ================================================================
     선생님 · 교실 메타 (나라별 원어민 선생님 — 캐릭터는 앱에서 SVG로 그림)
  ================================================================ */
  const TEACHERS = {
    en: {
      id: 'en', name: 'Teacher Lily', ko: '릴리 선생님', flag: '🇺🇸',
      room: '영어관', roomSub: 'English Room',
      hello: 'Good morning, friend! How are you today?',
      helloKo: '좋은 아침이야, 친구! 오늘 기분이 어때?',
      praise: 'Wonderful job! You did it!',
      cheer: 'Good try! Let us try once more!',
      bye: 'See you tomorrow! Bye-bye!',
      accent: '#E07A39', soft: '#FFF1E2'
    },
    ja: {
      id: 'ja', name: 'はな先生', ko: '하나 선생님', flag: '🇯🇵',
      room: '일본어관', roomSub: 'にほんごの きょうしつ',
      hello: 'おはよう！ きょうは どんな きもち？',
      helloKo: '좋은 아침! 오늘은 어떤 기분이야?',
      praise: 'よく できました！ はなまる です！',
      cheer: 'おしい！ もう いちど やってみよう！',
      bye: 'また あした！ さようなら！',
      accent: '#D96F8C', soft: '#FDEEF3'
    },
    zh: {
      id: 'zh', name: '林老师', ko: '린 선생님', flag: '🇨🇳',
      room: '중국어관', roomSub: '中文教室',
      hello: '早上好！ 你今天心情怎么样？',
      helloKo: '좋은 아침! 오늘 기분이 어때요?',
      praise: '太棒了！ 你做到了！',
      cheer: '没关系，再试一次吧！',
      bye: '明天见！ 再见！',
      accent: '#C8503F', soft: '#FBEAE5'
    }
  };

  /* ------------------------------------------------ 1교시 아침 인사 카드 */
  const MORNING = {
    en: {
      weather: [
        { emoji: '☀️', text: "It's sunny!", kr: '맑아요' },
        { emoji: '☁️', text: "It's cloudy.", kr: '흐려요' },
        { emoji: '🌧️', text: "It's rainy.", kr: '비가 와요' },
        { emoji: '❄️', text: "It's snowy.", kr: '눈이 와요' }
      ],
      mood: [
        { emoji: '😊', text: "I'm happy!", kr: '행복해요' },
        { emoji: '🤩', text: "I'm excited!", kr: '신나요' },
        { emoji: '😴', text: "I'm sleepy...", kr: '졸려요' },
        { emoji: '🍽️', text: "I'm hungry!", kr: '배고파요' }
      ]
    },
    ja: {
      weather: [
        { emoji: '☀️', text: 'はれです。', kr: '맑아요' },
        { emoji: '☁️', text: 'くもりです。', kr: '흐려요' },
        { emoji: '🌧️', text: 'あめです。', kr: '비가 와요' },
        { emoji: '❄️', text: 'ゆきです。', kr: '눈이 와요' }
      ],
      mood: [
        { emoji: '😊', text: 'うれしいです。', kr: '기뻐요' },
        { emoji: '🤩', text: 'わくわくします！', kr: '두근두근해요' },
        { emoji: '😴', text: 'ねむいです…', kr: '졸려요' },
        { emoji: '🍽️', text: 'おなかが すきました。', kr: '배고파요' }
      ]
    },
    zh: {
      weather: [
        { emoji: '☀️', text: '今天是晴天。', kr: '오늘은 맑아요' },
        { emoji: '☁️', text: '今天是阴天。', kr: '오늘은 흐려요' },
        { emoji: '🌧️', text: '今天下雨。', kr: '오늘 비가 와요' },
        { emoji: '❄️', text: '今天下雪。', kr: '오늘 눈이 와요' }
      ],
      mood: [
        { emoji: '😊', text: '我很开心。', kr: '나는 행복해요' },
        { emoji: '🤩', text: '我很兴奋！', kr: '나는 신나요' },
        { emoji: '😴', text: '我有点困……', kr: '나는 좀 졸려요' },
        { emoji: '🍽️', text: '我饿了。', kr: '나는 배고파요' }
      ]
    }
  };

  /* ------------------------------------------------ 급식실 간식 메뉴 */
  const SNACKS = [
    { id: 'milk', emoji: '🥛', kr: '우유',
      en: 'Can I have milk, please?', ja: 'ぎゅうにゅうを ください。', zh: '我要牛奶。' },
    { id: 'apple', emoji: '🍎', kr: '사과',
      en: 'Can I have an apple, please?', ja: 'りんごを ください。', zh: '我要苹果。' },
    { id: 'cookie', emoji: '🍪', kr: '쿠키',
      en: 'Can I have a cookie, please?', ja: 'クッキーを ください。', zh: '我要饼干。' },
    { id: 'onigiri', emoji: '🍙', kr: '주먹밥',
      en: 'Can I have a rice ball, please?', ja: 'おにぎりを ください。', zh: '我要饭团。' },
    { id: 'dumpling', emoji: '🥟', kr: '만두',
      en: 'Can I have dumplings, please?', ja: 'ぎょうざを ください。', zh: '我要饺子。' },
    { id: 'juice', emoji: '🧃', kr: '주스',
      en: 'Can I have juice, please?', ja: 'ジュースを ください。', zh: '我要果汁。' }
  ];

  /* ------------------------------------------------ 흘려듣기 라디오 기본 멘트 */
  const RADIO_INTRO = {
    en: [
      { text: 'Good morning, little friend!', kr: '좋은 아침이야, 작은 친구!' },
      { text: 'Let us sing and learn together.', kr: '같이 노래하고 배워 보자.' },
      { text: 'You are doing great today.', kr: '오늘 너는 정말 잘하고 있어.' },
      { text: 'See you in class!', kr: '수업에서 만나!' }
    ],
    ja: [
      { text: 'おはようございます！', kr: '좋은 아침입니다!' },
      { text: 'いっしょに たのしく べんきょうしよう。', kr: '같이 즐겁게 공부하자.' },
      { text: 'きょうも がんばって いますね。', kr: '오늘도 열심히 하고 있구나.' },
      { text: 'また あとで あいましょう。', kr: '이따 다시 만나요.' }
    ],
    zh: [
      { text: '早上好，小朋友！', kr: '좋은 아침, 꼬마 친구!' },
      { text: '我们一起开心地学习吧。', kr: '우리 같이 즐겁게 공부해요.' },
      { text: '你今天很努力。', kr: '너는 오늘 정말 열심히 했어.' },
      { text: '一会儿见！', kr: '이따 만나!' }
    ]
  };

  /* ------------------------------------------------ 히라가나 50음도 보드 */
  const KANA_ROWS = [
    ['あ', 'い', 'う', 'え', 'お'],
    ['か', 'き', 'く', 'け', 'こ'],
    ['さ', 'し', 'す', 'せ', 'そ'],
    ['た', 'ち', 'つ', 'て', 'と'],
    ['な', 'に', 'ぬ', 'ね', 'の'],
    ['は', 'ひ', 'ふ', 'へ', 'ほ'],
    ['ま', 'み', 'む', 'め', 'も'],
    ['や', '', 'ゆ', '', 'よ'],
    ['ら', 'り', 'る', 'れ', 'ろ'],
    ['わ', '', '', '', 'を'],
    ['ん', '', '', '', '']
  ];

  /* ------------------------------------------------ 입학 레벨 테스트 */
  const PLACEMENT = {
    en: [
      { q: '🍎 이 그림의 영어 단어는?', opts: ['Apple', 'Banana', 'Car'], ans: 0 },
      { q: '빈칸에 알맞은 말은? “I ___ to play soccer.”', opts: ['is', 'like', 'am'], ans: 1 },
      { q: '“We should recycle to protect Earth.” 의 뜻은?', opts: ['우리는 매일 잠을 자야 한다', '지구를 보호하려면 재활용해야 한다', '지구는 태양보다 크다'], ans: 1 }
    ],
    ja: [
      { q: '히라가나 「いぬ」는 어떤 동물?', opts: ['고양이', '강아지', '토끼'], ans: 1 },
      { q: '일본어로 “고맙습니다”는?', opts: ['ありがとう', 'おはよう', 'さようなら'], ans: 0 },
      { q: '「わたしは にほんへ いきたいです」의 뜻은?', opts: ['나는 일본에 살아요', '나는 일본에 가고 싶어요', '나는 일본어 책을 읽어요'], ans: 1 }
    ],
    zh: [
      { q: '중국어로 “안녕!” 은?', opts: ['谢谢 xièxie', '你好 nǐ hǎo', '再见 zàijiàn'], ans: 1 },
      { q: '「苹果 píngguǒ」는 어떤 과일?', opts: ['수박', '바나나', '사과'], ans: 2 },
      { q: '「我想去中国旅行」의 뜻은?', opts: ['나는 중국 여행을 가고 싶어요', '나는 중국 음식을 만들어요', '나는 중국 친구가 있어요'], ans: 0 }
    ]
  };

  /* ------------------------------------------------ 이름 없는 동물 아바타 */
  const AVATARS = ['🦁', '🐰', '🦊', '🐼', '🐨', '🐯', '🐸', '🐧', '🐻', '🦉'];

  /* ------------------------------------------------ 연령별 반 */
  const BANDS = {
    pre:  { id: 'pre',  name: '유아반', emoji: '🌱', ages: '5~7세', desc: '그림 낱말 3개 · 듣고 그림 찾기 · 따라쓰기' },
    elem: { id: 'elem', name: '초등반', emoji: '🌳', ages: '8~13세', desc: '핵심 낱말 4개 · 실생활 문장 2개 · 문장 조립' }
  };

  /* ------------------------------------------------ 낱말 그림 사전
     그림 찾기 퀴즈에 쓰는 낱말 그림. 사전에 없는 낱말은 글자 카드로 바뀐다. */
  const WORD_EMOJI = {
    '사과': '🍎', '개': '🐶', '강아지': '🐶', '고양이': '🐱', '집': '🏠', '엄마': '👩',
    '모자': '🧢', '달': '🌙', '물': '💧', '악어': '🐊', '자동차': '🚗', '달걀': '🥚',
    '물고기': '🐟', '꽃': '🌸', '사자': '🦁', '우유': '🥛', '돼지': '🐷', '펜': '🖊️',
    '비': '🌧️', '해': '☀️', '별': '⭐', '나무': '🌳', '우산': '☂️', '창문': '🪟',
    '암탉': '🐔', '열': '🔟', '빵': '🍞', '책': '📚', '밥': '🍚', '케이크': '🍰',
    '오리': '🦆', '코끼리': '🐘', '손': '✋', '왕': '👑', '연': '🪁', '코': '👃',
    '아홉': '9️⃣', '토끼': '🐰', '양말': '🧦', '상자': '📦', '냄비': '🍲', '지도': '🗺️',
    '벌레': '🐛', '배': '🚢', '문': '🚪', '시간': '⏰', '바다': '🌊', '공원': '🏞️',
    '벚꽃': '🌸', '여름': '🌞', '산': '⛰️', '학교': '🏫', '잡지': '📖', '바나나': '🍌',
    '오늘': '📅', '아침': '🌅', '아빠': '👨', '형': '👦', '여동생': '👧', '개미': '🐜',
    '공': '⚽', '곰': '🐻', '인형': '🧸', '개구리': '🐸', '염소': '🐐', '껌': '🍬',
    '선물': '🎁', '곤충': '🐛', '얼음집': '🧊', '잼': '🍯', '주스': '🧃', '점프': '🤸',
    '열쇠': '🔑', '잎': '🍃', '레몬': '🍋', '망고': '🥭', '둥지': '🪺', '문어': '🐙',
    '오렌지': '🍊', '소': '🐄', '판다': '🐼', '여왕': '👸', '이불': '🛏️', '호랑이': '🐯',
    '장난감': '🧸', '밴': '🚐', '바이올린': '🎻', '조끼': '🦺', '늑대': '🐺', '여우': '🦊',
    '요요': '🪀', '얼룩말': '🦓', '동물원': '🦓', '박쥐': '🦇', '매트': '🛏️', '남자': '👦',
    '부채': '🪭', '낮잠': '😴', '무릎': '🦵', '굴': '🦪', '그물': '🕸️', '반려동물': '🐾',
    '제트기': '✈️', '가발': '💇', '핀': '📌', '지느러미': '🐟', '쓰레기통': '🗑️', '입술': '👄',
    '점': '⚫', '침대': '🛏️', '통나무': '🪵', '안개': '🌫️', '대걸레': '🧹', '꼭대기': '⛰️',
    '컵': '🥤', '카펫': '🧶', '견과': '🥜', '오두막': '🏚️', '가게': '🏪', '신발': '👟',
    '의자': '🪑', '치즈': '🧀', '점심': '🍱', '턱': '😐', '목욕': '🛁', '엄지': '👍',
    '고래': '🐋', '바퀴': '🛞', '흰색': '⚪', '반지': '💍', '이름': '📛', '게임': '🎮',
    '자전거': '🚲', '뼈': '🦴', '장미': '🌹', '정육면체': '🧊', '귀여운': '😍', '튜브': '🛟',
    '노새': '🐴', '음식': '🍽️', '수영장': '🏊', '농장': '🚜', '씨앗': '🌱', '로봇': '🤖',
    '주먹밥': '🍙', '연기': '💨', '목소리': '🗣️', '소금': '🧂', '초밥': '🍣', '세계': '🌍',
    '하늘': '☁️', '고기': '🍖', '천': '🧵', '김': '🍥', '사람': '🧑', '뱀': '🐍',
    '눈': '👁️', '숲': '🌲', '밤': '🌙', '인사': '🙋', '건강': '💪', '바지': '👖',
    '동물': '🐾', '노력': '💪', '사진': '📷', '여행': '✈️', '가족': '👨‍👩‍👧‍👦', '파랑': '🔵',
    '삼베': '🧵', '말': '🐴', '껍질': '🍌', '즐겁다': '😄', '일곱': '7️⃣', '고맙다': '🙏',
    '종이': '📄', '채소': '🥬', '거위': '🦢', '사탕': '🍬', '바람': '💨', '넷': '4️⃣',
    '빨간색': '🔴', '파란색': '🔵', '노란색': '🟡', '초록색': '🟢', '국수': '🍜', '자': '🔒',
    '하나': '1️⃣', '둘': '2️⃣', '셋': '3️⃣', '다섯': '5️⃣', '여섯': '6️⃣', '여덟': '8️⃣', '스물': '2️⃣0️⃣',
    /* 영어 낱말 키 */
    '팔': '💪', '버스': '🚌', '책상': '🪑', '귀': '👂', '소녀': '👧', '항아리': '🏺',
    '아이': '🧒', '다리': '🦵', '올빼미': '🦉', '조용한': '🤫', '쥐': '🐭', '삼촌': '🧔',
    '수의사': '👨‍⚕️', '수레': '🛒', '엑스레이': '🦴', '실': '🧶', '영': '0️⃣',
    'apple': '🍎', 'ball': '⚽', 'cat': '🐱', 'dog': '🐶', 'egg': '🥚', 'fish': '🐟', 'goat': '🐐',
    'hat': '🧢', 'insect': '🐛', 'jam': '🍯', 'king': '👑', 'lion': '🦁', 'moon': '🌙', 'nose': '👃',
    'octopus': '🐙', 'pig': '🐷', 'queen': '👸', 'rabbit': '🐰', 'sun': '☀️', 'tiger': '🐯', 'umbrella': '☂️',
    'van': '🚐', 'wolf': '🐺', 'box': '📦', 'zebra': '🦓', 'ship': '🚢', 'chair': '🪑', 'three': '3️⃣',
    'whale': '🐋', 'duck': '🦆', 'cake': '🍰', 'bike': '🚲', 'bone': '🦴', 'cube': '🧊', 'tree': '🌳',
    'star': '⭐', 'car': '🚗', 'book': '📚', 'milk': '🥛', 'bread': '🍞', 'pizza': '🍕', 'robot': '🤖'
  };

  window.GLA_DATA = {
    bands: BANDS,
    wordEmoji: WORD_EMOJI,
    languages: L,
    teachers: TEACHERS,
    morning: MORNING,
    snacks: SNACKS,
    radioIntro: RADIO_INTRO,
    kanaRows: KANA_ROWS,
    placement: PLACEMENT,
    avatars: AVATARS
  };
})();
