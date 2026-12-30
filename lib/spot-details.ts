// 施設ページに載せる施設の紹介文と見どころ。利用案内(時間・料金等)は lib/visitor-info.ts に置く。
// 各施設・管理者の公式サイトで確認した内容。更新時はsourcesを見て直し、SPOT_DETAILS_CHECKED_ATも改める
import type { Texts } from "@/lib/i18n"

export const SPOT_DETAILS_CHECKED_AT = "2026-12-31"

export interface SpotDetails {
  overview: Texts
  highlights: { title: Texts; text: Texts }[]
  sources: string[]
}

export const SPOT_DETAILS: Record<string, SpotDetails> = {
  "ueno-park": {
    overview: {
      ja: "1873年(明治6年)の太政官布達で定められた、都内で最初の公園の一つ。江戸時代から続く桜の名所で、寛永寺を開いた天海が山内に桜を植えたのが始まりとされる。約54ヘクタールの園内に、美術館や博物館、動物園、不忍池が集まる。",
      en: "One of Tokyo's first public parks, designated in 1873. It has been known for cherry blossoms since the Edo period, when Tenkai, the founder of Kan'ei-ji Temple, had cherry trees planted across the hill. The park covers about 54 hectares and brings together museums, a zoo and Shinobazu Pond.",
      "zh-cn": "1873年（明治6年）依政府布告设立，是东京最早的公园之一。自江户时代起便是赏樱胜地，据说始于宽永寺的创建者天海在山内种植樱树。约54公顷的园区内汇集了美术馆、博物馆、动物园和不忍池。",
    },
    highlights: [
      {
        title: { ja: "約650本の桜", en: "About 650 cherry trees", "zh-cn": "约650棵樱树" },
        text: {
          ja: "春は桜並木が花見客でにぎわう。古墳時代の前方後円墳「摺鉢山」は、秋の紅葉も見どころ。",
          en: "The avenues fill with blossom viewers in spring. Suribachiyama, a keyhole-shaped burial mound from the Kofun period, is known for its autumn leaves.",
          "zh-cn": "春季樱花大道赏花游客络绎不绝。古坟时代的前方后圆坟“摺钵山”秋季红叶也值得一看。",
        },
      },
      {
        title: { ja: "不忍池", en: "Shinobazu Pond", "zh-cn": "不忍池" },
        text: {
          ja: "蓮池、ボート池、鵜の池からなる。7〜8月はハスの花が一面に咲き、冬はシベリアなどから渡ってきたカモが見られる。",
          en: "It is divided into a lotus pond, a boating pond and a cormorant pond. Lotus flowers cover the water in July and August, and ducks arrive from Siberia and elsewhere in winter.",
          "zh-cn": "由莲池、游船池和鹈池组成。7～8月荷花盛开，冬季可看到从西伯利亚等地飞来的野鸭。",
        },
      },
      {
        title: { ja: "旧寛永寺五重塔", en: "Five-Storied Pagoda of the former Kan'ei-ji", "zh-cn": "旧宽永寺五重塔" },
        text: {
          ja: "国の重要文化財。2026年10月7日から周遊ルートの入口が上野東照宮の参道側に変わり、動物園の入園料なしで近くから見られる。開放は動物園の開園日・開園時間に準じる。",
          en: "An Important Cultural Property. Since October 7, 2026, the path around it has been entered from the Ueno Toshogu approach, so you can see it up close without paying zoo admission. It is open on the zoo's opening days and hours.",
          "zh-cn": "国家重要文化财。自2026年10月7日起，环绕步道入口改至上野东照宫参道一侧，无需购买动物园门票即可近距离参观。开放日期和时间与动物园一致。",
        },
      },
    ],
    sources: [
      "https://www.kensetsu.metro.tokyo.lg.jp/documents/d/kensetsu/080326kbetsumpueno",
      "https://www.tokyo-zoo.net/ueno/news/13455/index.html",
    ],
  },
  tobikan: {
    overview: {
      ja: "1926年に「東京府美術館」として開館した、日本初の公立美術館。北九州の実業家・佐藤慶太郎が寄付した100万円をもとに建てられた。海外の名品を紹介する特別展のほか、美術団体の公募展やグループ展が年間を通して開かれる。",
      en: "Japan's first public art museum, opened in 1926 as the Tokyo Prefectural Art Museum with a one-million-yen donation from the Kitakyushu businessman Keitaro Sato. It hosts special exhibitions of masterpieces from abroad, along with art-society and group shows throughout the year.",
      "zh-cn": "1926年以“东京府美术馆”之名开馆，是日本首座公立美术馆，由北九州实业家佐藤庆太郎捐资100万日元建成。除介绍海外名作的特别展外，全年还举办美术团体公募展和联展。",
    },
    highlights: [
      {
        title: { ja: "前川國男の建築", en: "Architecture by Kunio Maekawa", "zh-cn": "前川国男的建筑" },
        text: {
          ja: "れんが色のタイルが印象的な現在の建物は1975年の開館。ル・コルビュジエに学んだ前川國男の設計で、地下に主な入口を置き、公園の緑になじむ造りになっている。",
          en: "The current building with its brick-colored tiles opened in 1975. Designed by Kunio Maekawa, who trained under Le Corbusier, it places the main entrance below ground to blend in with the park.",
          "zh-cn": "以砖红色瓷砖为特色的现馆于1975年开馆，由师从勒·柯布西耶的前川国男设计。主入口设在地下，与公园绿意相融。",
        },
      },
      {
        title: { ja: "佐藤慶太郎記念 アートラウンジ", en: "Sato Keitaro Memorial Art Lounge", "zh-cn": "佐藤庆太郎纪念艺术休息室" },
        text: {
          ja: "中央棟1階にある46席の無料休憩スペース。北欧デザインの椅子に座り、公園の緑を眺めながら過ごせる。館の歴史を伝える資料もある。",
          en: "A free 46-seat lounge on the first floor of the central wing, with Scandinavian chairs, views of the park and displays on the museum's history.",
          "zh-cn": "位于中央栋1层的免费休息空间，共46席。可坐在北欧设计座椅上欣赏公园绿意，并设有介绍馆史的资料。",
        },
      },
    ],
    sources: [
      "https://www.tobikan.jp/90th/chronicle.html",
      "https://www.tobikan.jp/guide/artlounge.html",
      "https://www.tobikan.jp/guide/index.html",
    ],
  },
  tnm: {
    overview: {
      ja: "1872年(明治5年)に湯島聖堂で開かれた博覧会を始まりとする博物館。1882年に上野公園へ移った。日本美術の本館、アジア各地の美術を集めた東洋館、特別展と考古の平成館など、6つの展示館が敷地内外に並ぶ。",
      en: "The museum traces its origins to an exhibition held at Yushima Seido in 1872 and moved to Ueno Park in 1882. Its six exhibition buildings include the Honkan for Japanese art, the Toyokan for art from across Asia, and the Heiseikan for special exhibitions and archaeology.",
      "zh-cn": "起源于1872年（明治5年）在汤岛圣堂举办的博览会，1882年迁至上野公园。设有展示日本美术的本馆、汇集亚洲各地美术的东洋馆、举办特别展和考古展的平成馆等6座展馆。",
    },
    highlights: [
      {
        title: { ja: "本館", en: "Honkan (Japanese Gallery)", "zh-cn": "本馆" },
        text: {
          ja: "渡辺仁の設計で1938年に開館した重要文化財。コンクリート建築に瓦屋根をのせた「帝冠様式」の代表作で、日本の美術、工芸、歴史資料を展示する。",
          en: "An Important Cultural Property designed by Jin Watanabe and opened in 1938. With a tiled roof on a concrete structure, it is a leading example of the Imperial Crown style. It displays Japanese art, crafts and historical materials.",
          "zh-cn": "由渡边仁设计、1938年开馆的重要文化财。在混凝土建筑上覆以瓦顶，是“帝冠样式”的代表作，展示日本美术、工艺和历史资料。",
        },
      },
      {
        title: { ja: "法隆寺宝物館", en: "Gallery of Horyuji Treasures", "zh-cn": "法隆寺宝物馆" },
        text: {
          ja: "法隆寺献納宝物を保存・展示する。1999年に開館した現在の建物は谷口吉生の設計で、人工池に面した明るい外観と静かな展示室の対比が美しい。",
          en: "It preserves and displays treasures donated by Horyu-ji Temple. The current building, designed by Yoshio Taniguchi and opened in 1999, contrasts a bright exterior facing a pool with hushed galleries.",
          "zh-cn": "保存并展示法隆寺献纳宝物。现馆由谷口吉生设计，1999年开馆，面向人工水池的明亮外观与静谧展厅形成鲜明对比。",
        },
      },
      {
        title: { ja: "東洋館・表慶館・黒田記念館", en: "Toyokan, Hyokeikan and Kuroda Memorial Hall", "zh-cn": "东洋馆・表庆馆・黑田纪念馆" },
        text: {
          ja: "東洋館は中国や朝鮮半島からエジプトまでの美術と考古遺物を扱う。1909年開館の表慶館はドーム屋根の洋風建築で、特別展やイベントのときだけ開く。黒田記念館では洋画家・黒田清輝の作品を無料で見られる。",
          en: "The Toyokan covers art and archaeology from China and Korea to Egypt. The domed, Western-style Hyokeikan, opened in 1909, is open only for special exhibitions and events. The Kuroda Memorial Hall shows works by the painter Seiki Kuroda free of charge.",
          "zh-cn": "东洋馆展示从中国、朝鲜半岛到埃及的美术与考古文物。1909年开馆的表庆馆是带穹顶的西式建筑，仅在特别展和活动期间开放。黑田纪念馆可免费欣赏西洋画家黑田清辉的作品。",
        },
      },
    ],
    sources: [
      "https://www.tnm.jp/modules/r_free_page/index.php?id=143",
      "https://www.tnm.jp/modules/r_free_page/index.php?id=115",
      "https://www.tnm.jp/modules/r_free_page/index.php?id=119",
    ],
  },
  kahaku: {
    overview: {
      ja: "日本の自然と科学技術、地球と生命の歴史を実物の標本や資料で紹介する国立の博物館。常設展は「日本館」と「地球館」に分かれ、恐竜の骨格から日本列島の成り立ち、近代の科学技術までを一度に見て回れる。",
      en: "A national museum that uses real specimens and artifacts to present Japan's nature and technology and the history of the Earth and life. The permanent exhibitions are split between the Japan Gallery and the Global Gallery, covering everything from dinosaur skeletons to the formation of the Japanese islands and modern technology.",
      "zh-cn": "以实物标本和资料介绍日本自然与科学技术、地球与生命历史的国立博物馆。常设展分为“日本馆”和“地球馆”，从恐龙骨骼、日本列岛的形成到近代科学技术，可一次看遍。",
    },
    highlights: [
      {
        title: { ja: "日本館", en: "Japan Gallery", "zh-cn": "日本馆" },
        text: {
          ja: "日本列島の生い立ちや日本人と自然の関わりがテーマで、3階ではフタバスズキリュウを紹介する。ネオルネサンス様式の建物は、中央ホールの白いドームとステンドグラスも見もの。",
          en: "It focuses on how the Japanese islands formed and how people have lived with nature, with Futabasaurus featured on the third floor. In the Neo-Renaissance building, look up at the white dome and stained glass of the central hall.",
          "zh-cn": "以日本列岛的形成及日本人与自然的关系为主题，3层介绍双叶铃木龙。建筑为新文艺复兴样式，中央大厅的白色穹顶与彩色玻璃同样值得欣赏。",
        },
      },
      {
        title: { ja: "地球館", en: "Global Gallery", "zh-cn": "地球馆" },
        text: {
          ja: "地下1階の恐竜、1階の多様な生きもの、3階の「大地を駆ける生命」など、地下3階から地上3階まで展示が続く。屋上にはハーブガーデンとスカイデッキがある。",
          en: "Exhibits run from the third basement level to the third floor, including dinosaurs on B1F, the diversity of life on 1F and animals of the land on 3F. The rooftop has a herb garden and a sky deck.",
          "zh-cn": "从地下3层到地上3层均有展览，包括地下1层的恐龙、1层的多样生物、3层的“驰骋大地的生命”等。屋顶设有香草园和天空平台。",
        },
      },
      {
        title: { ja: "シアター36○", en: "Theater 36○", "zh-cn": "360度剧场" },
        text: {
          ja: "日本館地下1階にある、球体の内側全体に映像が広がるシアター。同じ階ではフーコーの振り子も見られる。",
          en: "A theater on B1F of the Japan Gallery where images fill the entire inside of a sphere. A Foucault pendulum is on the same floor.",
          "zh-cn": "位于日本馆地下1层，影像布满整个球体内壁的剧场。同层还可看到傅科摆。",
        },
      },
    ],
    sources: [
      "https://www.kahaku.go.jp/riyou/kannai-guide/floormap.html",
      "https://www.kahaku.go.jp/riyou/kannai-guide/index.html",
    ],
  },
  "ueno-zoo": {
    overview: {
      ja: "1882年(明治15年)に開園した、日本で最初の動物園。約250種3,000点の動物を飼育する。上野公園の丘にある東園と、不忍池の北側に広がる西園に分かれている。",
      en: "Japan's first zoo, opened in 1882, is home to about 3,000 animals of some 250 species. It is divided into the East Garden on the Ueno hill and the West Garden on the north side of Shinobazu Pond.",
      "zh-cn": "1882年（明治15年）开园，是日本最早的动物园，饲养约250种、3,000只动物。分为位于上野公园丘陵上的东园和不忍池北侧的西园。",
    },
    highlights: [
      {
        title: { ja: "東園", en: "East Garden", "zh-cn": "东园" },
        text: {
          ja: "大きな木々に囲まれた区域に、「ゴリラ・トラのすむ森」「ゾウのすむ森」「クマたちの丘」「ホッキョクグマとアザラシの海」などが並ぶ。",
          en: "Set among tall trees, it includes the Gorilla and Tiger forests, the Elephant forest, Bear Hill and an area for polar bears and seals.",
          "zh-cn": "在巨树环绕的区域内，设有“大猩猩与老虎的森林”“大象的森林”“熊之丘”“北极熊与海豹之海”等。",
        },
      },
      {
        title: { ja: "西園", en: "West Garden", "zh-cn": "西园" },
        text: {
          ja: "キリン、カバ、サイ、アイアイなどのほか、両生爬虫類館や子ども動物園がある。不忍池の景色も楽しめる。",
          en: "Giraffes, hippos, rhinos and aye-ayes live here, alongside the Vivarium for reptiles and amphibians and a children's zoo. It also has views of Shinobazu Pond.",
          "zh-cn": "可看到长颈鹿、河马、犀牛、指猴等，还有两栖爬行动物馆和儿童动物园，并可欣赏不忍池景色。",
        },
      },
      {
        title: { ja: "ジャイアントパンダはいない", en: "No giant pandas at present", "zh-cn": "目前没有大熊猫" },
        text: {
          ja: "双子のシャオシャオとレイレイは2026年1月に中国へ返還された。現在、園内でパンダは見られない。",
          en: "The twins Xiao Xiao and Lei Lei were returned to China in January 2026, so there are currently no pandas to see at the zoo.",
          "zh-cn": "双胞胎晓晓和蕾蕾已于2026年1月返还中国，目前园内看不到大熊猫。",
        },
      },
    ],
    sources: [
      "https://www.tokyo-zoo.net/ueno/about/index.html",
      "https://www.metro.tokyo.lg.jp/information/press/2025/12/2025121510",
    ],
  },
  nmwa: {
    overview: {
      ja: "フランス政府から寄贈返還された松方コレクションをもとに、1959年に開館した美術館。西洋美術全般を対象とする唯一の国立美術館で、ルネサンス以降20世紀初頭までの作品とロダンの彫刻を常設展で紹介する。",
      en: "Opened in 1959 around the Matsukata Collection, which was donated and returned by the French government. It is Japan's only national museum devoted to Western art as a whole, and its permanent collection spans the Renaissance to the early 20th century, along with sculptures by Rodin.",
      "zh-cn": "以法国政府捐赠归还的松方藏品为基础，于1959年开馆，是唯一一座以西方美术整体为对象的国立美术馆。常设展介绍文艺复兴至20世纪初的作品以及罗丹的雕塑。",
    },
    highlights: [
      {
        title: { ja: "世界遺産の本館", en: "World Heritage main building", "zh-cn": "世界遗产本馆" },
        text: {
          ja: "ル・コルビュジエの設計で、2016年に「ル・コルビュジエの建築作品」の構成資産として世界文化遺産に登録された。国の重要文化財でもある。",
          en: "Designed by Le Corbusier, it was inscribed as a World Heritage site in 2016 as part of \"The Architectural Work of Le Corbusier\". It is also an Important Cultural Property of Japan.",
          "zh-cn": "由勒·柯布西耶设计，2016年作为“勒·柯布西耶的建筑作品”的组成部分列入世界文化遗产，同时也是日本重要文化财。",
        },
      },
      {
        title: { ja: "前庭のロダン", en: "Rodin in the forecourt", "zh-cn": "前庭的罗丹雕塑" },
        text: {
          ja: "《地獄の門》《考える人》《カレーの市民》が並ぶ。2022年のリニューアルで、彫刻の位置や床の目地が開館当初に近い姿に戻された。",
          en: "The Gates of Hell, The Thinker and The Burghers of Calais stand here. A 2022 renovation returned the sculptures and paving lines close to their original layout.",
          "zh-cn": "陈列着《地狱之门》《思想者》《加莱义民》。2022年翻新后，雕塑位置和地面接缝恢复到接近开馆时的样貌。",
        },
      },
      {
        title: { ja: "新館と中庭", en: "New Wing and courtyard", "zh-cn": "新馆与中庭" },
        text: {
          ja: "1979年に前川國男建築設計事務所の設計で増築された。本館と一緒にケヤキやイチョウを囲み、緑の深い中庭を作っている。",
          en: "Added in 1979 to a design by Kunio Maekawa's office, it wraps around zelkova and ginkgo trees with the main building to form a leafy courtyard.",
          "zh-cn": "1979年由前川国男建筑设计事务所设计增建，与本馆一同环抱榉树和银杏，形成绿意盎然的中庭。",
        },
      },
    ],
    sources: ["https://www.nmwa.go.jp/jp/about/", "https://www.nmwa.go.jp/jp/about/building.html"],
  },
  "ueno-mori": {
    overview: {
      ja: "1972年に開館した、日本美術協会が運営する私立美術館。常設展はなく、海外の名画を集めた展覧会から現代美術、公募展まで、時期ごとに違う企画を開いている。JR上野駅の公園口から徒歩3分と近い。",
      en: "A private museum opened in 1972 and run by the Japan Art Association. It has no permanent exhibition; the program changes through the year, from masterpieces from overseas to contemporary art and open-call shows. It is only 3 minutes on foot from the Park Exit of JR Ueno Station.",
      "zh-cn": "1972年开馆，由日本美术协会运营的私立美术馆。不设常设展，不同时期举办海外名画展、现代美术展、公募展等各类企划。距JR上野站公园口仅步行3分钟。",
    },
    highlights: [
      {
        title: { ja: "VOCA展", en: "VOCA Exhibition", "zh-cn": "VOCA展" },
        text: {
          ja: "全国の美術館学芸員や研究者らの推薦で選ばれた、若手作家の平面作品を紹介する現代美術展。2026年は3月に開かれた。",
          en: "A contemporary art exhibition of two-dimensional works by young artists nominated by curators and researchers across Japan. The 2026 edition was held in March.",
          "zh-cn": "介绍由日本各地美术馆策展人、研究者等推荐的年轻艺术家平面作品的现代美术展。2026年于3月举办。",
        },
      },
      {
        title: { ja: "公募展", en: "Open-call exhibitions", "zh-cn": "公募展" },
        text: {
          ja: "「上野の森美術館大賞展」や「日本の自然を描く展」など、一般から作品を募る展覧会も続けている。",
          en: "It also runs exhibitions open to public submissions, such as the Ueno Royal Museum Grand Prize Exhibition and a show of works depicting nature in Japan.",
          "zh-cn": "还持续举办“上野之森美术馆大奖展”“描绘日本自然展”等面向公众征集作品的展览。",
        },
      },
    ],
    sources: ["https://www.ueno-mori.org/about/", "https://www.ueno-mori.org/exhibitions/voca/", "https://www.artagenda.jp/museum/detail/24"],
  },
  geidai: {
    overview: {
      ja: "東京藝術大学の大学美術館。前身の東京美術学校が1887年に設置される前から集めてきた芸術資料は、3万件余りに及ぶ。1998年に現在の大学美術館となり、所蔵品の公開や企画展、学生の作品発表の場になっている。",
      en: "The museum of Tokyo University of the Arts. Its collection of more than 30,000 items was begun even before the Tokyo Fine Arts School, the university's predecessor, was established in 1887. It took its present form in 1998 and hosts collection displays, special exhibitions and student shows.",
      "zh-cn": "东京艺术大学的大学美术馆。其前身东京美术学校于1887年设立之前便已开始收集艺术资料，现有藏品3万余件。1998年成为现在的大学美术馆，用于公开藏品、举办企划展及学生作品展。",
    },
    highlights: [
      {
        title: { ja: "会期中だけ開く美術館", en: "Open only during exhibitions", "zh-cn": "仅在展期开放" },
        text: {
          ja: "常設展はなく、展覧会の会期以外は閉まっている。開館時間や料金も展覧会ごとに違うため、開催中の展示を確かめてから訪れたい。",
          en: "There is no permanent exhibition and the museum closes between shows. Hours and admission vary, so check what is on before visiting.",
          "zh-cn": "不设常设展，非展览期间闭馆。开放时间和票价因展览而异，建议先确认正在举办的展览。",
        },
      },
      {
        title: { ja: "卒業・修了作品展", en: "Graduation works exhibition", "zh-cn": "毕业作品展" },
        text: {
          ja: "毎年冬に開かれ、学生生活の集大成となる作品が大学構内や東京都美術館にも並ぶ。2027年は1月28日から2月2日まで(2月1日は休館)。",
          en: "Held every winter, with students' culminating works also shown around campus and at the Tokyo Metropolitan Art Museum. In 2027 it runs from January 28 to February 2 (closed February 1).",
          "zh-cn": "每年冬季举办，学生的集大成之作还会陈列于校园内和东京都美术馆。2027年展期为1月28日至2月2日（2月1日休馆）。",
        },
      },
    ],
    sources: ["https://museum.geidai.ac.jp/concept/", "https://museum.geidai.ac.jp/exhibit/2027/01/sotsuten26.html"],
  },
  "shitamachi-museum": {
    overview: {
      ja: "不忍池のほとりにある、下町の暮らしと文化を伝える台東区立の博物館。町並みの再現展示と、上野・浅草を中心とした下町の歴史をたどる常設展示、企画展で構成される。",
      en: "A Taito City museum beside Shinobazu Pond that conveys everyday life and culture in Tokyo's old downtown. It combines a recreated streetscape, a permanent exhibition on the history of the Ueno and Asakusa area, and special exhibitions.",
      "zh-cn": "位于不忍池畔、介绍下町生活与文化的台东区立博物馆。由街区再现展示、梳理上野和浅草一带下町历史的常设展以及企划展组成。",
    },
    highlights: [
      {
        title: { ja: "原寸大の昭和の町並み", en: "Life-size Showa-era streetscape", "zh-cn": "原尺寸昭和街景" },
        text: {
          ja: "1階では、昭和30年代の台東区坂本(現在の根岸三丁目)にあった長屋を原寸大で再現。建物の中に入り、生活道具に触れながら当時の暮らしを体感できる。正月飾りや雛飾りなど、季節の展示も変わる。",
          en: "The first floor recreates, at full scale, row houses that stood in Sakamoto (now Negishi 3-chome) around 1955–1964. You can step inside and handle household items, and the seasonal decorations change through the year.",
          "zh-cn": "1层以原尺寸再现了昭和30年代台东区坂本（现根岸三丁目）的长屋。可走进屋内触摸生活用具，体验当时的生活。新年装饰、女儿节人偶等季节陈设也会更换。",
        },
      },
      {
        title: { ja: "常設展示", en: "Permanent exhibition", "zh-cn": "常设展" },
        text: {
          ja: "日本で最初に駅に置かれた公衆電話「自働電話」、浅草凌雲閣の模型、昭和30年代の白黒テレビや冷蔵庫などを展示する。",
          en: "Exhibits include the \"automatic telephone\", the early public phone first installed at Ueno and Shimbashi stations, a model of the Asakusa Ryounkaku tower, and a black-and-white TV and refrigerator from around 1960.",
          "zh-cn": "展出最早设于上野站和新桥站的公用电话“自働电话”、浅草凌云阁模型，以及昭和30年代的黑白电视机和冰箱等。",
        },
      },
    ],
    sources: [
      "https://www.taitogeibun.net/shitamachi/tenji/",
      "https://www.taitogeibun.net/shitamachi/tenji/permanent_exhibition/",
    ],
  },
  "t-bunka": {
    overview: {
      ja: "東京都が開都500年事業として建設し、1961年に開館した音楽ホール。オペラやバレエを上演する大ホール(2,303席)と、室内楽向けの小ホール(649席)を持ち、響きの良さで世界に知られる。現在は改修工事のため休館している。",
      en: "A concert hall built by the Tokyo Metropolitan Government to mark the city's 500th anniversary and opened in 1961. The Main Hall (2,303 seats) stages opera and ballet, the Recital Hall (649 seats) hosts chamber music, and the acoustics are internationally renowned. It is currently closed for renovation.",
      "zh-cn": "东京都作为开都500年纪念事业建设、1961年开馆的音乐厅。设有上演歌剧和芭蕾的大厅（2,303席）与适合室内乐的小厅（649席），以出色音响闻名世界。目前因改建工程休馆。",
    },
    highlights: [
      {
        title: { ja: "前川國男のモダニズム建築", en: "Kunio Maekawa's modernist landmark", "zh-cn": "前川国男的现代主义建筑" },
        text: {
          ja: "向かいの国立西洋美術館を設計した師、ル・コルビュジエに敬意を払い、軒の高さをそろえている。休館中も外観は見られる。",
          en: "Maekawa aligned the eaves with the National Museum of Western Art across the way, a tribute to its architect and his teacher, Le Corbusier. The exterior can still be seen during the closure.",
          "zh-cn": "为向设计了对面国立西洋美术馆的恩师勒·柯布西耶致敬，屋檐高度与其保持一致。休馆期间仍可欣赏外观。",
        },
      },
    ],
    sources: ["https://www.t-bunka.jp/about/venue.html", "https://www.t-bunka.jp/gallery/"],
  },
  "kodomo-library": {
    overview: {
      ja: "国内外の児童書と関連資料を集めた、国立の児童書専門図書館。子どもから大人まで誰でも無料で利用できる。1906年に帝国図書館として建てられた「レンガ棟」と、2015年に完成した「アーチ棟」からなる。",
      en: "A national library specializing in children's books from Japan and abroad, free and open to everyone from children to adults. It consists of the Brick Building, built in 1906 as the Imperial Library, and the Arch Building, completed in 2015.",
      "zh-cn": "收集日本国内外儿童图书及相关资料的国立儿童图书专门图书馆，从孩子到成人均可免费使用。由1906年作为帝国图书馆建成的“红砖楼”和2015年竣工的“拱形楼”组成。",
    },
    highlights: [
      {
        title: { ja: "明治の洋風建築", en: "Meiji-era Western architecture", "zh-cn": "明治时期西式建筑" },
        text: {
          ja: "レンガ棟は明治期を代表するルネサンス様式の建物。創建時の姿に配慮して外観と内装を復元し、免震工事を施したうえで今も図書館として使われている。",
          en: "The Brick Building is a prime example of Meiji-era Renaissance style. Its exterior and interior were restored with care for the original design and seismically isolated, and it still serves as a library.",
          "zh-cn": "红砖楼是明治时期文艺复兴样式的代表性建筑。外观和内饰参照创建时的样貌复原，并进行了隔震改造，至今仍作为图书馆使用。",
        },
      },
      {
        title: { ja: "子どものへやと児童書ギャラリー", en: "Children's Library and Children's Literature Gallery", "zh-cn": "儿童阅览室与儿童图书展廊" },
        text: {
          ja: "「子どものへや」には国内外の絵本や読み物が並ぶ。「児童書ギャラリー」では、明治から現代までの日本の子どもの本の歩みをたどれる。",
          en: "The Children's Library offers picture books and stories from Japan and abroad, while the gallery traces the history of Japanese children's books from the Meiji era to today.",
          "zh-cn": "儿童阅览室备有日本国内外的绘本和读物；展廊则梳理从明治时期到现代的日本儿童图书历程。",
        },
      },
      {
        title: { ja: "本のミュージアム", en: "Museum of Children's Books", "zh-cn": "图书博物馆" },
        text: {
          ja: "レンガ棟3階の展示室。子どもの本をテーマにした展示会を無料で開いている。",
          en: "This gallery on the third floor of the Brick Building holds free exhibitions on children's books.",
          "zh-cn": "位于红砖楼3层的展厅，免费举办以儿童图书为主题的展览。",
        },
      },
    ],
    sources: [
      "https://www.kodomo.go.jp/about/building/history.html",
      "https://www.kodomo.go.jp/use/room/index.html",
      "https://www.ktr.mlit.go.jp/eizen/shihon/eizen_shihon00000083.html",
    ],
  },
  sougakudou: {
    overview: {
      ja: "東京藝術大学音楽学部の前身、東京音楽学校の校舎として1890年(明治23年)に建てられた。日本最古の洋式音楽ホールを備え、国の重要文化財に指定されている。1987年に現在地へ移築・復原され、建物を見学できる。",
      en: "Built in 1890 as the schoolhouse of the Tokyo Music School, the forerunner of the music faculty of Tokyo University of the Arts. It contains Japan's oldest Western-style concert hall and is an Important Cultural Property. It was moved to its present site and restored in 1987, and is open to visitors.",
      "zh-cn": "1890年（明治23年）作为东京艺术大学音乐学部前身——东京音乐学校的校舍建成。拥有日本最古老的西式音乐厅，被指定为国家重要文化财。1987年迁至现址并复原，可入内参观。",
    },
    highlights: [
      {
        title: { ja: "2階の音楽ホール", en: "Second-floor concert hall", "zh-cn": "2层音乐厅" },
        text: {
          ja: "瀧廉太郎がピアノを弾き、山田耕筰が歌曲を歌い、三浦環が日本人による初のオペラ公演でデビューした舞台。定員は310席。",
          en: "Rentaro Taki played the piano and Kosaku Yamada sang on this stage, and Tamaki Miura made her debut here in the first opera performed by Japanese singers. It seats 310.",
          "zh-cn": "泷廉太郎曾在此弹奏钢琴，山田耕筰曾在此演唱歌曲，三浦环也在日本人首次歌剧演出中于此登台首演。共310席。",
        },
      },
      {
        title: { ja: "日本最古のコンサート用パイプオルガン", en: "Japan's oldest concert pipe organ", "zh-cn": "日本最古老的音乐会用管风琴" },
        text: {
          ja: "1920年に徳川頼貞がイギリスから購入し、1928年に東京音楽学校へ寄贈した。1,379本のパイプを持ち、珍しい空気式の機構で今も音を響かせる。",
          en: "Yorisada Tokugawa bought it from Britain in 1920 and donated it to the school in 1928. It has 1,379 pipes and a now-rare pneumatic action, and is still played today.",
          "zh-cn": "1920年由德川赖贞自英国购入，1928年捐赠给东京音乐学校。拥有1,379根音管，采用如今罕见的气动式机构，至今仍可演奏。",
        },
      },
    ],
    sources: [
      "https://www.taitogeibun.net/sougakudou/rekishi/",
      "https://www.taitogeibun.net/sougakudou/rekishi/pipe_organ/",
    ],
  },
  bentendo: {
    overview: {
      ja: "江戸初期の寛永年間に、寛永寺を開いた天海が建立したお堂。不忍池を琵琶湖に、池の島を竹生島に見立て、宝厳寺にならって造られた。1945年の空襲で焼失し、現在のお堂は1958年に復興した。",
      en: "A temple hall founded in the early Edo period by Tenkai, who established Kan'ei-ji. Shinobazu Pond was likened to Lake Biwa and its island to Chikubushima, with the hall modeled on Hogon-ji Temple there. It burned down in the 1945 air raids and was rebuilt in 1958.",
      "zh-cn": "江户初期宽永年间由宽永寺开山天海建立。以不忍池比拟琵琶湖、以池中小岛比拟竹生岛，仿照宝严寺而建。1945年空袭中烧毁，现存殿堂于1958年重建。",
    },
    highlights: [
      {
        title: { ja: "八本の腕を持つ辯才天", en: "Eight-armed Benzaiten", "zh-cn": "八臂辩才天" },
        text: {
          ja: "本尊は、音楽と芸能の守り神で金運のご利益でも知られる八臂辯才天。ご開帳は年に1日、9月の「巳成金大祭」の日だけ。",
          en: "The principal image is an eight-armed Benzaiten, guardian of music and the performing arts, who is also associated with financial fortune. It is shown to the public only one day a year, at the Minarukane festival in September.",
          "zh-cn": "本尊为八臂辩才天，是音乐与技艺的守护神，也以保佑财运闻名。每年仅在9月“巳成金大祭”当天开帐一日。",
        },
      },
      {
        title: { ja: "谷中七福神めぐり", en: "Yanaka Seven Lucky Gods walk", "zh-cn": "谷中七福神巡礼" },
        text: {
          ja: "江戸最古とされる谷中七福神の一つ。七福神めぐりは元日から1月10日まで行われる。",
          en: "It is one of the Yanaka Seven Lucky Gods, said to be the oldest such circuit in Edo. The pilgrimage takes place from January 1 to 10.",
          "zh-cn": "被称为江户最古老的谷中七福神之一。七福神巡礼于元旦至1月10日举行。",
        },
      },
      {
        title: { ja: "龍の天井絵", en: "Dragon ceiling painting", "zh-cn": "龙之天井画" },
        text: {
          ja: "1966年に日本画家の児玉希望が奉納した。",
          en: "It was dedicated in 1966 by the Japanese-style painter Kibo Kodama.",
          "zh-cn": "由日本画家儿玉希望于1966年奉纳。",
        },
      },
    ],
    sources: ["https://bentendo.kaneiji.jp/about"],
  },
  "kyu-iwasaki-tei": {
    overview: {
      ja: "1896年(明治29年)に、三菱第3代社長・岩崎久彌の本邸として建てられた邸宅と庭園。当時は約1万5,000坪の敷地に20棟もの建物があり、いまは洋館、撞球室、和館大広間の3棟が残る。いずれも国の重要文化財。",
      en: "A residence and garden built in 1896 as the main home of Hisaya Iwasaki, third president of Mitsubishi. Some 20 buildings once stood on grounds of about 50,000 square meters; the Western-style house, billiard house and Japanese-style great hall survive, all Important Cultural Properties.",
      "zh-cn": "1896年（明治29年）作为三菱第三代社长岩崎久弥的本邸而建的宅邸与庭园。当时约5万平方米的用地上有20栋建筑，现存洋馆、台球室、和馆大厅3栋，均为国家重要文化财。",
    },
    highlights: [
      {
        title: { ja: "ジョサイア・コンドルの洋館", en: "Josiah Conder's Western-style house", "zh-cn": "乔赛亚·康德设计的洋馆" },
        text: {
          ja: "鹿鳴館を手がけたコンドルの設計。17世紀英国のジャコビアン様式の装飾が随所にあり、1階ベランダにはミントン製のタイル、2階客室には金唐革紙の壁紙が使われている。",
          en: "Designed by Conder, architect of the Rokumeikan. It is rich in 17th-century English Jacobean decoration, with Minton tiles on the first-floor veranda and embossed kinkarakawakami wallpaper in a second-floor guest room.",
          "zh-cn": "由设计鹿鸣馆的康德设计。随处可见17世纪英国詹姆斯一世风格装饰，1层阳台铺有明顿瓷砖，2层客房使用金唐革纸壁纸。",
        },
      },
      {
        title: { ja: "撞球室と和館", en: "Billiard house and Japanese-style wing", "zh-cn": "台球室与和馆" },
        text: {
          ja: "撞球室はスイスの山小屋風の木造建築で、洋館と地下道でつながる。和館には、橋本雅邦が下絵を描いたと伝わる障壁画が残る。",
          en: "The billiard house is a wooden building in the style of a Swiss chalet, linked to the main house by an underground passage. The Japanese wing has wall paintings said to be based on sketches by Gaho Hashimoto.",
          "zh-cn": "台球室为瑞士山间小屋风格的木造建筑，经地下通道与洋馆相连。和馆留有据传由桥本雅邦绘制底稿的障壁画。",
        },
      },
      {
        title: { ja: "庭園ガイド", en: "Guided tours", "zh-cn": "庭园导览" },
        text: {
          ja: "毎日11:00と14:00に約45分の定時ガイドがある(5月4日、7月16日〜9月14日、10月1日は休み)。館内では靴を脱ぐため、靴下の着用が必要。",
          en: "Tours of about 45 minutes run daily at 11:00 and 14:00 (none on May 4, July 16–September 14 or October 1). Please wear socks, as they are requested to protect the buildings.",
          "zh-cn": "每天11:00和14:00有约45分钟的定时导览（5月4日、7月16日～9月14日、10月1日除外）。为保护文化财，参观时请穿袜子。",
        },
      },
    ],
    sources: ["https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/index.html"],
  },
  "ueno-marui": {
    overview: {
      ja: "上野駅の広小路口に近い、上野6丁目のファッションビル。アニメやキャラクターの期間限定ショップ、展示イベントもよく開かれる。",
      en: "A fashion building in Ueno 6-chome near the Hirokoji Exit of Ueno Station. It frequently hosts limited-time anime and character shops as well as exhibitions.",
      "zh-cn": "位于上野6丁目、靠近上野站广小路口的时尚商场，经常举办动漫及卡通角色限时商店和展览活动。",
    },
    highlights: [
      {
        title: { ja: "駅から地上・地下で行ける", en: "Reached above or below ground", "zh-cn": "地上地下均可到达" },
        text: {
          ja: "JR線からは地上、東京メトロの銀座線・日比谷線からは地下、京成線からは地上と地下の両方に、車いす利用者向けの推奨ルートが案内されている。",
          en: "Recommended wheelchair routes are provided above ground from the JR lines, underground from the Ginza and Hibiya lines, and both ways from the Keisei line.",
          "zh-cn": "官方为轮椅使用者提供推荐路线：JR线走地上，东京地铁银座线・日比谷线走地下，京成线则地上地下均可。",
        },
      },
    ],
    sources: ["https://www.0101.co.jp/058/access/"],
  },
  "ecute-ueno": {
    overview: {
      ja: "JR上野駅の中にあるエキナカ商業施設。改札内3階を中心に、スイーツ、弁当・惣菜、カフェ・レストラン、雑貨、書店が並ぶ。公園改札の外にも店舗がある。",
      en: "A shopping area inside JR Ueno Station. Centered on the third floor inside the ticket gates, it has sweets, bento and deli shops, cafes and restaurants, gifts and a bookstore, with more shops outside the Park Gate.",
      "zh-cn": "位于JR上野站内的商业设施。以检票口内3层为中心，汇集甜品、便当熟食、咖啡馆・餐厅、杂货和书店，公园检票口外也有店铺。",
    },
    highlights: [
      {
        title: { ja: "電車に乗らなくても入れる", en: "No train ride needed", "zh-cn": "不乘车也可进入" },
        text: {
          ja: "改札内の店は、入場券かIC入場サービス「タッチでエキナカ」で利用できる。利用時間は入場から2時間以内。",
          en: "You can visit the shops inside the gates with a platform ticket or the IC entry service \"Touch de Ekinaka\", for up to two hours.",
          "zh-cn": "检票口内的店铺可凭站台票或IC卡入场服务“Touch de Ekinaka”进入，限入场后2小时内。",
        },
      },
      {
        title: { ja: "期間限定ショップ", en: "Limited-time shops", "zh-cn": "限时店铺" },
        text: {
          ja: "各地の菓子などを扱う期間限定の店が入れ替わりで出店し、手土産を選びやすい。",
          en: "A rotating lineup of limited-time shops sells sweets and other goods from around Japan, handy for gifts.",
          "zh-cn": "销售各地点心等的限时店铺轮番进驻，适合挑选伴手礼。",
        },
      },
    ],
    sources: ["https://www.ecute.jp/ueno/access", "https://www.ecute.jp/ueno/"],
  },
  "matsuzakaya-ueno": {
    overview: {
      ja: "上野広小路にある百貨店。東京メトロ銀座線の上野広小路駅に直結し、JR御徒町駅からも徒歩2分で着く。地下1階から8階まで売場があり、催事場では季節の催しや物産展が開かれる。",
      en: "A department store on Ueno-hirokoji, directly connected to Ueno-hirokoji Station on the Ginza Line and 2 minutes on foot from JR Okachimachi Station. It has sales floors from B1 to 8F, and its event hall hosts seasonal events and regional food fairs.",
      "zh-cn": "位于上野广小路的百货商店，与东京地铁银座线上野广小路站直接相连，距JR御徒町站步行2分钟。卖场从地下1层到8层，活动会场举办季节活动和各地物产展。",
    },
    highlights: [
      {
        title: { ja: "美術画廊とアートスペース", en: "Art gallery and art space", "zh-cn": "美术画廊与艺术空间" },
        text: {
          ja: "美術画廊のほか、美術の世界を志す人たちが作品を発表する「アートスペース」がある。",
          en: "Besides its art gallery, the store has an Art Space where aspiring artists show their work.",
          "zh-cn": "除美术画廊外，还设有供有志于美术者发表作品的“艺术空间”。",
        },
      },
    ],
    sources: ["https://www.matsuzakaya.co.jp/ueno/", "https://www.matsuzakaya.co.jp/ueno/access.html"],
  },
}
