// 季節や開催状況に左右されない恒常ガイド(「上野 美術館 休館日」「上野 無料」「上野 雨の日」等の検索向け)。
// 料金・時間は lib/visitor-info.ts から表示し、本文には重複して書かない
import { AREA_GUIDES } from "@/lib/area-guides"
import { GACHI_CHUKA_GUIDE } from "@/lib/gachi-chuka"
import type { Texts } from "@/lib/i18n"
import type { VisitorInfoField } from "@/lib/visitor-info"

export interface GuideSection {
  heading: Texts
  text?: Texts
  list?: Texts<string[]>
  // 施設の利用案内の表
  table?: { spotIds: string[]; fields: VisitorInfoField[] }
  // 施設カード
  spotIds?: string[]
  // 店舗カード
  storeIds?: string[]
  link?: { href: string; label: Texts }
  // 出典・公式サイト(外部リンク)
  source?: { href: string; label: Texts }
}

export interface Guide {
  slug: string
  label: Texts
  title: Texts
  description: Texts
  lead: Texts
  keywords: string
  // 施設以外の情報を扱うガイドの確認日と注記。未指定なら施設の利用案内の注記を表示する
  checkedAt?: string
  checkedNote?: Texts<(date: string) => string>
  sections: GuideSection[]
}

const MUSEUMS = ["tnm", "nmwa", "kahaku", "tobikan", "ueno-mori", "geidai", "shitamachi-museum"]
const SCHEDULE_LINK = {
  href: "/features/exhibition-schedule",
  label: { ja: "会場別の展覧会スケジュールを見る", en: "See the exhibition schedule by venue", "zh-cn": "查看各会场展览日程" },
}

export const GUIDES: Guide[] = [
  {
    slug: "hours-and-fees",
    label: { ja: "開館時間・休館日・料金", en: "Hours & admission", "zh-cn": "开放时间・门票" },
    title: {
      ja: "上野の美術館・博物館・動物園の料金、開館時間、休館日一覧",
      en: "Ueno Museums & Zoo: Opening Hours, Closing Days and Admission",
      "zh-cn": "上野美术馆・博物馆・动物园门票、开放时间、休馆日一览",
    },
    description: {
      ja: "上野動物園・東京国立博物館・国立科学博物館・国立西洋美術館・東京都美術館など10施設の料金、開館時間、休館日を一覧で比較。金曜・土曜に夜まで開く美術館・博物館もわかる。",
      en: "Compare opening hours, closing days and admission for Ueno Zoo, the Tokyo National Museum, the National Museum of Nature and Science, the National Museum of Western Art and more, including late-night openings.",
      "zh-cn": "对比上野动物园、东京国立博物馆、国立科学博物馆、国立西洋美术馆、东京都美术馆等10处设施的门票、开放时间与休馆日，并介绍周五・周六夜间开放的场馆。",
    },
    lead: {
      ja: "上野にある主な文化施設の開館時間・休館日・料金をまとめて比較できる。多くの施設は月曜が休みで、祝日の月曜は開館して翌平日に休む。",
      en: "Compare hours, closing days and admission at Ueno's main cultural venues. Most close on Mondays; when Monday is a holiday they usually open and close the next weekday instead.",
      "zh-cn": "汇总对比上野主要文化设施的开放时间、休馆日与门票。多数设施周一休馆，逢周一为节假日时开馆，次个工作日休馆。",
    },
    keywords: "料金 入館料 入園料 開館時間 営業時間 休館日 休園日 hours fee admission 门票 时间",
    sections: [
      {
        heading: { ja: "上野動物園・庭園", en: "Ueno Zoo & gardens", "zh-cn": "上野动物园・庭园" },
        table: { spotIds: ["ueno-zoo", "kyu-iwasaki-tei"], fields: ["hours", "closed", "fee"] },
      },
      {
        heading: { ja: "美術館・博物館", en: "Museums", "zh-cn": "美术馆・博物馆" },
        table: { spotIds: [...MUSEUMS, "kodomo-library"], fields: ["hours", "closed", "fee"] },
        link: SCHEDULE_LINK,
      },
      {
        heading: { ja: "夜20時まで開く美術館・博物館", en: "Open until 20:00", "zh-cn": "开放至20:00的美术馆・博物馆" },
        list: {
          ja: [
            "東京国立博物館: 金・土曜と、月曜が祝日の場合の日曜",
            "国立西洋美術館: 金・土曜",
            "東京都美術館: 特別展・企画展開催中の金曜",
          ],
          en: [
            "Tokyo National Museum: Fridays, Saturdays and Sundays before a Monday holiday",
            "National Museum of Western Art: Fridays and Saturdays",
            "Tokyo Metropolitan Art Museum: Fridays during special exhibitions",
          ],
          "zh-cn": [
            "东京国立博物馆：周五・周六，以及周一为节假日时的周日",
            "国立西洋美术馆：周五・周六",
            "东京都美术馆：特别展・企划展期间的周五",
          ],
        },
      },
    ],
  },
  {
    slug: "monday",
    label: { ja: "月曜日の上野", en: "Ueno on Mondays", "zh-cn": "周一逛上野" },
    title: {
      ja: "月曜日の上野で楽しめる場所｜休館日の施設と開いている施設",
      en: "Ueno on a Monday: What's Open and What's Closed",
      "zh-cn": "周一逛上野｜休馆与开放的设施",
    },
    description: {
      ja: "月曜日の上野は動物園や主要な美術館・博物館の多くが休み。月曜でも入れる旧岩崎邸庭園や上野公園、アメ横などの行き先と、祝日の月曜に開く施設をまとめて紹介。",
      en: "Ueno Zoo and most major museums close on Mondays. Here is what you can still visit, from the Kyu-Iwasaki-tei Gardens to Ueno Park and Ameyoko, plus what opens on Monday holidays.",
      "zh-cn": "周一上野动物园及多数主要美术馆・博物馆休馆。介绍周一仍可参观的旧岩崎邸庭园、上野公园、阿美横等去处，以及周一为节假日时开放的设施。",
    },
    lead: {
      ja: "上野の主な美術館・博物館と上野動物園は、月曜が定休。月曜に出かけるなら、庭園・公園・商店街を中心に組み立てるとよい。祝日の月曜は多くの施設が開き、代わりに翌日や翌平日が休みになる。",
      en: "Most major museums and Ueno Zoo close on Mondays, so plan around gardens, the park and shopping streets. On Monday holidays most venues open and close the following day or weekday instead.",
      "zh-cn": "上野主要美术馆・博物馆与上野动物园周一休息，周一出行可以庭园、公园和商店街为主。周一为节假日时多数设施开放，改为次日或次个工作日休息。",
    },
    keywords: "月曜 月曜日 休館日 monday 周一",
    sections: [
      {
        heading: { ja: "月曜日も開いている場所", en: "Open on Mondays", "zh-cn": "周一也开放的地方" },
        text: {
          ja: "旧岩崎邸庭園は年末年始以外は無休。上野公園の散策や不忍池、アメ横の食べ歩きも月曜に楽しめる。上野の森美術館は不定休で、展覧会によっては月曜も開く。商業施設の休業日は各施設の案内を確認したい。",
          en: "The Kyu-Iwasaki-tei Gardens open every day except over New Year. Ueno Park, Shinobazu Pond and Ameyoko are also good Monday choices. The Ueno Royal Museum has no fixed closing day and opens on Mondays during some exhibitions. Check each shopping facility for its own closing days.",
          "zh-cn": "旧岩崎邸庭园除年末年初外全年开放。周一也可漫步上野公园、不忍池，或逛阿美横。上野之森美术馆休馆日不固定，部分展览期间周一也开放。商业设施的休息日请查看各自公告。",
        },
        spotIds: ["kyu-iwasaki-tei", "ueno-park", "bentendo", "ueno-mori", "matsuzakaya-ueno", "ueno-marui", "ecute-ueno"],
        link: {
          href: "/areas/ameyoko",
          label: { ja: "アメ横の新店・最新情報を見る", en: "Ameyoko guide", "zh-cn": "查看阿美横新店・最新资讯" },
        },
      },
      {
        heading: { ja: "月曜日が休みの施設", en: "Closed on Mondays", "zh-cn": "周一休息的设施" },
        text: {
          ja: "東京都美術館は館全体の休みが第1・第3月曜、特別展・企画展は毎週月曜が休み。国際子ども図書館は月曜に加えて祝日も休館する。",
          en: "The Tokyo Metropolitan Art Museum building closes on the 1st and 3rd Mondays, but its special exhibitions close every Monday. The International Library of Children's Literature also closes on national holidays.",
          "zh-cn": "东京都美术馆全馆休息日为第1・第3个周一，特别展・企划展则每周一休展。国际儿童图书馆除周一外，节假日也休馆。",
        },
        table: {
          spotIds: ["ueno-zoo", "tnm", "nmwa", "kahaku", "tobikan", "shitamachi-museum", "kodomo-library"],
          fields: ["closed"],
        },
      },
    ],
  },
  {
    slug: "free",
    label: { ja: "無料で楽しめる上野", en: "Free things to do", "zh-cn": "上野免费景点" },
    title: {
      ja: "上野の無料スポットと美術館・博物館・動物園の無料開放日",
      en: "Free Things to Do in Ueno & Free Museum Days",
      "zh-cn": "上野免费景点与美术馆・博物馆・动物园免费开放日",
    },
    description: {
      ja: "上野でお金をかけずに楽しめる場所と、上野動物園・国立西洋美術館・東京国立博物館などの無料開放日、年齢による入館無料の条件をまとめて紹介。",
      en: "Where to go in Ueno for free, plus free-admission days and age-based free entry at Ueno Zoo, the National Museum of Western Art, the Tokyo National Museum and more.",
      "zh-cn": "介绍上野免费去处，以及上野动物园、国立西洋美术馆、东京国立博物馆等的免费开放日与按年龄免费入场的条件。",
    },
    lead: {
      ja: "上野には、いつでも無料で入れる場所と、日や年齢によって無料になる施設がある。無料日は混雑しやすく、美術館・博物館では特別展・企画展が対象外になる点に注意したい。",
      en: "Some places in Ueno are always free, while others are free on certain days or for certain ages. Free days get crowded, and museums' special exhibitions are not included.",
      "zh-cn": "上野既有随时免费的地方，也有在特定日期或对特定年龄免费的设施。免费日较拥挤，且美术馆・博物馆的特别展・企划展不包括在内。",
    },
    keywords: "無料 タダ 無料開放日 free 免费",
    sections: [
      {
        heading: { ja: "いつでも無料で楽しめる場所", en: "Always free", "zh-cn": "随时免费的地方" },
        text: {
          ja: "上野公園と不忍池は散策自由。国際子ども図書館は入館無料で、子どもから大人まで利用できる。東京都美術館も入館は無料で、展覧会ごとに観覧料がかかる。東京国立博物館の黒田記念館も観覧無料。",
          en: "Ueno Park and Shinobazu Pond are free to stroll. The International Library of Children's Literature is free for all ages. Entry to the Tokyo Metropolitan Art Museum building is free, with charges for individual exhibitions. The Kuroda Memorial Hall of the Tokyo National Museum is also free.",
          "zh-cn": "上野公园与不忍池可自由漫步。国际儿童图书馆免费入馆，大人小孩均可使用。东京都美术馆入馆免费，各展览另行收费。东京国立博物馆的黑田纪念馆也可免费参观。",
        },
        spotIds: ["ueno-park", "bentendo", "kodomo-library", "tobikan"],
        link: {
          href: "/features/free-events",
          label: { ja: "開催中・開催予定の無料イベントを見る", en: "Current & upcoming free events", "zh-cn": "查看正在举办・即将举办的免费活动" },
        },
      },
      {
        heading: { ja: "日付で探す無料開放日", en: "Free days by date", "zh-cn": "按日期查看免费开放日" },
        list: {
          ja: [
            "毎月第2日曜(原則): 国立西洋美術館の常設展",
            "3月20日(開園記念日): 上野動物園",
            "5月4日(みどりの日): 上野動物園、旧岩崎邸庭園",
            "5月18日(国際博物館の日): 国立西洋美術館の常設展",
            "敬老の日: 東京国立博物館の平常展",
            "10月1日(都民の日): 上野動物園、旧岩崎邸庭園",
            "11月3日(文化の日): 東京国立博物館の平常展、国立西洋美術館の常設展",
          ],
          en: [
            "2nd Sunday of each month (in principle): National Museum of Western Art permanent collection",
            "Mar 20 (zoo anniversary): Ueno Zoo",
            "May 4 (Greenery Day): Ueno Zoo, Kyu-Iwasaki-tei Gardens",
            "May 18 (International Museum Day): National Museum of Western Art permanent collection",
            "Respect for the Aged Day (September): Tokyo National Museum regular exhibitions",
            "Oct 1 (Tokyo Citizens' Day): Ueno Zoo, Kyu-Iwasaki-tei Gardens",
            "Nov 3 (Culture Day): Tokyo National Museum regular exhibitions, National Museum of Western Art permanent collection",
          ],
          "zh-cn": [
            "每月第2个周日（原则上）：国立西洋美术馆常设展",
            "3月20日（开园纪念日）：上野动物园",
            "5月4日（绿之日）：上野动物园、旧岩崎邸庭园",
            "5月18日（国际博物馆日）：国立西洋美术馆常设展",
            "敬老日（9月）：东京国立博物馆常设展",
            "10月1日（都民日）：上野动物园、旧岩崎邸庭园",
            "11月3日（文化日）：东京国立博物馆常设展、国立西洋美术馆常设展",
          ],
        },
      },
      {
        heading: { ja: "年齢などで無料になる施設", en: "Free by age", "zh-cn": "按年龄等免费的设施" },
        table: {
          spotIds: ["ueno-zoo", "kahaku", "tnm", "nmwa", "shitamachi-museum", "kyu-iwasaki-tei"],
          fields: ["free", "fee"],
        },
      },
    ],
  },
  {
    slug: "rainy-day",
    label: { ja: "雨の日の上野", en: "Rainy days in Ueno", "zh-cn": "雨天逛上野" },
    title: {
      ja: "雨の日の上野で楽しめる屋内スポット",
      en: "Rainy Day in Ueno: Best Indoor Places",
      "zh-cn": "雨天逛上野｜推荐室内去处",
    },
    description: {
      ja: "雨の日の上野観光に向く屋内スポットを、上野駅からの近さと過ごし方で紹介。公園口から徒歩1分の国立西洋美術館、子連れで楽しめる国立科学博物館、駅直結の商業施設など。",
      en: "Indoor places to enjoy in Ueno when it rains, from the National Museum of Western Art one minute from the station to the family-friendly National Museum of Nature and Science and station shopping.",
      "zh-cn": "按距离上野站远近和游玩方式介绍雨天适合的室内去处：距公园口步行1分钟的国立西洋美术馆、适合亲子的国立科学博物馆、车站内商业设施等。",
    },
    lead: {
      ja: "上野は駅の近くに美術館・博物館が集まり、雨の日でも過ごしやすい。移動を短くしたい場合は、公園口に近い施設から選ぶとよい。月曜は休館が多いので注意したい。",
      en: "Many of Ueno's museums sit close to the station, which makes it a good rainy-day destination. To keep the walk short, start with venues near the Park Exit. Note that many close on Mondays.",
      "zh-cn": "上野的美术馆・博物馆集中在车站附近，雨天也方便游玩。想少走路可优先选择公园口附近的设施。注意周一多数休馆。",
    },
    keywords: "雨 雨の日 屋内 室内 rain indoor 雨天",
    sections: [
      {
        heading: { ja: "上野駅公園口から近い美術館・博物館", en: "Museums near the Park Exit", "zh-cn": "公园口附近的美术馆・博物馆" },
        table: { spotIds: ["nmwa", "ueno-mori", "kahaku", "tobikan", "tnm"], fields: ["access", "hours", "closed"] },
        link: SCHEDULE_LINK,
      },
      {
        heading: { ja: "雨の日に子どもと過ごすなら", en: "With children", "zh-cn": "雨天带孩子" },
        text: {
          ja: "国立科学博物館は常設展が高校生以下無料。国際子ども図書館は入館無料で、小学生以下を対象にした「子どものへや」で絵本や読み物を自由に手に取れる。",
          en: "Permanent exhibitions at the National Museum of Nature and Science are free for high school students and under. The International Library of Children's Literature is free, with a Children's Library room where younger children can pick up picture books freely.",
          "zh-cn": "国立科学博物馆常设展对高中生及以下免费。国际儿童图书馆免费入馆，设有面向小学生及以下儿童的「儿童之屋」，可自由取阅绘本与读物。",
        },
        spotIds: ["kahaku", "kodomo-library"],
        link: {
          href: "/features/kids-events",
          label: { ja: "上野の子連れ・親子イベントを見る", en: "Family events in Ueno", "zh-cn": "查看上野亲子活动" },
        },
      },
      {
        heading: { ja: "買い物・食事で過ごす", en: "Shopping & dining", "zh-cn": "购物・用餐" },
        text: {
          ja: "エキュート上野はJR上野駅構内、上野マルイは上野駅前、松坂屋上野店は上野広小路にある。期間限定の催事やPOP UPもあわせて確認したい。",
          en: "ecute Ueno is inside JR Ueno Station, Ueno Marui is in front of the station and Matsuzakaya Ueno is at Ueno-hirokoji. Check for limited-time fairs and pop-ups too.",
          "zh-cn": "ecute上野位于JR上野站内，上野丸井在站前，松坂屋上野店在上野广小路。也可留意限时活动与快闪店。",
        },
        spotIds: ["ecute-ueno", "ueno-marui", "matsuzakaya-ueno"],
        link: { href: "/popup", label: { ja: "上野のPOP UP情報を見る", en: "Pop-ups in Ueno", "zh-cn": "查看上野快闪店" } },
      },
    ],
  },
  {
    slug: "model-course",
    label: { ja: "観光モデルコース", en: "Itineraries", "zh-cn": "观光路线" },
    title: {
      ja: "上野観光のモデルコース｜半日・子連れ・アート・月曜日",
      en: "Ueno Itineraries: Half-Day, Family, Art and Monday Routes",
      "zh-cn": "上野观光路线｜半日・亲子・艺术・周一",
    },
    description: {
      ja: "上野観光の回り方を4つのモデルコースで紹介。初めての半日コース、上野動物園を中心にした子連れコース、夜間開館を使うアートコース、休館が多い月曜日のコースを順路つきで案内。",
      en: "Four walking routes for Ueno: a first-timer half-day, a family day around Ueno Zoo, an art route using late openings and a Monday plan for when museums are closed.",
      "zh-cn": "用4条路线介绍上野游玩方式：初次半日路线、以上野动物园为主的亲子路线、利用夜间开放的艺术路线，以及多数场馆休息的周一路线。",
    },
    lead: {
      ja: "上野は駅の北西に上野公園、南にアメ横と御徒町が広がり、歩いて回れる。公園側から始めて街へ下りると無駄がない。目的に合わせて選べる4コースを用意した。",
      en: "Ueno is walkable: the park lies northwest of the station, with Ameyoko and Okachimachi to the south. Starting in the park and heading down into town keeps the route simple. Pick from four routes.",
      "zh-cn": "上野适合步行游览：车站西北为上野公园，南侧是阿美横与御徒町。从公园开始再走向街区最顺路。以下4条路线可按目的选择。",
    },
    keywords: "観光 モデルコース 回り方 半日 デート itinerary course route 观光 路线",
    sections: [
      {
        heading: { ja: "初めての上野 半日コース", en: "First visit: half day", "zh-cn": "初次上野 半日路线" },
        list: {
          ja: [
            "JR上野駅公園口を出発",
            "国立西洋美術館、国立科学博物館、東京国立博物館から1館を選んで見学",
            "上野公園の噴水広場から不忍池へ散策し、辯天堂に立ち寄る",
            "アメ横で食べ歩きと買い物。JR御徒町駅から帰路へ",
          ],
          en: [
            "Start at the Park Exit of JR Ueno Station",
            "Visit one museum: Western Art, Nature and Science, or the Tokyo National Museum",
            "Stroll from the fountain plaza down to Shinobazu Pond and Bentendo temple",
            "Snack and shop along Ameyoko, finishing at JR Okachimachi Station",
          ],
          "zh-cn": [
            "从JR上野站公园口出发",
            "从国立西洋美术馆、国立科学博物馆、东京国立博物馆中选择一馆参观",
            "由喷泉广场漫步至不忍池，顺道参观辩天堂",
            "在阿美横品尝小吃、购物，从JR御徒町站返程",
          ],
        },
        link: { href: "/areas/ameyoko", label: { ja: "アメ横の新店・最新情報を見る", en: "Ameyoko guide", "zh-cn": "查看阿美横新店・最新资讯" } },
      },
      {
        heading: { ja: "子連れコース", en: "Family route", "zh-cn": "亲子路线" },
        list: {
          ja: [
            "開園の9時30分に合わせて上野動物園の正門へ。ゾウやゴリラのいる東園から回る",
            "西園でキリンやハシビロコウ、子ども動物園を見学",
            "弁天門から出て不忍池周辺で休憩",
            "体力が残っていれば、国際子ども図書館か国立科学博物館へ",
          ],
          en: [
            "Reach the Main Gate of Ueno Zoo for the 9:30 opening and start with the East Garden (elephants, gorillas)",
            "Move to the West Garden for giraffes, shoebills and the children's zoo",
            "Leave by the Benten Gate and rest around Shinobazu Pond",
            "If everyone still has energy, add the children's library or the National Museum of Nature and Science",
          ],
          "zh-cn": [
            "配合9:30开园抵达上野动物园正门，先逛有大象、大猩猩的东园",
            "前往西园看长颈鹿、鲸头鹳，并参观儿童动物园",
            "从弁天门离开，在不忍池周边休息",
            "如还有体力，可前往国际儿童图书馆或国立科学博物馆",
          ],
        },
        link: { href: "/features/kids-events", label: { ja: "上野の子連れ・親子イベントを見る", en: "Family events in Ueno", "zh-cn": "查看上野亲子活动" } },
      },
      {
        heading: { ja: "金曜・土曜のアートコース", en: "Friday & Saturday art route", "zh-cn": "周五・周六艺术路线" },
        list: {
          ja: [
            "午後に上野の森美術館か東京都美術館の展覧会へ",
            "公園内で休憩",
            "夜20時まで開く東京国立博物館か国立西洋美術館へ。入館は閉館30分前まで",
          ],
          en: [
            "Start in the afternoon with an exhibition at the Ueno Royal Museum or Tokyo Metropolitan Art Museum",
            "Take a break in the park",
            "Finish at the Tokyo National Museum or National Museum of Western Art, open until 20:00 (last entry 30 min before closing)",
          ],
          "zh-cn": [
            "下午参观上野之森美术馆或东京都美术馆的展览",
            "在公园内休息",
            "前往开放至20:00的东京国立博物馆或国立西洋美术馆（闭馆前30分钟停止入馆）",
          ],
        },
        link: SCHEDULE_LINK,
      },
      {
        heading: { ja: "月曜日コース", en: "Monday route", "zh-cn": "周一路线" },
        list: {
          ja: [
            "千代田線湯島駅から旧岩崎邸庭園へ",
            "不忍池と上野公園を散策",
            "アメ横から御徒町へ歩き、2k540などの店をのぞく",
          ],
          en: [
            "From Yushima Station (Chiyoda Line), visit the Kyu-Iwasaki-tei Gardens",
            "Walk around Shinobazu Pond and Ueno Park",
            "Continue through Ameyoko to Okachimachi and browse shops such as those at 2k540",
          ],
          "zh-cn": [
            "从千代田线汤岛站前往旧岩崎邸庭园",
            "漫步不忍池与上野公园",
            "穿过阿美横走到御徒町，逛逛2k540等店铺",
          ],
        },
        link: { href: "/guides/monday", label: { ja: "月曜日に開いている施設を確認する", en: "What's open on Mondays", "zh-cn": "查看周一开放的设施" } },
      },
      {
        heading: { ja: "立ち寄り先の開館時間・休館日", en: "Hours & closing days", "zh-cn": "开放时间・休馆日" },
        table: { spotIds: ["ueno-zoo", "tnm", "nmwa", "kahaku", "tobikan", "ueno-mori", "kodomo-library", "kyu-iwasaki-tei"], fields: ["hours", "closed"] },
      },
    ],
  },
  {
    slug: "station-access",
    label: { ja: "上野駅の出口・アクセス", en: "Station exits & access", "zh-cn": "上野站出口・交通" },
    title: {
      ja: "上野駅の出口ガイド｜動物園・美術館・アメ横への行き方と徒歩時間",
      en: "Which Exit at Ueno Station? Walking Times to the Zoo, Museums & Ameyoko",
      "zh-cn": "上野站出口指南｜前往动物园・美术馆・阿美横的路线与步行时间",
    },
    description: {
      ja: "上野駅のどの出口を使えばよいかを目的地別に案内。上野動物園・国立科学博物館・国立西洋美術館・東京国立博物館などへの最寄り出口と徒歩時間、根津駅・湯島駅が近い施設もわかる。",
      en: "Which exit to use at Ueno Station for each destination, with walking times to Ueno Zoo and the museums, plus places closer to Nezu or Yushima stations.",
      "zh-cn": "按目的地介绍上野站应走哪个出口，附前往上野动物园、国立科学博物馆、国立西洋美术馆、东京国立博物馆等的步行时间，以及离根津站、汤岛站更近的设施。",
    },
    lead: {
      ja: "美術館・博物館や上野動物園の正門へ行くなら、JR上野駅の公園口が近い。不忍池側のしたまちミュージアムは不忍口や京成上野駅が便利。",
      en: "For the museums and the zoo's Main Gate, use the Park Exit of JR Ueno Station. For the Shitamachi Museum by Shinobazu Pond, use the Shinobazu Exit or Keisei Ueno Station.",
      "zh-cn": "前往美术馆・博物馆或上野动物园正门，JR上野站公园口最近。前往不忍池一侧的下町博物馆，走不忍口或从京成上野站更方便。",
    },
    keywords: "上野駅 出口 公園口 不忍口 アクセス 行き方 徒歩 exit access station 出口 交通",
    sections: [
      {
        heading: { ja: "目的地別の最寄り駅・出口と徒歩時間", en: "Exits and walking times", "zh-cn": "各目的地最近车站・出口与步行时间" },
        table: {
          spotIds: ["ueno-zoo", "nmwa", "ueno-mori", "kahaku", "tobikan", "tnm", "geidai", "kodomo-library", "shitamachi-museum", "kyu-iwasaki-tei"],
          fields: ["access"],
        },
      },
      {
        heading: { ja: "上野動物園は3つの門を使い分ける", en: "Ueno Zoo has three gates", "zh-cn": "上野动物园有三个门" },
        list: {
          ja: [
            "正門: 東園側。ゾウ、ホッキョクグマ、トラ、ゴリラに近い",
            "弁天門: 京成上野駅から近い",
            "池之端門: 西園側。根津駅から近く、キリンやハシビロコウを先に見たいときに便利",
          ],
          en: [
            "Main Gate: East Garden side, near the elephants, polar bears, tigers and gorillas",
            "Benten Gate: closest to Keisei Ueno Station",
            "Ikenohata Gate: West Garden side, close to Nezu Station and handy for seeing giraffes and shoebills first",
          ],
          "zh-cn": [
            "正门：东园一侧，靠近大象、北极熊、老虎、大猩猩",
            "弁天门：离京成上野站较近",
            "池之端门：西园一侧，离根津站较近，适合先看长颈鹿与鲸头鹳",
          ],
        },
      },
      {
        heading: { ja: "アメ横・御徒町へ", en: "To Ameyoko & Okachimachi", "zh-cn": "前往阿美横・御徒町" },
        text: {
          ja: "アメ横はJR上野駅と御徒町駅のあいだの高架沿いに続くため、どちらの駅からも歩ける。御徒町駅周辺には、都営大江戸線の上野御徒町駅、銀座線の上野広小路駅、日比谷線の仲御徒町駅もある。",
          en: "Ameyoko runs along the tracks between JR Ueno and Okachimachi stations, so you can start from either. Ueno-okachimachi (Oedo Line), Ueno-hirokoji (Ginza Line) and Naka-okachimachi (Hibiya Line) are also near Okachimachi.",
          "zh-cn": "阿美横沿JR上野站与御徒町站之间的高架延伸，从两站均可步行前往。御徒町站周边还有都营大江户线上野御徒町站、银座线上野广小路站、日比谷线仲御徒町站。",
        },
        link: { href: "/areas/okachimachi", label: { ja: "御徒町の新店・最新情報を見る", en: "Okachimachi guide", "zh-cn": "查看御徒町新店・最新资讯" } },
      },
    ],
  },
  ...AREA_GUIDES,
  GACHI_CHUKA_GUIDE,
]

export const GUIDES_PATH = "/guides"
export const GUIDES_LABEL: Texts = { ja: "上野観光ガイド", en: "Ueno visitor guides", "zh-cn": "上野观光指南" }
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug)
export const guidePath = (guide: Guide) => `${GUIDES_PATH}/${guide.slug}`
export const getGuidesBySpot = (spotId: string) =>
  GUIDES.filter((g) => g.sections.some((s) => s.spotIds?.includes(spotId) || s.table?.spotIds.includes(spotId)))
export const getGuidesByStore = (storeId: string) =>
  GUIDES.filter((g) => g.sections.some((s) => s.storeIds?.includes(storeId)))
