// 上野・御徒町のガチ中華ガイド(/guides/gachi-chuka/)。店名・住所・営業時間は data/stores.json から表示し、
// ここには料理の特徴だけを書く
import type { Guide } from "@/lib/guides"
import type { Texts } from "@/lib/i18n"

// 店舗情報を最後に確認した日
export const GACHI_CHUKA_CHECKED_AT = "2026-12-25"

// 店舗カード・店舗ページに添える料理の特徴
export const STORE_NOTES: Record<string, Texts> = {
  "yang-xiang-ajibo": {
    ja: "中国東北地方のラム肉料理が中心。串焼きのほか、ラム団子の土鍋煮、ラム肉の焼き餃子や焼売がある。",
    en: "Lamb dishes from northeastern China: skewers, lamb meatball clay pot, and pan-fried lamb dumplings and shumai.",
    "zh-cn": "以中国东北羊肉料理为主，除羊肉串外还有砂锅羊肉丸子、羊肉煎饺和羊肉烧卖。",
  },
  laojiupu: {
    ja: "北京の昔ながらの大衆酒場を再現したガード下の店。小皿の老北京料理や水餃子が並び、朝はお粥や揚げパンの朝食も出す。",
    en: "A recreation of an old Beijing tavern under the railway tracks, with small plates and boiled dumplings. Congee and fried dough sticks are served at breakfast.",
    "zh-cn": "开在高架桥下、再现老北京大众酒馆的店。提供老北京小碟菜和水饺，早上还有粥和油条等早餐。",
  },
  "furusato-aji-ueno": {
    ja: "中国東北地方の郷土料理と四川料理の店。クミンが香るラム肉串が名物。",
    en: "Home-style northeastern Chinese and Sichuan dishes, known for cumin-scented lamb skewers.",
    "zh-cn": "主营中国东北家乡菜与四川菜，招牌是孜然飘香的羊肉串。",
  },
  "shikikou-ueno": {
    ja: "吉林省延辺の料理を中心に、羊肉串や鍋包肉などを出す。平日の昼はランチビュッフェがある。",
    en: "Cuisine from Yanbian in Jilin Province, including lamb skewers and guobaorou (sweet-and-sour pork). A lunch buffet runs on weekdays.",
    "zh-cn": "以吉林省延边料理为主，有羊肉串、锅包肉等。工作日中午提供自助午餐。",
  },
  "yangbutong-ueno": {
    ja: "中国で展開する串焼き店の日本初出店。各テーブルの自動ロースターで、羊肉串など約50種類の串を焼く。",
    en: "The first Japanese branch of a Chinese skewer chain. Around 50 kinds of skewers cook on automatic grills at each table.",
    "zh-cn": "中国烤串连锁的日本首店。每桌配有自动烤串机，可烤羊肉串等约50种串。",
  },
  "yang-tan-zhang-ueno-okachimachi": {
    ja: "自動ロースターで焼く羊肉串の店。火〜土曜と祝前日は翌朝5時まで営業する。",
    en: "Lamb skewers cooked on automatic table grills. Open until 5:00 a.m. from Tuesday to Saturday and on days before holidays.",
    "zh-cn": "用自动烤串机烤制羊肉串的店。周二至周六及节假日前一天营业至次日清晨5点。",
  },
  "jiunianshiban-ueno": {
    ja: "1980〜90年代の中国をイメージしたレトロな店内で、羊肉などの串を席で焼いて食べる。",
    en: "Grill lamb and other skewers at your table in a retro room styled after 1980s-90s China.",
    "zh-cn": "店内以20世纪80至90年代的中国为主题，可在座位上自己烤羊肉等串串。",
  },
  "yangguifei-yangtangguan-okachimachi": {
    ja: "羊肉スープ(羊湯)が看板の羊料理専門店。アメ横の1本隣の通りにある。",
    en: "A mutton specialist known for yangtang (mutton soup), one street over from Ameyoko.",
    "zh-cn": "以羊汤为招牌的羊肉料理专门店，位于阿美横旁边的一条街上。",
  },
  "sainuu-ueno": {
    ja: "氷を敷いた鍋に羊肉を入れて火にかける、内モンゴル風の「冰煮羊」の店。",
    en: "Inner Mongolian-style bing zhu yang, a hot pot in which mutton is heated from a bed of ice.",
    "zh-cn": "主打内蒙古风味“冰煮羊”，将羊肉与冰块一起下锅加热。",
  },
  "sheep-man": {
    ja: "ウイグル料理など、シルクロードの羊料理を出す店。羊肉串、ポロ(炊き込みご飯)、窯で焼くサムサがある。",
    en: "Uyghur and other Silk Road dishes, including lamb skewers, polo (pilaf) and samsa baked in a tandoor.",
    "zh-cn": "提供维吾尔菜等丝绸之路羊肉料理，有羊肉串、抓饭和馕坑烤包子。",
  },
  "maladaxue-ueno": {
    ja: "2017年から上野で営業する四川料理店。よだれ鶏などの四川料理のほか、巨大なごま団子が名物。",
    en: "Serving Sichuan food in Ueno since 2017, from mouth-watering chicken to a famously giant sesame ball.",
    "zh-cn": "2017年起在上野营业的四川菜馆。除口水鸡等川菜外，巨型麻团也很有名。",
  },
  "rongchengfanju-ueno": {
    ja: "店名の「蓉城」は成都の別名。白身魚と豆腐を煮込む豆花魚や、ウサギ料理などの四川料理がある。",
    en: "Named after an old name for Chengdu. Sichuan dishes include douhua yu (fish with soft tofu) and rabbit.",
    "zh-cn": "店名“蓉城”是成都的别称。提供豆花鱼、兔肉等四川菜。",
  },
  "cuiyun-ueno": {
    ja: "赤い油で煮えたぎる水煮魚など、日本風に調整しない四川料理の店。炎に包まれて運ばれる炒飯も名物。",
    en: "Sichuan cooking not toned down for Japan, such as fish in sizzling chili oil. The fried rice arrives wrapped in flames.",
    "zh-cn": "不迎合日本口味的四川菜馆，有红油翻滚的水煮鱼，带着火焰上桌的炒饭也是招牌。",
  },
  "seisei-hanten-ueno": {
    ja: "麻婆豆腐が看板の四川料理店。上野駅の入谷口側にある。",
    en: "A Sichuan restaurant known for mapo tofu, near the Iriya Exit of Ueno Station.",
    "zh-cn": "以麻婆豆腐为招牌的四川菜馆，位于上野站入谷口一侧。",
  },
  "weishang-hunan-ueno": {
    ja: "湖南省長沙で創業した湖南料理店の日本1号店。唐辛子を効かせた炒め物が中心。",
    en: "The first Japanese branch of a Hunan restaurant founded in Changsha, with chili-laden stir-fries.",
    "zh-cn": "创立于湖南长沙的湘菜馆的日本首店，以辣椒入味的小炒为主。",
  },
  "saisaikou-ueno": {
    ja: "湖南ミーフン(米の麺)の専門店。注文ごとに豚肉と唐辛子を炒めてのせる。",
    en: "A Hunan rice noodle specialist, topped with pork and chilies stir-fried to order.",
    "zh-cn": "湖南米粉专门店，点单后现炒猪肉和辣椒作浇头。",
  },
  "li-xiaoqi-malatang-ueno": {
    ja: "2026年10月に開店した麻辣湯(マーラータン)の店。",
    en: "A malatang (spicy numbing soup) shop that opened in October 2026.",
    "zh-cn": "2026年10月开业的麻辣烫店。",
  },
  "jiujiu-laohuoguo-ueno": {
    ja: "牛脂を使った麻辣スープの重慶火鍋。近くのビルから現在の場所に移転した。",
    en: "Chongqing hot pot with a mala broth made with beef tallow. It moved here from a nearby building.",
    "zh-cn": "使用牛油麻辣锅底的重庆火锅，由附近大楼迁至现址。",
  },
  "heshenggu-ueno": {
    ja: "大連発のきのこ鍋専門店。28種類の乾燥きのこを煮込んだスープが売り。",
    en: "A mushroom hot pot chain from Dalian, with a broth simmered from 28 kinds of dried mushrooms.",
    "zh-cn": "来自大连的菌菇火锅专门店，汤底用28种干菌菇熬制。",
  },
  "anlaoye-frog-hotpot-ueno": {
    ja: "カエルの鍋の専門店。カエルとザリガニを合わせた辛い鍋が一押し。",
    en: "A frog hot pot specialist. The signature is a spicy pot of frog and crayfish.",
    "zh-cn": "牛蛙锅专门店，主推牛蛙与小龙虾同锅的麻辣口味。",
  },
  "aliya-qingzhen-ueno": {
    ja: "池袋で人気のハラール中華(清真料理)の支店。羊のスープや炒め物があり、平日の昼は惣菜が食べ放題の定食を出す。",
    en: "A branch of a popular halal Chinese restaurant in Ikebukuro, with mutton soup and stir-fries. Weekday set lunches come with an all-you-can-eat side buffet.",
    "zh-cn": "池袋人气清真中餐馆的分店，有羊汤和各式炒菜。工作日午餐套餐附小菜自助。",
  },
  "changan-dapaidang-ueno": {
    ja: "西安など中国西北部の料理の店。ビルの正面には以前の店名「天山見」の看板が残っていた(2026年6月時点)。",
    en: "Food from Xi'an and northwestern China. As of June 2026 the building still carried the sign of its former name, Tianshanjian (天山見).",
    "zh-cn": "主营西安等中国西北菜。截至2026年6月，大楼正面仍挂着旧店名“天山见”的招牌。",
  },
  "dingshangji-ueno": {
    ja: "個室のある上海料理店。白斬鶏などの冷菜のほか、北京ダックもある。",
    en: "A Shanghai restaurant with private rooms, serving cold dishes such as poached chicken as well as Peking duck.",
    "zh-cn": "设有包间的上海菜馆，除白斩鸡等冷菜外还有北京烤鸭。",
  },
  "yuegang-meishi-ueno": {
    ja: "広東・香港料理の店。腸粉、煲仔飯(土鍋ご飯)、牛肉入りの焼き河粉などがあり、休憩なしの通し営業。",
    en: "Cantonese and Hong Kong food such as rice noodle rolls, clay pot rice and beef chow fun, served all day without a break.",
    "zh-cn": "广东・香港菜馆，有肠粉、煲仔饭、干炒牛河等，中午至晚上不休息。",
  },
  "weihuang-yushima": {
    ja: "鶏肉を紹興酒の一種の花雕酒、ナツメなどと煮込む「花雕酔鶏鍋」が看板の、上海発の広東料理店。",
    en: "A Cantonese restaurant from Shanghai known for its drunken chicken hot pot, simmered with Huadiao rice wine and jujubes.",
    "zh-cn": "来自上海的广东菜馆，招牌是用花雕酒和红枣等炖煮的花雕醉鸡锅。",
  },
  "shokusai-unnan-yushima": {
    ja: "雲南料理の店。蒸気で鶏肉を蒸し上げる汽鍋鶏や、米の麺の米線が食べられる。",
    en: "Yunnan cuisine, including steam-pot chicken and mixian rice noodles.",
    "zh-cn": "云南菜馆，可以品尝汽锅鸡和米线。",
  },
  "wangsan-sijiacai-ueno": {
    ja: "四川料理などの定番に加え、日本では店の少ない貴州料理を出す中華料理店。",
    en: "A Chinese restaurant that serves dishes from Guizhou, rarely found in Japan, alongside Sichuan and other standards.",
    "zh-cn": "除川菜等常见菜式外，还提供在日本较少见的贵州菜。",
  },
  "loushang-chongqing-hotpot-ueno": {
    ja: "重慶火鍋の店。スープは4種類から選べ、辛さも調整できる。",
    en: "A Chongqing hot pot restaurant with a choice of four broths and adjustable heat.",
    "zh-cn": "重庆火锅店，有4种锅底可选，辣度也可调整。",
  },
  "shancheng-lameizi-ueno": {
    ja: "上野駅前のビル3階にある重慶火鍋の店。鍋を格子状に仕切った重慶式の「九宮格」で麻辣スープを味わえる。",
    en: "Chongqing hot pot on the third floor of a building in front of Ueno Station. The mala broth can be ordered in a jiugongge, the city's grid-divided pot.",
    "zh-cn": "位于上野站前大楼3层的重庆火锅店，可用重庆特色的“九宫格”锅品尝麻辣锅底。",
  },
  "fanjie-laohuoguo-ueno": {
    ja: "重慶火鍋の店。仕切りのある鍋を使い、火力の強い中央で肉、弱い周囲で野菜と、具材ごとに煮分ける。",
    en: "A Chongqing hot pot restaurant using a divided pot: meat cooks in the hotter center and vegetables around the cooler edge.",
    "zh-cn": "重庆火锅店，使用分格锅，火力强的中央涮肉、火力弱的四周煮蔬菜。",
  },
  "haidilao-ueno": {
    ja: "四川省で創業した火鍋チェーンの上野店。目の前で麺を伸ばすカンフー麺のパフォーマンスがあり、翌朝6時まで営業する。",
    en: "The Ueno branch of a hot pot chain founded in Sichuan. Noodles can be stretched at your table as a performance, and it is open until 6:00 a.m.",
    "zh-cn": "创立于四川的火锅连锁店上野店。可观看现场拉面的“功夫面”表演，营业至次日清晨6点。",
  },
  "panda-hotpot-ueno": {
    ja: "池袋の火鍋店の2号店。パンダの飾りで埋まる店内で、食べ放題の火鍋を出す。",
    en: "The second branch of an Ikebukuro hot pot restaurant, serving all-you-can-eat hot pot in a panda-filled dining room.",
    "zh-cn": "池袋火锅店的2号店，店内满是熊猫装饰，提供自助火锅。",
  },
  "sanyang-kaitai-ueno": {
    ja: "羊肉専門店。羊の背骨を煮込む「羊蝎子」や、薬膳火鍋の食べ放題がある。",
    en: "A mutton specialist with yangxiezi (stewed lamb spine) and all-you-can-eat medicinal hot pot.",
    "zh-cn": "羊肉专门店，有羊蝎子和自助药膳火锅。",
  },
  "sajiao-xiaojiuguan-ueno": {
    ja: "ネオンが光る店内の四川料理店。麻婆豆腐や担々麺のほか、焼いた魚を煮込む「烤魚」もある。",
    en: "A neon-lit Sichuan restaurant serving mapo tofu, dan dan noodles and kaoyu, grilled fish simmered in sauce.",
    "zh-cn": "霓虹灯装饰的四川菜馆，除麻婆豆腐、担担面外还有烤鱼。",
  },
  "ajibo-tetsunabeso": {
    ja: "羊香味坊・老酒舗と同じ味坊グループの店。テーブルに埋め込まれた鉄鍋で、中国東北地方の煮込み料理を作る。",
    en: "From the Ajibo group, which also runs Yang Xiang Ajibo and Lao Jiu Pu. Northeastern Chinese stews are cooked in iron pots built into the tables.",
    "zh-cn": "与羊香味坊、老酒铺同属味坊集团，用嵌在餐桌上的铁锅烹制中国东北炖菜。",
  },
  "long-yan-ge-iriya": {
    ja: "入谷の江西料理店。麻婆豆腐などの定番のほかに、江西省の料理をまとめた品書きがある。",
    en: "A restaurant in Iriya with a separate menu of dishes from Jiangxi Province, in addition to standards such as mapo tofu.",
    "zh-cn": "位于入谷的江西菜馆，除麻婆豆腐等常见菜外，另有江西菜菜单。",
  },
  "niu-mo-wang-ueno": {
    ja: "手打ち麺の店。店名にもなっている牛肉麺のほか、河南省の名物「燴麺」がある。",
    en: "A hand-pulled noodle shop known for its namesake beef noodles, with huimian, a specialty of Henan Province, also on the menu.",
    "zh-cn": "手工面馆，除招牌牛肉面外，还有河南名吃烩面。",
  },
  "beijing-kaoyadian-ueno": {
    ja: "上野駅前にある北京ダックの店。約120種類の中国料理の食べ放題も行う。",
    en: "A Peking duck restaurant in front of Ueno Station that also offers an all-you-can-eat menu of about 120 Chinese dishes.",
    "zh-cn": "位于上野站前的北京烤鸭店，也提供约120种中国菜的自助畅吃。",
  },
  "xi-yang-men-okachimachi-honten": {
    ja: "羊料理の店。炭火で焼いた大きな羊肉を、テーブルで切り分ける。",
    en: "A lamb restaurant where large cuts are charcoal-grilled and carved at the table.",
    "zh-cn": "羊肉料理店，将炭火烤制的大块羊肉在桌边切分。",
  },
  // 韓国料理(ガチ中華ガイドには載せず、店舗ページだけに表示する)
  "saemaeul-sikdang-ueno": {
    ja: "韓国の料理研究家ペク・ジョンウォン氏が手がける食堂チェーンの上野店。サムギョプサルなどの肉料理が中心。",
    en: "The Ueno branch of a restaurant chain by Korean food personality Paik Jong-won, centered on samgyeopsal and other grilled meats.",
    "zh-cn": "韩国料理研究家白钟元创办的连锁食堂上野店，以五花肉等烤肉为主。",
  },
  "hong-kong-banjeom-0410-ueno": {
    ja: "韓国式中華の専門店。黒味噌のチャジャン麺、辛いちゃんぽん、韓国風酢豚のタンスユクがある。",
    en: "A Korean-Chinese specialist serving jajangmyeon (black bean noodles), spicy jjamppong and tangsuyuk (sweet-and-sour pork).",
    "zh-cn": "韩式中餐专门店，有炸酱面、辣味炒码面和糖醋肉。",
  },
  "doya-jjamppong": {
    ja: "韓国式ちゃんぽんの専門店。イカ・豚肉・野菜を使ったちゃんぽんと、ジャージャー麺が看板。",
    en: "A Korean-style jjamppong specialist. The signatures are noodle soup with squid, pork and vegetables, and jajangmyeon.",
    "zh-cn": "韩式炒码面专门店，招牌是加入鱿鱼、猪肉和蔬菜的炒码面以及炸酱面。",
  },
  "tonmakkori-ueno": {
    ja: "マッコリと韓国料理の居酒屋。サムギョプサルやチーズダッカルビがある。",
    en: "A Korean izakaya for makgeolli, with samgyeopsal and cheese dakgalbi.",
    "zh-cn": "主打马格利酒的韩式居酒屋，有五花肉和芝士辣炒鸡排。",
  },
  "tonchan-ueno": {
    ja: "生の三段バラ肉を焼くサムギョプサルの店。ドラム缶のテーブルが並び、翌朝5時まで営業する。",
    en: "A samgyeopsal restaurant grilling fresh pork belly at oil-drum tables, open until 5:00 a.m.",
    "zh-cn": "主打生五花肉的烤肉店，店内摆着油桶餐桌，营业至次日清晨5点。",
  },
  "hiton-17": {
    ja: "チヂミやトッポギ、ヤンニョムチキンを韓国焼酎と楽しむ居酒屋。昼12時から翌朝4時まで営業する。",
    en: "An izakaya pairing jeon, tteokbokki and yangnyeom chicken with soju, open from noon to 4:00 a.m.",
    "zh-cn": "可就着韩国烧酒品尝煎饼、炒年糕和甜辣炸鸡的居酒屋，中午12点营业至次日清晨4点。",
  },
  "kanmi-ueno-honten": {
    ja: "サムギョプサルや鍋料理の韓国料理店。半個室があり、食べ放題コースも用意する。",
    en: "A Korean restaurant for samgyeopsal and hot pots, with semi-private rooms and all-you-can-eat courses.",
    "zh-cn": "供应五花肉和锅类的韩国餐厅，设有半包间，也有自助套餐。",
  },
  "todaemun-ueno-hirokoji": {
    ja: "焼肉と韓国料理の店。サムギョプサル、チャプチェ、チヂミなどがあり、深夜まで営業する。",
    en: "Yakiniku and Korean dishes such as samgyeopsal, japchae and jeon, served until late at night.",
    "zh-cn": "提供烤肉和韩国料理的店，有五花肉、炒杂菜、煎饼等，营业至深夜。",
  },
}

export const GACHI_CHUKA_GUIDE: Guide = {
  slug: "gachi-chuka",
  label: { ja: "ガチ中華", en: "Regional Chinese food", "zh-cn": "正宗中国菜" },
  title: {
    ja: "上野・御徒町のガチ中華ガイド｜羊肉串・四川・火鍋・ハラール中華",
    en: "Authentic Chinese Food in Ueno & Okachimachi: Lamb Skewers, Sichuan, Hot Pot & Halal",
    "zh-cn": "上野・御徒町正宗中国菜指南｜羊肉串・川菜・火锅・清真",
  },
  description: {
    ja: "上野・御徒町・湯島のガチ中華を料理のジャンル別に紹介。羊肉串と東北料理、四川・湖南料理、火鍋、ハラール中華、上海・広東・雲南料理の店を、住所と営業時間つきでまとめている。",
    en: "Where to eat regional Chinese food in Ueno, Okachimachi and Yushima, by cuisine: lamb skewers, Sichuan and Hunan, hot pot, halal, Shanghai, Cantonese and Yunnan, with addresses and hours.",
    "zh-cn": "按菜系介绍上野・御徒町・汤岛的正宗中国菜：羊肉串与东北菜、川菜・湘菜、火锅、清真菜、上海菜・广东菜・云南菜，附地址与营业时间。",
  },
  lead: {
    ja: "ガチ中華は、日本人向けに味を調整した中華料理ではなく、中国の現地に近い味をそのまま出す料理や店を指す言葉。上野駅から御徒町駅、湯島駅にかけては、羊肉の串焼きや四川料理、火鍋の店が集まっている。",
    en: "\"Gachi chuka\" is Japanese slang for Chinese food served much as it is in China rather than adapted to local tastes. Lamb skewer, Sichuan and hot pot restaurants cluster between Ueno, Okachimachi and Yushima stations.",
    "zh-cn": "“ガチ中華”指不为迎合日本人口味而改良、贴近中国当地味道的料理和餐馆。从上野站到御徒町站、汤岛站一带，聚集了许多羊肉串、川菜和火锅店。",
  },
  keywords: "ガチ中華 中華 中国料理 羊肉 羊肉串 ラム 四川 湖南 麻辣 マーラータン 麻辣湯 火鍋 ハラール 清真 ウイグル 西安 上海 広東 雲南 chinese food halal hot pot sichuan lamb malatang 中餐 中国菜 火锅 川菜 湘菜 麻辣烫",
  checkedNote: {
    ja: (date) =>
      `店舗情報は${date}に、グルメサイトや紹介記事の掲載内容をもとに確認したもの。営業時間の変更や移転・閉店、年末年始の休業もあるため、訪問前に各店へ確認したい。`,
    en: (date) =>
      `Compiled from restaurant listings and reviews checked on ${date}. Hours change, restaurants move or close, and some take New Year holidays, so check with the restaurant before you go.`,
    "zh-cn": (date) =>
      `店铺信息依据美食网站及介绍文章，于${date}确认。营业时间可能变更，也可能搬迁、闭店或在年末年初休息，前往前请向店铺确认。`,
  },
  checkedAt: GACHI_CHUKA_CHECKED_AT,
  sections: [
    {
      heading: { ja: "羊肉串・東北料理", en: "Lamb skewers & northeastern Chinese", "zh-cn": "羊肉串・东北菜" },
      text: {
        ja: "上野のガチ中華で特に店が多いのが羊肉。クミンや唐辛子をまぶした羊肉串は、自動で回るロースターを備えた店なら自分の席で焼ける。",
        en: "Lamb is what Ueno's Chinese restaurants do most. Skewers come dusted with cumin and chili, and some restaurants have self-turning grills built into the tables.",
        "zh-cn": "羊肉是上野正宗中国菜中店铺尤其多的一类。撒上孜然和辣椒的羊肉串，在配有自动烤串机的店里可以在座位上自己烤。",
      },
      storeIds: [
        "yang-xiang-ajibo",
        "furusato-aji-ueno",
        "shikikou-ueno",
        "yangbutong-ueno",
        "yang-tan-zhang-ueno-okachimachi",
        "jiunianshiban-ueno",
        "yangguifei-yangtangguan-okachimachi",
        "ajibo-tetsunabeso",
        "xi-yang-men-okachimachi-honten",
      ],
    },
    {
      heading: { ja: "四川・湖南料理、麻辣湯", en: "Sichuan, Hunan & malatang", "zh-cn": "川菜・湘菜・麻辣烫" },
      text: {
        ja: "花椒のしびれと唐辛子の辛さを合わせた「麻辣」が四川料理の特徴。湖南料理は、しびれよりも唐辛子そのものの辛さが前に出る。",
        en: "Sichuan food is known for mala, the numbing tingle of Sichuan pepper combined with chili heat. Hunan food relies more on the heat of the chilies themselves.",
        "zh-cn": "川菜的特点是花椒的麻与辣椒的辣相结合的“麻辣”，湘菜则更突出辣椒本身的辣味。",
      },
      storeIds: [
        "maladaxue-ueno",
        "rongchengfanju-ueno",
        "cuiyun-ueno",
        "seisei-hanten-ueno",
        "weishang-hunan-ueno",
        "saisaikou-ueno",
        "li-xiaoqi-malatang-ueno",
        "sajiao-xiaojiuguan-ueno",
      ],
    },
    {
      heading: { ja: "火鍋・鍋料理", en: "Hot pot", "zh-cn": "火锅・锅物" },
      storeIds: [
        "jiujiu-laohuoguo-ueno",
        "loushang-chongqing-hotpot-ueno",
        "shancheng-lameizi-ueno",
        "fanjie-laohuoguo-ueno",
        "haidilao-ueno",
        "panda-hotpot-ueno",
        "sanyang-kaitai-ueno",
        "heshenggu-ueno",
        "sainuu-ueno",
        "anlaoye-frog-hotpot-ueno",
        "weihuang-yushima",
      ],
    },
    {
      heading: { ja: "ハラール中華・ウイグル・西北料理", en: "Halal, Uyghur & northwestern Chinese", "zh-cn": "清真・维吾尔・西北菜" },
      text: {
        ja: "中国のイスラム教徒の料理は「清真」と呼ばれ、羊肉や牛肉、小麦の麺やパンをよく使う。ハラール対応の範囲は店によって異なるため、必要な場合は店に確認したい。",
        en: "The food of China's Muslim communities is called qingzhen (清真) and makes heavy use of lamb, beef, wheat noodles and breads. Halal arrangements differ by restaurant, so ask if this matters to you.",
        "zh-cn": "中国穆斯林的饮食称为“清真”，多用牛羊肉、面条和面饼。各店的清真标准不同，如有需要请向店铺确认。",
      },
      storeIds: ["aliya-qingzhen-ueno", "sheep-man", "changan-dapaidang-ueno"],
    },
    {
      heading: { ja: "北京・上海・広東・雲南などの地方料理", en: "Beijing, Shanghai, Cantonese, Yunnan & other regions", "zh-cn": "北京菜・上海菜・广东菜・云南菜等地方菜" },
      storeIds: [
        "laojiupu",
        "beijing-kaoyadian-ueno",
        "dingshangji-ueno",
        "yuegang-meishi-ueno",
        "shokusai-unnan-yushima",
        "wangsan-sijiacai-ueno",
        "long-yan-ge-iriya",
        "niu-mo-wang-ueno",
      ],
    },
    {
      heading: { ja: "目的別の選び方", en: "Choosing by occasion", "zh-cn": "按需求选择" },
      list: {
        ja: [
          "朝食: 老酒舗は毎日7時から10時まで、お粥や揚げパンなどを出す",
          "平日の昼の食べ放題: 四季香 上野店(1,280円、2026年5月時点)、長安大牌档(1,300円、2026年6月時点)。アリヤ清真美食 上野店は定食に惣菜の食べ放題が付く",
          "深夜: 羊炭長 上野御徒町店は火〜土曜と祝前日に翌朝5時まで営業",
          "店をまとめて見比べる: 上野4-4-5の上野C-Roadビルには何鮮菇・翠雲・鼎上記、同じ番地のDreamsミトミビルには粵港美食・九年食班が入る",
        ],
        en: [
          "Breakfast: Lao Jiu Pu serves congee, fried dough sticks and more from 7:00 to 10:00 daily",
          "Weekday lunch buffets: Shikikou Ueno (¥1,280 as of May 2026) and Chang An Da Pai Dang (¥1,300 as of June 2026). Set lunches at Aliya Qingzhen Meishi Ueno include all-you-can-eat sides",
          "Late night: Yang Tan Zhang Ueno-Okachimachi is open until 5:00 a.m. from Tuesday to Saturday and on days before holidays",
          "Several restaurants in one place: at 4-4-5 Ueno, the Ueno C-Road Building has He Xian Gu, Cui Yun and Ding Shang Ji, and the Dreams Mitomi Building has Yue Gang Mei Shi and Jiu Nian Shi Ban",
        ],
        "zh-cn": [
          "早餐：老酒铺每天7点至10点供应粥、油条等",
          "工作日午间自助：四季香 上野店（1,280日元，2026年5月时）、长安大牌档（1,300日元，2026年6月时）。阿丽娅清真美食 上野店的套餐附小菜自助",
          "深夜：羊炭长 上野御徒町店周二至周六及节假日前一天营业至次日清晨5点",
          "一处比较多家店：上野4-4-5的上野C-Road大厦内有何鲜菇、翠云、鼎上记，同一门牌的Dreams Mitomi大厦内有粤港美食、九年食班",
        ],
      },
      link: {
        href: "/areas/okachimachi",
        label: { ja: "御徒町の新店・最新情報を見る", en: "Okachimachi guide", "zh-cn": "查看御徒町新店・最新资讯" },
      },
    },
  ],
}
