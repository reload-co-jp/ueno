import type { Metadata } from "next"
import { Link } from "@/components/elements/link"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad-slot"
import { Breadcrumb } from "@/components/elements/breadcrumb"
import { ArticleCard, CardGrid } from "@/components/elements/card"
import { RelatedLinks } from "@/components/elements/related-links"
import { getArticleSpots, getPopups } from "@/lib/data"
import { formatDateRange, todayStr } from "@/lib/date"
import { getI18n, type Texts } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { articlePath, type NewsArticle, type Spot } from "@/lib/types"

const TITLES: Texts = {
  ja: "上野のポップアップストア・期間限定ショップ情報",
  en: "Pop-up Stores & Limited-Time Shops in Ueno",
  "zh-cn": "上野快闪店・限时店铺资讯",
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { t } = await getI18n()
  const { ongoing, future } = getPopups(todayStr())
  const active = ongoing.length + future.length
  return pageMetadata({
    title: t(TITLES),
    description: t({
      ja: `上野・御徒町エリアのPOP UPストア・期間限定ショップ情報。${active > 0 ? `開催中・開催予定${active}件を含め、` : ""}上野マルイ・エキュート上野・松坂屋上野店などの施設別に、開催期間・会場・終了状況をまとめて掲載。`,
      en: `Pop-up stores and limited-time shops in the Ueno and Okachimachi area${active > 0 ? `, including ${active} current and upcoming` : ""}, organized by venue such as Ueno Marui, ecute Ueno and Matsuzakaya Ueno, with dates and status.`,
      "zh-cn": `上野・御徒町地区的快闪店・限时店铺资讯。${active > 0 ? `包括正在举办及即将举办的${active}场，` : ""}按上野丸井、ecute上野、松坂屋上野店等设施汇总举办期间、会场及是否已结束。`,
    }),
    path: "/popup",
  })
}

const sectionHeadingStyle = { fontSize: "1rem", margin: "0 0 .75rem" }
const linkStyle = { color: "var(--accent)" }
const listStyle = { margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }

// 施設別の掲載件数・最新記事(施設ページへの導線)。POP UP記事が紐付く施設のみ
const groupBySpot = (articles: NewsArticle[]) => {
  const groups = new Map<string, { spot: Spot; articles: NewsArticle[] }>()
  for (const a of articles) {
    for (const spot of getArticleSpots(a)) {
      const group = groups.get(spot.id) ?? { spot, articles: [] }
      group.articles.push(a)
      groups.set(spot.id, group)
    }
  }
  return Array.from(groups.values()).sort((a, b) => b.articles.length - a.articles.length)
}

const Page: FC = async () => {
  const i18n = await getI18n()
  const { locale, t } = i18n
  const title = t(TITLES)
  const { ongoing, future, past, undated } = getPopups(todayStr())
  const latest = [...undated].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  const bySpot = groupBySpot([...ongoing, ...future, ...latest, ...past])
  const spotNote = (a: NewsArticle) => {
    const names = getArticleSpots(a).map((s) => i18n.spot(s).name)
    return names.length > 0 ? names.join(t({ ja: "・", en: ", ", "zh-cn": "・" })) : undefined
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Breadcrumb items={[{ label: t({ ja: "POP UP", en: "Pop-ups", "zh-cn": "快闪店" }) }]} />
      <h1 style={{ fontSize: "1.125rem", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: ".875rem", color: "var(--secondary)", margin: 0, lineHeight: 1.7 }}>
        {t({
          ja: (
            <>
              上野駅・御徒町駅周辺の商業施設で開かれるPOP UPストア・期間限定ショップの情報をまとめて紹介。開催中・開催予定のものを先頭に、施設別の一覧と終了したPOP UPも掲載している。開催期間・内容は変更される場合があるため、来店前に各記事の公式情報を確認のこと。
              <Link href="/events">上野のイベント情報</Link>や<Link href="/new-stores">上野の新店舗情報</Link>もあわせて確認できる。
            </>
          ),
          en: (
            <>
              Pop-up stores and limited-time shops at commercial facilities around Ueno and Okachimachi stations. Current and upcoming pop-ups come first, followed by listings by venue and past pop-ups. Dates and details may change, so check the official information in each article before visiting. See also{" "}
              <Link href="/events">events in Ueno</Link> and <Link href="/new-stores">new shops in Ueno</Link>.
            </>
          ),
          "zh-cn": (
            <>
              汇总上野站・御徒町站周边商业设施举办的快闪店・限时店铺信息。正在举办及即将举办的排在前面，并按设施列出及收录已结束的快闪店。举办期间及内容可能变更，到店前请确认各文章中的官方信息。也可查看
              <Link href="/events">上野活动资讯</Link>和<Link href="/new-stores">上野新店资讯</Link>。
            </>
          ),
        })}
      </p>

      {bySpot.length > 0 && (
        <nav aria-label={t({ ja: "施設から探す", en: "Browse by venue", "zh-cn": "按设施查找" })}>
          <h2 style={sectionHeadingStyle}>{t({ ja: "施設から探す", en: "Browse by venue", "zh-cn": "按设施查找" })}</h2>
          <ul style={listStyle}>
            {bySpot.map(({ spot, articles }) => (
              <li key={spot.id}>
                <Link href={`/spots/${spot.id}`} style={linkStyle}>
                  {i18n.spot(spot).name}
                </Link>
                {t({
                  ja: `のPOP UP・催事(${articles.length}件)`,
                  en: ` — pop-ups & special shops (${articles.length})`,
                  "zh-cn": `的快闪店・特卖(${articles.length})`,
                })}
              </li>
            ))}
          </ul>
        </nav>
      )}

      <InArticleAd />

      <section>
        <h2 style={sectionHeadingStyle}>
          {t({
            ja: `開催中のPOP UP(${ongoing.length}件)`,
            en: `Open now (${ongoing.length})`,
            "zh-cn": `正在举办的快闪店(${ongoing.length})`,
          })}
        </h2>
        {ongoing.length === 0 ? (
          <p style={{ color: "var(--secondary)", fontSize: ".875rem", margin: 0 }}>
            {t({
              ja: "開催期間を確認できた開催中のPOP UPは現在ない。下の新着情報もあわせて確認のこと。",
              en: "No pop-ups with confirmed dates are open right now. See the latest pop-up news below.",
              "zh-cn": "目前没有已确认举办期间且正在举办的快闪店。请同时查看下方的最新资讯。",
            })}
          </p>
        ) : (
          <CardGrid>
            {ongoing.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        )}
      </section>

      {future.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({
              ja: `開催予定のPOP UP(${future.length}件)`,
              en: `Coming soon (${future.length})`,
              "zh-cn": `即将举办的快闪店(${future.length})`,
            })}
          </h2>
          <CardGrid>
            {future.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </section>
      )}

      {latest.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({
              ja: `新着POP UP・期間限定ショップ情報(${latest.length}件)`,
              en: `Latest pop-up news (${latest.length})`,
              "zh-cn": `最新快闪店・限时店铺资讯(${latest.length})`,
            })}
          </h2>
          <p style={{ color: "var(--secondary)", fontSize: ".8125rem", margin: "0 0 .75rem" }}>
            {t({
              ja: "開催期間が未発表、または記事内で確認できないもの。最新の開催状況は各記事の公式情報で確認のこと。",
              en: "Dates not yet announced or not confirmed in the article. Check the official information for the latest status.",
              "zh-cn": "举办期间尚未公布或文章中无法确认。最新情况请以各文章中的官方信息为准。",
            })}
          </p>
          <CardGrid>
            {latest.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </CardGrid>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>
            {t({
              ja: `終了したPOP UP(${past.length}件)`,
              en: `Past pop-ups (${past.length})`,
              "zh-cn": `已结束的快闪店(${past.length})`,
            })}
          </h2>
          <ul style={listStyle}>
            {past.map((original) => {
              const a = i18n.article(original)
              const venue = spotNote(original)
              return (
                <li key={a.id}>
                  <Link href={articlePath(a)} style={linkStyle}>
                    {a.title}
                  </Link>
                  <span style={{ color: "var(--secondary)", fontSize: ".75rem" }}>
                    {" "}
                    ({t({ ja: "終了", en: "Ended", "zh-cn": "已结束" })}・{formatDateRange(a.eventStartDate, a.eventEndDate, locale)}
                    {venue && `・${venue}`})
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <RelatedLinks current="/popup" />
    </div>
  )
}

export default Page
