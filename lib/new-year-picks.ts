// 年末年始のおすすめイベント特集(編集部の厳選)。lib/new-year.ts の自動一覧とは別に、
// 時期ごとに記事を選んでおすすめポイントを添える。毎年、記事の公開状況に合わせて入れ替える
import { getArticle, getEventStatus } from "@/lib/data"
import { todayStr } from "@/lib/date"
import type { Texts } from "@/lib/i18n"
import { NEW_YEAR_EDITION } from "@/lib/new-year"
import { isEventArticle, type NewsArticle } from "@/lib/types"

export const NEW_YEAR_PICKS_PATH = "/features/new-year-events"
export const NEW_YEAR_PICKS_LABEL: Texts = {
  ja: "年末年始のおすすめイベント",
  en: "Top New Year events",
  "zh-cn": "年末年初推荐活动",
}

export const NEW_YEAR_PICKS_TITLE: Texts = {
  ja: `上野の年末年始おすすめイベント【${NEW_YEAR_EDITION}】初詣・冬ぼたん・獅子舞・広島ふるさと祭り`,
  en: `Best New Year Events in Ueno ${NEW_YEAR_EDITION}: Shrines, Winter Peonies, Lion Dance & Hiroshima Festival`,
  "zh-cn": `上野年末年初推荐活动【${NEW_YEAR_EDITION}】新年参拜・冬牡丹・舞狮・广岛故乡祭`,
}

export interface NewYearPick {
  articleId: string
  point: Texts
}

export interface NewYearPickSection {
  id: string
  heading: Texts
  lead: Texts
  picks: NewYearPick[]
}

export const NEW_YEAR_PICK_SECTIONS: NewYearPickSection[] = [
  {
    id: "year-end",
    heading: { ja: "年末(12月31日まで)", en: "Year-end (through Dec 31)", "zh-cn": "年末(至12月31日)" },
    lead: {
      ja: "年の瀬の上野は、正月の買い出しと公園の催しが重なる。混雑する午後を避け、午前中に回るのがおすすめ。",
      en: "Late December in Ueno means New Year shopping and park events. Go in the morning to avoid the afternoon crowds.",
      "zh-cn": "年末的上野既有年货采购也有公园活动。建议避开拥挤的下午，上午前往。",
    },
    picks: [
      {
        articleId: "628",
        point: {
          ja: "世界のクリスマスがテーマの屋外フェス。クリスマス明けの週末に、公園の噴水前でもう一度クリスマス気分を味わえる。",
          en: "An outdoor festival of Christmas traditions from around the world, held by the park fountain on the weekend after Christmas.",
          "zh-cn": "以世界各地圣诞为主题的户外节庆。圣诞过后的周末，可在公园喷泉前再享圣诞氛围。",
        },
      },
      {
        articleId: "661",
        point: {
          ja: "鈴廣かまぼこ・にんべん・なだ万・美味藤屋がそろう、おせちの買い足しにうってつけの催事。大晦日まで開催。",
          en: "Suzuhiro kamaboko, Ninben, Nadaman and Bimi Fujiya under one roof — handy for topping up your New Year osechi. Runs through New Year's Eve.",
          "zh-cn": "铃广鱼糕、にんべん、なだ万、美味藤屋齐聚，适合补购年菜。持续到除夕。",
        },
      },
      {
        articleId: "650",
        point: {
          ja: "千葉県産「ひめのもち」100%の年末恒例のつきたてのしもち。御徒町で正月用の餅をまとめて用意できる。",
          en: "Freshly pounded noshi-mochi made from 100% Chiba-grown Himenomochi rice — Takeya's year-end tradition for your New Year mochi.",
          "zh-cn": "多庆屋年末惯例的现捣年糕，100%使用千叶县产「ひめのもち」糯米，可在御徒町备好新年年糕。",
        },
      },
    ],
  },
  {
    id: "shogatsu",
    heading: { ja: "大晦日・元日・三が日", en: "New Year's Eve to Jan 3", "zh-cn": "除夕・元旦・新年头三天" },
    lead: {
      ja: "初詣は湯島天満宮と上野東照宮が定番。2日・3日は上野動物園で獅子舞も見られる。元日は動物園や多くの美術館が休みなので、開館日も確認しておきたい。",
      en: "Yushima Tenmangu and Ueno Toshogu are the classic shrine visits, and on Jan 2–3 there is a lion dance at Ueno Zoo. Most museums and the zoo close on Jan 1, so check opening days first.",
      "zh-cn": "新年参拜首选汤岛天满宫和上野东照宫。2日・3日上野动物园还有舞狮表演。元旦动物园和多数美术馆休息，请先确认开放日。",
    },
    picks: [
      {
        articleId: "694",
        point: {
          ja: "学問の神様の初詣。三が日は本殿正面の参拝列に一本化され、途中からの合流はできない。授与品は元日0時から。",
          en: "New Year prayers at the shrine of learning. Through Jan 3 there is a single queue in front of the main hall with no cutting in; amulets from midnight on Jan 1.",
          "zh-cn": "学问之神的新年参拜。头三天统一在本殿正面排队，不可中途插入。护身符元旦0点起授予。",
        },
      },
      {
        articleId: "687",
        point: {
          ja: "干支「未」にちなむもふもふのお守り「祥守」を1月1日9時30分から授与。桃色・水色の各2027体限定なので早めに。",
          en: "Fluffy “Sachi-mamori” amulets for the Year of the Sheep from 9:30 on Jan 1 — limited to 2,027 each in pink and light blue, so go early.",
          "zh-cn": "1月1日9:30起授予生肖「羊」主题的毛绒护身符「祥守」，粉色・浅蓝色各限2027个，建议早去。",
        },
      },
      {
        articleId: "709",
        point: {
          ja: "わらぼっちに包まれた冬ぼたんを元日から公開。東照宮の初詣と合わせて回れる。入苑料は大人1,000円。",
          en: "Winter peonies under straw shelters, open from Jan 1 — easy to combine with a visit to Toshogu. Adults ¥1,000.",
          "zh-cn": "元旦起开放裹着稻草防寒罩的冬牡丹，可与东照宫参拜一并游览。成人门票1,000日元。",
        },
      },
      {
        articleId: "714",
        point: {
          ja: "上野囃子保存会の獅子舞を1月2日・3日の11時から、西園の弁天門前で。上野動物園の初開園日に合わせて楽しめる。",
          en: "The Ueno Hayashi Preservation Society performs a lion dance at 11:00 on Jan 2–3 by the Benten Gate in the West Garden — Ueno Zoo's first opening days of the year.",
          "zh-cn": "1月2日・3日11点起，上野囃子保存会在西园弁天门前表演舞狮，正逢上野动物园新年首个开园日。",
        },
      },
      {
        articleId: "681",
        point: {
          ja: "大晦日はビストロでジャズの生演奏、新年は振る舞い酒と三が日限定のおせち。ホテルで落ち着いて年越ししたい人に。",
          en: "Live jazz in the bistro on New Year's Eve, then celebratory sake and an osechi menu for Jan 1–3 — for a calm hotel New Year.",
          "zh-cn": "除夕小酒馆有爵士现场演奏，新年有贺岁酒和头三天限定年菜，适合想在酒店安静跨年的人。",
        },
      },
    ],
  },
  {
    id: "after-holidays",
    heading: { ja: "1月4日〜成人の日の三連休", en: "Jan 4 to the Coming-of-Age Day weekend", "zh-cn": "1月4日〜成人节三连休" },
    lead: {
      ja: "仕事始めの週末、1月9日〜11日の三連休は上野公園がにぎわう。グルメ、謎解き、ゲームコラボと選択肢が多い。",
      en: "The Jan 9–11 long weekend brings Ueno Park back to life, with food festivals, puzzle hunts and a game-themed café.",
      "zh-cn": "1月9日〜11日三连休上野公园热闹起来，美食节、解谜和游戏联名咖啡馆可供选择。",
    },
    picks: [
      {
        articleId: "679",
        point: {
          ja: "新年恒例の広島グルメ祭り。入場無料で、日本酒100銘柄の利き酒も。早割チケットは12月27日まで。",
          en: "The annual Hiroshima food festival. Free entry, with tastings of 100 sakes; early-bird tasting tickets on sale until Dec 27.",
          "zh-cn": "新年惯例的广岛美食节。免费入场，还可品鉴100款日本酒。早鸟票售至12月27日。",
        },
      },
      {
        articleId: "712",
        point: {
          ja: "『FF』40周年記念カフェが1月8日から。チョコボまんや『FF14』のジャイアントビーバーコロッケなど作品ゆかりのメニューが並ぶ。",
          en: "The Final Fantasy 40th anniversary café opens Jan 8, with themed dishes such as Chocobo buns and FFXIV's Giant Beaver croquettes.",
          "zh-cn": "《最终幻想》40周年纪念咖啡馆1月8日开业，供应陆行鸟包子、《FF14》巨型河狸可乐饼等主题菜单。",
        },
      },
      {
        articleId: "665",
        point: {
          ja: "スマホで遊ぶ都立5園の謎解きが1月7日スタート。上野動物園は所要1〜2時間で、いつもの園内を新鮮に歩ける。",
          en: "A smartphone puzzle hunt across five Tokyo zoos and aquariums starts Jan 7. Ueno Zoo's course takes 1–2 hours.",
          "zh-cn": "用手机游玩的都立5园解谜活动1月7日开始。上野动物园约需1〜2小时，换个方式逛熟悉的园区。",
        },
      },
      {
        articleId: "646",
        point: {
          ja: "標本の超高精細3DCGを大型スクリーンで見るイベント。三連休の3日間、小学4〜6年生向けで、ARTPASSで事前申込。",
          en: "Ultra-high-resolution 3D models of specimens on a big screen, Jan 9–11, for children in grades 4–6. Book on ARTPASS.",
          "zh-cn": "用大屏幕观看标本超高精细3DCG的活动，三连休3天举行，面向小学4〜6年级，需在ARTPASS预约。",
        },
      },
    ],
  },
  {
    id: "exhibitions",
    heading: { ja: "年をまたいで見られる展覧会", en: "Exhibitions open over the holidays", "zh-cn": "跨年可看的展览" },
    lead: {
      ja: "年末に開いている美術館は限られる。会期末が近い展覧会は年明けすぐに混み合うので、開館日を確かめて早めに。",
      en: "Few museums open over the year-end break, and shows nearing their close get busy in early January. Check opening days and go early.",
      "zh-cn": "年末开放的美术馆有限，临近闭幕的展览新年伊始会很拥挤，请确认开放日尽早前往。",
    },
    picks: [
      {
        articleId: "347",
        point: {
          ja: "会期中無休で、12月28日〜31日も開く上野で唯一の美術館。会期は1月10日まで。",
          en: "Open every day of the run — the only Ueno museum open Dec 28–31. Ends Jan 10.",
          "zh-cn": "会期中无休，是上野唯一在12月28日〜31日开放的美术馆。展期至1月10日。",
        },
      },
      {
        articleId: "339",
        point: {
          ja: "ドラクロワからロートレックまで、劇場を描いた版画・素描の小企画展。1月11日まで。国立西洋美術館は1月2日から開館。",
          en: "A small show of prints and drawings of the theatre, from Delacroix to Toulouse-Lautrec. Until Jan 11; the museum reopens Jan 2.",
          "zh-cn": "从德拉克洛瓦到劳特累克，以剧场为题材的版画・素描小型展。至1月11日，国立西洋美术馆1月2日起开馆。",
        },
      },
      {
        articleId: "143",
        point: {
          ja: "テート美術館所蔵のターナー作品を現代美術とともに見る大型展。2月21日まで続くので、混雑する三が日を外すのも手。",
          en: "A major Turner show from Tate, paired with contemporary art. It runs until Feb 21, so you can skip the busy first days of January.",
          "zh-cn": "泰特美术馆藏透纳作品与当代艺术对话的大型展。展期至2月21日，可避开拥挤的新年头几天。",
        },
      },
      {
        articleId: "65",
        point: {
          ja: "オルセー美術館の名品が並ぶ東京都美術館100周年記念展。年明けは1月4日から(この日はオルセー展のみ開館)。",
          en: "Masterpieces from the Musée d'Orsay for the Tokyo Metropolitan Art Museum's centenary. Reopens Jan 4 (only this exhibition is open that day).",
          "zh-cn": "东京都美术馆100周年纪念展，展出奥赛美术馆名作。新年1月4日起开放（当天仅开放奥赛展）。",
        },
      },
    ],
  },
  {
    id: "shopping",
    heading: { ja: "冬休みのショッピング・ポップアップ", en: "Winter-break shopping & pop-ups", "zh-cn": "寒假购物・快闪店" },
    lead: {
      ja: "年明けまで続く期間限定の催し。初売りついでに立ち寄れる。",
      en: "Limited-time events that run into the new year — easy to add to a New Year sale trip.",
      "zh-cn": "持续到新年的限时活动，逛新年促销时可顺路前往。",
    },
    picks: [
      {
        articleId: "669",
        point: {
          ja: "作家10名、200種類・1,000点以上のゆめかわ作品が集まるフェア。1月3日まで。",
          en: "A “dream-kawaii” fair with over 1,000 pieces in 200 designs by 10 artists. Until Jan 3.",
          "zh-cn": "汇集10位作家、200种・1,000件以上梦幻可爱作品的展销会，至1月3日。",
        },
      },
      {
        articleId: "667",
        point: {
          ja: "大谷翔平選手の公式グッズを集めた期間限定ストア。上野マルイ5階で1月5日まで。",
          en: "A pop-up store of official Shohei Ohtani merchandise on the 5th floor of Ueno Marui, until Jan 5.",
          "zh-cn": "汇集大谷翔平官方周边的限时店，上野丸井5楼，至1月5日。",
        },
      },
    ],
  },
]

const isPickVisible = (article: NewsArticle, today: string) =>
  !article.duplicateOf && (!isEventArticle(article) || getEventStatus(article, today) !== "ended")

// 終了したイベントは外し、空になった時期は見出しごと出さない
export const getNewYearPickSections = () => {
  const today = todayStr()
  return NEW_YEAR_PICK_SECTIONS.map((section) => ({
    ...section,
    picks: section.picks.flatMap((pick) => {
      const article = getArticle(pick.articleId)
      return article && isPickVisible(article, today) ? [{ ...pick, article }] : []
    }),
  })).filter((section) => section.picks.length > 0)
}
