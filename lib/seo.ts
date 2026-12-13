import type { Metadata } from "next"
import { formatDateRange } from "@/lib/date"
import {
  getLocale,
  LOCALE_META,
  LOCALES,
  localePath,
  localizeArticle,
  type Locale,
  type Texts,
} from "@/lib/i18n"
import { articlePath, isEventArticle, type NewsArticle } from "@/lib/types"

export const SITE_URL = "https://ueno.reload.co.jp"
export const SITE_NAME = "上野ライブ"
export const SITE_NAMES: Texts = {
  ja: SITE_NAME,
  en: "Ueno Live",
  "zh-cn": "上野Live",
}

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`

// JSON-LDを<script>に埋め込む際、</script>による早期終了・タグインジェクションを防ぐ
export const jsonLdString = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c")

// ページURL(trailingSlash: true 構成に合わせ末尾スラッシュ付き)。canonical・sitemapで共通利用
export const pageUrl = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${absoluteUrl(path).replace(/\/$/, "")}/`

// 言語別RSSフィード(app/feed*.xml)。Google ニュース パブリッシャーセンター・Discoverのフォロー機能が参照
export const feedPath = (locale: Locale) =>
  locale === "ja" ? "/feed.xml" : `/feed.${locale}.xml`

// 言語別の正規URLとhreflang・RSSフィード。pathは日本語版(プレフィックスなし)のパス
// (ページ側のalternatesはlayoutのものを置き換えるため、フィードのlinkもここで全ページに付与する)
export const localeAlternates = (locale: Locale, path: string) => ({
  canonical: pageUrl(localePath(locale, path)),
  types: { "application/rss+xml": absoluteUrl(feedPath(locale)) },
  languages: {
    ...Object.fromEntries(
      LOCALES.map((l) => [
        LOCALE_META[l].hreflang,
        pageUrl(localePath(l, path)),
      ])
    ),
    "x-default": pageUrl(path),
  },
})

// Google Discoverで大きな画像のカード表示を許可する(max-image-preview:large が無いとサムネイル表示に限られる)
const INDEX_ROBOTS = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
} as const

// ページ単位のrobots。layoutのrobotsはページ側で上書きされるため、全ページこれを経由させる
export const pageRobots = (indexable = true): Metadata["robots"] =>
  indexable ? INDEX_ROBOTS : { index: false, follow: true }

// Google News・構造化データの発行元。ロゴは app/logo.png/route.tsx で生成
export const PUBLISHER_NAME = "株式会社Reload"
export const DEFAULT_OG_IMAGE = "/opengraph-image"
export const LOGO_URL = absoluteUrl("/logo.png")

export const publisherJsonLd = (locale: Locale) => ({
  "@type": "NewsMediaOrganization",
  name: SITE_NAMES[locale],
  url: pageUrl(localePath(locale, "/")),
  logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
  publishingPrinciples: pageUrl(localePath(locale, "/about")),
  parentOrganization: { "@type": "Organization", name: PUBLISHER_NAME },
})

// 記事・イベントページ共通のNewsArticle構造化データ(Google News・Discover向け)
export const newsArticleJsonLd = (
  original: NewsArticle,
  locale: Locale,
  {
    url,
    imageUrl,
    section,
  }: { url: string; imageUrl?: string; section: string }
) => {
  const a = localizeArticle(original, locale)
  const publisher = publisherJsonLd(locale)
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    description: a.summary,
    // ページ上に表示している画像のみ(プレースホルダは含めない)
    image: imageUrl ? [absoluteUrl(imageUrl)] : undefined,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    articleSection: section,
    author: {
      "@type": "Organization",
      name: SITE_NAMES[locale],
      url: pageUrl(localePath(locale, "/about")),
    },
    publisher,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: LOCALE_META[locale].hreflang,
    isAccessibleForFree: true,
  }
}

// OGP・Twitterカード。画像がある場合は大きいカードで表示させる(Discoverのプレビューにも使われる)
export const socialImages = (imageUrl: string | null | undefined, alt?: string) =>
  imageUrl
    ? {
        og: [{ url: imageUrl, alt }],
        twitter: { card: "summary_large_image" as const, images: [imageUrl] },
      }
    : { og: undefined, twitter: { card: "summary" as const } }

// 一覧・特集ページ共通のmetadata。コンテンツが空の日付ページ等は noindex で検索対象外にする
export const pageMetadata = async ({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string
  description: string
  path: string
  noindex?: boolean
}): Promise<Metadata> => {
  const locale = await getLocale()
  const alternates = localeAlternates(locale, path)
  return {
    title,
    description,
    alternates,
    robots: pageRobots(!noindex),
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title,
      description,
      siteName: SITE_NAMES[locale],
      locale: LOCALE_META[locale].og,
      // ページ側のopenGraphはlayoutのものを置き換えるため既定画像を明示する
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
  }
}

// 一覧ページ用Event構造化データ。ページ上に表示している項目のみ含める
export const eventListJsonLd = (
  name: string,
  events: (NewsArticle & { eventStartDate: string; eventEndDate: string })[],
  locale: Locale
) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: events
    .map((event) => localizeArticle(event, locale))
    .map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Event",
        name: e.title,
        description: e.summary,
        startDate: e.eventStartDate,
        endDate: e.eventEndDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: e.eventLocation ?? e.area },
        url: pageUrl(localePath(locale, articlePath(e))),
      },
    })),
})

// 料金表記→金額(円)。無料は0、金額が読み取れない表記(「入園料のみ」「不明」等)はnull
export const parseFeeYen = (fee?: string): number | null => {
  if (!fee) return null
  if (fee.includes("無料")) return 0
  const match = fee.match(/([\d,]+)円/)
  return match ? Number(match[1].replace(/,/g, "")) : null
}

// 記事ページのmeta description。summaryが短く記事間で重複しやすいため、
// イベントは開催日時・会場・料金(ページ上に表示している情報)を補って固有にする
const DESCRIPTION_LABELS: Texts<{
  date: string
  venue: string
  fee: string
  sep: string
  end: string
}> = {
  ja: { date: "開催日時", venue: "会場", fee: "料金", sep: "。", end: "。" },
  en: { date: "Dates", venue: "Venue", fee: "Admission", sep: ". ", end: "." },
  "zh-cn": {
    date: "举办时间",
    venue: "会场",
    fee: "费用",
    sep: "。",
    end: "。",
  },
}

export const articleDescription = (article: NewsArticle, locale: Locale) => {
  const a = localizeArticle(article, locale)
  if (!isEventArticle(a)) return a.summary
  const l = DESCRIPTION_LABELS[locale]
  const details = [
    `${l.date}: ${formatDateRange(a.eventStartDate, a.eventEndDate, locale)}`,
    a.eventLocation && `${l.venue}: ${a.eventLocation}`,
    // 「不明」判定は翻訳前の日本語表記で行う
    article.eventFee &&
      article.eventFee !== "不明" &&
      `${l.fee}: ${a.eventFee}`,
  ].filter(Boolean)
  return `${a.summary} ${details.join(l.sep)}${l.end}`
}
