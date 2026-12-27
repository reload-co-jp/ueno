import type { MetadataRoute } from "next"
import { AREAS, areaPath } from "@/lib/areas"
import { getEventArchives, getNewStoreArchives } from "@/lib/archives"
import { news, spots, stores } from "@/lib/data"
import { EVENT_FEATURE_KEYS, getEventFeature } from "@/lib/event-features"
import { EXHIBITION_SCHEDULE_PATH } from "@/lib/exhibition-schedule"
import { GENRES, genreEvents, genreSlug, PERIODS } from "@/lib/genres"
import { guidePath, GUIDES, GUIDES_PATH } from "@/lib/guides"
import { isArticleTranslated, LOCALES } from "@/lib/i18n"
import { NEW_YEAR_PATH } from "@/lib/new-year"
import { NEW_YEAR_PICKS_PATH } from "@/lib/new-year-picks"
import { RESTAURANT_FILTERS, restaurantsPath } from "@/lib/restaurants"
import { localeAlternates, pageUrl, SITE_URL } from "@/lib/seo"
import { articlePath } from "@/lib/types"

export const dynamic = "force-static"

const STATIC_PATHS = [
  "/",
  "/events",
  "/new-stores",
  "/closures",
  "/sales",
  "/popup",
  "/exhibitions",
  "/stores",
  "/spots",
  "/features/this-week",
  "/features/gourmet-new-stores",
  "/features/monthly-openings",
  "/features/ongoing-sales",
  "/features/museums",
  EXHIBITION_SCHEDULE_PATH,
  NEW_YEAR_PATH,
  NEW_YEAR_PICKS_PATH,
  ...AREAS.map(areaPath),
  GUIDES_PATH,
  ...GUIDES.map(guidePath),
  ...RESTAURANT_FILTERS.map(restaurantsPath),
]

const sitemap = (): MetadataRoute.Sitemap => {
  const staticEntries = STATIC_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL + "/" : `${SITE_URL}${path}/`,
    changeFrequency: "daily" as const,
    priority: path === "/" ? 1 : 0.7,
  }))

  // 日付特集は該当イベントがある場合のみ掲載(空ページはnoindex)
  const eventFeatureEntries = EVENT_FEATURE_KEYS.map((key) => getEventFeature(key))
    .filter((f) => f.events.length > 0)
    .map((f) => ({
      url: pageUrl(f.path),
      changeFrequency: "daily" as const,
      priority: f.key === "today" || f.key === "weekend" ? 0.8 : 0.7,
    }))

  // 月別アーカイブ(当月分は今月の特集ページが正規URLのため除外)
  const archiveEntries = [
    ...getEventArchives().map((a) => ({ ...a, base: "/events" })),
    ...getNewStoreArchives().map((a) => ({ ...a, base: "/new-stores" })),
  ]
    .filter((a) => !a.isCurrent)
    .map((a) => ({
      url: pageUrl(`${a.base}/${a.year}/${a.month}`),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }))

  const genreEntries = PERIODS.flatMap((period) =>
    GENRES.filter((genre) => genreEvents(period, genre).length > 0).map((genre) => ({
      url: `${SITE_URL}/features/genre/${genreSlug(period, genre)}/`,
      changeFrequency: "daily" as const,
      priority: 0.5,
    }))
  )

  const articleEntries = news.map((n) => ({
    id: n.id,
    // イベントページを持つ記事は /events/[id] を正規URLとする(/articles/[id] のcanonicalも同様)
    url: pageUrl(articlePath(n)),
    lastModified: n.updatedAt ?? n.publishedAt,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  const storeEntries = stores.map((s) => ({
    url: `${SITE_URL}/stores/${s.id}/`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }))

  const spotEntries = spots.map((s) => ({
    url: `${SITE_URL}/spots/${s.id}/`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }))

  const entries: (MetadataRoute.Sitemap[number] & { id?: string })[] = [
    ...staticEntries,
    ...eventFeatureEntries,
    ...archiveEntries,
    ...genreEntries,
    ...articleEntries,
    ...storeEntries,
    ...spotEntries,
  ]
  // 各ページを言語別に掲載し、hreflangで相互参照する。未翻訳記事の英語・簡体字版は除外
  return LOCALES.flatMap((locale) =>
    entries
      .filter(({ id }) => !id || isArticleTranslated(id, locale))
      .map(({ id: _id, ...entry }) => {
        const { canonical, languages } = localeAlternates(locale, new URL(entry.url).pathname)
        return { ...entry, url: canonical, alternates: { languages } }
      })
  )
}

export default sitemap
