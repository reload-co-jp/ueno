// 店舗ページのアクセス表示に使う周辺の駅。座標は国土地理院の住所検索による
// (路線の中間点が返る上野御徒町・湯島・京成上野は駅の位置に補正)
import type { Texts } from "@/lib/i18n"

export interface Station {
  // /restaurants/station/[key] のURLに使う
  key: string
  name: Texts
  lines: Texts
  lat: number
  lng: number
}

const HIBIYA: Texts = { ja: "東京メトロ日比谷線", en: "Tokyo Metro Hibiya Line", "zh-cn": "东京地铁日比谷线" }
const GINZA: Texts = { ja: "東京メトロ銀座線", en: "Tokyo Metro Ginza Line", "zh-cn": "东京地铁银座线" }
const CHIYODA: Texts = { ja: "東京メトロ千代田線", en: "Tokyo Metro Chiyoda Line", "zh-cn": "东京地铁千代田线" }

export const STATIONS: Station[] = [
  {
    key: "ueno",
    name: { ja: "上野駅", en: "Ueno Station", "zh-cn": "上野站" },
    lines: { ja: "JR・東京メトロ銀座線・日比谷線", en: "JR, Ginza and Hibiya Lines", "zh-cn": "JR・东京地铁银座线・日比谷线" },
    lat: 35.71282,
    lng: 139.7767,
  },
  {
    key: "keisei-ueno",
    name: { ja: "京成上野駅", en: "Keisei Ueno Station", "zh-cn": "京成上野站" },
    lines: { ja: "京成線", en: "Keisei Line", "zh-cn": "京成线" },
    lat: 35.7112,
    lng: 139.774,
  },
  {
    key: "okachimachi",
    name: { ja: "御徒町駅", en: "Okachimachi Station", "zh-cn": "御徒町站" },
    lines: { ja: "JR", en: "JR", "zh-cn": "JR" },
    lat: 35.70693,
    lng: 139.77468,
  },
  {
    key: "ueno-okachimachi",
    name: { ja: "上野御徒町駅", en: "Ueno-okachimachi Station", "zh-cn": "上野御徒町站" },
    lines: { ja: "都営大江戸線", en: "Toei Oedo Line", "zh-cn": "都营大江户线" },
    lat: 35.7079,
    lng: 139.7742,
  },
  { key: "ueno-hirokoji", name: { ja: "上野広小路駅", en: "Ueno-hirokoji Station", "zh-cn": "上野广小路站" }, lines: GINZA, lat: 35.70776, lng: 139.77326 },
  { key: "naka-okachimachi", name: { ja: "仲御徒町駅", en: "Naka-okachimachi Station", "zh-cn": "仲御徒町站" }, lines: HIBIYA, lat: 35.70641, lng: 139.77636 },
  {
    key: "shin-okachimachi",
    name: { ja: "新御徒町駅", en: "Shin-okachimachi Station", "zh-cn": "新御徒町站" },
    lines: { ja: "都営大江戸線・つくばエクスプレス", en: "Toei Oedo Line and Tsukuba Express", "zh-cn": "都营大江户线・筑波快线" },
    lat: 35.70697,
    lng: 139.78193,
  },
  { key: "yushima", name: { ja: "湯島駅", en: "Yushima Station", "zh-cn": "汤岛站" }, lines: CHIYODA, lat: 35.7082, lng: 139.77 },
  { key: "nezu", name: { ja: "根津駅", en: "Nezu Station", "zh-cn": "根津站" }, lines: CHIYODA, lat: 35.71742, lng: 139.76563 },
  { key: "suehirocho", name: { ja: "末広町駅", en: "Suehirocho Station", "zh-cn": "末广町站" }, lines: GINZA, lat: 35.70293, lng: 139.77173 },
  { key: "inaricho", name: { ja: "稲荷町駅", en: "Inaricho Station", "zh-cn": "稻荷町站" }, lines: GINZA, lat: 35.71146, lng: 139.78195 },
  { key: "uguisudani", name: { ja: "鶯谷駅", en: "Uguisudani Station", "zh-cn": "莺谷站" }, lines: { ja: "JR", en: "JR", "zh-cn": "JR" }, lat: 35.72165, lng: 139.77771 },
  { key: "iriya", name: { ja: "入谷駅", en: "Iriya Station", "zh-cn": "入谷站" }, lines: HIBIYA, lat: 35.72056, lng: 139.7845 },
  { key: "minowa", name: { ja: "三ノ輪駅", en: "Minowa Station", "zh-cn": "三之轮站" }, lines: HIBIYA, lat: 35.72934, lng: 139.79118 },
]

interface Point {
  lat: number
  lng: number
}

// 直線距離(m)。上野周辺の狭い範囲なので平面近似で十分
export const distanceMeters = (a: Point, b: Point) => Math.hypot((a.lat - b.lat) * 111_000, (a.lng - b.lng) * 90_400)

// 近い順の駅。座標の誤差があるため距離は50m単位に丸める(最小50m)
export const getNearestStations = (point: Point, limit = 3) =>
  STATIONS.map((station) => ({ station, meters: distanceMeters(point, station) }))
    .sort((a, b) => a.meters - b.meters)
    .slice(0, limit)
    .map(({ station, meters }) => ({ station, meters: Math.max(50, Math.round(meters / 50) * 50) }))
