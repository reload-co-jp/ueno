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
      ],
    },
    {
      heading: { ja: "火鍋・鍋料理", en: "Hot pot", "zh-cn": "火锅・锅物" },
      storeIds: ["jiujiu-laohuoguo-ueno", "heshenggu-ueno", "sainuu-ueno", "anlaoye-frog-hotpot-ueno", "weihuang-yushima"],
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
      heading: { ja: "北京・上海・広東・雲南料理", en: "Beijing, Shanghai, Cantonese & Yunnan", "zh-cn": "北京菜・上海菜・广东菜・云南菜" },
      storeIds: ["laojiupu", "dingshangji-ueno", "yuegang-meishi-ueno", "shokusai-unnan-yushima"],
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
