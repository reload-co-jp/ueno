import type { Metadata } from "next"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ChipLinks } from "@/components/elements/chip-links"
import { CardGrid, StoreCard } from "@/components/elements/card"
import { stores } from "@/lib/data"
import { getI18n, type Texts } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { FOOD_LICENSE_NOTE, getStoreGenre, getStoresByGenre } from "@/lib/store-genres"

const TITLES: Texts = { ja: "上野の店舗一覧", en: "Shops in Ueno", "zh-cn": "上野店铺列表" }

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  return pageMetadata({
    title: t(TITLES),
    description: t({
      ja: "上野・御徒町エリアの店舗一覧。居酒屋・ラーメン・中華・カフェなどの飲食店をジャンル別に掲載し、所在地と新規オープンやイベントの関連ニュースを確認できる。",
      en: "Restaurants by genre and other shops in the Ueno and Okachimachi area, from izakaya and ramen to cafés, with addresses and related news.",
      "zh-cn": "上野・御徒町地区店铺列表。按类型介绍居酒屋、拉面、中国菜、咖啡馆等餐饮店，可查看地址及开业、活动相关资讯。",
    }),
    path: "/stores",
  })
}

const Page: FC = async () => {
  const { t } = await getI18n()
  const sections = [
    ...getStoresByGenre().map(({ genre, stores }) => ({ key: genre.key, label: t(genre.label), stores })),
    {
      key: "shops",
      label: t({ ja: "飲食店以外の店舗", en: "Other Shops", "zh-cn": "餐饮以外的店铺" }),
      stores: stores.filter((s) => !getStoreGenre(s)),
    },
  ].filter((s) => s.stores.length > 0)
  return (
  <div>
    <Breadcrumb items={[{ label: t({ ja: "店舗", en: "Shops", "zh-cn": "店铺" }) }]} />
    <h1 style={{ fontSize: "1.125rem", marginBottom: "1rem" }}>
      {t(TITLES)}
    </h1>
    <div style={{ marginBottom: "1.25rem" }}>
      <InArticleAd />
    </div>
    <h2 style={{ fontSize: "1rem", margin: "0 0 .75rem" }}>
      {t({ ja: `店舗一覧(${stores.length}件)`, en: `All shops (${stores.length})`, "zh-cn": `店铺列表(${stores.length}家)` })}
    </h2>
    <nav aria-label={t({ ja: "ジャンル", en: "Genres", "zh-cn": "类型" })}>
      <ChipLinks items={sections.map((s) => ({ href: `#genre-${s.key}`, label: `${s.label}(${s.stores.length})` }))} />
    </nav>
    <p style={{ fontSize: ".75rem", color: "var(--secondary)", lineHeight: 1.7, margin: ".75rem 0 0" }}>
      {t({
        ja: "「Googleマップで見る」と表示した飲食店は、",
        en: "About places marked “View on Google Maps”: ",
        "zh-cn": "标有「在Google地图中查看」的餐饮店：",
      })}
      {t(FOOD_LICENSE_NOTE)}
    </p>
    {sections.map((section) => (
      <section key={section.key} id={`genre-${section.key}`} style={{ marginTop: "1.5rem", scrollMarginTop: "5rem" }}>
        <h3 style={{ fontSize: ".9375rem", margin: "0 0 .75rem" }}>
          {section.label}({section.stores.length})
        </h3>
        <CardGrid>
          {section.stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </CardGrid>
      </section>
    ))}
  </div>
  )
}

export default Page
