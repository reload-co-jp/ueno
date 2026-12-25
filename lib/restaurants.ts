// 飲食店の一覧ページ(/restaurants/)。「上野 居酒屋」「御徒町 ラーメン」等の検索向けに、
// ジャンル別 /restaurants/[genre]・エリア別 /restaurants/[area]・その組み合わせ /restaurants/[area]/[genre] を生成する
import { stores } from "@/lib/data"
import type { Texts } from "@/lib/i18n"
import { getNearestStations } from "@/lib/stations"
import { STORE_GENRES, type StoreGenre } from "@/lib/store-genres"
import type { Store } from "@/lib/types"

export const RESTAURANTS_PATH = "/restaurants"
export const RESTAURANTS_LABEL: Texts = { ja: "飲食店をさがす", en: "Places to eat", "zh-cn": "查找餐饮店" }

export interface RestaurantArea {
  key: string
  label: Texts
  // この一覧に含める stores.json の area
  storeAreas: string[]
}

export const RESTAURANT_AREAS: RestaurantArea[] = [
  { key: "ueno-station", label: { ja: "上野駅周辺", en: "Ueno Station Area", "zh-cn": "上野站周边" }, storeAreas: ["上野駅", "上野駅前"] },
  { key: "ameyoko", label: { ja: "アメ横周辺", en: "Ameyoko", "zh-cn": "阿美横周边" }, storeAreas: ["アメ横"] },
  { key: "okachimachi", label: { ja: "御徒町", en: "Okachimachi", "zh-cn": "御徒町" }, storeAreas: ["御徒町"] },
  { key: "ueno-hirokoji", label: { ja: "上野広小路", en: "Ueno-Hirokoji", "zh-cn": "上野广小路" }, storeAreas: ["上野広小路"] },
  { key: "higashi-ueno", label: { ja: "東上野・稲荷町", en: "Higashi-Ueno & Inaricho", "zh-cn": "东上野・稻荷町" }, storeAreas: ["東上野"] },
  { key: "ueno-park", label: { ja: "上野公園・池之端", en: "Ueno Park & Ikenohata", "zh-cn": "上野公园・池之端" }, storeAreas: ["上野公園", "池之端"] },
  { key: "yushima", label: { ja: "湯島", en: "Yushima", "zh-cn": "汤岛" }, storeAreas: ["湯島"] },
  { key: "negishi-iriya", label: { ja: "根岸・入谷・鶯谷", en: "Negishi, Iriya & Uguisudani", "zh-cn": "根岸・入谷・莺谷" }, storeAreas: ["根岸・入谷"] },
]

// 「その他の飲食店」は検索されるまとまりではないため、単独の一覧ページを作らない
export const RESTAURANT_GENRES = STORE_GENRES.filter((g) => g.key !== "other")

// 店舗数が少ない組み合わせは内容の薄いページになるため作らない
const MIN_COMBINATION_STORES = 5

export interface RestaurantFilter {
  area?: RestaurantArea
  genre?: StoreGenre
}

export const getRestaurantArea = (key: string) => RESTAURANT_AREAS.find((a) => a.key === key)
export const getRestaurantGenre = (key: string) => RESTAURANT_GENRES.find((g) => g.key === key)
export const getStoreRestaurantArea = (store: Store) => RESTAURANT_AREAS.find((a) => a.storeAreas.includes(store.area))

const nearestMeters = (store: Store) => getNearestStations(store, 1)[0].meters

// 駅に近い順
export const getRestaurants = ({ area, genre }: RestaurantFilter) =>
  stores
    .filter((s) => s.genre && (!genre || s.genre === genre.key) && (!area || area.storeAreas.includes(s.area)))
    .sort((a, b) => nearestMeters(a) - nearestMeters(b))

export const restaurantsPath = ({ area, genre }: RestaurantFilter) =>
  [RESTAURANTS_PATH, area?.key, genre?.key].filter(Boolean).join("/")

const COMBINATIONS = RESTAURANT_AREAS.flatMap((area) =>
  RESTAURANT_GENRES.map((genre) => ({ area, genre, count: getRestaurants({ area, genre }).length }))
).filter((c) => c.count >= MIN_COMBINATION_STORES)

export const getRestaurantCombinations = ({ area, genre }: RestaurantFilter = {}) =>
  COMBINATIONS.filter((c) => (!area || c.area.key === area.key) && (!genre || c.genre.key === genre.key))

// 生成する全ページの絞り込み条件(sitemap・検索用)
export const RESTAURANT_FILTERS: RestaurantFilter[] = [
  {},
  ...RESTAURANT_GENRES.map((genre) => ({ genre })),
  ...RESTAURANT_AREAS.map((area) => ({ area })),
  ...COMBINATIONS.map(({ area, genre }) => ({ area, genre })),
]

// 「御徒町の居酒屋」「上野・御徒町のラーメン」等のページ名
export const restaurantsHeading = ({ area, genre }: RestaurantFilter): Texts => {
  const place: Texts = area?.label ?? { ja: "上野・御徒町", en: "Ueno & Okachimachi", "zh-cn": "上野・御徒町" }
  const kind: Texts = genre?.label ?? { ja: "飲食店", en: "Places to Eat", "zh-cn": "餐饮店" }
  return {
    ja: `${place.ja}の${kind.ja}一覧`,
    en: `${kind.en} in ${place.en}`,
    "zh-cn": `${place["zh-cn"]}${kind["zh-cn"]}一览`,
  }
}
