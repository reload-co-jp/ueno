// 開催日(eventStartDate/eventEndDate)が未設定のイベント・展示会・POP UP記事に、
// 本文の「イベント情報」欄に明記された開催期間・会場を補完する。
// 実行: pnpm backfill-event-info [--dry-run]
//
// 補完した記事は既に /articles/[id] で公開・インデックスされているため keepArticleUrl を付け、
// URL(canonical)を維持したままイベント一覧・特集・月別アーカイブ・構造化データに反映する。
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import type { NewsArticle } from "@/lib/types"
import { parseEventInfo } from "./lib/parse-event-info"

const NEWS_PATH = path.join(process.cwd(), "data", "news.json")
const TARGET_CATEGORIES: NewsArticle["category"][] = ["event", "exhibition", "popup"]

const main = async () => {
  const dryRun = process.argv.includes("--dry-run")
  const articles = JSON.parse(await readFile(NEWS_PATH, "utf-8")) as NewsArticle[]
  let filled = 0
  let skipped = 0
  for (const article of articles) {
    if (!TARGET_CATEGORIES.includes(article.category)) continue
    if (article.eventStartDate || article.eventEndDate) continue
    const info = parseEventInfo(article)
    if (!info) {
      skipped++
      continue
    }
    article.eventStartDate = info.eventStartDate
    article.eventEndDate = info.eventEndDate
    if (!article.eventLocation && info.eventLocation) article.eventLocation = info.eventLocation
    article.keepArticleUrl = true
    filled++
    console.log(`${article.id}\t${info.eventStartDate}〜${info.eventEndDate}\t${article.eventLocation ?? "-"}\t${article.title}`)
  }
  console.log(`補完 ${filled}件 / 開催期間を読み取れず未補完 ${skipped}件${dryRun ? " (dry-run)" : ""}`)
  if (!dryRun) await writeFile(NEWS_PATH, JSON.stringify(articles, null, 2), "utf-8")
}

main()
