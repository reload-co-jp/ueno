import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { RestaurantListPage, restaurantListMetadata } from "@/components/elements/restaurant-list-page"
import { getRestaurantStation, RESTAURANT_STATIONS } from "@/lib/restaurants"

type Props = { params: Promise<{ station: string }> }

export const generateStaticParams = () => RESTAURANT_STATIONS.map(({ key }) => ({ station: key }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const station = getRestaurantStation((await params).station)
  return station ? restaurantListMetadata({ station }) : {}
}

const Page: FC<Props> = async ({ params }) => {
  const station = getRestaurantStation((await params).station)
  if (!station) notFound()
  return <RestaurantListPage filter={{ station }} />
}

export default Page
