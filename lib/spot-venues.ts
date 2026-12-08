// 施設内の会場(エリア)定義。上野公園のように園内の複数会場でイベントが開かれる施設で、
// 施設ページに会場別のイベント一覧を出すために使う。判定は日本語原文の会場名・タイトルで行う
import type { Texts } from "@/lib/i18n"
import type { NewsArticle } from "@/lib/types"

export interface SpotVenue {
  key: string
  label: Texts
  // 会場名・タイトルにいずれかを含めばこの会場とみなす(定義順に判定)
  match: string[]
}

export interface SpotHubConfig {
  // 施設ページのtitle・見出し(施設名の通称を含めた検索向けの表記)
  heading: Texts
  venues: SpotVenue[]
}

export const SPOT_HUBS: Record<string, SpotHubConfig> = {
  "ueno-park": {
    heading: {
      ja: "上野公園(上野恩賜公園)のイベント情報・開催予定",
      en: "Ueno Park Events: Current & Upcoming",
      "zh-cn": "上野公园(上野恩赐公园)活动资讯・举办预定",
    },
    venues: [
      {
        key: "takenodai",
        label: { ja: "竹の台広場(噴水広場)", en: "Takenodai Plaza (Fountain Plaza)", "zh-cn": "竹之台广场(喷泉广场)" },
        match: ["竹の台", "噴水"],
      },
      {
        key: "benten",
        label: { ja: "弁天門前広場", en: "Bentenmon-mae Plaza", "zh-cn": "弁天门前广场" },
        match: ["弁天門"],
      },
      {
        key: "hakamagoshi",
        label: { ja: "袴腰広場", en: "Hakamagoshi Plaza", "zh-cn": "袴腰广场" },
        match: ["袴腰"],
      },
      {
        key: "pocket",
        label: { ja: "ポケットパーク", en: "Pocket Park", "zh-cn": "口袋公园" },
        match: ["ポケットパーク"],
      },
      {
        key: "shinobazu",
        label: { ja: "不忍池周辺", en: "Around Shinobazu Pond", "zh-cn": "不忍池周边" },
        match: ["不忍池"],
      },
      {
        key: "stage",
        label: { ja: "野外ステージ(水上音楽堂)", en: "Open-air Stage (Suijo Ongakudo)", "zh-cn": "露天舞台(水上音乐堂)" },
        match: ["野外ステージ", "水上音楽堂"],
      },
    ],
  },
}

export const getVenueKey = (config: SpotHubConfig, article: NewsArticle) => {
  const text = `${article.eventLocation ?? ""} ${article.title}`
  return config.venues.find((v) => v.match.some((m) => text.includes(m)))?.key
}
