import { FC } from "react"
import { ShareButtonList } from "@/components/elements/share-buttons"
import { getPrimaryArticle } from "@/lib/data"
import { getI18n } from "@/lib/i18n"
import { pageUrl } from "@/lib/seo"
import { articlePath, type NewsArticle } from "@/lib/types"

// 記事・イベントページ共通のシェアボタン。articleは翻訳前の記事を渡す。
// 共有URLはcanonicalと同じく、重複記事では先行記事のものにする
export const ArticleShare: FC<{ article: NewsArticle }> = async ({
  article,
}) => {
  const i18n = await getI18n()
  const { t, path } = i18n
  return (
    <ShareButtonList
      url={pageUrl(path(articlePath(getPrimaryArticle(article) ?? article)))}
      title={i18n.article(article).title}
      itemId={article.id}
      contentType={article.category}
      labels={{
        heading: t({ ja: "シェアする", en: "Share", "zh-cn": "分享" }),
        copy: t({ ja: "リンクをコピー", en: "Copy link", "zh-cn": "复制链接" }),
        copied: t({ ja: "コピーしました", en: "Copied", "zh-cn": "已复制" }),
        failed: t({
          ja: "コピーできませんでした",
          en: "Couldn't copy",
          "zh-cn": "复制失败",
        }),
      }}
    />
  )
}
