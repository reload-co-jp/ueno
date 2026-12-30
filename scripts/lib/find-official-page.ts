import { execFile } from "node:child_process"
import { promisify } from "node:util"

// 一覧ページ(kensetsu.metro.tokyo.lg.jp/.../event等)に詳細ページ・画像が一切無いイベント向け。
// 記事の題名・主催者からWeb検索し、公式の詳細ページや告知など、内容を詳しく載せたページを特定する。
// URLはLLMに創作させず、Web検索結果に実在するものだけを返させる(幻覚防止)。
const execFileAsync = promisify(execFile)

const MAX_BUFFER = 10 * 1024 * 1024

const SCHEMA = {
  type: "object",
  properties: {
    urls: { type: "array", items: { type: "string" } },
  },
  required: ["urls"],
}

interface ClaudeResultJson {
  is_error: boolean
  structured_output?: unknown
}

// Web検索で対象の詳しいページURLを、信頼できる順に最大3件返す。見つからなければ空配列。
export const findDetailUrls = async (
  title: string,
  organizer: string | null,
  area: string,
  knownUrls: string[]
): Promise<string[]> => {
  const prompt = `Web検索で、次の催し・店舗・告知の内容を詳しく載せたページのURLを最大3件特定する。
題名: ${title}
主催者: ${organizer ?? "不明"}
エリア: ${area}
把握済みのURL(返さない): ${knownUrls.join(" ") || "なし"}

ルール:
- 検索結果に実在するURLのみを返す。自分で生成・推測したURLは絶対に返さない。
- 主催団体・店舗・会場の公式サイトの該当ページを最優先し、次に主催者のプレスリリース、報道機関の記事の順に選ぶ。まとめサイトや個人ブログは選ばない。
- 開催年・会場・店舗が題名の対象と一致するページだけを選ぶ。前年以前の開催や別会場のページは選ばない。
- 今日の日付は${new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)}。
- 確信を持てるページが無ければurlsを空配列にする。`

  try {
    const { stdout } = await execFileAsync(
      "claude",
      [
        "-p",
        prompt,
        "--output-format",
        "json",
        "--allowedTools",
        "WebSearch",
        "--json-schema",
        JSON.stringify(SCHEMA),
      ],
      { maxBuffer: MAX_BUFFER }
    )
    const parsed: ClaudeResultJson = JSON.parse(stdout)
    if (parsed.is_error) return []
    const result = parsed.structured_output as { urls: string[] } | undefined
    return (result?.urls ?? []).slice(0, 3)
  } catch (err) {
    console.error(
      "詳細ページ検索失敗:",
      err instanceof Error ? err.message : err
    )
    return []
  }
}
