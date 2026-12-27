import type { Metadata } from "next"
import { FC, Fragment } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid } from "@/components/elements/card"
import { Link } from "@/components/elements/link"
import { RelatedLinks } from "@/components/elements/related-links"
import { getI18n, type Texts } from "@/lib/i18n"
import { isNewYearSeason, NEW_YEAR_EDITION, NEW_YEAR_LABEL, NEW_YEAR_PATH } from "@/lib/new-year"
import {
  getNewYearPickSections,
  NEW_YEAR_PICKS_LABEL,
  NEW_YEAR_PICKS_PATH,
  NEW_YEAR_PICKS_TITLE,
} from "@/lib/new-year-picks"
import { eventListJsonLd, jsonLdString, pageMetadata } from "@/lib/seo"
import { isEventArticle } from "@/lib/types"

const DESCRIPTIONS: Texts = {
  ja: `上野の年末年始(${NEW_YEAR_EDITION})に行きたいイベントを時期別に厳選。湯島天満宮・上野東照宮の初詣、冬ぼたん、上野動物園の獅子舞、広島ふるさと祭り、年をまたぐ展覧会まで、おすすめポイント付きで紹介する。`,
  en: `Hand-picked New Year events in Ueno (${NEW_YEAR_EDITION}), by date: shrine visits at Yushima Tenmangu and Ueno Toshogu, winter peonies, a lion dance at Ueno Zoo, the Hiroshima Furusato Festival and exhibitions open over the holidays.`,
  "zh-cn": `按时间精选上野年末年初(${NEW_YEAR_EDITION})值得一去的活动：汤岛天满宫・上野东照宫新年参拜、冬牡丹、上野动物园舞狮、广岛故乡祭及跨年展览，附推荐理由。`,
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  return pageMetadata({ title: t(NEW_YEAR_PICKS_TITLE), description: t(DESCRIPTIONS), path: NEW_YEAR_PICKS_PATH })
}

const pointStyle = {
  margin: ".625rem 0 0",
  padding: ".625rem .75rem",
  background: "var(--accent-soft)",
  fontSize: ".8125rem",
  lineHeight: 1.7,
}

const Page: FC = async () => {
  const { locale, t } = await getI18n()
  const title = t(NEW_YEAR_PICKS_TITLE)
  const sections = getNewYearPickSections()
  const events = sections.flatMap((s) => s.picks.map((p) => p.article)).filter(isEventArticle)
  const pointLabel = t({ ja: "おすすめポイント", en: "Why go", "zh-cn": "推荐理由" })

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {events.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventListJsonLd(title, events, locale)) }}
        />
      )}
      <Breadcrumb
        items={[
          { label: t({ ja: "イベント", en: "Events", "zh-cn": "活动" }), href: "/events" },
          { label: t(NEW_YEAR_LABEL), href: NEW_YEAR_PATH },
          { label: t(NEW_YEAR_PICKS_LABEL) },
        ]}
      />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {isNewYearSeason()
          ? t({
              ja: "年末から成人の日の三連休まで、上野で出かけたいイベントを編集部が時期別に選んだ。終了したイベントは順次外している。日時や内容は変わることがあるので、各記事の公式情報もあわせて確認してほしい。",
              en: "Our picks of Ueno events from the year-end through the Coming-of-Age Day weekend, by date. Finished events are removed as they end. Details can change, so check the official information linked in each article.",
              "zh-cn": "编辑部按时间精选了从年末到成人节三连休期间值得在上野参加的活动，已结束的活动会陆续移除。时间和内容可能变动，请同时确认各文章中的官方信息。",
            })
          : t({
              ja: `このページは${NEW_YEAR_EDITION}年の年末年始の特集。次の年末年始に向けて、改めて更新する。`,
              en: `This feature covers the ${NEW_YEAR_EDITION} New Year holidays and will be refreshed for the next season.`,
              "zh-cn": `本页为${NEW_YEAR_EDITION}年年末年初特辑，将在下一个年末年初前更新。`,
            })}
      </p>
      <p style={{ fontSize: ".8125rem", margin: 0 }}>
        {t({
          ja: "美術館・動物園の開館日、アメ横の混雑は ",
          en: "For museum and zoo opening days and Ameyoko crowds, see ",
          "zh-cn": "美术馆・动物园开放日及阿美横人流请见",
        })}
        <Link href={NEW_YEAR_PATH}>{t(NEW_YEAR_LABEL)}</Link>
      </p>

      {sections.length > 0 && (
        <nav aria-label={t({ ja: "目次", en: "Contents", "zh-cn": "目录" })}>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  {t(s.heading)}({s.picks.length})
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {sections.map((section, i) => (
        <Fragment key={section.id}>
          {i === 2 && <InArticleAd />}
          <section id={section.id}>
            <h2 style={{ fontSize: "1rem", margin: "0 0 .5rem" }}>{t(section.heading)}</h2>
            <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: "0 0 1rem", lineHeight: 1.7 }}>
              {t(section.lead)}
            </p>
            <CardGrid>
              {section.picks.map(({ article, point }) => (
                <div key={article.id} style={{ display: "flex", flexDirection: "column" }}>
                  <ArticleCard article={article} />
                  <p style={pointStyle}>
                    <strong style={{ color: "var(--accent)", marginRight: ".5rem" }}>{pointLabel}</strong>
                    {t(point)}
                  </p>
                </div>
              ))}
            </CardGrid>
          </section>
        </Fragment>
      ))}

      <RelatedLinks current={NEW_YEAR_PICKS_PATH} />
    </div>
  )
}

export default Page
