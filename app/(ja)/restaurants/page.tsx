import { RestaurantListPage, restaurantListMetadata } from "@/components/elements/restaurant-list-page"

export const generateMetadata = () => restaurantListMetadata({})

const Page = () => <RestaurantListPage filter={{}} />

export default Page
