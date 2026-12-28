import type { Metadata } from "next"
import { FC } from "react"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { Link } from "@/components/elements/link"
import { RelatedLinks } from "@/components/elements/related-links"
import { guidePath, GUIDES, GUIDES_LABEL, GUIDES_PATH } from "@/lib/guides"
import { getI18n, type Texts } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

const TITLES: Texts = {
  ja: "上野観光ガイド｜回り方・料金・休館日・アクセス",
  en: "Ueno Visitor Guides: Itineraries, Hours, Admission & Access",
  "zh-cn": "上野观光指南｜路线・门票・休馆日・交通",
}
const DESCRIPTIONS: Texts = {
  ja: "上野観光に役立つガイドを一覧で紹介。モデルコース、美術館・博物館・動物園の料金と休館日、月曜日や雨の日の過ごし方、無料開放日、子連れ・夜の楽しみ方、花見、上野公園と駅ナカの食事、成田空港への行き方、上野駅の出口案内をまとめている。",
  en: "Practical guides to visiting Ueno: itineraries, museum and zoo hours and admission, Mondays, rainy days, free days, family trips, evenings, cherry blossoms, where to eat, getting to Narita Airport and which station exit to use.",
  "zh-cn": "汇总上野观光实用指南：推荐路线、美术馆・博物馆・动物园门票与休馆日、周一与雨天玩法、免费开放日、亲子与夜间游玩、赏樱、公园与车站内用餐、前往成田机场的方式及上野站出口指南。",
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  return pageMetadata({ title: t(TITLES), description: t(DESCRIPTIONS), path: GUIDES_PATH })
}

const Page: FC = async () => {
  const { t } = await getI18n()
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Breadcrumb items={[{ label: t(GUIDES_LABEL) }]} />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{t(TITLES)}</h1>
      {GUIDES.map((g) => (
        <section key={g.slug}>
          <h2 style={{ fontSize: "1rem", margin: "0 0 .25rem" }}>
            <Link href={guidePath(g)}>{t(g.title)}</Link>
          </h2>
          <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>{t(g.description)}</p>
        </section>
      ))}
      <RelatedLinks current={GUIDES_PATH} />
    </div>
  )
}

export default Page
