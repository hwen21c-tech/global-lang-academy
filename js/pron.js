/* =====================================================================
   글로벌 언어유치원 v5 · pron (한글 읽는 법)
   영·일·중 낱말과 문장을 아이가 읽을 수 있는 한글로 바꾼다.
   - 영어: 낱말 사전 + 규칙(글자-소리) 변환
   - 일본어: 가나 → 한글 (장음·촉음·요음 처리) + 한자 사전
   - 중국어: 한자 → 병음 → 한글, 병음 그대로도 변환
   ===================================================================== */
window.GLA_PRON = (function () {
  'use strict';

  /* ---------------- 사전 ---------------- */
  const EN = {
    "a": "어",
    "above": "어보브",
    "after": "애프터",
    "all": "올",
    "alligator": "앨리게이터",
    "along": "얼롱",
    "am": "앰",
    "an": "언",
    "and": "앤드",
    "angry": "앵그리",
    "ant": "앤트",
    "apple": "애플",
    "apples": "애플스",
    "are": "아",
    "arin": "아린",
    "arm": "암",
    "as": "애즈",
    "asks": "애스크스",
    "at": "앳",
    "away": "어웨이",
    "b": "비",
    "baby": "베이비",
    "bag": "백",
    "ball": "볼",
    "balloon": "벌룬",
    "bamboo": "밤부",
    "banana": "버내너",
    "bat": "뱃",
    "bath": "배스",
    "bathroom": "배스룸",
    "be": "비",
    "bear": "베어",
    "because": "비코즈",
    "bed": "베드",
    "bedroom": "베드룸",
    "bench": "벤치",
    "big": "빅",
    "bike": "바이크",
    "bin": "빈",
    "bird": "버드",
    "birds": "버즈",
    "birthday": "버스데이",
    "black": "블랙",
    "blocks": "블록스",
    "blow": "블로우",
    "blue": "블루",
    "boat": "보우트",
    "bone": "보운",
    "book": "북",
    "born": "본",
    "bounce": "바운스",
    "box": "박스",
    "boy": "보이",
    "bread": "브레드",
    "breakfast": "브렉퍼스트",
    "brick": "브릭",
    "bricks": "브릭스",
    "brother": "브라더",
    "brown": "브라운",
    "brrr": "브르르",
    "brush": "브러시",
    "bug": "버그",
    "bun": "번",
    "bus": "버스",
    "but": "벗",
    "buy": "바이",
    "by": "바이",
    "c": "씨",
    "cake": "케이크",
    "camel": "캐멀",
    "can": "캔",
    "candle": "캔들",
    "candles": "캔들즈",
    "cannot": "캐낫",
    "cap": "캡",
    "car": "카",
    "carrot": "캐럿",
    "cat": "캣",
    "cats": "캣츠",
    "chair": "체어",
    "change": "체인지",
    "cheap": "칩",
    "cheese": "치즈",
    "chick": "칙",
    "chin": "친",
    "circle": "서클",
    "clap": "클랩",
    "cloudy": "클라우디",
    "coat": "코우트",
    "coin": "코인",
    "cold": "콜드",
    "come": "컴",
    "comes": "컴즈",
    "cook": "쿡",
    "corn": "콘",
    "cot": "캇",
    "count": "카운트",
    "cow": "카우",
    "crab": "크랩",
    "crayon": "크레용",
    "cube": "큐브",
    "cup": "컵",
    "cut": "컷",
    "cute": "큐트",
    "d": "디",
    "dad": "대드",
    "dance": "댄스",
    "dark": "다크",
    "day": "데이",
    "days": "데이즈",
    "den": "덴",
    "desk": "데스크",
    "diamond": "다이아몬드",
    "dig": "딕",
    "digs": "딕스",
    "do": "두",
    "doctor": "닥터",
    "dog": "도그",
    "dogs": "도그스",
    "doll": "달",
    "dollars": "달러스",
    "dot": "닷",
    "down": "다운",
    "draw": "드로우",
    "dream": "드림",
    "dress": "드레스",
    "drink": "드링크",
    "driver": "드라이버",
    "duck": "덕",
    "duckling": "덕클링",
    "ducks": "덕스",
    "e": "이",
    "ear": "이어",
    "ears": "이어즈",
    "eat": "이트",
    "eats": "이츠",
    "egg": "에그",
    "eight": "에이트",
    "elbow": "엘보우",
    "elephant": "엘리펀트",
    "everywhere": "에브리웨어",
    "excited": "익사이티드",
    "expensive": "익스펜시브",
    "eye": "아이",
    "eyes": "아이즈",
    "f": "에프",
    "falls": "폴즈",
    "family": "패밀리",
    "fan": "팬",
    "farm": "팜",
    "farmer": "파머",
    "fast": "패스트",
    "father": "파더",
    "favorite": "페이버릿",
    "feed": "피드",
    "feet": "피트",
    "fin": "핀",
    "finds": "파인즈",
    "fine": "파인",
    "finger": "핑거",
    "fingers": "핑거스",
    "first": "퍼스트",
    "fish": "피시",
    "five": "파이브",
    "flower": "플라워",
    "flowers": "플라워스",
    "fly": "플라이",
    "fog": "포그",
    "food": "푸드",
    "foot": "풋",
    "for": "포",
    "four": "포",
    "fox": "폭스",
    "friday": "프라이데이",
    "friend": "프렌드",
    "friends": "프렌즈",
    "frog": "프롯",
    "fruit": "프루트",
    "fun": "펀",
    "funny": "퍼니",
    "g": "지",
    "game": "게임",
    "garden": "가든",
    "gate": "게이트",
    "gently": "젠틀리",
    "get": "겟",
    "gift": "기프트",
    "girl": "걸",
    "give": "기브",
    "go": "고우",
    "goat": "고우트",
    "going": "고잉",
    "good": "굿",
    "morning": "모닝",
    "grandma": "그랜마",
    "grandpa": "그랜드파",
    "grape": "그레이프",
    "grapes": "그레이프스",
    "gray": "그레이",
    "green": "그린",
    "gum": "검",
    "h": "에이치",
    "had": "해드",
    "hair": "헤어",
    "hand": "핸드",
    "hands": "핸즈",
    "happy": "해피",
    "hard": "하드",
    "has": "해즈",
    "hat": "햇",
    "have": "해브",
    "he": "히",
    "head": "헤드",
    "heart": "하트",
    "heavy": "헤비",
    "hello": "헬로우",
    "help": "헬프",
    "helps": "헬프스",
    "hen": "헨",
    "her": "허",
    "here": "히어",
    "high": "하이",
    "his": "히즈",
    "home": "호움",
    "hooray": "후레이",
    "hop": "합",
    "hops": "합스",
    "horse": "호스",
    "hot": "핫",
    "house": "하우스",
    "how": "하우",
    "huff": "허프",
    "hug": "허그",
    "hungry": "헝그리",
    "hut": "헛",
    "i": "아이",
    "ice": "아이스",
    "if": "이프",
    "igloo": "이글루",
    "in": "인",
    "ink": "잉크",
    "insect": "인섹트",
    "is": "이즈",
    "it": "잇",
    "j": "제이",
    "jacket": "재킷",
    "jam": "잼",
    "jar": "자",
    "jet": "젯",
    "jog": "조그",
    "juice": "주스",
    "jump": "점프",
    "k": "케이",
    "keeps": "킵스",
    "key": "키",
    "kid": "키드",
    "kind": "카인드",
    "king": "킹",
    "kit": "킷",
    "kitchen": "키친",
    "kite": "카이트",
    "kiwi": "키위",
    "knees": "니즈",
    "know": "노우",
    "l": "엘",
    "lap": "랩",
    "laugh": "래프",
    "leaf": "리프",
    "learn": "런",
    "leg": "레그",
    "legs": "레그스",
    "lemon": "레몬",
    "let": "렛",
    "life": "라이프",
    "light": "라이트",
    "like": "라이크",
    "likes": "라이크스",
    "lily": "릴리",
    "line": "라인",
    "lion": "라이언",
    "lip": "립",
    "little": "리틀",
    "lives": "리브즈",
    "living": "리빙",
    "log": "로그",
    "look": "룩",
    "lost": "로스트",
    "love": "러브",
    "lunch": "런치",
    "m": "엠",
    "macdonald": "맥도널드",
    "mad": "매드",
    "make": "메이크",
    "makes": "메이크스",
    "man": "맨",
    "mango": "망고",
    "many": "메니",
    "map": "맵",
    "mat": "맷",
    "me": "미",
    "meet": "미트",
    "melon": "멜론",
    "merrily": "메릴리",
    "milk": "밀크",
    "mom": "맘",
    "monday": "먼데이",
    "money": "머니",
    "monkey": "멍키",
    "moo": "무우",
    "moon": "문",
    "mop": "맙",
    "mother": "마더",
    "mouse": "마우스",
    "mouth": "마우스",
    "much": "머치",
    "mug": "머그",
    "mule": "뮬",
    "my": "마이",
    "n": "엔",
    "name": "네임",
    "nap": "냅",
    "naps": "냅스",
    "nest": "네스트",
    "net": "넷",
    "new": "뉴",
    "nice": "나이스",
    "night": "나이트",
    "nine": "나인",
    "no": "노우",
    "nobody": "노우버디",
    "nose": "노우즈",
    "not": "낫",
    "notebook": "노트북",
    "nut": "넛",
    "o": "오우",
    "octopus": "옥터퍼스",
    "of": "오브",
    "off": "오프",
    "officer": "오피서",
    "oh": "오우",
    "old": "올드",
    "on": "온",
    "one": "원",
    "open": "오픈",
    "or": "오",
    "orange": "오렌지",
    "other": "아더",
    "out": "아웃",
    "owl": "아울",
    "ox": "옥스",
    "p": "피",
    "packs": "팩스",
    "pan": "팬",
    "panda": "판다",
    "pants": "팬츠",
    "park": "파크",
    "party": "파티",
    "pat": "팻",
    "peach": "피치",
    "pecks": "펙스",
    "pen": "펜",
    "pencil": "펜슬",
    "pet": "펫",
    "pig": "피그",
    "pigs": "피그스",
    "pin": "핀",
    "pink": "핑크",
    "pizza": "피자",
    "plane": "플레인",
    "plant": "플랜트",
    "play": "플레이",
    "plays": "플레이즈",
    "please": "플리즈",
    "police": "폴리스",
    "pool": "풀",
    "pop": "팝",
    "pot": "팟",
    "present": "프레즌트",
    "puff": "퍼프",
    "purple": "퍼플",
    "put": "풋",
    "puzzle": "퍼즐",
    "q": "큐",
    "queen": "퀸",
    "quick": "퀵",
    "quiet": "콰이엇",
    "quilt": "퀼트",
    "quit": "퀴트",
    "r": "알",
    "rabbit": "래빗",
    "rain": "레인",
    "raining": "레이닝",
    "rainy": "레이니",
    "rat": "랫",
    "ray": "레이",
    "ready": "레디",
    "red": "레드",
    "rice": "라이스",
    "ride": "라이드",
    "ring": "링",
    "road": "로드",
    "robot": "로봇",
    "room": "룸",
    "rose": "로우즈",
    "row": "로우",
    "rug": "러그",
    "run": "런",
    "runs": "런즈",
    "s": "에스",
    "sad": "새드",
    "safe": "세이프",
    "sap": "샙",
    "sat": "샛",
    "saturday": "새터데이",
    "says": "세즈",
    "scared": "스케어드",
    "school": "스쿨",
    "sea": "시",
    "see": "시",
    "seed": "시드",
    "seeds": "시즈",
    "seven": "세븐",
    "share": "셰어",
    "she": "쉬",
    "sheep": "쉽",
    "ship": "쉽",
    "shirt": "셔츠",
    "shoe": "슈",
    "shoes": "슈즈",
    "shop": "샵",
    "shoulders": "숄더즈",
    "shout": "샤우트",
    "sides": "사이즈",
    "sing": "싱",
    "singer": "싱어",
    "sip": "십",
    "sister": "시스터",
    "sit": "싯",
    "six": "식스",
    "sky": "스카이",
    "sleep": "슬립",
    "sleeping": "슬리핑",
    "sleepy": "슬리피",
    "slow": "슬로우",
    "slowly": "슬로울리",
    "small": "스몰",
    "smiles": "스마일즈",
    "snake": "스네이크",
    "snow": "스노우",
    "snowing": "스노잉",
    "snowman": "스노우맨",
    "snowy": "스노위",
    "so": "소우",
    "soccer": "사커",
    "sock": "삭",
    "socks": "삭스",
    "soft": "소프트",
    "soup": "수프",
    "spring": "스프링",
    "square": "스퀘어",
    "squares": "스퀘어스",
    "stand": "스탠드",
    "stands": "스탠즈",
    "star": "스타",
    "steady": "스테디",
    "still": "스틸",
    "stomp": "스톰프",
    "stop": "스톱",
    "straw": "스트로우",
    "strawberries": "스트로베리즈",
    "strawberry": "스트로베리",
    "stream": "스트림",
    "sun": "선",
    "sunday": "선데이",
    "sunny": "서니",
    "swan": "스완",
    "sweet": "스위트",
    "swim": "스윔",
    "t": "티",
    "table": "테이블",
    "take": "테이크",
    "takes": "테이크스",
    "tall": "톨",
    "tap": "탭",
    "teacher": "티처",
    "teeth": "티스",
    "ten": "텐",
    "thank": "땡크",
    "that": "댓",
    "the": "더",
    "them": "뎀",
    "there": "데어",
    "they": "데이",
    "this": "디스",
    "three": "쓰리",
    "thumb": "썸",
    "thursday": "써즈데이",
    "tiger": "타이거",
    "time": "타임",
    "tin": "틴",
    "tip": "팁",
    "tired": "타이어드",
    "to": "투",
    "today": "투데이",
    "toes": "토우즈",
    "together": "투게더",
    "tom": "톰",
    "tomorrow": "투모로우",
    "too": "투",
    "top": "탑",
    "tortoise": "토터스",
    "touch": "터치",
    "town": "타운",
    "toy": "토이",
    "toys": "토이즈",
    "train": "트레인",
    "tree": "트리",
    "triangle": "트라이앵글",
    "tube": "튜브",
    "tuesday": "튜즈데이",
    "turtle": "터틀",
    "tv": "티비",
    "twenty": "트웬티",
    "twinkle": "트윙클",
    "two": "투",
    "u": "유",
    "umbrella": "엄브렐러",
    "uncle": "엉클",
    "under": "언더",
    "up": "업",
    "us": "어스",
    "v": "브이",
    "van": "밴",
    "very": "베리",
    "vest": "베스트",
    "vet": "벳",
    "violin": "바이올린",
    "w": "더블유",
    "wagon": "왜건",
    "wake": "웨이크",
    "walk": "워크",
    "walks": "워크스",
    "want": "원트",
    "warm": "웜",
    "wash": "와시",
    "watch": "왓치",
    "water": "워터",
    "way": "웨이",
    "we": "위",
    "wear": "웨어",
    "wednesday": "웬즈데이",
    "week": "위크",
    "wet": "웻",
    "whale": "웨일",
    "what": "왓",
    "wheel": "휠",
    "where": "웨어",
    "white": "화이트",
    "why": "와이",
    "wig": "위그",
    "win": "윈",
    "window": "윈도우",
    "windy": "윈디",
    "wins": "윈즈",
    "winter": "윈터",
    "wish": "위시",
    "with": "위드",
    "wolf": "울프",
    "wonder": "원더",
    "world": "월드",
    "x": "엑스",
    "y": "와이",
    "yard": "야드",
    "yarn": "얀",
    "yellow": "옐로우",
    "yes": "예스",
    "yo": "요",
    "you": "유",
    "you're": "유어",
    "your": "유어",
    "z": "지",
    "zebra": "지브라",
    "zero": "지로우",
    "zip": "집",
    "zoo": "주",
    "lets": "렛츠",
    "let us": "렛 어스",
    "i'm": "아임",
    "it's": "잇",
    "let's": "렛츠",
    "don't": "돈트",
    "doesn't": "더즌트",
    "can't": "캔트",
    "i'll": "아일",
    "we're": "위어",
    "they're": "데어",
    "that's": "댓츠",
    "what's": "왓츠",
    "he's": "히즈",
    "she's": "쉬즈",
    "it's ok": "잇 오케이",
    "thank you": "땡크 유",
    "i am": "아이 앰",
    "is not": "이즈 낫",
    "do not": "두 낫",
    "it is": "잇 이즈",
    "this is": "디스 이즈"
  };
  const ZH = {
    "妈": "ma",
    "麻": "ma",
    "马": "ma",
    "骂": "ma",
    "八": "ba",
    "皮": "pi",
    "猫": "mao",
    "飞": "fei",
    "大": "da",
    "兔": "tu",
    "你": "ni",
    "乐": "le",
    "狗": "gou",
    "开": "kai",
    "好": "hao",
    "家": "jia",
    "七": "qi",
    "谢": "xie",
    "纸": "zhi",
    "吃": "chi",
    "书": "shu",
    "日": "ri",
    "早": "zao",
    "菜": "cai",
    "三": "san",
    "啊": "a",
    "我": "wo",
    "鹅": "e",
    "一": "yi",
    "五": "wu",
    "鱼": "yu",
    "爱": "ai",
    "妹": "mei",
    "看": "kan",
    "门": "men",
    "糖": "tang",
    "风": "feng",
    "六": "liu",
    "水": "shui",
    "四": "si",
    "十": "shi",
    "爸": "ba",
    "哥": "ge",
    "姐": "jie",
    "蓝": "lan",
    "色": "se",
    "黄": "huang",
    "绿": "lü",
    "苹": "ping",
    "果": "guo",
    "面": "mian",
    "条": "tiao",
    "红": "hong",
    "黑": "hei",
    "颜": "yan",
    "圆": "yuan",
    "形": "xing",
    "方": "fang",
    "角": "jiao",
    "星": "xing",
    "状": "zhuang",
    "二": "er",
    "数": "shu",
    "字": "zi",
    "弟": "di",
    "人": "ren",
    "手": "shou",
    "眼": "yan",
    "耳": "er",
    "脚": "jiao",
    "嘴": "zui",
    "身": "shen",
    "体": "ti",
    "帽": "mao",
    "子": "zi",
    "裤": "ku",
    "鞋": "xie",
    "袜": "wa",
    "衣": "yi",
    "服": "fu",
    "晴": "qing",
    "下": "xia",
    "雨": "yu",
    "冷": "leng",
    "热": "re",
    "天": "tian",
    "气": "qi",
    "香": "xiang",
    "蕉": "jiao",
    "橘": "ju",
    "葡": "pu",
    "萄": "tao",
    "草": "cao",
    "莓": "mei",
    "象": "xiang",
    "猴": "hou",
    "鸟": "niao",
    "动": "dong",
    "物": "wu",
    "积": "ji",
    "木": "mu",
    "球": "qiu",
    "娃": "wa",
    "汽": "qi",
    "车": "che",
    "玩": "wan",
    "具": "ju",
    "高": "gao",
    "兴": "xing",
    "难": "nang",
    "过": "uo",
    "累": "lei",
    "饿": "e",
    "喝": "he",
    "跑": "pao",
    "走": "zou",
    "睡": "shui",
    "觉": "jiao",
    "作": "zuo",
    "笔": "bi",
    "包": "bao",
    "老": "lao",
    "师": "shi",
    "桌": "zhuo",
    "火": "huo",
    "机": "ji",
    "自": "zi",
    "行": "xing",
    "船": "chuan",
    "交": "jiao",
    "通": "tong",
    "今": "jin",
    "明": "ming",
    "昨": "zuo",
    "上": "shang",
    "时": "shi",
    "间": "jian",
    "买": "mai",
    "爬": "pa",
    "杯": "bei",
    "花": "hua",
    "洗": "xi",
    "九": "jiu",
    "叫": "jiao",
    "粥": "zhou",
    "坐": "zuo",
    "再": "zai",
    "见": "jian",
    "朋": "peng",
    "友": "you",
    "多": "duo",
    "少": "shao",
    "要": "yao",
    "请": "qing",
    "不": "bu",
    "两": "liang",
    "个": "ge",
    "么": "me",
    "也": "ye",
    "了": "le",
    "亮": "liang",
    "什": "shen",
    "他": "ta",
    "们": "men",
    "会": "hui",
    "伞": "san",
    "做": "zuo",
    "停": "ting",
    "公": "gong",
    "共": "gong",
    "几": "ji",
    "加": "jia",
    "去": "qu",
    "只": "zhi",
    "可": "ke",
    "叶": "ye",
    "名": "ming",
    "吗": "ma",
    "听": "ting",
    "和": "he",
    "唱": "chang",
    "喜": "xi",
    "回": "hui",
    "园": "yuan",
    "在": "zai",
    "块": "kuai",
    "外": "wai",
    "太": "tai",
    "奶": "nai",
    "学": "xue",
    "它": "ta",
    "安": "an",
    "小": "xiao",
    "巴": "ba",
    "张": "zhang",
    "彩": "cai",
    "很": "hen",
    "得": "de",
    "心": "xin",
    "快": "kuai",
    "慢": "man",
    "户": "hu",
    "拾": "shi",
    "拿": "na",
    "收": "shou",
    "新": "xin",
    "是": "shi",
    "晚": "wan",
    "有": "you",
    "期": "qi",
    "朵": "duo",
    "来": "lai",
    "林": "lin",
    "校": "xiao",
    "次": "ci",
    "欢": "huan",
    "歌": "ge",
    "油": "you",
    "点": "dian",
    "现": "xian",
    "甜": "tian",
    "生": "sheng",
    "用": "yong",
    "画": "hua",
    "白": "bai",
    "的": "de",
    "睛": "jing",
    "礼": "li",
    "空": "kong",
    "穿": "chuan",
    "窗": "chuang",
    "笑": "xiao",
    "第": "di",
    "米": "mi",
    "糕": "gao",
    "给": "gei",
    "虹": "hong",
    "蛋": "dan",
    "认": "ren",
    "识": "shi",
    "说": "shuo",
    "起": "qi",
    "跳": "tiao",
    "躲": "duo",
    "边": "bian",
    "还": "hai",
    "这": "zhe",
    "进": "jin",
    "送": "song",
    "里": "li",
    "重": "zhong",
    "钱": "qian",
    "长": "chang",
    "阿": "a",
    "饭": "fan",
    "骑": "qi",
    "鸭": "ya",
    "桥": "qiao",
    "游": "you",
    "群": "qun",
    "永": "yong",
    "祝": "zhu",
    "放": "fang",
    "准": "zhun",
    "真": "zhen",
    "奇": "qi",
    "怪": "guai",
    "满": "man",
    "中": "zhong",
    "习": "xi",
    "儿": "er",
    "先": "xian",
    "关": "guan",
    "到": "dao",
    "力": "li",
    "努": "nu",
    "吧": "ba",
    "团": "tuan",
    "困": "kun",
    "国": "guo",
    "土": "tu",
    "地": "di",
    "奋": "fen",
    "室": "shi",
    "干": "gan",
    "怎": "zen",
    "情": "qing",
    "想": "xiang",
    "教": "jiao",
    "文": "wen",
    "旅": "lv",
    "曜": "yao",
    "月": "yue",
    "样": "yang",
    "棒": "bang",
    "汁": "zhi",
    "没": "mei",
    "牛": "niu",
    "系": "xi",
    "试": "shi",
    "金": "jin",
    "阴": "yin",
    "雪": "xue",
    "饺": "jiao",
    "饼": "bing",
    "岁": "sui",
    "王": "wang",
    "李": "li",
    "阳": "yang",
    "光": "guang",
    "晶": "jing"
  };
  const JK = {
    "桜": "さくら",
    "空": "そら",
    "花": "はな",
    "菜": "な",
    "葉": "は",
    "見": "み",
    "日": "にち",
    "曜": "よう",
    "月": "げつ",
    "火": "か",
    "水": "すい",
    "木": "もく",
    "金": "きん",
    "土": "ど",
    "先": "せん",
    "生": "せい",
    "今": "いま",
    "何": "なに"
  };
  const JAW = {
    "日曜日": "にちようび",
    "月曜日": "げつようび",
    "火曜日": "かようび",
    "水曜日": "すいようび",
    "木曜日": "もくようび",
    "金曜日": "きんようび",
    "土曜日": "どようび"
  };

  /* ---------------- 한글 조립 ---------------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  function jamo(cho, jung, jong) {
    const c = CHO.indexOf(cho), v = JUNG.indexOf(jung), j = JONG.indexOf(jong || '');
    if (c < 0 || v < 0) return '';
    return String.fromCharCode(0xAC00 + c * 588 + v * 28 + (j < 0 ? 0 : j));
  }
  function split(ch) {
    const code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return null;
    const i = code - 0xAC00;
    return { cho: CHO.charAt(Math.floor(i / 588)), jung: JUNG.charAt(Math.floor((i % 588) / 28)), jong: JONG[i % 28] };
  }
  /* 앞 글자에 받침을 붙인다 (촉음·ん) */
  function addCoda(out, coda) {
    if (!out) return jamo('ㅇ', 'ㅡ', coda);
    const s = split(out.charAt(out.length - 1));
    if (!s || s.jong) return out + jamo('ㅇ', 'ㅡ', coda);
    return out.slice(0, -1) + jamo(s.cho, s.jung, coda);
  }

  /* ---------------- 일본어: 가나 → 한글 ---------------- */
  const KANA = {
    'あ': '아', 'い': '이', 'う': '우', 'え': '에', 'お': '오',
    'か': '카', 'き': '키', 'く': '쿠', 'け': '케', 'こ': '코',
    'が': '가', 'ぎ': '기', 'ぐ': '구', 'げ': '게', 'ご': '고',
    'さ': '사', 'し': '시', 'す': '스', 'せ': '세', 'そ': '소',
    'ざ': '자', 'じ': '지', 'ず': '즈', 'ぜ': '제', 'ぞ': '조',
    'た': '타', 'ち': '치', 'つ': '츠', 'て': '테', 'と': '토',
    'だ': '다', 'ぢ': '지', 'づ': '즈', 'で': '데', 'ど': '도',
    'な': '나', 'に': '니', 'ぬ': '누', 'ね': '네', 'の': '노',
    'は': '하', 'ひ': '히', 'ふ': '후', 'へ': '헤', 'ほ': '호',
    'ば': '바', 'び': '비', 'ぶ': '부', 'べ': '베', 'ぼ': '보',
    'ぱ': '파', 'ぴ': '피', 'ぷ': '푸', 'ぺ': '페', 'ぽ': '포',
    'ま': '마', 'み': '미', 'む': '무', 'め': '메', 'も': '모',
    'や': '야', 'ゆ': '유', 'よ': '요',
    'ら': '라', 'り': '리', 'る': '루', 'れ': '레', 'ろ': '로',
    'わ': '와', 'を': '오', 'ん': 'ㄴ', 'ゔ': '부'
  };
  const YOON = {
    'きゃ': '캬', 'きゅ': '큐', 'きょ': '쿄', 'しゃ': '샤', 'しゅ': '슈', 'しょ': '쇼',
    'ちゃ': '차', 'ちゅ': '추', 'ちょ': '초', 'にゃ': '냐', 'にゅ': '뉴', 'にょ': '뇨',
    'ひゃ': '햐', 'ひゅ': '휴', 'ひょ': '효', 'みゃ': '먀', 'みゅ': '뮤', 'みょ': '묘',
    'りゃ': '랴', 'りゅ': '류', 'りょ': '료', 'ぎゃ': '갸', 'ぎゅ': '규', 'ぎょ': '교',
    'じゃ': '자', 'じゅ': '주', 'じょ': '조', 'びゃ': '뱌', 'びゅ': '뷰', 'びょ': '뵤',
    'ぴゃ': '파', 'ぴゅ': '퓨', 'ぴょ': '표', 'しぇ': '셰', 'ちぇ': '체', 'じぇ': '제',
    'ふぁ': '파', 'ふぃ': '피', 'ふぇ': '페', 'ふぉ': '포', 'てぃ': '티', 'でぃ': '디',
    'うぃ': '위', 'うぇ': '웨', 'うぉ': '워', 'ゔぁ': '바'
  };
  const SMALL = 'ゃゅょぁぃぅぇぉ';
  function kata2hira(t) {
    let o = '';
    for (let i = 0; i < t.length; i++) {
      const c = t.charCodeAt(i);
      if (c >= 0x30A1 && c <= 0x30F6) o += String.fromCharCode(c - 0x60);
      else o += t.charAt(i);
    }
    return o;
  }
  function jaRead(text) {
    let t = String(text || '');
    Object.keys(JAW).forEach(w => { t = t.split(w).join(JAW[w]); });
    /* 한자는 가나로 펼친다 */
    t = t.replace(/[\u4E00-\u9FFF]/g, ch => JK[ch] || '');
    t = kata2hira(t);
    let out = '';
    for (let i = 0; i < t.length; i++) {
      const ch = t.charAt(i), nx = t.charAt(i + 1);
      if (ch === 'っ') { out = addCoda(out, 'ㅅ'); continue; }
      if (ch === 'ー') { continue; }
      if (ch === 'う' && out) {
        const s0 = split(out.charAt(out.length - 1));
        if (s0 && 'ㅗㅜㅛㅠ'.indexOf(s0.jung) >= 0) continue;   /* おう·うう·ょう 장음 생략 */
      }
      if (ch === 'い' && out) {
        const s1 = split(out.charAt(out.length - 1));
        if (s1 && s1.jung === 'ㅔ') continue;                          /* えい 장음 생략 */
      }
      if (ch === 'ん') { out = addCoda(out, 'ㄴ'); continue; }
      /* 조사 は(와)·へ(에) — 뒤가 띄어쓰기·문장부호·끝이면 조사로 본다 */
      const particle = !nx || /[\s。、！？!?,.]/.test(nx);
      if (particle && ch === 'は') { out += '와'; continue; }
      if (particle && ch === 'へ') { out += '에'; continue; }
      if (nx && SMALL.indexOf(nx) >= 0 && YOON[ch + nx]) { out += YOON[ch + nx]; i++; continue; }
      if (KANA[ch]) { out += KANA[ch]; continue; }
      if (ch === ' ' || ch === '　') { out += ' '; continue; }
      if (/[。、！？!?,.「」（）()]/.test(ch)) { out += ch; continue; }
      out += '';
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  /* ---------------- 중국어: 병음 → 한글 ---------------- */
  const PIN = [
    ['zh', 'ㅈ'], ['ch', 'ㅊ'], ['sh', 'ㅅ'], ['b', 'ㅂ'], ['p', 'ㅍ'], ['m', 'ㅁ'], ['f', 'ㅍ'],
    ['d', 'ㄷ'], ['t', 'ㅌ'], ['n', 'ㄴ'], ['l', 'ㄹ'], ['g', 'ㄱ'], ['k', 'ㅋ'], ['h', 'ㅎ'],
    ['j', 'ㅈ'], ['q', 'ㅊ'], ['x', 'ㅅ'], ['r', 'ㄹ'], ['z', 'ㅈ'], ['c', 'ㅊ'], ['s', 'ㅅ']
  ];
  const FIN = {
    a: [['ㅏ', '']], o: [['ㅗ', '']], e: [['ㅓ', '']], i: [['ㅣ', '']], u: [['ㅜ', '']], 'ü': [['ㅟ', '']], v: [['ㅟ', '']],
    ai: [['ㅏ', ''], ['ㅣ', '']], ei: [['ㅔ', ''], ['ㅣ', '']], ao: [['ㅏ', ''], ['ㅗ', '']], ou: [['ㅗ', ''], ['ㅜ', '']],
    an: [['ㅏ', 'ㄴ']], en: [['ㅓ', 'ㄴ']], ang: [['ㅏ', 'ㅇ']], eng: [['ㅓ', 'ㅇ']], ong: [['ㅗ', 'ㅇ']], er: [['ㅓ', 'ㄹ']],
    ia: [['ㅑ', '']], ie: [['ㅖ', '']], iao: [['ㅑ', ''], ['ㅗ', '']], iu: [['ㅣ', ''], ['ㅜ', '']], ian: [['ㅖ', 'ㄴ']], 'in': [['ㅣ', 'ㄴ']],
    iang: [['ㅑ', 'ㅇ']], ing: [['ㅣ', 'ㅇ']], iong: [['ㅠ', 'ㅇ']],
    ua: [['ㅘ', '']], uo: [['ㅝ', '']], uai: [['ㅘ', ''], ['ㅣ', '']], ui: [['ㅟ', '']], uan: [['ㅘ', 'ㄴ']], un: [['ㅜ', 'ㄴ']],
    uang: [['ㅘ', 'ㅇ']], ueng: [['ㅜ', 'ㅇ']], 'üe': [['ㅞ', '']], 'üan': [['ㅞ', 'ㄴ']], 'ün': [['ㅟ', 'ㄴ']],
    ve: [['ㅞ', '']], van: [['ㅞ', 'ㄴ']], vn: [['ㅟ', 'ㄴ']], 'io': [['ㅛ', '']], 'ia': [['ㅑ', '']]
  };
  const WHOLE = {
    yi: '이', ya: '야', ye: '예', yao: '야오', you: '유', yan: '옌', yin: '인', yang: '양', ying: '잉', yong: '용',
    yu: '위', yue: '웨', yuan: '위안', yun: '윈', yo: '요',
    wu: '우', wa: '와', wo: '워', wai: '와이', wei: '웨이', wan: '완', wen: '원', wang: '왕', weng: '웡'
  };
  function tone0(s) {
    return String(s).replace(/[āáǎà]/g, 'a').replace(/[ēéěè]/g, 'e').replace(/[īíǐì]/g, 'i')
      .replace(/[ōóǒò]/g, 'o').replace(/[ūúǔù]/g, 'u').replace(/[ǖǘǚǜ]/g, 'ü');
  }
  const PY_FIN_KEYS = ['iang', 'iong', 'uang', 'ueng', 'üan', 'ian', 'iao', 'uai', 'uan', 'ang', 'eng', 'ing', 'ong',
    'ai', 'ei', 'ao', 'ou', 'an', 'en', 'er', 'ia', 'ie', 'iu', 'in', 'ua', 'uo', 'ui', 'un', 'üe', 'ün', 'ng',
    'a', 'o', 'e', 'i', 'u', 'ü', 'v', 'n', 'm'];
  const PY_INI_KEYS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
  /* 병음 덩어리(māma, píngguǒ)를 음절 단위로 나눈다 */
  function pySplit(s) {
    const t = tone0(String(s || '')).toLowerCase();
    const out = [];
    let i = 0;
    while (i < t.length) {
      if (!/[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(t.charAt(i))) { i++; continue; }
      let j = i;
      const ini = PY_INI_KEYS.filter(k => t.startsWith(k, i))[0] || '';
      if (ini) j += ini.length;
      let fin = '';
      for (let k = 0; k < PY_FIN_KEYS.length; k++) {
        const f = PY_FIN_KEYS[k];
        if (t.startsWith(f, j)) { fin = f; break; }
      }
      if (!fin) { i++; continue; }
      out.push(t.slice(i, j + fin.length));
      i = j + fin.length;
    }
    return out;
  }
  function pySyl(raw) {
    const s = tone0(raw).toLowerCase().replace(/[^a-zü]/g, '');
    if (!s) return '';
    if (WHOLE[s]) return WHOLE[s];
    let ini = '', re = '';
    for (let i = 0; i < PIN.length; i++) {
      if (s.indexOf(PIN[i][0]) === 0) { ini = PIN[i][1]; re = s.slice(PIN[i][0].length); break; }
    }
    if (!re) { re = s; ini = ''; }
    if (!ini && s.charAt(0) === 'y') { re = 'i' + s.slice(1); ini = ''; }
    if (!ini && s.charAt(0) === 'w') { re = 'u' + s.slice(1); ini = ''; }
    /* j q x 뒤의 u 는 ü */
    if (/^[ㅈㅊㅅ]$/.test(ini) && raw && /(?:j|q|x)/.test(s)) {
      if (re.charAt(0) === 'u') re = 'ü' + re.slice(1);
    }
    if (ini === 'ㄹ' && re === 'i' && /^r/i.test(s)) { /* ri → 리 */ }
    /* zh ch sh r z c s 뒤 i 는 '으' */
    if (re === 'i' && /^(zh|ch|sh|r|z|c|s)/.test(s)) return ini === 'ㄹ' ? '리' : jamo(ini, 'ㅡ');
    let seg = FIN[re];
    if (!seg) {
      /* 모르는 조합은 글자별로 */
      seg = (FIN[re.charAt(0)] || [['ㅡ', '']]).slice();
    }
    let out = '';
    seg.forEach((p, i) => {
      out += jamo(i === 0 ? (ini || 'ㅇ') : 'ㅇ', p[0], p[1]);
    });
    return out;
  }
  function zhRead(text) {
    const t = String(text || '');
    if (!/[\u4E00-\u9FFF]/.test(t)) {
      /* 병음만 있는 말 */
      return t.split(/\s+/).filter(Boolean).map(w => pySplit(w).map(sy => pySyl(sy)).join('')).join(' ').trim();
    }
    let out = '';
    let run = '';
    const flush = () => {
      if (!run) return;
      out += run.length <= 3 && /^[\u4E00-\u9FFF]+$/.test(run) ? run.split('').map(c => out1(c)).join('') : run.split('').map(c => out1(c)).join(' ');
      run = '';
    };
    const out1 = c => (/[\u4E00-\u9FFF]/.test(c) ? pySyl(ZH[c] || '') : c);
    for (let i = 0; i < t.length; i++) {
      const c = t.charAt(i);
      if (/[\u4E00-\u9FFF]/.test(c)) { run += c; continue; }
      flush();
      out += c;
    }
    flush();
    return out.replace(/\s+/g, ' ').trim();
  }

  /* ---------------- 영어: 규칙 변환 (사전에 없을 때만) ---------------- */
  const EONS = {
    b: ['ㅂ'], p: ['ㅍ'], m: ['ㅁ'], f: ['ㅍ'], v: ['ㅂ'], d: ['ㄷ'], t: ['ㅌ'], n: ['ㄴ'], l: ['ㄹ'],
    g: ['ㄱ'], k: ['ㅋ'], h: ['ㅎ'], j: ['ㅈ'], z: ['ㅈ'], s: ['ㅅ'], w: ['ㅇ'], y: ['ㅇ'], r: ['ㄹ'],
    c: ['ㅋ'], x: ['ㅅ'], q: ['ㅋ']
  };
  const EV = [['igh', '아이'], ['eigh', '에이'], ['ough', '오'], ['air', '에어'], ['ear', '이어'], ['eer', '이어'],
    ['oo', '우'], ['ou', '아우'], ['ow', '오우'], ['oi', '오이'], ['oy', '오이'], ['oa', '오우'], ['oe', '오우'],
    ['ee', '이'], ['ea', '이'], ['ai', '에이'], ['ay', '에이'], ['au', '오'], ['aw', '오'], ['ei', '에이'],
    ['ey', '에이'], ['ie', '아이'], ['ue', '유'], ['ui', '우이'], ['ar', '아'], ['er', '어'], ['ir', '어'],
    ['ur', '어'], ['or', '오'], ['a', '애'], ['e', '에'], ['i', '이'], ['o', '아'], ['u', '어'], ['y', '이']];
  const EV1 = { '에이': ['ㅔ', ''], '아이': ['ㅏ', ''], '오이': ['ㅗ', ''], '오우': ['ㅗ', ''], '아우': ['ㅏ', ''],
    '이': ['ㅣ', ''], '오': ['ㅗ', ''], '아': ['ㅏ', ''], '애': ['ㅐ', ''], '에': ['ㅔ', ''], '어': ['ㅓ', ''],
    '우': ['ㅜ', ''], '유': ['ㅠ', ''], '에어': ['ㅔ', ''] };
  const ECODA = { b: 'ㅂ', p: 'ㅂ', d: 'ㄷ', t: 'ㅅ', s: 'ㅅ', k: 'ㄱ', g: 'ㄱ', c: 'ㄱ', n: 'ㄴ', m: 'ㅁ', l: 'ㄹ', f: 'ㅍ', v: 'ㅂ', z: 'ㅈ', x: 'ㄱ' };
  function enRule(word) {
    let w = String(word || '').toLowerCase().replace(/[^a-z']/g, '').replace(/'s$/, '').replace(/'/g, '');
    if (!w) return '';
    if (w.length > 3 && /[^aeiou]e$/.test(w)) w = w.slice(0, -1);   /* 묵음 e */
    w = w.replace(/([bcdfgklmnprstvz])\1/g, '$1');
    let out = '', i = 0;
    while (i < w.length) {
      const rest = w.slice(i);
      let onset = '';
      const m = rest.match(/^(sh|ch|th|ph|wh|ck|ng|qu|[a-z])/);
      if (m) {
        const o = m[1];
        i += o.length;
        if (o === 'ck') { out = addCoda(out, 'ㄱ'); continue; }
        if (o === 'ng') { out = addCoda(out, 'ㅇ'); continue; }
        if (o === 'sh') onset = 'ㅅ';
        else if (o === 'ch') onset = 'ㅊ';
        else if (o === 'th') onset = 'ㅅ';
        else if (o === 'ph') onset = 'ㅍ';
        else if (o === 'wh') onset = 'ㅇ';
        else if (o === 'qu') onset = 'ㅋ';
        else if (EONS[o]) onset = EONS[o][0];
      }
      const rest2 = w.slice(i);
      let v = null, vlen = 0;
      for (let k = 0; k < EV.length; k++) {
        if (rest2.indexOf(EV[k][0]) === 0) { v = EV[k][1]; vlen = EV[k][0].length; break; }
      }
      if (!v) {
        const c = w.charAt(i);
        if (ECODA[c]) out = addCoda(out, ECODA[c]);
        i++;
        continue;
      }
      i += vlen;
      const nx = w.slice(i);
      let coda = '';
      if (nx && !/^[aeiouy]/.test(nx)) {
        const m2 = nx.match(/^(sh|ch|th|ck|ng|st|nd|mp|[a-z])/);
        if (m2) {
          const o = m2[1];
          const after = nx.slice(o.length);
          if (!after) { coda = ECODA[o.charAt(0)] || ''; i += o.length; }
          else if (/^[aeiouy]/.test(after)) { /* 다음 음절 초성으로 */ }
          else { coda = ECODA[o.charAt(0)] || ''; i += o.length; }
        }
      }
      const p = EV1[v] || ['ㅡ', ''];
      out += jamo(onset || 'ㅇ', p[0], coda);
      if (v === '에이' || v === '아이' || v === '오이' || v === '오우' || v === '아우') out += jamo('ㅇ', v === '에이' ? 'ㅣ' : v === '아이' ? 'ㅣ' : v === '오이' ? 'ㅣ' : v === '오우' ? 'ㅜ' : 'ㅜ');
    }
    return out;
  }

  /* ---------------- 공개 ---------------- */
  function enRead(text) {
    const toks = String(text || '').match(/[A-Za-z]+(?:'[a-z]+)?/g) || [];
    return toks.map(t => {
      const k = t.toLowerCase();
      if (EN[k]) return EN[k];
      if (EN[k.replace(/'s$/, '')]) return EN[k.replace(/'s$/, '')];
      return enRule(k);
    }).join(' ').trim();
  }
  function read(text, lang) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return '';
    if (lang === 'ja') return jaRead(t);
    if (lang === 'zh') return zhRead(t);
    return enRead(t);
  }
  return { read: read, en: EN, zh: ZH, ja: jaRead, py: pySyl, split: pySplit };
})();
