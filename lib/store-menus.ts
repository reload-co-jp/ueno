// 店舗ページ(/stores/[id]/)に載せる、その店で楽しめるメニュー。店名・住所・営業時間は data/stores.json にある
import type { Texts } from "@/lib/i18n"

// 韓国・中国料理店の紹介記事(734・735)と同じ内容を扱うため、価格を直すときは記事側もそろえる
export interface MenuItem {
  name: Texts
  // 税込価格(円)。掲載元の更新が2026年より前のもの、価格が確認できないものは載せない
  price?: number
  // 料理の説明
  note?: Texts
}

export interface StoreMenu {
  // 掲載元のメニュー情報の更新年月(YYYY-MM)。掲載元に更新日がない場合は無し
  updated?: string
  source: string
  items: MenuItem[]
}

export const STORE_MENUS: Record<string, StoreMenu> = {
  "saemaeul-sikdang-ueno": {
    updated: "2026-06",
    source: "https://www.hotpepper.jp/strJ003672327/food/",
    items: [
      {
        name: { ja: "7分豚キムチチゲ(ご飯付き)", en: "7-minute pork kimchi jjigae (with rice)", "zh-cn": "7分钟猪肉泡菜锅（附米饭）" },
        price: 1230,
        note: { ja: "熟成キムチと厚切り豚肉を7分煮込む看板料理", en: "The signature dish: aged kimchi and thick-cut pork simmered for seven minutes", "zh-cn": "招牌菜，熟成泡菜与厚切猪肉炖煮7分钟" },
      },
      {
        name: { ja: "熱炭プルコギ", en: "Yeoltan bulgogi", "zh-cn": "热炭烤肉" },
        price: 1280,
      },
      {
        name: { ja: "サムギョプサル", en: "Samgyeopsal (pork belly)", "zh-cn": "烤五花肉" },
        price: 1380,
      },
      {
        name: { ja: "ヤンニョムLAカルビ", en: "Marinated LA galbi", "zh-cn": "调味LA牛排骨" },
        price: 2200,
      },
    ],
  },
  "hong-kong-banjeom-0410-ueno": {
    updated: "2026-06",
    source: "https://www.hotpepper.jp/strJ003672286/food/",
    items: [
      {
        name: { ja: "チャジャン麺", en: "Jajangmyeon (black bean noodles)", "zh-cn": "炸酱面" },
        price: 980,
      },
      {
        name: { ja: "ちゃんぽん", en: "Jjamppong (spicy seafood noodle soup)", "zh-cn": "炒码面" },
        price: 1080,
      },
      {
        name: { ja: "チャジャンバプ", en: "Jajang-bap (black bean sauce on rice)", "zh-cn": "炸酱盖饭" },
        price: 1250,
        note: { ja: "大きな卵焼きをのせたチャジャンソースのご飯", en: "Rice with black bean sauce and a large fried egg", "zh-cn": "米饭上盖大块煎蛋与炸酱" },
      },
      {
        name: { ja: "タンスユク", en: "Tangsuyuk (sweet-and-sour pork)", "zh-cn": "糖醋肉" },
        price: 1900,
        note: { ja: "もちもちした衣の韓国式酢豚", en: "Korean-style sweet-and-sour pork in a chewy batter", "zh-cn": "外皮软糯的韩式糖醋肉" },
      },
    ],
  },
  "doya-jjamppong": {
    updated: "2026-09",
    source: "https://www.hotpepper.jp/strJ003433032/food/",
    items: [
      {
        name: { ja: "どやちゃんぽん", en: "Doya jjamppong", "zh-cn": "Doya炒码面" },
        price: 1100,
        note: { ja: "野菜、イカ、豚肉の入った看板メニュー", en: "The house noodle soup with vegetables, squid and pork", "zh-cn": "招牌面，加入蔬菜、鱿鱼和猪肉" },
      },
      {
        name: { ja: "海鮮白ちゃんぽん", en: "White seafood jjamppong", "zh-cn": "海鲜白汤炒码面" },
        price: 1430,
      },
      {
        name: { ja: "どやチャジャン麺", en: "Doya jajangmyeon", "zh-cn": "Doya炸酱面" },
        price: 990,
      },
      {
        name: { ja: "タンスユク(S)", en: "Tangsuyuk (small)", "zh-cn": "糖醋肉（小）" },
        price: 1650,
      },
      {
        name: { ja: "どや豚足セット", en: "Doya jokbal (pig's trotters) set", "zh-cn": "Doya猪蹄套餐" },
        price: 4180,
        note: { ja: "野菜と漬物付き", en: "Served with vegetables and pickles", "zh-cn": "附蔬菜和腌菜" },
      },
    ],
  },
  "tonmakkori-ueno": {
    updated: "2026-09",
    source: "https://www.hotpepper.jp/strJ000746702/food/",
    items: [
      {
        name: { ja: "サムギョプサルセット", en: "Samgyeopsal set", "zh-cn": "烤五花肉套餐" },
        price: 1350,
        note: { ja: "キムチ、サンチュ、ネギ和え、特製味噌付き", en: "With kimchi, lettuce, seasoned scallions and house ssamjang", "zh-cn": "附泡菜、生菜、凉拌葱丝和特制酱" },
      },
      {
        name: { ja: "チーズサムギョプサルセット", en: "Cheese samgyeopsal set", "zh-cn": "芝士五花肉套餐" },
        price: 1540,
      },
      {
        name: { ja: "ボッサム(小)", en: "Bossam (boiled pork), small", "zh-cn": "菜包肉（小）" },
        price: 1925,
      },
      {
        name: { ja: "豚足", en: "Jokbal (pig's trotters)", "zh-cn": "猪蹄" },
        price: 2145,
      },
    ],
  },
  "tonchan-ueno": {
    updated: "2025-09",
    source: "https://www.hotpepper.jp/strJ000641190/food/",
    items: [
      {
        name: { ja: "元祖サムギョプサルセット", en: "Original samgyeopsal set", "zh-cn": "元祖烤五花肉套餐" },
        note: { ja: "国産の三段バラ肉を使用。ごま油やニンニクで味を変えられる", en: "Japanese pork belly, with sesame oil and garlic for changing the flavor", "zh-cn": "使用日本国产五花肉，可用芝麻油、大蒜变换口味" },
      },
      {
        name: { ja: "たまごチム", en: "Gyeran-jjim (steamed egg)", "zh-cn": "韩式蒸蛋" },
        note: { ja: "土鍋で出すふわふわの蒸し卵", en: "Fluffy steamed egg served in a clay pot", "zh-cn": "用砂锅端上的松软蒸蛋" },
      },
      {
        name: { ja: "ビビンバ", en: "Bibimbap", "zh-cn": "韩式拌饭" },
      },
    ],
  },
  "hiton-17": {
    updated: "2026-04",
    source: "https://www.hotpepper.jp/strJ003599413/food/",
    items: [
      {
        name: { ja: "ミニチヂミ", en: "Mini jeon", "zh-cn": "迷你煎饼" },
        price: 220,
        note: { ja: "豆腐、エノキ、いか、えごまなど12種類から選ぶ。種類により220円から770円", en: "Choose from 12 kinds including tofu, enoki, squid and perilla; ¥220 to ¥770 depending on the kind", "zh-cn": "可从豆腐、金针菇、鱿鱼、苏子叶等12种中选择，按种类220至770日元" },
      },
      {
        name: { ja: "海鮮チヂミ", en: "Seafood jeon", "zh-cn": "海鲜煎饼" },
        price: 1050,
      },
      {
        name: { ja: "キンパ", en: "Gimbap", "zh-cn": "紫菜包饭" },
        price: 935,
      },
      {
        name: { ja: "トッポッキ", en: "Tteokbokki", "zh-cn": "辣炒年糕" },
        price: 935,
      },
    ],
  },
  "kanmi-ueno-honten": {
    updated: "2026-08",
    source: "https://www.hotpepper.jp/strJ003582218/food/",
    items: [
      {
        name: { ja: "サムギョプサルセット", en: "Samgyeopsal set", "zh-cn": "烤五花肉套餐" },
        price: 1290,
        note: { ja: "熟成豚を鉄板で焼く。注文は2人前から", en: "Aged pork grilled on an iron plate; minimum order of two", "zh-cn": "铁板烤制熟成猪肉，2人份起点" },
      },
      {
        name: { ja: "チーズエビロールサムギョプサル", en: "Samgyeopsal rolls with cheese and shrimp", "zh-cn": "芝士虾卷五花肉" },
        price: 1490,
        note: { ja: "注文は2人前から", en: "Minimum order of two", "zh-cn": "2人份起点" },
      },
      {
        name: { ja: "韓味豚トロ焼き", en: "Kanmi grilled pork jowl", "zh-cn": "韩味烤猪颈肉" },
        price: 1890,
        note: { ja: "注文は2人前から", en: "Minimum order of two", "zh-cn": "2人份起点" },
      },
    ],
  },
  "todaemun-ueno-hirokoji": {
    updated: "2025-07",
    source: "https://www.hotpepper.jp/strJ001154316/food/",
    items: [
      {
        name: { ja: "チャドルバギ", en: "Chadolbagi (thin-sliced beef brisket)", "zh-cn": "薄切牛胸肉" },
        note: { ja: "薄切りの牛肉を鉄板でさっと焼き、特製タレで食べる", en: "Thin beef seared on an iron plate and dipped in the house sauce", "zh-cn": "薄切牛肉在铁板上快烤，蘸特制酱汁食用" },
      },
      {
        name: { ja: "チーズタッカルビ", en: "Cheese dakgalbi", "zh-cn": "芝士辣炒鸡排" },
        note: { ja: "辛さを調節できる", en: "The heat can be adjusted", "zh-cn": "辣度可调" },
      },
      {
        name: { ja: "韓国風フライドチキン", en: "Korean fried chicken", "zh-cn": "韩式炸鸡" },
      },
      {
        name: { ja: "ジャージャー麺", en: "Jajangmyeon", "zh-cn": "炸酱面" },
      },
    ],
  },
  "wangsan-sijiacai-ueno": {
    updated: "2026-04",
    source: "https://www.hotpepper.jp/strJ001146112/food/",
    items: [
      {
        name: { ja: "折耳根回鍋肉", en: "Zheergen twice-cooked pork", "zh-cn": "折耳根回锅肉" },
        price: 1408,
        note: { ja: "ドクダミの根を使う貴州の回鍋肉", en: "A Guizhou version made with fish mint root", "zh-cn": "使用折耳根的贵州风味回锅肉" },
      },
      {
        name: { ja: "酸豆角肉末", en: "Suandoujiao roumo", "zh-cn": "酸豆角肉末" },
        price: 1298,
        note: { ja: "発酵させたササゲとひき肉の炒め物", en: "Minced pork stir-fried with fermented long beans", "zh-cn": "发酵豇豆炒肉末" },
      },
      {
        name: { ja: "風辣貴州子鶏", en: "Guizhou-style spicy chicken", "zh-cn": "风辣贵州子鸡" },
        price: 1738,
        note: { ja: "練り唐辛子を使う貴州風の辣子鶏", en: "Laziji made the Guizhou way with chili paste", "zh-cn": "使用辣椒酱的贵州风味辣子鸡" },
      },
      {
        name: { ja: "酸菜豆米", en: "Suancai doumi", "zh-cn": "酸菜豆米" },
        price: 858,
        note: { ja: "酸菜と赤いインゲン豆の炒め物", en: "Pickled greens stir-fried with red kidney beans", "zh-cn": "酸菜炒红芸豆" },
      },
    ],
  },
  "haidilao-ueno": {
    updated: "2026-09",
    source: "https://www.hotpepper.jp/strJ001275172/food/",
    items: [
      {
        name: { ja: "マーラー鍋", en: "Mala broth", "zh-cn": "麻辣锅" },
        note: { ja: "鍋のスープで最も辛い", en: "The spiciest of the broths", "zh-cn": "锅底中最辣的一款" },
      },
      {
        name: { ja: "中華トマト鍋", en: "Tomato broth", "zh-cn": "番茄锅" },
        note: { ja: "辛くない、酸味のあるスープ", en: "A tangy broth with no heat", "zh-cn": "不辣、带酸味的锅底" },
      },
      {
        name: { ja: "パイタン鍋", en: "White chicken broth", "zh-cn": "白汤锅" },
        note: { ja: "鶏ガラベースで、そのまま飲める", en: "A chicken-based broth that can be drunk as is", "zh-cn": "以鸡骨熬制，可直接饮用" },
      },
      {
        name: { ja: "カンフー麺", en: "Kung fu noodles", "zh-cn": "功夫面" },
        note: { ja: "目の前で麺を伸ばす演出付き", en: "Stretched in front of you as a performance", "zh-cn": "在客人面前表演拉面" },
      },
    ],
  },
  "loushang-chongqing-hotpot-ueno": {
    source: "https://www.hotpepper.jp/strJ003762992/food/",
    items: [
      {
        name: { ja: "九宮格", en: "Jiugongge (nine-grid) hot pot", "zh-cn": "九宫格火锅" },
        note: { ja: "牛脂の辛いスープを仕切りのある鍋で煮る", en: "Spicy beef-tallow broth in a grid-divided pot", "zh-cn": "用分格锅煮牛油辣锅底" },
      },
      {
        name: { ja: "オシドリ鍋", en: "Yuanyang (split) hot pot", "zh-cn": "鸳鸯锅" },
        note: { ja: "2種類のスープを一度に味わえる", en: "Two broths in one pot", "zh-cn": "可同时品尝两种锅底" },
      },
      {
        name: { ja: "柔らかい牛肉", en: "Tender beef", "zh-cn": "嫩牛肉" },
        note: { ja: "店主が一番に薦める具材", en: "The owner's top recommendation", "zh-cn": "店主首推的涮菜" },
      },
    ],
  },
  "shancheng-lameizi-ueno": {
    updated: "2026-07",
    source: "https://www.hotpepper.jp/strJ003893743/food/",
    items: [
      {
        name: { ja: "辣妹九宮格麻辣スープ", en: "Lamei jiugongge mala broth", "zh-cn": "辣妹九宫格麻辣锅底" },
        price: 3498,
        note: { ja: "一番人気の鍋", en: "The most popular pot", "zh-cn": "人气第一的锅底" },
      },
      {
        name: { ja: "トマトと重慶麻辣の二色スープ", en: "Tomato and Chongqing mala split broth", "zh-cn": "番茄与重庆麻辣双拼锅底" },
        price: 2926,
        note: { ja: "辛さを抑えたい人と分け合える", en: "Good for sharing with someone who wants less heat", "zh-cn": "适合与不太能吃辣的人分享" },
      },
      {
        name: { ja: "富士山牛肉", en: "Mount Fuji beef", "zh-cn": "富士山牛肉" },
        price: 1639,
        note: { ja: "牛肉を山の形に高く盛る。価格は最小の量のもの", en: "Beef piled into a mountain; price is for the smallest size", "zh-cn": "牛肉堆成山形，价格为最小份" },
      },
      {
        name: { ja: "手作りかき氷", en: "House-made shaved ice", "zh-cn": "手工刨冰" },
        note: { ja: "数量限定", en: "Limited quantity", "zh-cn": "限量供应" },
      },
    ],
  },
  "fanjie-laohuoguo-ueno": {
    updated: "2024-07",
    source: "https://www.hotpepper.jp/strJ003819005/food/",
    items: [
      {
        name: { ja: "重慶九宮格火鍋", en: "Chongqing jiugongge hot pot", "zh-cn": "重庆九宫格火锅" },
        note: { ja: "辛さを調整できる", en: "The heat can be adjusted", "zh-cn": "辣度可调" },
      },
      {
        name: { ja: "センマイ", en: "Beef omasum", "zh-cn": "毛肚" },
      },
      {
        name: { ja: "二色唐辛子漬け牛肉", en: "Beef marinated in two kinds of chili", "zh-cn": "双椒牛肉" },
      },
      {
        name: { ja: "手打ち紅糖もち", en: "Brown sugar rice cakes", "zh-cn": "手打红糖糍粑" },
        note: { ja: "火鍋の後に合う黒糖の甘味", en: "A sweet finish after hot pot", "zh-cn": "适合火锅后享用的甜点" },
      },
    ],
  },
  "panda-hotpot-ueno": {
    updated: "2023-08",
    source: "https://www.hotpepper.jp/strJ001294775/food/",
    items: [
      {
        name: { ja: "三色鍋", en: "Three-broth pot", "zh-cn": "三色锅" },
        note: { ja: "一つの鍋で3種のスープを味わう", en: "Three broths in one pot", "zh-cn": "一锅可品尝3种锅底" },
      },
      {
        name: { ja: "四川マーラースープ", en: "Sichuan mala broth", "zh-cn": "四川麻辣锅底" },
        note: { ja: "牛脂をたっぷり使う", en: "Made with plenty of beef tallow", "zh-cn": "使用大量牛油" },
      },
      {
        name: { ja: "つけダレのビュッフェ", en: "Dipping sauce buffet", "zh-cn": "蘸料自助" },
        note: { ja: "ゴマ油、パクチー、ニンニクなどを自分で合わせる", en: "Mix your own from sesame oil, cilantro, garlic and more", "zh-cn": "可自行调配芝麻油、香菜、蒜等" },
      },
    ],
  },
  "sajiao-xiaojiuguan-ueno": {
    updated: "2024-03",
    source: "https://www.hotpepper.jp/strJ001276928/food/",
    items: [
      {
        name: { ja: "ザリガニの四川風麻辣炒め煮", en: "Sichuan mala crayfish", "zh-cn": "麻辣小龙虾" },
        note: { ja: "ひりひりする辛さ", en: "Searingly hot", "zh-cn": "辣味十足" },
      },
      {
        name: { ja: "カエルの煮込み", en: "Braised frog", "zh-cn": "炖牛蛙" },
      },
      {
        name: { ja: "紙包み四川風焼き魚", en: "Sichuan grilled fish in paper", "zh-cn": "纸包烤鱼" },
      },
      {
        name: { ja: "シャカシャカ臭豆腐", en: "Shake-and-season stinky tofu", "zh-cn": "摇摇臭豆腐" },
      },
    ],
  },
  "ajibo-tetsunabeso": {
    source: "https://www.ajibo.jp/yushima.html",
    items: [
      {
        name: { ja: "酸菜白肉", en: "Suancai bairou", "zh-cn": "酸菜白肉" },
        note: { ja: "豚三枚肉と、青森の農家が漬けた発酵白菜の煮込み", en: "Pork belly stewed with fermented napa cabbage made by farmers in Aomori", "zh-cn": "五花肉炖青森农家腌制的酸白菜" },
      },
      {
        name: { ja: "紅燜羊肉", en: "Hongmen yangrou", "zh-cn": "红焖羊肉" },
        note: { ja: "ラム肉と大根の醤油炒め煮", en: "Lamb and daikon braised in soy sauce", "zh-cn": "羊肉与萝卜的酱油焖菜" },
      },
      {
        name: { ja: "清炖羊肉", en: "Qingdun yangrou", "zh-cn": "清炖羊肉" },
        note: { ja: "ラム肉と野菜の塩煮込み", en: "Lamb and vegetables in a salt-seasoned stew", "zh-cn": "羊肉与蔬菜的清炖菜" },
      },
      {
        name: { ja: "酸菜魚", en: "Suancai yu", "zh-cn": "酸菜鱼" },
        note: { ja: "白身魚と発酵高菜の煮込み", en: "White fish stewed with fermented mustard greens", "zh-cn": "白身鱼炖酸菜" },
      },
    ],
  },
  "sanyang-kaitai-ueno": {
    updated: "2022-05",
    source: "https://www.hotpepper.jp/strJ001292991/food/",
    items: [
      {
        name: { ja: "羊肉爐", en: "Yangrou lu", "zh-cn": "羊肉炉" },
        note: { ja: "骨付き羊肉と漢方スープの、台湾発祥の薬膳鍋", en: "A Taiwanese hot pot of bone-in mutton in a medicinal broth", "zh-cn": "源自台湾的药膳锅，带骨羊肉配中药汤底" },
      },
      {
        name: { ja: "薬膳火鍋・しゃぶしゃぶ食べ放題", en: "All-you-can-eat medicinal hot pot and shabu-shabu", "zh-cn": "药膳火锅・涮锅自助" },
        note: { ja: "9種類から3種のスープを選ぶコースがある", en: "One course lets you pick three broths out of nine", "zh-cn": "有可从9种锅底中选3种的套餐" },
      },
      {
        name: { ja: "よだれ鶏", en: "Mouth-watering chicken", "zh-cn": "口水鸡" },
      },
    ],
  },
  "long-yan-ge-iriya": {
    updated: "2019-11",
    source: "https://www.hotpepper.jp/strJ001195309/food/",
    items: [
      {
        name: { ja: "四川麻婆豆腐", en: "Sichuan mapo tofu", "zh-cn": "四川麻婆豆腐" },
        note: { ja: "特製ソースを使う人気の一品", en: "A popular dish made with the house sauce", "zh-cn": "使用特制酱料的人气菜" },
      },
      {
        name: { ja: "白身魚の唐辛子煮込み", en: "White fish stewed with chilies", "zh-cn": "水煮鱼片" },
      },
      {
        name: { ja: "ナスの唐揚げ塩胡椒炒め", en: "Fried eggplant with salt, pepper and chili", "zh-cn": "椒盐茄子" },
      },
      {
        name: { ja: "江西料理", en: "Jiangxi dishes", "zh-cn": "江西菜" },
        note: { ja: "日本語の説明がない別紙の品書きにある。スープなど予約が必要なものもある", en: "Listed on a separate Chinese-only menu; some, such as the soups, must be ordered ahead", "zh-cn": "列在仅有中文的单页菜单上，汤类等部分菜品需提前预订" },
      },
    ],
  },
  "niu-mo-wang-ueno": {
    updated: "2026-01",
    source: "https://www.hotpepper.jp/strJ003450868/food/",
    items: [
      {
        name: { ja: "牛魔王牛肉ラーメン", en: "Niu Mo Wang beef noodles", "zh-cn": "牛魔王牛肉面" },
        price: 1200,
        note: { ja: "注文後に打つ麺と、18種の調味料で煮込む牛肉", en: "Noodles made to order with beef stewed in 18 seasonings", "zh-cn": "点单后现做面条，牛肉用18种调料炖煮" },
      },
      {
        name: { ja: "大盤鶏(ダーパンジー)", en: "Dapanji (big plate chicken)", "zh-cn": "大盘鸡" },
        price: 2980,
        note: { ja: "鶏肉とじゃがいもの煮込み。辛さを調整できる", en: "Chicken stewed with potatoes; the heat can be adjusted", "zh-cn": "鸡肉炖土豆，辣度可调" },
      },
      {
        name: { ja: "北京式チャンポン麺と炒飯のセット", en: "Beijing-style champon noodles with fried rice", "zh-cn": "北京式什锦汤面配炒饭套餐" },
        price: 1200,
      },
    ],
  },
  "beijing-kaoyadian-ueno": {
    updated: "2026-04",
    source: "https://www.hotpepper.jp/strJ003411635/food/",
    items: [
      {
        name: { ja: "特産北京ダック(半羽)", en: "Specialty Peking duck (half)", "zh-cn": "特产北京烤鸭（半只）" },
        price: 7700,
        note: { ja: "数量限定。注文後に焼くため約35分かかる", en: "Limited quantity; roasted to order in about 35 minutes", "zh-cn": "限量供应，点单后现烤，约需35分钟" },
      },
      {
        name: { ja: "特産北京ダック(1羽)", en: "Specialty Peking duck (whole)", "zh-cn": "特产北京烤鸭（1只）" },
        price: 14300,
      },
      {
        name: { ja: "約120種の食べ放題(120分)", en: "All-you-can-eat menu of about 120 dishes (120 min)", "zh-cn": "约120种菜自助畅吃（120分钟）" },
        price: 5148,
        note: { ja: "窯焼き北京ダックも対象", en: "Includes oven-roasted Peking duck", "zh-cn": "窑烤北京烤鸭也在其中" },
      },
    ],
  },
  "xi-yang-men-okachimachi-honten": {
    updated: "2021-05",
    source: "https://www.hotpepper.jp/strJ001135897/food/",
    items: [
      {
        name: { ja: "羊の脚の丸焼き", en: "Whole roasted leg of lamb", "zh-cn": "烤羊腿" },
        note: { ja: "炭火で焼き、目の前で切り分ける名物", en: "The signature: charcoal-roasted and carved in front of you", "zh-cn": "招牌菜，炭火烤制后当面切分" },
      },
      {
        name: { ja: "羊肉のクミン炒め", en: "Cumin lamb stir-fry", "zh-cn": "孜然羊肉" },
      },
      {
        name: { ja: "カエルの四川風乾鍋", en: "Sichuan dry-pot frog", "zh-cn": "四川干锅牛蛙" },
      },
    ],
  },
}
