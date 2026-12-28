// 恒常ガイド(lib/guides.ts)のうち、花見・子連れ・夜・食事・空港アクセスの検索向けページ。
// 花見・授乳室・京成線の情報は各公式サイトで確認した内容。更新時は AREA_GUIDES_CHECKED_AT も改める
import { stores } from "@/lib/data"
import type { Guide } from "@/lib/guides"
import type { Texts } from "@/lib/i18n"

const AREA_GUIDES_CHECKED_AT = "2026-12-28"

const storeIds = (match: (address: string) => boolean, exclude: string[] = []) =>
  stores.filter((s) => s.genre && match(s.address) && !exclude.includes(s.id)).map((s) => s.id)

const OFFICIAL_NOTE: Texts<(date: string) => string> = {
  ja: (date) => `${date}に各公式サイトで確認した内容。変更されることもあるため、最新情報は公式サイトで確認したい。`,
  en: (date) => `Checked on official websites on ${date}. Details may change, so check the official sites before you go.`,
  "zh-cn": (date) => `内容于${date}在各官网确认。可能有所变更，请以官网最新信息为准。`,
}
const STORE_NOTE: Texts<(date: string) => string> = {
  ja: (date) =>
    `台東区「食品衛生営業施設一覧」(CC BY)などをもとに${date}に作成。営業時間・定休日は確認していない店が多く、移転・閉店している場合もある。施設内の店は施設の休館日に合わせて休むこともあるため、訪問前に確認したい。`,
  en: (date) =>
    `Compiled on ${date} mainly from Taito City's register of licensed food businesses (CC BY). Most opening hours are not verified, shops may have moved or closed, and those inside museums may follow the museum's closing days, so check before visiting.`,
  "zh-cn": (date) =>
    `主要依据台东区「食品卫生营业设施一览」（CC BY）于${date}整理。多数店铺的营业时间未经确认，也可能已搬迁或停业；设施内的店铺可能随休馆日休息，前往前请先确认。`,
}
const PARK_FOOD_LINK = {
  href: "/guides/park-restaurants",
  label: { ja: "上野公園・美術館内のカフェとレストランを見る", en: "Cafés and restaurants in Ueno Park", "zh-cn": "查看上野公园・美术馆内的咖啡馆与餐厅" },
}

const inPark = (address: string) => address.includes("上野公園")
const inTnm = (address: string) => address.includes("東京国立博物館")
const inKahaku = (address: string) => address.includes("国立科学博物館")
// 上野公園1番台は山下・京成上野駅側の商業ビル
const isParkFront = (address: string) => /上野公園1-/.test(address)
const inEcute = (address: string) => /エキュート上野|ecute上野/i.test(address) || /JR上野駅構内|JR東日本上野駅/.test(address)

export const AREA_GUIDES: Guide[] = [
  {
    slug: "cherry-blossoms",
    label: { ja: "上野公園の花見", en: "Cherry blossoms", "zh-cn": "上野公园赏樱" },
    title: {
      ja: "上野公園の花見ガイド｜桜の見どころ・うえの桜まつり・ライトアップ",
      en: "Ueno Park Cherry Blossoms: Where to See Them, Festival & Night Illumination",
      "zh-cn": "上野公园赏樱指南｜看点・上野樱花节・夜间点灯",
    },
    description: {
      ja: "上野公園の桜の見どころと、例年3月下旬〜4月上旬に開かれる「うえの桜まつり」、夜のライトアップを紹介。2026年の開催実績、最寄り出口、桜と一緒に回れる施設もわかる。",
      en: "Where to see cherry blossoms in Ueno Park, how the Ueno Sakura Matsuri works, evening lights, last season's dates, station exits and what to combine with your visit.",
      "zh-cn": "介绍上野公园的樱花看点、通常在3月下旬至4月上旬举办的「上野樱花节」与夜间点灯，并附2026年举办情况、最近出口及可顺道游览的设施。",
    },
    lead: {
      ja: "上野公園は「日本さくら名所100選」に選ばれた花見の名所。寛永寺を創建した天海僧正が、奈良の吉野山から桜を移植させたのが始まりとされる。ソメイヨシノのほか、コマツオトメやウエノシラユキシダレなど上野公園で生まれた桜も見られる。",
      en: "Ueno Park is one of Japan's Top 100 Cherry Blossom Spots. The story goes back to the priest Tenkai, founder of Kan'ei-ji temple, who had cherry trees brought from Mt. Yoshino in Nara. Besides Somei Yoshino, you can see varieties that originated here, such as Komatsu-otome and Ueno-shirayuki-shidare.",
      "zh-cn": "上野公园入选「日本樱花名所100选」。相传始于宽永寺创建者天海僧正从奈良吉野山移植樱花。除染井吉野外，还可看到小松乙女、上野白雪枝垂等源自上野公园的品种。",
    },
    keywords: "花見 桜 さくら お花見 夜桜 ライトアップ 見頃 桜まつり cherry blossom sakura hanami 樱花 赏樱",
    checkedAt: AREA_GUIDES_CHECKED_AT,
    checkedNote: OFFICIAL_NOTE,
    sections: [
      {
        heading: { ja: "桜の見どころ", en: "Where to see the blossoms", "zh-cn": "赏樱地点" },
        list: {
          ja: [
            "公園中央の桜並木: 袴腰広場側から噴水広場の方向へ続く、上野の花見を代表する場所",
            "不忍池の周り: 池沿いを歩きながら桜を眺められ、期間中の夜はライトアップされる",
            "清水観音堂の周辺: お堂と桜を一緒に見られる。桜まつりでは堂前で草花市も開かれる",
          ],
          en: [
            "The central avenue: the classic Ueno hanami view, running from the Hakamagoshi entrance toward the fountain plaza",
            "Around Shinobazu Pond: a waterside walk under the trees, lit up in the evening during the season",
            "Around Kiyomizu Kannon-do: blossoms beside the temple hall, with a plant market in front during the festival",
          ],
          "zh-cn": [
            "公园中央的樱花大道：从袴腰广场一侧通往喷泉广场方向，是上野赏樱的代表地点",
            "不忍池周边：可沿池畔边走边赏樱，樱花季夜间有灯光照明",
            "清水观音堂周边：可同时欣赏佛堂与樱花，樱花节期间堂前还有花草市集",
          ],
        },
        spotIds: ["ueno-park", "bentendo"],
      },
      {
        heading: { ja: "うえの桜まつり", en: "Ueno Sakura Matsuri", "zh-cn": "上野樱花节" },
        text: {
          ja: "例年3月下旬から4月上旬にかけて開かれる。第77回にあたる2026年は3月14日〜4月5日に開催され、噴水広場の「うえの桜フェスタ」で全国グルメとステージ、不忍池周辺で青空骨董市などが行われた。次回の日程は、上野観光連盟の発表を確認したい。",
          en: "The festival usually runs from late March to early April. The 77th edition was held from March 14 to April 5, 2026, with regional food and live stages at the fountain plaza and an open-air antique market by Shinobazu Pond. Check the Ueno Tourism Federation for the next dates.",
          "zh-cn": "通常在3月下旬至4月上旬举办。2026年第77届于3月14日至4月5日举行，喷泉广场的「上野樱花嘉年华」有全国美食与舞台表演，不忍池周边有露天古董市集。下届日程请以上野观光联盟公布为准。",
        },
        source: {
          href: "https://www.ueno.or.jp/post/uenosakuramatsuri",
          label: { ja: "上野観光連盟「うえの桜まつり」(2026年)", en: "Ueno Tourism Federation: Ueno Sakura Matsuri 2026 (Japanese)", "zh-cn": "上野观光联盟「上野樱花节」2026年（日语）" },
        },
        link: { href: "/events", label: { ja: "上野の開催中・開催予定のイベントを見る", en: "Current & upcoming events in Ueno", "zh-cn": "查看上野正在举办・即将举办的活动" } },
      },
      {
        heading: { ja: "夜桜とライトアップ", en: "Evening lights", "zh-cn": "夜樱与点灯" },
        text: {
          ja: "桜まつりの時期は、日没後に桜並木のぼんぼりがともり、不忍池沿いの桜もライトアップされる。2026年の点灯は3月14日〜4月12日の17時〜22時で、まつりの終了後も1週間続いた。",
          en: "During the season, paper lanterns light the avenue after sunset and the trees along Shinobazu Pond are illuminated. In 2026 the lights were on from 17:00 to 22:00, March 14 to April 12, a week longer than the festival itself.",
          "zh-cn": "樱花节期间，日落后樱花大道会点亮纸灯笼，不忍池沿岸的樱花也有灯光照明。2026年点灯时间为3月14日至4月12日17:00–22:00，比樱花节多持续一周。",
        },
      },
      {
        heading: { ja: "行き方と回り方", en: "Getting there", "zh-cn": "交通与路线" },
        text: {
          ja: "桜並木と噴水広場へはJR上野駅の公園口、不忍池へは不忍口や京成上野駅が近い。宴会のできる場所や場所取りのルールは年によって変わるため、当日の園内の掲示に従いたい。",
          en: "Use the Park Exit of JR Ueno Station for the avenue and fountain plaza, and the Shinobazu Exit or Keisei Ueno Station for the pond. Picnic areas and rules on reserving space vary from year to year, so follow the signs in the park.",
          "zh-cn": "前往樱花大道与喷泉广场可走JR上野站公园口，前往不忍池则不忍口或京成上野站较近。可野餐的区域与占位规则每年可能不同，请遵守当天园内告示。",
        },
        link: PARK_FOOD_LINK,
      },
      {
        heading: { ja: "花見と一緒に回れる施設", en: "Combine with a museum or the zoo", "zh-cn": "可顺道游览的设施" },
        table: { spotIds: ["ueno-zoo", "tnm", "nmwa", "kahaku", "shitamachi-museum"], fields: ["hours", "closed"] },
      },
    ],
  },
  {
    slug: "with-kids",
    label: { ja: "子連れの上野", en: "Ueno with kids", "zh-cn": "带孩子逛上野" },
    title: {
      ja: "子連れで楽しむ上野｜動物園の授乳室・ベビーカーと子ども無料の施設",
      en: "Ueno with Kids: Zoo Baby Facilities, Strollers and Free Entry for Children",
      "zh-cn": "带孩子逛上野｜动物园母婴室・婴儿车与儿童免费设施",
    },
    description: {
      ja: "子連れの上野おでかけに役立つ情報を紹介。上野動物園の授乳室・おむつ替え・ベビーカー貸出の場所と料金、子どもが無料で入れる美術館・博物館、雨の日の行き先、食事場所がわかる。",
      en: "Planning a family day in Ueno: nursing rooms, diaper changing and stroller rental at Ueno Zoo, museums free for children, rainy-day options and where to eat.",
      "zh-cn": "带孩子游上野的实用信息：上野动物园母婴室、换尿布处、婴儿车租借地点与费用，儿童免费的美术馆・博物馆，雨天去处及用餐地点。",
    },
    lead: {
      ja: "上野は動物園、科学博物館、子ども図書館が公園内にそろい、小さな子どもとも回りやすい。上野動物園は小学生まで無料、国立科学博物館の常設展は高校生まで無料で入れる。",
      en: "The zoo, science museum and children's library all sit within the park. Ueno Zoo is free through elementary school, and the National Museum of Nature and Science's permanent exhibitions are free through high school.",
      "zh-cn": "动物园、科学博物馆、儿童图书馆都在公园内，带小孩也方便游览。上野动物园小学生及以下免费，国立科学博物馆常设展高中生及以下免费。",
    },
    keywords: "子連れ 子ども 赤ちゃん ベビーカー 授乳室 おむつ 親子 ファミリー kids baby stroller nursing family 亲子 婴儿车 母婴室",
    checkedAt: AREA_GUIDES_CHECKED_AT,
    checkedNote: OFFICIAL_NOTE,
    sections: [
      {
        heading: { ja: "上野動物園の授乳室・おむつ替え", en: "Nursing & diaper changing at Ueno Zoo", "zh-cn": "上野动物园的母婴室与换尿布处" },
        list: {
          ja: [
            "東園: さるやまキッチンのベビールーム、総合案内所前の簡易授乳室(ミルク用のお湯はなし)",
            "西園: 弁天門のベビールーム、休憩所内のベビールーム",
            "おむつ替え: 授乳スペースと園内のトイレにベビーベッドがある(一部の男性トイレを除く)",
            "子ども用トイレ: 西園の「子ども動物園すてっぷ」内",
          ],
          en: [
            "East Garden: the baby room at Saruyama Kitchen, and a nursing booth in front of the information center (no hot water for formula)",
            "West Garden: baby rooms at the Benten Gate and in the rest area",
            "Diaper changing: in the nursing spaces and the zoo's restrooms, except some men's restrooms",
            "Child-size toilets: in the children's zoo in the West Garden",
          ],
          "zh-cn": [
            "东园：猿山厨房的母婴室、综合问讯处前的简易哺乳室（无冲奶热水）",
            "西园：弁天门母婴室、休息处内母婴室",
            "换尿布：哺乳空间及园内厕所设有婴儿床（部分男厕除外）",
            "儿童厕所：西园「儿童动物园Step」内",
          ],
        },
      },
      {
        heading: { ja: "ベビーカーの貸出", en: "Stroller rental", "zh-cn": "婴儿车租借" },
        text: {
          ja: "上野動物園では1台1日500円(現金のみ)でベビーカーを借りられる。対象は生後7カ月〜4歳くらい、体重18kgまで。場所は東園の正門前と西園の弁天門前、池之端門脇で、池之端門脇での貸出は土日祝だけ。",
          en: "Ueno Zoo rents strollers for ¥500 per day (cash only), for children from about 7 months to 4 years and up to 18 kg. Pick them up at the Main Gate or Benten Gate, or at the Ikenohata Gate on weekends and holidays only.",
          "zh-cn": "上野动物园可租婴儿车，每台每天500日元（仅收现金），适用于约7个月至4岁、体重18公斤以内的儿童。租借点为东园正门前、西园弁天门前及池之端门旁，其中池之端门仅周末及节假日出租。",
        },
        source: {
          href: "https://www.tokyo-zoo.net/ueno/visitor-info/infant-care/index.html",
          label: { ja: "上野動物園「乳幼児をお連れの方」", en: "Ueno Zoo: visiting with small children (Japanese)", "zh-cn": "上野动物园「携带婴幼儿的游客」（日语）" },
        },
      },
      {
        heading: { ja: "子どもの料金と休み", en: "Admission for children", "zh-cn": "儿童门票与休馆日" },
        table: { spotIds: ["ueno-zoo", "kahaku", "kodomo-library", "tnm", "nmwa", "shitamachi-museum"], fields: ["free", "fee", "closed"] },
      },
      {
        heading: { ja: "年齢・天気で選ぶ行き先", en: "Choosing where to go", "zh-cn": "按年龄与天气选择" },
        list: {
          ja: [
            "未就学児: 上野動物園の西園にある子ども動物園と、国際子ども図書館の「子どものへや」",
            "小学生: 国立科学博物館の常設展",
            "雨の日: 国立科学博物館と国際子ども図書館。どちらも月曜は休みになることが多い",
          ],
          en: [
            "Preschoolers: the children's zoo in Ueno Zoo's West Garden and the Children's Library room at the International Library of Children's Literature",
            "Elementary school: the permanent exhibitions at the National Museum of Nature and Science",
            "Rainy days: the science museum or the children's library; both usually close on Mondays",
          ],
          "zh-cn": [
            "学龄前：上野动物园西园的儿童动物园、国际儿童图书馆的「儿童之屋」",
            "小学生：国立科学博物馆常设展",
            "雨天：国立科学博物馆或国际儿童图书馆，两处周一通常休馆",
          ],
        },
        link: { href: "/features/kids-events", label: { ja: "上野の子連れ・親子イベントを見る", en: "Family events in Ueno", "zh-cn": "查看上野亲子活动" } },
      },
      {
        heading: { ja: "食事と休憩", en: "Food & breaks", "zh-cn": "用餐与休息" },
        text: {
          ja: "公園内にはカフェや博物館のレストランがある。昼時を外すか、上野駅の駅ナカで弁当やパンを買っておくと動きやすい。",
          en: "There are cafés in the park and restaurants inside the museums. Eating outside peak lunch hours, or picking up bento or bread at the station first, makes the day easier.",
          "zh-cn": "公园内有咖啡馆，博物馆内也有餐厅。避开午餐高峰，或先在上野站内买好便当、面包会更从容。",
        },
        link: PARK_FOOD_LINK,
      },
    ],
  },
  {
    slug: "evening",
    label: { ja: "夜の上野", en: "Ueno in the evening", "zh-cn": "夜游上野" },
    title: {
      ja: "夜の上野の過ごし方｜20時まで開く美術館・博物館と夕食・飲み屋街",
      en: "Ueno in the Evening: Museums Open Late, Dinner and Izakaya Streets",
      "zh-cn": "夜游上野｜开放至20:00的美术馆・博物馆与晚餐・居酒屋街",
    },
    description: {
      ja: "17時以降の上野で何ができるかを紹介。金曜・土曜に20時まで開く美術館・博物館、曜日別の回り方、アメ横・御徒町・湯島の居酒屋やバーの探し方がわかる。",
      en: "What to do in Ueno after 17:00: museums open until 20:00 on Fridays and Saturdays, plans by day of the week, and where to find izakaya and bars in Ameyoko, Okachimachi and Yushima.",
      "zh-cn": "介绍17:00以后的上野：周五・周六开放至20:00的美术馆・博物馆、按星期安排的玩法，以及阿美横、御徒町、汤岛的居酒屋与酒吧。",
    },
    lead: {
      ja: "上野の施設は17時前後に閉まるところが多い。夜に美術館・博物館へ行くなら、20時まで開く金曜か土曜を選ぶとよい。それ以外の日は、アメ横や御徒町での夕食を中心に組み立てたい。",
      en: "Most venues in Ueno close around 17:00. For an evening museum visit, choose a Friday or Saturday, when some stay open until 20:00. On other days, plan around dinner in Ameyoko or Okachimachi.",
      "zh-cn": "上野多数设施在17:00前后关闭。想在晚上参观美术馆・博物馆，建议选择开放至20:00的周五或周六；其他日子可以阿美横、御徒町的晚餐为主。",
    },
    keywords: "夜 夕方 夜間開館 ナイトミュージアム 飲み屋 居酒屋 デート 仕事帰り evening night late izakaya 晚上 夜间",
    sections: [
      {
        heading: { ja: "夜も開く美術館・博物館", en: "Museums open late", "zh-cn": "夜间开放的美术馆・博物馆" },
        text: {
          ja: "国立西洋美術館と東京国立博物館は金・土曜、東京都美術館は特別展・企画展を開催中の金曜に、20時まで開く。入館は閉館の30分前までなので、19時には着いておきたい。",
          en: "The National Museum of Western Art and Tokyo National Museum open until 20:00 on Fridays and Saturdays, and the Tokyo Metropolitan Art Museum on Fridays during special exhibitions. Last entry is 30 minutes before closing, so aim to arrive by 19:00.",
          "zh-cn": "国立西洋美术馆与东京国立博物馆周五・周六开放至20:00，东京都美术馆在特别展・企划展期间的周五开放至20:00。闭馆前30分钟停止入馆，建议19:00前到达。",
        },
        table: { spotIds: ["nmwa", "tnm", "tobikan"], fields: ["hours", "access"] },
        link: { href: "/features/exhibition-schedule", label: { ja: "会場別の展覧会スケジュールを見る", en: "See the exhibition schedule by venue", "zh-cn": "查看各会场展览日程" } },
      },
      {
        heading: { ja: "曜日別の回り方", en: "Plans by day", "zh-cn": "按星期安排" },
        list: {
          ja: [
            "金・土曜: 夕方に美術館・博物館へ入り、閉館後にアメ横や上野広小路で夕食",
            "日〜木曜: 16時頃までに施設を見終え、不忍池を散策してから御徒町方面へ",
            "桜の時期: ぼんぼりがともる上野公園で夜桜を見てから食事へ",
          ],
          en: [
            "Friday & Saturday: enter a museum in the late afternoon, then have dinner in Ameyoko or Ueno-hirokoji after closing",
            "Sunday to Thursday: finish sightseeing by about 16:00, stroll around Shinobazu Pond, then head toward Okachimachi",
            "Cherry blossom season: see the lantern-lit blossoms in Ueno Park before dinner",
          ],
          "zh-cn": [
            "周五・周六：傍晚进美术馆・博物馆，闭馆后到阿美横或上野广小路吃晚餐",
            "周日至周四：16:00左右前参观完设施，漫步不忍池后前往御徒町",
            "樱花季：先在点亮纸灯笼的上野公园赏夜樱，再去用餐",
          ],
        },
        link: { href: "/guides/cherry-blossoms", label: { ja: "上野公園の花見ガイドを見る", en: "Cherry blossom guide", "zh-cn": "查看上野公园赏樱指南" } },
      },
      {
        heading: { ja: "居酒屋・もつ焼きを探す", en: "Izakaya & yakitori", "zh-cn": "寻找居酒屋・烤串店" },
        text: {
          ja: "アメ横から上野駅、御徒町駅にかけては居酒屋や焼き鳥・もつ焼きの店が集まる。駅に近い順に並べた一覧から探せる。",
          en: "Izakaya and yakitori places cluster between Ameyoko, Ueno Station and Okachimachi Station. Browse the list by distance from the station.",
          "zh-cn": "从阿美横到上野站、御徒町站一带聚集了许多居酒屋与烤鸡串・烤内脏店，可从按离站距离排列的列表中查找。",
        },
        link: { href: "/restaurants/izakaya", label: { ja: "上野・御徒町の居酒屋一覧を見る", en: "Izakaya in Ueno & Okachimachi", "zh-cn": "查看上野・御徒町居酒屋一览" } },
      },
      {
        heading: { ja: "静かに飲むならバー", en: "Bars", "zh-cn": "想安静小酌可去酒吧" },
        text: {
          ja: "食後にもう1軒寄るなら、上野・湯島周辺のバーも候補になる。営業時間は店ごとに違うため、事前に確認したい。",
          en: "For a drink after dinner, look for bars around Ueno and Yushima. Hours vary, so check before you go.",
          "zh-cn": "晚餐后想再喝一杯，可考虑上野・汤岛周边的酒吧。各店营业时间不同，请事先确认。",
        },
        link: { href: "/restaurants/bar", label: { ja: "上野・御徒町のバー一覧を見る", en: "Bars in Ueno & Okachimachi", "zh-cn": "查看上野・御徒町酒吧一览" } },
      },
    ],
  },
  {
    slug: "park-restaurants",
    label: { ja: "上野公園の食事・カフェ", en: "Eating in Ueno Park", "zh-cn": "上野公园用餐・咖啡" },
    title: {
      ja: "上野公園のカフェ・レストラン｜美術館・博物館の中で食事できる店",
      en: "Cafés & Restaurants in Ueno Park and Its Museums",
      "zh-cn": "上野公园的咖啡馆与餐厅｜可在美术馆・博物馆内用餐的店",
    },
    description: {
      ja: "上野公園の中で食事や休憩ができる店を場所別に紹介。東京国立博物館や国立科学博物館の館内レストラン、園内のカフェ、不忍口・京成上野駅側のビルに入る飲食店まで。",
      en: "Where to eat inside Ueno Park, by location: restaurants in the Tokyo National Museum and the National Museum of Nature and Science, cafés in the park, and buildings on the Keisei Ueno side.",
      "zh-cn": "按位置介绍上野公园内可用餐、休息的店铺：东京国立博物馆与国立科学博物馆的馆内餐厅、园内咖啡馆，以及不忍口・京成上野站一侧大楼内的餐饮店。",
    },
    lead: {
      ja: "上野動物園や美術館・博物館の周りは飲食店が少なく、食事は公園内のカフェか館内のレストラン、または公園の南側にある商業ビルを使うことになる。場所ごとに店をまとめた。",
      en: "There are few places to eat right around the zoo and museums, so most visitors use the park cafés, the museum restaurants or the buildings at the park's southern edge. Here they are by location.",
      "zh-cn": "上野动物园与美术馆・博物馆周围餐饮店较少，用餐多在公园内咖啡馆、馆内餐厅或公园南侧的商业大楼。以下按位置整理。",
    },
    keywords: "上野公園 カフェ ランチ レストラン 食事 休憩 動物園 美術館 博物館 cafe lunch restaurant park 咖啡 午餐 餐厅",
    checkedAt: AREA_GUIDES_CHECKED_AT,
    checkedNote: STORE_NOTE,
    sections: [
      {
        heading: { ja: "公園内のカフェ・売店", en: "In the park", "zh-cn": "公园内的咖啡馆・小卖部" },
        text: {
          ja: "噴水広場の周りなど、園内を歩く途中に立ち寄れる店。美術館・博物館の入館券がなくても利用できる。",
          en: "Places to stop while walking through the park, including around the fountain plaza. No museum ticket needed.",
          "zh-cn": "可在喷泉广场周边等园内漫步途中顺道光顾，无需美术馆・博物馆门票。",
        },
        storeIds: storeIds((a) => inPark(a) && !inTnm(a) && !inKahaku(a) && !isParkFront(a) && !/上野公園16-/.test(a), ["weishang-hunan-ueno"]),
      },
      {
        heading: { ja: "東京国立博物館の中", en: "Inside the Tokyo National Museum", "zh-cn": "东京国立博物馆内" },
        text: {
          ja: "東洋館や法隆寺宝物館、平成館などに分かれて店がある。展示を見る順番に合わせて選ぶとよい。",
          en: "The shops are spread across the Toyokan, the Gallery of Horyuji Treasures, the Heiseikan and elsewhere on the grounds, so pick one along your route.",
          "zh-cn": "店铺分布在东洋馆、法隆寺宝物馆、平成馆等处，可按参观顺序选择。",
        },
        storeIds: storeIds(inTnm),
        link: { href: "/spots/tnm", label: { ja: "東京国立博物館の開館時間・展示を見る", en: "Tokyo National Museum: hours & exhibitions", "zh-cn": "查看东京国立博物馆开放时间・展览" } },
      },
      {
        heading: { ja: "国立科学博物館の中", en: "Inside the National Museum of Nature and Science", "zh-cn": "国立科学博物馆内" },
        storeIds: storeIds(inKahaku),
        link: { href: "/spots/kahaku", label: { ja: "国立科学博物館の開館時間・展示を見る", en: "National Museum of Nature and Science: hours & exhibitions", "zh-cn": "查看国立科学博物馆开放时间・展览" } },
      },
      {
        heading: { ja: "公園南側・京成上野駅側のビル", en: "Southern edge, near Keisei Ueno", "zh-cn": "公园南侧・京成上野站一侧的大楼" },
        text: {
          ja: "上野の森さくらテラス、上野バンブーガーデン、UENO3153などが並ぶ。和食、焼肉、中華、寿司と選択肢が多く、公園の散策後に寄りやすい。",
          en: "Ueno no Mori Sakura Terrace, Ueno Bamboo Garden and UENO3153 line this side, with Japanese, yakiniku, Chinese and sushi options that are easy to reach after a walk in the park.",
          "zh-cn": "上野之森樱花露台、上野Bamboo Garden、UENO3153等大楼林立，日本料理、烤肉、中国菜、寿司等选择丰富，逛完公园后方便前往。",
        },
        storeIds: storeIds((a) => inPark(a) && isParkFront(a)),
        link: { href: "/restaurants/station/keisei-ueno", label: { ja: "京成上野駅近くの飲食店をもっと見る", en: "More places near Keisei Ueno Station", "zh-cn": "查看更多京成上野站附近餐饮店" } },
      },
    ],
  },
  {
    slug: "station-food",
    label: { ja: "上野駅の駅ナカグルメ", en: "Food in Ueno Station", "zh-cn": "上野站内美食" },
    title: {
      ja: "上野駅の駅ナカ・駅ビルグルメ｜エキュート上野とアトレ上野の飲食店",
      en: "Where to Eat in Ueno Station: ecute Ueno and atré Ueno",
      "zh-cn": "上野站内・站楼美食｜ecute上野与atré上野餐饮店",
    },
    description: {
      ja: "上野駅の構内で食べられる店、買って帰れる店を目的別に紹介。エキュート上野のラーメン・そば・弁当・パン・スイーツと、アトレ上野のカフェやレストランをまとめている。",
      en: "Places to eat in or take away from Ueno Station: ramen, noodles, bento, bread and sweets at ecute Ueno, plus cafés and restaurants at atré Ueno.",
      "zh-cn": "按用途介绍上野站内可堂食及外带的店铺：ecute上野的拉面、荞麦面、便当、面包、甜品，以及atré上野的咖啡馆与餐厅。",
    },
    lead: {
      ja: "JR上野駅には、改札内を中心とするエキュート上野と、駅ビルのアトレ上野がある。乗り換えの合間の食事や、新幹線に乗る前の弁当・手みやげ選びに使いやすい。エキュート上野には改札の外にある店もあるため、改札を通る前に場所を確かめたい。",
      en: "JR Ueno Station has ecute Ueno, mostly inside the ticket gates, and atré Ueno in the station building. Both are handy between trains or for picking up bento and gifts before boarding a shinkansen. Some ecute shops are outside the gates, so check the location first.",
      "zh-cn": "JR上野站设有以检票口内为主的ecute上野，以及站楼atré上野，适合换乘间隙用餐或乘新干线前购买便当、伴手礼。ecute上野也有部分店铺在检票口外，进站前请先确认位置。",
    },
    keywords: "上野駅 駅ナカ 改札内 エキュート アトレ 弁当 駅弁 ランチ 朝食 station food ecute atre bento 站内 便当",
    checkedAt: AREA_GUIDES_CHECKED_AT,
    checkedNote: STORE_NOTE,
    sections: [
      {
        heading: { ja: "ラーメン・そば・うどん", en: "Ramen, soba & udon", "zh-cn": "拉面・荞麦面・乌冬面" },
        storeIds: stores.filter((s) => inEcute(s.address) && ["ramen", "soba-udon"].includes(s.genre ?? "")).map((s) => s.id),
      },
      {
        heading: { ja: "弁当・惣菜・とんかつ", en: "Bento, deli & tonkatsu", "zh-cn": "便当・熟食・炸猪排" },
        storeIds: stores.filter((s) => inEcute(s.address) && ["other", "tonkatsu-tempura", "japanese", "sushi", "shokudo"].includes(s.genre ?? "")).map((s) => s.id),
      },
      {
        heading: { ja: "カフェ・パン・スイーツ", en: "Cafés, bread & sweets", "zh-cn": "咖啡・面包・甜品" },
        storeIds: stores.filter((s) => inEcute(s.address) && ["cafe", "sweets-bakery"].includes(s.genre ?? "")).map((s) => s.id),
        link: { href: "/spots/ecute-ueno", label: { ja: "エキュート上野のイベント・期間限定ショップを見る", en: "Events and limited-time shops at ecute Ueno", "zh-cn": "查看ecute上野活动・限时店铺" } },
      },
      {
        heading: { ja: "アトレ上野", en: "atré Ueno", "zh-cn": "atré上野" },
        storeIds: storeIds((a) => a.includes("アトレ上野")),
        link: { href: "/restaurants/ueno-station", label: { ja: "上野駅周辺の飲食店をもっと見る", en: "More places around Ueno Station", "zh-cn": "查看更多上野站周边餐饮店" } },
      },
    ],
  },
  {
    slug: "narita-airport",
    label: { ja: "上野から成田空港", en: "Ueno to Narita Airport", "zh-cn": "上野至成田机场" },
    title: {
      ja: "上野から成田空港への行き方｜スカイライナーと京成本線の料金・所要時間",
      en: "Ueno to Narita Airport: Skyliner vs Keisei Main Line, Fares and Times",
      "zh-cn": "从上野前往成田机场｜Skyliner与京成本线票价・时间",
    },
    description: {
      ja: "京成上野駅から成田空港への行き方を比較。スカイライナーは空港第2ビル駅まで最短41分・大人2,567円(IC)、特急料金のいらない快速特急・特急は1,025円(IC)。始発とJR上野駅からの乗り換えも紹介。",
      en: "Compare trains from Keisei Ueno to Narita Airport: the Skyliner takes as little as 41 minutes to Terminal 2·3 for ¥2,567 (IC), while main line trains cost ¥1,025 (IC) with no surcharge. Includes first departures and station tips.",
      "zh-cn": "对比从京成上野站前往成田机场的方式：Skyliner到机场第2航站楼站最快41分钟，成人2,567日元（IC卡）；无需特急费的快速特急・特急为1,025日元（IC卡）。并介绍首班车与从JR上野站的换乘。",
    },
    lead: {
      ja: "上野から成田空港へは、京成上野駅を始発とする京成線が便利。早く座って行くならスカイライナー、安く行くなら京成本線の快速特急・特急を選ぶ。",
      en: "The Keisei Line starts at Keisei Ueno Station. Take the Skyliner for speed and a reserved seat, or a main line Rapid Limited Express or Limited Express to save money.",
      "zh-cn": "从上野前往成田机场，从京成上野站始发的京成线最方便。想快速且有座可选Skyliner，想省钱可选京成本线的快速特急・特急。",
    },
    keywords: "成田空港 スカイライナー 京成上野 空港 アクセス 始発 料金 所要時間 narita airport skyliner train 成田机场 机场",
    checkedAt: AREA_GUIDES_CHECKED_AT,
    checkedNote: OFFICIAL_NOTE,
    sections: [
      {
        heading: { ja: "スカイライナー", en: "Skyliner", "zh-cn": "Skyliner" },
        list: {
          ja: [
            "所要時間: 京成上野駅から空港第2ビル駅まで最短41分、成田空港駅まで最短43分",
            "料金: 大人2,567円(IC運賃1,267円＋ライナー料金1,300円)。切符の場合は2,580円",
            "小児: 1,283円(IC運賃633円＋ライナー料金650円)。切符の場合は1,290円",
            "座席: 全車指定席。乗車券のほかにライナー券がいる",
            "始発: 京成上野駅5時20分発。日中はおおむね1時間に3本",
          ],
          en: [
            "Time: as little as 41 min from Keisei Ueno to Narita Airport Terminal 2·3 and 43 min to Terminal 1",
            "Adult fare: ¥2,567 (IC fare ¥1,267 + liner ticket ¥1,300), or ¥2,580 with a paper ticket",
            "Child fare: ¥1,283 (IC fare ¥633 + liner ticket ¥650), or ¥1,290 with a paper ticket",
            "Seats: all reserved; you need a liner ticket as well as the basic fare",
            "First train: 5:20 from Keisei Ueno, with about three trains an hour during the day",
          ],
          "zh-cn": [
            "时间：京成上野站至机场第2航站楼站最快41分钟，至成田机场站最快43分钟",
            "成人票价：2,567日元（IC卡票价1,267日元＋Liner费1,300日元），纸质车票为2,580日元",
            "儿童票价：1,283日元（IC卡票价633日元＋Liner费650日元），纸质车票为1,290日元",
            "座位：全车指定席，除乘车券外还需Liner券",
            "首班车：京成上野站5:20发，白天约每小时3班",
          ],
        },
        source: {
          href: "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/skyliner_timetable.php",
          label: { ja: "京成電鉄「スカイライナー時刻表」", en: "Keisei: Skyliner timetable (Japanese)", "zh-cn": "京成电铁「Skyliner时刻表」（日语）" },
        },
      },
      {
        heading: { ja: "京成本線の快速特急・特急", en: "Main line Rapid Limited Express & Limited Express", "zh-cn": "京成本线快速特急・特急" },
        text: {
          ja: "京成船橋を経由する列車で、特急料金はかからない。京成上野駅から空港第2ビル駅・成田空港駅までの運賃は大人1,025円(IC)、切符は1,030円。小児は512円(IC)、切符は520円。スカイライナーが通る成田スカイアクセス線経由とは運賃が異なる。",
          en: "These run via Keisei Funabashi with no express surcharge. From Keisei Ueno to either airport station, adults pay ¥1,025 (IC) or ¥1,030 (paper) and children ¥512 (IC) or ¥520 (paper). Fares differ from the Narita Sky Access route used by the Skyliner.",
          "zh-cn": "经由京成船桥，无需特急费。从京成上野站到两个机场车站，成人1,025日元（IC卡）或1,030日元（纸质车票），儿童512日元（IC卡）或520日元（纸质车票）。票价与Skyliner所走的成田Sky Access线不同。",
        },
        source: {
          href: "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/main_fares.php",
          label: { ja: "京成電鉄「快速特急・特急／主要駅からの運賃」", en: "Keisei: main line fares (Japanese)", "zh-cn": "京成电铁「快速特急・特急票价」（日语）" },
        },
      },
      {
        heading: { ja: "スカイライナー券の買い方", en: "Buying a Skyliner ticket", "zh-cn": "购买Skyliner车票" },
        list: {
          ja: [
            "チケットレスサービス: スマートフォンやPCで座席を予約・決済する。会員登録とクレジットカードがいる",
            "駅の窓口: 京成上野駅などの停車駅で、乗車日の1カ月前から買える",
            "ライナー券を持たずに乗ると、大人300円・小児150円が加算される",
          ],
          en: [
            "Online ticketless service: reserve and pay by phone or computer; registration and a credit card are required",
            "Station counters: sold at Keisei Ueno and other Skyliner stops from one month before travel",
            "Boarding without a liner ticket adds ¥300 for adults and ¥150 for children",
          ],
          "zh-cn": [
            "无票乘车服务：用手机或电脑预订座位并付款，需注册会员并使用信用卡",
            "车站窗口：乘车日前1个月起可在京成上野站等停靠站购买",
            "未持Liner券乘车，成人加收300日元、儿童加收150日元",
          ],
        },
        source: {
          href: "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php",
          label: { ja: "京成電鉄「チケット購入のご案内」", en: "Keisei: buying tickets (Japanese)", "zh-cn": "京成电铁「购票指南」（日语）" },
        },
      },
      {
        heading: { ja: "京成上野駅の場所", en: "Finding Keisei Ueno Station", "zh-cn": "京成上野站的位置" },
        text: {
          ja: "京成上野駅はJR上野駅とは別の駅で、上野公園の南側、不忍池の近くにある。JR上野駅からは不忍口を出て歩く。スカイライナーは日暮里駅にも停まるため、JR山手線などから乗り継ぐなら日暮里駅での乗り換えも選べる。",
          en: "Keisei Ueno is separate from JR Ueno Station, on the south side of Ueno Park near Shinobazu Pond. From JR Ueno, leave by the Shinobazu Exit and walk. The Skyliner also stops at Nippori, a convenient transfer from the JR Yamanote Line.",
          "zh-cn": "京成上野站与JR上野站是不同的车站，位于上野公园南侧、不忍池附近。从JR上野站请由不忍口出站步行前往。Skyliner也停靠日暮里站，从JR山手线等换乘可选择日暮里站。",
        },
        link: { href: "/guides/station-access", label: { ja: "上野駅の出口ガイドを見る", en: "Ueno Station exit guide", "zh-cn": "查看上野站出口指南" } },
      },
      {
        heading: { ja: "乗る前に立ち寄る", en: "Before your train", "zh-cn": "乘车前顺道逛逛" },
        text: {
          ja: "出発まで時間があれば、不忍池や上野公園の散策、アメ横での買い物ができる。食事は駅のすぐ近くの店から選べる。",
          en: "With time to spare, stroll around Shinobazu Pond and Ueno Park or shop in Ameyoko. There are plenty of places to eat right by the station.",
          "zh-cn": "出发前若有时间，可漫步不忍池、上野公园，或在阿美横购物。车站附近也有许多餐饮店。",
        },
        link: { href: "/restaurants/station/keisei-ueno", label: { ja: "京成上野駅近くの飲食店を見る", en: "Places to eat near Keisei Ueno Station", "zh-cn": "查看京成上野站附近餐饮店" } },
      },
    ],
  },
]
