import { buildRssFeed } from "@/lib/feed"

export const dynamic = "force-static"

export const GET = () =>
  new Response(buildRssFeed("ja"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
