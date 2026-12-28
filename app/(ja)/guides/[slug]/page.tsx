import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC, Fragment } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { CardGrid, SpotCard, StoreCard } from "@/components/elements/card"
import { GuideLinks } from "@/components/elements/guide-links"
import { Link } from "@/components/elements/link"
import { RelatedLinks } from "@/components/elements/related-links"
import { getSpot, getStore } from "@/lib/data"
import { formatDate } from "@/lib/date"
import { STORE_NOTES } from "@/lib/gachi-chuka"
import { getGuide, guidePath, GUIDES, GUIDES_LABEL, GUIDES_PATH, type GuideSection } from "@/lib/guides"
import { getI18n } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { VISITOR_INFO, VISITOR_INFO_CHECKED_AT, VISITOR_INFO_LABELS } from "@/lib/visitor-info"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const guide = getGuide((await params).slug)
  if (!guide) return {}
  const { t } = await getI18n()
  return pageMetadata({ title: t(guide.title), description: t(guide.description), path: guidePath(guide) })
}

const bodyStyle = { fontSize: ".875rem", lineHeight: 1.8, margin: 0 }

const noteStyle = { fontSize: ".8125rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }

const VisitorTable: FC<NonNullable<GuideSection["table"]>> = async ({ spotIds, fields }) => {
  const i18n = await getI18n()
  const { t } = i18n
  return (
    <table className="data-table stacked">
      <thead>
        <tr>
          <th scope="col">{t({ ja: "施設", en: "Venue", "zh-cn": "设施" })}</th>
          {fields.map((f) => (
            <th key={f} scope="col">
              {t(VISITOR_INFO_LABELS[f])}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {spotIds.map((id) => {
          const spot = getSpot(id)
          const info = VISITOR_INFO[id]
          if (!spot || !info) return null
          return (
            <tr key={id}>
              <th scope="row">
                <Link href={`/spots/${id}`}>{i18n.spot(spot).name}</Link>
              </th>
              {fields.map((f) => (
                <td key={f} data-label={t(VISITOR_INFO_LABELS[f])}>
                  {info[f] ? t(info[f]) : "—"}
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

const Page: FC<Props> = async ({ params }) => {
  const guide = getGuide((await params).slug)
  if (!guide) notFound()
  const { locale, t } = await getI18n()

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      <Breadcrumb items={[{ label: t(GUIDES_LABEL), href: GUIDES_PATH }, { label: t(guide.label) }]} />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{t(guide.title)}</h1>
      <p style={{ ...bodyStyle, color: "var(--secondary)" }}>{t(guide.lead)}</p>

      {guide.sections.map((s, i) => {
        // コースの順路は番号付き、それ以外は箇条書き
        const List = guide.slug === "model-course" ? "ol" : "ul"
        return (
          <Fragment key={s.heading.ja}>
            {i === 1 && <InArticleAd />}
            <section style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
              <h2 style={{ fontSize: "1rem", margin: 0 }}>{t(s.heading)}</h2>
              {s.text && <p style={bodyStyle}>{t(s.text)}</p>}
              {s.list && (
                <List style={{ ...bodyStyle, paddingLeft: "1.25rem" }}>
                  {t(s.list).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </List>
              )}
              {s.table && <VisitorTable {...s.table} />}
              {s.spotIds && (
                <CardGrid>
                  {s.spotIds.map((id) => {
                    const spot = getSpot(id)
                    return spot && <SpotCard key={id} spot={spot} />
                  })}
                </CardGrid>
              )}
              {s.storeIds && (
                <CardGrid>
                  {s.storeIds.map((id) => {
                    const store = getStore(id)
                    const note = STORE_NOTES[id]
                    return store && <StoreCard key={id} store={store} note={note && t(note)} />
                  })}
                </CardGrid>
              )}
              {s.source && (
                <p style={bodyStyle}>
                  <a href={s.source.href} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                    {t(s.source.label)}
                  </a>
                </p>
              )}
              {s.link && (
                <p style={bodyStyle}>
                  <Link href={s.link.href}>{t(s.link.label)}</Link>
                </p>
              )}
            </section>
          </Fragment>
        )
      })}

      {guide.checkedNote && guide.checkedAt && (
        <p style={noteStyle}>{t(guide.checkedNote)(formatDate(guide.checkedAt, locale))}</p>
      )}
      {(!guide.checkedNote || guide.sections.some((s) => s.table)) && (
        <p style={noteStyle}>
          {t({
            ja: `施設の開館時間・料金などは${formatDate(VISITOR_INFO_CHECKED_AT, locale)}に各施設の公式サイトで確認した内容。臨時の変更もあるため、最新情報は公式サイトで確認したい。`,
            en: `Venue hours and admission were checked on each venue's official website on ${formatDate(VISITOR_INFO_CHECKED_AT, locale)}. Check official websites for the latest changes.`,
            "zh-cn": `设施开放时间・门票等为${formatDate(VISITOR_INFO_CHECKED_AT, locale)}在各设施官网确认的内容。可能临时变更，请以官网最新信息为准。`,
          })}
        </p>
      )}
      <GuideLinks guides={GUIDES.filter((g) => g !== guide)} />
      <RelatedLinks />
    </div>
  )
}

export default Page
