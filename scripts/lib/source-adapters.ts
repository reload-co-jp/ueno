import { PAGE_SEPARATOR } from "./fetch-raw"

// 一覧ページがJSで描画され、静的HTMLに本文が無いサイト向けのアダプタ。
// 各サイトがページ描画に使っているJSON APIのレスポンスを、
// 「項目ごとに <li><a href=詳細URL><img src=画像>タイトル</a> 日程 説明</li>」形式のHTMLへ変換する。
// 以降は通常のHTMLソースと同じ処理(本文テキスト化・画像候補・詳細リンク候補の抽出)に流す(extract.ts参照)。
// 終了済みの項目はここで落とす(過去分まで返すAPIがあり、LLM入力の上限(MAX_CHARS)を圧迫するため)。

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const stripTags = (s: string): string =>
  s
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()

// 日本時間の今日(YYYYMMDD)。終了済み判定に使う。
const todayJst = (): string =>
  new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10).replace(/-/g, "")

const digits = (s: string | null | undefined): string => (s ?? "").replace(/\D/g, "").slice(0, 8)

interface AdapterItem {
  title: string
  url?: string | null
  image?: string | null
  period?: string
  details?: string
}

const toListHtml = (items: AdapterItem[]): string => {
  const lis = items.map((item) => {
    const img = item.image ? `<img src="${escapeHtml(item.image)}" alt="">` : ""
    const label = `${img}${escapeHtml(item.title)}`
    const head = item.url ? `<a href="${escapeHtml(item.url)}">${label}</a>` : label
    const rest = [item.period, item.details].filter(Boolean).map((s) => escapeHtml(s!)).join(" / ")
    return `<li>${head}${rest ? ` ${rest}` : ""}</li>`
  })
  // <main>で包む: extract.tsの画像候補抽出は本文領域(main/article等)内のimgのみ対象
  return `<html><body><main><ul>\n${lis.join("\n")}\n</ul></main></body></html>`
}

const parseJson = <T>(body: string): T | null => {
  try {
    return JSON.parse(body) as T
  } catch {
    return null
  }
}

// 上野動物園 イベントカレンダー(/api/event/event-list.jsp)
interface ZooEvent {
  href: string
  date: string[] | null
  everyday: unknown
  img: string | null
  headingText: string
  leadText: string | null
  detailList: { heading: string; content?: string; display?: string }[] | null
  isCancelled: boolean
}

export const uenoZooToHtml = (body: string): string => {
  const data = parseJson<{ items: ZooEvent[] }>(body)
  if (!data) return body
  const today = todayJst()
  const items = data.items
    .filter((e) => !e.isCancelled)
    // APIは画像・PDFの添付ファイルもイベントと同列に返すので、詳細ページを持つ項目だけ残す
    .filter((e) => /^(https?:\/\/[^/]+)?\/ueno\/events\/\d+\//.test(e.href ?? ""))
    // 「動物ガイド：〇〇」「スポットガイド：〇〇」は毎日の定例解説で、記事にする価値が無い
    .filter((e) => !/^(動物|スポット)ガイド[：:]/.test(e.headingText))
    .filter((e) => {
      const dates = (e.date ?? []).map(digits)
      return dates.length === 0 || dates.some((d) => d >= today)
    })
    .map((e): AdapterItem => {
      const dates = (e.date ?? []).slice().sort()
      const period = dates.length ? `開催日: ${dates[0]}〜${dates[dates.length - 1]}` : undefined
      const details = [
        e.leadText,
        ...(e.detailList ?? []).map((d) => {
          const v = d.content || d.display
          // 未入力の項目は見出し名がそのまま値に入っていることがある(「開催時間: 開催時間」)
          return v && v !== d.heading ? `${d.heading}: ${v}` : null
        }),
      ]
        .filter(Boolean)
        .join(" ")
      // CMSの装飾記法({{b}}…{{/b}})を除く
      return { title: e.headingText, url: e.href, image: e.img, period, details: details.replace(/\{\{\/?\w+\}\}/g, "") }
    })
  return toListHtml(items)
}

// 松坂屋上野店 イベントカレンダー(/spa_assets/events/ueno.json)
interface MatsuzakayaEvent {
  eventName: string
  eventStartDate: string
  eventEndDate: string
  displayDate: string
  eventUrl: string | null
  comment1: string | null
  comment2: string | null
  eventImage: string | null
}

const MATSUZAKAYA_HALLS = ["全館", "6階 催事場"]
const MATSUZAKAYA_MAJOR_EVENT = /大市|物産展|大北海道展|大九州展/

export const matsuzakayaToHtml = (body: string): string => {
  const data = parseJson<
    { largeEventHallName: string; eventHalls: { eventHallName: string; events: MatsuzakayaEvent[] }[] }[]
  >(body)
  if (!Array.isArray(data)) return body
  const today = todayJst()
  const items: AdapterItem[] = []
  for (const large of data) {
    for (const hall of large.eventHalls) {
      const mainHall = MATSUZAKAYA_HALLS.some((name) => hall.eventHallName.includes(name))
      for (const e of hall.events) {
        // 各階の小規模催事(美術画廊の個展・食品の短期出店等)は件数が多い割に記事にならない。
        // 全館イベントと6階催事場(バレンタイン・大処分市等)、他会場でも館を挙げた催し(歳末大市・物産展)だけ残す
        if (!mainHall && !MATSUZAKAYA_MAJOR_EVENT.test(e.eventName)) continue
        if (digits(e.eventEndDate) < today) continue
        const start = digits(e.eventStartDate)
        const end = digits(e.eventEndDate)
        items.push({
          title: e.eventName,
          url: e.eventUrl || null,
          image: e.eventImage || null,
          period: `会期: ${start}〜${end}(${e.displayDate})`,
          details: [`会場: ${hall.eventHallName}`, e.comment1, e.comment2].filter(Boolean).join(" "),
        })
      }
    }
  }
  return toListHtml(items)
}

// 国立科学博物館 展示一覧(/json/air_query/air_query_api.php)。
// 筑波実験植物園・附属自然教育園(白金台)等の上野以外の施設分も返るため、上野本館分だけ残す。
interface KahakuNews {
  cms_news_id: number
  cms_news_category_major_name: string
  cms_news_category_class_name: string
  title: string
  body: string | null
  thumbnail_file_name: string | null
  preferred_layout_dirname: string | null
  event_schedule: { start_month_date: string | null; end_month_date: string | null }[] | null
}

export const KAHAKU_EXHIBITIONS_FORM: Record<string, string> = {
  cache_id: "news00000070",
  setting_file: "nbb00000070.json",
  block_file: "nabi00216474.json",
  count: "20",
  category__in:
    "tbg_tenji_tokubetsu,tbg_tenji_kikaku,ins_tenji_tokubetsu,ins_tenji_kikaku,tenji_mini,tbg_tenji_mini,sts_tenji_mini,tenji_tokubetsu,tenji_kikaku",
  order: "date_desc",
  not_ues_cache: "true",
  access_url: "https://www.kahaku.go.jp/tenji/exhibitions.html",
}

export const kahakuExhibitionsToHtml = (body: string): string => {
  const data = parseJson<{ json: KahakuNews[] }>(body)
  if (!data?.json) return body
  const today = todayJst()
  const items = data.json
    .filter((n) => n.cms_news_category_major_name === "国立科学博物館")
    .filter((n) => (n.event_schedule ?? []).some((s) => digits(s.end_month_date) >= today))
    .map((n): AdapterItem => {
      const schedule = n.event_schedule ?? []
      const id = `nid${String(n.cms_news_id).padStart(8, "0")}`
      return {
        title: n.title.replace(/\s+/g, " "),
        url: `/${n.preferred_layout_dirname || "tenji-event"}/${id}.html`,
        image: n.thumbnail_file_name ? `/event/albums/${n.cms_news_id}/${n.thumbnail_file_name}` : null,
        period: `会期: ${schedule[0]?.start_month_date ?? ""}〜${schedule[schedule.length - 1]?.end_month_date ?? ""}`,
        details: [n.cms_news_category_class_name, stripTags(n.body ?? "").slice(0, 300)].filter(Boolean).join(" "),
      }
    })
  return toListHtml(items)
}

// 開店閉店.com 東京カテゴリのRSS(複数ページ、PAGE_SEPARATORで連結済み)。
// 区単位の分類が無いため東京全域の記事が来る。本文の住所等から上野エリアの記事だけ残す。
// (サイト内検索 /?s= はrobots.txtで禁止されているため使わない)
const UENO_AREA_PATTERN =
  /台東区(上野|東上野|北上野|台東|池之端|谷中|下谷)|文京区(湯島|根津)|御徒町|アメ横|京成上野|上野駅|上野公園|上野広小路/

export const kaitenHeitenToHtml = (body: string): string => {
  const items: AdapterItem[] = []
  const seen = new Set<string>()
  for (const page of body.split(PAGE_SEPARATOR)) {
    for (const m of page.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const xml = m[1]
      const pick = (tag: string) =>
        xml
          .match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1]
          ?.replace(/^<!\[CDATA\[|\]\]>$/g, "")
          .trim() ?? ""
      const link = pick("link")
      if (!link || seen.has(link)) continue
      const title = stripTags(pick("title")).replace(/&#8211;/g, "–")
      const content = stripTags(pick("content:encoded") || pick("description"))
      if (!UENO_AREA_PATTERN.test(`${title} ${content}`)) continue
      seen.add(link)
      const pubDate = pick("pubDate")
      const published = pubDate ? new Date(pubDate).toISOString().slice(0, 10) : ""
      items.push({
        title,
        url: link,
        period: published ? `掲載日: ${published}` : undefined,
        details: content.slice(0, 400),
      })
    }
  }
  return toListHtml(items)
}

// 上野動物園 お知らせ一覧(/ueno/news/index.html)。静的HTMLだが過去1年分以上が並ぶため、
// 直近の掲載分だけ残す(古いお知らせが下書き化されるのを防ぐ)。
const ZOO_NEWS_DAYS = 30

export const uenoZooNewsToHtml = (body: string): string => {
  const since = new Date(Date.now() + 9 * 60 * 60 * 1000 - ZOO_NEWS_DAYS * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "")
  const items: AdapterItem[] = []
  const seen = new Set<string>()
  for (const m of body.matchAll(/<a class="el-news__item__inner" href="([^"]+)">([\s\S]*?)<\/a>/g)) {
    const [, href, inner] = m
    if (seen.has(href)) continue
    const date = inner.match(/el-news__item__date">\s*([\d.]+)/)?.[1] ?? ""
    if (digits(date) < since) continue
    const tag = stripTags(inner.match(/el-tag__text[^>]*>([\s\S]*?)<\/span>/)?.[1] ?? "")
    const title = stripTags(inner.match(/el-news__item__text">([\s\S]*?)<\/div>/)?.[1] ?? "")
    if (!title) continue
    seen.add(href)
    items.push({ title, url: href, period: `掲載日: ${date}${tag ? ` (${tag})` : ""}` })
  }
  return toListHtml(items)
}

// 東京国立博物館 特別展RSS(r_exhibition ctg_feed)。一覧HTMLは「詳細ページへ」リンクが項目名を持たず、
// LLMが項目と詳細URLを対応付けられないため、項目ごとにlinkを持つRSSから組み立てる。
// 汎用のRSS→HTML変換(extract.ts)はdescriptionを捨てるが、会場・会期はdescription末尾にしか無いので残す。
export const tnmExhibitionsToHtml = (body: string): string => {
  const decode = (s: string) =>
    s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#13;/g, "").replace(/&amp;/g, "&")
  const items: AdapterItem[] = []
  for (const m of body.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const pick = (tag: string) => m[1].match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1]?.trim() ?? ""
    const title = stripTags(decode(pick("title")))
    if (!title) continue
    items.push({ title, url: pick("link") || null, details: stripTags(decode(pick("description"))).slice(0, 600) })
  }
  return toListHtml(items)
}
