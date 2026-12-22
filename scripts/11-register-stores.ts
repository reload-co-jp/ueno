// 公開済みの新店・リニューアル記事から店舗情報を抜き出し、data/stores.json へ登録して記事と紐付ける。
// 実行: pnpm register-stores [--since=YYYY-MM-DD | --all] [--dry-run]
//
// - 対象: category が new_opening / renewal で、relatedStoreIds が空の記事。
//   既定は直近3日の公開分(日次パイプライン用。見送った記事を毎回LLMにかけ直さないため)。
//   --since で開始日を指定、--all で全期間(過去記事の一括登録用)
// - 店舗名・住所・営業時間等は記事本文に書かれた事実だけをLLMで構造化する(推測で埋めない)
// - 緯度経度は国土地理院のジオコーダ(住所検索API)で住所から求める。住所が番地まで無い・上野周辺の範囲外の
//   場合は誤った地図を出さないよう登録しない(記事側はそのまま)
// - 同名店舗が既にあれば新規登録せず紐付けだけ行う
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import type { NewsArticle, Spot, Store } from "@/lib/types"
import { runClaudeJson } from "./lib/claude-cli"

const DATA_DIR = path.join(process.cwd(), "data")
const NEWS_PATH = path.join(DATA_DIR, "news.json")
const STORES_PATH = path.join(DATA_DIR, "stores.json")
const SPOTS_PATH = path.join(DATA_DIR, "spots.json")

// 商業施設・駅ナカ等の館内店舗は記事に館名しか書かれないことが多い。spots.json に無い主な館の住所・座標
const EXTRA_BUILDINGS: { names: string[]; address: string; lat: number; lng: number }[] = [
  { names: ["2k540", "2k540 AKI-OKA ARTISAN"], address: "東京都台東区上野5-9-23", lat: 35.703251, lng: 139.774368 },
  { names: ["アトレ上野", "atre上野"], address: "東京都台東区上野7-1-1", lat: 35.713696, lng: 139.776917 },
  { names: ["PARCO_ya上野", "パルコヤ上野", "PARCO_ya"], address: "東京都台東区上野3-24-6", lat: 35.70697, lng: 139.772964 },
  { names: ["上野駅", "JR上野駅"], address: "東京都台東区上野7-1-1", lat: 35.713696, lng: 139.776917 },
]

const TARGET_CATEGORIES: NewsArticle["category"][] = ["new_opening", "renewal"]

// 店舗カテゴリ。lib/data.ts の GOURMET_STORE_CATEGORIES(グルメ新店特集の判定)と揃える
export const STORE_CATEGORIES = [
  "飲食",
  "カフェ",
  "ドリンク",
  "スイーツ・パン",
  "ショップ",
  "雑貨",
  "美容・健康",
  "宿泊",
  "エンタメ",
  "サービス",
] as const

const STORE_AREAS = ["上野駅", "上野駅前", "上野公園", "上野広小路", "アメ横", "御徒町", "東上野", "湯島", "池之端", "根岸・入谷"]

// 上野・御徒町・湯島周辺の範囲(これを外れる座標はジオコーディングの誤りとみなす)
const AREA_BOUNDS = { latMin: 35.698, latMax: 35.728, lngMin: 139.76, lngMax: 139.795 }

const GEOCODE_INTERVAL_MS = 1000

interface ExtractedStore {
  is_store: boolean
  reason: string
  id: string
  name: string
  category: (typeof STORE_CATEGORIES)[number]
  address: string
  hours: string
  opening_date: string
  official_url: string
  sns: string[]
  area: string
}

const SCHEMA = {
  type: "object",
  properties: {
    is_store: { type: "boolean" },
    reason: { type: "string" },
    id: { type: "string" },
    name: { type: "string" },
    category: { type: "string", enum: [...STORE_CATEGORIES] },
    address: { type: "string" },
    hours: { type: "string" },
    opening_date: { type: "string" },
    official_url: { type: "string" },
    sns: { type: "array", items: { type: "string" } },
    area: { type: "string", enum: STORE_AREAS },
  },
  required: ["is_store", "reason", "id", "name", "category", "address", "hours", "opening_date", "official_url", "sns", "area"],
}

const buildPrompt = (a: NewsArticle) => `あなたは上野エリア地域メディアの店舗データ整理担当。
次の記事から、新しくオープン(またはリニューアルオープン)した「店舗」1件の情報を取り出す。

ルール:
- 記事に書かれている事実だけを使う。書かれていない項目は空文字にする(推測・一般知識で埋めない)。
- is_store: 上野・御徒町・湯島周辺に常設の実店舗(飲食店・物販店・サロン・ホテル・娯楽施設等)が開業した記事ならtrue。
  期間限定のPOP UP、オンライン販売、商品の発売、イベント、オフィス・貸会議室・学校・病院、上野エリア外の店舗、
  閉店・破産だけの記事、店舗が特定できない記事はfalse。reasonに判断理由を短く書く。
- id: 店舗名をローマ字/英語にしたURL用スラッグ(小文字英数字とハイフンのみ、例: "gyoza-bar-fuku-ueno")。
- name: 正式な店舗名(支店名を含む。記事見出しの装飾は除く)。
- address: 記事に書かれた住所(「東京都台東区上野3-27-10 ○○ビル1F」の形。都道府県・区から番地まで)。番地が無ければ書かれた範囲で。
- hours: 営業時間(例: "11:00-23:00"。定休日が書かれていれば続けて書く)。
- opening_date: オープン日(YYYY-MM-DD)。
- official_url: 店舗・運営会社の公式URL(記事本文に明記されたもの)。
- sns: 公式SNSのURL。
- area: 所在地に最も近いエリア名を選ぶ。

記事タイトル: ${a.title}
公開日: ${a.publishedAt.slice(0, 10)}
出典: ${a.sources.join(" ")}

本文:
${a.body.slice(0, 6000)}`

const normalizeName = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s・'"「」『』()（）]/g, "")

// 住所の「区+町名+番地」部分(ビル名・階数を除く)。同じ番地の店舗同士だけを同一候補にする
const streetKey = (address: string) =>
  address
    .normalize("NFKC")
    .replace(/\s/g, "")
    .replace(/丁目/g, "-")
    .match(/(台東区|文京区)[^\d]*\d+[-‐－−]\d+(?:[-‐－−]\d+)?/)?.[0]
    ?.replace(/[‐－−]/g, "-") ?? null

// 同名(表記ゆれ含む)の既存店舗を探す。完全一致、または同じ番地で一方の店名がもう一方を含む場合に同一とみなす
// (「SHEEP MAN」と「SHEEP MAN(シープマン)」、「海咲 上野店」と「海鮮居酒屋 海咲 上野店」等)
const findSameStore = (stores: Store[], name: string, address: string): Store | null => {
  const n = normalizeName(name)
  const exact = stores.find((s) => normalizeName(s.name) === n)
  if (exact) return exact
  const key = streetKey(address)
  if (!key || n.length < 2) return null
  return (
    stores.find((s) => {
      if (streetKey(s.address) !== key) return false
      const m = normalizeName(s.name)
      return m.length >= 2 && (m.includes(n) || n.includes(m))
    }) ?? null
  )
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// 国土地理院 住所検索API。番地レベルまで一致した結果の座標を返す
const geocode = async (address: string): Promise<{ lat: number; lng: number } | null> => {
  const q = address.replace(/\s.*$/, "") // ビル名・階数を落とす
  try {
    const res = await fetch(`https://msearch.gsi.go.jp/address-search/AddressSearch?q=${encodeURIComponent(q)}`)
    if (!res.ok) return null
    const results = (await res.json()) as { geometry: { coordinates: [number, number] }; properties: { title: string } }[]
    const hit = results[0]
    if (!hit) return null
    const [lng, lat] = hit.geometry.coordinates
    const inArea =
      lat >= AREA_BOUNDS.latMin && lat <= AREA_BOUNDS.latMax && lng >= AREA_BOUNDS.lngMin && lng <= AREA_BOUNDS.lngMax
    return inArea ? { lat, lng } : null
  } catch {
    return null
  }
}

// 番地(数字-数字 or 丁目+番地)まで書かれている住所だけをジオコーディング対象にする
const hasStreetNumber = (address: string) =>
  /台東区|文京区/.test(address) && /\d+[-‐－−丁目番]\s*\d+|\d+番地?/.test(address.normalize("NFKC"))

const uniqueId = (base: string, used: Set<string>) => {
  const slug =
    base
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/-{2,}/g, "-") || "store"
  let id = slug
  for (let i = 2; used.has(id); i++) id = `${slug}-${i}`
  used.add(id)
  return id
}

let buildings: { label: string; names: string[]; address: string; lat: number; lng: number }[] = []

const findBuilding = (text: string) => {
  const t = text.normalize("NFKC").toLowerCase()
  return buildings.find((b) => b.names.some((n) => t.includes(n.normalize("NFKC").toLowerCase()))) ?? null
}

const main = async () => {
  const dryRun = process.argv.includes("--dry-run")
  const all = process.argv.includes("--all")
  const since = all
    ? undefined
    : (process.argv.find((a) => a.startsWith("--since="))?.slice("--since=".length) ??
      new Date(Date.now() + 9 * 3600 * 1000 - 3 * 86400 * 1000).toISOString().slice(0, 10))

  const articles = JSON.parse(await readFile(NEWS_PATH, "utf-8")) as NewsArticle[]
  const stores = JSON.parse(await readFile(STORES_PATH, "utf-8")) as Store[]
  const spots = JSON.parse(await readFile(SPOTS_PATH, "utf-8")) as Spot[]
  buildings = [
    ...spots.map((sp) => ({ label: sp.name, names: [sp.name, ...(sp.aliases ?? [])], address: sp.address, lat: sp.lat, lng: sp.lng })),
    ...EXTRA_BUILDINGS.map((b) => ({ label: b.names[0], ...b })),
  ]
  const usedIds = new Set(stores.map((s) => s.id))

  const targets = articles.filter(
    (a) =>
      TARGET_CATEGORIES.includes(a.category) &&
      a.relatedStoreIds.length === 0 &&
      (!since || a.publishedAt.slice(0, 10) >= since)
  )
  console.log(`対象: ${targets.length}件${since ? ` (${since}以降公開)` : ""}${dryRun ? " (dry-run)" : ""}`)

  let registered = 0
  let linked = 0
  const skipped: string[] = []

  for (const [i, article] of targets.entries()) {
    const head = `[${i + 1}/${targets.length}] ${article.id} ${article.title}`
    const info = await runClaudeJson<ExtractedStore>(buildPrompt(article), SCHEMA)
    if (!info) {
      skipped.push(`${head} … LLM抽出失敗`)
      continue
    }
    if (!info.is_store || !info.name) {
      skipped.push(`${head} … 店舗でない(${info.reason})`)
      continue
    }

    const existing = findSameStore(stores, info.name, info.address)
    if (existing) {
      article.relatedStoreIds = [existing.id]
      linked++
      console.log(`${head} → 既存店舗に紐付け: ${existing.id}`)
      continue
    }

    let address = info.address
    let geo: { lat: number; lng: number } | null = null
    if (hasStreetNumber(address)) {
      geo = await geocode(address)
      await sleep(GEOCODE_INTERVAL_MS)
    } else {
      // 番地が無い場合は、住所・店名・記事タイトルに出てくる館名(商業施設・駅・博物館等)の所在地を使う
      const building = findBuilding(`${info.address} ${info.name} ${article.title}`)
      if (building) {
        address = `${building.address} ${building.label}内`
        geo = { lat: building.lat, lng: building.lng }
      }
    }
    if (!geo) {
      skipped.push(`${head} … 住所から位置を特定できない(${info.address || "住所なし"})`)
      continue
    }

    const store: Store = {
      id: uniqueId(info.id, usedIds),
      name: info.name,
      category: info.category,
      address,
      lat: Math.round(geo.lat * 1e6) / 1e6,
      lng: Math.round(geo.lng * 1e6) / 1e6,
      hours: info.hours,
      ...(/^\d{4}-\d{2}-\d{2}$/.test(info.opening_date) ? { openingDate: info.opening_date } : {}),
      officialUrl: info.official_url,
      ...(info.sns.length > 0 ? { sns: info.sns } : {}),
      source: article.sources[0] ?? "",
      area: info.area,
    }
    stores.push(store)
    article.relatedStoreIds = [store.id]
    registered++
    console.log(`${head} → 新規登録: ${store.id} (${store.category} / ${store.address})`)
  }

  console.log(`新規登録 ${registered}件 / 既存店舗に紐付け ${linked}件 / 見送り ${skipped.length}件`)
  for (const s of skipped) console.log(`  見送り: ${s}`)

  if (!dryRun && registered + linked > 0) {
    await writeFile(STORES_PATH, JSON.stringify(stores, null, 2), "utf-8")
    await writeFile(NEWS_PATH, JSON.stringify(articles, null, 2), "utf-8")
  }
}

main()
