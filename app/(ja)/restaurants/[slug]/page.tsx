import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { RestaurantListPage, restaurantListMetadata } from "@/components/elements/restaurant-list-page"
import { getRestaurantArea, getRestaurantGenre, RESTAURANT_AREAS, RESTAURANT_GENRES } from "@/lib/restaurants"

type Props = { params: Promise<{ slug: string }> }

// slug はジャンルまたはエリアのキー
const getFilter = async ({ params }: Props) => {
  const { slug } = await params
  const genre = getRestaurantGenre(slug)
  const area = getRestaurantArea(slug)
  return genre ? { genre } : area ? { area } : null
}

export const generateStaticParams = () => [...RESTAURANT_GENRES, ...RESTAURANT_AREAS].map(({ key }) => ({ slug: key }))

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const filter = await getFilter(props)
  return filter ? restaurantListMetadata(filter) : {}
}

const Page: FC<Props> = async (props) => {
  const filter = await getFilter(props)
  if (!filter) notFound()
  return <RestaurantListPage filter={filter} />
}

export default Page
