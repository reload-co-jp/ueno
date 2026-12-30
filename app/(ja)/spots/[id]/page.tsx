import type { Metadata } from "next"
import { Link } from "@/components/elements/link"
import { notFound } from "next/navigation"
import { FC, Fragment } from "react"
import { GuideLinks } from "@/components/elements/guide-links"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid, SpotCard } from "@/components/elements/card"
import { RelatedLinks } from "@/components/elements/related-links"
import {
  compareArticles,
  getArticlesBySpot,
  getFutureEvents,
  getOngoingEvents,
  getPastEvents,
  getEventStatus,
  getSpot,
  spots,
} from "@/lib/data"
import { formatDate, formatDateRange, formatMonth, todayStr } from "@/lib/date"
import { getVenueKey, SPOT_HUBS } from "@/lib/spot-venues"
import { getGuidesBySpot } from "@/lib/guides"
import { getI18n, type Texts } from "@/lib/i18n"
import { absoluteUrl, eventListJsonLd, jsonLdString, pageMetadata, pageUrl } from "@/lib/seo"
import { articlePath, isEventArticle, isListedEvent, type NewsArticle, type Spot } from "@/lib/types"
import { EVENT_STATUS_LABELS } from "@/components/elements/card"
import { SPOT_DETAILS, SPOT_DETAILS_CHECKED_AT } from "@/lib/spot-details"
import { VISITOR_INFO, VISITOR_INFO_CHECKED_AT, visitorInfoLabel, type VisitorInfoField } from "@/lib/visitor-info"
import { googleMapsUrl, PlaceMap } from "@/components/elements/place-map"

// 施設種別→Schema.orgの型。該当が無いものはTouristAttraction
const SCHEMA_TYPES: Record<string, string> = {
  公園: "Park",
  美術館: "Museum",
  博物館: "Museum",
  動物園: "Zoo",
  商業施設: "ShoppingCenter",
  百貨店: "DepartmentStore",
  図書館: "Library",
  寺院: "BuddhistTemple",
}

const VISITOR_FIELDS: VisitorInfoField[] = ["notice", "hours", "closed", "fee", "free", "access"]

// 会場別ハブを持つ施設以外の見出し。利用案内がある施設は「◯◯ 料金」「◯◯ 休館日」の検索にも応える
const spotHeading = (original: Spot, name: string): Texts => {
  const base: Texts = {
    ja: `${name}のイベント・展示情報`,
    en: `${name}: Events & Exhibitions`,
    "zh-cn": `${name}活动・展览资讯`,
  }
  const info = VISITOR_INFO[original.id]
  if (!info?.hours) return base
  // 料金・休館日の案内が無い施設(商業施設・寺院)は時間だけを見出しに出す
  if (!info.fee) {
    const hours = visitorInfoLabel("hours", original.type)
    return {
      ja: `${base.ja}｜${hours.ja}`,
      en: `${name}: Hours & Events`,
      "zh-cn": `${base["zh-cn"]}｜${hours["zh-cn"]}`,
    }
  }
  const isGarden = original.type === "動物園" || original.type === "庭園"
  return {
    ja: `${base.ja}｜料金・${isGarden ? "開園時間・休園日" : "開館時間・休館日"}`,
    en: `${name}: Hours, Admission & Events`,
    "zh-cn": `${base["zh-cn"]}｜门票・开放时间・${isGarden ? "休园日" : "休馆日"}`,
  }
}

const getSpotContents = (spot: Spot) => {
  const today = todayStr()
  const related = getArticlesBySpot(spot.id)
  const isAtSpot = (a: { id: string }) => related.some((r) => r.id === a.id)
  const ongoing = getOngoingEvents(today).filter(isAtSpot)
  const future = getFutureEvents(today).filter(isAtSpot)
  const listed = new Set([...ongoing, ...future].map((a) => a.id))
  const rest = related.filter((a) => !listed.has(a.id)).sort(compareArticles)
  return {
    ongoing,
    future,
    // 終了済・会期なしの展示も検索流入資産としてリンクを残す
    exhibitions: rest.filter((a) => a.category === "exhibition"),
    pastEvents: getPastEvents(today).filter(
      (e) => isAtSpot(e) && e.category !== "exhibition"
    ),
    news: rest.filter((a) => a.category !== "exhibition" && !isListedEvent(a)),
  }
}

// 会場別のイベント(開催中・予定を先に、次に終了済を新しい順)。会場定義のある施設のみ
const VENUE_LIMIT = 6
const getVenueGroups = (spot: Spot, today: string) => {
  const config = SPOT_HUBS[spot.id]
  if (!config) return []
  const events = getArticlesBySpot(spot.id).filter(isListedEvent)
  const rank = (e: (typeof events)[number]) => (getEventStatus(e, today) === "ended" ? 1 : 0)
  return config.venues
    .map((venue) => {
      const inVenue = events
        .filter((e) => getVenueKey(config, e) === venue.key)
        .sort(
          (a, b) =>
            rank(a) - rank(b) ||
            (rank(a) === 0
              ? a.eventStartDate.localeCompare(b.eventStartDate)
              : b.eventEndDate.localeCompare(a.eventEndDate))
        )
      return {
        venue,
        active: inVenue.filter((e) => rank(e) === 0).length,
        total: inVenue.length,
        events: inVenue.slice(0, VENUE_LIMIT),
      }
    })
    .filter((g) => g.total > 0)
}

// 終了済イベントを終了月ごとにまとめる(新しい月から)
const groupByEndMonth = <T extends NewsArticle & { eventEndDate: string }>(events: T[]) => {
  const groups = new Map<string, T[]>()
  for (const e of events) {
    const key = e.eventEndDate.slice(0, 7)
    groups.set(key, [...(groups.get(key) ?? []), e])
  }
  return Array.from(groups.entries())
}

export const generateStaticParams = () => spots.map((s) => ({ id: s.id }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> => {
  const { id } = await params
  const original = getSpot(id)
  if (!original) return {}
  const i18n = await getI18n()
  const { t } = i18n
  const spot = i18n.spot(original)
  const { ongoing, future } = getSpotContents(original)
  const hub = SPOT_HUBS[original.id]
  const info = VISITOR_INFO[original.id]
  // 料金・時間を検索結果のスニペットに出す
  const visitorSummary = (["fee", "hours"] as const)
    .map((f) => info?.[f] && `${t(visitorInfoLabel(f, original.type))}: ${t(info[f])}${t({ ja: "。", en: ". ", "zh-cn": "。" })}`)
    .filter(Boolean)
    .join("")
  const metadata = await pageMetadata({
    title: hub
      ? t(hub.heading)
      : t(spotHeading(original, spot.name)),
    description: visitorSummary + t({
      ja: `上野の${spot.type}「${spot.name}」で開催中のイベント${ongoing.length}件・今後の開催予定${future.length}件、展示・関連ニュースをまとめて紹介。所在地: ${spot.address}`,
      en: `${ongoing.length} current and ${future.length} upcoming events, exhibitions and news at ${spot.name} (${spot.type}) in Ueno. Address: ${spot.address}`,
      "zh-cn": `汇总上野${spot.type}「${spot.name}」正在举办的${ongoing.length}场活动、即将举办的${future.length}场活动以及展览和相关新闻。地址：${spot.address}`,
    }),
    path: `/spots/${spot.id}`,
  })
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: spot.imageUrl ? [spot.imageUrl] : undefined,
    },
  }
}

const sectionHeadingStyle = { fontSize: "1rem", margin: "0 0 .75rem" }
const linkStyle = { color: "var(--accent)" }
const detailTextStyle = { fontSize: ".875rem", lineHeight: 1.8, margin: 0 }

const Page: FC<{ params: Promise<{ id: string }> }> = async ({ params }) => {
  const { id } = await params
  const original = getSpot(id)
  if (!original) notFound()
  const i18n = await getI18n()
  const { locale, t, path } = i18n
  const spot = i18n.spot(original)
  const { ongoing, future, exhibitions, pastEvents, news } =
    getSpotContents(original)
  // 種別・エリアの比較は翻訳前の値で行う
  const nearbySpots = spots
    .filter((s) => s.id !== original.id && s.area === original.area)
    .sort((a, b) => Number(b.type === original.type) - Number(a.type === original.type))
    .slice(0, 4)
  const mapUrl = googleMapsUrl(spot.lat, spot.lng)
  const hub = SPOT_HUBS[original.id]
  const visitorInfo = VISITOR_INFO[original.id]
  const details = SPOT_DETAILS[original.id]
  const venueGroups = getVenueGroups(original, todayStr())
  const pastByMonth = groupByEndMonth(pastEvents)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": SCHEMA_TYPES[original.type] ?? "TouristAttraction",
    name: spot.name,
    description: details && t(details.overview),
    image: spot.imageUrl ? absoluteUrl(spot.imageUrl) : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: spot.address,
      addressCountry: "JP",
    },
    geo: { "@type": "GeoCoordinates", latitude: spot.lat, longitude: spot.lng },
    hasMap: mapUrl,
    sameAs: spot.officialUrl,
    url: pageUrl(path(`/spots/${spot.id}`)),
  }
  const upcoming = [...ongoing, ...future]

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      {upcoming.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              eventListJsonLd(
                t({ ja: `${spot.name}のイベント`, en: `Events at ${spot.name}`, "zh-cn": `${spot.name}的活动` }),
                upcoming,
                locale
              )
            ),
          }}
        />
      )}
      <Breadcrumb
        items={[
          { label: t({ ja: "施設・スポット", en: "Places", "zh-cn": "设施・景点" }), href: "/spots" },
          { label: spot.name },
        ]}
      />
      <img
        src={spot.imageUrl ?? "/images/placeholder.jpg"}
        alt={
          spot.imageUrl
            ? t({ ja: `上野の${spot.type}「${spot.name}」`, en: spot.name, "zh-cn": `上野${spot.type}「${spot.name}」` })
            : ""
        }
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          objectFit: "cover",
          borderRadius: "2px",
        }}
      />
      <div>
        <span
          style={{
            display: "inline-block",
            fontSize: ".75rem",
            fontWeight: 700,
            background: "var(--accent-soft)",
            color: "var(--accent)",
            borderRadius: "2px",
            padding: ".125rem .75rem",
            marginBottom: ".5rem",
          }}
        >
          {spot.type}
        </span>
        <h1 style={{ fontSize: "1.25rem", margin: "0 0 .5rem" }}>
          {hub
            ? t(hub.heading)
            : t(spotHeading(original, spot.name))}
        </h1>
        <p
          style={{
            fontSize: ".875rem",
            color: "var(--secondary)",
            margin: "0 0 1rem",
            lineHeight: 1.7,
          }}
        >
          {t({
            ja: `上野・${spot.area}エリアの${spot.type}「${spot.name}」で開催中・開催予定のイベント、展示、関連ニュースをまとめている。`,
            en: `Current and upcoming events, exhibitions and news at ${spot.name}, a ${spot.type.toLowerCase()} in the ${spot.area} area of Ueno.`,
            "zh-cn": `汇总上野・${spot.area}地区${spot.type}「${spot.name}」正在举办及即将举办的活动、展览和相关新闻。`,
          })}
        </p>
        {details && (
          <section style={{ marginBottom: "1.5rem" }}>
            <h2 style={sectionHeadingStyle}>
              {t({ ja: `${spot.name}について`, en: `About ${spot.name}`, "zh-cn": `关于${spot.name}` })}
            </h2>
            <p style={detailTextStyle}>{t(details.overview)}</p>
            <h3 style={{ fontSize: ".9375rem", margin: "1rem 0 .5rem" }}>
              {t({ ja: "見どころ・特徴", en: "Highlights", "zh-cn": "看点・特色" })}
            </h3>
            <dl style={{ margin: 0 }}>
              {details.highlights.map(({ title, text }) => (
                <div key={title.ja} style={{ marginBottom: ".75rem" }}>
                  <dt style={{ fontSize: ".875rem", fontWeight: 700 }}>{t(title)}</dt>
                  <dd style={{ ...detailTextStyle, marginTop: ".125rem" }}>{t(text)}</dd>
                </div>
              ))}
            </dl>
            <p style={{ fontSize: ".75rem", color: "var(--secondary)", margin: 0 }}>
              {t({
                ja: `${formatDate(SPOT_DETAILS_CHECKED_AT, locale)}時点の情報。出典: `,
                en: `As of ${formatDate(SPOT_DETAILS_CHECKED_AT, locale)}. Sources: `,
                "zh-cn": `截至${formatDate(SPOT_DETAILS_CHECKED_AT, locale)}的信息。来源：`,
              })}
              {details.sources.map((url, i) => (
                <Fragment key={url}>
                  {i > 0 && " / "}
                  <a href={url} target="_blank" rel="noreferrer" style={linkStyle}>
                    {new URL(url).hostname}
                  </a>
                </Fragment>
              ))}
            </p>
          </section>
        )}
        <h2 style={sectionHeadingStyle}>{t({ ja: "施設情報", en: "Information", "zh-cn": "设施信息" })}</h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            fontSize: ".875rem",
            lineHeight: 1.9,
          }}
        >
          {visitorInfo &&
            VISITOR_FIELDS.map((f) => {
              const value = visitorInfo[f]
              return (
                value && (
                  <li key={f}>
                    {t(visitorInfoLabel(f, original.type))}: {t(value)}
                  </li>
                )
              )
            })}
          <li>
            {t({ ja: "住所", en: "Address", "zh-cn": "地址" })}: {spot.address}
          </li>
          <li>
            {t({ ja: "エリア", en: "Area", "zh-cn": "区域" })}: {spot.area}
          </li>
          <li>
            {t({ ja: "地図", en: "Map", "zh-cn": "地图" })}:{" "}
            <a href={mapUrl} target="_blank" rel="noreferrer" style={linkStyle}>
              {t({ ja: "Googleマップで見る", en: "View on Google Maps", "zh-cn": "在Google地图中查看" })}
            </a>
          </li>
          <li>
            {t({ ja: "公式サイト", en: "Official website", "zh-cn": "官方网站" })}:{" "}
            <a
              href={spot.officialUrl}
              target="_blank"
              rel="noreferrer"
              style={{ ...linkStyle, wordBreak: "break-all" }}
            >
              {spot.officialUrl}
            </a>
          </li>
        </ul>
        {visitorInfo && (
          <p style={{ fontSize: ".75rem", color: "var(--secondary)", margin: ".5rem 0 0" }}>
            {t({
              ja: `利用案内は${formatDate(visitorInfo.checkedAt ?? VISITOR_INFO_CHECKED_AT, locale)}時点。最新情報は`,
              en: `Visitor information as of ${formatDate(visitorInfo.checkedAt ?? VISITOR_INFO_CHECKED_AT, locale)}. Latest details: `,
              "zh-cn": `使用指南为${formatDate(visitorInfo.checkedAt ?? VISITOR_INFO_CHECKED_AT, locale)}时的信息。最新信息请见`,
            })}
            <a href={visitorInfo.source} target="_blank" rel="noreferrer" style={linkStyle}>
              {t({ ja: "公式の利用案内", en: "official visitor information", "zh-cn": "官方使用指南" })}
            </a>
          </p>
        )}
        <PlaceMap lat={spot.lat} lng={spot.lng} name={spot.name} />
      </div>

      <InArticleAd />

      <section>
        <h2 style={sectionHeadingStyle}>
          {t({
            ja: `開催中のイベント(${ongoing.length}件)`,
            en: `Happening now (${ongoing.length})`,
            "zh-cn": `正在举办的活动(${ongoing.length}场)`,
          })}
        </h2>
        {ongoing.length === 0 ? (
          <p style={{ color: "#999" }}>
            {t({
              ja: `現在${spot.name}で開催中のイベント情報はない。`,
              en: `No events are currently happening at ${spot.name}.`,
              "zh-cn": `目前${spot.name}没有正在举办的活动。`,
            })}
          </p>
        ) : (
          <CardGrid>
            {ongoing.map((e) => (
              <ArticleCard key={e.id} article={e} />
            ))}
          </CardGrid>
        )}
      </section>

      {future.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({
              ja: `今後のイベント(${future.length}件)`,
              en: `Upcoming events (${future.length})`,
              "zh-cn": `即将举办的活动(${future.length}场)`,
            })}
          </h2>
          <CardGrid>
            {future.map((e) => (
              <ArticleCard key={e.id} article={e} />
            ))}
          </CardGrid>
        </section>
      )}

      {venueGroups.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({ ja: `${spot.name}の会場別イベント`, en: `Events by area in ${spot.name}`, "zh-cn": `${spot.name}各会场的活动` })}
          </h2>
          <nav aria-label={t({ ja: "会場", en: "Areas", "zh-cn": "会场" })}>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem", display: "flex", flexWrap: "wrap", gap: ".5rem", fontSize: ".8125rem" }}>
              {venueGroups.map(({ venue, active, total }) => (
                <li key={venue.key}>
                  <a href={`#venue-${venue.key}`} style={{ ...linkStyle, display: "inline-block", border: "1px solid var(--border)", borderRadius: "2px", padding: ".25rem .75rem", textDecoration: "none" }}>
                    {t(venue.label)}
                    {t({
                      ja: `(開催予定${active}件/全${total}件)`,
                      en: ` (${active} upcoming / ${total})`,
                      "zh-cn": `(预定${active}/共${total})`,
                    })}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {venueGroups.map(({ venue, total, events }) => (
            <div key={venue.key} id={`venue-${venue.key}`} style={{ marginBottom: "1rem" }}>
              <h3 style={{ fontSize: ".9375rem", margin: "0 0 .25rem" }}>{t(venue.label)}</h3>
              <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
                {events.map((original) => {
                  const e = i18n.article(original)
                  return (
                    <li key={e.id}>
                      <Link href={articlePath(e)} style={linkStyle}>
                        {e.title}
                      </Link>
                      <span style={{ color: "var(--secondary)", fontSize: ".75rem" }}>
                        {" "}({t(EVENT_STATUS_LABELS[getEventStatus(e, todayStr())])}・{formatDateRange(e.eventStartDate, e.eventEndDate, locale)})
                      </span>
                    </li>
                  )
                })}
              </ul>
              {total > events.length && (
                <p style={{ fontSize: ".75rem", color: "var(--secondary)", margin: ".25rem 0 0" }}>
                  {t({
                    ja: `ほか${total - events.length}件は下の「終了したイベント」に掲載。`,
                    en: `${total - events.length} more in "Past events" below.`,
                    "zh-cn": `其余${total - events.length}场见下方「已结束的活动」。`,
                  })}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {exhibitions.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({
              ja: `${spot.name}のその他の展示・展覧会`,
              en: `More exhibitions at ${spot.name}`,
              "zh-cn": `${spot.name}的其他展览`,
            })}
          </h2>
          <CardGrid>
            {exhibitions.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </section>
      )}

      {news.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({ ja: `${spot.name}の関連ニュース`, en: `News about ${spot.name}`, "zh-cn": `${spot.name}相关新闻` })}
          </h2>
          <CardGrid>
            {news.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </section>
      )}

      {pastEvents.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>{t({ ja: "終了したイベント", en: "Past events", "zh-cn": "已结束的活动" })}</h2>
          {pastByMonth.map(([month, events]) => (
            <div key={month} style={{ marginBottom: ".75rem" }}>
              <h3 style={{ fontSize: ".875rem", margin: "0 0 .25rem" }}>{formatMonth(`${month}-01T00:00:00`, locale)}</h3>
              <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
                {events.map(i18n.article).map((e) => (
                  <li key={e.id}>
                    <Link href={articlePath(e)} style={linkStyle}>
                      {e.title}
                    </Link>
                    <span style={{ color: "var(--secondary)", fontSize: ".75rem" }}>
                      {" "}({formatDateRange(e.eventStartDate, e.eventEndDate, locale)}
                      {isEventArticle(e) && e.eventLocation ? `・${e.eventLocation}` : ""})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {nearbySpots.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({ ja: `${spot.area}周辺の施設`, en: `Nearby places in ${spot.area}`, "zh-cn": `${spot.area}周边设施` })}
          </h2>
          <CardGrid>
            {nearbySpots.map((s) => (
              <SpotCard key={s.id} spot={s} />
            ))}
          </CardGrid>
        </section>
      )}

      <GuideLinks guides={getGuidesBySpot(original.id)} />

      <RelatedLinks />
    </div>
  )
}

export default Page
