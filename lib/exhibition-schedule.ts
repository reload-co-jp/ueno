// 「上野 美術展 2027」「国立西洋美術館 スケジュール」等の検索向けに、展覧会を会場別・会期順にまとめる
import { getArticleSpotIds, getFutureEvents, getOngoingEvents, getSpot } from "@/lib/data"
import { daysUntil, todayStr } from "@/lib/date"
import type { Spot } from "@/lib/types"

type EventArticle = ReturnType<typeof getOngoingEvents>[number]

export const EXHIBITION_SCHEDULE_PATH = "/features/exhibition-schedule"

// この日数以内に閉幕する展覧会を「まもなく終了」とする
const ENDING_SOON_DAYS = 30

// 検索需要の大きい主要館を先に並べる。その他の会場は後ろに掲載順で続ける
const VENUE_ORDER = ["tnm", "nmwa", "tobikan", "kahaku", "ueno-mori", "geidai", "shitamachi-museum"]
const venueRank = (id: string) => {
  const i = VENUE_ORDER.indexOf(id)
  return i === -1 ? VENUE_ORDER.length : i
}

export const getExhibitionSchedule = () => {
  const today = todayStr()
  const exhibitions = [...getOngoingEvents(today), ...getFutureEvents(today)]
    .filter((e) => e.category === "exhibition")
    // 東京藝術大学の取手館(茨城県)は上野の会場ではない
    .filter((e) => !e.eventLocation?.includes("取手館"))
    .sort((a, b) => a.eventStartDate.localeCompare(b.eventStartDate))

  const groups = new Map<string, EventArticle[]>()
  for (const e of exhibitions) {
    const id = getArticleSpotIds(e)[0] ?? ""
    groups.set(id, [...(groups.get(id) ?? []), e])
  }
  const venues: { spot: Spot; exhibitions: EventArticle[] }[] = [...groups]
    .flatMap(([id, list]) => {
      const spot = getSpot(id)
      return spot ? [{ spot, exhibitions: list }] : []
    })
    .sort((a, b) => venueRank(a.spot.id) - venueRank(b.spot.id))

  const endingSoon = exhibitions
    .filter((e) => e.eventStartDate.slice(0, 10) <= today && daysUntil(e.eventEndDate, today) <= ENDING_SOON_DAYS)
    .sort((a, b) => a.eventEndDate.localeCompare(b.eventEndDate))

  const thisYear = today.slice(0, 4)
  const lastStartYear = exhibitions.at(-1)?.eventStartDate.slice(0, 4) ?? thisYear
  return {
    exhibitions,
    venues,
    others: groups.get("") ?? [],
    endingSoon,
    // 「2026-2027」のように、掲載中の展覧会の開幕年までをタイトルに出す
    years: lastStartYear > thisYear ? `${thisYear}-${lastStartYear}` : thisYear,
  }
}
