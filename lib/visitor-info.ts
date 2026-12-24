// 施設の利用案内(開館時間・休館日・料金・アクセス)。施設ページと /guides/ で共用する。
// 各施設の公式サイトで確認した内容。料金改定等があればsourceを見て更新し、VISITOR_INFO_CHECKED_ATも改める
import type { Texts } from "@/lib/i18n"

export const VISITOR_INFO_CHECKED_AT = "2026-12-25"

export interface VisitorInfo {
  hours?: Texts
  closed?: Texts
  fee?: Texts
  // 無料になる人・日
  free?: Texts
  access?: Texts
  // 休館中などの重要なお知らせ
  notice?: Texts
  source: string
}

const HOLIDAY_JA = "(祝日の場合は開館し、翌平日休館)"

export const VISITOR_INFO: Record<string, VisitorInfo> = {
  "ueno-zoo": {
    hours: {
      ja: "9:30〜17:00(入園は16:00まで)",
      en: "9:30–17:00 (last entry 16:00)",
      "zh-cn": "9:30–17:00（最晚入园16:00）",
    },
    closed: {
      ja: "月曜(祝日・振替休日の場合は翌日)、12月29日〜1月1日。一部の月曜は開園",
      en: "Mondays (Tuesday if Monday is a holiday), Dec 29–Jan 1. Open on some Mondays",
      "zh-cn": "周一（逢节假日则次日休园）、12月29日–1月1日。部分周一开园",
    },
    fee: {
      ja: "一般600円、65歳以上300円、中学生200円",
      en: "Adults ¥600, 65+ ¥300, junior high school students ¥200",
      "zh-cn": "成人600日元，65岁以上300日元，初中生200日元",
    },
    free: {
      ja: "小学6年生まで、都内在住・在学の中学生は無料。3月20日・5月4日・10月1日は全員無料",
      en: "Free for children through elementary school and for junior high students living or studying in Tokyo. Free for everyone on Mar 20, May 4 and Oct 1",
      "zh-cn": "小学生及以下、在东京居住或就读的初中生免费。3月20日、5月4日、10月1日全员免费",
    },
    access: {
      ja: "正門はJR上野駅公園口から徒歩5分、弁天門は京成上野駅から徒歩4分、池之端門は千代田線根津駅から徒歩5分",
      en: "Main Gate: 5 min walk from JR Ueno Station (Park Exit). Benten Gate: 4 min from Keisei Ueno. Ikenohata Gate: 5 min from Nezu (Chiyoda Line)",
      "zh-cn": "正门：JR上野站公园口步行5分钟。弁天门：京成上野站步行4分钟。池之端门：千代田线根津站步行5分钟",
    },
    source: "https://www.tokyo-zoo.net/ueno/visitor-info/tickets/index.html",
  },
  tnm: {
    hours: {
      ja: "9:30〜17:00。金・土曜と、月曜が祝日の場合の日曜は20:00まで(入館は閉館30分前まで)",
      en: "9:30–17:00; until 20:00 on Fridays, Saturdays and Sundays before a Monday holiday (last entry 30 min before closing)",
      "zh-cn": "9:30–17:00；周五・周六及周一为节假日时的周日至20:00（闭馆前30分钟停止入馆）",
    },
    closed: {
      ja: `月曜${HOLIDAY_JA}、年末`,
      en: "Mondays (next weekday if Monday is a holiday), year-end",
      "zh-cn": "周一（逢节假日开馆，次个工作日休馆）、年末",
    },
    fee: {
      ja: "東博コレクション展(平常展) 一般1,000円、大学生500円。特別展は別料金",
      en: "Regular exhibitions: adults ¥1,000, university students ¥500. Special exhibitions charged separately",
      "zh-cn": "常设展：成人1,000日元，大学生500日元。特别展另行收费",
    },
    free: {
      ja: "高校生以下・18歳未満・70歳以上は平常展無料。敬老の日・文化の日・国際博物館の日記念日も平常展無料。黒田記念館は常時無料",
      en: "Regular exhibitions free for high school students and under, under 18 and 70+, and on Respect for the Aged Day, Culture Day and the museum's International Museum Day free day. Kuroda Memorial Hall is always free",
      "zh-cn": "高中生及以下、未满18岁、70岁以上免费参观常设展；敬老日、文化日及国际博物馆日纪念免费日亦免费。黑田纪念馆常年免费",
    },
    access: {
      ja: "JR上野駅公園口・鶯谷駅南口から徒歩10分",
      en: "10 min walk from JR Ueno (Park Exit) or Uguisudani (South Exit)",
      "zh-cn": "JR上野站公园口・莺谷站南口步行10分钟",
    },
    source: "https://www.tnm.jp/modules/r_free_page/index.php?id=113",
  },
  nmwa: {
    hours: {
      ja: "9:30〜17:30。金・土曜は20:00まで(入室は閉室30分前まで)",
      en: "9:30–17:30; until 20:00 on Fridays and Saturdays (last entry 30 min before closing)",
      "zh-cn": "9:30–17:30；周五・周六至20:00（闭馆前30分钟停止入场）",
    },
    closed: {
      ja: `月曜${HOLIDAY_JA}、12月28日〜1月1日`,
      en: "Mondays (next weekday if Monday is a holiday), Dec 28–Jan 1",
      "zh-cn": "周一（逢节假日开馆，次个工作日休馆）、12月28日–1月1日",
    },
    fee: {
      ja: "常設展 一般500円、大学生250円。企画展は別料金",
      en: "Permanent collection: adults ¥500, university students ¥250. Special exhibitions charged separately",
      "zh-cn": "常设展：成人500日元，大学生250日元。企划展另行收费",
    },
    free: {
      ja: "高校生以下・18歳未満・65歳以上は常設展無料。原則毎月第2日曜、5月18日、11月3日も常設展無料",
      en: "Permanent collection free for high school students and under, under 18 and 65+, and in principle on the second Sunday of each month, May 18 and Nov 3",
      "zh-cn": "高中生及以下、未满18岁、65岁以上免费参观常设展；原则上每月第2个周日、5月18日、11月3日亦免费",
    },
    access: {
      ja: "JR上野駅公園口から徒歩1分、京成上野駅から徒歩7分",
      en: "1 min walk from JR Ueno (Park Exit), 7 min from Keisei Ueno",
      "zh-cn": "JR上野站公园口步行1分钟，京成上野站步行7分钟",
    },
    source: "https://www.nmwa.go.jp/jp/visit/",
  },
  kahaku: {
    hours: {
      ja: "9:00〜17:00(最終入場は16:30)",
      en: "9:00–17:00 (last entry 16:30)",
      "zh-cn": "9:00–17:00（最晚入场16:30）",
    },
    closed: {
      ja: "月曜(日・月曜が祝日の場合は火曜)、12月28日〜1月1日。6月頃にくん蒸休館あり",
      en: "Mondays (Tuesday if Sunday or Monday is a holiday), Dec 28–Jan 1, and a fumigation closure around June",
      "zh-cn": "周一（周日或周一为节假日时周二休馆）、12月28日–1月1日。6月前后有熏蒸休馆",
    },
    fee: {
      ja: "常設展 一般・大学生630円。特別展は別料金",
      en: "Permanent exhibitions: adults and university students ¥630. Special exhibitions charged separately",
      "zh-cn": "常设展：成人・大学生630日元。特别展另行收费",
    },
    free: {
      ja: "高校生以下・65歳以上は常設展無料",
      en: "Permanent exhibitions free for high school students and under and 65+",
      "zh-cn": "高中生及以下、65岁以上免费参观常设展",
    },
    access: {
      ja: "JR上野駅公園口から徒歩5分、銀座線・日比谷線上野駅、京成上野駅から徒歩10分",
      en: "5 min walk from JR Ueno (Park Exit); 10 min from Ueno (Ginza/Hibiya lines) or Keisei Ueno",
      "zh-cn": "JR上野站公园口步行5分钟，地铁上野站・京成上野站步行10分钟",
    },
    source: "https://www.kahaku.go.jp/riyou/nyukan-annai/index.html",
  },
  tobikan: {
    hours: {
      ja: "9:30〜17:30。特別展・企画展開催中の金曜は20:00まで(入館は閉館30分前まで)",
      en: "9:30–17:30; until 20:00 on Fridays during special exhibitions (last entry 30 min before closing)",
      "zh-cn": "9:30–17:30；特别展・企划展期间周五至20:00（闭馆前30分钟停止入馆）",
    },
    closed: {
      ja: "第1・第3月曜(祝日の場合は翌平日)、年末年始、整備休館日。特別展・企画展は毎週月曜休室",
      en: "1st and 3rd Mondays (next weekday if a holiday), New Year holidays and maintenance days. Special exhibitions close every Monday",
      "zh-cn": "每月第1・第3个周一（逢节假日则次个工作日）、年末年初、维护休馆日。特别展・企划展每周一休展",
    },
    fee: {
      ja: "入館無料。観覧料は展覧会ごとに異なる",
      en: "Free entry to the building; admission varies by exhibition",
      "zh-cn": "入馆免费，各展览票价不同",
    },
    access: {
      ja: "JR上野駅公園改札から徒歩7分、銀座線・日比谷線上野駅、京成上野駅から徒歩10分",
      en: "7 min walk from JR Ueno (Park Gate); 10 min from Ueno (Ginza/Hibiya lines) or Keisei Ueno",
      "zh-cn": "JR上野站公园检票口步行7分钟，地铁上野站・京成上野站步行10分钟",
    },
    source: "https://www.tobikan.jp/guide/index.html",
  },
  "ueno-mori": {
    hours: {
      ja: "10:00〜17:00(入場は閉館30分前まで)。展示により変更あり",
      en: "10:00–17:00 (last entry 30 min before closing); varies by exhibition",
      "zh-cn": "10:00–17:00（闭馆前30分钟停止入场），因展览而异",
    },
    closed: { ja: "不定休。展示により異なる", en: "Irregular; varies by exhibition", "zh-cn": "不定期休馆，因展览而异" },
    fee: { ja: "展示により異なる", en: "Varies by exhibition", "zh-cn": "因展览而异" },
    access: {
      ja: "JR上野駅公園口から徒歩3分、東京メトロ・京成の上野駅から徒歩5分",
      en: "3 min walk from JR Ueno (Park Exit); 5 min from the metro and Keisei stations",
      "zh-cn": "JR上野站公园口步行3分钟，地铁・京成上野站步行5分钟",
    },
    source: "https://www.ueno-mori.org/about/",
  },
  geidai: {
    hours: {
      ja: "展覧会ごとに異なる",
      en: "Varies by exhibition",
      "zh-cn": "因展览而异",
    },
    closed: {
      ja: "展覧会の会期以外は閉館",
      en: "Closed except during exhibitions",
      "zh-cn": "非展览期间闭馆",
    },
    fee: { ja: "展覧会ごとに異なる", en: "Varies by exhibition", "zh-cn": "因展览而异" },
    access: {
      ja: "JR上野駅公園口・千代田線根津駅1番出口から徒歩10分",
      en: "10 min walk from JR Ueno (Park Exit) or Nezu (Chiyoda Line, Exit 1)",
      "zh-cn": "JR上野站公园口・千代田线根津站1号出口步行10分钟",
    },
    source: "https://museum.geidai.ac.jp/information/",
  },
  "shitamachi-museum": {
    hours: {
      ja: "9:30〜16:30(入館は16:00まで)",
      en: "9:30–16:30 (last entry 16:00)",
      "zh-cn": "9:30–16:30（最晚入馆16:00）",
    },
    closed: {
      ja: "月曜(祝休日の場合は翌平日)、12月29日〜1月3日、特別整理期間",
      en: "Mondays (next weekday if a holiday), Dec 29–Jan 3 and special maintenance periods",
      "zh-cn": "周一（逢节假日则次个工作日）、12月29日–1月3日、特别整理期间",
    },
    fee: {
      ja: "一般300円、小・中・高校生100円",
      en: "Adults ¥300, elementary to high school students ¥100",
      "zh-cn": "成人300日元，中小学生・高中生100日元",
    },
    free: {
      ja: "台東区内在住の高校生相当年齢以下、区内在学の小・中・高校生は無料",
      en: "Free for high-school-age and younger residents of Taito City and students attending school there",
      "zh-cn": "台东区居住的高中生年龄及以下者、区内就读的中小学生・高中生免费",
    },
    access: {
      ja: "京成上野駅から徒歩3分、JR上野駅不忍口から徒歩5分",
      en: "3 min walk from Keisei Ueno, 5 min from JR Ueno (Shinobazu Exit)",
      "zh-cn": "京成上野站步行3分钟，JR上野站不忍口步行5分钟",
    },
    source: "https://www.taitogeibun.net/shitamachi/kannai/riyou/",
  },
  "kodomo-library": {
    hours: { ja: "9:30〜17:00", en: "9:30–17:00", "zh-cn": "9:30–17:00" },
    closed: {
      ja: "月曜、祝日・休日(5月5日は開館)、第3水曜、年末年始",
      en: "Mondays, national holidays (open May 5), 3rd Wednesday of the month, New Year holidays",
      "zh-cn": "周一、节假日（5月5日开馆）、每月第3个周三、年末年初",
    },
    fee: { ja: "無料", en: "Free", "zh-cn": "免费" },
    access: {
      ja: "JR上野駅公園口から徒歩10分、銀座線・日比谷線上野駅7番出口から徒歩15分",
      en: "10 min walk from JR Ueno (Park Exit); 15 min from Ueno (Ginza/Hibiya lines, Exit 7)",
      "zh-cn": "JR上野站公园口步行10分钟，地铁上野站7号出口步行15分钟",
    },
    source: "https://www.kodomo.go.jp/use/date",
  },
  "kyu-iwasaki-tei": {
    hours: {
      ja: "9:00〜17:00(入園は16:30まで)",
      en: "9:00–17:00 (last entry 16:30)",
      "zh-cn": "9:00–17:00（最晚入园16:30）",
    },
    closed: { ja: "12月29日〜1月1日", en: "Dec 29–Jan 1", "zh-cn": "12月29日–1月1日" },
    fee: { ja: "一般400円、65歳以上200円", en: "Adults ¥400, 65+ ¥200", "zh-cn": "成人400日元，65岁以上200日元" },
    free: {
      ja: "小学生以下、都内在住・在学の中学生は無料。5月4日・10月1日は無料公開日",
      en: "Free for elementary school children and under and for junior high students living or studying in Tokyo. Free for everyone on May 4 and Oct 1",
      "zh-cn": "小学生及以下、在东京居住或就读的初中生免费。5月4日、10月1日免费开放",
    },
    access: {
      ja: "千代田線湯島駅1番出口から徒歩3分、銀座線上野広小路駅・大江戸線上野御徒町駅から徒歩10分",
      en: "3 min walk from Yushima (Chiyoda Line, Exit 1); 10 min from Ueno-hirokoji or Ueno-okachimachi",
      "zh-cn": "千代田线汤岛站1号出口步行3分钟，上野广小路站・上野御徒町站步行10分钟",
    },
    source: "https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/index.html",
  },
  "t-bunka": {
    notice: {
      ja: "大規模改修工事のため休館中。主催公演は都内各地の会場で開催している",
      en: "Closed for major renovation. Its own productions are being held at other venues in Tokyo",
      "zh-cn": "因大规模改建工程休馆中。主办演出在东京都内其他会场举行",
    },
    source: "https://www.t-bunka.jp/",
  },
}

export const VISITOR_INFO_LABELS: Record<"hours" | "closed" | "fee" | "free" | "access" | "notice", Texts> = {
  notice: { ja: "お知らせ", en: "Notice", "zh-cn": "通知" },
  hours: { ja: "開館時間", en: "Hours", "zh-cn": "开放时间" },
  closed: { ja: "休館日", en: "Closed", "zh-cn": "休馆日" },
  fee: { ja: "料金", en: "Admission", "zh-cn": "门票" },
  free: { ja: "無料の対象・日", en: "Free admission", "zh-cn": "免费对象・日期" },
  access: { ja: "アクセス", en: "Access", "zh-cn": "交通" },
}
export type VisitorInfoField = keyof typeof VISITOR_INFO_LABELS
