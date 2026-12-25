import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid, SpotCard, StoreCard } from "@/components/elements/card"
import { ChipLinks } from "@/components/elements/chip-links"
import { RelatedLinks } from "@/components/elements/related-links"
import { areaPath, AREAS, getArea, getAreaContents } from "@/lib/areas"
import { getI18n } from "@/lib/i18n"
import { getRestaurantArea, getRestaurantCombinations, restaurantsHeading, restaurantsPath } from "@/lib/restaurants"
import { eventListJsonLd, jsonLdString, pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => AREAS.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const area = getArea((await params).slug)
  if (!area) return {}
  const { t } = await getI18n()
  const { stores, events } = getAreaContents(area)
  return pageMetadata({
    title: t(area.title),
    description: t(area.description)(stores.length, events.length),
    path: areaPath(area),
  })
}

const headingStyle = { fontSize: "1rem", margin: "0 0 .75rem" }

const Page: FC<Props> = async ({ params }) => {
  const area = getArea((await params).slug)
  if (!area) notFound()
  const { locale, t } = await getI18n()
  const { stores, spots, events, articles } = getAreaContents(area)
  const title = t(area.title)
  const label = t(area.label)
  const restaurantArea = getRestaurantArea(area.slug)

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {events.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventListJsonLd(title, events, locale)) }}
        />
      )}
      <Breadcrumb
        items={[{ label: t({ ja: "施設・スポット", en: "Places", "zh-cn": "设施・景点" }), href: "/spots" }, { label }]}
      />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {t(area.lead)}
        <br />
        {t({ ja: "最寄り駅: ", en: "Nearest stations: ", "zh-cn": "最近车站：" })}
        {t(area.access)}
      </p>

      <InArticleAd />

      {events.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({
              ja: `${label}周辺で開催中・開催予定のイベント(${events.length}件)`,
              en: `Current & upcoming events around ${label} (${events.length})`,
              "zh-cn": `${label}周边正在举办・即将举办的活动(${events.length}场)`,
            })}
          </h2>
          <CardGrid>
            {events.map((e) => (
              <ArticleCard key={e.id} article={e} />
            ))}
          </CardGrid>
        </section>
      )}

      {stores.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({
              ja: `${label}周辺の新しいお店(${stores.length}件)`,
              en: `New shops around ${label} (${stores.length})`,
              "zh-cn": `${label}周边新店(${stores.length}家)`,
            })}
          </h2>
          <CardGrid>
            {stores.map((s) => (
              <StoreCard key={s.id} store={s} />
            ))}
          </CardGrid>
        </section>
      )}

      {articles.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({ ja: `${label}のニュース・話題`, en: `${label} news & stories`, "zh-cn": `${label}新闻・话题` })}
          </h2>
          <CardGrid>
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </section>
      )}

      {spots.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({ ja: `${label}周辺の施設`, en: `Places around ${label}`, "zh-cn": `${label}周边设施` })}
          </h2>
          <CardGrid>
            {spots.map((s) => (
              <SpotCard key={s.id} spot={s} />
            ))}
          </CardGrid>
        </section>
      )}

      {restaurantArea && (
        <section>
          <h2 style={headingStyle}>{t(restaurantsHeading({ area: restaurantArea }))}</h2>
          <ChipLinks
            items={[
              { href: restaurantsPath({ area: restaurantArea }), label: t({ ja: "すべて見る", en: "See all", "zh-cn": "查看全部" }) },
              ...getRestaurantCombinations({ area: restaurantArea }).map((c) => ({
                href: restaurantsPath(c),
                label: `${t(c.genre.label)}(${c.count})`,
              })),
            ]}
          />
        </section>
      )}

      <RelatedLinks current={areaPath(area)} />
    </div>
  )
}

export default Page
