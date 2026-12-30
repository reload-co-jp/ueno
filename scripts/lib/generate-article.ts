import type { Category } from "@/lib/types"
import { runClaudeJson } from "./claude-cli"
import {
  BODY_SCHEMA,
  WRITING_RULES,
  formatMaterials,
  type BodyResult,
  type Material,
} from "./source-materials"

// README「9. 記事生成」準拠テンプレート
const TEMPLATES: Partial<Record<Category, string>> = {
  new_opening: `【上野】○○が○月○日にオープン！

## 概要

## 店舗の特徴・主なメニューや商品

## 店舗情報
- 店名
- 住所
- 営業時間
- 定休日
- オープン日
- アクセス`,
  event: `【上野】○○開催！○月○日から○○で

## 概要

## 見どころ・内容

## イベント情報
- 開催期間
- 開催時間
- 休館日
- 場所
- 料金
- 予約・参加方法
- アクセス`,
  exhibition: `【上野】○○開催！○月○日から○○で

## 概要

## 見どころ・内容

## イベント情報
- 開催期間
- 開催時間
- 休館日
- 場所
- 料金
- 予約・参加方法
- アクセス`,
}

export interface ArticleInput {
  category: Category
  title: string
  summary: string
  area: string
  store: string | null
  place: string | null
  address: string | null
  openingDate: string | null
  startDate: string | null
  endDate: string | null
  fee: string | null
  officialUrl: string | null
}

// 失敗時はnull
export const generateArticleBody = async (
  input: ArticleInput,
  materials: Material[],
  venueInfo: string
): Promise<BodyResult | null> => {
  const template = TEMPLATES[input.category]

  const prompt = `上野地域メディアの記事執筆担当として記事本文を書く。

ルール:
${WRITING_RULES}
- 不明な項目は箇条書きから省く。
- 開催期間は「2026年10月23日（金）〜10月25日（日）」のように年から書く。
${template ? `以下のテンプレート構成に従う:\n${template}` : "見出し・概要・箇条書き情報を含む記事構成にする。"}

タイトル: ${input.title}
カテゴリ: ${input.category}
エリア: ${input.area}
概要: ${input.summary}
店舗名: ${input.store ?? "不明"}
施設名: ${input.place ?? "不明"}
住所: ${input.address ?? "不明"}
オープン日: ${input.openingDate ?? "不明"}
開催期間: ${input.startDate ?? "不明"} 〜 ${input.endDate ?? "不明"}
料金: ${input.fee ?? "不明"}
公式URL: ${input.officialUrl ?? "不明"}

会場の情報:
${venueInfo}

参考資料:
${materials.length ? formatMaterials(materials) : "なし"}

bodyに記事本文だけを入れる(前置き・説明は含めない)。used_materialsには本文の根拠に使った資料の番号を入れる。`

  return runClaudeJson<BodyResult>(prompt, BODY_SCHEMA)
}
