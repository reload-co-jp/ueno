// 飲食店の料理ジャンル。店舗一覧(/stores/)のジャンル別表示と、施設・スポット一覧からの導線に使う
import { stores } from "@/lib/data"
import type { Texts } from "@/lib/i18n"
import type { Store } from "@/lib/types"

export interface StoreGenre {
  key: string
  label: Texts
}

// 並び順がそのまま表示順になる
export const STORE_GENRES: StoreGenre[] = [
  { key: "izakaya", label: { ja: "居酒屋", en: "Izakaya", "zh-cn": "居酒屋" } },
  { key: "yakitori", label: { ja: "焼き鳥・もつ焼き", en: "Yakitori & Motsuyaki", "zh-cn": "烤鸡串・烤内脏" } },
  { key: "yakiniku", label: { ja: "焼肉・ジンギスカン", en: "Yakiniku & Grilled Lamb", "zh-cn": "烤肉・成吉思汗烤羊肉" } },
  { key: "sushi", label: { ja: "寿司", en: "Sushi", "zh-cn": "寿司" } },
  { key: "japanese", label: { ja: "和食・うなぎ・鍋", en: "Japanese, Eel & Hot Pot", "zh-cn": "日本料理・鳗鱼・火锅" } },
  { key: "tonkatsu-tempura", label: { ja: "とんかつ・天ぷら", en: "Tonkatsu & Tempura", "zh-cn": "炸猪排・天妇罗" } },
  { key: "soba-udon", label: { ja: "そば・うどん", en: "Soba & Udon", "zh-cn": "荞麦面・乌冬面" } },
  { key: "ramen", label: { ja: "ラーメン", en: "Ramen", "zh-cn": "拉面" } },
  { key: "okonomiyaki", label: { ja: "お好み焼き・もんじゃ", en: "Okonomiyaki & Monja", "zh-cn": "御好烧・文字烧" } },
  { key: "shokudo", label: { ja: "食堂・定食", en: "Diners & Set Meals", "zh-cn": "食堂・套餐" } },
  { key: "curry", label: { ja: "カレー", en: "Curry", "zh-cn": "咖喱" } },
  { key: "western", label: { ja: "洋食・イタリアン・フレンチ", en: "Western, Italian & French", "zh-cn": "西餐・意大利菜・法国菜" } },
  { key: "chinese", label: { ja: "中華料理", en: "Chinese", "zh-cn": "中国菜" } },
  { key: "korean", label: { ja: "韓国料理", en: "Korean", "zh-cn": "韩国料理" } },
  { key: "asian", label: { ja: "アジア・エスニック料理", en: "South, Southeast & West Asian", "zh-cn": "亚洲・异国料理" } },
  { key: "fastfood", label: { ja: "ファストフード", en: "Fast Food", "zh-cn": "快餐" } },
  { key: "cafe", label: { ja: "カフェ・喫茶店", en: "Cafés", "zh-cn": "咖啡馆" } },
  { key: "sweets-bakery", label: { ja: "スイーツ・パン", en: "Sweets & Bakeries", "zh-cn": "甜品・面包" } },
  { key: "bar", label: { ja: "バー", en: "Bars", "zh-cn": "酒吧" } },
  { key: "other", label: { ja: "その他の飲食店", en: "Other Places to Eat", "zh-cn": "其他餐饮店" } },
]

export const getStoreGenre = (store: Store) => STORE_GENRES.find((g) => g.key === store.genre)

export const getStoresByGenre = () =>
  STORE_GENRES.map((genre) => ({ genre, stores: stores.filter((s) => s.genre === genre.key) })).filter(
    (g) => g.stores.length > 0
  )

export const storeGenrePath = (genre: StoreGenre) => `/stores#genre-${genre.key}`

export const FOOD_LICENSE_NOTE: Texts = {
  ja: "台東区「食品衛生営業施設一覧」(2026年11月末時点、CC BY)を加工して作成。営業時間・定休日は未確認で、移転・閉店している場合もあるため、来店前に店舗へ確認すること。",
  en: "Adapted from Taito City's register of licensed food businesses (as of the end of November 2026, CC BY). Opening hours are not verified and the shop may have moved or closed, so please check before visiting.",
  "zh-cn": "根据台东区「食品卫生营业设施一览」（截至2026年11月底，CC BY）加工制作。营业时间与休息日未经确认，店铺也可能已搬迁或停业，前往前请先向店铺确认。",
}
