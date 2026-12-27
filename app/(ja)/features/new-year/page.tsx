import type { Metadata } from "next"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid } from "@/components/elements/card"
import { Link } from "@/components/elements/link"
import { RelatedLinks } from "@/components/elements/related-links"
import { getArticle, getSpot } from "@/lib/data"
import { getI18n, type Texts } from "@/lib/i18n"
import {
  AMEYOKO_ARTICLE_ID,
  AMEYOKO_CROWDS,
  FACILITY_HOURS,
  getNewYearEvents,
  HATSUMODE,
  HOURS_ARTICLE_ID,
  HOURS_COLUMNS,
  isNewYearSeason,
  NEW_YEAR_EDITION,
  NEW_YEAR_LABEL,
  NEW_YEAR_PATH,
} from "@/lib/new-year"
import { NEW_YEAR_PICKS_PATH } from "@/lib/new-year-picks"
import { eventListJsonLd, jsonLdString, pageMetadata } from "@/lib/seo"
import { articlePath } from "@/lib/types"

const TITLES: Texts = {
  ja: `上野の年末年始【${NEW_YEAR_EDITION}】動物園・美術館の営業日、初詣、アメ横の混雑`,
  en: `Ueno at New Year ${NEW_YEAR_EDITION}: Zoo & Museum Hours, Shrines, Ameyoko`,
  "zh-cn": `上野年末年初【${NEW_YEAR_EDITION}】动物园・美术馆开放日、新年参拜、阿美横人流`,
}
const DESCRIPTIONS: Texts = {
  ja: `上野の年末年始(${NEW_YEAR_EDITION})をまとめて案内。上野動物園・国立科学博物館・東京国立博物館など6施設の開館日、湯島天満宮と上野東照宮の初詣情報、アメ横が空いている時間帯、年末年始のイベントがわかる。`,
  en: `Plan a New Year visit to Ueno (${NEW_YEAR_EDITION}): which days Ueno Zoo and five museums are open, New Year shrine visits at Yushima Tenmangu and Ueno Toshogu, the quietest hours at Ameyoko, and events.`,
  "zh-cn": `上野年末年初(${NEW_YEAR_EDITION})指南：上野动物园、国立科学博物馆、东京国立博物馆等6处设施开放日，汤岛天满宫与上野东照宫新年参拜，阿美横人少时段及活动。`,
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  return pageMetadata({ title: t(TITLES), description: t(DESCRIPTIONS), path: NEW_YEAR_PATH })
}

const headingStyle = { fontSize: "1rem", margin: "0 0 .75rem" }
const listStyle = { margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.8 }

const SourceLink: FC<{ id: string }> = async ({ id }) => {
  const i18n = await getI18n()
  const article = getArticle(id)
  if (!article) return null
  return (
    <p style={{ fontSize: ".8125rem", margin: ".5rem 0 0" }}>
      {i18n.t({ ja: "詳しくは: ", en: "Details: ", "zh-cn": "详情：" })}
      <Link href={articlePath(article)}>{i18n.article(article).title}</Link>
    </p>
  )
}

const Page: FC = async () => {
  const i18n = await getI18n()
  const { locale, t } = i18n
  const title = t(TITLES)
  const events = getNewYearEvents()
  const open = t({ ja: "開館", en: "Open", "zh-cn": "开放" })
  const closed = t({ ja: "休み", en: "Closed", "zh-cn": "休息" })

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {events.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventListJsonLd(title, events, locale)) }}
        />
      )}
      <Breadcrumb
        items={[{ label: t({ ja: "イベント", en: "Events", "zh-cn": "活动" }), href: "/events" }, { label: t(NEW_YEAR_LABEL) }]}
      />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {isNewYearSeason()
          ? t({
              ja: "年末年始に上野へ出かける人向けに、施設の開館日、初詣、アメ横の混雑、イベントをまとめている。臨時の変更もあるため、出かける前に各施設の公式サイトも確認しておきたい。",
              en: "Opening days, New Year shrine visits, Ameyoko crowds and events for anyone visiting Ueno over the New Year holidays. Schedules can change at short notice, so check official websites before you go.",
              "zh-cn": "为年末年初前往上野的游客汇总设施开放日、新年参拜、阿美横人流及活动。安排可能临时变更，出行前请确认各设施官网。",
            })
          : t({
              ja: `このページは${NEW_YEAR_EDITION}年の年末年始の情報。次の年末年始の予定は、各施設の発表後に更新する。`,
              en: `This page covers the ${NEW_YEAR_EDITION} New Year holidays. It will be updated once venues announce their next schedules.`,
              "zh-cn": `本页为${NEW_YEAR_EDITION}年年末年初的信息。下一年度安排将在各设施公布后更新。`,
            })}
      </p>
      <p style={{ fontSize: ".875rem", margin: 0 }}>
        <Link href={NEW_YEAR_PICKS_PATH}>
          {t({
            ja: "編集部が選んだ「年末年始のおすすめイベント」を見る",
            en: "See our picks: top New Year events in Ueno",
            "zh-cn": "查看编辑部精选「年末年初推荐活动」",
          })}
        </Link>
      </p>

      <section>
        <h2 style={headingStyle}>
          {t({
            ja: "上野動物園・美術館・博物館の年末年始の開館日",
            en: "New Year opening days: Ueno Zoo & museums",
            "zh-cn": "上野动物园・美术馆・博物馆年末年初开放日",
          })}
        </h2>
        <div className="table-scroll">
          <table className="data-table hours">
            <thead>
              <tr>
                <th scope="col">{t({ ja: "施設", en: "Venue", "zh-cn": "设施" })}</th>
                {HOURS_COLUMNS.map((c) => (
                  <th key={c.ja} scope="col">
                    {t(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FACILITY_HOURS.map(({ spotId, open: days, note }) => {
                const spot = getSpot(spotId)
                return (
                  spot && (
                    <tr key={spotId}>
                      <th scope="row">
                        <Link href={`/spots/${spotId}`}>{i18n.spot(spot).name}</Link>
                        {note && (
                          <div style={{ color: "var(--secondary)", fontSize: ".75rem", fontWeight: 400 }}>{t(note)}</div>
                        )}
                      </th>
                      {days.map((isOpen, i) => (
                        <td key={HOURS_COLUMNS[i].ja} style={isOpen ? { fontWeight: 700 } : { color: "var(--secondary)" }}>
                          {isOpen ? open : closed}
                        </td>
                      ))}
                    </tr>
                  )
                )
              })}
            </tbody>
          </table>
        </div>
        <SourceLink id={HOURS_ARTICLE_ID} />
      </section>

      <InArticleAd />

      <section>
        <h2 style={headingStyle}>{t({ ja: "上野周辺の初詣", en: "New Year shrine visits near Ueno", "zh-cn": "上野周边新年参拜" })}</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {HATSUMODE.map(({ articleId, name, points }) => (
            <div key={articleId}>
              <h3 style={{ fontSize: ".9375rem", margin: "0 0 .5rem" }}>{t(name)}</h3>
              <ul style={listStyle}>
                {t(points).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <SourceLink id={articleId} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={headingStyle}>
          {t({ ja: "年末のアメ横が空いている時間帯", en: "When is Ameyoko least crowded?", "zh-cn": "年末阿美横人少的时段" })}
        </h2>
        <ul style={listStyle}>
          {t(AMEYOKO_CROWDS).map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p style={{ fontSize: ".8125rem", color: "var(--secondary)", margin: ".5rem 0 0" }}>
          {t({
            ja: "帝国データバンクによる2024年・2025年の人流データ分析に基づく。",
            en: "Based on Teikoku Databank's analysis of 2024 and 2025 foot-traffic data.",
            "zh-cn": "基于帝国数据银行对2024年・2025年人流数据的分析。",
          })}
        </p>
        <SourceLink id={AMEYOKO_ARTICLE_ID} />
        <p style={{ fontSize: ".8125rem", margin: ".25rem 0 0" }}>
          <Link href="/areas/ameyoko">
            {t({ ja: "アメ横の新店・最新情報を見る", en: "Ameyoko guide", "zh-cn": "查看阿美横新店・最新资讯" })}
          </Link>
        </p>
      </section>

      {events.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({
              ja: `年末年始の上野イベント(${events.length}件)`,
              en: `New Year events in Ueno (${events.length})`,
              "zh-cn": `年末年初上野活动(${events.length}场)`,
            })}
          </h2>
          <CardGrid>
            {events.map((e) => (
              <ArticleCard key={e.id} article={e} />
            ))}
          </CardGrid>
        </section>
      )}

      <RelatedLinks current={NEW_YEAR_PATH} />
    </div>
  )
}

export default Page
