import { buildNewsSitemap } from "@/lib/feed"

export const dynamic = "force-static"

export const GET = () =>
  new Response(buildNewsSitemap(), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
