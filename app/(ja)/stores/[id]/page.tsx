import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, badgeStyle, CardGrid, StoreCard } from "@/components/elements/card"
import { ChipLinks } from "@/components/elements/chip-links"
import { GuideLinks } from "@/components/elements/guide-links"
import { SpotEvents } from "@/components/elements/spot-events"
import { FOOD_LICENSE_SOURCE_URL, getArticlesByStore, getStore, spots, stores } from "@/lib/data"
import { formatDate } from "@/lib/date"
import { STORE_NOTES } from "@/lib/gachi-chuka"
import { getGuidesByStore } from "@/lib/guides"
import { getI18n, type Locale, type Texts } from "@/lib/i18n"
import { jsonLdString, pageMetadata, pageUrl } from "@/lib/seo"
import {
  getRestaurantCombinations,
  getRestaurantGenre,
  getStoreRestaurantArea,
  restaurantsHeading,
  restaurantsPath,
  RESTAURANT_STATIONS,
  type RestaurantFilter,
} from "@/lib/restaurants"
import { distanceMeters, getNearestStations } from "@/lib/stations"
import { FOOD_LICENSE_NOTE, getStoreGenre, type StoreGenre } from "@/lib/store-genres"
import { googleMapsUrl, PlaceMap } from "@/components/elements/place-map"
import { STORE_MENUS } from "@/lib/store-menus"
import type { Store } from "@/lib/types"

const formatYen = (price: number, locale: Locale) => {
  const n = price.toLocaleString("en-US")
  return locale === "en" ? `¥${n}` : `${n}${locale === "ja" ? "円" : "日元"}`
}

// 見出し・説明文で使うジャンル名。「その他の飲食店」は文中では「飲食店」とする
const genreName = (genre: StoreGenre): Texts =>
  genre.key === "other" ? { ja: "飲食店", en: "Restaurant", "zh-cn": "餐饮店" } : genre.label

const NEARBY_LIMIT = 6
const getNearbyRestaurants = (store: Store) => {
  const nearby = stores
    .filter((s) => s.id !== store.id && s.genre)
    .sort((a, b) => distanceMeters(a, store) - distanceMeters(b, store))
  return {
    sameGenre: nearby.filter((s) => s.genre === store.genre).slice(0, NEARBY_LIMIT),
    others: nearby.filter((s) => s.genre !== store.genre).slice(0, NEARBY_LIMIT),
  }
}

export const generateStaticParams = () => stores.map((s) => ({ id: s.id }))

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
  const genre = getStoreGenre(original)
  if (genre) {
    const label = i18n.t(genreName(genre))
    const [{ station, meters }] = getNearestStations(original, 1)
    return pageMetadata({
      title: i18n.t({
        ja: `${store.name}(${store.area}の${label})の場所・アクセス`,
        en: `${store.name} – ${label} in ${store.area}: Address & Access`,
        "zh-cn": `${store.name}（${store.area}・${label}）地址与交通`,
      }),
      description: i18n.t({
        ja: `${store.name}は上野・御徒町エリアの${label}。住所は${store.address}、最寄りは${station.name.ja}(直線約${meters}m)。地図と近くの飲食店も掲載。`,
        en: `${store.name} (${label}) in the Ueno and Okachimachi area of Tokyo. Address: ${store.address}. About ${meters} m from ${station.name.en} in a straight line. Map and nearby places to eat.`,
        "zh-cn": `${store.name}是上野・御徒町地区的${label}店铺。地址：${store.address}，距${station.name["zh-cn"]}直线约${meters}米。附地图及附近餐饮店。`,
      }),
      path: `/stores/${store.id}`,
    })
  }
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
  const { locale, t, path } = i18n
  const store = i18n.store(original)
  const note = STORE_NOTES[id]
  const menu = STORE_MENUS[id]
  const genre = getStoreGenre(original)
  const articles = getArticlesByStore(store.id)
  const stations = getNearestStations(original)
  // この店が載っている一覧ページ(エリア×ジャンル、エリア、ジャンル)
  const area = genre && getStoreRestaurantArea(original)
  const pageGenre = genre && getRestaurantGenre(genre.key)
  const lists: RestaurantFilter[] = [
    ...(area && pageGenre ? getRestaurantCombinations({ area, genre: pageGenre }) : []),
    ...(pageGenre ? [{ genre: pageGenre }] : []),
    ...(area ? [{ area }] : []),
    ...(genre ? RESTAURANT_STATIONS.filter((s) => s === stations[0].station).map((station) => ({ station })) : []),
  ]
  const nearby = genre ? getNearbyRestaurants(original) : null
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
    url: store.officialUrl || pageUrl(path(`/stores/${store.id}`)),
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
        items={[
          { label: t({ ja: "店舗", en: "Shops", "zh-cn": "店铺" }), href: "/stores" },
          ...(pageGenre ? [{ label: t(pageGenre.label), href: restaurantsPath({ genre: pageGenre }) }] : []),
          { label: store.name },
        ]}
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
        {genre && (
          <p style={{ fontSize: ".875rem", lineHeight: 1.8, margin: "0 0 1rem" }}>
            {t({
              ja: `${store.name}は、${store.area}エリアの${genreName(genre).ja}。最寄りは${stations[0].station.name.ja}で、直線距離は約${stations[0].meters}m。`,
              en: `${store.name} is in the ${store.area} area (${genreName(genre).en}). The nearest station is ${stations[0].station.name.en}, about ${stations[0].meters} m away in a straight line.`,
              "zh-cn": `${store.name}位于${store.area}地区（${genreName(genre)["zh-cn"]}）。最近的车站是${stations[0].station.name["zh-cn"]}，直线距离约${stations[0].meters}米。`,
            })}
          </p>
        )}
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
        {menu && (
          <section>
            <h2 style={{ fontSize: "1rem", margin: "1.25rem 0 .5rem" }}>
              {t({ ja: "楽しめるメニュー", en: "What to Order", "zh-cn": "推荐菜品" })}
            </h2>
            <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
              {menu.items.map((item) => (
                <li key={item.name.ja}>
                  <strong>{t(item.name)}</strong>
                  {item.price && ` ${formatYen(item.price, locale)}`}
                  {item.note && (
                    <span style={{ display: "block", color: "var(--secondary)", lineHeight: 1.7 }}>{t(item.note)}</span>
                  )}
                </li>
              ))}
            </ul>
            <p style={{ fontSize: ".75rem", color: "var(--secondary)", lineHeight: 1.7, margin: ".5rem 0 0" }}>
              <a href={menu.source} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                {t({ ja: "メニューの掲載元", en: "Menu source", "zh-cn": "菜单信息来源" })}
              </a>
              {menu.updated &&
                t({
                  ja: `(${menu.updated.replace("-0", "-").replace("-", "年")}月更新)`,
                  en: ` (updated ${menu.updated})`,
                  "zh-cn": `（${menu.updated.replace("-0", "-").replace("-", "年")}月更新）`,
                })}
              {t({
                ja: "。内容や価格は変わることがあるため、注文前に店舗で確認すること。",
                en: ". Dishes and prices may change, so please check with the restaurant.",
                "zh-cn": "。菜品和价格可能变更，点餐前请向店铺确认。",
              })}
              {menu.items.some((item) => item.price) &&
                t({ ja: "価格は税込。", en: " Prices include tax.", "zh-cn": "价格含税。" })}
            </p>
          </section>
        )}
        <h2 style={{ fontSize: "1rem", margin: "1.25rem 0 .5rem" }}>
          {t({ ja: "最寄り駅", en: "Nearest Stations", "zh-cn": "最近车站" })}
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
          {stations.map(({ station, meters }) => (
            <li key={station.name.ja}>
              {t({
                ja: `${station.name.ja}(${station.lines.ja}) 直線約${meters}m`,
                en: `${station.name.en} (${station.lines.en}): about ${meters} m in a straight line`,
                "zh-cn": `${station.name["zh-cn"]}（${station.lines["zh-cn"]}）直线约${meters}米`,
              })}
            </li>
          ))}
        </ul>
        {genre && (
          <p style={{ fontSize: ".875rem", margin: ".75rem 0 0" }}>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${original.name} ${original.address}`)}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--accent)" }}
            >
              {t({
                ja: "最新の営業時間をGoogleマップで確認",
                en: "Check current hours on Google Maps",
                "zh-cn": "在Google地图中确认最新营业时间",
              })}
            </a>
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

      {nearby && genre && nearby.sameGenre.length > 0 && (
        <section>
          <h2 style={{ fontSize: "1rem", marginBottom: ".75rem" }}>
            {t({
              ja: `近くの${genreName(genre).ja}`,
              en: `Nearby: ${genreName(genre).en}`,
              "zh-cn": `附近的${genreName(genre)["zh-cn"]}`,
            })}
          </h2>
          <CardGrid>
            {nearby.sameGenre.map((s) => (
              <StoreCard key={s.id} store={s} />
            ))}
          </CardGrid>
        </section>
      )}
      {nearby && nearby.others.length > 0 && (
        <section>
          <h2 style={{ fontSize: "1rem", marginBottom: ".75rem" }}>
            {t({ ja: "近くのその他の飲食店", en: "Other Places to Eat Nearby", "zh-cn": "附近的其他餐饮店" })}
          </h2>
          <CardGrid>
            {nearby.others.map((s) => (
              <StoreCard key={s.id} store={s} />
            ))}
          </CardGrid>
        </section>
      )}

      {lists.length > 0 && (
        <ChipLinks items={lists.map((f) => ({ href: restaurantsPath(f), label: t(restaurantsHeading(f)) }))} />
      )}

      <GuideLinks guides={getGuidesByStore(original.id)} />
    </div>
  )
}

export default Page
