import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FC } from "react"
import { RestaurantListPage, restaurantListMetadata } from "@/components/elements/restaurant-list-page"
import { getRestaurantCombinations } from "@/lib/restaurants"

type Props = { params: Promise<{ slug: string; genre: string }> }

// slug はエリアのキー
const getFilter = async ({ params }: Props) => {
  const { slug, genre } = await params
  return getRestaurantCombinations().find((c) => c.area.key === slug && c.genre.key === genre)
}

export const generateStaticParams = () =>
  getRestaurantCombinations().map(({ area, genre }) => ({ slug: area.key, genre: genre.key }))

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
