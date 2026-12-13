import { ImageResponse } from "next/og"

export const dynamic = "force-static"

// 構造化データ(publisher.logo)・RSSフィードで使う発行元ロゴ。Googleの推奨(112px以上・正方形可)に合わせる
export const GET = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c0483a",
          color: "#fff",
          fontSize: 320,
          fontWeight: 700,
        }}
      >
        上
      </div>
    ),
    { width: 512, height: 512 },
  )
