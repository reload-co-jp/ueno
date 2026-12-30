// 公開済み記事(data/news.json)のうち本文が短いものを、sources・公式ページの本文を根拠に加筆する。
// 実行: pnpm enrich-articles [最小文字数=1200] [開始ID(中断再開用)] [--since=YYYY-MM-DD(公開日で絞り込み)]
// 1件ごとに保存するため中断・再実行可。新事実が得られない記事はそのまま残す。
// 実行後 pnpm translate で翻訳を更新し、差分を人手で確認すること。
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import type { Category } from "@/lib/types"
import { runClaudeJson } from "./lib/claude-cli"
import {
  BODY_SCHEMA,
  WRITING_RULES,
  collectMaterials,
  formatMaterials,
  formatVenueInfo,
  mergeSources,
  type BodyResult,
  type Material,
} from "./lib/source-materials"

const NEWS_PATH = path.join(process.cwd(), "data", "news.json")
const SINCE = process.argv
  .find((a) => a.startsWith("--since="))
  ?.slice("--since=".length)
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"))
const MIN_LENGTH = Number(args[0] ?? 1200)
const START_ID = args[1]

interface Article {
  id: string
  title: string
  category: Category
  summary: string
  body: string
  publishedAt: string
  sources: string[]
  area: string
  relatedSpotIds: string[]
  eventLocation?: string
  eventOrganizer?: string
  eventOfficialUrl?: string
}

const enrichBody = async (
  article: Article,
  materials: Material[]
): Promise<BodyResult | null> => {
  const prompt = `上野地域メディアの記事執筆担当として、既存記事の本文を加筆する。

ルール:
${WRITING_RULES}
- 参考資料に記事対象の新しい事実が無ければbodyをnullにする。
- 既存本文の構成(見出し・概要・箇条書き情報)と文体を保ち、具体情報を補う。

タイトル: ${article.title}
カテゴリ: ${article.category}
概要: ${article.summary}

既存本文:
${article.body}

会場の情報:
${formatVenueInfo(article)}

参考資料:
${formatMaterials(materials)}

bodyに加筆後の本文全体だけを入れる(前置き・説明は含めない)。used_materialsには根拠に使った資料の番号を入れる。`

  const result = await runClaudeJson<BodyResult>(prompt, BODY_SCHEMA)
  // CLI失敗(利用上限等)を「新情報なし」と区別し、以降の記事を誤スキップしないよう中断する
  if (!result) {
    console.error(
      `中断。再開: pnpm enrich-articles ${MIN_LENGTH} ${article.id}${SINCE ? ` --since=${SINCE}` : ""}`
    )
    process.exit(1)
  }
  return result.body && result.body.trim().length > article.body.length
    ? result
    : null
}

const main = async () => {
  const articles: Article[] = JSON.parse(await readFile(NEWS_PATH, "utf-8"))
  const start = START_ID ? articles.findIndex((a) => a.id === START_ID) : 0
  const targets = articles
    .slice(Math.max(start, 0))
    .filter(
      (a) => a.body.length < MIN_LENGTH && (!SINCE || a.publishedAt >= SINCE)
    )
  console.log(
    `対象: ${targets.length}件 (本文${MIN_LENGTH}字未満${SINCE ? `、${SINCE}以降公開` : ""})`
  )

  for (const [i, article] of targets.entries()) {
    process.stdout.write(
      `[${i + 1}/${targets.length}] ${article.id} ${article.title} ... `
    )
    const materials = await collectMaterials({
      title: article.title,
      category: article.category,
      area: article.area,
      organizer: article.eventOrganizer ?? null,
      sources: article.sources,
      officialUrl: article.eventOfficialUrl ?? null,
    })
    const result = materials.length
      ? await enrichBody(article, materials)
      : null
    if (!result?.body) {
      console.log(materials.length ? "新情報なし" : "取得失敗")
      continue
    }
    const body = result.body.trim()
    console.log(`${article.body.length} → ${body.length}字`)
    article.body = body
    article.sources = mergeSources(
      article.sources,
      materials,
      result.used_materials
    )
    await writeFile(NEWS_PATH, JSON.stringify(articles, null, 2), "utf-8")
  }
}

main()
