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

  const en7 = [
    ['colors', 'red', '색깔 · colors', 'red', '빨강', ['blue 파랑', 'green 초록', 'yellow 노랑', 'purple 보라', 'brown 갈색'], 'The apple is red.', '사과는 빨간색이에요.', [['I like blue.', '나는 파랑을 좋아해요.'], ['The leaf is green.', '잎은 초록색이에요.'], ['My hat is yellow.', '내 모자는 노란색이에요.'], ['The bear is brown.', '곰은 갈색이에요.'], ['Is the car red?', '자동차가 빨간색이에요?'], ['Red and yellow make orange.', '빨강과 노랑을 섞으면 주황색이 돼요.']]],
    ['shapes', 'circle', '모양 · shapes', 'circle', '동그라미', ['square 네모', 'triangle 세모', 'star 별', 'heart 하트', 'line 선'], 'The ball is a circle.', '공은 동그라미예요.', [['The window is a square.', '창문은 네모예요.'], ['This is a triangle.', '이것은 세모예요.'], ['I draw a star.', '나는 별을 그려요.'], ['The moon is a circle.', '달은 동그라미예요.'], ['How many squares?', '네모가 몇 개 있어요?'], ['Draw a heart for mom.', '엄마에게 하트를 그려요.']]],
    ['count', 'How many?', '셈 · how many', 'How many apples?', '사과가 몇 개예요?', ['one 하나', 'two 둘', 'three 셋', 'four 넷', 'five 다섯'], 'I have three apples.', '나는 사과가 세 개 있어요.', [['How many cats?', '고양이가 몇 마리예요?'], ['I see two dogs.', '나는 개 두 마리를 봐요.'], ['There are four birds.', '새가 네 마리 있어요.'], ['I have five fingers.', '나는 손가락이 다섯 개예요.'], ['Count with me!', '나와 함께 세어 봐요!'], ['One, two, three, four, five!', '하나, 둘, 셋, 넷, 다섯!']]],
    ['family', 'mother', '가족 · family', 'mother', '엄마', ['father 아빠', 'sister 언니', 'brother 오빠', 'baby 아기', 'grandpa 할아버지'], 'This is my mother.', '이분은 우리 엄마예요.', [['This is my father.', '이분은 우리 아빠예요.'], ['I love my family.', '나는 우리 가족을 사랑해요.'], ['My sister is kind.', '우리 언니는 친절해요.'], ['The baby is sleeping.', '아기가 자고 있어요.'], ['We are a happy family.', '우리는 행복한 가족이에요.'], ['My grandma lives here.', '우리 할머니는 여기 사세요.']]],
    ['body', 'hand', '몸 · body', 'hand', '손', ['eye 눈', 'ear 귀', 'hair 머리카락', 'finger 손가락', 'foot 발'], 'This is my hand.', '이것은 내 손이에요.', [['Touch your nose.', '네 코를 만져 봐요.'], ['I have two eyes.', '나는 눈이 두 개 있어요.'], ['Wash your hands.', '손을 씻어요.'], ['My hair is black.', '내 머리카락은 검은색이에요.'], ['Clap your hands!', '손뼉을 쳐요!'], ['My foot is small.', '내 발은 작아요.']]],
    ['clothes', 'shirt', '옷 · clothes', 'shirt', '셔츠', ['pants 바지', 'shoes 신발', 'dress 원피스', 'socks 양말', 'jacket 재킷'], 'I wear a shirt.', '나는 셔츠를 입어요.', [['Put on your shoes.', '신발을 신어요.'], ['My socks are white.', '내 양말은 하얀색이에요.'], ['I like this dress.', '나는 이 원피스가 좋아요.'], ['Take off your jacket.', '재킷을 벗어요.'], ['Where are my pants?', '내 바지는 어디 있지?'], ['The shirt is blue.', '셔츠는 파란색이에요.']]],
    ['weather', 'sunny', '날씨 · weather', 'sunny', '맑은', ['rainy 비 오는', 'cloudy 흐린', 'snowy 눈 오는', 'windy 바람 부는'], 'It is sunny today.', '오늘은 맑아요.', [['It is rainy.', '비가 와요.'], ['Look at the snow!', '눈을 봐요!'], ['It is cold today.', '오늘은 추워요.'], ['The sky is cloudy.', '하늘이 흐려요.'], ['I like sunny days.', '나는 맑은 날이 좋아요.'], ['Take your umbrella.', '우산을 챙겨요.']]],
    ['fruit', 'banana', '과일 · fruit', 'banana', '바나나', ['grape 포도', 'peach 복숭아', 'melon 멜론', 'strawberry 딸기', 'kiwi 키위'], 'I eat a banana.', '나는 바나나를 먹어요.', [['The apple is sweet.', '사과는 달아요.'], ['I like grapes.', '나는 포도를 좋아해요.'], ['Wash the fruit.', '과일을 씻어요.'], ['This melon is big.', '이 멜론은 커요.'], ['Do you like strawberries?', '딸기 좋아해요?'], ['Fruit is good for you.', '과일은 몸에 좋아요.']]],
    ['zoo', 'monkey', '동물원 · zoo animals', 'monkey', '원숭이', ['zebra 얼룩말', 'panda 판다', 'horse 말', 'sheep 양', 'camel 낙타'], 'The monkey is funny.', '원숭이는 웃겨요.', [['The zebra is black and white.', '얼룩말은 검정과 하양이에요.'], ['The panda eats bamboo.', '판다는 대나무를 먹어요.'], ['The horse can run fast.', '말은 빨리 달려요.'], ['Look at the sheep!', '저 양을 봐요!'], ['I like the zoo.', '나는 동물원이 좋아해요.'], ['The camel is very tall.', '낙타는 아주 키가 커요.']]],
    ['toys', 'blocks', '장난감 · toys', 'blocks', '블록', ['kite 연', 'balloon 풍선', 'robot 로봇', 'doll 인형', 'puzzle 퍼즐'], 'I play with blocks.', '나는 블록을 가지고 놀아요.', [['The kite is high.', '연이 높이 떠 있어요.'], ['My balloon is red.', '내 풍선은 빨간색이에요.'], ['This robot can walk.', '이 로봇은 걸을 수 있어요.'], ['Let us play together.', '같이 놀아요.'], ['Put the toys away.', '장난감을 정리해요.'], ['I like my doll.', '나는 내 인형이 좋아요.']]]
  ].map(u => ({ id: 'en7-' + u[0], sec: 'L7', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7], sents: u[8] }));

  const en8 = [
    ['feelings', 'happy', '기분 · feelings', 'happy', '행복한', ['sad 슬픈', 'angry 화난', 'tired 피곤한', 'scared 무서운', 'excited 신나는'], 'I am happy today.', '나는 오늘 행복해요.', [['Are you sad?', '슬퍼요?'], ['I am very hungry.', '나는 아주 배고파요.'], ['The baby is sleepy.', '아기는 졸려요.'], ['Do not be scared.', '무서워하지 마요.'], ['I am excited!', '나는 신나요!'], ['She is tired.', '그녀는 피곤해요.']]],
    ['actions', 'run', '동작 · actions', 'run', '달리다', ['jump 점프하다', 'walk 걷다', 'eat 먹다', 'sleep 자다', 'drink 마시다'], 'I can run fast.', '나는 빨리 달릴 수 있어요.', [['Jump up and down.', '위로 뛰어요.'], ['Walk slowly, please.', '천천히 걸어요.'], ['I eat rice.', '나는 밥을 먹어요.'], ['Drink your milk.', '우유를 마셔요.'], ['The cat can jump.', '고양이는 점프할 수 있어요.'], ['We sing and dance.', '우리는 노래하고 춤춰요.']]],
    ['schoolthings', 'pencil', '학교 물건 · school', 'pencil', '연필', ['crayon 크레용', 'notebook 공책', 'bag 가방', 'desk 책상', 'chair 의자'], 'This is my pencil.', '이것은 내 연필이에요.', [['I have a red crayon.', '나는 빨간 크레용이 있어요.'], ['Open your notebook.', '공책을 펴요.'], ['My bag is heavy.', '내 가방은 무거워요.'], ['Sit on the chair.', '의자에 앉아요.'], ['The book is on the desk.', '책은 책상 위에 있어요.'], ['Where is my pencil box?', '내 필통은 어디 있지?']]],
    ['rooms', 'kitchen', '집 안 · rooms', 'kitchen', '부엌', ['bedroom 침실', 'bathroom 욕실', 'living room 거실', 'garden 정원'], 'Mom is in the kitchen.', '엄마는 부엌에 계세요.', [['I sleep in my bedroom.', '나는 내 침실에서 자요.'], ['Wash your hands in the bathroom.', '욕실에서 손을 씻어요.'], ['We watch TV in the living room.', '우리는 거실에서 TV를 봐요.'], ['The flowers are in the garden.', '꽃은 정원에 있어요.'], ['This is my house.', '여기는 우리 집이에요.'], ['Come in, please.', '들어오세요.']]],
    ['transport', 'bus', '탈것 · transport', 'bus', '버스', ['car 자동차', 'train 기차', 'plane 비행기', 'bike 자전거', 'boat 배'], 'I go to school by bus.', '나는 버스로 학교에 가요.', [['The train is fast.', '기차는 빨라요.'], ['The plane is in the sky.', '비행기는 하늘에 있어요.'], ['I ride my bike.', '나는 자전거를 타요.'], ['The boat is on the water.', '배는 물 위에 있어요.'], ['Get in the car.', '차에 타요.'], ['How do you go to school?', '학교에 어떻게 가요?']]],
    ['jobs', 'doctor', '직업 · jobs', 'doctor', '의사', ['cook 요리사', 'driver 운전기사', 'farmer 농부', 'police officer 경찰관', 'singer 가수'], 'My dad is a doctor.', '우리 아빠는 의사예요.', [['The cook makes bread.', '요리사가 빵을 만들어요.'], ['The farmer has a cow.', '농부는 소를 키워요.'], ['The driver is kind.', '운전기사는 친절해요.'], ['What do you want to be?', '너는 무엇이 되고 싶어?'], ['I want to be a teacher.', '나는 선생님이 되고 싶어요.'], ['The police officer helps us.', '경찰관은 우리를 도와줘요.']]],
    ['opposites', 'big', '반대말 · opposites', 'big', '큰', ['small 작은', 'fast 빠른', 'slow 느린', 'hot 뜨거운', 'cold 차가운'], 'The elephant is big.', '코끼리는 커요.', [['The mouse is small.', '쥐는 작아요.'], ['The rabbit is fast.', '토끼는 빨라요.'], ['The soup is hot.', '수프는 뜨거워요.'], ['The ice is cold.', '얼음은 차가워요.'], ['Big and small, up and down.', '크고 작고, 위로 아래로.'], ['Is the turtle slow?', '거북이는 느려요?']]],
    ['routine', 'wake up', '하루 일과 · my day', 'wake up', '일어나다', ['wash 씻다', 'brush my teeth 이를 닦다', 'eat breakfast 아침을 먹다', 'go to bed 잠자리에 들다'], 'I wake up at seven.', '나는 일곱 시에 일어나요.', [['I brush my teeth.', '나는 이를 닦아요.'], ['We eat breakfast together.', '우리는 함께 아침을 먹어요.'], ['I go to bed at nine.', '나는 아홉 시에 자요.'], ['Good night, mom.', '잘 자요, 엄마.'], ['What time is it?', '몇 시예요?'], ['I am ready for school.', '나는 학교 갈 준비가 됐어요.']]],
    ['shopping', 'How much is it?', '가게 · shopping', 'How much is it?', '얼마예요?', ['money 돈', 'buy 사다', 'cheap 싼', 'shop 가게', 'bag 가방'], 'How much is it? It is five dollars.', '얼마예요? 5달러예요.', [['I want to buy this.', '나는 이것을 사고 싶어요.'], ['It is too expensive.', '너무 비싸요.'], ['This one is cheap.', '이것은 싸요.'], ['Here is your change.', '여기 거스름돈이요.'], ['Thank you very much.', '정말 고마워요.'], ['Let us go to the shop.', '가게에 가요.']]],
    ['birthday', 'birthday', '생일 · birthday', 'birthday', '생일', ['cake 케이크', 'candle 촛불', 'party 파티', 'present 선물', 'balloon 풍선'], 'Happy birthday to you!', '생일 축하해요!', [['Today is my birthday.', '오늘은 내 생일이에요.'], ['I have a big cake.', '나는 큰 케이크가 있어요.'], ['Blow out the candles.', '촛불을 불어 끄세요.'], ['This present is for you.', '이 선물은 너를 위한 거예요.'], ['Let us have a party!', '파티를 해요!'], ['Thank you for the gift.', '선물 고마워요.']]]
  ].map(u => ({ id: 'en8-' + u[0], sec: 'L8', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7], sents: u[8] }));

  L.push({
    key: 'en', flag: '🇺🇸', name: '영어', sub: 'English', speech: 'en-US',
    theme: { accent: '#FF7C66', ink: '#203A5B', soft: '#FFE8E2', chip: '#FFF1ED' },
    sections: [
      { id: 'L1', name: 'Level 1 · 알파벳 음가', hint: 'A~Z 26단원 · 글자와 소리' },
      { id: 'L2', name: 'Level 2 · 단모음 & CVC', hint: '짧은 모음으로 단어 만들기 16단원' },
      { id: 'L3', name: 'Level 3 · 이중자음 & 장모음', hint: 'sh ch th · cake bike 12단원' },
      { id: 'L4', name: 'Level 4 · 사이트워드 & 짧은 동화', hint: '자주 쓰는 말과 문장 12단원' },
      { id: 'L5', name: 'Level 5 · 생활 문형 & Show and Tell', hint: '학교에서 쓰는 말 10단원' },
      { id: 'L6', name: 'Level 6 · 기초 문법 & 독해', hint: '문법과 짧은 지문 8단원' },
      { id: 'L7', name: 'Level 7 · 우리 생활 주제', hint: '색깔·모양·몸·옷·날씨 10단원' },
      { id: 'L8', name: 'Level 8 · 생각과 표현', hint: '기분·동작·집·탈것·직업 10단원' }
    ],
    units: en1.concat(en2, en3, en4, en5, en6, en7, en8)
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

  /* ---------- 생활 주제 · ようちえんと いえ (15단원) ---------- */
  const jaTopic = [
    ['iro', 'あか', 'いろ · 색깔', 'あか', '빨강', ['あお 파랑', 'きいろ 노랑', 'みどり 초록', 'むらさき 보라', 'くろ 검정'], 'りんごは あかいです。', '사과는 빨간색이에요.', [['そらは あおいです。', '하늘은 파래요.'], ['はっぱは みどりです。', '잎은 초록색이에요.'], ['これは きいろい はなです。', '이것은 노란 꽃이에요.'], ['いろは なんですか。', '무슨 색이에요?']]],
    ['katachi', 'まる', 'かたち · 모양', 'まる', '동그라미', ['しかく 네모', 'さんかく 세모', 'ほし 별', 'ハート 하트'], 'ボールは まるいです。', '공은 동그라미예요.', [['まどは しかくです。', '창문은 네모예요.'], ['これは さんかくです。', '이것은 세모예요.'], ['ほしが みえます。', '별이 보여요.'], ['えを かきます。', '그림을 그려요.']]],
    ['suuji', 'ひとつ', 'すうじ · 수', 'ひとつ', '하나', ['ふたつ 둘', 'みっつ 셋', 'よっつ 넷', 'いつつ 다섯', 'じゅう 열'], 'りんごが みっつ あります。', '사과가 세 개 있어요.', [['ねこが ふたつ います。', '고양이가 두 마리 있어요.'], ['ぜんぶで いつつです。', '모두 다섯 개예요.'], ['いくつ ですか。', '몇 개예요?'], ['いち、に、さん。', '하나, 둘, 셋.']]],
    ['kazoku', 'かぞく', 'かぞく · 가족', 'かぞく', '가족', ['おかあさん 엄마', 'おとうさん 아빠', 'おにいさん 형', 'いもうと 여동생', 'あかちゃん 아기'], 'これは わたしの かぞくです。', '이것은 우리 가족이에요.', [['わたしは アリンです。', '나는 아린이에요.'], ['おかあさんは やさしいです。', '엄마는 다정해요.'], ['いもうとは ちいさいです。', '여동생은 작아요.'], ['かぞくが だいすきです。', '가족을 아주 좋아해요.']]],
    ['karada', 'て', 'からだ · 몸', 'て', '손', ['め 눈', 'みみ 귀', 'あし 발', 'かみのけ 머리카락', 'ゆび 손가락'], 'てを あげます。', '손을 들어요.', [['めを とじます。', '눈을 감아요.'], ['みみで ききます。', '귀로 들어요.'], ['てを あらいます。', '손을 씻어요.'], ['あしで あるきます。', '발로 걸어요.']]],
    ['fuku', 'ふく', 'ふく · 옷', 'ふく', '옷', ['シャツ 셔츠', 'ズボン 바지', 'くつした 양말', 'くつ 신발', 'ぼうし 모자'], 'ふくを きます。', '옷을 입어요.', [['くつを はきます。', '신발을 신어요.'], ['ぼうしを かぶります。', '모자를 써요.'], ['あかい シャツです。', '빨간 셔츠예요.'], ['ふくを たたみます。', '옷을 개요.']]],
    ['tenki', 'はれ', 'てんき · 날씨', 'はれ', '맑음', ['あめ 비', 'くもり 흐림', 'ゆき 눈', 'かぜ 바람'], 'きょうは はれです。', '오늘은 맑아요.', [['あしたは あめです。', '내일은 비가 와요.'], ['ゆきが ふっています。', '눈이 내려요.'], ['かぜが つめたいです。', '바람이 차가워요.'], ['そとは あついです。', '밖은 더워요.']]],
    ['kudamono', 'くだもの', 'くだもの · 과일', 'くだもの', '과일', ['りんご 사과', 'バナナ 바나나', 'みかん 귤', 'ぶどう 포도', 'いちご 딸기'], 'くだものが すきです。', '과일을 좋아해요.', [['りんごを たべます。', '사과를 먹어요.'], ['バナナは あまいです。', '바나나는 달아요.'], ['みかんを ください。', '귤을 주세요.'], ['いちごは あかいです。', '딸기는 빨개요.']]],
    ['doubutsu', 'どうぶつ', 'どうぶつ · 동물', 'どうぶつ', '동물', ['ねこ 고양이', 'いぬ 개', 'ぞう 코끼리', 'きりん 기린', 'さる 원숭이'], 'どうぶつえんへ いきます。', '동물원에 가요.', [['ねこが ねています。', '고양이가 자고 있어요.'], ['いぬが はしります。', '개가 달려요.'], ['ぞうは おおきいです。', '코끼리는 커요.'], ['さるは たのしいです。', '원숭이는 즐거워요.']]],
    ['omocha', 'おもちゃ', 'おもちゃ · 장난감', 'おもちゃ', '장난감', ['つみき 블록', 'ボール 공', 'にんぎょう 인형', 'くるま 자동차'], 'おもちゃで あそびます。', '장난감으로 놀아요.', [['ボールを なげます。', '공을 던져요.'], ['つみきを つみます。', '블록을 쌓아요.'], ['にんぎょうが かわいいです。', '인형이 귀여워요.'], ['かたづけを します。', '정리를 해요.']]],
    ['kimochi', 'うれしい', 'きもち · 기분', 'うれしい', '기뻐요', ['かなしい 슬퍼요', 'たのしい 즐거워요', 'ねむい 졸려요', 'おなかが すいた 배고파요'], 'わたしは うれしいです。', '나는 기뻐요.', [['きょうは たのしいです。', '오늘은 즐거워요.'], ['すこし ねむいです。', '조금 졸려요.'], ['おなかが すきました。', '배고파요.'], ['どうしたの？', '왜 그래?']]],
    ['doushi', 'たべる', 'どうし · 움직임', 'たべる', '먹다', ['のむ 마시다', 'はしる 달리다', 'あるく 걷다', 'ねる 자다', 'みる 보다'], 'ごはんを たべます。', '밥을 먹어요.', [['みずを のみます。', '물을 마셔요.'], ['こうえんを はしります。', '공원을 달려요.'], ['ゆっくり あるきます。', '천천히 걸어요.'], ['よる はやく ねます。', '밤에 일찍 자요.']]],
    ['gakkou', 'えんぴつ', 'がっこう · 학교', 'えんぴつ', '연필', ['ノート 공책', 'ほん 책', 'かばん 가방', 'つくえ 책상', 'せんせい 선생님'], 'えんぴつで かきます。', '연필로 써요.', [['ほんを よみます。', '책을 읽어요.'], ['かばんに いれます。', '가방에 넣어요.'], ['せんせいに ききます。', '선생님께 물어요.'], ['つくえの うえです。', '책상 위에 있어요.']]],
    ['norimono', 'でんしゃ', 'のりもの · 탈것', 'でんしゃ', '전철', ['バス 버스', 'くるま 자동차', 'ひこうき 비행기', 'じてんしゃ 자전거', 'ふね 배'], 'でんしゃに のります。', '전철을 타요.', [['バスで がっこうへ いきます。', '버스로 학교에 가요.'], ['ひこうきは はやいです。', '비행기는 빨라요.'], ['じてんしゃに のります。', '자전거를 타요.'], ['ふねが みえます。', '배가 보여요.']]],
    ['aisatsu2', 'いってきます', 'あいさつ · 하루 인사', 'いってきます', '다녀올게요', ['いってらっしゃい 다녀오세요', 'ただいま 다녀왔어요', 'おかえりなさい 어서 와요', 'いただきます 잘 먹겠습니다', 'ごちそうさま 잘 먹었습니다'], 'いってきます！', '다녀올게요!', [['いってらっしゃい。', '다녀오세요.'], ['ただいま。', '다녀왔어요.'], ['おかえりなさい。', '어서 와요.'], ['いただきます。', '잘 먹겠습니다.']]]
  ].map(u => ({ id: 'ja-' + u[0], sec: 'topic', glyph: u[1], title: u[2], word: u[3], wordKo: u[4], extras: u[5], sent: u[6], sentKo: u[7], sents: u[8] }));

  L.push({
    key: 'ja', flag: '🇯🇵', name: '일본어', sub: 'にほんご', speech: 'ja-JP',
    theme: { accent: '#F095AE', ink: '#3B3B7A', soft: '#FCE6EE', chip: '#FDF0F4' },
    sections: [
      { id: 'kana', name: '히라가나 46자', hint: '행별 10단원 · 글자와 낱말' },
      { id: 'daku', name: '탁음 · 요음', hint: 'が ざ だ ば ぱ · きゃ 5단원' },
      { id: 'talk', name: '인사 · 숫자 · 여행 회화', hint: '바로 써먹는 말 10단원' },
      { id: 'topic', name: '생활 주제 · せいかつ', hint: '색깔·모양·몸·학교·탈것 15단원' }
    ],
    units: ja.concat(jaTopic)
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

  /* ---------- 생활 주제 · 日常生活 (15단원) ---------- */
  const zhTopic = [
    { id: 'zh-yanse', sec: 'topic', glyph: 'yánsè', title: '颜色 · 색깔', word: 'yánsè', wordCh: '颜色', wordKo: '색깔', extras: ['hóngsè 红色 빨간색', 'lánsè 蓝色 파란색', 'huángsè 黄色 노란색', 'lǜsè 绿色 초록색', 'hēisè 黑色 검정색'], sent: '苹果是红色的。', sentKo: '사과는 빨간색이에요.', sents: [['天空是蓝色的。', '하늘은 파래요.'], ['叶子是绿色的。', '잎은 초록색이에요.'], ['我喜欢白色。', '나는 하얀색을 좋아해요.'], ['这是什么颜色？', '이건 무슨 색이에요?']] },
    { id: 'zh-xingzhuang', sec: 'topic', glyph: 'xíngzhuàng', title: '形状 · 모양', word: 'xíngzhuàng', wordCh: '形状', wordKo: '모양', extras: ['yuánxíng 圆形 동그라미', 'fāngxíng 方形 네모', 'sānjiǎoxíng 三角形 세모', 'xīngxing 星星 별'], sent: '球是圆形的。', sentKo: '공은 동그라미예요.', sents: [['窗户是方形的。', '창문은 네모예요.'], ['这是三角形。', '이것은 세모예요.'], ['我画一个星星。', '나는 별을 그려요.'], ['我喜欢圆形。', '나는 동그라미를 좋아해요.']] },
    { id: 'zh-shuzi', sec: 'topic', glyph: 'shùzì', title: '数字 · 수', word: 'shùzì', wordCh: '数字', wordKo: '숫자', extras: ['yī 一 하나', 'èr 二 둘', 'sān 三 셋', 'sì 四 넷', 'shí 十 열'], sent: '我有三个苹果。', sentKo: '나는 사과가 세 개 있어요.', sents: [['我有两个球。', '나는 공이 두 개 있어요.'], ['一二三四五。', '하나 둘 셋 넷 다섯.'], ['一共有几个？', '모두 몇 개예요?'], ['我有十块钱。', '나는 십 원이 있어요.']] },
    { id: 'zh-jiaren', sec: 'topic', glyph: 'jiārén', title: '家人 · 가족', word: 'jiārén', wordCh: '家人', wordKo: '가족', extras: ['māma 妈妈 엄마', 'bàba 爸爸 아빠', 'gēge 哥哥 형', 'jiějie 姐姐 누나', 'dìdi 弟弟 남동생'], sent: '这是我的家人。', sentKo: '이것은 우리 가족이에요.', sents: [['妈妈很好。', '엄마는 아주 좋아요.'], ['爸爸很高。', '아빠는 키가 커요.'], ['我喜欢姐姐。', '나는 누나를 좋아해요.'], ['我爱我的家。', '나는 우리 집을 사랑해요.']] },
    { id: 'zh-shenti', sec: 'topic', glyph: 'shēntǐ', title: '身体 · 몸', word: 'shēntǐ', wordCh: '身体', wordKo: '몸', extras: ['shǒu 手 손', 'yǎn 眼 눈', 'ěr 耳 귀', 'jiǎo 脚 발', 'zuǐ 嘴 입'], sent: '这是我的手。', sentKo: '이것은 내 손이에요.', sents: [['我有两只眼睛。', '나는 눈이 두 개 있어요.'], ['请洗手。', '손을 씻으세요.'], ['我用耳朵听。', '나는 귀로 들어요.'], ['张开嘴巴。', '입을 벌려요.']] },
    { id: 'zh-yifu', sec: 'topic', glyph: 'yīfu', title: '衣服 · 옷', word: 'yīfu', wordCh: '衣服', wordKo: '옷', extras: ['màozi 帽子 모자', 'kùzi 裤子 바지', 'xié 鞋 신발', 'wàzi 袜子 양말'], sent: '我穿衣服。', sentKo: '나는 옷을 입어요.', sents: [['我穿鞋。', '나는 신발을 신어요.'], ['帽子在桌子上。', '모자는 책상 위에 있어요.'], ['这是红色的衣服。', '이것은 빨간 옷이에요.'], ['裤子有点长。', '바지가 조금 길어요.']] },
    { id: 'zh-tianqi', sec: 'topic', glyph: 'tiānqì', title: '天气 · 날씨', word: 'tiānqì', wordCh: '天气', wordKo: '날씨', extras: ['qíng 晴 맑음', 'xiàyǔ 下雨 비가 오다', 'lěng 冷 춥다', 'rè 热 덥다', 'xuě 雪 눈'], sent: '今天很晴。', sentKo: '오늘은 맑아요.', sents: [['明天下雨。', '내일은 비가 와요.'], ['今天很冷。', '오늘은 아주 추워요.'], ['外边很热。', '밖은 아주 더워요.'], ['下雪了！', '눈이 와요!']] },
    { id: 'zh-shuiguo', sec: 'topic', glyph: 'shuǐguǒ', title: '水果 · 과일', word: 'shuǐguǒ', wordCh: '水果', wordKo: '과일', extras: ['píngguǒ 苹果 사과', 'xiāngjiāo 香蕉 바나나', 'júzi 橘子 귤', 'pútáo 葡萄 포도', 'cǎoméi 草莓 딸기'], sent: '我喜欢水果。', sentKo: '나는 과일을 좋아해요.', sents: [['苹果很甜。', '사과는 달아요.'], ['我吃香蕉。', '나는 바나나를 먹어요.'], ['请给我橘子。', '귤을 주세요.'], ['草莓是红色的。', '딸기는 빨간색이에요.']] },
    { id: 'zh-dongwu', sec: 'topic', glyph: 'dòngwù', title: '动物 · 동물', word: 'dòngwù', wordCh: '动物', wordKo: '동물', extras: ['māo 猫 고양이', 'gǒu 狗 개', 'dàxiàng 大象 코끼리', 'hóuzi 猴子 원숭이', 'niǎo 鸟 새'], sent: '我们去动物园。', sentKo: '우리는 동물원에 가요.', sents: [['小猫在睡觉。', '고양이가 자고 있어요.'], ['小狗跑得快。', '강아지가 빨리 달려요.'], ['大象很大。', '코끼리는 아주 커요.'], ['小鸟会飞。', '새는 날 수 있어요.']] },
    { id: 'zh-wanju', sec: 'topic', glyph: 'wánjù', title: '玩具 · 장난감', word: 'wánjù', wordCh: '玩具', wordKo: '장난감', extras: ['jīmù 积木 블록', 'qiú 球 공', 'wáwa 娃娃 인형', 'qìchē 汽车 자동차'], sent: '我玩玩具。', sentKo: '나는 장난감을 가지고 놀아요.', sents: [['这是积木。', '이것은 블록이에요.'], ['我喜欢玩球。', '나는 공놀이를 좋아해요.'], ['娃娃很可爱。', '인형이 아주 귀여워요.'], ['请收拾玩具。', '장난감을 정리하세요.']] },
    { id: 'zh-ganjue', sec: 'topic', glyph: 'gǎnjué', title: '感觉 · 기분', word: 'gǎnjué', wordCh: '感觉', wordKo: '느낌', extras: ['gāoxìng 高兴 기뻐요', 'nánguò 难过 슬퍼요', 'lèi 累 피곤해요', 'è 饿 배고파요'], sent: '我很高兴。', sentKo: '나는 아주 기뻐요.', sents: [['你难过了吗？', '슬퍼요?'], ['我有点累。', '나는 조금 피곤해요.'], ['我饿了。', '배고파요.'], ['太好了！', '아주 좋아요!']] },
    { id: 'zh-dongzuo', sec: 'topic', glyph: 'dòngzuò', title: '动作 · 움직임', word: 'dòngzuò', wordCh: '动作', wordKo: '동작', extras: ['chī 吃 먹다', 'hē 喝 마시다', 'pǎo 跑 달리다', 'zǒu 走 걷다', 'shuìjiào 睡觉 자다'], sent: '我吃饭。', sentKo: '나는 밥을 먹어요.', sents: [['我喝水。', '나는 물을 마셔요.'], ['我们跑一跑。', '우리 달려 봐요.'], ['慢慢走。', '천천히 걸어요.'], ['我要睡觉了。', '나는 이제 잘 거예요.']] },
    { id: 'zh-xuexiao', sec: 'topic', glyph: 'xuéxiào', title: '学校 · 학교', word: 'xuéxiào', wordCh: '学校', wordKo: '학교', extras: ['bǐ 笔 펜', 'shū 书 책', 'shūbāo 书包 책가방', 'lǎoshī 老师 선생님', 'zhuōzi 桌子 책상'], sent: '我去学校。', sentKo: '나는 학교에 가요.', sents: [['这是我的书。', '이것은 내 책이에요.'], ['老师很好。', '선생님은 아주 좋아요.'], ['书包很重。', '책가방이 무거워요.'], ['书在桌子上。', '책은 책상 위에 있어요.']] },
    { id: 'zh-jiaotong', sec: 'topic', glyph: 'jiāotōng', title: '交通 · 탈것', word: 'jiāotōng', wordCh: '交通', wordKo: '교통', extras: ['chē 车 자동차', 'huǒchē 火车 기차', 'fēijī 飞机 비행기', 'zìxíngchē 自行车 자전거', 'chuán 船 배'], sent: '我坐公共汽车去学校。', sentKo: '나는 버스를 타고 학교에 가요.', sents: [['火车很快。', '기차는 빨라요.'], ['飞机在天上。', '비행기는 하늘에 있어요.'], ['我骑自行车。', '나는 자전거를 타요.'], ['船在水上。', '배는 물 위에 있어요.']] },
    { id: 'zh-shijian', sec: 'topic', glyph: 'shíjiān', title: '时间 · 시간', word: 'shíjiān', wordCh: '时间', wordKo: '시간', extras: ['jīntiān 今天 오늘', 'míngtiān 明天 내일', 'zuótiān 昨天 어제', 'zǎoshang 早上 아침'], sent: '今天是星期六。', sentKo: '오늘은 토요일이에요.', sents: [['明天见！', '내일 봐요!'], ['早上好。', '좋은 아침이에요.'], ['昨天很冷。', '어제는 아주 추웠어요.'], ['现在几点？', '지금 몇 시예요?']] }
  ];

  L.push({
    key: 'zh', flag: '🇨🇳', name: '중국어', sub: '中文', speech: 'zh-CN',
    theme: { accent: '#DE4A3C', ink: '#7A5115', soft: '#FBE3DC', chip: '#FDF2EE' },
    sections: [
      { id: 'tone', name: '4성 성조와 병음', hint: '성조 체험 1 + 성모·운모 11단원' },
      { id: 'talk', name: '기초 인사 · 숫자 · 생활 회화', hint: '바로 쓰는 말 10단원' },
      { id: 'topic', name: '생활 주제 · 日常生活', hint: '색깔·모양·가족·학교·탈것 15단원' }
    ],
    units: zh.concat(zhTopic)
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

  /* ================================================================
     2차 고도화 콘텐츠
     파닉스·음가 연습실 · 그림책 · 요일 · 성조
  ================================================================ */

  /* ---------------- 영어 파닉스: A~Z 음가 ---------------- */
  const PH_EN_LETTERS = [
    ['a', 'A', '애', 'ah', 'apple', '사과', '🍎'],
    ['b', 'B', '브', 'buh', 'ball', '공', '⚽'],
    ['c', 'C', '크', 'kuh', 'cat', '고양이', '🐱'],
    ['d', 'D', '드', 'duh', 'dog', '개', '🐶'],
    ['e', 'E', '에', 'eh', 'egg', '달걀', '🥚'],
    ['f', 'F', '프', 'fuh', 'fish', '물고기', '🐟'],
    ['g', 'G', '그', 'guh', 'goat', '염소', '🐐'],
    ['h', 'H', '흐', 'huh', 'hat', '모자', '🧢'],
    ['i', 'I', '이', 'ih', 'insect', '곤충', '🐛'],
    ['j', 'J', '즈', 'juh', 'jam', '잼', '🍯'],
    ['k', 'K', '크', 'kuh', 'king', '왕', '👑'],
    ['l', 'L', '을', 'luh', 'lion', '사자', '🦁'],
    ['m', 'M', '므', 'muh', 'moon', '달', '🌙'],
    ['n', 'N', '느', 'nuh', 'nose', '코', '👃'],
    ['o', 'O', '아', 'aw', 'octopus', '문어', '🐙'],
    ['p', 'P', '프', 'puh', 'pig', '돼지', '🐷'],
    ['q', 'Q', '크', 'kwuh', 'queen', '여왕', '👸'],
    ['r', 'R', '르', 'ruh', 'rabbit', '토끼', '🐰'],
    ['s', 'S', '스', 'sss', 'sun', '해', '☀️'],
    ['t', 'T', '트', 'tuh', 'tiger', '호랑이', '🐯'],
    ['u', 'U', '어', 'uh', 'umbrella', '우산', '☂️'],
    ['v', 'V', '브', 'vuh', 'van', '밴', '🚐'],
    ['w', 'W', '우', 'wuh', 'water', '물', '💧'],
    ['x', 'X', '크스', 'ks', 'fox', '여우', '🦊'],
    ['y', 'Y', '이', 'yuh', 'yellow', '노랑', '💛'],
    ['z', 'Z', '즈', 'zuh', 'zebra', '얼룩말', '🦓']
  ].map(r => ({ l: r[0], up: r[1], kr: r[2], say: r[3], word: r[4], ko: r[5], em: r[6] }));

  const PH_EN_DIGRAPHS = [
    ['sh', '쉬', 'shh', 'ship', '배', '🚢'],
    ['ch', '취', 'chuh', 'chair', '의자', '🪑'],
    ['th', '쓰', 'thuh', 'three', '셋', '3️⃣'],
    ['wh', '워', 'wuh', 'whale', '고래', '🐋'],
    ['ng', '응', 'ng', 'ring', '반지', '💍'],
    ['ck', '크', 'kuh', 'duck', '오리', '🦆'],
    ['ai', '에이', 'ay', 'rain', '비', '🌧️'],
    ['ee', '이', 'ee', 'tree', '나무', '🌳'],
    ['oo', '우', 'oo', 'moon', '달', '🌙'],
    ['oa', '오우', 'oh', 'boat', '배', '⛵'],
    ['ea', '이', 'ee', 'leaf', '잎', '🍃'],
    ['ar', '아', 'ar', 'star', '별', '⭐'],
    ['or', '오어', 'or', 'corn', '옥수수', '🌽'],
    ['ou', '아우', 'ow', 'cloud', '구름', '☁️'],
    ['oi', '오이', 'oy', 'coin', '동전', '🪙'],
    ['er', '어', 'er', 'teacher', '선생님', '🧑‍🏫']
  ].map(r => ({ g: r[0], kr: r[1], say: r[2], word: r[3], ko: r[4], em: r[5] }));

  /* 소리 합치기(블렌딩) 낱말 — 모두 세 글자 CVC */
  const PH_EN_BLENDS = [
    ['cat', '고양이', '🐱'], ['dog', '개', '🐶'], ['sun', '해', '☀️'], ['pig', '돼지', '🐷'],
    ['bed', '침대', '🛏️'], ['cup', '컵', '🥤'], ['hat', '모자', '🧢'], ['hen', '암탉', '🐔'],
    ['fox', '여우', '🦊'], ['map', '지도', '🗺️'], ['net', '그물', '🕸️'], ['box', '상자', '📦'],
    ['bus', '버스', '🚌'], ['ten', '열', '🔟'], ['mop', '대걸레', '🧹'], ['bug', '벌레', '🐛']
  ].map(r => ({ w: r[0], ko: r[1], em: r[2] }));

  /* ---------------- 일본어: 가타카나 · 탁음 · 요음 ---------------- */
  const KATAKANA_ROWS = [
    ['ア', 'イ', 'ウ', 'エ', 'オ'],
    ['カ', 'キ', 'ク', 'ケ', 'コ'],
    ['サ', 'シ', 'ス', 'セ', 'ソ'],
    ['タ', 'チ', 'ツ', 'テ', 'ト'],
    ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
    ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
    ['マ', 'ミ', 'ム', 'メ', 'モ'],
    ['ヤ', '', 'ユ', '', 'ヨ'],
    ['ラ', 'リ', 'ル', 'レ', 'ロ'],
    ['ワ', '', '', '', 'ヲ'],
    ['ン', '', '', '', '']
  ];
  const DAKUON_ROWS = [
    ['が', 'ぎ', 'ぐ', 'げ', 'ご'],
    ['ざ', 'じ', 'ず', 'ぜ', 'ぞ'],
    ['だ', 'ぢ', 'づ', 'で', 'ど'],
    ['ば', 'び', 'ぶ', 'べ', 'ぼ'],
    ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ']
  ];
  const YOON = ['きゃ', 'きゅ', 'きょ', 'しゃ', 'しゅ', 'しょ', 'ちゃ', 'ちゅ', 'ちょ',
    'にゃ', 'にゅ', 'にょ', 'ひゃ', 'ひゅ', 'ひょ', 'みゃ', 'みゅ', 'みょ',
    'りゃ', 'りゅ', 'りょ', 'ぎゃ', 'ぎゅ', 'ぎょ', 'じゃ', 'じゅ', 'じょ',
    'びゃ', 'びゅ', 'びょ', 'ぴゃ', 'ぴゅ', 'ぴょ'];

  /* ---------------- 중국어: 4성 · 성모·운모 ---------------- */
  const ZH_TONES = [
    { n: 1, py: 'mā', ch: '妈', ko: '엄마', path: 'M 12 20 L 108 20', desc: '높게 평평' },
    { n: 2, py: 'má', ch: '麻', ko: '삼베', path: 'M 12 46 L 108 12', desc: '올라가며' },
    { n: 3, py: 'mǎ', ch: '马', ko: '말', path: 'M 12 26 Q 60 56 108 16', desc: '내렸다 올라오며' },
    { n: 4, py: 'mà', ch: '骂', ko: '꾸짖다', path: 'M 12 12 L 108 48', desc: '뚝 떨어지며' }
  ];
  const ZH_INITIALS = [
    ['b', 'ㅂ', [['a', 'bā', '八', '여덟'], ['o', 'bō', '波', '물결'], ['ing', 'bīng', '冰', '얼음']]],
    ['p', 'ㅍ', [['a', 'pā', '趴', '엎드리다'], ['o', 'pó', '婆', '할머니'], ['eng', 'péng', '朋', '친구']]],
    ['m', 'ㅁ', [['a', 'mā', '妈', '엄마'], ['i', 'mǐ', '米', '쌀'], ['u', 'mù', '木', '나무']]],
    ['f', 'ㅍ', [['a', 'fā', '发', '보내다'], ['o', 'fó', '佛', '부처'], ['eng', 'fēng', '风', '바람']]],
    ['d', 'ㄷ', [['a', 'dà', '大', '크다'], ['i', 'dì', '弟', '동생'], ['u', 'dú', '读', '읽다']]],
    ['t', 'ㅌ', [['a', 'tā', '他', '그'], ['i', 'tī', '踢', '차다'], ['u', 'tù', '兔', '토끼']]],
    ['n', 'ㄴ', [['a', 'ná', '拿', '잡다'], ['i', 'nǐ', '你', '너'], ['ü', 'nǚ', '女', '여자']]],
    ['l', 'ㄹ', [['a', 'lā', '拉', '당기다'], ['i', 'lí', '梨', '배'], ['u', 'lù', '路', '길']]],
    ['g', 'ㄱ', [['e', 'gē', '哥', '형'], ['u', 'gǔ', '谷', '골짜기'], ['uo', 'guó', '国', '나라']]],
    ['k', 'ㅋ', [['a', 'kǎ', '卡', '카드'], ['e', 'kē', '颗', '알'], ['u', 'kū', '哭', '울다']]],
    ['h', 'ㅎ', [['a', 'hā', '哈', '하하'], ['e', 'hē', '喝', '마시다'], ['u', 'hǔ', '虎', '호랑이']]],
    ['j', 'ㅈ', [['i', 'jī', '鸡', '닭'], ['a', 'jiā', '家', '집'], ['u', 'jú', '橘', '귤']]],
    ['q', 'ㅊ', [['i', 'qī', '七', '일곱'], ['iu', 'qiū', '秋', '가을'], ['u', 'qù', '去', '가다']]],
    ['x', 'ㅅ', [['i', 'xī', '西', '서쪽'], ['ie', 'xiè', '谢', '고맙다'], ['ue', 'xué', '学', '배우다']]],
    ['zh', 'ㅈ', [['i', 'zhǐ', '纸', '종이'], ['e', 'zhè', '这', '이것'], ['u', 'zhū', '猪', '돼지']]],
    ['ch', 'ㅊ', [['i', 'chī', '吃', '먹다'], ['e', 'chē', '车', '차'], ['uan', 'chuán', '船', '배']]],
    ['sh', 'ㅅ', [['i', 'shí', '十', '열'], ['u', 'shū', '书', '책'], ['ui', 'shuǐ', '水', '물']]],
    ['r', 'ㄹ', [['i', 'rì', '日', '날'], ['en', 'rén', '人', '사람'], ['ou', 'ròu', '肉', '고기']]],
    ['z', 'ㅈ', [['i', 'zì', '字', '글자'], ['ao', 'zǎo', '早', '아침'], ['uo', 'zuò', '做', '하다']]],
    ['c', 'ㅊ', [['i', 'cì', '次', '번'], ['ai', 'cài', '菜', '채소'], ['ao', 'cǎo', '草', '풀']]],
    ['s', 'ㅅ', [['an', 'sān', '三', '셋'], ['i', 'sì', '四', '넷'], ['ong', 'sōng', '松', '소나무']]],
    ['y', 'ㅇ', [['i', 'yī', '一', '하나'], ['ue', 'yuè', '月', '달'], ['u', 'yú', '鱼', '물고기']]],
    ['w', 'ㅇ', [['o', 'wǒ', '我', '나'], ['u', 'wǔ', '五', '다섯'], ['an', 'wán', '玩', '놀다']]]
  ].map(r => ({ i: r[0], ko: r[1], rows: r[2].map(c => ({ f: c[0], py: c[1], ch: c[2], ko: c[3] })) }));

  const ZH_TONE_GROUPS = [
    { base: 'ma', sy: ['mā', 'má', 'mǎ', 'mà'], ch: ['妈', '麻', '马', '骂'], ko: ['엄마', '삼베', '말', '꾸짖다'] },
    { base: 'ba', sy: ['bā', 'bá', 'bǎ', 'bà'], ch: ['八', '拔', '把', '爸'], ko: ['여덟', '뽑다', '손잡이', '아빠'] },
    { base: 'shi', sy: ['shī', 'shí', 'shǐ', 'shì'], ch: ['诗', '十', '史', '是'], ko: ['시', '열', '역사', '이다'] },
    { base: 'tang', sy: ['tāng', 'táng', 'tǎng', 'tàng'], ch: ['汤', '糖', '躺', '烫'], ko: ['국', '사탕', '눕다', '뜨겁다'] },
    { base: 'hao', sy: ['hāo', 'háo', 'hǎo', 'hào'], ch: ['蒿', '豪', '好', '号'], ko: ['쑥', '호걸', '좋다', '번호'] },
    { base: 'ni', sy: ['nī', 'ní', 'nǐ', 'nì'], ch: ['妮', '尼', '你', '腻'], ko: ['아이', '비구니', '너', '기름지다'] },
    { base: 'wu', sy: ['wū', 'wú', 'wǔ', 'wù'], ch: ['屋', '无', '五', '物'], ko: ['집', '없다', '다섯', '물건'] },
    { base: 'yi', sy: ['yī', 'yí', 'yǐ', 'yì'], ch: ['一', '姨', '已', '意'], ko: ['하나', '이모', '이미', '뜻'] }
  ];

  /* ---------------- 테마 그림책 (각 4컷) ---------------- */
  const THEME_BOOKS = [
    { id: 't-en-1', lang: 'en', title: 'My Cat', sub: '나의 고양이', cover: '🐱', panels: [
      { em: '🐱', s: 'This is my cat.', ko: '이것은 내 고양이예요.' },
      { em: '🧢', s: 'My cat has a hat.', ko: '내 고양이는 모자가 있어요.' },
      { em: '☀️', s: 'We play in the sun.', ko: '우리는 해 아래에서 놀아요.' },
      { em: '🛏️', s: 'Then we sleep.', ko: '그리고 잠을 자요.' }] },
    { id: 't-en-2', lang: 'en', title: 'The Big Ball', sub: '큰 공', cover: '⚽', panels: [
      { em: '⚽', s: 'I have a big ball.', ko: '나는 큰 공이 있어요.' },
      { em: '🐶', s: 'My dog sees the ball.', ko: '내 개가 공을 봐요.' },
      { em: '🏞️', s: 'We run to the park.', ko: '우리는 공원으로 달려가요.' },
      { em: '😊', s: 'We are happy.', ko: '우리는 행복해요.' }] },
    { id: 't-en-3', lang: 'en', title: 'A Red Apple', sub: '빨간 사과', cover: '🍎', panels: [
      { em: '🍎', s: 'I see a red apple.', ko: '나는 빨간 사과를 봐요.' },
      { em: '🌳', s: 'It is on the tree.', ko: '그것은 나무 위에 있어요.' },
      { em: '👩', s: 'I give it to Mom.', ko: '나는 엄마에게 드려요.' },
      { em: '🍽️', s: 'We eat it together.', ko: '우리는 같이 먹어요.' }] },
    { id: 't-en-4', lang: 'en', title: 'Good Morning', sub: '좋은 아침', cover: '🌅', panels: [
      { em: '🌅', s: 'Good morning, sun!', ko: '좋은 아침이에요, 해님!' },
      { em: '🥛', s: 'I drink milk.', ko: '나는 우유를 마셔요.' },
      { em: '🎒', s: 'I go to school.', ko: '나는 학교에 가요.' },
      { em: '👋', s: 'See you later!', ko: '이따 봐요!' }] },
    { id: 't-ja-1', lang: 'ja', title: 'ねこの いちにち', sub: '고양이의 하루', cover: '🐱', panels: [
      { em: '🐱', s: 'これは ねこです。', ko: '이것은 고양이예요.' },
      { em: '🧢', s: 'ねこは ぼうしを かぶります。', ko: '고양이는 모자를 써요.' },
      { em: '☀️', s: 'そとで あそびます。', ko: '밖에서 놀아요.' },
      { em: '🛏️', s: 'よるは ねます。', ko: '밤에는 자요.' }] },
    { id: 't-ja-2', lang: 'ja', title: 'おいしい りんご', sub: '맛있는 사과', cover: '🍎', panels: [
      { em: '🍎', s: 'りんごが あります。', ko: '사과가 있어요.' },
      { em: '🌳', s: 'きに なっています。', ko: '나무에 열려 있어요.' },
      { em: '👩', s: 'おかあさんに あげます。', ko: '엄마에게 드려요.' },
      { em: '😊', s: 'おいしいです！', ko: '맛있어요!' }] },
    { id: 't-ja-3', lang: 'ja', title: 'がっこうへ', sub: '학교에', cover: '🎒', panels: [
      { em: '🌅', s: 'おはよう。', ko: '좋은 아침.' },
      { em: '🥛', s: 'ぎゅうにゅうを のみます。', ko: '우유를 마셔요.' },
      { em: '🎒', s: 'がっこうへ いきます。', ko: '학교에 가요.' },
      { em: '👋', s: 'また あした。', ko: '내일 봐요.' }] },
    { id: 't-zh-1', lang: 'zh', title: '我的小猫', sub: '나의 고양이', cover: '🐱', panels: [
      { em: '🐱', s: '这是我的小猫。', ko: '이것은 내 고양이예요.' },
      { em: '🧢', s: '小猫戴帽子。', ko: '고양이가 모자를 써요.' },
      { em: '☀️', s: '我们在外面玩。', ko: '우리는 밖에서 놀아요.' },
      { em: '🛏️', s: '晚上睡觉。', ko: '밤에는 자요.' }] },
    { id: 't-zh-2', lang: 'zh', title: '红苹果', sub: '빨간 사과', cover: '🍎', panels: [
      { em: '🍎', s: '我看见红苹果。', ko: '나는 빨간 사과를 봐요.' },
      { em: '🌳', s: '苹果在树上。', ko: '사과가 나무에 있어요.' },
      { em: '👩', s: '我送给妈妈。', ko: '나는 엄마에게 드려요.' },
      { em: '😊', s: '很好吃！', ko: '아주 맛있어요!' }] },
    { id: 't-zh-3', lang: 'zh', title: '早上好', sub: '좋은 아침', cover: '🌅', panels: [
      { em: '🌅', s: '早上好！', ko: '좋은 아침!' },
      { em: '🥛', s: '我喝牛奶。', ko: '나는 우유를 마셔요.' },
      { em: '🎒', s: '我去学校。', ko: '나는 학교에 가요.' },
      { em: '👋', s: '再见！', ko: '잘 가!' }] }
  ];

  /* ---------------- 요일 (1교시 아침 인사) ---------------- */
  const WEEKDAYS = {
    en: { names: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      sentence: n => 'Today is ' + n + '.', ko: ['일', '월', '화', '수', '목', '금', '토'] },
    ja: { names: ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'],
      sentence: n => 'きょうは ' + n + 'です。', ko: ['일', '월', '화', '수', '목', '금', '토'] },
    zh: { names: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
      sentence: n => '今天是' + n + '。', ko: ['일', '월', '화', '수', '목', '금', '토'] }
  };

  window.GLA_DATA = {
    bands: BANDS,
    phonics: { letters: PH_EN_LETTERS, digraphs: PH_EN_DIGRAPHS, blends: PH_EN_BLENDS },
    katakanaRows: KATAKANA_ROWS,
    dakuonRows: DAKUON_ROWS,
    yoon: YOON,
    zhTones: ZH_TONES,
    zhInitials: ZH_INITIALS,
    zhToneGroups: ZH_TONE_GROUPS,
    themeBooks: THEME_BOOKS,
    weekdays: WEEKDAYS,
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
