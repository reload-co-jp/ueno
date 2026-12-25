import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, badgeStyle, CardGrid } from "@/components/elements/card"
import { GuideLinks } from "@/components/elements/guide-links"
import { SpotEvents } from "@/components/elements/spot-events"
import { FOOD_LICENSE_SOURCE_URL, getArticlesByStore, getStore, hasStorePage, spots, stores } from "@/lib/data"
import { formatDate } from "@/lib/date"
import { STORE_NOTES } from "@/lib/gachi-chuka"
import { getGuidesByStore } from "@/lib/guides"
import { getI18n } from "@/lib/i18n"
import { jsonLdString, pageMetadata } from "@/lib/seo"
import { FOOD_LICENSE_NOTE, getStoreGenre } from "@/lib/store-genres"
import { googleMapsUrl, PlaceMap } from "@/components/elements/place-map"

export const generateStaticParams = () => stores.filter(hasStorePage).map((s) => ({ id: s.id }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> => {
  const { id } = await params
  const original = getStore(id)
  if (!original) return {}
  const i18n = await getI18n()
  const store = i18n.store(original)
  return pageMetadata({
    title: store.name,
    description: i18n.t({
      ja: `${store.name}（${store.category}）の店舗情報。所在地: ${store.address}`,
      en: `Shop information for ${store.name} (${store.category}). Address: ${store.address}`,
      "zh-cn": `${store.name}（${store.category}）店铺信息。地址：${store.address}`,
    }),
    path: `/stores/${store.id}`,
  })
}

const Page: FC<{ params: Promise<{ id: string }> }> = async ({ params }) => {
  const { id } = await params
  const original = getStore(id)
  if (!original) notFound()
  const i18n = await getI18n()
  const { locale, t } = i18n
  const store = i18n.store(original)
  const note = STORE_NOTES[id]
  const genre = getStoreGenre(original)
  const articles = getArticlesByStore(store.id)
  // 店舗→近くのスポット→開催中イベントの導線。上野周辺の狭い範囲なので緯度経度の平面距離で十分
  const nearbySpots = [...spots]
    .sort(
      (a, b) =>
        Math.hypot(a.lat - store.lat, a.lng - store.lng) -
        Math.hypot(b.lat - store.lat, b.lng - store.lng)
    )
    .slice(0, 2)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": genre ? "FoodEstablishment" : "LocalBusiness",
    name: store.name,
    address: { "@type": "PostalAddress", streetAddress: store.address, addressLocality: store.area },
    geo: { "@type": "GeoCoordinates", latitude: store.lat, longitude: store.lng },
    hasMap: googleMapsUrl(store.lat, store.lng),
    url: store.officialUrl || undefined,
    openingHours: store.hours || undefined,
    sameAs: store.sns,
    servesCuisine: genre && genre.key !== "other" ? t(genre.label) : undefined,
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumb
        items={[{ label: t({ ja: "店舗", en: "Shops", "zh-cn": "店铺" }), href: "/stores" }, { label: store.name }]}
      />
      <div>
        <span
          style={{
            display: "inline-block",
            ...badgeStyle,
          }}
        >
          {genre ? t(genre.label) : store.category}
        </span>
        <h1 style={{ fontSize: "1.25rem", margin: "0 0 1rem" }}>{store.name}</h1>
        {note && <p style={{ fontSize: ".875rem", lineHeight: 1.8, margin: "0 0 1rem" }}>{t(note)}</p>}
        <ul style={{ listStyle: "none", padding: 0, fontSize: ".875rem", color: "var(--secondary)" }}>
          <li>
            {t({ ja: "住所", en: "Address", "zh-cn": "地址" })}: {store.address}
          </li>
          {store.hours && (
            <li>
              {t({ ja: "営業時間", en: "Hours", "zh-cn": "营业时间" })}: {store.hours}
            </li>
          )}
          {store.openingDate && (
            <li>
              {t({ ja: "オープン日", en: "Opened", "zh-cn": "开业日期" })}: {formatDate(store.openingDate, locale)}
            </li>
          )}
          <li>
            {t({ ja: "エリア", en: "Area", "zh-cn": "区域" })}: {store.area}
          </li>
          {store.officialUrl && (
            <li>
              {t({ ja: "公式サイト", en: "Official website", "zh-cn": "官方网站" })}:{" "}
              <a href={store.officialUrl} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                {store.officialUrl}
              </a>
            </li>
          )}
          {store.sns && store.sns.length > 0 && (
            <li>
              SNS:{" "}
              {store.sns.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--accent)", marginRight: ".5rem" }}
                >
                  {url}
                </a>
              ))}
            </li>
          )}
          <li>
            {t({ ja: "情報源", en: "Source", "zh-cn": "信息来源" })}: {store.source}
          </li>
        </ul>
        {store.source === FOOD_LICENSE_SOURCE_URL && (
          <p style={{ fontSize: ".75rem", color: "var(--secondary)", lineHeight: 1.7, margin: ".5rem 0 0" }}>
            {t(FOOD_LICENSE_NOTE)}
          </p>
        )}
        <PlaceMap lat={store.lat} lng={store.lng} name={store.name} />
      </div>

      <InArticleAd />

      <SpotEvents spots={nearbySpots} />

      {articles.length > 0 && (
        <div>
          <h2 style={{ fontSize: "1rem", marginBottom: ".75rem" }}>
            {t({ ja: "関連記事", en: "Related articles", "zh-cn": "相关文章" })}
          </h2>
          <CardGrid>
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </div>
      )}

      <GuideLinks guides={getGuidesByStore(original.id)} />
    </div>
  )
}

export default Page
