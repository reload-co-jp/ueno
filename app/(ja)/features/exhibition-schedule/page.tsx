import type { Metadata } from "next"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { EVENT_STATUS_LABELS, EventStatusBadge } from "@/components/elements/card"
import { Link } from "@/components/elements/link"
import { RelatedLinks } from "@/components/elements/related-links"
import { getEventStatus } from "@/lib/data"
import { daysUntil, formatDateRange, todayStr } from "@/lib/date"
import { EXHIBITION_SCHEDULE_PATH, getExhibitionSchedule } from "@/lib/exhibition-schedule"
import { getI18n } from "@/lib/i18n"
import { eventListJsonLd, jsonLdString, pageMetadata } from "@/lib/seo"
import { articlePath } from "@/lib/types"

const getTitle = async (years: string) =>
  (await getI18n()).t({
    ja: `上野の美術展・展覧会スケジュール【${years}年】`,
    en: `Ueno Exhibition Schedule ${years}`,
    "zh-cn": `上野美术展・展览日程【${years}年】`,
  })

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  const { exhibitions, years } = getExhibitionSchedule()
  const n = exhibitions.length
  return pageMetadata({
    title: await getTitle(years),
    description: t({
      ja: `上野の美術館・博物館で開催中・開催予定の展覧会${n}件を会場別・会期順に一覧化。東京国立博物館・国立西洋美術館・東京都美術館・国立科学博物館・上野の森美術館の${years}年の予定と、まもなく終了する展覧会がわかる。`,
      en: `${n} current and upcoming exhibitions in Ueno for ${years}, listed by venue and date: Tokyo National Museum, National Museum of Western Art, Tokyo Metropolitan Art Museum and more, plus shows closing soon.`,
      "zh-cn": `按会场和展期列出上野美术馆・博物馆${years}年正在举办及即将举办的${n}场展览，包括东京国立博物馆、国立西洋美术馆、东京都美术馆等，并介绍即将闭幕的展览。`,
    }),
    path: EXHIBITION_SCHEDULE_PATH,
    noindex: n === 0,
  })
}

const headingStyle = { fontSize: "1rem", margin: "0 0 .5rem" }

const ExhibitionTable: FC<{
  exhibitions: ReturnType<typeof getExhibitionSchedule>["exhibitions"]
  showDaysLeft?: boolean
}> = async ({ exhibitions, showDaysLeft }) => {
  const i18n = await getI18n()
  const { locale, t } = i18n
  const today = todayStr()
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col" style={{ width: "40%" }}>
              {t({ ja: "会期", en: "Dates", "zh-cn": "展期" })}
            </th>
            <th scope="col">{t({ ja: "展覧会", en: "Exhibition", "zh-cn": "展览" })}</th>
          </tr>
        </thead>
        <tbody>
          {exhibitions.map((original) => {
            const e = i18n.article(original)
            const status = getEventStatus(e, today)
            const days = daysUntil(e.eventEndDate, today)
            return (
              <tr key={e.id}>
                <td>
                  <EventStatusBadge
                    status={status}
                    label={
                      !showDaysLeft
                        ? t(EVENT_STATUS_LABELS[status])
                        : days === 0
                          ? t({ ja: "本日終了", en: "Ends today", "zh-cn": "今天结束" })
                          : t({ ja: `あと${days}日`, en: `${days} days left`, "zh-cn": `还剩${days}天` })
                    }
                  />
                  <br />
                  {formatDateRange(e.eventStartDate, e.eventEndDate, locale)}
                </td>
                <td>
                  <Link href={articlePath(e)}>{e.title}</Link>
                  {e.eventLocation && (
                    <div style={{ color: "var(--secondary)", fontSize: ".75rem" }}>{e.eventLocation}</div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const Page: FC = async () => {
  const i18n = await getI18n()
  const { locale, t } = i18n
  const { exhibitions, venues, others, endingSoon, years } = getExhibitionSchedule()
  const title = await getTitle(years)

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {exhibitions.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventListJsonLd(title, exhibitions, locale)) }}
        />
      )}
      <Breadcrumb
        items={[
          { label: t({ ja: "展示・アート", en: "Exhibitions", "zh-cn": "展览・艺术" }), href: "/exhibitions" },
          { label: t({ ja: "展覧会スケジュール", en: "Schedule", "zh-cn": "展览日程" }) },
        ]}
      />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {t({
          ja: "上野の美術館・博物館で開催中・開催予定の展覧会を、会場別に会期順で一覧にしている。会期や休館日は変更される場合があるため、来館前に各施設の公式サイトも確認しておきたい。",
          en: "Current and upcoming exhibitions at Ueno's museums, listed by venue in date order. Dates and closing days may change, so check each venue's official website before you visit.",
          "zh-cn": "按会场和展期顺序列出上野美术馆・博物馆正在举办及即将举办的展览。展期及休馆日可能变更，参观前请确认各设施官网。",
        })}
      </p>

      {venues.length > 0 && (
        <nav aria-label={t({ ja: "会場", en: "Venues", "zh-cn": "会场" })}>
          <ul style={{ display: "flex", flexWrap: "wrap", gap: ".5rem 1rem", listStyle: "none", padding: 0, margin: 0, fontSize: ".875rem" }}>
            {venues.map(({ spot }) => (
              <li key={spot.id}>
                <a href={`#${spot.id}`}>{i18n.spot(spot).name}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {exhibitions.length === 0 && (
        <p style={{ color: "var(--secondary)" }}>
          {t({ ja: "現在掲載中の展覧会はない。", en: "No exhibitions are currently listed.", "zh-cn": "目前没有展览。" })}
        </p>
      )}

      {endingSoon.length > 0 && (
        <section>
          <h2 style={headingStyle}>
            {t({ ja: "まもなく終了する展覧会", en: "Closing soon", "zh-cn": "即将闭幕的展览" })}
          </h2>
          <ExhibitionTable exhibitions={endingSoon} showDaysLeft />
        </section>
      )}

      <InArticleAd />

      {venues.map(({ spot, exhibitions: list }) => {
        const { name } = i18n.spot(spot)
        return (
          <section key={spot.id} id={spot.id} style={{ scrollMarginTop: "5rem" }}>
            <h2 style={headingStyle}>
              {t({ ja: `${name}の展覧会スケジュール`, en: name, "zh-cn": `${name}展览日程` })}
            </h2>
            <ExhibitionTable exhibitions={list} />
            <p style={{ fontSize: ".8125rem", margin: ".5rem 0 0" }}>
              <Link href={`/spots/${spot.id}`}>
                {t({ ja: `${name}の施設情報を見る`, en: `About ${name}`, "zh-cn": `查看${name}设施信息` })}
              </Link>
            </p>
          </section>
        )
      })}

      {others.length > 0 && (
        <section>
          <h2 style={headingStyle}>{t({ ja: "その他の会場", en: "Other venues", "zh-cn": "其他会场" })}</h2>
          <ExhibitionTable exhibitions={others} />
        </section>
      )}

      <RelatedLinks current={EXHIBITION_SCHEDULE_PATH} />
    </div>
  )
}

export default Page
