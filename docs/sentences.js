// 句子產生器例句庫：basic＝1200 基本字、b5＝康軒 B5 單字、news＝國際新聞原句（含來源）
const SENT = [
{
"id": "simple-present",
"name": "現在簡單式",
"aliases": [
"現在簡單式",
"簡單現在式",
"現在式",
"present simple",
"simple present",
"第三人稱單數",
"三單",
"does",
"do does",
"be動詞",
"am is are"
],
"legend": [
{
"c": 1,
"label": "be 動詞 am / is / are"
},
{
"c": 2,
"label": "一般動詞（三單加 -s / -es）"
},
{
"c": 3,
"label": "助動詞 do / does（否定、疑問）"
}
],
"basic": [
{
"en": "My brother {2:plays} basketball after school every day.",
"zh": "我哥哥每天放學後{2:打}籃球。"
},
{
"en": "{3:Does} your sister like cats?",
"zh": "你妹妹喜歡貓{3:嗎}？"
},
{
"en": "We {3:don't} have classes on Sundays.",
"zh": "我們星期天{3:不}上課。"
},
{
"en": "Mr. Lin {1:is} our new English teacher.",
"zh": "林老師{1:是}我們的新英文老師。"
},
{
"en": "The store {2:opens} at nine in the morning.",
"zh": "那家店早上九點{2:開門}。"
},
{
"en": "{1:Are} your parents at home on weekends?",
"zh": "你爸媽週末{1:在}家嗎？"
},
{
"en": "My cat {3:doesn't} eat fish.",
"zh": "我的貓{3:不}吃魚。"
},
{
"en": "She usually {2:watches} TV before dinner.",
"zh": "她通常在晚餐前{2:看}電視。"
},
{
"en": "I {1:am} thirteen, and my brother {1:is} ten.",
"zh": "我十三歲，我弟弟十歲。"
},
{
"en": "Ben {2:goes} to school by bus every morning.",
"zh": "Ben 每天早上{2:搭}公車上學。"
}
],
"b5": [
{
"en": "My uncle {1:is} an engineer, and he {2:works} in Hsinchu.",
"zh": "我叔叔{1:是}工程師，他在新竹{2:工作}。"
},
{
"en": "The dentist {2:checks} my teeth twice a year.",
"zh": "牙醫每年{2:檢查}我的牙齒兩次。"
},
{
"en": "{3:Do} you speak any foreign languages?",
"zh": "你會說任何外語{3:嗎}？"
},
{
"en": "This shop {2:offers} a discount to students every Friday.",
"zh": "這家店每週五{2:提供}學生折扣。"
},
{
"en": "My sister {3:doesn't} have a sweet tooth.",
"zh": "我姊姊{3:不}愛吃甜食。"
},
{
"en": "Honest people {3:don't} cheat on tests.",
"zh": "誠實的人考試{3:不}作弊。"
}
],
"news": [
{
"en": "When lines {2:form} in parks they{1:'re} usually for the playground.",
"zh": "公園裡{2:排起}隊伍時，通常{1:是}為了玩遊樂設施。",
"outlet": "NPR",
"title": "At this Little Free Bakery in Austin, neighbors come for the pastries and stay for community connection",
"date": "2026-11-25",
"url": "https://www.npr.org/2026/11/25/nx-s1-6005522/little-free-bakery-austin-community-connection"
},
{
"en": "Here with neutrinos, we {3:don't} know what the future {1:is}.",
"zh": "至於微中子，我們{3:不}知道未來會{1:是}什麼樣子。",
"outlet": "NPR",
"title": "Scientists install sensors in Lake Superior to spot and study 'ghost particles'",
"date": "2026-12-08",
"url": "https://www.npr.org/2026/12/08/nx-s1-6052466/scientists-install-sensors-in-lake-superior-to-spot-and-study-ghost-particles"
}
]
},
{
"id": "present-cont",
"name": "現在進行式",
"aliases": [
"現在進行式",
"進行式",
"現在進行",
"present continuous",
"present progressive",
"be + V-ing",
"V-ing",
"正在",
"now",
"right now"
],
"legend": [
{
"c": 1,
"label": "be 動詞 am / is / are"
},
{
"c": 2,
"label": "V-ing（現在分詞）"
},
{
"c": 3,
"label": "時間線索（now / Look! / Listen!）"
}
],
"basic": [
{
"en": "{3:Look}! The baby {1:is} {2:sleeping} on the sofa.",
"zh": "{3:你看}！寶寶{1:正在}沙發上{2:睡覺}。"
},
{
"en": "I {1:am} {2:doing} my homework {3:now}.",
"zh": "我{3:現在}{1:正在}{2:寫}功課。"
},
{
"en": "{1:Are} you {2:watching} TV {3:right now}?",
"zh": "你{3:現在}{1:正在}{2:看}電視嗎？"
},
{
"en": "My parents {1:are} {2:cooking} dinner in the kitchen.",
"zh": "我爸媽{1:正在}廚房{2:煮}晚餐。"
},
{
"en": "Tom {1:isn't} {2:playing} games. He {1:is} {2:reading} a book.",
"zh": "Tom {1:沒在}{2:玩}遊戲，他{1:正在}{2:看}書。"
},
{
"en": "{3:Listen}! Someone {1:is} {2:singing} next door.",
"zh": "{3:你聽}！隔壁有人{1:正在}{2:唱歌}。"
},
{
"en": "What {1:are} the children {2:doing} in the park?",
"zh": "孩子們{1:正在}公園裡{2:做}什麼？"
},
{
"en": "It {1:is} {2:raining} hard outside {3:now}.",
"zh": "外面{3:現在}{1:正在}{2:下}大雨。"
},
{
"en": "We {1:are} {2:having} lunch with our classmates.",
"zh": "我們{1:正在}和同學{2:吃}午餐。"
}
],
"b5": [
{
"en": "The kids {1:are} {2:baking} cookies for the school fair.",
"zh": "孩子們{1:正在}為園遊會{2:烤}餅乾。"
},
{
"en": "{3:Look}! A butterfly {1:is} {2:flying} over the flowers.",
"zh": "{3:你看}！有隻蝴蝶{1:正在}花叢上{2:飛}。"
},
{
"en": "My dad {1:is} {2:painting} the wall pink {3:now}.",
"zh": "我爸爸{3:現在}{1:正在}把牆{2:漆}成粉紅色。"
},
{
"en": "{3:Listen}! The students {1:are} {2:repeating} the new words after the teacher.",
"zh": "{3:你聽}！學生們{1:正在}跟著老師{2:複誦}新單字。"
},
{
"en": "Grandma {1:is} {2:frying} potatoes in the kitchen.",
"zh": "奶奶{1:正在}廚房{2:炸}馬鈴薯。"
},
{
"en": "The shopkeeper {1:is} {2:talking} with my mom {3:now}.",
"zh": "店老闆{3:現在}{1:正在}和我媽媽{2:聊天}。"
}
],
"news": [
{
"en": "Conservationists {1:are} {2:celebrating} the release of a pair of beavers as part of a milestone wildlife project in Staffordshire.",
"zh": "保育人士{1:正在}{2:慶祝}斯塔福郡一項里程碑式野生動物計畫野放了一對河狸。",
"outlet": "BBC News",
"title": "Conservationists' delight at Craddocks Moss beaver release",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cx7v22r4g0mdo"
},
{
"en": "Scientists {1:are} {2:hunting} for neutrinos deep in Lake Superior.",
"zh": "科學家{1:正在}蘇必略湖深處{2:搜尋}微中子。",
"outlet": "NPR",
"title": "Scientists install sensors in Lake Superior to spot and study 'ghost particles'",
"date": "2026-12-08",
"url": "https://www.npr.org/2026/12/08/nx-s1-6052466/scientists-install-sensors-in-lake-superior-to-spot-and-study-ghost-particles"
},
{
"en": "In one North Carolina county, a dog {1:is} {2:helping} out.",
"zh": "在北卡羅來納州的一個郡，有一隻狗{1:正在}{2:幫忙}。",
"outlet": "NPR",
"title": "A North Carolina county uses a dog to smell for water pollution",
"date": "2026-12-14",
"url": "https://www.npr.org/2026/12/14/nx-s1-6068176/a-dog-is-used-to-smell-for-water-pollution-by-a-north-carolina-county"
},
{
"en": "The sanderlings {1:are} still {2:following} the shoreline, already beyond the reach of my binoculars.",
"zh": "三趾濱鷸仍{1:在}沿著海岸線{2:移動}，已經超出我望遠鏡看得到的範圍。",
"outlet": "The Guardian",
"title": "Country diary: Back and forth go the sanderlings, like the Keystone Cops | Lev Parikian",
"date": "2026-12-17",
"url": "https://www.theguardian.com/environment/2026/dec/17/country-diary-back-and-forth-go-the-sanderlings-like-the-keystone-cops"
}
]
},
{
"id": "simple-past",
"name": "過去簡單式",
"aliases": [
"過去簡單式",
"簡單過去式",
"過去式",
"past simple",
"simple past",
"was were",
"did",
"didn't",
"不規則動詞",
"規則動詞 -ed"
],
"legend": [
{
"c": 1,
"label": "be 動詞過去式 was / were"
},
{
"c": 2,
"label": "過去式動詞（-ed／不規則）"
},
{
"c": 3,
"label": "助動詞 did / didn't"
}
],
"basic": [
{
"en": "I {2:visited} my grandmother last Sunday.",
"zh": "我上週日{2:去看了}奶奶。"
},
{
"en": "We {1:were} at the beach yesterday afternoon.",
"zh": "我們昨天下午{1:在}海邊。"
},
{
"en": "{3:Did} you see the movie last night?",
"zh": "你昨晚{3:有}看那部電影嗎？"
},
{
"en": "She {3:didn't} go to school yesterday because she {1:was} sick.",
"zh": "她昨天{3:沒}去上學，因為她生病了。"
},
{
"en": "My father {2:bought} a new bike for me last week.",
"zh": "我爸爸上週{2:買了}一台新腳踏車給我。"
},
{
"en": "It {1:was} cold and windy two days ago.",
"zh": "兩天前天氣又冷風又大。"
},
{
"en": "Tom {2:ate} three hamburgers for lunch yesterday.",
"zh": "Tom 昨天午餐{2:吃了}三個漢堡。"
},
{
"en": "Where {1:were} you at eight last night?",
"zh": "你昨晚八點{1:在}哪裡？"
},
{
"en": "The students {2:played} soccer after school.",
"zh": "學生們放學後{2:踢了}足球。"
}
],
"b5": [
{
"en": "We {2:celebrated} Christmas Eve at my uncle's house last year.",
"zh": "我們去年在叔叔家{2:慶祝}平安夜。"
},
{
"en": "The delivery man {2:came} to our door an hour ago.",
"zh": "送貨員一小時前{2:來到}我們家門口。"
},
{
"en": "I {2:broke} the cup by accident this morning.",
"zh": "我今天早上不小心{2:打破了}杯子。"
},
{
"en": "{3:Did} the store offer any discounts last weekend?",
"zh": "那家店上週末{3:有}打折嗎？"
},
{
"en": "My grandfather {1:was} a soldier when he {1:was} young.",
"zh": "我爺爺年輕時{1:是}軍人。"
},
{
"en": "Nobody {2:laughed} at his idea in the meeting.",
"zh": "會議上沒有人{2:嘲笑}他的想法。"
}
],
"news": [
{
"en": "He {1:was} born in Devon but {2:moved} to the Midlands with his family because a slow internet connection {1:was} affecting his gaming.",
"zh": "他在德文郡出生，但因為網路太慢影響他打電玩，就和家人{2:搬到了}英格蘭中部。",
"outlet": "BBC News",
"title": "UEFA eEuropean Championship: England's eLions team win tournament",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c65y110zw4xwo"
},
{
"en": "They {2:found} that while there {1:were} plenty of rocks, the snails {2:ignored} them in favor of something harder to find - bivalves.",
"zh": "他們{2:發現}，雖然石頭很多，蝸牛卻{2:不理}石頭，偏愛更難找的東西——雙殼貝。",
"outlet": "NPR",
"title": "Snails are selective with their shell adornments",
"date": "2026-12-14",
"url": "https://www.npr.org/2026/12/14/nx-s1-6071962/snail-are-selective-with-their-shell-adornments"
},
{
"en": "These {1:were} first {2:noticed} by Galileo Galilei more than 400 years ago.",
"zh": "這些最早是在 400 多年前被伽利略{2:注意到}的。",
"outlet": "The Guardian",
"title": "‘Billions of pixels’: zoom in and explore Nasa’s astounding new images of the cosmos",
"date": "2026-12-17",
"url": "https://www.theguardian.com/science/ng-interactive/2026/dec/17/billions-of-pixels-zoom-in-and-explore-nasas-astounding-new-images-of-the-cosmos"
}
]
},
{
"id": "past-cont",
"name": "過去進行式",
"aliases": [
"過去進行式",
"過去進行",
"進行式",
"past continuous",
"past progressive",
"was V-ing",
"were V-ing",
"when while",
"當…時"
],
"legend": [
{
"c": 1,
"label": "was / were"
},
{
"c": 2,
"label": "V-ing（現在分詞）"
},
{
"c": 3,
"label": "連接詞 when / while"
}
],
"basic": [
{
"en": "I {1:was} {2:taking} a shower {3:when} my mom called me.",
"zh": "媽媽打電話給我{3:的時候}，我{1:正在}{2:洗}澡。"
},
{
"en": "{3:While} Mom {1:was} {2:cooking}, Dad {1:was} {2:washing} the car.",
"zh": "媽媽{1:在}{2:煮飯}{3:的時候}，爸爸{1:正在}{2:洗}車。"
},
{
"en": "What {1:were} you {2:doing} at nine last night?",
"zh": "你昨晚九點{1:正在}{2:做}什麼？"
},
{
"en": "They {1:were} {2:playing} basketball {3:when} it started to rain.",
"zh": "開始下雨{3:的時候}，他們{1:正在}{2:打}籃球。"
},
{
"en": "She {1:wasn't} {2:sleeping} {3:when} I called her.",
"zh": "我打給她{3:的時候}，她{1:並沒有在}{2:睡覺}。"
},
{
"en": "We {1:were} {2:watching} TV {3:when} the lights went out.",
"zh": "燈熄掉{3:的時候}，我們{1:正在}{2:看}電視。"
},
{
"en": "The dog {1:was} {2:running} after a cat in the park.",
"zh": "那隻狗{1:當時正在}公園裡{2:追}一隻貓。"
},
{
"en": "{3:While} I {1:was} {2:walking} home, I met my teacher.",
"zh": "我{1:正}{2:走}路回家{3:的時候}，遇到了我的老師。"
}
],
"b5": [
{
"en": "I {1:was} {2:eating} popcorn {3:when} the movie started.",
"zh": "電影開始{3:的時候}，我{1:正在}{2:吃}爆米花。"
},
{
"en": "The kids {1:were} {2:jumping} rope {3:while} their mom {1:was} {2:baking} a cake.",
"zh": "媽媽{1:在}{2:烤}蛋糕{3:的時候}，孩子們{1:正在}{2:跳}繩。"
},
{
"en": "{3:When} the teacher came in, Tom {1:was} {2:cheating} on the test.",
"zh": "老師進來{3:的時候}，Tom {1:正在}考試{2:作弊}。"
},
{
"en": "My sister {1:was} {2:painting} a picture of a butterfly at that time.",
"zh": "我姊姊那時{1:正在}{2:畫}一幅蝴蝶的畫。"
},
{
"en": "{3:While} we {1:were} {2:having} dinner, the delivery man knocked on the door.",
"zh": "我們{1:正在}{2:吃}晚餐{3:的時候}，送貨員來敲門。"
}
],
"news": [
{
"en": "{3:While} we chatted, Allio {1:was} {2:finishing} a bowl of bean chili with elk meat.",
"zh": "我們聊天{3:的時候}，Allio {1:正在}{2:吃完}一碗加了麋鹿肉的豆子辣肉醬。",
"outlet": "NPR",
"title": "At Albuquerque's Indian Pueblo Kitchen, Native American dishes are the main course",
"date": "2026-11-26",
"url": "https://www.npr.org/2026/11/26/nx-s1-5983712/indian-pueblo-kitchen-native-american-food-albuquerque"
},
{
"en": "This time the sun {1:was} {2:shining} and we got that Caribbean feeling.",
"zh": "這次陽光{1:正}{2:燦爛地照著}，我們有種置身加勒比海的感覺。",
"outlet": "The Guardian",
"title": "‘I found the best mountain view in Europe’: readers’ favourite wild escapes in Scotland",
"date": "2026-11-13",
"url": "https://www.theguardian.com/travel/2026/nov/13/readers-favourite-wild-escapes-scotland-skye-cairngorms"
},
{
"en": "It was about -4C {3:while} Tim {1:was} {2:walking} the Cape Wrath trail.",
"zh": "Tim {1:在}{2:走}憤怒角步道{3:的時候}，氣溫大約是攝氏零下 4 度。",
"outlet": "The Guardian",
"title": "‘I found the best mountain view in Europe’: readers’ favourite wild escapes in Scotland",
"date": "2026-11-13",
"url": "https://www.theguardian.com/travel/2026/nov/13/readers-favourite-wild-escapes-scotland-skye-cairngorms"
},
{
"en": "James {1:was} {2:earning} just £10 or £15 a show, and was still overdrawn from university, {3:when} the pair first met.",
"zh": "兩人初次見面{3:的時候}，James {1:當時}每場演出只{2:賺} 10 或 15 英鎊，而且還背著大學時期的透支。",
"outlet": "BBC News",
"title": "Comedian Elis James says Rhod Gilbert paid off his overdraft",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c8e3969k2r59o"
}
]
},
{
"id": "future",
"name": "未來式",
"aliases": [
"未來式",
"未來簡單式",
"未來",
"future",
"future tense",
"will",
"be going to",
"going to",
"won't",
"將要"
],
"legend": [
{
"c": 1,
"label": "will / won't"
},
{
"c": 2,
"label": "be going to"
},
{
"c": 3,
"label": "未來時間（tomorrow / next ...）"
}
],
"basic": [
{
"en": "I {1:will} call you {3:tomorrow} morning.",
"zh": "我{3:明天}早上{1:會}打電話給你。"
},
{
"en": "We {2:are going to} visit the museum {3:next Saturday}.",
"zh": "我們{3:下週六}{2:要}去參觀博物館。"
},
{
"en": "It {1:will} rain this afternoon. Take an umbrella.",
"zh": "今天下午{1:會}下雨，帶把傘吧。"
},
{
"en": "{2:Is} she {2:going to} take the bus to school?",
"zh": "她{2:打算}搭公車上學嗎？"
},
{
"en": "My brother {1:won't} be home for dinner {3:tonight}.",
"zh": "我哥哥{3:今晚}{1:不會}回家吃晚餐。"
},
{
"en": "{1:Will} you help me with my homework?",
"zh": "你{1:願意}幫我寫功課嗎？"
},
{
"en": "They {2:aren't going to} play soccer in the rain.",
"zh": "他們{2:不打算}在雨中踢足球。"
},
{
"en": "Dad {2:is going to} cook beef noodles for us {3:tonight}.",
"zh": "爸爸{3:今晚}{2:要}煮牛肉麵給我們吃。"
},
{
"en": "I think our team {1:will} win the game.",
"zh": "我認為我們隊{1:會}贏得比賽。"
}
],
"b5": [
{
"en": "My cousin {2:is going to} be an engineer in the future.",
"zh": "我表哥將來{2:要}當工程師。"
},
{
"en": "The store {1:will} offer a big discount {3:next week}.",
"zh": "那家店{3:下週}{1:將}推出大折扣。"
},
{
"en": "We {2:are going to} celebrate Grandma's birthday {3:this weekend}.",
"zh": "我們{3:這個週末}{2:要}慶祝奶奶的生日。"
},
{
"en": "Don't worry. The delivery {1:will} arrive {3:tomorrow}.",
"zh": "別擔心，貨{3:明天}{1:就會}送到。"
},
{
"en": "I hope it {1:won't} rain {3:tomorrow}.",
"zh": "我希望{3:明天}{1:不會}下雨。"
},
{
"en": "{1:Will} you join the school fair {3:next month}?",
"zh": "你{3:下個月}{1:會}參加園遊會嗎？"
}
],
"news": [
{
"en": "The Ursid meteor shower is active between 17-26 December and {1:will} peak on the night of {3:22 December}.",
"zh": "小熊座流星雨在 12 月 17 日至 26 日間出現，並{1:將}在 {3:12 月 22 日}晚上達到高峰。",
"outlet": "BBC News",
"title": "Ursid meteor shower 2026: How and when to see it",
"date": "2026-12-15",
"url": "https://www.bbc.co.uk/weather/articles/cq99ed887zpro"
},
{
"en": "{3:Soon}, the 1-year-old pup {1:will} join the team on regular stream surveys.",
"zh": "這隻一歲的小狗{3:很快}{1:就會}加入團隊，參與定期的溪流調查。",
"outlet": "NPR",
"title": "A North Carolina county uses a dog to smell for water pollution",
"date": "2026-12-14",
"url": "https://www.npr.org/2026/12/14/nx-s1-6068176/a-dog-is-used-to-smell-for-water-pollution-by-a-north-carolina-county"
},
{
"en": "You {1:will not} need any equipment to see the Geminids — you can see them with just your eyes.",
"zh": "你{1:不會}需要任何器材就能看到雙子座流星雨——只用肉眼就看得到。",
"outlet": "NPR",
"title": "One of the biggest meteor showers of the year peaks Sunday. Here's how to see it",
"date": "2026-12-12",
"url": "https://www.npr.org/2026/12/12/nx-s1-6076837/geminids-meteor-shower-peaks"
},
{
"en": "Starting {3:Wednesday}, teens {1:will} get a scroll break reminder after every 15 minutes of continuous use of Instagram or Facebook.",
"zh": "從{3:星期三}起，青少年每連續使用 Instagram 或 Facebook 15 分鐘，{1:就會}收到休息提醒。",
"outlet": "BBC News",
"title": "Meta launches changes for teens in US following $18bn settlement",
"date": "2026-12-16",
"url": "https://www.bbc.co.uk/news/articles/cjzx9lrrnwl1o"
}
]
},
{
"id": "pp",
"name": "現在完成式",
"aliases": [
"現在完成式",
"完成式",
"現在完成",
"have p.p.",
"has p.p.",
"present perfect",
"已經",
"for since",
"have been to",
"have gone to",
"ever never",
"already yet"
],
"legend": [
{
"c": 1,
"label": "have / has"
},
{
"c": 2,
"label": "過去分詞 p.p."
},
{
"c": 3,
"label": "時間線索（ever / already / yet / for / since）"
}
],
"basic": [
{
"en": "I {1:have} {3:already} {2:cleaned} my room.",
"zh": "我{3:已經}{2:打掃好}房間了。"
},
{
"en": "{1:Have} you {3:ever} {2:seen} a real lion?",
"zh": "你{3:曾經}{2:看過}真的獅子嗎？"
},
{
"en": "My dad {1:has} {2:worked} at this bank {3:for} twenty years.",
"zh": "我爸爸在這家銀行{2:工作}二十年了。"
},
{
"en": "We {1:haven't} {2:had} dinner {3:yet}.",
"zh": "我們{3:還沒}{2:吃}晚餐。"
},
{
"en": "Amy {1:has} {3:just} {2:finished} her math test.",
"zh": "Amy {3:剛剛}{2:寫完}數學考試。"
},
{
"en": "They {1:have} {2:been} to Japan three times.",
"zh": "他們{2:去過}日本三次。"
},
{
"en": "Kevin {1:has} {2:gone} to the library. He isn't here.",
"zh": "Kevin {2:去}圖書館了，他不在這裡。"
},
{
"en": "I {1:have} {3:never} {2:ridden} a horse before.",
"zh": "我以前{3:從來沒}{2:騎過}馬。"
},
{
"en": "How long {1:have} you {2:known} each other?",
"zh": "你們{2:認識}多久了？"
}
],
"b5": [
{
"en": "My parents {1:have} {2:been} married {3:for} fifteen years.",
"zh": "我爸媽結婚十五年了。"
},
{
"en": "Our company {1:has} {2:sold} this product {3:since} 2019.",
"zh": "我們公司{3:從} 2019 年{3:起}就{2:在賣}這項產品。"
},
{
"en": "{1:Have} you {3:ever} {2:visited} a foreign country?",
"zh": "你{3:曾經}{2:去過}外國嗎？"
},
{
"en": "The dentist {1:hasn't} {2:called} me back {3:yet}.",
"zh": "牙醫{3:還沒}{2:回}我電話。"
},
{
"en": "I {1:have} {2:wanted} to be an engineer {3:since} my childhood.",
"zh": "我{3:從}小{3:就}{2:想}當工程師。"
},
{
"en": "The river {1:has} {3:never} {2:frozen} in this town.",
"zh": "這個小鎮的河{3:從來沒有}{2:結冰過}。"
}
],
"news": [
{
"en": "{3:So far}, scientists {1:have} {2:confirmed} more than 6,000 exoplanets.",
"zh": "{3:到目前為止}，科學家{1:已經}{2:確認}了超過 6,000 顆系外行星。",
"outlet": "NPR",
"title": "First images from NASA's Roman Space Telescope capture the universe like never before",
"date": "2026-12-07",
"url": "https://www.npr.org/2026/12/07/nx-s1-6062505/nasa-roman-space-telescope-first-seven-images-cosmos"
},
{
"en": "Reaching that level {1:has} {2:taken} hours upon hours of practice.",
"zh": "要達到那個水準，{1:已經}{2:花了}無數小時的練習。",
"outlet": "BBC News",
"title": "UEFA eEuropean Championship: England's eLions team win tournament",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c65y110zw4xwo"
},
{
"en": "Five countries {1:have} {2:become} the first to receive money to mitigate loss and damage related to climate change.",
"zh": "五個國家{2:成為}第一批獲得資金、用來減輕氣候變遷相關損失與損害的國家。",
"outlet": "BBC News",
"title": "Five countries first to receive cash from UN loss and damage climate fund",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c699eeg377vgo"
}
]
},
{
"id": "modal",
"name": "助動詞",
"aliases": [
"助動詞",
"情態助動詞",
"modal",
"modal verbs",
"can",
"could",
"may",
"must",
"should",
"have to",
"don't have to",
"不必"
],
"legend": [
{
"c": 1,
"label": "助動詞（can / may / must / should / have to）"
},
{
"c": 2,
"label": "原形動詞"
}
],
"basic": [
{
"en": "My little sister {1:can} {2:ride} a bike now.",
"zh": "我妹妹現在{1:會}{2:騎}腳踏車了。"
},
{
"en": "You {1:should} {2:go} to bed early tonight.",
"zh": "你今晚{1:應該}早點{2:睡覺}。"
},
{
"en": "Students {1:must} {2:wear} their school uniforms on Monday.",
"zh": "學生星期一{1:必須}{2:穿}制服。"
},
{
"en": "{1:May} I {2:use} your pencil for a minute?",
"zh": "我{1:可以}{2:用}一下你的鉛筆嗎？"
},
{
"en": "We {1:don't have to} {2:get} up early on Sunday.",
"zh": "我們星期天{1:不必}早{2:起}。"
},
{
"en": "{1:Can} you {2:help} me with my math homework?",
"zh": "你{1:可以}{2:幫}我寫數學作業嗎？"
},
{
"en": "Tom {1:has to} {2:take} care of his dog every day.",
"zh": "Tom 每天都{1:得}{2:照顧}他的狗。"
},
{
"en": "It is cloudy. It {1:may} {2:rain} this afternoon.",
"zh": "天空多雲，今天下午{1:可能}會{2:下雨}。"
},
{
"en": "You {1:shouldn't} {2:play} computer games all night.",
"zh": "你{1:不應該}整晚{2:打}電腦遊戲。"
},
{
"en": "When I was five, I {1:could} {2:swim} very well.",
"zh": "我五歲時就{1:能}{2:游}得很好。"
}
],
"b5": [
{
"en": "You {1:must not} {2:cheat} on the test.",
"zh": "你考試{1:絕對不可以}{2:作弊}。"
},
{
"en": "We {1:should} {2:celebrate} Grandpa's birthday at a nice restaurant.",
"zh": "我們{1:應該}在一家不錯的餐廳{2:慶祝}爺爺的生日。"
},
{
"en": "With this card, you {1:can} {2:get} a big discount on shoes.",
"zh": "用這張卡，你買鞋子{1:可以}{2:享有}很大的折扣。"
},
{
"en": "An engineer {1:has to} {2:fix} many problems every day.",
"zh": "工程師每天{1:必須}{2:處理}很多問題。"
},
{
"en": "You {1:don't have to} {2:pay} for the delivery today.",
"zh": "今天你{1:不必}{2:付}運費。"
},
{
"en": "Learning a foreign language {1:may} {2:open} new doors for you.",
"zh": "學一種外語{1:可能}會為你{2:打開}新的大門。"
},
{
"en": "{1:Could} you {2:repeat} the question, please?",
"zh": "{1:可以}請你再{2:重複}一次問題嗎？"
}
],
"news": [
{
"en": "The telescope will observe infrared light which {1:can} {2:reveal} objects hidden by clouds of space dust.",
"zh": "這座望遠鏡將觀測紅外線，紅外線{1:能}{2:揭露}被太空塵埃雲遮住的天體。",
"outlet": "BBC News",
"title": "First photos of space from Nasa's Nancy Grace Roman telescope",
"date": "2026-12-07",
"url": "https://www.bbc.co.uk/news/articles/cq782zn2p104o"
},
{
"en": "Roman will study millions of galaxies to map where this hidden matter {1:may} {2:be}.",
"zh": "羅曼望遠鏡將研究數百萬個星系，畫出這種隱藏物質{1:可能}{2:在}哪裡。",
"outlet": "BBC News",
"title": "First photos of space from Nasa's Nancy Grace Roman telescope",
"date": "2026-12-07",
"url": "https://www.bbc.co.uk/news/articles/cq782zn2p104o"
},
{
"en": "The dough {1:should} {2:feel} a little thicker than mashed potato.",
"zh": "麵團摸起來{1:應該}{2:要}比馬鈴薯泥稍微濃稠一點。",
"outlet": "The Guardian",
"title": "Matcha Christmas tree cookies and vanilla puppy-shaped biscuits – recipes by Michelle Lu",
"date": "2026-12-15",
"url": "https://www.theguardian.com/food/2026/dec/16/matcha-christmas-tree-cookies-and-vanilla-puppy-shaped-biscuits-recipes-by-michelle-lu"
},
{
"en": "The inside screen {1:must} {2:be} treated with care.",
"zh": "內側螢幕{1:必須}小心使用。",
"outlet": "The Guardian",
"title": "Apple iPhone Duo review: the most novel and interesting iPhone in almost a decade",
"date": "2026-11-23",
"url": "https://www.theguardian.com/technology/2026/nov/23/apple-iphone-duo-review-most-novel-interesting-iphone-in-almost-a-decade"
}
]
},
{
"id": "imperative",
"name": "祈使句",
"aliases": [
"祈使句",
"祈使",
"命令句",
"imperative",
"Don't",
"Please",
"Let's",
"Let us",
"Be",
"原形動詞開頭"
],
"legend": [
{
"c": 1,
"label": "原形動詞（句首）"
},
{
"c": 2,
"label": "Don't / Please / Let's / Never"
}
],
"basic": [
{
"en": "{1:Open} your books to page ten.",
"zh": "{1:翻開}課本到第十頁。"
},
{
"en": "{2:Please} {1:close} the door after you.",
"zh": "{2:請}隨手{1:關}門。"
},
{
"en": "{2:Don't} {1:run} in the classroom.",
"zh": "{2:不要}在教室裡{1:奔跑}。"
},
{
"en": "{2:Let's} {1:go} to the park after school.",
"zh": "放學後{2:我們}{1:去}公園{2:吧}。"
},
{
"en": "{1:Be} quiet. The baby is sleeping.",
"zh": "{1:安靜}一點，寶寶正在睡覺。"
},
{
"en": "{2:Don't} {1:forget} to bring your umbrella tomorrow.",
"zh": "明天{2:別}{1:忘了}帶雨傘。"
},
{
"en": "{1:Wash} your hands before dinner, Amy.",
"zh": "Amy，吃晚餐前先{1:洗}手。"
},
{
"en": "{2:Let's} not {1:watch} TV tonight.",
"zh": "今晚{2:我們}別{1:看}電視了吧。"
},
{
"en": "{2:Never} {1:give} up on your dreams.",
"zh": "{2:永遠不要}{1:放棄}你的夢想。"
},
{
"en": "{2:Please} {1:turn} off the lights when you leave.",
"zh": "離開時{2:請}{1:關}燈。"
}
],
"b5": [
{
"en": "{2:Don't} {1:laugh} at other people's mistakes.",
"zh": "{2:不要}{1:嘲笑}別人的錯誤。"
},
{
"en": "{2:Let's} {1:celebrate} our success with a big pizza!",
"zh": "{2:我們}叫個大披薩來{1:慶祝}成功{2:吧}！"
},
{
"en": "{1:Be} honest and {2:don't} {1:cheat} on the test.",
"zh": "{1:要}誠實，考試{2:不要}{1:作弊}。"
},
{
"en": "{2:Please} {1:repeat} after me and {1:say} it slowly.",
"zh": "{2:請}跟著我{1:唸}，慢慢{1:說}。"
},
{
"en": "{1:Look} up the new words in your dictionary.",
"zh": "用你的字典{1:查}這些新單字。"
},
{
"en": "{2:Don't} {1:waste} food. {1:Finish} your potatoes.",
"zh": "{2:別}{1:浪費}食物，把你的馬鈴薯{1:吃完}。"
}
],
"news": [
{
"en": "{1:Keep} on going when you'd rather do something else.",
"zh": "就算你寧願去做別的事，也要{1:堅持}下去。",
"outlet": "BBC Sport",
"title": "Anthony Joshua: From troubled teenager to world champion",
"date": "2026-12-01",
"url": "https://www.bbc.co.uk/sport/boxing/articles/crn80g5y5z4vo"
},
{
"en": "{1:Look} out for unusual emails, text messages or requests for personal information",
"zh": "{1:留意}不尋常的電子郵件、簡訊，或索取個人資料的要求。",
"outlet": "BBC News",
"title": "A company has been hacked and my data has been stolen - what should I do?",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cmwy599l73edo"
},
{
"en": "{1:Use} the difficulty, he used to say.",
"zh": "「{1:善用}困難。」他以前常這麼說。",
"outlet": "NPR",
"title": "Remembering Oscar-winning actor Michael Caine",
"date": "2026-12-04",
"url": "https://www.npr.org/2026/12/04/nx-s1-6063485/remembering-oscar-winning-actor-michael-caine"
},
{
"en": "{2:Let's} {1:get} back to my interview with opera singer Anthony Roth Costanzo.",
"zh": "{2:讓我們}{1:回到}我和歌劇歌手 Anthony Roth Costanzo 的訪談。",
"outlet": "NPR",
"title": "For opera's Anthony Roth Costanzo, singing countertenor is a joyful catharsis",
"date": "2026-11-18",
"url": "https://www.npr.org/2026/11/18/nx-s1-6044796/for-operas-anthony-roth-costanzo-singing-countertenor-is-a-joyful-catharsis"
},
{
"en": "{1:Use} store jerk sauce if you have to.",
"zh": "必要的話，就{1:用}店裡買的牙買加烤肉醬吧。",
"outlet": "NPR",
"title": "10 creative cookbooks of 2026 — and a book of cocktails, too",
"date": "2026-12-10",
"url": "https://www.npr.org/2026/12/10/nx-s1-6044788/best-cookbooks-2026"
}
]
},
{
"id": "there-be",
"name": "There is / There are",
"aliases": [
"There is",
"There are",
"there be",
"存在句",
"有",
"there was",
"there were",
"there will be",
"There 句型",
"某處有某物"
],
"legend": [
{
"c": 1,
"label": "There"
},
{
"c": 2,
"label": "be 動詞（依後面名詞的單複數與時態）"
},
{
"c": 3,
"label": "名詞（真正的主詞）"
}
],
"basic": [
{
"en": "{1:There} {2:is} a {3:cat} under the table.",
"zh": "桌子底下{2:有}一隻{3:貓}。"
},
{
"en": "{1:There} {2:are} thirty {3:students} in my class.",
"zh": "我們班上{2:有}三十個{3:學生}。"
},
{
"en": "{2:Is} {1:there} a {3:bookstore} near your house?",
"zh": "你家附近{2:有}{3:書店}嗎？"
},
{
"en": "{1:There} {2:isn't} any {3:milk} in the bottle.",
"zh": "瓶子裡{2:沒有}{3:牛奶}了。"
},
{
"en": "{1:There} {2:was} a big {3:party} at Ben's house last night.",
"zh": "昨晚 Ben 家{2:有}一場盛大的{3:派對}。"
},
{
"en": "{1:There} {2:were} many {3:people} at the beach yesterday.",
"zh": "昨天海邊{2:有}很多{3:人}。"
},
{
"en": "{1:There} {2:will be} a {3:basketball game} at school tomorrow.",
"zh": "明天學校{2:會有}一場{3:籃球比賽}。"
},
{
"en": "How many {3:apples} {2:are} {1:there} in the box?",
"zh": "箱子裡{2:有}幾顆{3:蘋果}？"
},
{
"en": "{1:There} {2:is} some {3:juice} in the kitchen.",
"zh": "廚房裡{2:有}一些{3:果汁}。"
}
],
"b5": [
{
"en": "{1:There} {2:are} many {3:spiders} in the old farm house.",
"zh": "那間老農舍裡{2:有}很多{3:蜘蛛}。"
},
{
"en": "{1:There} {2:will be} a {3:school fair} next Friday.",
"zh": "下星期五{2:會有}{3:園遊會}。"
},
{
"en": "{1:There} {2:was} a big {3:discount} on chocolate at the store.",
"zh": "那家店的巧克力{2:有}很大的{3:折扣}。"
},
{
"en": "{2:Are} {1:there} any {3:foreign} {3:students} in your club?",
"zh": "你們社團裡{2:有}{3:外國學生}嗎？"
},
{
"en": "{1:There} {2:were} three {3:pumpkins} on the couch.",
"zh": "沙發上{2:有}三顆{3:南瓜}。"
},
{
"en": "{1:There} {2:isn't} a {3:dentist} in our small town.",
"zh": "我們的小鎮{2:沒有}{3:牙醫}。"
}
],
"news": [
{
"en": "{1:There} {2:is} a separate {3:galaxy} to the top left.",
"zh": "左上方{2:有}另一個獨立的{3:星系}。",
"outlet": "The Guardian",
"title": "‘Billions of pixels’: zoom in and explore Nasa’s astounding new images of the cosmos",
"date": "2026-12-17",
"url": "https://www.theguardian.com/science/ng-interactive/2026/dec/17/billions-of-pixels-zoom-in-and-explore-nasas-astounding-new-images-of-the-cosmos"
},
{
"en": "{1:There} {2:were} further {3:golds} for GB in both the men's and women's tandem sprints.",
"zh": "英國在男子和女子雙人協力車衝刺賽中又{2:拿到}更多{3:金牌}。",
"outlet": "BBC Sport",
"title": "Para-cycling World Championships: Kadeena Cox wins second gold and adds another world record in women's C4 sprint",
"date": "2026-11-01",
"url": "https://www.bbc.co.uk/sport/cycling/articles/cmrlywzzg8g7o"
},
{
"en": "{1:There} {2:will be} 3,046 {3:athletes} in total, comprising 1,525 female and 1,521 male competitors across 126 events.",
"zh": "總共{2:將有} 3,046 名{3:選手}，包括 1,525 名女子和 1,521 名男子選手，參加 126 個項目。",
"outlet": "BBC Sport",
"title": "Winter Olympics: Nordic Combined dropped from 2030 Games",
"date": "2026-07-07",
"url": "https://www.bbc.co.uk/sport/olympics/articles/cvgq8vy77qyo"
},
{
"en": "{1:There} {2:are} 4.3m {3:juniors} playing tennis annually with 1.9m playing every month, which Lloyd says are both all-time records.",
"zh": "每年{2:有} 430 萬名{3:青少年}打網球，其中 190 萬人每月都打；Lloyd 說這兩個數字都是史上最高紀錄。",
"outlet": "BBC Sport",
"title": "US Open 2026: No British players left in the singles - but are there reasons to be positive?",
"date": "2026-09-05",
"url": "https://www.bbc.co.uk/sport/tennis/articles/cy4zvjk74ppo"
},
{
"en": "{1:There} {2:are} cinnamon {3:buns} in brown butter frosting, too, as well as olive oil cake cut into neat slabs.",
"zh": "店裡也{2:有}裹著焦化奶油糖霜的肉桂{3:捲}，還有切成整齊方塊的橄欖油蛋糕。",
"outlet": "The Guardian",
"title": "Outlier, Glasgow G1 – restaurant review",
"date": "2026-10-25",
"url": "https://www.theguardian.com/food/2026/oct/25/outlier-glasgow-g1-grace-dent-restaurant-review"
}
]
},
{
"id": "freq",
"name": "頻率副詞",
"aliases": [
"頻率副詞",
"頻率",
"frequency adverbs",
"always",
"usually",
"often",
"sometimes",
"seldom",
"never",
"多常",
"how often"
],
"legend": [
{
"c": 1,
"label": "頻率副詞"
},
{
"c": 2,
"label": "be 動詞 / 助動詞（副詞放在後面）"
},
{
"c": 3,
"label": "一般動詞（副詞放在前面）"
}
],
"basic": [
{
"en": "I {1:always} {3:brush} my teeth before bed.",
"zh": "我睡前{1:總是}會{3:刷}牙。"
},
{
"en": "My father {1:usually} {3:drives} to work.",
"zh": "我爸爸{1:通常}{3:開車}上班。"
},
{
"en": "Amy {2:is} {1:never} late for school.",
"zh": "Amy 上學{1:從不}遲到。"
},
{
"en": "We {1:often} {3:play} basketball after school.",
"zh": "我們放學後{1:常常}{3:打}籃球。"
},
{
"en": "Ken {1:sometimes} {3:eats} noodles for breakfast.",
"zh": "Ken {1:有時候}早餐{3:吃}麵。"
},
{
"en": "My grandmother {1:seldom} {3:watches} TV at night.",
"zh": "我奶奶晚上{1:很少}{3:看}電視。"
},
{
"en": "The students {2:are} {1:always} happy on Friday.",
"zh": "學生們星期五{1:總是}很開心。"
},
{
"en": "How often do you {3:go} swimming? I {1:usually} {3:go} on Sundays.",
"zh": "你多久{3:去}游泳一次？我{1:通常}星期天{3:去}。"
},
{
"en": "You {2:can} {1:always} ask me for help.",
"zh": "你{1:隨時}{2:可以}找我幫忙。"
},
{
"en": "Tina {2:doesn't} {1:often} {3:drink} cold water.",
"zh": "Tina {1:不常}{3:喝}冰水。"
}
],
"b5": [
{
"en": "My little brother {2:is} {1:always} excited about Christmas Eve.",
"zh": "我弟弟對平安夜{1:總是}很興奮。"
},
{
"en": "Mom {1:usually} {3:bakes} cookies on weekends.",
"zh": "媽媽{1:通常}週末{3:烤}餅乾。"
},
{
"en": "Mr. Lin {1:never} {3:gets} mad at his students.",
"zh": "林老師{1:從不}對學生{3:發}脾氣。"
},
{
"en": "I {2:am} {1:often} tired after a long day at school.",
"zh": "在學校待了一整天後，我{1:常常}很累。"
},
{
"en": "I {1:seldom} {3:eat} candy because I don't want to see the dentist.",
"zh": "我{1:很少}{3:吃}糖果，因為我不想去看牙醫。"
},
{
"en": "Our family {1:sometimes} {3:orders} pizza delivery on Friday nights.",
"zh": "我們家星期五晚上{1:有時}會{3:叫}披薩外送。"
}
],
"news": [
{
"en": "As you go deeper and further from sunlight, the water {2:is} {1:usually} colder and denser.",
"zh": "越往深處、離陽光越遠，海水{1:通常}就越冷、密度也越大。",
"outlet": "BBC News",
"title": "Why this super El Niño is raising new questions about our changing climate",
"date": "2026-12-10",
"url": "https://www.bbc.co.uk/news/articles/cv36g2y2pl0po"
},
{
"en": "Europe {2:has} {1:never} sent astronauts up independently.",
"zh": "歐洲{1:從來沒有}獨立把太空人送上太空過。",
"outlet": "The Guardian",
"title": "Europe takes €260m step towards becoming independent space power",
"date": "2026-12-15",
"url": "https://www.theguardian.com/science/2026/dec/15/europe-space-flight-independent-power-esa"
},
{
"en": "They {2:don't} {1:always} {3:make} sense or follow any logic.",
"zh": "它們{1:不見得總是}{3:說得通}，也不一定合乎邏輯。",
"outlet": "NPR",
"title": "NPR Music: 2026 in music",
"date": "2026-12-15",
"url": "https://www.npr.org/2026/12/15/nx-s1-6067917/npr-music-2026-in-music"
},
{
"en": "AI imagery {1:often} {3:makes} promises that reality can't keep.",
"zh": "AI 生成的圖像{1:常常}{3:做出}現實無法兌現的承諾。",
"outlet": "The Guardian",
"title": "Signs of the times: how AI tools are taking takeaway posters into the uncanny valley",
"date": "2026-12-17",
"url": "https://www.theguardian.com/artanddesign/ng-interactive/2026/dec/17/ai-tools-design-takeaways-fliers-posters-signs"
}
]
},
{
"id": "exclaim",
"name": "感嘆句",
"aliases": [
"感嘆句",
"感嘆",
"exclamation",
"exclamatory",
"What a",
"What an",
"How",
"多麼",
"好…啊",
"what how 感嘆"
],
"legend": [
{
"c": 1,
"label": "What (a / an)・How"
},
{
"c": 2,
"label": "形容詞 / 副詞"
},
{
"c": 3,
"label": "名詞"
}
],
"basic": [
{
"en": "{1:What a} {2:beautiful} {3:day} it is!",
"zh": "{1:多麼}{2:美好}的{3:一天}啊！"
},
{
"en": "{1:How} {2:cute} your little dog is!",
"zh": "你的小狗{1:好}{2:可愛}啊！"
},
{
"en": "{1:What an} {2:interesting} {3:story} you told us!",
"zh": "你跟我們說的{3:故事}{1:真}{2:有趣}！"
},
{
"en": "{1:How} {2:fast} Sam runs!",
"zh": "Sam 跑得{1:好}{2:快}啊！"
},
{
"en": "{1:What} {2:delicious} {3:cookies} these are!",
"zh": "這些{3:餅乾}{1:真}{2:好吃}！"
},
{
"en": "{1:How} {2:hot} it is today!",
"zh": "今天{1:好}{2:熱}啊！"
},
{
"en": "{1:What a} {2:big} {3:house} they live in!",
"zh": "他們住的{3:房子}{1:好}{2:大}啊！"
},
{
"en": "{1:What} {2:kind} {3:people} your parents are!",
"zh": "你爸媽{1:真是}{2:好心}的{3:人}！"
},
{
"en": "{1:How} {2:well} you sing!",
"zh": "你唱得{1:真}{2:好}！"
}
],
"b5": [
{
"en": "{1:What a} {2:lovely} {3:butterfly} it is!",
"zh": "{1:好}{2:漂亮}的{3:蝴蝶}啊！"
},
{
"en": "{1:How} {2:surprised} we were at the party!",
"zh": "我們在派對上{1:好}{2:驚訝}啊！"
},
{
"en": "{1:What a} {2:helpful} {3:shopkeeper} he is!",
"zh": "他{1:真是}個{2:熱心助人}的{3:店老闆}啊！"
},
{
"en": "{1:How} {2:boring} the history class was today!",
"zh": "今天的歷史課{1:好}{2:無聊}啊！"
},
{
"en": "{1:What} {2:thick} {3:glasses} the old man wears!",
"zh": "那位老先生戴的{3:眼鏡}{1:好}{2:厚}啊！"
},
{
"en": "{1:What a} {2:great} {3:success} our school fair was!",
"zh": "我們的園遊會{1:真是}{2:大}{3:成功}！"
}
],
"news": [
{
"en": "{1:What a} {3:turnaround} in Denmark!",
"zh": "丹麥這場比賽的{3:逆轉}{1:真是}精彩！",
"outlet": "The Guardian",
"title": "Chelsea seal top-four spot, City and Arsenal in playoffs, Bayern stun Barça: WCL league phase finale – as it happened",
"date": "2026-12-16",
"url": "https://www.theguardian.com/football/live/2026/dec/16/inter-v-arsenal-leuven-v-chelsea-and-more-womens-champions-league-live"
},
{
"en": "{1:What a} {3:catch}!",
"zh": "{1:好}一個{3:接殺}！",
"outlet": "The Guardian",
"title": "Nortje’s late salvo sparks England collapse after Duckett dazzles: first Test, day one – as it happened",
"date": "2026-12-17",
"url": "https://www.theguardian.com/sport/live/2026/dec/17/south-africa-v-england-first-cricket-test-day-one-live-score-updates"
},
{
"en": "The Pafos keeper kept them in it, but we deserved the second goal and {1:what a} {2:vital} {3:goal} it turned out to be!",
"zh": "帕福斯的門將讓他們撐住了，但第二球是我們應得的，而那顆{3:進球}結果{1:多麼}{2:關鍵}啊！",
"outlet": "BBC Sport",
"title": "Hearts keep believing to give Wouter Vrancken landmark win in Pafos",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/sport/football/articles/cw1mdd3m1mj8o"
},
{
"en": "{1:What a} {3:finish}!",
"zh": "{1:多麼}精彩的{3:衝線}！",
"outlet": "BBC Sport",
"title": "Track Cycling World Championships: Ireland's Lara Gillespie wins gold",
"date": "2026-10-18",
"url": "https://www.bbc.co.uk/sport/cycling/videos/cjy56pk5wg54o"
}
]
},
{
"id": "tag",
"name": "附加問句",
"aliases": [
"附加問句",
"附加",
"tag question",
"tag questions",
"isn't it",
"don't you",
"aren't you",
"shall we",
"will you",
"反問",
"確認問句"
],
"legend": [
{
"c": 1,
"label": "附加問句（助動詞 + 代名詞）"
},
{
"c": 2,
"label": "前句的動詞（決定用哪個助動詞、肯定或否定）"
}
],
"basic": [
{
"en": "It {2:is} a nice day, {1:isn't it}?",
"zh": "今天天氣很好，{1:不是嗎}？"
},
{
"en": "You {2:like} apples, {1:don't you}?",
"zh": "你喜歡蘋果，{1:對吧}？"
},
{
"en": "Tom {2:can't} swim, {1:can he}?",
"zh": "Tom 不會游泳，{1:是吧}？"
},
{
"en": "Your sister {2:went} to Tainan last week, {1:didn't she}?",
"zh": "你姊姊上星期去了台南，{1:不是嗎}？"
},
{
"en": "They {2:aren't} in the library, {1:are they}?",
"zh": "他們不在圖書館，{1:對吧}？"
},
{
"en": "Mary {2:has} a cat, {1:doesn't she}?",
"zh": "Mary 有養一隻貓，{1:不是嗎}？"
},
{
"en": "You {2:will} come to my party, {1:won't you}?",
"zh": "你會來我的派對，{1:對吧}？"
},
{
"en": "He {2:didn't} finish his homework, {1:did he}?",
"zh": "他沒寫完功課，{1:對吧}？"
},
{
"en": "{2:Open} the window, {1:will you}?",
"zh": "把窗戶{2:打開}，{1:好嗎}？"
},
{
"en": "Let's go to the park after school, {1:shall} {2:we}?",
"zh": "我們放學後去公園，{1:好嗎}？"
},
{
"en": "Let's {3:not} watch TV tonight, {1:shall} {2:we}?",
"zh": "我們今晚不要看電視，{1:好嗎}？"
}
],
"b5": [
{
"en": "You {2:were} surprised at the news, {1:weren't you}?",
"zh": "你聽到那消息很驚訝，{1:不是嗎}？"
},
{
"en": "Your uncle {2:is} an engineer, {1:isn't he}?",
"zh": "你叔叔是工程師，{1:不是嗎}？"
},
{
"en": "Nobody {2:likes} a cheater, {1:do they}?",
"zh": "沒有人喜歡作弊的人，{1:對吧}？"
},
{
"en": "Ben {2:loves} candy, {1:doesn't he}?",
"zh": "Ben 很愛吃糖果，{1:不是嗎}？"
},
{
"en": "You {2:didn't} cheat on the test, {1:did you}?",
"zh": "你考試沒作弊，{1:對吧}？"
},
{
"en": "The new product {2:isn't} cheap, {1:is it}?",
"zh": "這個新產品不便宜，{1:對吧}？"
}
],
"news": [
{
"en": "Well, you{2:'re} a man, {1:aren't you}?",
"zh": "嗯，你是個男人，{1:不是嗎}？",
"outlet": "NPR",
"title": "A BBC interview with 2 schoolgirls in 1971 has gone viral. Here's why",
"date": "2026-12-16",
"url": "https://www.npr.org/2026/12/16/nx-s1-6080854/a-bbc-interview-with-2-schoolgirls-in-1971-has-gone-viral-heres-why"
},
{
"en": "Yes, it {2:proves} a point, {1:doesn't it}?",
"zh": "對，這證明了一件事，{1:不是嗎}？",
"outlet": "NPR",
"title": "A BBC interview with 2 schoolgirls in 1971 has gone viral. Here's why",
"date": "2026-12-16",
"url": "https://www.npr.org/2026/12/16/nx-s1-6080854/a-bbc-interview-with-2-schoolgirls-in-1971-has-gone-viral-heres-why"
},
{
"en": "It{2:'s} limitless, {1:isn't it}?",
"zh": "它是無限的，{1:不是嗎}？",
"outlet": "NPR",
"title": "Jack O'Connell on starring in 'Ink' as the editor who transformed The Sun",
"date": "2026-12-05",
"url": "https://www.npr.org/2026/12/05/nx-s1-5930466/jack-oconnell-on-starring-in-ink-as-the-editor-who-transformed-the-sun"
},
{
"en": "You {2:are} joking, {1:aren't you}?",
"zh": "你在開玩笑，{1:對吧}？",
"outlet": "The Guardian",
"title": "The Football Daily Christmas Awards 2026",
"date": "2026-12-17",
"url": "https://www.theguardian.com/football/2026/dec/17/the-football-daily-christmas-awards-2026"
}
]
},
{
"id": "comparative",
"name": "比較級",
"aliases": [
"比較級",
"比較",
"比較句",
"-er than",
"more than",
"than",
"comparative",
"比較級 than",
"較",
"更"
],
"legend": [
{
"c": 1,
"label": "比較級 -er / more"
},
{
"c": 2,
"label": "than（比）"
},
{
"c": 3,
"label": "加強語 much / even / a lot"
}
],
"basic": [
{
"en": "My brother is {1:taller} {2:than} my father now.",
"zh": "我弟弟現在長得{2:比}我爸爸{1:高}了。"
},
{
"en": "This test is {1:more difficult} {2:than} the last one.",
"zh": "這次考試{2:比}上一次{1:難}。"
},
{
"en": "I think dogs are {3:much} {1:friendlier} {2:than} cats.",
"zh": "我覺得狗{2:比}貓{3:友善得多}。"
},
{
"en": "Is your new phone {1:cheaper} {2:than} mine?",
"zh": "你的新手機{2:比}我的{1:便宜}嗎？"
},
{
"en": "Amy runs {1:faster} {2:than} all the boys in her class.",
"zh": "Amy 跑得{2:比}她班上所有男生都{1:快}。"
},
{
"en": "Today is {3:even} {1:hotter} {2:than} yesterday.",
"zh": "今天{2:比}昨天{3:還要}{1:熱}。"
},
{
"en": "This game isn't {1:more interesting} {2:than} that one.",
"zh": "這個遊戲並沒有{2:比}那個{1:有趣}。"
},
{
"en": "I feel {1:better} today {2:than} last week.",
"zh": "我今天覺得{2:比}上星期{1:好}。"
},
{
"en": "Our school is {3:far} {1:bigger} {2:than} theirs.",
"zh": "我們學校{2:比}他們的{1:大}{3:得多}。"
},
{
"en": "My sister gets up {1:earlier} {2:than} I do.",
"zh": "我姊姊{2:比}我{1:早}起床。"
}
],
"b5": [
{
"en": "This dictionary is {3:much} {1:thicker} {2:than} my notebook.",
"zh": "這本字典{2:比}我的筆記本{1:厚}{3:得多}。"
},
{
"en": "With the discount, the shoes are {1:cheaper} {2:than} last week.",
"zh": "有了折扣，這雙鞋{2:比}上週{1:便宜}。"
},
{
"en": "Learning a foreign language is {1:more interesting} {2:than} I expected.",
"zh": "學外語{2:比}我預期的{1:更有趣}。"
},
{
"en": "The engineer's new product is {1:lighter} {2:than} the old one.",
"zh": "這位工程師的新產品{2:比}舊的{1:輕}。"
},
{
"en": "This pumpkin is {3:even} {1:heavier} {2:than} my little brother!",
"zh": "這顆南瓜{2:比}我弟弟{3:還}{1:重}！"
},
{
"en": "Food delivery is {1:more expensive} {2:than} cooking at home.",
"zh": "叫外送{2:比}在家煮飯{1:貴}。"
}
],
"news": [
{
"en": "For England, 2026 is expected to be around 0.4C {1:warmer} {2:than} the previous warmest year.",
"zh": "就英格蘭而言，2026 年預計會{2:比}先前最暖的一年再{1:暖}約攝氏 0.4 度。",
"outlet": "BBC News",
"title": "Why it matters that 2026 will become UK's warmest year on record",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/weather/articles/cmrlgy65j52zo"
},
{
"en": "Its field of view is at least 100 times {1:larger} {2:than} that of the Hubble Space Telescope.",
"zh": "它的視野至少{2:比}哈伯太空望遠鏡{1:大} 100 倍。",
"outlet": "NPR",
"title": "First images from NASA's Roman Space Telescope capture the universe like never before",
"date": "2026-12-07",
"url": "https://www.npr.org/2026/12/07/nx-s1-6062505/nasa-roman-space-telescope-first-seven-images-cosmos"
},
{
"en": "But they have one irritating habit: they have {1:more} friends {2:than} me.",
"zh": "但他們有個惱人的習慣：他們的朋友{2:比}我{1:多}。",
"outlet": "The Guardian",
"title": "Don’t feel glum if your friends are having more fun this Christmas – there’s a mathematical explanation",
"date": "2026-12-13",
"url": "https://www.theguardian.com/commentisfree/2026/dec/13/friends-more-fun-this-christmas-mathematical-explanation"
}
]
},
{
"id": "superlative",
"name": "最高級",
"aliases": [
"最高級",
"最高",
"最",
"the most",
"-est",
"the best",
"superlative",
"one of the",
"最…的"
],
"legend": [
{
"c": 1,
"label": "最高級 the -est / the most"
},
{
"c": 2,
"label": "範圍 in / of"
},
{
"c": 3,
"label": "one of（…之一）"
}
],
"basic": [
{
"en": "Tom is {1:the tallest} boy {2:in} our class.",
"zh": "Tom 是我們班上{1:最高}的男生。"
},
{
"en": "Summer is {1:the hottest} season {2:of} the year.",
"zh": "夏天是一年{2:之中}{1:最熱}的季節。"
},
{
"en": "This is {1:the most interesting} book I have ever read.",
"zh": "這是我讀過{1:最有趣}的書。"
},
{
"en": "Who is {1:the best} singer {2:in} your family?",
"zh": "誰是你家{1:最會}唱歌的人？"
},
{
"en": "Math is {1:the hardest} {2:of all} my classes.",
"zh": "數學是我{2:所有}課{2:裡}{1:最難}的。"
},
{
"en": "Taipei 101 is not {1:the tallest} building {2:in} the world now.",
"zh": "台北 101 現在已經不是世界上{1:最高}的大樓了。"
},
{
"en": "My mom gets up {1:the earliest} {2:in} my family.",
"zh": "我媽媽是我們家{1:最早}起床的。"
},
{
"en": "It was {1:the worst} day {2:of} my life!",
"zh": "那是我這輩子{1:最糟}的一天！"
},
{
"en": "This is {3:one of} {1:the most popular} games {2:in} Taiwan.",
"zh": "這是台灣{1:最受歡迎}的遊戲{3:之一}。"
}
],
"b5": [
{
"en": "Christmas Eve is {1:the happiest} night {2:of} the year for kids.",
"zh": "對孩子來說，平安夜是一年{2:中}{1:最快樂}的夜晚。"
},
{
"en": "He is {1:the most hard-working} student {2:in} our club.",
"zh": "他是我們社團裡{1:最勤奮}的學生。"
},
{
"en": "That was {1:the most surprising} news {2:of} the day.",
"zh": "那是當天{1:最令人驚訝}的消息。"
},
{
"en": "This is {1:the biggest} discount {2:of} the year.",
"zh": "這是今年{1:最大}的折扣。"
},
{
"en": "She is {3:one of} {1:the best} engineers {2:in} the company.",
"zh": "她是公司裡{1:最優秀}的工程師{3:之一}。"
},
{
"en": "Popcorn was {1:the cheapest} snack at the school fair.",
"zh": "爆米花是園遊會上{1:最便宜}的點心。"
}
],
"news": [
{
"en": "The Met Office has said 2026 will be {1:the warmest} year on record for the UK.",
"zh": "英國氣象局表示，2026 年將是英國有紀錄以來{1:最暖}的一年。",
"outlet": "BBC News",
"title": "2026 expected to be UK's warmest year on record, Met Office says",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cmvg269xzpppo"
},
{
"en": "That makes neutrinos incredibly hard to study, which is kind of ironic because they're also {1:the most abundant} particles {2:in} the universe.",
"zh": "這讓微中子極難研究，有點諷刺的是，它們也是宇宙{2:中}數量{1:最多}的粒子。",
"outlet": "NPR",
"title": "Scientists install sensors in Lake Superior to spot and study 'ghost particles'",
"date": "2026-12-08",
"url": "https://www.npr.org/2026/12/08/nx-s1-6052466/scientists-install-sensors-in-lake-superior-to-spot-and-study-ghost-particles"
},
{
"en": "The best-connected users turned out to be {1:the happiest}.",
"zh": "人脈最廣的使用者，結果也是{1:最快樂}的。",
"outlet": "The Guardian",
"title": "Don’t feel glum if your friends are having more fun this Christmas – there’s a mathematical explanation",
"date": "2026-12-13",
"url": "https://www.theguardian.com/commentisfree/2026/dec/13/friends-more-fun-this-christmas-mathematical-explanation"
}
]
},
{
"id": "as-as",
"name": "原級比較 as … as",
"aliases": [
"原級比較",
"原級",
"as as",
"as … as",
"as...as",
"not as as",
"not so as",
"一樣",
"和…一樣",
"同等比較"
],
"legend": [
{
"c": 1,
"label": "as … as（和…一樣）"
},
{
"c": 2,
"label": "原級形容詞／副詞"
},
{
"c": 3,
"label": "not（否定：不如）"
}
],
"basic": [
{
"en": "My little brother is {1:as} {2:tall} {1:as} my mom now.",
"zh": "我弟弟現在和我媽媽{1:一樣}{2:高}了。"
},
{
"en": "This bag is {3:not} {1:as} {2:heavy} {1:as} that one.",
"zh": "這個包包{3:沒有}那個{2:重}。"
},
{
"en": "Can you run {1:as} {2:fast} {1:as} your dog?",
"zh": "你跑得和你的狗{1:一樣}{2:快}嗎？"
},
{
"en": "Today is {1:as} {2:cold} {1:as} yesterday.",
"zh": "今天和昨天{1:一樣}{2:冷}。"
},
{
"en": "Her English is {1:as} {2:good} {1:as} her teacher's.",
"zh": "她的英文和她老師的{1:一樣}{2:好}。"
},
{
"en": "I {3:can't} sing {1:as} {2:well} {1:as} my sister.",
"zh": "我唱歌{3:不如}我姊姊{2:好聽}。"
},
{
"en": "Please come back {1:as} {2:soon} {1:as} possible.",
"zh": "請{1:盡}{2:快}回來。"
},
{
"en": "The new movie {3:isn't} {1:as} {2:exciting} {1:as} the book.",
"zh": "新電影{3:不如}原著{2:精彩}。"
},
{
"en": "Ben eats {1:as} {2:much} {1:as} his father does.",
"zh": "Ben 吃得和他爸爸{1:一樣}{2:多}。"
}
],
"b5": [
{
"en": "This dictionary is {1:as} {2:thick} {1:as} my math book.",
"zh": "這本字典和我的數學課本{1:一樣}{2:厚}。"
},
{
"en": "The lemon cake is {3:not} {1:as} {2:sweet} {1:as} the chocolate cake.",
"zh": "檸檬蛋糕{3:沒有}巧克力蛋糕{2:甜}。"
},
{
"en": "My cousin is {1:as} {2:hard-working} {1:as} a bee.",
"zh": "我表哥像蜜蜂{1:一樣}{2:勤勞}。"
},
{
"en": "Food delivery {3:isn't} always {1:as} {2:fast} {1:as} people expect.",
"zh": "外送{3:不}一定像大家期待的那{1:麼}{2:快}。"
},
{
"en": "Learning a foreign language is {3:not} {1:as} {2:simple} {1:as} it looks.",
"zh": "學外語{3:不}像看起來那{1:麼}{2:簡單}。"
}
],
"news": [
{
"en": "\"I know how to play it in the mind,\" he says, \"but my body is {3:not} reacting {1:as} {2:fast} {1:as} it used to.\"",
"zh": "「我腦子裡知道該怎麼踢，」他說，「但我的身體反應{3:不再}像以前那{1:麼}{2:快}了。」",
"outlet": "NPR",
"title": "'Walking soccer' keeps athletes on the field into old age",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078883/walking-soccer-senior-athletes-old-age-movement-aging"
},
{
"en": "The Duo is heavier, thicker and {3:not} {1:as} {2:robust} {1:as} a regular iPhone.",
"zh": "Duo 比一般 iPhone 更重、更厚，也{3:沒有}一般 iPhone {2:堅固}。",
"outlet": "The Guardian",
"title": "Apple iPhone Duo review: the most novel and interesting iPhone in almost a decade",
"date": "2026-11-23",
"url": "https://www.theguardian.com/technology/2026/nov/23/apple-iphone-duo-review-most-novel-interesting-iphone-in-almost-a-decade"
}
]
},
{
"id": "too-enough-so",
"name": "too … to / enough to / so … that",
"aliases": [
"too to",
"too … to",
"enough",
"enough to",
"so that",
"so … that",
"太…而不能",
"足夠",
"如此…以致於",
"太",
"so...that",
"too...to"
],
"legend": [
{
"c": 1,
"label": "too / so（太…／如此…）"
},
{
"c": 2,
"label": "enough（足夠）"
},
{
"c": 3,
"label": "to V / that 子句"
}
],
"basic": [
{
"en": "The box is {1:too} heavy {3:to carry}.",
"zh": "這箱子{1:太}重了，搬{3:不動}。"
},
{
"en": "He is {1:too} young {3:to drive} a car.",
"zh": "他年紀{1:太}小，{3:不能開}車。"
},
{
"en": "She is old {2:enough} {3:to go} to school by herself.",
"zh": "她年紀{2:夠}大，可以自己{3:去}上學了。"
},
{
"en": "Is the water warm {2:enough} {3:to swim} in?",
"zh": "這水{2:夠}溫暖、可以{3:游泳}嗎？"
},
{
"en": "I was {1:so} tired {3:that} I went to bed at eight.",
"zh": "我{1:太}累了，{3:所以}八點就上床睡覺。"
},
{
"en": "The movie was {1:so} funny {3:that} we couldn't stop laughing.",
"zh": "那部電影{1:好}好笑，{3:讓}我們笑個不停。"
},
{
"en": "It's {1:too} cold {3:to go} swimming today.",
"zh": "今天{1:太}冷了，{3:不能去}游泳。"
},
{
"en": "My dad didn't get up early {2:enough} {3:to catch} the bus.",
"zh": "我爸爸起得{2:不夠}早，沒{3:趕上}公車。"
},
{
"en": "The soup is {1:so} hot {3:that} I can't eat it now.",
"zh": "湯{1:太}燙了，{3:所以}我現在沒辦法喝。"
}
],
"b5": [
{
"en": "This dictionary is {1:too} thick {3:to put} in my bag.",
"zh": "這本字典{1:太}厚了，{3:放}不進我的包包。"
},
{
"en": "The candy was {1:so} sweet {3:that} my teeth hurt.",
"zh": "那顆糖{1:甜}到{3:讓}我牙齒都痛了。"
},
{
"en": "He isn't brave {2:enough} {3:to touch} the spider.",
"zh": "他{2:不夠}勇敢，不敢{3:摸}那隻蜘蛛。"
},
{
"en": "The discount was {1:so} big {3:that} everyone ran into the store.",
"zh": "折扣{1:太}大了，{3:所以}大家都衝進店裡。"
},
{
"en": "She was honest {2:enough} {3:to tell} her mom about the broken cup.",
"zh": "她{2:夠}誠實，{3:主動告訴}媽媽杯子破掉的事。"
},
{
"en": "I was {1:too} excited {3:to sleep} on Christmas Eve.",
"zh": "平安夜我{1:太}興奮了，{3:睡不著}。"
}
],
"news": [
{
"en": "They are {1:so} large {3:that} no screen is capable of displaying them at full resolution.",
"zh": "這些影像{1:大}到{3:沒有}任何螢幕能以完整解析度顯示。",
"outlet": "The Guardian",
"title": "‘Billions of pixels’: zoom in and explore Nasa’s astounding new images of the cosmos",
"date": "2026-12-17",
"url": "https://www.theguardian.com/science/ng-interactive/2026/dec/17/billions-of-pixels-zoom-in-and-explore-nasas-astounding-new-images-of-the-cosmos"
},
{
"en": "Indian Pueblo Kitchen's version of biscochitos is {1:so} popular {3:that} the restaurant also sells them at its café inside Albuquerque's airport.",
"zh": "Indian Pueblo Kitchen 的茴香餅乾{1:太}受歡迎了，{3:所以}餐廳也在阿布奎基機場內的咖啡館販售。",
"outlet": "NPR",
"title": "At Albuquerque's Indian Pueblo Kitchen, Native American dishes are the main course",
"date": "2026-11-26",
"url": "https://www.npr.org/2026/11/26/nx-s1-5983712/indian-pueblo-kitchen-native-american-food-albuquerque"
},
{
"en": "But by late October, the telescope was {1:too} low {3:to remain} steady for observations, and its systems were shut down.",
"zh": "但到了十月底，這座望遠鏡的軌道{1:太}低，{3:無法}保持穩定進行觀測，系統便被關閉了。",
"outlet": "CBS News",
"title": "NASA telescope is plunging back to Earth after 22 years in orbit",
"date": "2026-11-02",
"url": "https://www.cbsnews.com/news/nasa-telescope-swift-observatory-plunging-back-to-earth/"
}
]
},
{
"id": "to-v",
"name": "不定詞 to V",
"aliases": [
"不定詞",
"to V",
"to-V",
"to + V",
"不定詞 to",
"want to",
"decide to",
"plan to",
"It is to",
"目的",
"infinitive",
"to 加原形動詞"
],
"legend": [
{
"c": 1,
"label": "動詞 want / decide / plan…"
},
{
"c": 2,
"label": "to V（不定詞）"
},
{
"c": 3,
"label": "It is …（虛主詞）"
}
],
"basic": [
{
"en": "I {1:want} {2:to be} a doctor in the future.",
"zh": "我將來{1:想}{2:當}醫生。"
},
{
"en": "We {1:decided} {2:to take} a bus to the park.",
"zh": "我們{1:決定}{2:搭}公車去公園。"
},
{
"en": "Do you {1:plan} {2:to visit} your grandma this weekend?",
"zh": "你這週末{1:打算}{2:去看}奶奶嗎？"
},
{
"en": "My mom went to the market {2:to buy} some fish.",
"zh": "我媽媽去市場{2:買}一些魚。"
},
{
"en": "{3:It is} important {2:to drink} enough water every day.",
"zh": "每天{2:喝}足夠的水{3:是}很重要的。"
},
{
"en": "He doesn't {1:need} {2:to get} up early on Sundays.",
"zh": "他星期天不{1:需要}早{2:起}。"
},
{
"en": "Ken studies hard {2:to pass} the test.",
"zh": "Ken 用功讀書，{2:為了通過}考試。"
},
{
"en": "{3:It's} not easy {2:to learn} English well.",
"zh": "{2:學}好英文{3:並}不容易。"
},
{
"en": "She {1:hopes} {2:to win} the game tomorrow.",
"zh": "她{1:希望}明天{2:贏得}比賽。"
}
],
"b5": [
{
"en": "My cousin {1:wants} {2:to be} an engineer like his dad.",
"zh": "我表哥{1:想}跟他爸爸一樣{2:當}工程師。"
},
{
"en": "We {1:plan} {2:to celebrate} Mom's birthday with a big cake.",
"zh": "我們{1:打算}用一個大蛋糕{2:慶祝}媽媽的生日。"
},
{
"en": "{3:It is} fun {2:to learn} a foreign language.",
"zh": "{2:學}外語{3:是}很有趣的。"
},
{
"en": "He called the shop {2:to ask} about the delivery time.",
"zh": "他打電話給店家{2:詢問}送貨時間。"
},
{
"en": "The class {1:decided} {2:to have} a popcorn sale at the school fair.",
"zh": "全班{1:決定}在園遊會上{2:賣}爆米花。"
},
{
"en": "{3:It is} wrong {2:to cheat} on a test.",
"zh": "考試{2:作弊}{3:是}不對的。"
}
],
"news": [
{
"en": "He {1:wanted} {2:to address} social isolation while encouraging seniors to stay active.",
"zh": "他{1:想要}{2:解決}社交孤立的問題，同時鼓勵長者保持活躍。",
"outlet": "NPR",
"title": "'Walking soccer' keeps athletes on the field into old age",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078883/walking-soccer-senior-athletes-old-age-movement-aging"
},
{
"en": "Using all riders, and staggered retrievals, {3:it is} possible {2:to cut} that time by 100 minutes.",
"zh": "動用所有騎士並錯開接送時間，{3:就}可以把時間{2:縮短} 100 分鐘。",
"outlet": "The Guardian",
"title": "Did you solve it? This biker puzzle is a ride!",
"date": "2026-12-07",
"url": "https://www.theguardian.com/science/2026/dec/07/did-you-solve-it-this-biker-puzzle-is-a-ride"
},
{
"en": "At this point in the story I have already mentally sprinted to the nearest village but Maziarz {1:decided} {2:to stay}.",
"zh": "故事說到這裡，我在心裡早已衝向最近的村莊，但 Maziarz {1:決定}{2:留下來}。",
"outlet": "The Guardian",
"title": "Patrolled by wolves and grazed by bison: a walk in Europe’s last primeval forest",
"date": "2026-12-14",
"url": "https://www.theguardian.com/environment/2026/dec/14/poland-biaowieza-europe-last-primeval-forest-wildwood-aoe"
}
]
},
{
"id": "gerund",
"name": "動名詞 V-ing",
"aliases": [
"動名詞",
"V-ing",
"Ving",
"gerund",
"enjoy",
"finish",
"mind",
"practice",
"動名詞當主詞",
"介系詞加Ving",
"enjoy V-ing"
],
"legend": [
{
"c": 1,
"label": "V-ing（動名詞）"
},
{
"c": 2,
"label": "動詞 enjoy / finish / mind / practice"
},
{
"c": 3,
"label": "介系詞 for / at / without…"
}
],
"basic": [
{
"en": "{1:Swimming} is good for your health.",
"zh": "{1:游泳}對你的健康有益。"
},
{
"en": "I {2:enjoy} {1:playing} basketball with my friends.",
"zh": "我{2:喜歡}和朋友{1:打}籃球。"
},
{
"en": "Have you {2:finished} {1:cleaning} your room?",
"zh": "你{1:打掃}完房間了嗎？"
},
{
"en": "Would you {2:mind} {1:opening} the window?",
"zh": "你{2:介意}{1:打開}窗戶嗎？"
},
{
"en": "My sister {2:practices} {1:playing} the piano every day.",
"zh": "我妹妹每天{2:練習}{1:彈}鋼琴。"
},
{
"en": "Thank you {3:for} {1:helping} me with my homework.",
"zh": "謝謝你{1:幫}我寫功課。"
},
{
"en": "He left {3:without} {1:saying} goodbye.",
"zh": "他{3:沒}{1:說}再見就走了。"
},
{
"en": "{1:Reading} stories before bed is my favorite thing.",
"zh": "睡前{1:讀}故事是我最喜歡的事。"
},
{
"en": "Mary is good {3:at} {1:drawing} animals.",
"zh": "Mary 很{3:擅長}{1:畫}動物。"
},
{
"en": "Wash your hands {3:before} {1:eating}.",
"zh": "{1:吃飯}{3:前}要洗手。"
}
],
"b5": [
{
"en": "{1:Baking} cookies with my grandma is a great pleasure.",
"zh": "和奶奶一起{1:烤}餅乾是一大樂事。"
},
{
"en": "Would you {2:mind} {1:repeating} the question?",
"zh": "你{2:介意}{1:再說}一次問題嗎？"
},
{
"en": "He got the job {3:by} {1:being} honest in the interview.",
"zh": "他在面試中{3:靠著}{1:誠實}得到了那份工作。"
},
{
"en": "My brother {2:enjoys} {1:reading} comics on the couch.",
"zh": "我哥哥{2:喜歡}在沙發上{1:看}漫畫。"
},
{
"en": "Thank you {3:for} {1:celebrating} my birthday with me.",
"zh": "謝謝你陪我{1:慶祝}生日。"
},
{
"en": "{1:Cheating} on a test is never a good idea.",
"zh": "考試{1:作弊}絕對不是好主意。"
},
{
"en": "She is interested {3:in} {1:learning} foreign languages.",
"zh": "她{3:對}{1:學}外語很有興趣。"
}
],
"news": [
{
"en": "{1:Reaching} that level has taken hours upon hours of practice.",
"zh": "{1:達到}那樣的水準，花了無數個小時的練習。",
"outlet": "BBC News",
"title": "England's esports team crowned champions of Europe",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c65y110zw4xwo"
},
{
"en": "At 91, Attila Tornallyay's technique is the product of over eight decades {3:of} {1:playing} soccer.",
"zh": "91 歲的 Attila Tornallyay，球技來自八十多年{1:踢}足球的累積。",
"outlet": "NPR",
"title": "'Walking soccer' keeps athletes on the field into old age",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078883/walking-soccer-senior-athletes-old-age-movement-aging"
},
{
"en": "{1:Finding} food is key to their survival.",
"zh": "{1:找到}食物是牠們存活的關鍵。",
"outlet": "The Guardian",
"title": "Spare a thought for Britain’s songbirds as they fight to survive this winter",
"date": "2026-12-17",
"url": "https://www.theguardian.com/news/2026/dec/17/britain-songbirds-at-risk-this-winter"
}
]
},
{
"id": "linking",
"name": "連綴動詞",
"aliases": [
"連綴動詞",
"連綴",
"感官動詞+形容詞",
"look",
"sound",
"smell",
"taste",
"feel",
"become",
"get + 形容詞",
"linking verb"
],
"legend": [
{
"c": 1,
"label": "連綴動詞（look / sound / feel / become…）"
},
{
"c": 2,
"label": "形容詞（補語）"
}
],
"basic": [
{
"en": "The cake from that shop {1:tastes} {2:delicious}.",
"zh": "那家店的蛋糕{1:吃起來}很{2:美味}。"
},
{
"en": "You {1:look} {2:sad} today. What happened?",
"zh": "你今天{1:看起來}很{2:難過}。發生什麼事了？"
},
{
"en": "Your new song {1:sounds} {2:great} to me.",
"zh": "我覺得你的新歌{1:聽起來}很{2:棒}。"
},
{
"en": "The flowers in the garden {1:smell} so {2:good}.",
"zh": "花園裡的花{1:聞起來}好{2:香}。"
},
{
"en": "I {1:feel} {2:cold}, so please close the window.",
"zh": "我{1:覺得}好{2:冷}，所以請把窗戶關上。"
},
{
"en": "It {1:gets} {2:dark} very early in winter.",
"zh": "冬天天色很早就{1:變}{2:暗}了。"
},
{
"en": "My little brother {1:became} {2:angry} when he lost the game.",
"zh": "我弟弟比賽輸了之後就{1:變得}很{2:生氣}。"
},
{
"en": "Does the soup {1:taste} {2:bad}? You didn't eat any.",
"zh": "這湯{1:喝起來}很{2:難喝}嗎？你一口都沒喝。"
},
{
"en": "The sky {1:turned} {2:gray} before the heavy rain.",
"zh": "大雨來之前，天空{1:變得}{2:灰濛濛的}。"
}
],
"b5": [
{
"en": "After the long test, all the students {1:looked} {2:tired}.",
"zh": "漫長的考試結束後，所有學生{1:看起來}都很{2:累}。"
},
{
"en": "The class {1:became} {2:bored} when the teacher repeated the same story.",
"zh": "老師重複講同一個故事時，全班都{1:變得}很{2:無聊}。"
},
{
"en": "Your idea {1:sounds} {2:simple}, but it is hard to do.",
"zh": "你的點子{1:聽起來}很{2:簡單}，但做起來很難。"
},
{
"en": "The kids {1:got} {2:excited} when they saw the school fair.",
"zh": "孩子們看到園遊會時都{1:變得}很{2:興奮}。"
},
{
"en": "Grandma's pumpkin pie always {1:smells} {2:lovely}.",
"zh": "奶奶的南瓜派總是{1:聞起來}好{2:香}。"
},
{
"en": "This lemon cake {1:tastes} {2:sweet} and fresh.",
"zh": "這個檸檬蛋糕{1:吃起來}{2:甜甜的}又很清爽。"
}
],
"news": [
{
"en": "If the dough {1:feels} {2:cold}, warm it up in your hands by kneading it slightly.",
"zh": "如果麵團{1:摸起來}很{2:冰}，就用手稍微揉一揉讓它變暖。",
"outlet": "The Guardian",
"title": "Matcha Christmas tree cookies and vanilla puppy-shaped biscuits – recipes by Michelle Lu",
"date": "2026-12-15",
"url": "https://www.theguardian.com/food/2026/dec/16/matcha-christmas-tree-cookies-and-vanilla-puppy-shaped-biscuits-recipes-by-michelle-lu"
},
{
"en": "And the economics {1:looked} {2:great} because an ostrich can lay 40 eggs per year.",
"zh": "而且經濟效益{1:看起來}很{2:好}，因為一隻鴕鳥一年可以生 40 顆蛋。",
"outlet": "NPR",
"title": "Some American farmers are betting big on ostrich meat",
"date": "2026-11-27",
"url": "https://www.npr.org/2026/11/27/nx-s1-6054177/some-american-farmers-are-betting-big-on-ostrich-meat"
}
]
},
{
"id": "perception-causative",
"name": "感官動詞與使役動詞",
"aliases": [
"感官動詞",
"使役動詞",
"see + O + V",
"hear",
"watch",
"make + O + V",
"let",
"have + O + V",
"讓",
"使",
"causative",
"perception verbs"
],
"legend": [
{
"c": 1,
"label": "感官動詞 / 使役動詞"
},
{
"c": 2,
"label": "原形動詞 / V-ing"
}
],
"basic": [
{
"en": "I {1:saw} a cat {2:jump} over the wall.",
"zh": "我{1:看到}一隻貓{2:跳}過牆。"
},
{
"en": "We {1:heard} someone {2:singing} next door.",
"zh": "我們{1:聽到}隔壁有人{2:在唱歌}。"
},
{
"en": "Mom {1:made} me {2:clean} my room before dinner.",
"zh": "媽媽{1:叫}我晚餐前{2:打掃}房間。"
},
{
"en": "Will your parents {1:let} you {2:go} to the party?",
"zh": "你爸媽會{1:讓}你{2:去}派對嗎？"
},
{
"en": "The teacher {1:had} us {2:run} around the playground ten times.",
"zh": "老師{1:要}我們繞操場{2:跑}十圈。"
},
{
"en": "Did you {1:watch} the boys {2:play} basketball after school?",
"zh": "你放學後有{1:看}那些男生{2:打}籃球嗎？"
},
{
"en": "This funny movie always {1:makes} me {2:laugh}.",
"zh": "這部好笑的電影總是{1:讓}我{2:笑}出來。"
},
{
"en": "My dad doesn't {1:let} me {2:play} computer games at night.",
"zh": "我爸晚上不{1:讓}我{2:玩}電腦遊戲。"
},
{
"en": "I {1:felt} the house {2:shake} last night.",
"zh": "昨晚我{1:感覺到}房子在{2:搖}。"
}
],
"b5": [
{
"en": "The shopkeeper {1:let} us {2:try} a sample of the new cookies.",
"zh": "店老闆{1:讓}我們{2:試吃}新餅乾的樣品。"
},
{
"en": "We {1:watched} the soldiers {2:wave} to the people on the street.",
"zh": "我們{1:看著}士兵們向街上的人{2:揮手}。"
},
{
"en": "The dentist {1:had} me {2:open} my mouth wide.",
"zh": "牙醫{1:要}我把嘴巴{2:張}大。"
},
{
"en": "Early in the morning, I {1:heard} the hens {2:making} noise on the farm.",
"zh": "一大早我就{1:聽到}農場的母雞{2:在吵}。"
},
{
"en": "The teacher {1:made} the student who cheated {2:say} sorry.",
"zh": "老師{1:要}那個作弊的學生{2:道歉}。"
},
{
"en": "Nobody {1:saw} the spider {2:climbing} up the wall.",
"zh": "沒有人{1:看到}那隻蜘蛛{2:正在}往牆上{2:爬}。"
}
],
"news": [
{
"en": "Unlike its more famous cousin, Ig Nobel winners are picked for science that first {1:makes} you {2:laugh}, then {1:makes} you {2:think}.",
"zh": "和名氣更大的「表親」諾貝爾獎不同，搞笑諾貝爾獎得主是因為那些先{1:讓}你{2:發笑}、再{1:讓}你{2:思考}的科學而獲選。",
"outlet": "BBC",
"title": "BBC Inside Science - Ig Nobel Prizes: The craziest night in science",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/sounds/play/w3ct978r"
},
{
"en": "You could {1:see} Palmer {2:getting} better every single week, the confidence coming back, but then there was the complexity caused by Chelsea's defence.",
"zh": "你可以{1:看到} Palmer 每個星期都{2:越來越}好、信心也回來了，但接著卻遇上切爾西防守帶來的複雜狀況。",
"outlet": "BBC Sport",
"title": "Cole Palmer: Can Chelsea playmaker salvage his season?",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/sport/football/articles/cm702pze6r5no"
},
{
"en": "Which goes some way to explaining why scrolling through other people's Christmas photos always {1:makes} me {2:feel} slightly left behind.",
"zh": "這多少解釋了為什麼滑別人的聖誕節照片總是{1:讓}我{2:覺得}自己有點被拋在後面。",
"outlet": "The Guardian",
"title": "Don’t feel glum if your friends are having more fun this Christmas – there’s a mathematical explanation",
"date": "2026-12-13",
"url": "https://www.theguardian.com/commentisfree/2026/dec/13/friends-more-fun-this-christmas-mathematical-explanation"
}
]
},
{
"id": "ditransitive",
"name": "授與動詞",
"aliases": [
"授與動詞",
"授予動詞",
"雙受詞",
"give sb sth",
"give sth to sb",
"buy sth for sb",
"send",
"to / for",
"ditransitive",
"間接受詞"
],
"legend": [
{
"c": 1,
"label": "授與動詞（give / send / buy…）"
},
{
"c": 2,
"label": "人（接受者）"
},
{
"c": 3,
"label": "to / for"
}
],
"basic": [
{
"en": "My aunt {1:gave} {2:me} a new bike last year.",
"zh": "我阿姨去年{1:送}{2:我}一台新腳踏車。"
},
{
"en": "Can you {1:pass} {2:me} the salt, please?",
"zh": "可以請你把鹽{1:遞}給{2:我}嗎？"
},
{
"en": "Dad {1:bought} some flowers {3:for} {2:Mom} yesterday.",
"zh": "爸爸昨天{1:買}了一些花{3:給}{2:媽媽}。"
},
{
"en": "I {1:sent} a card {3:to} {2:my grandma} last week.",
"zh": "我上星期{1:寄}了一張卡片{3:給}{2:奶奶}。"
},
{
"en": "Mr. Lin {1:teaches} {2:us} English every Monday.",
"zh": "林老師每週一{1:教}{2:我們}英文。"
},
{
"en": "Will you {1:lend} your pen {3:to} {2:me}?",
"zh": "你可以把筆{1:借}{3:給}{2:我}嗎？"
},
{
"en": "She {1:made} {2:her son} a big breakfast this morning.",
"zh": "她今天早上{1:做}了一頓豐盛的早餐給{2:她兒子}。"
},
{
"en": "Please {1:show} your ticket {3:to} {2:the man} at the door.",
"zh": "請把你的票{1:給}門口那位{2:先生}{1:看}。"
},
{
"en": "Grandpa {1:told} {2:us} a funny story about his dog.",
"zh": "爺爺{1:講}了一個關於他的狗的好笑故事給{2:我們}聽。"
}
],
"b5": [
{
"en": "The salesman {1:offered} {2:us} a big discount on the bikes.",
"zh": "業務員{1:給}了{2:我們}腳踏車的大折扣。"
},
{
"en": "Mom {1:baked} a pumpkin pie {3:for} {2:our relatives}.",
"zh": "媽媽{1:烤}了一個南瓜派{3:給}{2:我們的親戚}。"
},
{
"en": "The company {1:sends} free samples {3:to} {2:its members}.",
"zh": "這家公司{1:寄}免費樣品{3:給}{2:它的會員}。"
},
{
"en": "My uncle {1:bought} {2:me} a box of lollipops when he visited.",
"zh": "叔叔來訪時{1:買}了一盒棒棒糖給{2:我}。"
},
{
"en": "The delivery man {1:handed} the box {3:to} {2:my dad}.",
"zh": "送貨員把箱子{1:交}{3:給}{2:我爸爸}。"
},
{
"en": "Could you {1:give} {2:me} some tips for the interview?",
"zh": "你可以{1:給}{2:我}一些面試的建議嗎？"
}
],
"news": [
{
"en": "If you, too, have a pie-loving loved one, why not {1:give} {2:them} the monthly joy of pastry?",
"zh": "如果你也有一位愛吃派的家人，何不{1:送}{2:他們}每個月一次的酥皮點心樂趣呢？",
"outlet": "The Guardian",
"title": "Break with tradition this Christmas",
"date": "2026-12-17",
"url": "https://www.theguardian.com/food/2026/dec/17/feast-christmas-vegetable-festive-family-food"
},
{
"en": "Her mother, Roberta, usually {1:bought} {2:her} £21 foundation from the brand's shop.",
"zh": "她的母親 Roberta 通常會在該品牌的店裡{1:買} 21 英鎊的粉底液給{2:她}。",
"outlet": "BBC",
"title": "A £17 foundation bought online left a burning rash. Here's how to spot fake make-up",
"date": "2026-12-10",
"url": "https://www.bbc.co.uk/news/articles/cqrmgvd2dg8mo"
},
{
"en": "She immediately {1:sent} a message {3:to} {2:her partner}, James Sandy, who was at work.",
"zh": "她立刻{1:傳}了訊息{3:給}正在上班的{2:伴侶} James Sandy。",
"outlet": "CBS News",
"title": "Toddler born deaf can hear after gene therapy trial breakthrough her parents call \"mind-blowing\"",
"date": "2024-05-10",
"url": "https://www.cbsnews.com/news/gene-therapy-trial-deafness-uk-girl-born-deaf-can-hear/"
},
{
"en": "\"It {1:gives} {2:me} so much joy to bake for people,\" she said.",
"zh": "她說：「為大家烘焙{1:帶給}{2:我}好多快樂。」",
"outlet": "NPR",
"title": "At this Little Free Bakery in Austin, neighbors come for the pastries and stay for community connection",
"date": "2026-11-25",
"url": "https://www.npr.org/2026/11/25/nx-s1-6005522/little-free-bakery-austin-community-connection"
}
]
},
{
"id": "spend-take-cost",
"name": "花費的說法（spend / take / cost）",
"aliases": [
"花費",
"花時間",
"花錢",
"spend",
"take",
"cost",
"It takes",
"spend V-ing",
"spend on",
"花了多少錢",
"花多久"
],
"legend": [
{
"c": 1,
"label": "spend / take / cost"
},
{
"c": 2,
"label": "V-ing / on / to V"
},
{
"c": 3,
"label": "時間或金錢"
}
],
"basic": [
{
"en": "I {1:spend} {3:two hours} {2:doing} my homework every night.",
"zh": "我每天晚上{1:花}{3:兩個小時}{2:寫}功課。"
},
{
"en": "She {1:spent} {3:500 dollars} {2:on} a new dress.",
"zh": "她{1:花}了{3:五百元}{2:買}一件新洋裝。"
},
{
"en": "It {1:takes} me {3:twenty minutes} {2:to walk} to school.",
"zh": "我{2:走路}到學校{1:要花}{3:二十分鐘}。"
},
{
"en": "The new shoes {1:cost} me {3:800 dollars}.",
"zh": "這雙新鞋{1:花了}我{3:八百元}。"
},
{
"en": "How long did it {1:take} you {2:to finish} the book?",
"zh": "你{1:花}了多久{2:看完}這本書？"
},
{
"en": "We {1:spent} {3:all weekend} {2:playing} games at home.",
"zh": "我們{1:花}了{3:整個週末}在家{2:玩}遊戲。"
},
{
"en": "Don't {1:spend} {3:too much money} {2:on} snacks.",
"zh": "不要{1:花}{3:太多錢}{2:在}零食上。"
},
{
"en": "This old bike only {1:cost} {3:100 dollars}.",
"zh": "這台舊腳踏車只{1:花了}{3:一百元}。"
},
{
"en": "It {1:took} them {3:three days} {2:to clean} the house.",
"zh": "他們{1:花}了{3:三天}{2:打掃}房子。"
}
],
"b5": [
{
"en": "My sister {1:spends} {3:an hour} {2:painting} every evening.",
"zh": "我姊姊每天傍晚都{1:花}{3:一個小時}{2:畫畫}。"
},
{
"en": "The engineers {1:spent} {3:a year} {2:creating} this new product.",
"zh": "工程師們{1:花}了{3:一年}{2:創造}出這項新產品。"
},
{
"en": "With the discount, the hairdryer only {1:cost} {3:500 dollars}.",
"zh": "打折之後，這台吹風機只{1:花了}{3:五百元}。"
},
{
"en": "It {1:took} the delivery man {3:ten minutes} {2:to find} our location.",
"zh": "送貨員{1:花}了{3:十分鐘}才{2:找到}我們的位置。"
},
{
"en": "It {1:takes} {3:many years} {2:to learn} a foreign language well.",
"zh": "要{2:學好}一門外語{1:需要花}{3:很多年}。"
},
{
"en": "How much money did you {1:spend} {2:on} popcorn and candy?",
"zh": "你{1:花}了多少錢{2:買}爆米花和糖果？"
}
],
"news": [
{
"en": "The Hera mission will {1:spend} {3:the next six months} {2:studying} Dimorphos and Didymos, sending back more images taken from closer up in higher resolution.",
"zh": "赫拉任務將{1:花}{3:接下來的六個月}{2:研究}雙衛星小行星 Dimorphos 和 Didymos，並從更近的距離傳回更高解析度的影像。",
"outlet": "BBC",
"title": "Hera mission images from asteroid crash show stadium-sized crater",
"date": "2026-11-25",
"url": "https://www.bbc.co.uk/news/articles/cw8dv112r5gmo"
},
{
"en": "Diagnosed with autism at 33, Freeman had {1:spent} {3:much of her life} {2:struggling} to understand her own feelings.",
"zh": "Freeman 33 歲時被診斷出自閉症，在那之前她{1:花}了{3:大半輩子}{2:努力}去理解自己的感受。",
"outlet": "NPR",
"title": "'Morning Edition' hosts revisit their favorite interviews of 2026",
"date": "2026-12-16",
"url": "https://www.npr.org/2026/12/16/g-s1-159699/morning-edition-favorite-interviews-2026"
}
]
},
{
"id": "used-to",
"name": "used to（過去的習慣）",
"aliases": [
"used to",
"use to",
"過去習慣",
"以前常常",
"過去的習慣",
"didn't use to",
"以前",
"used to + V"
],
"legend": [
{
"c": 1,
"label": "used to"
},
{
"c": 2,
"label": "原形動詞"
}
],
"basic": [
{
"en": "I {1:used to} {2:be} afraid of big dogs.",
"zh": "我{1:以前}很{2:怕}大狗。"
},
{
"en": "My dad {1:used to} {2:play} baseball when he was young.",
"zh": "我爸爸年輕時{1:以前常}{2:打}棒球。"
},
{
"en": "There {1:used to} {2:be} a big tree in front of our school.",
"zh": "我們學校前面{1:以前}{2:有}一棵大樹。"
},
{
"en": "She didn't {1:use to} {2:like} vegetables, but now she does.",
"zh": "她{1:以前}不{2:喜歡}吃青菜，但現在喜歡了。"
},
{
"en": "Did you {1:use to} {2:walk} to school every day?",
"zh": "你{1:以前}每天都{2:走路}上學嗎？"
},
{
"en": "We {1:used to} {2:live} in a small town near the sea.",
"zh": "我們{1:以前}{2:住}在海邊的一個小鎮。"
},
{
"en": "Grandma {1:used to} {2:tell} me stories before bed.",
"zh": "奶奶{1:以前常在}睡前{2:講}故事給我聽。"
},
{
"en": "Tom {1:used to} {2:get up} late, but now he gets up early.",
"zh": "Tom {1:以前}都很晚{2:起床}，但現在很早起。"
}
],
"b5": [
{
"en": "My grandpa {1:used to} {2:be} a soldier when he was young.",
"zh": "我爺爺年輕時{1:曾經}{2:是}一名軍人。"
},
{
"en": "This old store {1:used to} {2:sell} cheap candy and lollipops.",
"zh": "這家老店{1:以前}{2:賣}便宜的糖果和棒棒糖。"
},
{
"en": "In my childhood, I {1:used to} {2:keep} a pet bunny.",
"zh": "我小時候{1:曾經}{2:養}過一隻寵物兔。"
},
{
"en": "My aunt {1:used to} {2:work} as a lawyer in a big company.",
"zh": "我阿姨{1:以前}在一家大公司{2:當}律師。"
},
{
"en": "People {1:used to} {2:write} letters to their foreign friends.",
"zh": "人們{1:以前}會{2:寫}信給外國朋友。"
},
{
"en": "When I was a kid, I {1:used to} {2:have} a sweet tooth.",
"zh": "我小時候{1:以前}很{2:愛}吃甜食。"
}
],
"news": [
{
"en": "\"I {1:used to} {2:hate} the alarm clock, and now I love it because it means I've potentially got another day ahead,\" he said.",
"zh": "他說：「我{1:以前}很{2:討厭}鬧鐘，現在卻很愛它，因為那代表我可能又多了一天。」",
"outlet": "BBC",
"title": "Comedian Elis James says Rhod Gilbert paid off his overdraft",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/c8e3969k2r59o"
},
{
"en": "Mike {1:used to} {2:ride} with a \"gang\" in Ithaca and now rides with one in Burlington, Vermont.",
"zh": "Mike {1:以前}在綺色佳和一群「車友幫」一起{2:騎車}，現在則在佛蒙特州的伯靈頓和另一群人一起騎。",
"outlet": "The Guardian",
"title": "Can you solve it? This biker puzzle is a ride!",
"date": "2026-12-07",
"url": "https://www.theguardian.com/science/2026/dec/07/can-you-solve-it-this-biker-puzzle-is-a-ride"
}
]
},
{
"id": "passive",
"name": "被動語態",
"aliases": [
"被動",
"被動語態",
"被動式",
"be + p.p.",
"passive voice",
"passive",
"by",
"被",
"is made",
"was built"
],
"legend": [
{
"c": 1,
"label": "be 動詞（含助動詞 / 完成式）"
},
{
"c": 2,
"label": "過去分詞 p.p."
},
{
"c": 3,
"label": "by（動作者）"
}
],
"basic": [
{
"en": "This classroom {1:is} {2:cleaned} every day.",
"zh": "這間教室每天都{1:有人}{2:打掃}。"
},
{
"en": "The window {1:was} {2:broken} {3:by} the boys yesterday.",
"zh": "窗戶昨天{1:被}那些男生{2:打破}了。"
},
{
"en": "English {1:is} {2:spoken} in many countries.",
"zh": "很多國家都{2:說}英語。"
},
{
"en": "The birthday cake {1:was} {2:made} {3:by} my sister.",
"zh": "這個生日蛋糕是{3:由}我姊姊{2:做}的。"
},
{
"en": "{1:Were} these photos {2:taken} in Japan?",
"zh": "這些照片是在日本{2:拍}的嗎？"
},
{
"en": "The library {1:will be} {2:closed} next Monday.",
"zh": "圖書館下週一{2:不開放}。"
},
{
"en": "Your homework {1:must be} {2:finished} before dinner.",
"zh": "你的功課{1:必須}在晚餐前{2:完成}。"
},
{
"en": "The lost dog {1:has been} {2:found} {3:by} a kind girl.",
"zh": "那隻走失的狗已經{1:被}一個好心的女孩{2:找到}了。"
},
{
"en": "The game {1:wasn't} {2:played} because of the rain.",
"zh": "因為下雨，比賽{2:沒有舉行}。"
}
],
"b5": [
{
"en": "The pumpkin pie {1:was} {2:baked} {3:by} my grandma.",
"zh": "這個南瓜派是{3:由}我奶奶{2:烤}的。"
},
{
"en": "This product {1:is} {2:made} in Taiwan and {2:sold} everywhere.",
"zh": "這項產品是在台灣{2:製造}的，而且到處都有{2:賣}。"
},
{
"en": "The school fair {1:will be} {2:held} next Friday.",
"zh": "園遊會將在下週五{2:舉行}。"
},
{
"en": "Christmas Eve {1:is} {2:celebrated} in many countries.",
"zh": "很多國家都會{2:慶祝}平安夜。"
},
{
"en": "The new bridge {1:was} {2:built} {3:by} a team of engineers.",
"zh": "這座新橋是{3:由}一群工程師{2:建造}的。"
},
{
"en": "The singer {1:was} {2:interviewed} on TV last night.",
"zh": "那位歌手昨晚在電視上{1:接受}{2:訪問}。"
}
],
"news": [
{
"en": "The nearly two-pound meteorite {1:was} {2:found} in Mali.",
"zh": "這顆將近兩磅重的隕石是在馬利{2:被發現}的。",
"outlet": "CBS News",
"title": "Rose-colored meteorite found in the Sahara Desert turns out to be 4.1 billion-year-old piece of Mars",
"date": "2026-10-30",
"url": "https://www.cbsnews.com/news/mars-meteorite-found-sahara-desert/"
},
{
"en": "The final {1:will be} {2:played} at Wembley on Sunday, 21 March.",
"zh": "決賽將於 3 月 21 日星期日在溫布利球場{2:舉行}。",
"outlet": "BBC Sport",
"title": "Carabao Cup draw: Man City to face Everton, Liverpool play Crystal Palace",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/sport/football/articles/cklyeeld5eg3o"
},
{
"en": "Apophis {1:was} {2:discovered} in 2004 and it {1:was} initially {2:thought} it might hit the Earth as early as 13 April 2029.",
"zh": "阿波菲斯小行星於 2004 年{1:被}{2:發現}，當初{1:被}{2:認為}最快可能在 2029 年 4 月 13 日撞上地球。",
"outlet": "BBC",
"title": "Hera mission images from asteroid crash show stadium-sized crater",
"date": "2026-11-25",
"url": "https://www.bbc.co.uk/news/articles/cw8dv112r5gmo"
},
{
"en": "So far this year, Joro spiders {1:have been} {2:spotted} in Georgia, the Carolinas, Tennessee and Alabama, according to public trackers.",
"zh": "根據公開的追蹤資料，今年到目前為止，喬羅蛛已在喬治亞州、南北卡羅來納州、田納西州和阿拉巴馬州{1:被}{2:發現}。",
"outlet": "CBS News",
"title": "Huge, invasive Joro spiders are spreading in several states again. Here's what to do if you spot one.",
"date": "2026-08-20",
"url": "https://www.cbsnews.com/news/joro-spiders-spreading-invasive-species-what-to-do/"
}
]
},
{
"id": "coord",
"name": "對等連接詞",
"aliases": [
"對等連接詞",
"連接詞",
"對等連接",
"and",
"but",
"or",
"both and",
"either or",
"not only but also",
"coordinating conjunction",
"conjunction"
],
"legend": [
{
"c": 1,
"label": "and / or（並列、選擇）"
},
{
"c": 2,
"label": "but / so（轉折、結果）"
},
{
"c": 3,
"label": "成對連接詞 both…and / either…or / not only…but also"
}
],
"basic": [
{
"en": "I like dogs, {2:but} my sister likes cats.",
"zh": "我喜歡狗，{2:但是}我姊姊喜歡貓。"
},
{
"en": "It was raining, {2:so} we stayed at home.",
"zh": "當時在下雨，{2:所以}我們待在家裡。"
},
{
"en": "Do you want tea {1:or} milk?",
"zh": "你要茶{1:還是}牛奶？"
},
{
"en": "Tom {1:and} I play basketball after school.",
"zh": "Tom {1:和}我放學後打籃球。"
},
{
"en": "{3:Both} Amy {3:and} her brother are good at math.",
"zh": "Amy {3:和}她弟弟{3:都}很擅長數學。"
},
{
"en": "You can {3:either} walk {3:or} take the bus to school.",
"zh": "你可以走路{3:或}搭公車上學（{3:二選一}）。"
},
{
"en": "He is {3:not only} smart {3:but also} kind.",
"zh": "他{3:不但}聰明，{3:而且}善良。"
},
{
"en": "I was hungry, {2:but} there was no food in the kitchen.",
"zh": "我肚子餓了，{2:但是}廚房裡沒有食物。"
},
{
"en": "We can watch a movie {1:or} play games tonight.",
"zh": "我們今晚可以看電影{1:或}玩遊戲。"
},
{
"en": "She studied hard, {2:so} she passed the test.",
"zh": "她很用功讀書，{2:所以}考試及格了。"
}
],
"b5": [
{
"en": "The store is having a big discount, {2:so} many people are waiting outside.",
"zh": "這家店正在大打折，{2:所以}很多人在外面排隊等。"
},
{
"en": "My uncle is an engineer, {1:and} my aunt is a lawyer.",
"zh": "我叔叔是工程師，{1:而}我阿姨是律師。"
},
{
"en": "{3:Both} the shopkeeper {3:and} the salesman were very helpful.",
"zh": "店老闆{3:和}推銷員{3:都}很樂於幫忙。"
},
{
"en": "You can {3:either} buy it now {3:or} wait for the discount next week.",
"zh": "你可以現在買，{3:或是}等下週的折扣。"
},
{
"en": "Reading is {3:not only} fun {3:but also} a good way to get knowledge.",
"zh": "閱讀{3:不但}有趣，{3:而且}是獲得知識的好方法。"
},
{
"en": "He tried to cheat on the test, {2:but} the teacher saw him.",
"zh": "他想在考試時作弊，{2:但是}老師看到他了。"
}
],
"news": [
{
"en": "Almost all bottled water sold in British supermarkets is classified as {3:either} spring water {3:or} natural mineral water.",
"zh": "英國超市販售的瓶裝水幾乎全部被歸類為泉水{3:或}天然礦泉水（{3:兩者之一}）。",
"outlet": "BBC News",
"title": "So why are some people worried about drinking British tap water?",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cke89rm31487o"
},
{
"en": "They came {3:not only} to watch the Tampa Bay Lightning's minor league team play the Hamilton Hammers, {3:but also} for the team's hockey romance night.",
"zh": "他們來{3:不只}是為了看坦帕灣閃電隊的小聯盟球隊對戰漢米爾頓鐵鎚隊，{3:也}是為了球隊的冰球浪漫小說之夜。",
"outlet": "NPR",
"title": "Professional sports teams are hosting book-themed nights",
"date": "2026-12-11",
"url": "https://www.npr.org/2026/12/11/nx-s1-6060359/sports-romance-books"
},
{
"en": "There are plenty of choices for accommodation, {3:both} expensive {3:and} cheap.",
"zh": "住宿的選擇很多，貴的{3:和}便宜的{3:都}有。",
"outlet": "The Guardian",
"title": "'The run ends in the centre of this beautiful village': readers' favourite small ski resorts in Europe",
"date": "2026-10-23",
"url": "https://www.theguardian.com/travel/2026/oct/23/readers-favourite-small-ski-resorts-skiing-europe"
}
]
},
{
"id": "subord",
"name": "從屬連接詞（副詞子句）",
"aliases": [
"從屬連接詞",
"從屬子句",
"副詞子句",
"連接詞",
"subordinating conjunction"
],
"legend": [
{
"c": 1,
"label": "原因 because"
},
{
"c": 2,
"label": "時間 when / while / before / after / until"
},
{
"c": 3,
"label": "讓步 although（雖然，不與 but 連用）"
}
],
"basic": [
{
"en": "I stayed home {1:because} I was sick.",
"zh": "我待在家，{1:因為}我生病了。"
},
{
"en": "{2:When} I got home, my mom was cooking dinner.",
"zh": "{2:當}我到家時，媽媽正在煮晚餐。"
},
{
"en": "My dad was reading {2:while} I was doing my homework.",
"zh": "我在寫功課{2:的時候}，爸爸正在看書。"
},
{
"en": "Wash your hands {2:before} you eat.",
"zh": "吃東西{2:之前}要洗手。"
},
{
"en": "{2:After} we finished the test, we played basketball.",
"zh": "我們考完試{2:之後}去打籃球。"
},
{
"en": "{3:Although} it was cold, Ben went swimming.",
"zh": "{3:雖然}天氣很冷，Ben 還是去游泳了。"
},
{
"en": "Please wait here {2:until} I come back.",
"zh": "請在這裡等，{2:直到}我回來。"
},
{
"en": "We didn't go to the park {1:because} it rained.",
"zh": "我們沒去公園，{1:因為}下雨了。"
},
{
"en": "{3:Although} the bag was expensive, she still bought it.",
"zh": "{3:雖然}那個包包很貴，她還是買了。"
}
],
"b5": [
{
"en": "We celebrated {1:because} our team won the game.",
"zh": "我們慶祝，{1:因為}我們的隊伍贏了比賽。"
},
{
"en": "{3:Although} the product is cheap, it is not very good.",
"zh": "{3:雖然}這個產品很便宜，但品質不太好。"
},
{
"en": "{2:While} I was waiting for the delivery, I watched TV.",
"zh": "我在等外送{2:的時候}看了電視。"
},
{
"en": "Brush your teeth {2:before} you go to the dentist.",
"zh": "去看牙醫{2:之前}要先刷牙。"
},
{
"en": "The kids kept playing {2:until} their relatives arrived.",
"zh": "孩子們一直玩，{2:直到}親戚們到了。"
},
{
"en": "{2:After} he became an engineer, he moved to a foreign country.",
"zh": "他成為工程師{2:之後}搬到了國外。"
}
],
"news": [
{
"en": "{2:Before} he founded his own business, he was working for a medical technology start-up.",
"zh": "他在創立自己的公司{2:之前}，在一家醫療科技新創公司工作。",
"outlet": "BBC News",
"title": "'It used to be against my morals': The young defence entrepreneurs",
"date": "2026-12-03",
"url": "https://www.bbc.co.uk/news/articles/c6wy070x0j8do"
},
{
"en": "{2:While} the pastry is chilling, make the frangipane.",
"zh": "在派皮冷藏{2:的時候}，來做杏仁奶油餡。",
"outlet": "The Guardian",
"title": "Mince pie tart and chocolate roulade: Thomasina Miers' recipes for Christmas desserts",
"date": "2026-12-15",
"url": "https://www.theguardian.com/food/2026/dec/15/mince-pie-tart-and-chocolate-roulade-recipes-christmas-desserts-thomasina-miers"
},
{
"en": "{2:When} we started exploring, we found ancient stone sites and rorbu (fishers' cabins), which you can visit.",
"zh": "{2:當}我們開始探索時，發現了古老的石頭遺址和 rorbu（漁夫小屋），這些都可以參觀。",
"outlet": "The Guardian",
"title": "'Take any path and it's beautiful': readers' favourite national and regional parks in Europe",
"date": "2026-11-27",
"url": "https://www.theguardian.com/travel/2026/nov/27/readers-favourite-national-parks-europe"
},
{
"en": "{1:Because} cycling is taken so seriously as a mass transit option, there is generally a high compliance level with the rules.",
"zh": "{1:因為}騎自行車被當成一種重要的大眾交通方式，所以大家普遍很遵守規則。",
"outlet": "BBC News",
"title": "Why some cyclists run red lights - and what could stop them",
"date": "2026-12-18",
"url": "https://www.bbc.co.uk/news/articles/c6kgrr3kxl47o"
}
]
},
{
"id": "if-time",
"name": "條件句與時間副詞子句（現在式代替未來式）",
"aliases": [
"條件句",
"if 子句",
"if子句",
"時間副詞子句",
"時間子句",
"副詞子句",
"現在式代替未來式",
"以現在代替未來",
"conditional"
],
"legend": [
{
"c": 1,
"label": "if / when / before / after / as soon as / until"
},
{
"c": 2,
"label": "子句動詞用現在式"
},
{
"c": 3,
"label": "主要子句用未來式 will"
}
],
"basic": [
{
"en": "{1:If} it {2:rains} tomorrow, we {3:will stay} at home.",
"zh": "{1:如果}明天{2:下雨}，我們{3:會待}在家。"
},
{
"en": "I {3:will call} you {1:as soon as} I {2:get} home.",
"zh": "我{1:一}{2:到}家{1:就}{3:會打}電話給你。"
},
{
"en": "{1:When} my dad {2:comes} back, we {3:will have} dinner.",
"zh": "{1:等}爸爸{2:回來}，我們就{3:會吃}晚餐。"
},
{
"en": "{1:If} you {2:don't hurry}, you {3:will miss} the bus.",
"zh": "{1:如果}你{2:不快一點}，你{3:會錯過}公車。"
},
{
"en": "She {3:will clean} her room {1:before} her friends {2:arrive}.",
"zh": "她{3:會}在朋友{2:到}{1:之前}{3:打掃}房間。"
},
{
"en": "{1:After} I {2:finish} my homework, I {3:will play} games.",
"zh": "我{2:寫完}功課{1:之後}{3:會玩}遊戲。"
},
{
"en": "{3:Will} you {3:go} out {1:if} it {2:is} sunny this weekend?",
"zh": "{1:如果}這週末{2:是}晴天，你{3:會}出去嗎？"
},
{
"en": "We {3:won't start} the game {1:until} everyone {2:is} here.",
"zh": "{1:等到}大家都{2:到}了，我們才{3:會開始}比賽。"
}
],
"b5": [
{
"en": "{1:If} you {2:cheat} on the test, the teacher {3:will be} mad.",
"zh": "{1:如果}你考試{2:作弊}，老師{3:會}很生氣。"
},
{
"en": "I {3:will send} you a sample {1:as soon as} it {2:arrives}.",
"zh": "樣品{1:一}{2:到}，我{1:就}{3:會寄}給你。"
},
{
"en": "{1:When} the delivery {2:comes}, my mom {3:will pay} for it.",
"zh": "外送{2:來}{1:的時候}，我媽媽{3:會付}錢。"
},
{
"en": "{1:If} you {2:work} hard, you {3:will have} a better chance of success.",
"zh": "{1:如果}你{2:努力}，你{3:會有}更大的成功機會。"
},
{
"en": "We {3:will celebrate} {1:after} the school fair {2:ends}.",
"zh": "園遊會{2:結束}{1:後}我們{3:會慶祝}。"
},
{
"en": "{1:Before} you {2:go} to a foreign country, you {3:will need} to learn some of its language.",
"zh": "{1:在}你{2:去}國外{1:之前}，你{3:會需要}學一些當地的語言。"
}
],
"news": [
{
"en": "{1:If} it {2:is} cloudy or storming, unfortunately you {3:will not be} able to see them.",
"zh": "{1:如果}天空{2:是}多雲或有暴風雨，很可惜你{3:將}看不到它們（流星）。",
"outlet": "NPR",
"title": "How to watch Geminids meteor shower at its peak this weekend",
"date": "2026-12-12",
"url": "https://www.npr.org/2026/12/12/nx-s1-6076837/geminids-meteor-shower-peaks"
},
{
"en": "They {3:will find} out which of the two they will face {1:when} the draw {2:takes} place on 15 January.",
"zh": "{1:等}1 月 15 日抽籤{2:舉行}時，他們{3:就會知道}要對上兩隊中的哪一隊。",
"outlet": "The Guardian",
"title": "Panathinaikos 1-1 Brighton, Ajax 1-2 Getafe: Conference League: league phase finale – as it happened",
"date": "2026-12-17",
"url": "https://www.theguardian.com/football/live/2026/dec/17/conference-league-phase-finale-clockwatch-live-updates"
},
{
"en": "{1:If} it {2:determines} a user is under 16, it {3:will block} them.",
"zh": "{1:如果}系統{2:判定}使用者未滿 16 歲，就{3:會封鎖}他們。",
"outlet": "BBC News",
"title": "Seven key questions about the UK's social media ban for under-16s",
"date": "2026-12-07",
"url": "https://www.bbc.co.uk/news/articles/ckn90qz0e4lyo"
}
]
},
{
"id": "participle-adj",
"name": "分詞形容詞（-ing / -ed）",
"aliases": [
"分詞形容詞",
"情緒形容詞",
"感受形容詞",
"-ing -ed",
"ing ed 形容詞",
"boring bored",
"exciting excited",
"interesting interested",
"participle adjective",
"令人 感到"
],
"legend": [
{
"c": 1,
"label": "-ing 令人…的（描述事物）"
},
{
"c": 2,
"label": "-ed 感到…的（描述人的感受）"
}
],
"basic": [
{
"en": "The movie was so {1:boring} that I went to sleep.",
"zh": "那部電影太{1:無聊}了，我都睡著了。"
},
{
"en": "I am {2:bored} because there is nothing to do.",
"zh": "我{2:覺得很無聊}，因為沒事可做。"
},
{
"en": "The game last night was really {1:exciting}.",
"zh": "昨晚的比賽真的很{1:刺激}。"
},
{
"en": "The kids were {2:excited} about the school trip.",
"zh": "孩子們對校外教學感到很{2:興奮}。"
},
{
"en": "This book is very {1:interesting}.",
"zh": "這本書很{1:有趣}。"
},
{
"en": "Are you {2:interested} in music?",
"zh": "你對音樂{2:有興趣}嗎？"
},
{
"en": "She was {2:surprised} to see her old friend.",
"zh": "她看到老朋友時很{2:驚訝}。"
},
{
"en": "We were {2:tired} after the long walk.",
"zh": "走了很長一段路之後，我們很{2:累}。"
},
{
"en": "My little brother was {2:scared} of the dark.",
"zh": "我弟弟{2:害怕}黑暗。"
}
],
"b5": [
{
"en": "The news was {1:surprising}, so everyone was {2:surprised}.",
"zh": "這個消息{1:令人驚訝}，所以大家都很{2:驚訝}。"
},
{
"en": "Cleaning all the rooms is very {1:tiring}.",
"zh": "打掃所有的房間{1:很累人}。"
},
{
"en": "My dad was {2:tired} after a {1:tiring} day at the company.",
"zh": "在公司度過{1:累人的}一天後，爸爸很{2:疲倦}。"
},
{
"en": "The kids were {2:excited} to celebrate Christmas Eve together.",
"zh": "孩子們對一起慶祝平安夜感到很{2:興奮}。"
},
{
"en": "I'm {2:interested} in becoming an engineer.",
"zh": "我{2:對}當工程師{2:有興趣}。"
},
{
"en": "The history class was {1:boring}, but today's topic is {1:interesting}.",
"zh": "歷史課很{1:無聊}，但今天的主題很{1:有趣}。"
}
],
"news": [
{
"en": "\"This is dispelling the myth that museums are {1:boring} and just for old people,\" the 27-year-old says.",
"zh": "這位 27 歲的年輕人說：「這打破了博物館很{1:無聊}、只適合老人的迷思。」",
"outlet": "BBC News",
"title": "A £22 pigeon cap reveals how Britain's museums are changing",
"date": "2026-12-13",
"url": "https://www.bbc.co.uk/news/articles/cw80820g2ppko"
},
{
"en": "The latest numbers are {1:disappointing} and make the road to recovery longer for critically endangered North Atlantic right whales.",
"zh": "最新的數字{1:令人失望}，也讓極度瀕危的北大西洋露脊鯨的復育之路變得更長。",
"outlet": "CBS News",
"title": "Right whale population drops, reversing recent trend and alarming scientists",
"date": "2026-11-16",
"url": "https://www.cbsnews.com/news/right-whale-population-drops-reversing-recent-trend-alarming-scientists/"
}
]
},
{
"id": "that-clause",
"name": "that 名詞子句",
"aliases": [
"that 子句",
"that子句",
"名詞子句",
"that 名詞子句",
"that",
"think that",
"believe that",
"know that",
"say that",
"hope that",
"noun clause"
],
"legend": [
{
"c": 1,
"label": "動詞 think / believe / know / say / hope"
},
{
"c": 2,
"label": "that（可省略）"
},
{
"c": 3,
"label": "形容詞 sure / afraid / glad + that"
}
],
"basic": [
{
"en": "I {1:think} {2:that} English is easy.",
"zh": "我{1:覺得}英文很簡單。"
},
{
"en": "Do you {1:know} {2:that} Tom moved to Tainan?",
"zh": "你{1:知道} Tom 搬到台南了嗎？"
},
{
"en": "My mom {1:said} {2:that} dinner was ready.",
"zh": "媽媽{1:說}晚餐準備好了。"
},
{
"en": "We {1:hope} {2:that} you can come to the party.",
"zh": "我們{1:希望}你能來參加派對。"
},
{
"en": "I don't {1:believe} {2:that} he did it.",
"zh": "我不{1:相信}是他做的。"
},
{
"en": "I'm {3:sure} {2:that} we will win the game.",
"zh": "我{3:確定}我們會贏得比賽。"
},
{
"en": "She {1:thinks} her cat is the cutest in the world.",
"zh": "她{1:認為}她的貓是全世界最可愛的。"
},
{
"en": "I'm {3:afraid} {2:that} I can't go with you.",
"zh": "我{3:恐怕}不能跟你去。"
},
{
"en": "Ben {1:told} me {2:that} he lost his bike.",
"zh": "Ben {1:告訴}我他的腳踏車弄丟了。"
},
{
"en": "We are {3:glad} {2:that} you are here.",
"zh": "我們很{3:高興}你在這裡。"
}
],
"b5": [
{
"en": "I {1:hope} {2:that} the delivery will arrive today.",
"zh": "我{1:希望}包裹今天會送到。"
},
{
"en": "The teacher {1:knows} {2:that} nobody cheated on the test.",
"zh": "老師{1:知道}沒有人考試作弊。"
},
{
"en": "Many people {1:believe} {2:that} success comes from hard work.",
"zh": "很多人{1:相信}成功來自努力。"
},
{
"en": "The shopkeeper {1:said} {2:that} we could get a discount.",
"zh": "店老闆{1:說}我們可以打折。"
},
{
"en": "I {1:understand} {2:that} learning a foreign language takes time.",
"zh": "我{1:了解}學外語需要時間。"
},
{
"en": "Do you {1:think} {2:that} this product is too expensive?",
"zh": "你{1:覺得}這個產品太貴嗎？"
}
],
"news": [
{
"en": "Others {1:think} {2:that} the line between history and consumerism is increasingly blurred.",
"zh": "也有人{1:認為}歷史與消費主義之間的界線越來越模糊。",
"outlet": "BBC News",
"title": "A £22 pigeon cap reveals how Britain's museums are changing",
"date": "2026-12-13",
"url": "https://www.bbc.co.uk/news/articles/cw80820g2ppko"
},
{
"en": "Stauffer, like Mason in Austin, {1:hopes} {2:that} the movement continues to grow.",
"zh": "Stauffer 和奧斯汀的 Mason 一樣，{1:希望}這個運動能持續擴大。",
"outlet": "NPR",
"title": "At this Little Free Bakery in Austin, neighbors come for the pastries and stay for community connection",
"date": "2026-11-25",
"url": "https://www.npr.org/2026/11/25/nx-s1-6005522/little-free-bakery-austin-community-connection"
},
{
"en": "An analysis of 500 North American bird species last year {1:found} {2:that} three-quarters are declining across their ranges, with two-thirds of the total shrinking significantly.",
"zh": "去年一項針對 500 種北美鳥類的分析{1:發現}，四分之三的鳥種在分布範圍內數量減少，其中三分之二大幅下降。",
"outlet": "The Guardian",
"title": "Eskimo curlew becomes first Canadian bird to be declared extinct in 100 years",
"date": "2026-12-15",
"url": "https://www.theguardian.com/world/2026/dec/15/eskimo-curlew-extinct-bird"
}
]
},
{
"id": "indirect-q",
"name": "間接問句",
"aliases": [
"間接問句",
"間接問句語序",
"名詞子句",
"wh 名詞子句",
"疑問詞名詞子句",
"Do you know",
"where",
"what",
"if whether",
"whether",
"indirect question",
"embedded question"
],
"legend": [
{
"c": 1,
"label": "疑問詞 what / where / who / when / why / how"
},
{
"c": 2,
"label": "主詞＋動詞（直述句語序）"
},
{
"c": 3,
"label": "if / whether（是否）"
}
],
"basic": [
{
"en": "Do you know {1:where} {2:he lives}?",
"zh": "你知道他住{1:哪裡}嗎？"
},
{
"en": "I don't know {1:what} {2:her name is}.",
"zh": "我不知道她叫{1:什麼}名字。"
},
{
"en": "Can you tell me {1:how} {2:I can get} to the station?",
"zh": "你能告訴我{1:怎麼}去車站嗎？"
},
{
"en": "Please tell me {1:when} {2:the class starts}.",
"zh": "請告訴我課{1:什麼時候}開始。"
},
{
"en": "Do you know {1:why} {2:Amy is crying}?",
"zh": "你知道 Amy {1:為什麼}在哭嗎？"
},
{
"en": "I'm not sure {3:if} {2:he will come} to the party.",
"zh": "我不確定他{3:會不會}來派對。"
},
{
"en": "Can you tell me {1:who} {2:that boy is}?",
"zh": "你能告訴我那個男孩{1:是誰}嗎？"
},
{
"en": "My mom asked me {1:what} {2:I wanted} for dinner.",
"zh": "媽媽問我晚餐想吃{1:什麼}。"
},
{
"en": "I don't know {1:how much} {2:the shoes are}.",
"zh": "我不知道這雙鞋{1:多少錢}。"
},
{
"en": "Do you know {3:if} {2:the store is} open today?",
"zh": "你知道那家店今天{3:有沒有}開嗎？"
}
],
"b5": [
{
"en": "Do you know {3:whether} {2:the store has} any discount today?",
"zh": "你知道那家店今天{3:是否}有打折嗎？"
},
{
"en": "I don't understand {1:why} {2:he cheated} on the test.",
"zh": "我不懂他{1:為什麼}考試作弊。"
},
{
"en": "Can you tell me {1:where} {2:the nearest dentist is}?",
"zh": "你能告訴我最近的牙醫在{1:哪裡}嗎？"
},
{
"en": "Nobody knows {1:when} {2:the delivery will arrive}.",
"zh": "沒有人知道貨{1:什麼時候}會送到。"
},
{
"en": "The lawyer asked me {1:what} {2:I saw} that night.",
"zh": "律師問我那晚看到了{1:什麼}。"
},
{
"en": "I can't remember {1:how} {2:we celebrated} my birthday last year.",
"zh": "我不記得我們去年{1:怎麼}慶祝我的生日。"
}
],
"news": [
{
"en": "Here with neutrinos, we don't know {1:what} {2:the future is}.",
"zh": "在微中子研究上，我們不知道未來會{1:是什麼樣子}。",
"outlet": "NPR",
"title": "Scientists install sensors in Lake Superior to spot and study 'ghost particles'",
"date": "2026-12-08",
"url": "https://www.npr.org/2026/12/08/nx-s1-6052466/scientists-install-sensors-in-lake-superior-to-spot-and-study-ghost-particles"
},
{
"en": "But Teghaza 001 shows {1:how} {2:Mars' crust formed} from cooling magma and was then changed by water on the planet's surface.",
"zh": "但 Teghaza 001 顯示了火星地殼{1:如何}由冷卻的岩漿形成，之後又被行星表面的水改變。",
"outlet": "CBS News",
"title": "Rose-colored meteorite found in the Sahara Desert turns out to be 4.1 billion-year-old piece of Mars",
"date": "2026-10-30",
"url": "https://www.cbsnews.com/news/mars-meteorite-found-sahara-desert/"
},
{
"en": "It would be interesting to see {1:what} {2:[the whales] are feeding} on because tuna are not commonly seen here in the Irish Sea.",
"zh": "「如果能看看這些鯨魚在吃{1:什麼}會很有趣，因為鮪魚在愛爾蘭海這裡並不常見。」",
"outlet": "The Guardian",
"title": "Orcas spotted off Wales coast may have been lured by tuna",
"date": "2026-12-17",
"url": "https://www.theguardian.com/environment/2026/dec/17/rare-and-exciting-orcas-spotted-off-the-coast-of-wales"
}
]
},
{
"id": "until",
"name": "until 直到…（not … until 直到…才）",
"aliases": [
"until",
"not until",
"not...until",
"直到",
"直到才",
"直到…才",
"until子句",
"till",
"連接詞 until",
"時間副詞子句"
],
"legend": [
{
"c": 1,
"label": "until（直到…）"
},
{
"c": 2,
"label": "until 子句的動詞（談未來用現在式）"
},
{
"c": 3,
"label": "主要子句的否定 not / didn't / won't（直到…才）"
}
],
"basic": [
{
"en": "Please wait here {1:until} the bus {2:comes}.",
"zh": "請在這裡等，{1:直到}公車{2:來}。"
},
{
"en": "I {3:didn't} go to bed {1:until} I {2:finished} my homework.",
"zh": "我{1:直到}{2:寫完}功課{3:才}去睡覺。"
},
{
"en": "We played basketball {1:until} it {2:got} dark.",
"zh": "我們一直打籃球，{1:直到}天{2:黑了}。"
},
{
"en": "Tom {3:won't} eat dinner {1:until} his dad {2:comes} home.",
"zh": "Tom 要{1:等到}他爸爸{2:回}家{3:才}會吃晚餐。"
},
{
"en": "The baby cried {1:until} her mother {2:picked} her up.",
"zh": "寶寶一直哭，{1:直到}媽媽把她{2:抱}起來。"
},
{
"en": "{3:Don't} open the box {1:until} your birthday {2:comes}.",
"zh": "{1:等到}你生日{2:到了}{3:才}可以打開這個盒子。"
},
{
"en": "She {3:didn't} know the answer {1:until} the teacher {2:told} her.",
"zh": "她{1:直到}老師{2:告訴}她，{3:才}知道答案。"
},
{
"en": "Can you stay with me {1:until} the rain {2:stops}?",
"zh": "你可以陪我{1:到}雨{2:停}嗎？"
},
{
"en": "I {3:didn't} like fish {1:until} I {2:tried} my grandma's fish soup.",
"zh": "我{1:直到}{2:嚐了}奶奶的魚湯，{3:才}喜歡上吃魚。"
},
{
"en": "Keep walking {1:until} you {2:see} the library.",
"zh": "繼續往前走，{1:直到}你{2:看到}圖書館。"
}
],
"b5": [
{
"en": "We {3:won't} celebrate {1:until} all the players {2:arrive}.",
"zh": "我們要{1:等到}所有球員都{2:到了}{3:才}會慶祝。"
},
{
"en": "The pain {3:didn't} stop {1:until} I {2:went} to the dentist.",
"zh": "我{1:直到}{2:去}看了牙醫，疼痛{3:才}停止。"
},
{
"en": "Bake the cookies {1:until} they {2:are} brown.",
"zh": "把餅乾烤{1:到}{2:變成}褐色為止。"
},
{
"en": "Please stay at home {1:until} the delivery man {2:arrives}.",
"zh": "請待在家，{1:直到}送貨員{2:到}。"
},
{
"en": "The spider {3:didn't} appear {1:until} the lights {2:went} off.",
"zh": "{1:直到}燈{2:關}了，那隻蜘蛛{3:才}出現。"
},
{
"en": "Many students {3:don't} understand this idiom {1:until} the teacher {2:explains} it.",
"zh": "很多學生{1:要等到}老師{2:解釋}{3:才}懂這個成語。"
}
],
"news": [
{
"en": "I do think that it captures this idea of these slow changes that, you know, we {3:don't} recognize {1:until} it{2:'s} too late.",
"zh": "我真的認為它抓住了這種緩慢變化的概念——你知道的，我們{1:直到}{2:為時已晚}{3:才}察覺。",
"outlet": "CBS News",
"title": "A summer of extremes: Weathering a hotter world",
"date": "2026-08-16",
"url": "https://www.cbsnews.com/news/a-summer-of-extremes-weathering-a-hotter-world/"
},
{
"en": "Pipe the cookies on to lined baking trays, then freeze the trays {1:until} the cookies {2:are} firm.",
"zh": "把餅乾麵糊擠到鋪好烘焙紙的烤盤上，再把烤盤冷凍{1:到}餅乾{2:變}硬為止。",
"outlet": "The Guardian",
"title": "Matcha Christmas tree cookies and vanilla puppy-shaped biscuits – recipes by Michelle Lu",
"date": "2026-12-15",
"url": "https://www.theguardian.com/food/2026/dec/16/matcha-christmas-tree-cookies-and-vanilla-puppy-shaped-biscuits-recipes-by-michelle-lu"
},
{
"en": "Heads down, they chase the receding surf {1:until} it {2:turns} the tables and {2:attacks} them back.",
"zh": "牠們低著頭追逐退去的浪花，{1:直到}浪花{2:反過來}{2:撲}向牠們。",
"outlet": "The Guardian",
"title": "Country diary: Back and forth go the sanderlings, like the Keystone Cops",
"date": "2026-12-17",
"url": "https://www.theguardian.com/environment/2026/dec/17/country-diary-back-and-forth-go-the-sanderlings-like-the-keystone-cops"
}
]
},
{
"id": "because-so",
"name": "because / so 因為／所以",
"aliases": [
"because",
"so",
"因為",
"所以",
"因為所以",
"因果",
"因果連接詞",
"because so",
"原因",
"結果",
"because of"
],
"legend": [
{
"c": 1,
"label": "because（因為，接原因）"
},
{
"c": 2,
"label": "so（所以，接結果）— 英文 because 與 so 不能同時用"
}
],
"basic": [
{
"en": "Amy wore a coat {1:because} it was very cold.",
"zh": "{1:因為}天氣很冷，Amy 穿了外套。"
},
{
"en": "The store was closed, {2:so} we went home.",
"zh": "店關門了，{2:所以}我們就回家了。"
},
{
"en": "{1:Because} the test was hard, many students were worried.",
"zh": "{1:因為}考試很難，很多學生都很擔心。"
},
{
"en": "My little brother was hungry, {2:so} he ate two bowls of noodles.",
"zh": "我弟弟肚子餓，{2:所以}吃了兩碗麵。"
},
{
"en": "I was late for school {1:because} I missed the bus.",
"zh": "我上學遲到了，{1:因為}我沒趕上公車。"
},
{
"en": "She loves animals, {2:so} she wants to be an animal doctor.",
"zh": "她很愛動物，{2:所以}她想當獸醫。"
},
{
"en": "We can't play outside {1:because} it is raining hard.",
"zh": "我們不能在外面玩，{1:因為}雨下得很大。"
},
{
"en": "The music was too loud, {2:so} I couldn't hear you.",
"zh": "音樂太大聲了，{2:所以}我聽不到你說話。"
},
{
"en": "Is Lucy happy {1:because} she won the game?",
"zh": "Lucy 是{1:因為}贏了比賽才這麼開心嗎？"
},
{
"en": "Why do you like summer? {1:Because} I can swim every day.",
"zh": "你為什麼喜歡夏天？{1:因為}我每天都可以游泳。"
}
],
"b5": [
{
"en": "I was very tired, {2:so} I lay down on the couch.",
"zh": "我很累，{2:所以}就躺在沙發上。"
},
{
"en": "He failed the math test {1:because} he didn't study at all.",
"zh": "他數學考試不及格，{1:因為}他完全沒念書。"
},
{
"en": "The shoes had a big discount, {2:so} my mom bought two pairs.",
"zh": "這雙鞋打很大的折扣，{2:所以}我媽媽買了兩雙。"
},
{
"en": "The kids were excited {1:because} Christmas Eve was coming.",
"zh": "孩子們很興奮，{1:因為}平安夜快到了。"
},
{
"en": "The engineer was very helpful, {2:so} we finished the job early.",
"zh": "那位工程師幫了很大的忙，{2:所以}我們提早完成工作。"
},
{
"en": "{1:Because} she is honest, everyone in the club likes her.",
"zh": "{1:因為}她很誠實，社團裡每個人都喜歡她。"
}
],
"news": [
{
"en": "The tiny packets of energy are sometimes called \"ghost particles\" {1:because} they're so difficult to spot and study.",
"zh": "這些微小的能量包有時被稱為「幽靈粒子」，{1:因為}它們非常難以發現和研究。",
"outlet": "NPR",
"title": "Scientists install sensors in Lake Superior to spot and study 'ghost particles'",
"date": "2026-12-08",
"url": "https://www.npr.org/2026/12/08/nx-s1-6052466/scientists-install-sensors-in-lake-superior-to-spot-and-study-ghost-particles"
},
{
"en": "Scientists cannot see dark matter directly {1:because} it does not give off or reflect light.",
"zh": "科學家無法直接看到暗物質，{1:因為}它不會發光也不會反射光。",
"outlet": "BBC News",
"title": "First photos of space from Nasa's Nancy Grace Roman telescope",
"date": "2026-12-07",
"url": "https://www.bbc.co.uk/news/articles/cq782zn2p104o"
},
{
"en": "And the economics looked great {1:because} an ostrich can lay 40 eggs per year.",
"zh": "而且經濟效益看起來很好，{1:因為}一隻鴕鳥一年可以下 40 顆蛋。",
"outlet": "NPR",
"title": "Some American farmers are betting big on ostrich meat",
"date": "2026-11-27",
"url": "https://www.npr.org/2026/11/27/nx-s1-6054177/some-american-farmers-are-betting-big-on-ostrich-meat"
},
{
"en": "But it turns incredibly slowly on its own axis, {2:so} a single day there lasts 59 Earth days.",
"zh": "但它自轉得非常慢，{2:所以}那裡的一天相當於地球的 59 天。",
"outlet": "BBC News",
"title": "BepiColombo spacecraft arrives at Mercury after eight years",
"date": "2026-11-20",
"url": "https://www.bbc.co.uk/news/articles/c39w9l4v1p9ro"
},
{
"en": "Additionally, the Joro spider looks like some native spiders, {2:so} it's easy to mix them up, she said.",
"zh": "她說，此外，絡新婦蛛（Joro spider）長得像一些本土蜘蛛，{2:所以}很容易搞混。",
"outlet": "CBS News",
"title": "Huge, invasive Joro spiders are spreading in several states again. Here's what to do if you spot one.",
"date": "2026-08-20",
"url": "https://www.cbsnews.com/news/joro-spiders-spreading-invasive-species-what-to-do/"
},
{
"en": "We usually do it inside a big fridge, {2:so} the butter stays solid.",
"zh": "我們通常在大冰箱裡做這件事，{2:所以}奶油能保持固體狀態。",
"outlet": "The Guardian",
"title": "My adventures in fat-washed booze: ‘It’s the best martini I’ve had – and I don’t like martinis’",
"date": "2026-12-12",
"url": "https://www.theguardian.com/food/2026/dec/12/my-adventures-in-fat-washed-booze-its-the-best-martini-ive-had-and-i-dont-like-martinis"
}
]
},
{
"id": "although",
"name": "although / though 雖然…",
"aliases": [
"although",
"though",
"雖然",
"雖然但是",
"儘管",
"雖然…但是",
"讓步",
"讓步子句",
"although but",
"even though"
],
"legend": [
{
"c": 1,
"label": "although / though（雖然；不與 but 連用）"
},
{
"c": 2,
"label": "雖然子句的動詞"
},
{
"c": 3,
"label": "主要子句（相反結果）的動詞"
}
],
"basic": [
{
"en": "{1:Although} Mia {2:was} tired, she {3:finished} her homework.",
"zh": "{1:雖然} Mia 很累，她還是{3:寫完}了功課。"
},
{
"en": "{1:Although} the soup {2:looked} strange, it {3:tasted} good.",
"zh": "{1:雖然}這湯{2:看起來}怪怪的，{3:喝起來}卻很好喝。"
},
{
"en": "I {3:went} to school {1:though} I {2:had} a bad cold.",
"zh": "{1:雖然}我重感冒，我還是{3:去}上學了。"
},
{
"en": "{1:Though} my grandpa {2:is} eighty, he still {3:rides} a bike every day.",
"zh": "{1:雖然}我爺爺八十歲了，他還是每天{3:騎}腳踏車。"
},
{
"en": "We {3:lost} the game {1:although} we {2:played} very well.",
"zh": "{1:雖然}我們{2:打}得很好，還是{3:輸}了比賽。"
},
{
"en": "{1:Although} it {2:was} sunny, the wind {3:was} very cold.",
"zh": "{1:雖然}出太陽，風還是很冷。"
},
{
"en": "{1:Although} Sam {2:is} short, he {3:plays} basketball very well.",
"zh": "{1:雖然} Sam 個子矮，他籃球{3:打}得很好。"
},
{
"en": "{1:Though} the book {2:is} long, many kids {3:love} it.",
"zh": "{1:雖然}這本書很長，很多小孩都{3:很愛}它。"
},
{
"en": "Did you go out {1:although} it {2:was} raining?",
"zh": "{1:雖然}在{2:下雨}，你還是出門了嗎？"
}
],
"b5": [
{
"en": "{1:Although} he {2:failed} many times, he finally {3:found} success.",
"zh": "{1:雖然}他{2:失敗}了很多次，最後還是{3:成功}了。"
},
{
"en": "{1:Although} the dictionary {2:is} thick, it {3:is} very useful.",
"zh": "{1:雖然}這本字典很厚，它非常有用。"
},
{
"en": "{1:Though} the class {2:was} boring, Ben {3:stayed} until the end.",
"zh": "{1:雖然}這堂課很無聊，Ben 還是{3:待}到最後。"
},
{
"en": "{1:Although} she {2:is} a lawyer, she {3:paints} beautiful pictures in her free time.",
"zh": "{1:雖然}她是律師，她空閒時會{3:畫}很美的畫。"
},
{
"en": "{1:Although} I {2:was} very surprised, I {3:said} nothing.",
"zh": "{1:雖然}我非常驚訝，我什麼都沒{3:說}。"
},
{
"en": "{1:Though} my uncle {2:lives} in a foreign country, he {3:calls} us every week.",
"zh": "{1:雖然}我叔叔{2:住}在國外，他每週都{3:打電話}給我們。"
}
],
"news": [
{
"en": "{1:Although} there {2:is} no cure for lupus, Beth's symptoms {3:have been} in remission for 12 months.",
"zh": "{1:雖然}紅斑性狼瘡無法根治，Beth 的症狀已經緩解了 12 個月。",
"outlet": "BBC News",
"title": "I was in excruciating pain for years but doctors asked if it was all in my head",
"date": "2026-12-11",
"url": "https://www.bbc.co.uk/news/articles/cm3egn09pjgxo"
},
{
"en": "The flu season {3:started} around three weeks earlier than usual this year, {1:although} scientists {2:say} they are not yet sure why.",
"zh": "今年流感季比往常早了大約三週{3:開始}，{1:雖然}科學家{2:表示}他們還不確定原因。",
"outlet": "BBC News",
"title": "Flu warning ahead of Christmas parties",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cjn500kqv4l5o"
},
{
"en": "The topography of the Alps {3:produces} this huge wilderness area, {1:although} it {2:can be} easily reached by car or on public transport.",
"zh": "阿爾卑斯山的地形{3:造就}了這片廣大的荒野，{1:雖然}開車或搭大眾運輸都能輕鬆到達。",
"outlet": "The Guardian",
"title": "‘Take any path and it’s beautiful’: readers’ favourite national and regional parks in Europe",
"date": "2026-11-27",
"url": "https://www.theguardian.com/travel/2026/nov/27/readers-favourite-national-parks-europe"
},
{
"en": "And {1:though} working together {2:required} more childcare at home, it {3:came} with the benefit of bringing ready-made chemistry to set.",
"zh": "而且{1:雖然}一起工作{2:需要}在家多安排照顧孩子，但它{3:帶來}的好處是能把現成的默契帶到片場。",
"outlet": "NPR",
"title": "Carrie Coon: Acting is a 'great escape from my apocalypse rumination'",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078299/carrie-coon-the-liberation-gilded-age"
}
]
},
{
"id": "when-while",
"name": "when / while 當…的時候",
"aliases": [
"when",
"while",
"當",
"當…的時候",
"當時",
"的時候",
"時間子句",
"時間副詞子句",
"when while",
"過去進行式 while"
],
"legend": [
{
"c": 1,
"label": "when / while（當…的時候）"
},
{
"c": 2,
"label": "子句的動詞（while 常配進行式 was / were + V-ing）"
}
],
"basic": [
{
"en": "{1:When} I {2:was} a child, I lived in Tainan.",
"zh": "{1:當}我還是小孩{1:的時候}，我住在台南。"
},
{
"en": "My cat runs away {1:when} someone {2:rings} the bell.",
"zh": "{1:每當}有人{2:按}門鈴，我的貓就會跑走。"
},
{
"en": "{1:While} Mom {2:was cooking}, I set the table.",
"zh": "媽媽{1:在}{2:煮飯}{1:的時候}，我把餐桌擺好。"
},
{
"en": "My friend called me {1:while} I {2:was taking} a shower.",
"zh": "我{1:正在}{2:洗澡}{1:的時候}，朋友打電話給我。"
},
{
"en": "What do you do {1:when} you {2:feel} sad?",
"zh": "{1:當}你{2:覺得}難過{1:的時候}，你會做什麼？"
},
{
"en": "{1:While} we {2:were watching} TV, the lights went out.",
"zh": "我們{1:正在}{2:看}電視{1:的時候}，燈突然熄了。"
},
{
"en": "Call me {1:when} you {2:get} to the station.",
"zh": "你{2:到}車站{1:的時候}打電話給我。"
},
{
"en": "Kevin hurt his foot {1:while} he {2:was running} in the park.",
"zh": "Kevin {1:在}公園{2:跑步}{1:的時候}弄傷了腳。"
},
{
"en": "{1:When} it {2:snows}, we stay home and drink hot milk.",
"zh": "{1:當}{2:下雪}{1:的時候}，我們會待在家喝熱牛奶。"
}
],
"b5": [
{
"en": "My grandma always smiles {1:when} she {2:talks} about her childhood.",
"zh": "我奶奶{1:每次}{2:談起}她的童年{1:時}總是面帶微笑。"
},
{
"en": "{1:While} I {2:was waiting} for the dentist, I read a comic book.",
"zh": "我{1:在}{2:等}牙醫{1:的時候}，看了一本漫畫。"
},
{
"en": "A big spider appeared {1:while} we {2:were eating} popcorn.",
"zh": "我們{1:正在}{2:吃}爆米花{1:的時候}，出現了一隻大蜘蛛。"
},
{
"en": "{1:When} the store {2:has} a discount, my mom buys many snacks.",
"zh": "{1:當}那家店{2:有}折扣{1:的時候}，我媽媽會買很多零食。"
},
{
"en": "{1:While} Dad {2:was frying} eggs, someone knocked on the door.",
"zh": "爸爸{1:正在}{2:煎}蛋{1:的時候}，有人敲門。"
},
{
"en": "We always celebrate {1:when} our team {2:wins} a big game.",
"zh": "{1:每當}我們的隊伍{2:贏}得重要比賽，我們都會慶祝。"
}
],
"news": [
{
"en": "It was about -4C {1:while} Tim {2:was walking} the Cape Wrath trail.",
"zh": "Tim {1:在}{2:走}憤怒角步道{1:的時候}，氣溫大約是攝氏零下 4 度。",
"outlet": "The Guardian",
"title": "‘I found the best mountain view in Europe’: readers’ favourite wild escapes in Scotland",
"date": "2026-11-13",
"url": "https://www.theguardian.com/travel/2026/nov/13/readers-favourite-wild-escapes-scotland-skye-cairngorms"
},
{
"en": "{1:While} we {2:chatted}, Allio was finishing a bowl of bean chili with elk meat.",
"zh": "我們{1:在}{2:聊天}{1:的時候}，Allio 正在吃完一碗加了麋鹿肉的豆子辣肉醬。",
"outlet": "NPR",
"title": "At Albuquerque's Indian Pueblo Kitchen, Native American dishes are the main course",
"date": "2026-11-26",
"url": "https://www.npr.org/2026/11/26/nx-s1-5983712/indian-pueblo-kitchen-native-american-food-albuquerque"
},
{
"en": "{1:When} El Niño {2:subsides}, global temperatures are expected to fall back.",
"zh": "{1:當}聖嬰現象{2:減弱}{1:時}，全球氣溫預計會回落。",
"outlet": "BBC News",
"title": "Why Met office scientists 'truly shocked' by record 2027 heat forecast",
"date": "2026-12-10",
"url": "https://www.bbc.co.uk/news/articles/cmp3v6yr055no"
},
{
"en": "{1:When} we {2:pasteurise} milk, we heat it to around 70C (158F) for 15 seconds, then cool it down.",
"zh": "{1:當}我們{2:替}牛奶{2:做巴氏殺菌}{1:時}，會把它加熱到約攝氏 70 度 15 秒，然後再冷卻。",
"outlet": "The Guardian",
"title": "Raw milk myths busted: why unpasteurised milk won’t boost your immunity",
"date": "2026-12-08",
"url": "https://www.theguardian.com/commentisfree/2026/dec/09/raw-milk-myths-busted-why-unpasteurised-milk-wont-boost-immunity"
},
{
"en": "{1:When} the glaciers in the Himalayas {2:melt}, the ice sheets in Greenland, Arctic and Antarctic are also melting.",
"zh": "{1:當}喜馬拉雅山的冰川{2:融化}{1:時}，格陵蘭、北極和南極的冰層也正在融化。",
"outlet": "CBS News",
"title": "Himalayan glaciers are melting faster than ever, and scientists say it's \"going to affect us\" all",
"date": "2023-06-22",
"url": "https://www.cbsnews.com/news/himalaya-glaciers-melting-faster-study-warns-will-affect-us-all/"
}
]
},
{
"id": "before-after",
"name": "before / after 連接詞",
"aliases": [
"before",
"after",
"before after",
"在…之前",
"在…之後",
"之前",
"之後",
"時間副詞子句",
"時間連接詞",
"before 子句",
"after 子句",
"現在式表未來"
],
"legend": [
{
"c": 1,
"label": "before（在…之前）"
},
{
"c": 2,
"label": "after（在…之後）"
},
{
"c": 3,
"label": "子句動詞（表未來用現在式）"
}
],
"basic": [
{
"en": "I always wash my hands {1:before} I {3:eat}.",
"zh": "我{1:吃飯前}總是會洗手。"
},
{
"en": "{2:After} we {3:finish} dinner, we will watch TV together.",
"zh": "我們{3:吃完}晚餐{2:後}，會一起看電視。"
},
{
"en": "Please turn off the lights {1:before} you {3:leave} the room.",
"zh": "你{3:離開}房間{1:之前}請關燈。"
},
{
"en": "My dog was very happy {2:after} I {3:came} home.",
"zh": "我{3:回到}家{2:之後}，我的狗非常開心。"
},
{
"en": "Did you brush your teeth {1:before} you {3:went} to bed?",
"zh": "你{3:睡覺}{1:前}有刷牙嗎？"
},
{
"en": "{1:Before} the game {3:starts}, we will practice for an hour.",
"zh": "比賽{3:開始}{1:前}，我們會練習一個小時。"
},
{
"en": "Tom didn't feel well {2:after} he {3:ate} the fish.",
"zh": "Tom {3:吃了}那條魚{2:之後}覺得不舒服。"
},
{
"en": "{2:After} school {3:ends}, I will go to the park with Amy.",
"zh": "{2:放學後}，我會和 Amy 去公園。"
},
{
"en": "We should get to the station {1:before} the train {3:leaves}.",
"zh": "我們應該在火車{3:開走}{1:之前}到車站。"
},
{
"en": "{2:After} it {3:stopped} raining, the kids went out to play.",
"zh": "雨{3:停了}{2:之後}，孩子們出去玩了。"
}
],
"b5": [
{
"en": "Let's make a list of friends {1:before} we {3:celebrate} your birthday.",
"zh": "我們{3:慶祝}你的生日{1:之前}，先列一份朋友名單吧。"
},
{
"en": "{2:After} the delivery {3:arrives}, I will check every product in the box.",
"zh": "包裹{3:送到}{2:之後}，我會檢查盒子裡的每樣商品。"
},
{
"en": "My uncle became an engineer {2:after} he {3:finished} his studies.",
"zh": "我叔叔{3:完成}學業{2:之後}成為了工程師。"
},
{
"en": "Read the page again {1:before} you {3:answer} the questions.",
"zh": "{3:回答}問題{1:之前}，把這一頁再讀一次。"
},
{
"en": "{1:Before} the school fair {3:begins}, we need to paint the signs.",
"zh": "園遊會{3:開始}{1:前}，我們得把招牌漆好。"
},
{
"en": "Many people came to the store {2:after} it {3:offered} a big discount.",
"zh": "這家店{3:推出}大折扣{2:之後}，很多人都來了。"
}
],
"news": [
{
"en": "They probe with their short bills, grabbing their prey {1:before} it {3:wriggles} out of reach.",
"zh": "牠們用短短的喙在沙裡探找，{1:趁}獵物還沒{3:扭動}逃走{1:之前}一口抓住。",
"outlet": "The Guardian",
"title": "Country diary: Back and forth go the sanderlings, like the Keystone Cops",
"date": "2026-12-17",
"url": "https://www.theguardian.com/environment/2026/dec/17/country-diary-back-and-forth-go-the-sanderlings-like-the-keystone-cops"
},
{
"en": "The cold air rushes in {1:before} the rain {3:is} completely done and briefly changes the rain over to a wet snow.",
"zh": "冷空氣在雨還沒完全{3:停}{1:之前}就湧入，短暫地把雨變成濕雪。",
"outlet": "CBS News",
"title": "Will southern New England get a white Christmas this year? Why it would take a holiday miracle.",
"date": "2026-12-17",
"url": "https://www.cbsnews.com/boston/news/white-christmas-boston-snow-weather-rain/"
},
{
"en": "With luck and clever management, engineers hope to keep the data flowing for several more years {1:before} the signals finally {3:stop}.",
"zh": "靠著運氣和巧妙的管理，工程師希望在訊號最終{3:停止}{1:之前}，讓資料再多傳幾年。",
"outlet": "CBS News",
"title": "Voyager 1 probe now a full \"light day\" from Earth, the most distant human artifact in space",
"date": "2026-11-18",
"url": "https://www.cbsnews.com/news/voyager-1-probe-light-day-earth-father-than-anything/"
},
{
"en": "Stauffer got the idea for a Little Free Bakery {2:after} she {3:experienced} a small act of kindness.",
"zh": "Stauffer 在{3:經歷}了一次小小的善意{2:之後}，想到了「小小免費烘焙坊」這個點子。",
"outlet": "NPR",
"title": "At this Little Free Bakery in Austin, neighbors come for the pastries and stay for community connection",
"date": "2026-11-25",
"url": "https://www.npr.org/2026/11/25/nx-s1-6005522/little-free-bakery-austin-community-connection"
},
{
"en": "Plans to expand a nature reserve have taken a \"significant\" step forward {2:after} the first area {3:was opened} to the public, council bosses said.",
"zh": "市議會主管表示，第一個區域{3:開放}給民眾{2:之後}，自然保護區的擴建計畫向前邁出了「重要」的一步。",
"outlet": "BBC",
"title": "Cambridgeshire's Paxton Pits expansion marks major milestone",
"date": "2026-12-15",
"url": "https://www.bbc.co.uk/news/articles/c8vg2yey0dvko"
}
]
},
{
"id": "as-soon-as",
"name": "as soon as（一…就…）",
"aliases": [
"as soon as",
"一…就…",
"一就",
"一…就",
"as soon as 子句",
"時間副詞子句",
"時間連接詞",
"現在式表未來",
"soon"
],
"legend": [
{
"c": 1,
"label": "as soon as（一…就…）"
},
{
"c": 2,
"label": "子句動詞（表未來用現在式）"
},
{
"c": 3,
"label": "主要子句動詞（will / 祈使句）"
}
],
"basic": [
{
"en": "I {3:will call} you {1:as soon as} I {2:get} to the airport.",
"zh": "我{1:一}{2:到}機場{1:就}{3:會打}電話給你。"
},
{
"en": "{1:As soon as} the class {2:ended}, the students {3:ran} out of the classroom.",
"zh": "課{1:一}{2:結束}，學生們{1:就}{3:跑}出教室。"
},
{
"en": "Please {3:tell} me {1:as soon as} you {2:hear} the news.",
"zh": "你{1:一}{2:聽到}消息{1:就}請{3:告訴}我。"
},
{
"en": "My cat always {3:runs} to the door {1:as soon as} I {2:get} home.",
"zh": "我{1:一}{2:回到}家，我的貓{1:就}會{3:跑}到門口。"
},
{
"en": "{1:As soon as} it {2:stops} raining, we {3:will go} to the park.",
"zh": "雨{1:一}{2:停}，我們{1:就}{3:會去}公園。"
},
{
"en": "She {3:turned} off the light {1:as soon as} she {2:got} into bed.",
"zh": "她{1:一}{2:上}床{1:就}{3:關}燈了。"
},
{
"en": "{3:Will} you {3:help} me {1:as soon as} you {2:finish} your lunch?",
"zh": "你{1:一}{2:吃完}午餐{1:就}{3:來幫}我好嗎？"
},
{
"en": "{1:As soon as} Dad {2:saw} the cake, he {3:smiled}.",
"zh": "爸爸{1:一}{2:看到}蛋糕{1:就}{3:笑}了。"
},
{
"en": "I {3:will do} my homework {1:as soon as} I {2:come} back from the gym.",
"zh": "我{1:一}從體育館{2:回來}{1:就}{3:會寫}功課。"
}
],
"b5": [
{
"en": "I {3:will let} you know {1:as soon as} the delivery {2:arrives}.",
"zh": "包裹{1:一}{2:送到}，我{1:就}{3:會通知}你。"
},
{
"en": "{1:As soon as} the store {2:offered} a discount, many people {3:came} in.",
"zh": "這家店{1:一}{2:推出}折扣，很多人{1:就}{3:湧}進來。"
},
{
"en": "{1:As soon as} the bunny {2:appeared}, the children {3:shouted} with pleasure.",
"zh": "小兔子{1:一}{2:出現}，孩子們{1:就}開心地{3:大叫}。"
},
{
"en": "We {3:will celebrate} {1:as soon as} our team {2:wins} the game.",
"zh": "我們的隊伍{1:一}{2:贏}得比賽，我們{1:就}{3:會慶祝}。"
},
{
"en": "My dad {3:will tell} us the reason {1:as soon as} he {2:comes} home.",
"zh": "爸爸{1:一}{2:回}家{1:就}{3:會告訴}我們原因。"
},
{
"en": "{1:As soon as} you {2:feel} any pain, {3:tell} the dentist.",
"zh": "你{1:一}{2:感到}疼痛，{1:就}要{3:告訴}牙醫。"
}
],
"news": [
{
"en": "Borsellino said it felt \"strange\" he and his wife no longer needed to head to the chip shop {1:as soon as} they {2:woke} up.",
"zh": "Borsellino 說，他和太太不再需要{1:一}{2:起床}{1:就}趕去炸魚薯條店，感覺很「奇怪」。",
"outlet": "BBC",
"title": "Owners of Bushbury fish and chip shop retire after 47 years",
"date": "2026-12-16",
"url": "https://www.bbc.com/news/articles/cmy49xl5pz5zo"
},
{
"en": "\"I {3:craved} a pair {1:as soon as} I {2:saw} them,\" writes Guardian senior reporter Lois Beckett in our global gift guide.",
"zh": "「我{1:一}{2:看到}它們{1:就}好{3:想要}一雙。」《衛報》資深記者 Lois Beckett 在我們的全球送禮指南中寫道。",
"outlet": "The Guardian",
"title": "The 25 best gift ideas for people whose favorite place is home",
"date": "2026-12-17",
"url": "https://www.theguardian.com/thefilter-us/2026/dec/17/best-gifts-for-homebodies"
},
{
"en": "And {1:as soon as} Spittal {2:proved} his fitness, he {3:was thrust} straight back in, underlining just how highly the Belgian rates his contribution.",
"zh": "Spittal {1:一}{2:證明}自己體能恢復，{1:就}立刻{3:被}重新派上場，可見這位比利時籍教練有多重視他的貢獻。",
"outlet": "BBC",
"title": "Influential Spittal gets just reward with new Hearts contract",
"date": "2026-12-16",
"url": "https://www.bbc.com/sport/articles/cr5y1n1ylx10o"
},
{
"en": "\"So, {1:as soon as} that {2:happens}, (the bird's) core temperature {3:drops} and everything plummets from there.\"",
"zh": "「所以那種情況{1:一}{2:發生}，（鳥的）核心體溫{1:就}會{3:下降}，接著一切都急轉直下。」",
"outlet": "CBS News",
"title": "Hundreds of oiled birds being rescued from Bay Area coastline",
"date": "2026-12-16",
"url": "https://www.cbsnews.com/sanfrancisco/news/oiled-birds-rescued-bay-area-coastline/"
}
]
},
{
"id": "if-cond",
"name": "if 條件句",
"aliases": [
"if",
"if 條件句",
"條件句",
"如果",
"假如",
"條件副詞子句",
"if 子句",
"if clause",
"conditional",
"現在式表未來"
],
"legend": [
{
"c": 1,
"label": "if（如果）"
},
{
"c": 2,
"label": "if 子句動詞（用現在式）"
},
{
"c": 3,
"label": "主要子句 will / can / 祈使句"
}
],
"basic": [
{
"en": "{1:If} it {2:is} sunny tomorrow, we {3:will go} to the beach.",
"zh": "{1:如果}明天{2:是}晴天，我們{3:會去}海邊。"
},
{
"en": "{1:If} you {2:are} hungry, you {3:can eat} some bread.",
"zh": "{1:如果}你{2:餓}了，{3:可以吃}一些麵包。"
},
{
"en": "{1:If} you {2:don't sleep} early, you {3:will be} tired tomorrow.",
"zh": "{1:如果}你{2:不}早點{2:睡}，明天{3:會}很累。"
},
{
"en": "{1:If} you {2:need} help, {3:ask} your teacher.",
"zh": "{1:如果}你{2:需要}幫忙，就{3:問}你的老師。"
},
{
"en": "What {3:will} you {3:do} {1:if} it {2:snows} this weekend?",
"zh": "{1:如果}這個週末{2:下雪}，你{3:會做}什麼？"
},
{
"en": "My mom {3:will be} angry {1:if} I {2:come} home late.",
"zh": "{1:如果}我太晚{2:回}家，媽媽{3:會}生氣。"
},
{
"en": "{1:If} Tom {2:doesn't feel} well, he {3:can stay} at home.",
"zh": "{1:如果} Tom {2:不}舒服，他{3:可以待}在家裡。"
},
{
"en": "{1:If} you {2:want} a pet, {3:take} good care of it.",
"zh": "{1:如果}你{2:想要}養寵物，就要好好{3:照顧}牠。"
},
{
"en": "We {3:won't play} baseball {1:if} it {2:rains}.",
"zh": "{1:如果}{2:下雨}，我們就{3:不會打}棒球。"
}
],
"b5": [
{
"en": "{1:If} you {2:want} to learn a foreign language, {3:watch} movies in that language.",
"zh": "{1:如果}你{2:想}學外語，就{3:看}用那種語言拍的電影。"
},
{
"en": "{1:If} you {2:buy} two, the shopkeeper {3:will give} you a discount.",
"zh": "{1:如果}你{2:買}兩個，老闆{3:會給}你折扣。"
},
{
"en": "{1:If} you {2:have} a sweet tooth, you {3:will love} this chocolate cake.",
"zh": "{1:如果}你{2:愛吃}甜食，你{3:一定會愛}上這個巧克力蛋糕。"
},
{
"en": "{1:If} the delivery {2:is} late again, I {3:will call} the company.",
"zh": "{1:如果}包裹又{2:晚到}，我{3:會打}電話給那家公司。"
},
{
"en": "{1:If} you {2:don't understand} this idiom, you {3:can check} the dictionary.",
"zh": "{1:如果}你{2:不懂}這個成語，{3:可以查}字典。"
},
{
"en": "{1:If} you {2:fail} the test, {3:don't give} up.",
"zh": "{1:如果}考試{2:沒過}，{3:不要}放棄。"
}
],
"news": [
{
"en": "{1:If} it {2:proves} safe, more children {3:will receive} infusions, in both ears, in a next phase.",
"zh": "{1:如果}{2:證實}安全，下一階段{3:會有}更多孩子接受雙耳的輸注治療。",
"outlet": "CBS News",
"title": "Toddler born deaf can hear after gene therapy trial breakthrough her parents call \"mind-blowing\"",
"date": "2024-05-10",
"url": "https://www.cbsnews.com/news/gene-therapy-trial-deafness-uk-girl-born-deaf-can-hear/"
},
{
"en": "{1:If} you {2:want} to see a white Christmas, you {3:will need} to head up north.",
"zh": "{1:如果}你{2:想}看到白色聖誕節，你{3:得}往北走。",
"outlet": "CBS News",
"title": "Sunny, cool and breezy weather expected across North Texas to end the week",
"date": "2026-12-17",
"url": "https://www.cbsnews.com/texas/news/dallas-weather-today-dec-17-forecast-fort-worth-texas-temperatures-christmas-outlook/"
},
{
"en": "Or, in other words: {1:if} you {2:make} a beautiful needle, players {3:will sift} through mounds of hay to find it.",
"zh": "換句話說：{1:如果}你{2:做出}一根漂亮的針，玩家{3:就會}翻遍成堆的乾草去找它。",
"outlet": "The Guardian",
"title": "‘It’s a little bit scary’: AI clones are flooding the gaming market – and developers can’t keep up",
"date": "2026-12-17",
"url": "https://www.theguardian.com/games/2026/dec/18/ai-coding-video-game-clones-flooding-gaming-market-roblox-steam"
},
{
"en": "{1:If} you {2:have} a relevant photo, {3:do send} it in – but it's your words we will be judging for the competition.",
"zh": "{1:如果}你{2:有}相關的照片，{3:請務必寄}來——不過我們評比的是你的文字。",
"outlet": "The Guardian",
"title": "Share a tip on a trip to north Africa",
"date": "2026-12-17",
"url": "https://www.theguardian.com/travel/2026/dec/17/share-travel-tip-north-africa-morocco-tunisia-algeria"
}
]
},
{
"id": "paired",
"name": "成對連接詞",
"aliases": [
"成對連接詞",
"對等連接詞",
"both and",
"either or",
"neither nor",
"not only but also",
"both",
"either",
"neither",
"not only",
"nor",
"兩者都",
"不是…就是…",
"兩者都不"
],
"legend": [
{
"c": 1,
"label": "both / either / neither / not only"
},
{
"c": 2,
"label": "and / or / nor / but also"
},
{
"c": 3,
"label": "動詞（主詞一致：靠近的主詞）"
}
],
"basic": [
{
"en": "{1:Both} my brother {2:and} I {3:like} basketball.",
"zh": "我哥哥{2:和}我{1:都}{3:喜歡}籃球。"
},
{
"en": "You can {1:either} eat here {2:or} take the food home.",
"zh": "你可以在這裡吃，{2:或}把食物帶回家。"
},
{
"en": "{1:Not only} Ben {2:but also} his parents {3:love} music.",
"zh": "{1:不只} Ben，{2:連}他爸媽{2:也}{3:熱愛}音樂。"
},
{
"en": "She is {1:not only} a good student {2:but also} a great singer.",
"zh": "她{1:不只}是好學生，{2:也是}很棒的歌手。"
},
{
"en": "{1:Either} you {2:or} your sister {3:has} to wash the dishes.",
"zh": "{1:不是}你{2:就是}你妹妹{3:要}洗碗。"
},
{
"en": "{1:Either} Amy {2:or} her brothers {3:are} going to cook dinner.",
"zh": "{1:不是} Amy {2:就是}她的哥哥們{3:會}煮晚餐。"
},
{
"en": "{1:Not only} my parents {2:but also} my teacher {3:was} happy about my test.",
"zh": "{1:不只}我爸媽，{2:連}老師{2:也}對我的考試成績{3:很}開心。"
},
{
"en": "We can play {1:both} soccer {2:and} tennis at the park.",
"zh": "我們在公園裡足球{2:和}網球{1:都}能玩。"
},
{
"en": "My grandma is {1:both} kind {2:and} funny.",
"zh": "我奶奶{1:既}親切{2:又}風趣。"
},
{
"en": "{3:Is} {1:either} Amy {2:or} Linda coming to the party?",
"zh": "Amy {2:或} Linda 會有人來派對嗎？"
},
{
"en": "{1:Neither} Tom {2:nor} his friends {3:were} at school today.",
"zh": "Tom 和他的朋友今天{1:都沒有}到學校。"
},
{
"en": "This bike is {1:neither} new {2:nor} cheap.",
"zh": "這台腳踏車{1:既不}新{2:也不}便宜。"
},
{
"en": "{1:Neither} my sister {2:nor} I {3:am} good at cooking.",
"zh": "我姊姊和我{1:都不}擅長做菜（動詞跟著最近的主詞 I → {3:am}）。"
}
],
"b5": [
{
"en": "{1:Both} the dentist {2:and} the lawyer {3:live} on our street.",
"zh": "那位牙醫{2:和}那位律師{1:都}{3:住}在我們這條街上。"
},
{
"en": "The shopkeeper is {1:both} honest {2:and} helpful.",
"zh": "那位老闆{1:既}誠實{2:又}樂於助人。"
},
{
"en": "This product is {1:not only} cheap {2:but also} easy to use.",
"zh": "這個產品{1:不但}便宜，{2:而且}很好用。"
},
{
"en": "{1:Either} my relatives {2:or} my uncle {3:is} coming for Christmas Eve.",
"zh": "平安夜{1:不是}我的親戚們{2:就是}我叔叔{3:會}來。"
},
{
"en": "We can {1:either} paint the room pink {2:or} purple.",
"zh": "我們可以把房間漆成粉紅色{2:或}紫色。"
},
{
"en": "{1:Not only} the students {2:but also} the leader {3:was} surprised.",
"zh": "{1:不只}學生們，{2:連}隊長{2:也}{3:很}驚訝。"
},
{
"en": "The salesman was {1:neither} honest {2:nor} helpful.",
"zh": "那位銷售員{1:既不}誠實{2:也不}熱心。"
},
{
"en": "{1:Neither} the students {2:nor} the leader {3:knows} the answer.",
"zh": "學生們和領隊{1:都不}知道答案（動詞跟著最近的主詞 the leader → {3:knows}）。"
}
],
"news": [
{
"en": "Higher temperatures mean {1:both} our atmosphere {2:and} oceans {3:contain} more energy so weather patterns can get more extreme.",
"zh": "氣溫升高代表大氣{2:和}海洋{1:都}{3:含有}更多能量，因此天氣型態可能變得更極端。",
"outlet": "BBC",
"title": "Why it matters that 2026 will become UK's warmest year on record",
"date": "2026-12-17",
"url": "https://www.bbc.com/weather/articles/cmrlgy65j52zo"
},
{
"en": "He hopes to become {1:either} a soccer player {2:or} a breakdancer.",
"zh": "他希望將來{1:不是}當足球員，{2:就是}當霹靂舞者。",
"outlet": "CBS News",
"title": "Stockton elementary students learn breakdancing as part of innovative arts program",
"date": "2026-12-16",
"url": "https://www.cbsnews.com/sacramento/news/stockton-schools-innovate-breakdancing-classes/"
},
{
"en": "That front will {1:not only} drop temperatures {2:but also} bring some low chances of rain to North Texas.",
"zh": "那道鋒面{1:不只}會讓氣溫下降，{2:還}會為北德州帶來些微的降雨機率。",
"outlet": "CBS News",
"title": "Sunny, cool and breezy weather expected across North Texas to end the week",
"date": "2026-12-17",
"url": "https://www.cbsnews.com/texas/news/dallas-weather-today-dec-17-forecast-fort-worth-texas-temperatures-christmas-outlook/"
},
{
"en": "Smith was {1:neither} a former player {2:nor} an experienced tour coach when appointed, but he believes the criteria for the job has changed.",
"zh": "Smith 接任時{1:既不}是前職業球員，{2:也不}是經驗豐富的巡迴賽教練，但他認為這份工作的條件已經改變了。",
"outlet": "BBC",
"title": "Davis Cup Finals: Leon Smith on GB captaincy, highs and lows - and what qualities replacement needs",
"date": "2026-11-29",
"url": "https://www.bbc.co.uk/sport/tennis/articles/cqlym4j2g7evo"
},
{
"en": "As someone who understands {1:neither} much of the content {2:nor} the intention behind the prayers, just simply listening becomes a kind of meditation for me.",
"zh": "身為一個對經文內容{2:和}祈禱用意{1:都}不太懂的人，單純聆聽對我來說就成了一種冥想。",
"outlet": "The Guardian",
"title": "How a last minute-stay at a Buddhist monastery in Scotland saved our Christmas",
"date": "2026-12-07",
"url": "https://www.theguardian.com/travel/2026/dec/07/how-a-last-minute-stay-at-a-buddhist-monastery-in-scotland-saved-our-christmas"
},
{
"en": "That is {1:not only} the record of any English player, {2:but also} the world record.",
"zh": "這{1:不只}是英格蘭球員的紀錄，{2:也是}世界紀錄。",
"outlet": "BBC",
"title": "Which England player has played with the most Test team-mates?",
"date": "2026-09-09",
"url": "https://www.bbc.com/sport/cricket/articles/c980y7n38qro"
}
]
},
{
"id": "whether-if",
"name": "whether / if 名詞子句（是否）",
"aliases": [
"whether",
"if",
"whether or not",
"是否",
"是否子句",
"whether 子句",
"if 子句",
"名詞子句",
"間接問句",
"or not",
"whether/if"
],
"legend": [
{
"c": 1,
"label": "whether / if（是否）"
},
{
"c": 2,
"label": "子句的動詞"
},
{
"c": 3,
"label": "or not / or"
}
],
"basic": [
{
"en": "I don't know {1:if} Tom {2:is} at home now.",
"zh": "我不知道 Tom 現在{1:是否}在家。"
},
{
"en": "Can you tell me {1:whether} the store {2:opens} on Sunday?",
"zh": "你可以告訴我那家店星期天{1:有沒有}開嗎？"
},
{
"en": "My mom asked me {1:if} I {2:had finished} my homework.",
"zh": "媽媽問我{1:是否}{2:寫完}功課了。"
},
{
"en": "We are not sure {1:whether} it {2:will rain} tomorrow {3:or not}.",
"zh": "我們不確定明天{1:會不會}{2:下雨}。"
},
{
"en": "Amy wants to know {1:if} her cat {2:can eat} fish.",
"zh": "Amy 想知道她的貓{1:能不能}{2:吃}魚。"
},
{
"en": "Let's ask the teacher {1:whether} we {2:need} to bring our books.",
"zh": "我們去問老師{1:是否}{2:需要}帶課本。"
},
{
"en": "{1:Whether} he {2:likes} the gift {3:or not} is not important.",
"zh": "他{2:喜不喜歡}這份禮物並不重要。"
},
{
"en": "Do you know {1:if} the baseball game {2:started} at seven?",
"zh": "你知道棒球比賽{1:是不是}七點{2:開始}的嗎？"
},
{
"en": "Dad can't decide {1:whether} we {2:should go} to the beach {3:or} the mountains.",
"zh": "爸爸無法決定我們{2:該去}海邊{3:還是}山上。"
}
],
"b5": [
{
"en": "I'm not sure {1:whether} the shopkeeper {2:will give} us a discount.",
"zh": "我不確定老闆{1:會不會}{2:給}我們打折。"
},
{
"en": "Mom asked {1:if} the delivery {2:had arrived} yet.",
"zh": "媽媽問外送{1:是否}已經{2:到了}。"
},
{
"en": "The teacher wanted to know {1:whether} anyone {2:had cheated} on the test.",
"zh": "老師想知道{1:是否}有人考試{2:作弊}。"
},
{
"en": "We don't know {1:if} the president {2:will appear} at the school fair.",
"zh": "我們不知道總統{1:會不會}{2:出現}在園遊會。"
},
{
"en": "Nobody knows {1:whether} the engineer's plan {2:will be} a success {3:or not}.",
"zh": "沒有人知道那位工程師的計畫{1:會不會}成功。"
},
{
"en": "Grandma asked me {1:if} I {2:could understand} foreign languages.",
"zh": "奶奶問我{1:是否}{2:聽得懂}外語。"
}
],
"news": [
{
"en": "There are questions about {1:whether} switching to plastic-free alternatives {2:could increase} costs for consumers.",
"zh": "有人質疑，改用不含塑膠的替代品{1:是否}{2:會增加}消費者的花費。",
"outlet": "BBC News",
"title": "Plastic wet wipes ban begins in Wales despite legal limits on enforcement",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cw1mddpmd47po"
},
{
"en": "Scientists took a look at {1:whether} the \"curse of the drummer\" {2:holds up} in real-world metal bands.",
"zh": "科學家研究了「鼓手詛咒」在真實的金屬樂團中{1:是否}{2:成立}。",
"outlet": "NPR",
"title": "Science has debunked the so-called 'curse of the drummer'",
"date": "2026-12-15",
"url": "https://www.npr.org/2026/12/15/nx-s1-6075936/science-has-debunked-the-so-called-curse-of-the-drummer"
},
{
"en": "Goodchild said it was too early to say {1:whether} the pod {2:was visiting} {3:or} the sightings {2:were} indicative of a long-term change.",
"zh": "Goodchild 說，現在還無法斷定這群虎鯨{1:只是}{2:來訪}，{3:還是}這些目擊代表長期的變化。",
"outlet": "The Guardian",
"title": "Orcas spotted off Wales coast may have been lured by tuna",
"date": "2026-12-17",
"url": "https://www.theguardian.com/environment/2026/dec/17/rare-and-exciting-orcas-spotted-off-the-coast-of-wales"
},
{
"en": "More work will take place to determine {1:whether} any of the 51 specimens {2:were gathered} by her.",
"zh": "後續還會進一步研究，以確定這 51 件標本中{1:是否}有任何一件是由她{2:採集}的。",
"outlet": "The Guardian",
"title": "'A repository for knowledge': rare Jurassic fossils from Dorset saved for UK",
"date": "2026-12-16",
"url": "https://www.theguardian.com/science/2026/dec/16/rare-jurassic-fossils--dorset-saved-for-uk"
}
]
},
{
"id": "wh-to-v",
"name": "疑問詞 + to V",
"aliases": [
"wh- to V",
"wh to v",
"疑問詞+不定詞",
"疑問詞 to V",
"疑問詞加不定詞",
"what to do",
"how to",
"where to go",
"when to start",
"which to",
"不定詞",
"to V"
],
"legend": [
{
"c": 1,
"label": "疑問詞 what / how / where / when / which / who"
},
{
"c": 2,
"label": "to V"
},
{
"c": 3,
"label": "前面的動詞（know / decide / tell / learn…）"
}
],
"basic": [
{
"en": "I don't {3:know} {1:what} {2:to say} to her.",
"zh": "我不{3:知道}{1:該}對她{2:說}{1:什麼}。"
},
{
"en": "Can you {3:tell} me {1:how} {2:to get} to the train station?",
"zh": "你可以{3:告訴}我{1:怎麼}{2:去}火車站嗎？"
},
{
"en": "We {3:haven't decided} {1:where} {2:to go} this weekend.",
"zh": "我們還{3:沒決定}這個週末要{2:去}{1:哪裡}。"
},
{
"en": "Our teacher {3:showed} us {1:how} {2:to throw} a baseball.",
"zh": "老師{3:教}我們{1:如何}{2:丟}棒球。"
},
{
"en": "Please {3:tell} me {1:when} {2:to start}.",
"zh": "請{3:告訴}我{1:什麼時候}{2:開始}。"
},
{
"en": "Mary {3:doesn't know} {1:which} dress {2:to wear} to the party.",
"zh": "Mary {3:不知道}要{2:穿}{1:哪一件}洋裝去派對。"
},
{
"en": "My little brother is {3:learning} {1:how} {2:to ride} a bike.",
"zh": "我弟弟正在{3:學}{1:怎麼}{2:騎}腳踏車。"
},
{
"en": "They {3:asked} the waiter {1:what} {2:to order}.",
"zh": "他們{3:問}服務生{2:點}{1:什麼}好。"
}
],
"b5": [
{
"en": "The engineer {3:explained} {1:how} {2:to use} the new product.",
"zh": "工程師{3:說明}{1:如何}{2:使用}這個新產品。"
},
{
"en": "I can't {3:decide} {1:which} comic book {2:to buy}.",
"zh": "我無法{3:決定}要{2:買}{1:哪一本}漫畫。"
},
{
"en": "The dentist {3:taught} us {1:how} {2:to take care of} our teeth.",
"zh": "牙醫{3:教}我們{1:如何}{2:照顧}牙齒。"
},
{
"en": "Do you {3:know} {1:where} {2:to buy} pumpkin pie?",
"zh": "你{3:知道}{1:哪裡}{2:買}得到南瓜派嗎？"
},
{
"en": "The leader {3:told} the club members {1:when} {2:to meet}.",
"zh": "社長{3:告訴}社員{1:什麼時候}{2:集合}。"
},
{
"en": "My relatives {3:don't know} {1:what} {2:to do} at the Christmas Eve party.",
"zh": "我的親戚們{3:不知道}在平安夜派對上要{2:做}{1:什麼}。"
}
],
"news": [
{
"en": "Rees said people should remember the \"three Ps\" when {3:deciding} {1:what} {2:to flush}.",
"zh": "Rees 說，大家在{3:決定}{1:什麼東西}可以{2:沖進馬桶}時，應該記住「三個 P」。",
"outlet": "BBC News",
"title": "Plastic wet wipes ban begins in Wales despite legal limits on enforcement",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/news/articles/cw1mddpmd47po"
},
{
"en": "You can view my video tutorial on {1:how} {2:to pipe and shape} these Christmas tree cookies.",
"zh": "你可以看我的教學影片，學習{1:如何}{2:擠花並塑形}這些聖誕樹餅乾。",
"outlet": "The Guardian",
"title": "Matcha Christmas tree cookies and vanilla puppy-shaped biscuits – recipes by Michelle Lu",
"date": "2026-12-16",
"url": "https://www.theguardian.com/food/2026/dec/16/matcha-christmas-tree-cookies-and-vanilla-puppy-shaped-biscuits-recipes-by-michelle-lu"
},
{
"en": "Prof Sarah Main, an Elsevier vice-president, is among those at the firm trying to {3:work out} {1:how} {2:to responsibly use} AI in research.",
"zh": "Elsevier 副總裁 Sarah Main 教授是公司裡努力{3:找出}{1:如何}在研究中{2:負責任地使用} AI 的人之一。",
"outlet": "BBC News",
"title": "A bust-up between mathematicians is fuelling fears that AI could undermine science",
"date": "2026-10-28",
"url": "https://www.bbc.co.uk/news/articles/c6gelgxjwzdzo"
},
{
"en": "Throughout the game, you're forced to {3:choose} {1:who} {2:to trust}, or not, directly affecting which factions and characters become enemies.",
"zh": "整個遊戲中，你必須{3:選擇}要{2:相信}{1:誰}（或不相信誰），這會直接影響哪些派系和角色成為敵人。",
"outlet": "The Guardian",
"title": "BioShock, The Simpsons and … Lady Gaga? The biggest trailers and announcements from the Game Awards 2026",
"date": "2026-12-11",
"url": "https://www.theguardian.com/games/2026/dec/11/bioshock-the-simpsons-and-lady-gaga-the-biggest-trailers-and-announcements-from-the-game-awards-2026"
}
]
},
{
"id": "rel-subj",
"name": "關係代名詞（主格）who / which / that",
"aliases": [
"關係代名詞",
"關代",
"主格關係代名詞",
"主格關代",
"關係子句",
"形容詞子句",
"who",
"which",
"that",
"relative clause",
"relative pronoun"
],
"legend": [
{
"c": 1,
"label": "先行詞"
},
{
"c": 2,
"label": "關係代名詞（主格）"
},
{
"c": 3,
"label": "子句的動詞"
}
],
"basic": [
{
"en": "I have {1:a friend} {2:who} {3:lives} in Tainan.",
"zh": "我有一個{3:住}在台南的{1:朋友}。"
},
{
"en": "{1:The dog} {2:that} {3:is sleeping} under the table is mine.",
"zh": "{3:在}桌子底下{3:睡覺}的那隻{1:狗}是我的。"
},
{
"en": "She likes {1:movies} {2:which} {3:make} her laugh.",
"zh": "她喜歡{3:能讓}她笑的{1:電影}。"
},
{
"en": "{1:The boy} {2:who} {3:won} the race is my classmate.",
"zh": "{3:贏得}賽跑的那個{1:男孩}是我同學。"
},
{
"en": "Do you know {1:the girl} {2:who} {3:is singing} on TV?",
"zh": "你認識正在電視上{3:唱歌}的那個{1:女孩}嗎？"
},
{
"en": "This is {1:the bus} {2:that} {3:goes} to the zoo.",
"zh": "這是{3:開往}動物園的{1:公車}。"
},
{
"en": "{1:People} {2:who} {3:exercise} every day are usually healthy.",
"zh": "每天{3:運動}的{1:人}通常都很健康。"
},
{
"en": "We ate at {1:a restaurant} {2:which} {3:sells} great noodles.",
"zh": "我們在一家{3:賣}很棒麵食的{1:餐廳}吃飯。"
},
{
"en": "Is there {1:anyone} {2:who} {3:can help} me with this box?",
"zh": "有{1:誰}{3:能幫}我搬這個箱子嗎？"
}
],
"b5": [
{
"en": "Mr. Lin is {1:an engineer} {2:who} {3:builds} robots.",
"zh": "林先生是一位{3:製造}機器人的{1:工程師}。"
},
{
"en": "I want to buy {1:the product} {2:that} {3:has} a big discount.",
"zh": "我想買那個{3:有}大折扣的{1:產品}。"
},
{
"en": "{1:The soldier} {2:who} {3:saved} the child was very brave.",
"zh": "{3:救了}那個孩子的{1:士兵}非常勇敢。"
},
{
"en": "A dictionary is {1:a book} {2:that} {3:helps} you learn new words.",
"zh": "字典是一種{3:幫助}你學習新單字的{1:書}。"
},
{
"en": "{1:Students} {2:who} {3:cheat} on tests are not honest.",
"zh": "考試{3:作弊}的{1:學生}不誠實。"
},
{
"en": "{1:The butterfly} {2:which} {3:appeared} in our garden was purple.",
"zh": "{3:出現}在我們花園的那隻{1:蝴蝶}是紫色的。"
}
],
"news": [
{
"en": "The telescope will observe infrared {1:light} {2:which} {3:can reveal} objects hidden by clouds of space dust.",
"zh": "這座望遠鏡將觀測紅外{1:光}，這種光{3:能揭露}被太空塵埃雲遮住的天體。",
"outlet": "BBC News",
"title": "Nasa publishes first images of the Universe from new space telescope",
"date": "2026-12-07",
"url": "https://www.bbc.co.uk/news/articles/cq782zn2p104o"
},
{
"en": "In 1509, Luca Pacioli published {1:a book} about the golden ratio {2:that} {3:was illustrated} by Leonardo da Vinci.",
"zh": "1509 年，Luca Pacioli 出版了一本關於黃金比例、由達文西{3:繪製插圖}的{1:書}。",
"outlet": "The Guardian",
"title": "Did you solve it? How Super Mario explains Renaissance art",
"date": "2026-11-23",
"url": "https://www.theguardian.com/science/2026/nov/23/did-you-solve-it-how-super-mario-explains-renaissance-art"
},
{
"en": "For many {1:people} {2:who} {3:are} deaf sign is the main language they use to communicate.",
"zh": "對許多{3:是}聽障者的{1:人}來說，手語是他們用來溝通的主要語言。",
"outlet": "The Guardian",
"title": "'Deepfake' and 'AI slop' among new terms added to British Sign Language",
"date": "2026-12-16",
"url": "https://www.theguardian.com/society/2026/dec/16/deepfake-ai-slop-new-terms-british-sign-language"
},
{
"en": "Pasteurisation is {1:a fantastic procedure} {2:that} {3:has} almost no impact on the milk and {3:makes} it far safer to consume.",
"zh": "巴氏殺菌是一種很棒的{1:程序}，它對牛奶幾乎{3:沒有}影響，還{3:讓}牛奶喝起來安全得多。",
"outlet": "The Guardian",
"title": "Raw milk myths busted: why unpasteurised milk won't boost your immunity",
"date": "2026-12-09",
"url": "https://www.theguardian.com/commentisfree/2026/dec/09/raw-milk-myths-busted-why-unpasteurised-milk-wont-boost-immunity"
}
]
},
{
"id": "rel-obj",
"name": "關係代名詞（受格）who(m) / which / that（可省略）",
"aliases": [
"受格關係代名詞",
"受格關代",
"關係代名詞受格",
"關代省略",
"關係代名詞省略",
"whom",
"which",
"that",
"關係子句",
"形容詞子句",
"object relative clause"
],
"legend": [
{
"c": 1,
"label": "先行詞"
},
{
"c": 2,
"label": "關係代名詞（受格，可省略）"
},
{
"c": 3,
"label": "子句的主詞＋動詞"
}
],
"basic": [
{
"en": "{1:The cake} {2:that} {3:my mom made} was delicious.",
"zh": "{3:我媽媽做的}{1:蛋糕}很好吃。"
},
{
"en": "This is {1:the boy} {2:whom} {3:I met} at the park.",
"zh": "這就是{3:我}在公園{3:遇到}的那個{1:男孩}。"
},
{
"en": "{1:The book} {3:you gave} me is very interesting.",
"zh": "{3:你給}我的那本{1:書}非常有趣。"
},
{
"en": "Is this {1:the bag} {2:which} {3:you lost} yesterday?",
"zh": "這是{3:你}昨天{3:弄丟}的{1:包包}嗎？"
},
{
"en": "{1:The song} {3:we heard} on the radio was beautiful.",
"zh": "{3:我們}在收音機上{3:聽到}的那首{1:歌}很好聽。"
},
{
"en": "She is {1:the teacher} {2:who} {3:everyone likes}.",
"zh": "她就是{3:大家都喜歡}的那位{1:老師}。"
},
{
"en": "I didn't buy {1:the shoes} {2:that} {3:I wanted}.",
"zh": "我沒有買到{3:我想要}的那雙{1:鞋子}。"
},
{
"en": "{1:The game} {3:Ben plays} every night is very popular.",
"zh": "{3:Ben} 每晚{3:玩}的那款{1:遊戲}非常受歡迎。"
}
],
"b5": [
{
"en": "{1:The popcorn} {2:that} {3:we bought} at the movies was too sweet.",
"zh": "{3:我們}在電影院{3:買}的{1:爆米花}太甜了。"
},
{
"en": "{1:The dentist} {3:my family visits} is kind and helpful.",
"zh": "{3:我們家去看}的那位{1:牙醫}親切又樂於助人。"
},
{
"en": "This is {1:the dictionary} {2:which} {3:I use} every day.",
"zh": "這是{3:我}每天{3:用}的{1:字典}。"
},
{
"en": "{1:The interview} {2:that} {3:we watched} last night was surprising.",
"zh": "{3:我們}昨晚{3:看}的那場{1:訪談}令人驚訝。"
},
{
"en": "{1:The comic books} {3:Kevin collects} are from Japan.",
"zh": "{3:Kevin 收集}的{1:漫畫}都來自日本。"
},
{
"en": "{1:The lawyer} {2:whom} {3:they called} was very honest.",
"zh": "{3:他們打電話找}的那位{1:律師}非常誠實。"
}
],
"news": [
{
"en": "\"We have designed a special {1:mechanism} {2:that} {3:we have thought} very carefully about,\" said Marshall.",
"zh": "Marshall 說：「我們設計了一個{3:我們}非常仔細{3:思考過}的特殊{1:機制}。」",
"outlet": "BBC News",
"title": "Mysterious Mercury gets a visitor - after spacecraft's eight-year epic voyage",
"date": "2026-11-22",
"url": "https://www.bbc.co.uk/news/articles/c39w9l4v1p9ro"
},
{
"en": "\"The journey with people and the journey with {1:activities} {2:that} {3:we care} about, that's what makes life rich.\"",
"zh": "「與人同行的旅程，以及投入{3:我們在乎}的{1:活動}的旅程，這才是讓人生豐富的東西。」",
"outlet": "NPR",
"title": "Forget the resolutions. 5 shifts to unlock joy",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-5996691/2027-resolutions-happiness-mindset-robert-waldinger"
},
{
"en": "This cosmic highway connects the {1:things} {3:we see} with {1:those} {2:which} {3:we cannot see}.",
"zh": "「這條宇宙高速公路把{3:我們看得見}的{1:東西}和{3:我們看不見}的{1:東西}連在一起。",
"outlet": "NPR",
"title": "First images from NASA's Roman Space Telescope capture the universe like never before",
"date": "2026-12-07",
"url": "https://www.npr.org/2026/12/07/nx-s1-6062505/nasa-roman-space-telescope-first-seven-images-cosmos"
}
]
},
{
"id": "whose",
"name": "關係代名詞所有格 whose",
"aliases": [
"whose",
"所有格關係代名詞",
"關係代名詞所有格",
"所有格關代",
"關代所有格",
"關係子句",
"形容詞子句",
"whose + 名詞",
"possessive relative pronoun"
],
"legend": [
{
"c": 1,
"label": "先行詞"
},
{
"c": 2,
"label": "whose ＋ 名詞"
},
{
"c": 3,
"label": "子句的動詞"
}
],
"basic": [
{
"en": "I have {1:a friend} {2:whose father} {3:is} a doctor.",
"zh": "我有一個{2:爸爸}{3:是}醫生的{1:朋友}。"
},
{
"en": "{1:The girl} {2:whose bike} {3:is} red is my sister.",
"zh": "{2:腳踏車}{3:是}紅色的那個{1:女孩}是我妹妹。"
},
{
"en": "That is {1:the boy} {2:whose dog} {3:can swim}.",
"zh": "那就是{2:狗}{3:會游泳}的那個{1:男孩}。"
},
{
"en": "We visited {1:a house} {2:whose windows} {3:were} all blue.",
"zh": "我們參觀了一間{2:窗戶}全{3:是}藍色的{1:房子}。"
},
{
"en": "{1:The student} {2:whose name} {3:is} Kevin sits next to me.",
"zh": "{2:名字}{3:叫} Kevin 的那位{1:學生}坐在我旁邊。"
},
{
"en": "I know {1:a woman} {2:whose son} {3:plays} basketball for Taiwan.",
"zh": "我認識一位{2:兒子}代表台灣{3:打}籃球的{1:女士}。"
},
{
"en": "{1:The man} {2:whose car} {3:is} outside is my uncle.",
"zh": "{2:車子}停在外面的那個{1:男人}是我叔叔。"
},
{
"en": "Do you know {1:the singer} {2:whose songs} {3:are} so popular?",
"zh": "你知道那位{2:歌曲}這麼受歡迎的{1:歌手}嗎？"
}
],
"b5": [
{
"en": "Lisa is {1:the student} {2:whose uniform} {3:is} always clean.",
"zh": "Lisa 就是{2:制服}總{3:是}很乾淨的那位{1:學生}。"
},
{
"en": "I met {1:a salesman} {2:whose products} {3:were} very cheap.",
"zh": "我遇到一位{2:產品}很便宜的{1:推銷員}。"
},
{
"en": "{1:The farm} {2:whose hens} {3:give} us fresh eggs is near my school.",
"zh": "{2:母雞}{3:提供}我們新鮮雞蛋的那座{1:農場}就在我學校附近。"
},
{
"en": "He is {1:the engineer} {2:whose model} {3:won} first prize.",
"zh": "他就是{2:模型}{3:得到}第一名的那位{1:工程師}。"
},
{
"en": "{1:The shopkeeper} {2:whose store} {3:sells} candy is my relative.",
"zh": "{2:店裡}{3:賣}糖果的那位{1:老闆}是我的親戚。"
}
],
"news": [
{
"en": "The rocket returned to Earth and hovered near its launch {1:tower}, {2:whose mechanical arms} - nicknamed chopsticks - then {3:secured} it.",
"zh": "火箭返回地球，懸停在發射{1:塔}旁，接著發射塔的{2:機械手臂}（綽號「筷子」）把它{3:夾住}。",
"outlet": "BBC News",
"title": "SpaceX successfully catches top of huge Starship rocket for first time",
"date": "2026-11-14",
"url": "https://www.bbc.co.uk/news/articles/ckregdgnl0xpo"
},
{
"en": "Parched ground marks the ghosts of dried {1:streams}, {2:whose channels} {3:are filling} with nettles and twigs.",
"zh": "乾裂的地面留下乾涸{1:溪流}的痕跡，它們的{2:河道}正{3:被}蕁麻和樹枝{3:填滿}。",
"outlet": "The Guardian",
"title": "Patrolled by wolves and grazed by bison: a walk in Europe's last primeval forest",
"date": "2026-12-14",
"url": "https://www.theguardian.com/environment/2026/dec/14/poland-biaowieza-europe-last-primeval-forest-wildwood-aoe"
},
{
"en": "This was a meeting of the Bigfoot Walk {1:Soccer Club}, {2:whose members} {3:play} walking soccer in the Seattle area five times a week.",
"zh": "這是 Bigfoot 健走足球{1:俱樂部}的聚會，{2:會員們}每週五次在西雅圖地區{3:踢}健走足球。",
"outlet": "NPR",
"title": "'Walking soccer' keeps athletes on the field into old age",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078883/walking-soccer-senior-athletes-old-age-movement-aging"
}
]
},
{
"id": "pp-modifier",
"name": "介系詞片語後位修飾",
"aliases": [
"介系詞片語",
"介系詞片語修飾",
"後位修飾",
"後置修飾",
"介片修飾名詞",
"with",
"the girl with long hair",
"the book on the desk",
"prepositional phrase",
"修飾名詞"
],
"legend": [
{
"c": 1,
"label": "被修飾的名詞"
},
{
"c": 2,
"label": "介系詞片語（後位修飾）"
},
{
"c": 3,
"label": "句子的主要動詞"
}
],
"basic": [
{
"en": "{1:The girl} {2:with long hair} {3:is} my sister.",
"zh": "{2:留長髮的}那個{1:女孩}{3:是}我姊姊。"
},
{
"en": "{1:The book} {2:on the desk} {3:belongs} to Tom.",
"zh": "{2:書桌上的}那本{1:書}{3:是} Tom 的。"
},
{
"en": "{1:The man} {2:in the black coat} {3:is} our new teacher.",
"zh": "{2:穿黑色大衣的}那個{1:男人}{3:是}我們的新老師。"
},
{
"en": "I like {1:the house} {2:near the river}.",
"zh": "我喜歡{2:河邊的}那棟{1:房子}。"
},
{
"en": "{1:The students} {2:in this class} {3:love} basketball.",
"zh": "{2:這個班上的}{1:學生}{3:很愛}籃球。"
},
{
"en": "Who is {1:the boy} {2:behind the tree}?",
"zh": "{2:樹後面的}那個{1:男孩}是誰？"
},
{
"en": "{1:The cat} {2:under the table} {3:is sleeping}.",
"zh": "{2:桌子底下的}那隻{1:貓}{3:正在睡覺}。"
},
{
"en": "{1:The pictures} {2:on the wall} {3:were drawn} by my brother.",
"zh": "{2:牆上的}{1:畫}{3:是}我哥哥{3:畫的}。"
},
{
"en": "{1:The cup} {2:next to the window} {3:isn't} mine.",
"zh": "{2:窗戶旁邊的}那個{1:杯子}{3:不是}我的。"
}
],
"b5": [
{
"en": "{1:The boy} {2:with glasses} {3:is} a famous comic writer.",
"zh": "{2:戴眼鏡的}那個{1:男孩}{3:是}有名的漫畫作家。"
},
{
"en": "{1:The candy} {2:in the box} {3:is} for the school fair.",
"zh": "{2:盒子裡的}{1:糖果}{3:是}要給園遊會用的。"
},
{
"en": "{1:The engineer} {2:from Japan} {3:built} this train.",
"zh": "{2:來自日本的}那位{1:工程師}{3:打造}了這列火車。"
},
{
"en": "{1:The spider} {2:on the wall} {3:surprised} my little sister.",
"zh": "{2:牆上的}那隻{1:蜘蛛}{3:嚇了}我妹妹一跳。"
},
{
"en": "{1:The woman} {2:in the pink dress} {3:is} a lawyer.",
"zh": "{2:穿粉紅色洋裝的}那位{1:女士}{3:是}律師。"
},
{
"en": "{1:The pumpkin pie} {2:on the table} {3:smells} wonderful.",
"zh": "{2:桌上的}{1:南瓜派}{3:聞起來}好香。"
}
],
"news": [
{
"en": "{1:The chocolate sauce} {2:in the middle} {3:is} a nice surprise against the spiced cherry compote.",
"zh": "{2:中間的}{1:巧克力醬}配上香料櫻桃果醬，{3:是}個美妙的驚喜。",
"outlet": "The Guardian",
"title": "From yule logs to pavlova: Benjamina Ebuehi's best supermarket Christmas desserts",
"date": "2026-12-12",
"url": "https://www.theguardian.com/thefilter/2026/dec/12/best-supermarket-christmas-desserts-benjamina-ebuehi"
},
{
"en": "{1:The selfie camera} {2:under the inside screen} {3:is} only good enough for video calls and only in bright light.",
"zh": "{2:內螢幕下方的}{1:自拍鏡頭}只夠用來視訊通話，而且只能在光線充足時使用。",
"outlet": "The Guardian",
"title": "Apple iPhone Duo review: the most novel and interesting iPhone in almost a decade",
"date": "2026-11-23",
"url": "https://www.theguardian.com/technology/2026/nov/23/apple-iphone-duo-review-most-novel-interesting-iphone-in-almost-a-decade"
},
{
"en": "A lot of {1:the women} {2:on the show} {3:have} one dressmaker because their aesthetic is very consistent.",
"zh": "{2:劇中的}許多{1:女性角色}都{3:只有}一位裁縫師，因為她們的美感風格非常一致。",
"outlet": "NPR",
"title": "Carrie Coon: Acting is a 'great escape from my apocalypse rumination'",
"date": "2026-12-17",
"url": "https://www.npr.org/2026/12/17/nx-s1-6078299/carrie-coon-the-liberation-gilded-age"
},
{
"en": "Seeded 20th and 23rd respectively, Wattimena and Van Duijvenbode are among the most powerful {1:players} {2:on tour}.",
"zh": "分別為第 20 和第 23 種子的 Wattimena 和 Van Duijvenbode，是{2:巡迴賽中}最具威力的{1:選手}之一。",
"outlet": "BBC Sport",
"title": "Third seed Price knocked out of World Championship",
"date": "2026-12-17",
"url": "https://www.bbc.co.uk/sport/darts/articles/ckpdwwj6jqy3o"
}
]
}
];
