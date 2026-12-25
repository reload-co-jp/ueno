import type { NewsArticle, Spot, Store } from "@/lib/types"
import { runClaudeJson } from "./claude-cli"

// README「7. 重複管理」準拠
// 判定に使う要素: 店舗名・住所・電話番号・URL・緯度経度・LLMによる判定

// 表記ゆれ吸収のための正規化(全角/半角統一、スペース・記号除去、店舗接尾辞除去)
export const normalizeName = (name: string): string =>
  name
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\u3000・.,、。]/g, "")
    .replace(/(店|支店|shop|store)$/g, "")

// レーベンシュタイン距離ベースの類似度(0〜1)
export const similarity = (a: string, b: string): number => {
  const s1 = normalizeName(a)
  const s2 = normalizeName(b)
  if (!s1 || !s2) return 0
  if (s1 === s2) return 1

  const dp: number[][] = Array.from({ length: s1.length + 1 }, (_, i) =>
    Array.from({ length: s2.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  )
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      dp[i][j] =
        s1[i - 1] === s2[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    }
  }
  const distance = dp[s1.length][s2.length]
  return 1 - distance / Math.max(s1.length, s2.length)
}

// 「東京都美術館開館100周年記念 ○○展」のように片方が接頭辞付きの長いタイトルの場合、
// レーベンシュタイン類似度は低く出るため、正規化後の包含関係も別途チェックする
export const titleOverlaps = (a: string, b: string): boolean => {
  const na = normalizeName(a)
  const nb = normalizeName(b)
  const MIN_OVERLAP_LENGTH = 8 // 短すぎる共通部分での誤マージを避ける
  if (na.length < MIN_OVERLAP_LENGTH || nb.length < MIN_OVERLAP_LENGTH) return false
  return na.includes(nb) || nb.includes(na)
}

// 「別ソースだが同一実体を指す記事タイトルか」の判定(表記ゆれ・接頭辞違いを吸収)
export const isSameArticle = (titleA: string, titleB: string): boolean =>
  similarity(titleA, titleB) >= 0.7 || titleOverlaps(titleA, titleB)

const normalizeUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "")

export type MatchLevel = "exact" | "likely" | "ambiguous" | "none"

export interface MatchResult {
  entity: Store | Spot
  level: MatchLevel
  reason: string
  nameSimilarity: number
}

// ルールベースの一致判定(README準拠の要素を優先順に確認)
export const matchEntity = (
  candidateName: string,
  candidateUrl: string | null,
  candidateAddress: string | null,
  existing: (Store | Spot)[]
): MatchResult[] => {
  return existing
    .map((entity) => {
      const nameSim = similarity(candidateName, entity.name)

      if (candidateUrl && normalizeUrl(candidateUrl) === normalizeUrl(entity.officialUrl)) {
        return { entity, level: "exact" as const, reason: "公式URL一致", nameSimilarity: nameSim }
      }
      if (
        candidateAddress &&
        "address" in entity &&
        // 同じ番地・ビルに別の店が入ることは多いため、店舗は店名も似ている場合だけ住所一致で同一とみなす
        (!("category" in entity) || nameSim >= 0.3) &&
        candidateAddress.replace(/\s/g, "") === entity.address.replace(/\s/g, "")
      ) {
        return { entity, level: "exact" as const, reason: "住所一致", nameSimilarity: nameSim }
      }
      if (nameSim >= 0.85) {
        return { entity, level: "likely" as const, reason: "店舗名類似度高", nameSimilarity: nameSim }
      }
      if (nameSim >= 0.5) {
        return { entity, level: "ambiguous" as const, reason: "店舗名部分一致", nameSimilarity: nameSim }
      }
      return { entity, level: "none" as const, reason: "", nameSimilarity: nameSim }
    })
    .filter((r) => r.level !== "none")
    .sort((a, b) => b.nameSimilarity - a.nameSimilarity)
}

export interface DuplicateJudgePair {
  key: string
  candidateName: string
  candidateContext: string
  existingName: string
  existingContext: string
}

const JUDGE_SCHEMA = {
  type: "object",
  properties: {
    judgements: {
      type: "array",
      items: {
        type: "object",
        properties: {
          index: { type: "number" },
          isSame: { type: "boolean" },
        },
        required: ["index", "isSame"],
      },
    },
  },
  required: ["judgements"],
}

const BATCH_CHUNK_SIZE = 50 // 1リクエストのペア数上限(プロンプト肥大化を避ける)

// ambiguousな候補のみLLMに最終判定を委ねる(README「LLMによる判定」)。
// 呼び出し元でペアをユニーク化(同一候補×既存Entityは1度だけ)した上で渡すこと。
// 1件ずつ`claude -p`を起動すると件数分のプロセス起動コスト・システムプロンプト分の
// トークンが重複するため、チャンク単位でまとめて1回のJSON構造化出力で判定する。
export const llmJudgeDuplicateBatch = async (
  pairs: DuplicateJudgePair[]
): Promise<Map<string, boolean>> => {
  const result = new Map<string, boolean>()
  for (let i = 0; i < pairs.length; i += BATCH_CHUNK_SIZE) {
    const chunk = pairs.slice(i, i + BATCH_CHUNK_SIZE)
    const prompt = `以下の店舗・施設ペアがそれぞれ同一の実体を指すかを判定する。表記ゆれ(全角半角/スペース/支店表記など)は同一とみなす。各ペアについてindexとisSameを回答せよ。
${chunk.map((p, i) => `${i + 1}. A: ${p.candidateName} (${p.candidateContext}) / B: ${p.existingName} (${p.existingContext})`).join("\n")}`

    const res = await runClaudeJson<{ judgements: { index: number; isSame: boolean }[] }>(
      prompt,
      JUDGE_SCHEMA
    )
    for (const j of res?.judgements ?? []) {
      const pair = chunk[j.index - 1]
      if (pair) result.set(pair.key, j.isSame)
    }
  }
  return result
}

const ARTICLE_DUP_SCHEMA = {
  type: "object",
  properties: {
    results: {
      type: "array",
      items: {
        type: "object",
        properties: {
          index: { type: "number" },
          duplicateOf: { type: "string" },
        },
        required: ["index", "duplicateOf"],
      },
    },
  },
  required: ["results"],
}

// 同一ページを再抽出するとLLM抽出が非決定的なためタイトル表記が毎回変わり
// (例:「都民の日（10月1日）無料公開」→「都民の日は入園が無料」)、isSameArticleのタイトル類似度では拾えない。
// タイトル一致しなかった候補のみ、公開済み記事一覧と照合させて同一内容の記事idをLLMに答えさせる。
// 公開済み側はタイトルのみ(プロンプト肥大化を避ける)、候補側は要約も渡す。
// 戻り値: 候補のindex(0始まり) -> 同一内容の公開済み記事id
export const llmFindDuplicateArticles = async (
  candidates: { title: string; summary: string }[],
  existing: Pick<NewsArticle, "id" | "title" | "category" | "sources">[]
): Promise<Map<number, string>> => {
  const result = new Map<number, string>()
  if (candidates.length === 0 || existing.length === 0) return result

  const existingIds = new Set(existing.map((e) => e.id))
  const existingList = existing
    .map((e) => `${e.id}: [${e.category}] ${e.title} (${e.sources.map((s) => new URL(s).hostname).join(",")})`)
    .join("\n")

  for (let i = 0; i < candidates.length; i += BATCH_CHUNK_SIZE) {
    const chunk = candidates.slice(i, i + BATCH_CHUNK_SIZE)
    const prompt = `新規記事候補それぞれについて、公開済み記事の中に同一の内容(同じ店舗の同じ出店・同じイベント・同じキャンペーン・同じお知らせ等)を報じた記事があればそのidを、無ければ空文字をduplicateOfに回答せよ。タイトル表記の違い・情報源の違いは問わない。同じ施設でも別の催し・別の月・別の回は別内容とする。
# 公開済み記事
${existingList}

# 新規記事候補
${chunk.map((c, j) => `${j + 1}. ${c.title} — ${c.summary}`).join("\n")}`

    const res = await runClaudeJson<{ results: { index: number; duplicateOf: string }[] }>(
      prompt,
      ARTICLE_DUP_SCHEMA
    )
    for (const r of res?.results ?? []) {
      if (chunk[r.index - 1] && existingIds.has(r.duplicateOf)) result.set(i + r.index - 1, r.duplicateOf)
    }
  }
  return result
}
