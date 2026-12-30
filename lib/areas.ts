// 「アメ横」「御徒町」等の地名検索向けエリアページの定義。判定は日本語原文で行う
import {
  compareArticles,
  compareEventsBySchedule,
  getArticleSpotIds,
  getEventStatus,
  news,
  spots,
  stores,
} from "@/lib/data"
import { todayStr } from "@/lib/date"
import type { Texts } from "@/lib/i18n"
import { isListedEvent, type NewsArticle } from "@/lib/types"

export interface Area {
  slug: string
  label: Texts
  title: Texts
  description: Texts<(shops: number, events: number) => string>
  lead: Texts
  access: Texts
  // 記事のタイトル・会場・エリアにこの語を含めばエリアの記事とみなす
  // (概要は「御徒町駅から徒歩」等のアクセス表記を含むため対象外)
  keyword: string
  // 店舗・施設は住所の丁目で判定する
  addressPattern: RegExp
}

export const AREAS: Area[] = [
  {
    slug: "ameyoko",
    label: { ja: "アメ横", en: "Ameyoko", "zh-cn": "阿美横" },
    title: {
      ja: "アメ横の新店・イベント・最新情報",
      en: "Ameyoko Guide: New Shops, Events & News",
      "zh-cn": "阿美横新店・活动・最新资讯",
    },
    description: {
      ja: (s, e) =>
        `上野・アメ横周辺の新しいお店${s}件、開催中・開催予定のイベント${e}件と最新ニュースをまとめて紹介。居酒屋・焼肉・ラーメンなどの新店や年末の混雑情報、最寄り駅もわかる。`,
      en: (s, e) =>
        `${s} new shops and restaurants and ${e} current or upcoming events around Ameyoko market in Ueno, Tokyo, plus the latest news and the nearest stations.`,
      "zh-cn": (s, e) =>
        `汇总上野阿美横周边${s}家新店、${e}场正在举办及即将举办的活动与最新新闻，附最近车站信息。`,
    },
    lead: {
      ja: "アメ横(アメヤ横丁)は、JR上野駅と御徒町駅のあいだの高架沿いに続く商店街。アメ横とその周辺(上野4丁目・6丁目)に最近オープンしたお店と、イベント・ニュースをまとめている。",
      en: "Ameyoko (Ameya-Yokocho) is a market street running along the railway tracks between JR Ueno and Okachimachi stations. This page covers recently opened shops in and around Ameyoko (Ueno 4-chome and 6-chome), with events and news.",
      "zh-cn": "阿美横（阿美横丁）是沿JR上野站与御徒町站之间高架铁路延伸的商店街。本页汇总阿美横及周边（上野4丁目・6丁目）近期开业的店铺，以及活动与新闻。",
    },
    access: {
      ja: "JR上野駅、JR御徒町駅、都営大江戸線 上野御徒町駅、東京メトロ銀座線 上野広小路駅、日比谷線 仲御徒町駅",
      en: "JR Ueno, JR Okachimachi, Ueno-okachimachi (Oedo Line), Ueno-hirokoji (Ginza Line) and Naka-okachimachi (Hibiya Line)",
      "zh-cn": "JR上野站、JR御徒町站、都营大江户线上野御徒町站、东京地铁银座线上野广小路站、日比谷线仲御徒町站",
    },
    keyword: "アメ横",
    addressPattern: /台東区上野[46]-/,
  },
  {
    slug: "okachimachi",
    label: { ja: "御徒町", en: "Okachimachi", "zh-cn": "御徒町" },
    title: {
      ja: "御徒町の新店・イベント・最新情報",
      en: "Okachimachi Guide: New Shops, Events & News",
      "zh-cn": "御徒町新店・活动・最新资讯",
    },
    description: {
      ja: (s, e) =>
        `御徒町駅周辺の新しいお店${s}件、開催中・開催予定のイベント${e}件と最新ニュースをまとめて紹介。グルメや2k540の新店、松坂屋上野店の催事、多慶屋の話題まで。`,
      en: (s, e) =>
        `${s} new shops and restaurants and ${e} current or upcoming events around Okachimachi Station in Tokyo, from 2k540 to Matsuzakaya Ueno, plus the latest news.`,
      "zh-cn": (s, e) =>
        `汇总御徒町站周边${s}家新店、${e}场正在举办及即将举办的活动与最新新闻，涵盖2k540、松坂屋上野店等。`,
    },
    lead: {
      ja: "御徒町は上野駅の南隣、松坂屋上野店や多慶屋、ものづくりの店が集まる2k540があるエリア。御徒町駅周辺(上野3丁目・5丁目)に最近オープンしたお店と、イベント・ニュースをまとめている。",
      en: "Okachimachi lies just south of Ueno Station and is home to Matsuzakaya Ueno, the discount store Takeya and the craft arcade 2k540. This page covers recently opened shops around the station (Ueno 3-chome and 5-chome), with events and news.",
      "zh-cn": "御徒町位于上野站南侧，有松坂屋上野店、多庆屋以及汇集手工艺店铺的2k540。本页汇总御徒町站周边（上野3丁目・5丁目）近期开业的店铺，以及活动与新闻。",
    },
    access: {
      ja: "JR御徒町駅、都営大江戸線 上野御徒町駅、東京メトロ銀座線 上野広小路駅、日比谷線 仲御徒町駅",
      en: "JR Okachimachi, Ueno-okachimachi (Oedo Line), Ueno-hirokoji (Ginza Line) and Naka-okachimachi (Hibiya Line)",
      "zh-cn": "JR御徒町站、都营大江户线上野御徒町站、东京地铁银座线上野广小路站、日比谷线仲御徒町站",
    },
    keyword: "御徒町",
    addressPattern: /台東区上野[35]-/,
  },
]

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug)
export const areaPath = (area: Area) => `/areas/${area.slug}`

export const getAreaContents = (area: Area) => {
  const today = todayStr()
  const inArea = (x: { name: string; address: string }) =>
    area.addressPattern.test(x.address) || `${x.name} ${x.address}`.includes(area.keyword)
  const openingNews = news.filter((n) => n.category === "new_opening" || n.category === "renewal")
  const areaStores = stores
    .filter(inArea)
    // 「新しいお店」として掲載するため、以前からある店(オープン日も新店・リニューアルの記事もない店)は除く
    .filter((s) => s.openingDate || openingNews.some((n) => n.relatedStoreIds.includes(s.id)))
    .sort((a, b) => (b.openingDate ?? "").localeCompare(a.openingDate ?? ""))
  const areaSpots = spots.filter(inArea)
  const storeIds = new Set(areaStores.map((s) => s.id))
  const spotIds = new Set(areaSpots.map((s) => s.id))

  const mentions = (n: NewsArticle) =>
    `${n.title} ${n.area} ${n.eventLocation ?? ""}`.includes(area.keyword)

  const events = news
    .filter(isListedEvent)
    .filter((e) => mentions(e) || getArticleSpotIds(e).some((id) => spotIds.has(id)))
    .filter((e) => getEventStatus(e, today) !== "ended")
    .sort((a, b) => compareEventsBySchedule(a, b, today))
  const eventIds = new Set(events.map((e) => e.id))
  // 店舗カードとして掲載済みの新店記事は繰り返さない
  const articles = news
    .filter((n) => mentions(n) && !eventIds.has(n.id))
    .filter((n) => !n.relatedStoreIds.some((id) => storeIds.has(id)))
    .sort(compareArticles)

  return { stores: areaStores, spots: areaSpots, events, articles }
}
