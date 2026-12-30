import type { Metadata } from "next"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { CardGrid, StoreCard } from "@/components/elements/card"
import { ChipLinks } from "@/components/elements/chip-links"
import { GuideLinks } from "@/components/elements/guide-links"
import { RelatedLinks } from "@/components/elements/related-links"
import { getGuide } from "@/lib/guides"
import { getI18n, type Texts } from "@/lib/i18n"
import {
  getRestaurantCombinations,
  getRestaurants,
  RESTAURANT_AREAS,
  RESTAURANT_GENRES,
  RESTAURANT_STATIONS,
  restaurantsHeading,
  restaurantsPath,
  RESTAURANTS_LABEL,
  RESTAURANTS_PATH,
  type RestaurantFilter,
} from "@/lib/restaurants"
import { jsonLdString, pageMetadata, pageUrl } from "@/lib/seo"
import { getNearestStations } from "@/lib/stations"
import { FOOD_LICENSE_NOTE, STORE_GENRES } from "@/lib/store-genres"
import type { Store } from "@/lib/types"

export const restaurantListMetadata = async (filter: RestaurantFilter): Promise<Metadata> => {
  const { t, store: localize } = await getI18n()
  const list = getRestaurants(filter)
  const heading = t(restaurantsHeading(filter))
  const names = list.slice(0, 3).map((s) => localize(s).name)
  const { station } = filter
  if (station) {
    const genres = topGenres(list).map(({ genre, count }) => t({ ja: `${genre.label.ja}${count}店`, en: `${genre.label.en} (${count})`, "zh-cn": `${genre.label["zh-cn"]}${count}家` }))
    return pageMetadata({
      title: t({ ja: `${heading}【${list.length}店】`, en: `${heading} (${list.length})`, "zh-cn": `${heading}【${list.length}家】` }),
      description: t({
        ja: `${station.name.ja}(${station.lines.ja})が最寄りの飲食店${list.length}店を駅に近い順に紹介。${genres.join("、")}など。住所・駅からの距離・地図を確認できる。`,
        en: `${list.length} places to eat whose nearest station is ${station.name.en} (${station.lines.en}), closest first: ${genres.join(", ")} and more, with addresses and maps.`,
        "zh-cn": `按距离由近到远介绍以${station.name["zh-cn"]}（${station.lines["zh-cn"]}）为最近车站的${list.length}家餐饮店，包括${genres.join("、")}等，可查看地址、距离及地图。`,
      }),
      path: restaurantsPath(filter),
    })
  }
  return pageMetadata({
    title: t({ ja: `${heading}【${list.length}店】`, en: `${heading} (${list.length})`, "zh-cn": `${heading}【${list.length}家】` }),
    description: t({
      ja: `${heading}。${names.join("、")}など${list.length}店を駅に近い順に掲載。住所・最寄り駅からの距離・地図を確認できる。`,
      en: `${heading}: ${list.length} places including ${names.join(", ")}, listed by distance from the station, with addresses and maps.`,
      "zh-cn": `${heading}。按离车站由近到远介绍${names.join("、")}等${list.length}家店铺，可查看地址、距车站距离及地图。`,
    }),
    path: restaurantsPath(filter),
  })
}

// 店舗数の多いジャンル(駅別ページの説明用)
const topGenres = (list: Store[]) =>
  RESTAURANT_GENRES.map((genre) => ({ genre, count: list.filter((s) => s.genre === genre.key).length }))
    .filter((g) => g.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)

const FOOD_LICENSE_NOTE_PREFIX: Texts = { ja: "掲載店の多くは、", en: " Most listings: ", "zh-cn": "多数店铺信息：" }

const headingStyle = { fontSize: "1rem", margin: "0 0 .75rem" }

const RestaurantCards: FC<{ stores: Store[] }> = async ({ stores }) => {
  const { t } = await getI18n()
  return (
    <CardGrid>
      {stores.map((s) => {
        const [{ station, meters }] = getNearestStations(s, 1)
        return (
          <StoreCard
            key={s.id}
            store={s}
            note={t({
              ja: `${station.name.ja}から直線約${meters}m`,
              en: `About ${meters} m from ${station.name.en}`,
              "zh-cn": `距${station.name["zh-cn"]}直线约${meters}米`,
            })}
          />
        )
      })}
    </CardGrid>
  )
}

// /restaurants/ 以下の一覧ページ共通。絞り込みなし=入口、ジャンルのみ=エリア別、エリアのみ=ジャンル別に店を並べる
export const RestaurantListPage: FC<{ filter: RestaurantFilter }> = async ({ filter }) => {
  const { area, genre, station } = filter
  const { t, path, store: localize } = await getI18n()
  const list = getRestaurants(filter)
  const heading = t(restaurantsHeading(filter))
  const isTop = !area && !genre && !station
  const count = (n: number) => t({ ja: `(${n}店)`, en: ` (${n})`, "zh-cn": `(${n}家)` })

  const sections = isTop
    ? []
    : area && genre
      ? [{ key: "all", label: null, path: null, stores: list }]
      : genre
        ? RESTAURANT_AREAS.map((a) => ({
            key: a.key,
            label: t(a.label),
            path: getRestaurantCombinations({ area: a, genre }).length > 0 ? restaurantsPath({ area: a, genre }) : null,
            stores: list.filter((s) => a.storeAreas.includes(s.area)),
          })).filter((s) => s.stores.length > 0)
        : STORE_GENRES.map((g) => ({
            key: g.key,
            label: t(g.label),
            path: area && getRestaurantCombinations({ area, genre: g }).length > 0 ? restaurantsPath({ area, genre: g }) : null,
            stores: list.filter((s) => s.genre === g.key),
          })).filter((s) => s.stores.length > 0)

  // 同じエリアの別ジャンル・同じジャンルの別エリアへの導線
  const genreLinks = area
    ? getRestaurantCombinations({ area }).map((c) => ({ filter: { area, genre: c.genre }, label: c.genre.label, count: c.count }))
    : RESTAURANT_GENRES.map((g) => ({ filter: { genre: g }, label: g.label, count: getRestaurants({ genre: g }).length }))
  const areaLinks = genre
    ? getRestaurantCombinations({ genre }).map((c) => ({ filter: { area: c.area, genre }, label: c.area.label, count: c.count }))
    : RESTAURANT_AREAS.map((a) => ({ filter: { area: a }, label: a.label, count: getRestaurants({ area: a }).length }))
  const current = restaurantsPath(filter)
  const chips = (links: { filter: RestaurantFilter; label: Texts; count: number }[]) =>
    links
      .map((l) => ({ href: restaurantsPath(l.filter), label: `${t(l.label)}${count(l.count)}` }))
      .filter((l) => l.href !== current)
  const linkGroups = [
    {
      key: "genre",
      title: area
        ? t({ ja: `${area.label.ja}の飲食店をジャンルでさがす`, en: `${area.label.en} by cuisine`, "zh-cn": `按类型查找${area.label["zh-cn"]}餐饮店` })
        : t({ ja: "ジャンルでさがす", en: "Browse by Cuisine", "zh-cn": "按类型查找" }),
      items: chips(genreLinks),
    },
    {
      key: "area",
      title: genre
        ? t({ ja: `${genre.label.ja}をエリアでさがす`, en: `${genre.label.en} by area`, "zh-cn": `按地区查找${genre.label["zh-cn"]}` })
        : t({ ja: "エリアでさがす", en: "Browse by Area", "zh-cn": "按地区查找" }),
      items: chips(areaLinks),
    },
    {
      key: "station",
      title: t({ ja: "駅でさがす", en: "Browse by Station", "zh-cn": "按车站查找" }),
      // ジャンル・エリアで絞り込んだページでは導線が増えすぎるため出さない
      items: isTop || station ? chips(RESTAURANT_STATIONS.map((s) => ({ filter: { station: s }, label: s.name, count: getRestaurants({ station: s }).length }))) : [],
    },
  ].filter((g) => g.items.length > 0)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    numberOfItems: list.length,
    itemListElement: list.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: localize(s).name,
      url: pageUrl(path(`/stores/${s.id}`)),
    })),
  }
  const guide = genre?.key === "chinese" ? getGuide("gachi-chuka") : undefined

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!isTop && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />}
      <Breadcrumb
        items={[
          { label: t(RESTAURANTS_LABEL), ...(isTop ? {} : { href: RESTAURANTS_PATH }) },
          ...(area ? [{ label: t(area.label), ...(genre ? { href: restaurantsPath({ area }) } : {}) }] : []),
          ...(genre ? [{ label: t(genre.label) }] : []),
          ...(station ? [{ label: t(station.name) }] : []),
        ]}
      />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>
        {heading}
        {count(list.length)}
      </h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {isTop
          ? t({
              ja: `上野・御徒町・湯島・根岸周辺の飲食店${list.length}店を、ジャンルとエリアからさがせる。`,
              en: `Browse ${list.length} places to eat around Ueno, Okachimachi, Yushima and Negishi by cuisine or area.`,
              "zh-cn": `可按类型和地区查找上野・御徒町・汤岛・根岸周边的${list.length}家餐饮店。`,
            })
          : station
            ? t({
                ja: `${station.name.ja}(${station.lines.ja})が最寄り駅になる${list.length}店を、ジャンル別に駅から近い順で掲載。店名から住所・地図・近くの飲食店を確認できる。`,
                en: `${list.length} places whose nearest station is ${station.name.en} (${station.lines.en}), grouped by cuisine and listed closest first. Open each one for its address, map and other places to eat nearby.`,
                "zh-cn": `以${station.name["zh-cn"]}（${station.lines["zh-cn"]}）为最近车站的${list.length}家店铺，按类型分组、由近到远列出。点击店名可查看地址、地图及附近餐饮店。`,
              })
          : t({
              ja: `${heading.replace(/一覧$/, "")}${list.length}店を、最寄り駅に近い順に掲載。店名から住所・地図・近くの飲食店を確認できる。`,
              en: `${list.length} places, listed by distance from the nearest station. Open each one for its address, map and other places to eat nearby.`,
              "zh-cn": `按离最近车站由近到远列出${list.length}家店铺。点击店名可查看地址、地图及附近餐饮店。`,
            })}
        {t(FOOD_LICENSE_NOTE_PREFIX)}
        {t(FOOD_LICENSE_NOTE)}
      </p>

      {isTop && linkGroups.map((g) => <LinkGroup key={g.key} title={g.title} items={g.items} />)}
      {sections.length > 1 && (
        <nav aria-label={t({ ja: "目次", en: "Contents", "zh-cn": "目录" })}>
          <ChipLinks items={sections.map((s) => ({ href: `#${s.key}`, label: `${s.label}${count(s.stores.length)}` }))} />
        </nav>
      )}

      <InArticleAd />

      {sections.map((s) => (
        <section key={s.key} id={s.key} style={{ scrollMarginTop: "5rem" }}>
          {s.label && (
            <h2 style={headingStyle}>
              {s.label}
              {count(s.stores.length)}
            </h2>
          )}
          <RestaurantCards stores={s.stores} />
          {s.path && (
            <div style={{ marginTop: ".75rem" }}>
              <ChipLinks
                items={[
                  {
                    href: s.path,
                    label: t({
                      ja: `${(genre ? s.label : area?.label.ja) ?? ""}の${genre ? genre.label.ja : s.label}だけを見る`,
                      en: `${genre ? genre.label.en : s.label} in ${genre ? s.label : area?.label.en} only`,
                      "zh-cn": `只看${genre ? s.label : area?.label["zh-cn"]}的${genre ? genre.label["zh-cn"] : s.label}`,
                    }),
                  },
                ]}
              />
            </div>
          )}
        </section>
      ))}

      {!isTop && linkGroups.map((g) => <LinkGroup key={g.key} title={g.title} items={g.items} />)}
      {guide && <GuideLinks guides={[guide]} />}
      <RelatedLinks current={current} />
    </div>
  )
}

const LinkGroup: FC<{ title: string; items: { href: string; label: string }[] }> = ({ title, items }) => (
  <section>
    <h2 style={headingStyle}>{title}</h2>
    <ChipLinks items={items} />
  </section>
)
