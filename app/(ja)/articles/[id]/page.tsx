import type { Metadata } from "next"
import { Link } from "@/components/elements/link"
import { notFound } from "next/navigation"
import { FC } from "react"
import { AdSlot, InArticleAd } from "@/components/elements/ad-slot"
import { ArticleBody } from "@/components/elements/article-body"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid, EVENT_STATUS_LABELS, EventStatusBadge } from "@/components/elements/card"
import { RelatedLinks } from "@/components/elements/related-links"
import { SpotEvents } from "@/components/elements/spot-events"
import { EventSeries, NextEditionNote } from "@/components/elements/event-series"
import {
  getArticle,
  getArticleImageUrl,
  getRelatedArticles,
  getArticleSpots,
  getStore,
  allArticles,
  getPrimaryArticle,
  getEventStatus,
} from "@/lib/data"
import { formatDate, formatDateRange, todayStr } from "@/lib/date"
import { getI18n, isArticleTranslated, LOCALE_META } from "@/lib/i18n"
import { absoluteUrl, articleDescription, jsonLdString, localeAlternates, pageUrl, SITE_NAMES } from "@/lib/seo"
import { articlePath, Category, isEventArticle } from "@/lib/types"

// 一覧ページを持つカテゴリのみ。それ以外はパンくずでリンクなし表示。
const CATEGORY_PATHS: Partial<Record<Category, string>> = {
  event: "/events",
  new_opening: "/new-stores",
  closing: "/closures",
  sale: "/sales",
  campaign: "/sales",
  popup: "/popup",
  exhibition: "/exhibitions",
}

export const generateStaticParams = () => allArticles.map((n) => ({ id: n.id }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> => {
  const { id } = await params
  const original = getArticle(id)
  if (!original) return {}
  const i18n = await getI18n()
  const { locale } = i18n
  const article = i18n.article(original)
  // イベント記事は /events/[id] と同内容のため、そちらを正規URLとする
  // 重複記事は先行記事を正規URLとする
  const primary = getPrimaryArticle(original) ?? original
  const alternates = localeAlternates(locale, articlePath(primary))
  const imageUrl = getArticleImageUrl(original)
  const description = articleDescription(original, locale)
  return {
    title: article.title,
    description,
    alternates,
    // 未翻訳の英語・簡体字版は日本語版と重複するため検索対象外
    robots: isArticleTranslated(original.id, locale) ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: alternates.canonical,
      title: article.title,
      description,
      siteName: SITE_NAMES[locale],
      locale: LOCALE_META[locale].og,
      publishedTime: article.publishedAt,
      images: imageUrl ? [imageUrl] : undefined,
    },
    twitter: {
      card: "summary",
      title: article.title,
      description,
    },
  }
}

const Page: FC<{ params: Promise<{ id: string }> }> = async ({ params }) => {
  const { id } = await params
  const original = getArticle(id)
  if (!original) notFound()
  const i18n = await getI18n()
  const { locale, t, path } = i18n
  const article = i18n.article(original)
  const siteName = SITE_NAMES[locale]

  const relatedStores = original.relatedStoreIds.map(getStore).filter(Boolean)
  const relatedSpots = getArticleSpots(original)
  const relatedArticles = getRelatedArticles(original)
  const image = i18n.image(original)
  const imageUrl = image?.url

  const url = pageUrl(path(`/articles/${article.id}`))
  // 開催期間を持つ記事(イベントページを持たず /articles/ をURLとするイベント・展示会・POP UP)は
  // 開催状態・開催日時をイベントページと同様に表示し、Event構造化データを併記する
  const eventInfo = isEventArticle(article)
    ? { start: article.eventStartDate, end: article.eventEndDate, status: getEventStatus(article, todayStr()) }
    : undefined
  // 会場施設が1つに定まる場合のみパンくず・構造化データに使う
  const venue = eventInfo && relatedSpots.length === 1 ? i18n.spot(relatedSpots[0]) : undefined
  // POP UP(物販)はGoogleのイベント構造化データの対象外のため付与しない
  const eventJsonLd = eventInfo && original.category !== "popup" && {
    "@context": "https://schema.org",
    "@type": "Event",
    name: article.title,
    startDate: eventInfo.start,
    endDate: eventInfo.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: article.eventLocation ?? venue?.name ?? article.area,
      ...(venue ? { address: { "@type": "PostalAddress", streetAddress: venue.address, addressCountry: "JP" } } : {}),
    },
    description: article.summary,
    image: imageUrl ? [absoluteUrl(imageUrl)] : undefined,
    url,
    inLanguage: LOCALE_META[locale].hreflang,
  }
  // 終了後の誘導先。POP UPはPOP UP一覧、それ以外はイベント一覧(会場が定まる場合は施設のイベント情報も)
  const isPopup = original.category === "popup"
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    // ページ上に表示している画像のみ(プレースホルダは含めない)
    image: imageUrl ? [absoluteUrl(imageUrl)] : undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    articleSection: i18n.category(article.category),
    author: { "@type": "Organization", name: siteName, url: pageUrl(path("/")) },
    publisher: { "@type": "Organization", name: siteName },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: LOCALE_META[locale].hreflang,
  }

  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "75rem",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      {eventJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventJsonLd) }}
        />
      )}
      <Breadcrumb
        items={[
          {
            label: i18n.category(article.category),
            href: CATEGORY_PATHS[article.category],
          },
          // 会場施設が1つに定まるイベントは施設ページを経由させる(イベント > 施設 > 記事)
          ...(venue ? [{ label: venue.name, href: `/spots/${venue.id}` }] : []),
          { label: article.title },
        ]}
      />
      <span
        style={{
          display: "inline-block",
          fontSize: ".75rem",
          fontWeight: 700,
          background: "var(--accent-soft)",
          color: "var(--accent)",
          borderRadius: "2px",
          padding: ".125rem .75rem",
          width: "fit-content",
        }}
      >
        {i18n.category(article.category)}
      </span>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={image?.alt}
          className="detail-image"
        />
      )}
      <h1 style={{ fontSize: "1.25rem", margin: 0 }}>{article.title}</h1>
      <p style={{ fontSize: ".75rem", color: "var(--secondary)", margin: 0 }}>
        {formatDate(article.publishedAt, locale)}
        {t({ ja: " ・ ", en: " · ", "zh-cn": " · " })}
        {article.area}
      </p>
      {eventInfo && (
        <p
          style={{
            display: "inline-flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            gap: ".5rem",
            fontSize: "1rem",
            fontWeight: 700,
            color: "var(--accent)",
            background: "var(--accent-soft)",
            borderRadius: "2px",
            padding: ".5rem .875rem",
            margin: 0,
          }}
        >
          <EventStatusBadge status={eventInfo.status} label={t(EVENT_STATUS_LABELS[eventInfo.status])} />
          <span style={{ fontSize: ".75rem", fontWeight: 800 }}>
            {isPopup
              ? t({ ja: "開催期間", en: "Dates", "zh-cn": "举办期间" })
              : t({ ja: "開催日時", en: "Dates", "zh-cn": "举办时间" })}
          </span>
          {formatDateRange(eventInfo.start, eventInfo.end, locale)}
          {article.eventLocation && (
            <span style={{ fontSize: ".875rem", fontWeight: 400, color: "var(--text)" }}>
              {t({ ja: "会場", en: "Venue", "zh-cn": "会场" })}: {article.eventLocation}
            </span>
          )}
        </p>
      )}
      <NextEditionNote article={original} />
      {eventInfo?.status === "ended" && (
        <p role="note" style={{ fontSize: ".875rem", margin: 0, padding: ".5rem .875rem", background: "var(--green-soft)" }}>
          {isPopup
            ? t({
                ja: "このPOP UPは終了した。開催中・開催予定のPOP UPは",
                en: "This pop-up has ended. See ",
                "zh-cn": "该快闪店已结束。正在举办及即将举办的快闪店请查看",
              })
            : t({
                ja: "このイベントは終了した。開催中・開催予定のイベントは",
                en: "This event has ended. See ",
                "zh-cn": "该活动已结束。正在举办及即将举办的活动请查看",
              })}
          <Link href={isPopup ? "/popup" : "/events"} style={{ color: "var(--accent)" }}>
            {isPopup
              ? t({ ja: "上野のポップアップ情報", en: "pop-ups in Ueno", "zh-cn": "上野快闪店资讯" })
              : t({ ja: "上野のイベント情報", en: "upcoming events in Ueno", "zh-cn": "上野活动资讯" })}
          </Link>
          {venue &&
            t({
              ja: (
                <>
                  ・<Link href={`/spots/${venue.id}`} style={{ color: "var(--accent)" }}>{venue.name}のイベント</Link>
                </>
              ),
              en: (
                <>
                  {" "}or{" "}
                  <Link href={`/spots/${venue.id}`} style={{ color: "var(--accent)" }}>events at {venue.name}</Link>
                </>
              ),
              "zh-cn": (
                <>
                  ・<Link href={`/spots/${venue.id}`} style={{ color: "var(--accent)" }}>{venue.name}的活动</Link>
                </>
              ),
            })}
          {t({ ja: "を参照。", en: ".", "zh-cn": "。" })}
        </p>
      )}

      <InArticleAd />

      <ArticleBody body={article.body} />

      <AdSlot />

      {(relatedStores.length > 0 || relatedSpots.length > 0) && (
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
          <h2 style={{ fontSize: ".9375rem", marginBottom: ".5rem" }}>
            {t({ ja: "関連情報", en: "Related", "zh-cn": "相关信息" })}
          </h2>
          <ul style={{ listStyle: "none", padding: 0, fontSize: ".875rem" }}>
            {relatedStores.map(i18n.store).map((s) => (
              <li key={s.id}>
                <Link href={`/stores/${s.id}`} style={{ color: "var(--accent)" }}>
                  {t({ ja: "店舗", en: "Shop", "zh-cn": "店铺" })}: {s.name}
                </Link>
              </li>
            ))}
            {relatedSpots.map(i18n.spot).map((s) => (
              <li key={s.id}>
                <Link href={`/spots/${s.id}`} style={{ color: "var(--accent)" }}>
                  {t({ ja: "施設", en: "Place", "zh-cn": "设施" })}: {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {relatedArticles.length > 0 && (
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
          <h2 style={{ fontSize: ".9375rem", marginBottom: ".75rem" }}>
            {t({ ja: "関連記事", en: "Related articles", "zh-cn": "相关文章" })}
          </h2>
          <CardGrid>
            {relatedArticles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </div>
      )}

      <EventSeries article={original} />

      <SpotEvents excludeId={original.id} spots={relatedSpots} />

      <RelatedLinks />

      <div style={{ fontSize: ".75rem", color: "var(--secondary)" }}>
        {t({ ja: "情報源", en: "Sources", "zh-cn": "信息来源" })}:{" "}
        {article.sources.map((url, i) => (
          <span key={url}>
            {i > 0 && t({ ja: "、", en: ", ", "zh-cn": "、" })}
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--accent)" }}
            >
              {url}
            </a>
          </span>
        ))}
      </div>
    </article>
  )
}

export default Page
