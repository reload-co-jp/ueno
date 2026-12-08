import { Link } from "@/components/elements/link"
import { FC } from "react"
import { getNextEdition, getSeriesArticles } from "@/lib/data"
import { formatDate, formatDateRange } from "@/lib/date"
import { getI18n } from "@/lib/i18n"
import { articlePath, isEventArticle, type NewsArticle } from "@/lib/types"

const linkStyle = { color: "var(--accent)" }

// 終了した回の冒頭に出す次回開催への案内。次回の記事が無ければ何も出さない
export const NextEditionNote: FC<{ article: NewsArticle }> = async ({ article }) => {
  const next = getNextEdition(article)
  if (!next) return null
  const i18n = await getI18n()
  const { locale, t } = i18n
  const n = i18n.article(next)
  return (
    <p role="note" style={{ fontSize: ".875rem", fontWeight: 700, margin: 0, padding: ".5rem .875rem", background: "var(--accent-soft)" }}>
      {t({ ja: "次回の開催情報: ", en: "Next edition: ", "zh-cn": "下届举办信息：" })}
      <Link href={articlePath(n)} style={linkStyle}>
        {n.title}
      </Link>
      {isEventArticle(n) && ` (${formatDateRange(n.eventStartDate, n.eventEndDate, locale)})`}
    </p>
  )
}

// 同シリーズの他の開催回一覧
export const EventSeries: FC<{ article: NewsArticle }> = async ({ article }) => {
  const series = getSeriesArticles(article)
  if (series.length === 0) return null
  const i18n = await getI18n()
  const { locale, t } = i18n
  return (
    <section style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
      <h2 style={{ fontSize: ".9375rem", margin: "0 0 .5rem" }}>
        {t({ ja: "このイベントの他の開催回", en: "Other editions of this event", "zh-cn": "该活动的其他届次" })}
      </h2>
      <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
        {series.map(i18n.article).map((e) => (
          <li key={e.id}>
            <Link href={articlePath(e)} style={linkStyle}>
              {e.title}
            </Link>
            <span style={{ color: "var(--secondary)", fontSize: ".75rem" }}>
              {" "}({isEventArticle(e) ? formatDateRange(e.eventStartDate, e.eventEndDate, locale) : formatDate(e.publishedAt, locale)})
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
