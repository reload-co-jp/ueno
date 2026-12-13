// Google ニュース・Discover向けのRSSフィードとニュースサイトマップ。
// 静的エクスポートのためビルド時点の記事で生成する(記事収集ワークフローが毎日main更新→再デプロイ)
import { getArticleImageUrl, news } from "@/lib/data"
import {
  categoryLabel,
  isArticleTranslated,
  LOCALE_META,
  LOCALES,
  localePath,
  localizeArticle,
  type Locale,
} from "@/lib/i18n"
import { absoluteUrl, feedPath, LOGO_URL, pageUrl, SITE_NAMES } from "@/lib/seo"
import { articlePath, type NewsArticle } from "@/lib/types"

const FEED_LIMIT = 50
// Googleニュースサイトマップは公開から2日以内の記事のみ対象
const NEWS_SITEMAP_WINDOW_MS = 2 * 24 * 60 * 60 * 1000

const FEED_DESCRIPTIONS: Record<Locale, string> = {
  ja: "上野エリアのイベント・新店舗・セール・展示会などの最新ニュース。",
  en: "The latest news on events, new shops, sales and exhibitions in Ueno, Tokyo.",
  "zh-cn": "东京上野地区活动、新店、促销、展览等最新资讯。",
}

// Googleニュースサイトマップの言語コード(ISO 639。中国語は zh-cn / zh-tw)
const NEWS_LANGUAGES: Record<Locale, string> = { ja: "ja", en: "en", "zh-cn": "zh-cn" }

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

const byPublishedDesc = (a: NewsArticle, b: NewsArticle) =>
  b.publishedAt.localeCompare(a.publishedAt)

const articleUrl = (article: NewsArticle, locale: Locale) =>
  pageUrl(localePath(locale, articlePath(article)))

const imageMimeType = (url: string) => {
  const ext = url.split(".").pop()?.toLowerCase()
  return ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : ext === "gif" ? "image/gif" : "image/jpeg"
}

export const buildRssFeed = (locale: Locale) => {
  const siteName = SITE_NAMES[locale]
  const homeUrl = pageUrl(localePath(locale, "/"))
  const articles = news
    .filter((n) => isArticleTranslated(n.id, locale))
    .sort(byPublishedDesc)
    .slice(0, FEED_LIMIT)

  const items = articles.map((original) => {
    const a = localizeArticle(original, locale)
    const url = articleUrl(original, locale)
    const imageUrl = getArticleImageUrl(original)
    return [
      "<item>",
      `<title>${escapeXml(a.title)}</title>`,
      `<link>${escapeXml(url)}</link>`,
      `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `<pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>`,
      `<category>${escapeXml(categoryLabel(a.category, locale))}</category>`,
      `<description>${escapeXml(a.summary)}</description>`,
      imageUrl
        ? `<media:content url="${escapeXml(absoluteUrl(imageUrl))}" medium="image" type="${imageMimeType(imageUrl)}" />`
        : "",
      "</item>",
    ].join("")
  })

  const lastBuildDate = articles[0] ? new Date(articles[0].publishedAt) : new Date()
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">',
    "<channel>",
    `<title>${escapeXml(siteName)}</title>`,
    `<link>${escapeXml(homeUrl)}</link>`,
    `<description>${escapeXml(FEED_DESCRIPTIONS[locale])}</description>`,
    `<language>${LOCALE_META[locale].hreflang}</language>`,
    `<lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>`,
    `<atom:link href="${escapeXml(absoluteUrl(feedPath(locale)))}" rel="self" type="application/rss+xml" />`,
    `<image><url>${escapeXml(LOGO_URL)}</url><title>${escapeXml(siteName)}</title><link>${escapeXml(homeUrl)}</link></image>`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n")
}

export const buildNewsSitemap = (now = Date.now()) => {
  const recent = news.filter((n) => now - new Date(n.publishedAt).getTime() <= NEWS_SITEMAP_WINDOW_MS)
  const urls = LOCALES.flatMap((locale) =>
    recent
      .filter((n) => isArticleTranslated(n.id, locale))
      .map((original) => {
        const a = localizeArticle(original, locale)
        return [
          "<url>",
          `<loc>${escapeXml(articleUrl(original, locale))}</loc>`,
          "<news:news>",
          "<news:publication>",
          `<news:name>${escapeXml(SITE_NAMES[locale])}</news:name>`,
          `<news:language>${NEWS_LANGUAGES[locale]}</news:language>`,
          "</news:publication>",
          `<news:publication_date>${a.publishedAt}</news:publication_date>`,
          `<news:title>${escapeXml(a.title)}</news:title>`,
          "</news:news>",
          "</url>",
        ].join("")
      })
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n")
}
