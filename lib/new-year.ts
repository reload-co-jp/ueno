// 年末年始特集のデータ。毎年、各施設の発表に合わせてこのファイルを更新する。
// 開館日の出典は記事688、初詣は694・687、アメ横の混雑は673
import { compareEventsBySchedule, getActiveEventsInRange } from "@/lib/data"
import { todayStr } from "@/lib/date"
import type { Texts } from "@/lib/i18n"

export const NEW_YEAR_PATH = "/features/new-year"
export const NEW_YEAR_LABEL: Texts = {
  ja: "上野の年末年始・初詣",
  en: "Ueno at New Year",
  "zh-cn": "上野年末年初・新年参拜",
}
export const NEW_YEAR_EDITION = "2026-2027"

const EVENTS_START = "2026-12-26"
const EVENTS_END = "2027-01-11"

// 終了後もページは残すが、共通の関連リンクからは外す
export const isNewYearSeason = () => todayStr() <= EVENTS_END

export const HOURS_COLUMNS: Texts[] = [
  { ja: "12/26(土)・27(日)", en: "Dec 26–27", "zh-cn": "12/26–27" },
  { ja: "12/28(月)〜31(木)", en: "Dec 28–31", "zh-cn": "12/28–31" },
  { ja: "1/1(金・祝)", en: "Jan 1", "zh-cn": "1/1" },
  { ja: "1/2(土)・3(日)", en: "Jan 2–3", "zh-cn": "1/2–3" },
  { ja: "1/4(月)", en: "Jan 4", "zh-cn": "1/4" },
]

// HOURS_COLUMNSと同順の開館状況
export const FACILITY_HOURS: { spotId: string; open: boolean[]; note?: Texts }[] = [
  {
    spotId: "ueno-mori",
    open: [true, true, true, true, true],
    note: {
      ja: "シンシナティ美術館展は会期中無休。10時〜17時",
      en: "Cincinnati Art Museum exhibition open daily, 10:00–17:00",
      "zh-cn": "辛辛那提美术馆展会期中无休，10:00–17:00",
    },
  },
  {
    spotId: "tnm",
    open: [false, false, true, true, false],
    note: {
      ja: "1月1日は12時〜20時に開館",
      en: "Open 12:00–20:00 on January 1",
      "zh-cn": "1月1日12:00–20:00开馆",
    },
  },
  { spotId: "nmwa", open: [true, false, false, true, false] },
  { spotId: "kahaku", open: [true, false, false, true, false] },
  {
    spotId: "tobikan",
    open: [false, false, false, false, true],
    note: {
      ja: "1月4日はオルセー展のみ、9時から",
      en: "Musée d'Orsay exhibition only on January 4, from 9:00",
      "zh-cn": "1月4日仅开放奥赛美术馆展，9:00起",
    },
  },
  {
    spotId: "ueno-zoo",
    open: [true, false, false, true, false],
    note: {
      ja: "1月2日は9時30分開園。東園・西園間のシャトルバスは運休中",
      en: "Opens 9:30 on January 2. The East–West Garden shuttle bus is suspended",
      "zh-cn": "1月2日9:30开园。东园・西园间接驳巴士停运中",
    },
  },
]

export const HATSUMODE: { articleId: string; name: Texts; points: Texts<string[]> }[] = [
  {
    articleId: "694",
    name: { ja: "湯島天満宮(湯島天神)", en: "Yushima Tenmangu (Yushima Tenjin)", "zh-cn": "汤岛天满宫（汤岛天神）" },
    points: {
      ja: [
        "1月3日(日)までは本殿正面の参拝列に並んで参拝。途中からの合流は不可",
        "お守り・御札の授与は12月31日が8時30分〜22時、元日が0時〜21時、2日・3日が8時〜21時、4日〜7日が8時〜20時",
        "御朱印は1月25日(月)まですべて書き置き",
        "お手洗いは境内の外。並ぶ前に済ませておきたい",
      ],
      en: [
        "Through January 3, visitors join a single line in front of the main hall; you cannot cut in partway",
        "Amulets: 8:30–22:00 on Dec 31, 0:00–21:00 on Jan 1, 8:00–21:00 on Jan 2–3, 8:00–20:00 on Jan 4–7",
        "Goshuin stamps are pre-written sheets only through January 25",
        "Restrooms are outside the grounds, so go before lining up",
      ],
      "zh-cn": [
        "1月3日前须在本殿正面排队参拜，不可中途插入",
        "护身符・神札授予时间：12月31日8:30–22:00，元旦0:00–21:00，2–3日8:00–21:00，4–7日8:00–20:00",
        "御朱印在1月25日前均为预先写好的纸张",
        "洗手间在境外，请在排队前使用",
      ],
    },
  },
  {
    articleId: "687",
    name: { ja: "上野東照宮", en: "Ueno Toshogu Shrine", "zh-cn": "上野东照宫" },
    points: {
      ja: [
        "2027年の干支「未」にちなむお守り「祥守」を1月1日9時30分から授与",
        "初穂料1,500円。桃色・水色の各2027体限定で、1人合計2体まで",
        "JR上野駅公園口から徒歩約10分",
      ],
      en: [
        "“Sachi-mamori” amulets for 2027, the Year of the Sheep, available from 9:30 on January 1",
        "¥1,500 each; limited to 2,027 each in pink and light blue, two per person in total",
        "About a 10-minute walk from the Park Exit of JR Ueno Station",
      ],
      "zh-cn": [
        "1月1日9:30起授予2027年生肖「羊」主题护身符「祥守」",
        "初穗料1,500日元。粉色・浅蓝色各限2027个，每人合计最多2个",
        "从JR上野站公园口步行约10分钟",
      ],
    },
  },
]

export const AMEYOKO_ARTICLE_ID = "673"
export const AMEYOKO_CROWDS: Texts<string[]> = {
  ja: [
    "狙い目は午前9〜10時台。11時台から人出が急増する",
    "12月28日・29日は18〜19時台がピーク",
    "12月30日は14〜19時台まで混雑が続く。11時より前がおすすめ",
    "12月31日は14時台がピーク。早じまいや売り切れに注意",
  ],
  en: [
    "Best time: 9:00–11:00. Crowds surge from around 11:00",
    "Dec 28–29: busiest between 18:00 and 20:00",
    "Dec 30: crowded from 14:00 through 20:00; go before 11:00",
    "Dec 31: peaks around 14:00; watch for early closing and sold-out items",
  ],
  "zh-cn": [
    "推荐上午9–10点时段前往，11点起人流激增",
    "12月28日・29日18–19点时段为高峰",
    "12月30日14–19点时段持续拥挤，建议11点前前往",
    "12月31日14点时段为高峰，注意提前打烊及售罄",
  ],
}

export const HOURS_ARTICLE_ID = "688"

// 出典として個別に紹介する記事は繰り返さず、展覧会は展覧会スケジュールに譲る
export const getNewYearEvents = () => {
  const today = todayStr()
  return getActiveEventsInRange(EVENTS_START, EVENTS_END, today)
    .filter((e) => ["event", "sale", "campaign"].includes(e.category))
    .sort((a, b) => compareEventsBySchedule(a, b, today))
}

