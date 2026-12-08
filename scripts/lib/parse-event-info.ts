// 記事本文の「イベント情報」欄(「- 開催期間：2026年10月23日（金）〜10月25日（日）」等)から
// 開催日・会場を構造化する。本文に明記された日付のみを使い、終了日が読み取れない
// (「9月19日〜」のような終了日未定の表記等)場合は推測せずnullを返す。
import type { NewsArticle } from "@/lib/types"

// 優先度順。「期間」は応募・配布期間等にも使われるため最後
const DATE_LABELS = ["開催期間", "開催日時", "開催日程", "開催日", "会期", "日時", "日程", "期間"]
const LOCATION_LABELS = ["開催場所", "場所", "会場"]

const labelLine = (labels: string[]) =>
  new RegExp(`^\\s*[-・*]?\\s*(?:\\*\\*)?(${labels.join("|")})(?:\\*\\*)?\\s*[：:]\\s*(.+)$`)

const pad = (n: number) => String(n).padStart(2, "0")
const toIso = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`
const DAY_MS = 24 * 60 * 60 * 1000

// 「2026年10月23日」「10月25日」「〜25日」形式の日付を出現順に取り出す
const DATE_TOKEN = /(?:(\d{4})\s*年\s*[）)]?\s*)?(?:(\d{1,2})\s*月\s*)?(\d{1,2})\s*日/g
const OPEN_ENDED = /^\s*(?:[（(][^）)]*[）)])?\s*[〜～~]\s*(?:[（(][^）)]*[）)])?\s*$/

const parseDates = (raw: string): { start: string; end: string } | null => {
  // 和暦の併記「2026年（令和8年）」は西暦のみ残す
  const value = raw.replace(/[（(]\s*令和\s*\d+\s*年\s*[）)]/g, "").replace(/令和\s*\d+\s*年\s*(?=[（(]\s*\d{4})/g, "")
  // 毎年の定例行事・開始日不明(「〜10月21日」「22日まで」)は会期を特定できないため扱わない
  if (/毎年|毎月|毎週|まで/.test(value) || /^\s*[〜～~]/.test(value)) return null
  const tokens = [...value.matchAll(DATE_TOKEN)]
  if (tokens.length === 0) return null
  // 年月の無い「25日」は直前に範囲記号・区切りがある場合のみ(「第25日」等の誤検出を避ける)
  const valid = tokens.filter((t, i) => {
    if (t[2]) return true
    if (i === 0) return false
    const before = value.slice(0, t.index).trimEnd()
    return /[〜～~\-–—・、,]$/.test(before)
  })
  // 開始日は年まで明記されている場合のみ(年を推測しない)
  if (valid.length === 0 || !valid[0][1] || !valid[0][2]) return null

  let year = Number(valid[0][1])
  let month = Number(valid[0][2])
  const dates: Date[] = []
  for (const t of valid) {
    const explicitYear = t[1] ? Number(t[1]) : undefined
    const m = t[2] ? Number(t[2]) : month
    const d = Number(t[3])
    let y = explicitYear ?? year
    const prev = dates.at(-1)
    if (!explicitYear && prev && new Date(y, m - 1, d) < prev) y++
    const date = new Date(y, m - 1, d)
    if (date.getMonth() !== m - 1 || date.getDate() !== d) return null
    dates.push(date)
    year = y
    month = m
  }
  // 「9月19日〜」のように終了日が書かれていない期間表記は扱わない
  const last = valid.at(-1)!
  const rest = value.slice(last.index! + last[0].length)
  if (OPEN_ENDED.test(rest) || /^\s*(?:[（(][^）)]*[）)])?\s*[〜～~]\s*[（(]?(?:未定|詳細不明|不明)/.test(rest)) return null

  const start = dates[0]
  const end = dates.reduce((a, b) => (b > a ? b : a))
  if (dates.some((d) => d < start)) return null
  if (end.getTime() - start.getTime() > 400 * DAY_MS) return null
  const iso = (d: Date) => toIso(d.getFullYear(), d.getMonth() + 1, d.getDate())
  return { start: iso(start), end: iso(end) }
}

const cleanLocation = (value: string) =>
  value
    .replace(/\*\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()

export type ParsedEventInfo = {
  eventStartDate: string
  eventEndDate: string
  eventLocation?: string
}

export const parseEventInfo = (
  article: Pick<NewsArticle, "body">
): ParsedEventInfo | null => {
  const lines = article.body.split("\n")
  const dateRe = labelLine(DATE_LABELS)
  const locationRe = labelLine(LOCATION_LABELS)
  // 「開催期間」等のラベル優先度順に、最初に読み取れた行を採用する
  let dates: { start: string; end: string } | null = null
  for (const label of DATE_LABELS) {
    for (const line of lines) {
      const m = line.match(dateRe)
      if (m && m[1] === label) {
        dates = parseDates(m[2])
        if (dates) break
      }
    }
    if (dates) break
  }
  if (!dates) return null
  const locationLine = lines.map((l) => l.match(locationRe)).find(Boolean)
  const location = locationLine ? cleanLocation(locationLine[2]) : undefined
  return {
    eventStartDate: dates.start,
    eventEndDate: dates.end,
    ...(location && !/不明|未定|未公表/.test(location) ? { eventLocation: location } : {}),
  }
}
