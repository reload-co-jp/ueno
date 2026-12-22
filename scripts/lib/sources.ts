// README「2. 情報源」「情報源の優先順位」準拠
import {
  KAHAKU_EXHIBITIONS_FORM,
  kaitenHeitenToHtml,
  kahakuExhibitionsToHtml,
  matsuzakayaToHtml,
  tnmExhibitionsToHtml,
  uenoZooNewsToHtml,
  uenoZooToHtml,
} from "./source-adapters"

export type SourceType =
  | "government" // 1. 行政・公的機関
  | "official_site" // 2. 店舗・施設の公式サイト
  | "press_release" // 3. PR TIMES等企業公式プレスリリース
  | "platform" // 4. イベントプラットフォーム
  | "database" // 5. 食べログ・Google Maps等の店舗データベース
  | "sns" // 6. SNS
  | "media" // 7. その他Webメディア

export const SOURCE_PRIORITY: Record<SourceType, number> = {
  government: 1,
  official_site: 2,
  press_release: 3,
  platform: 4,
  database: 5,
  sns: 6,
  media: 7,
}

export interface Source {
  id: string
  name: string
  url: string
  type: SourceType
  // このソースから抽出されうる情報カテゴリ(ヒント。キーワード一致が無い場合の既定カテゴリに使う)
  categoryHints: string[]
  // true: 本文ブロックに「上野」を含むものだけ採用する(全国横断のキーワード検索結果ページ向け。
  //       ノイズ記事の混入を防ぐ)
  // false: URL自体が上野エリア専用なので無条件で採用する(店舗・施設の公式サイト等)
  strictAreaFilter: boolean
  // 一覧ページ用: 個別記事詳細へのリンクを検出する部分文字列パターン。
  // 設定すると、このパターンを含むhrefを詳細ページURL候補として収集し、
  // sourcesには一覧ページURLでなく該当項目の詳細ページURLを採用する(extract.ts参照)。
  detailLinkPattern?: string
  // 一覧ページがJSで描画されるサイト向け(source-adapters.ts参照)。
  // fetchUrl: 実際に取得するURL(ページが描画に使うJSON API等)。urlは人が見る一覧ページのまま残し、
  //           詳細リンクが無い項目のsourcesや相対URLの解決に使う。
  // fetchForm: 指定時はfetchUrlへmultipart/form-dataでPOSTする。
  // toHtml: 取得した本文を抽出用HTMLへ変換する(省略時はRSSならHTML化、それ以外はそのまま)。
  fetchUrl?: string
  fetchForm?: Record<string, string>
  // 追加で取得するページ(RSSの2ページ目以降等)。本文はPAGE_SEPARATORで連結して保存される(fetch-raw.ts)
  extraFetchUrls?: string[]
  toHtml?: (body: string) => string
}

export const SOURCES: Source[] = [
  {
    id: "tokyo-ueno-park-event",
    name: "東京都建設局・上野恩賜公園「イベント案内」",
    url: "https://www.kensetsu.metro.tokyo.lg.jp/jimusho/toubuk/ueno/event",
    type: "government",
    categoryHints: ["event", "facility_news"],
    strictAreaFilter: false,
  },
  {
    id: "taito-navi-event",
    name: "台東区公式観光情報サイト「TAITOおでかけナビ」",
    url: "https://t-navi.city.taito.lg.jp/event?keyword=%E4%B8%8A%E9%87%8E",
    type: "government",
    categoryHints: ["event"],
    strictAreaFilter: true,
  },
  {
    id: "prtimes-ueno",
    name: "PR TIMES「上野」",
    url: "https://prtimes.jp/main/action.php?run=html&page=searchkey&search_word=%E4%B8%8A%E9%87%8E",
    type: "press_release",
    categoryHints: ["new_opening", "event", "popup", "sale", "campaign", "new_product"],
    strictAreaFilter: true,
    detailLinkPattern: "/main/html/rd/p/",
  },
  {
    id: "google-news-ueno",
    name: "Googleニュース「上野」",
    url: "https://news.google.com/rss/search?q=%E4%B8%8A%E9%87%8E&hl=ja&gl=JP&ceid=JP:ja",
    type: "media",
    categoryHints: ["local_news"],
    strictAreaFilter: true,
    // RSS。extract.tsでitem毎の<a href=link>に変換され、詳細URLは元記事URLにデコードされる
    detailLinkPattern: "news.google.com/rss/articles/",
  },
  {
    id: "google-news-ueno-open",
    name: "Googleニュース「上野 オープン」",
    // 新規オープン・閉店の報道を拾う(食べログの新店一覧がクローラーを拒否するようになったための代替)
    url: "https://news.google.com/rss/search?q=%E4%B8%8A%E9%87%8E+%E3%82%AA%E3%83%BC%E3%83%97%E3%83%B3+when%3A14d&hl=ja&gl=JP&ceid=JP:ja",
    type: "media",
    categoryHints: ["new_opening"],
    strictAreaFilter: true,
    detailLinkPattern: "news.google.com/rss/articles/",
  },
  {
    id: "google-news-okachimachi-open",
    name: "Googleニュース「御徒町 オープン」",
    // 「上野 オープン」では拾えない御徒町駅周辺の新店報道を拾う
    url: "https://news.google.com/rss/search?q=%E5%BE%A1%E5%BE%92%E7%94%BA+%E3%82%AA%E3%83%BC%E3%83%97%E3%83%B3+when%3A14d&hl=ja&gl=JP&ceid=JP:ja",
    type: "media",
    categoryHints: ["new_opening"],
    strictAreaFilter: true,
    detailLinkPattern: "news.google.com/rss/articles/",
  },
  {
    id: "google-news-ameyoko",
    name: "Googleニュース「アメ横」",
    url: "https://news.google.com/rss/search?q=%E3%82%A2%E3%83%A1%E6%A8%AA&hl=ja&gl=JP&ceid=JP:ja",
    type: "media",
    categoryHints: ["local_news"],
    strictAreaFilter: true,
    detailLinkPattern: "news.google.com/rss/articles/",
  },
  {
    id: "google-news-okachimachi",
    name: "Googleニュース「御徒町」",
    url: "https://news.google.com/rss/search?q=%E5%BE%A1%E5%BE%92%E7%94%BA&hl=ja&gl=JP&ceid=JP:ja",
    type: "media",
    categoryHints: ["local_news"],
    strictAreaFilter: true,
    detailLinkPattern: "news.google.com/rss/articles/",
  },
  {
    id: "goguynet-taito-openclose",
    name: "号外NET 台東区「開店・閉店」",
    // 台東区の地域ブログの開店・閉店カテゴリ(RSS、1ページ約10件≒1か月強)。
    // 浅草・蔵前等の区内他エリアも含むため、上野・御徒町周辺の店だけをLLM抽出で採る
    url: "https://taito.goguynet.jp/category/cat_openclose/",
    fetchUrl: "https://taito.goguynet.jp/category/cat_openclose/feed/",
    type: "media",
    categoryHints: ["new_opening", "closing"],
    strictAreaFilter: true,
    detailLinkPattern: "taito.goguynet.jp/20",
  },
  {
    id: "kaiten-heiten-tokyo",
    name: "開店閉店.com 東京",
    url: "https://kaiten-heiten.com/category/tokyo/",
    type: "media",
    categoryHints: ["new_opening", "closing"],
    strictAreaFilter: true,
    // 東京全域のRSS(1ページ約10件≒1日分)。取得間隔が空いても取りこぼさないよう5ページ分取得し、
    // 住所等で上野エリアの記事だけに絞る(source-adapters.ts)
    fetchUrl: "https://kaiten-heiten.com/category/tokyo/feed/",
    extraFetchUrls: [2, 3, 4, 5].map((n) => `https://kaiten-heiten.com/category/tokyo/feed/?paged=${n}`),
    toHtml: kaitenHeitenToHtml,
    detailLinkPattern: "kaiten-heiten.com/",
  },
  {
    id: "tobikan",
    name: "東京都美術館",
    url: "https://www.tobikan.jp/exhibition/",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
  },
  {
    id: "tnm",
    name: "東京国立博物館 特別展",
    url: "https://www.tnm.jp/modules/r_exhibition/index.php?controller=ctg&cid=1",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
    // 一覧HTMLの詳細リンクは項目名を持たず対応付けできないので、同じ一覧のRSSから取得する
    fetchUrl: "https://www.tnm.jp/modules/r_exhibition/index.php?controller=ctg_feed&cid=1&lang=ja",
    toHtml: tnmExhibitionsToHtml,
    detailLinkPattern: "r_free_page/index.php?id=",
  },
  {
    id: "kahaku",
    name: "国立科学博物館",
    url: "https://www.kahaku.go.jp/tenji/exhibitions.html",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
    // 一覧はJS描画。ページが叩く展示一覧APIから取得し、上野本館の開催中・予定分だけHTML化する
    fetchUrl: "https://www.kahaku.go.jp/json/air_query/air_query_api.php",
    fetchForm: KAHAKU_EXHIBITIONS_FORM,
    toHtml: kahakuExhibitionsToHtml,
    detailLinkPattern: "/tenji-event/",
  },
  {
    id: "ueno-mori",
    name: "上野の森美術館",
    url: "https://www.ueno-mori.org/exhibitions/",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
    // 一覧ページはカレンダー形式で画像を持たない。展示ごとの画像はarticle.cgi詳細ページのみにある。
    detailLinkPattern: "article.cgi?id=",
  },
  {
    id: "geidai",
    name: "東京藝術大学大学美術館",
    url: "https://museum.geidai.ac.jp/exhibit/",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
  },
  {
    id: "nmwa-current",
    name: "国立西洋美術館 開催中の展覧会",
    url: "https://www.nmwa.go.jp/jp/exhibitions/current.html",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
  },
  {
    id: "nmwa-upcoming",
    name: "国立西洋美術館 今後の展覧会",
    url: "https://www.nmwa.go.jp/jp/exhibitions/upcoming.html",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
  },
  {
    id: "shitamachi-museum",
    name: "台東区立したまちミュージアム",
    url: "https://www.taitogeibun.net/shitamachi/tenji/schedule/",
    type: "official_site",
    categoryHints: ["exhibition"],
    strictAreaFilter: false,
  },
  {
    id: "t-bunka",
    name: "東京文化会館",
    url: "https://www.t-bunka.jp/stage/",
    type: "official_site",
    categoryHints: ["event"],
    strictAreaFilter: false,
  },
  {
    id: "kodomo-library",
    name: "国際こども図書館",
    url: "https://www.kodomo.go.jp/event/event/future",
    type: "official_site",
    categoryHints: ["event"],
    strictAreaFilter: false,
  },
  {
    id: "sougakudou-concert",
    name: "旧東京音楽学校奏楽堂 演奏会",
    url: "https://www.taitogeibun.net/sougakudou/concert/",
    type: "official_site",
    categoryHints: ["event"],
    strictAreaFilter: false,
  },
  {
    id: "sougakudou-workshop",
    name: "旧東京音楽学校奏楽堂 講座・ワークショップ",
    url: "https://www.taitogeibun.net/sougakudou/workshop/",
    type: "official_site",
    categoryHints: ["event"],
    strictAreaFilter: false,
  },
  {
    id: "bentendo",
    name: "不忍池辯天堂",
    url: "https://bentendo.kaneiji.jp/",
    type: "official_site",
    categoryHints: ["event", "facility_news"],
    strictAreaFilter: false,
  },
  {
    id: "kyu-iwasaki-tei",
    name: "旧岩崎邸庭園",
    url: "https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/index.html",
    type: "official_site",
    categoryHints: ["event", "facility_news"],
    strictAreaFilter: false,
  },
  {
    id: "ueno-zoo",
    name: "上野動物園",
    url: "https://www.tokyo-zoo.net/ueno/events/index.html",
    type: "official_site",
    categoryHints: ["event", "facility_news"],
    strictAreaFilter: false,
    // 一覧はJS描画。ページが叩くイベント一覧APIから取得する
    fetchUrl: "https://www.tokyo-zoo.net/api/event/event-list.jsp?id=2718",
    toHtml: uenoZooToHtml,
    detailLinkPattern: "/ueno/events/",
  },
  {
    id: "ueno-zoo-news",
    name: "上野動物園 お知らせ",
    url: "https://www.tokyo-zoo.net/ueno/news/index.html",
    type: "official_site",
    categoryHints: ["facility_news", "event"],
    strictAreaFilter: false,
    // 静的HTMLだが過去1年分以上が並ぶので、直近30日の掲載分だけに絞る
    toHtml: uenoZooNewsToHtml,
    detailLinkPattern: "/news/",
  },
  {
    id: "ecute-ueno-campaign",
    name: "エキュート上野 キャンペーン",
    url: "https://www.ecute.jp/ueno/campaign",
    type: "official_site",
    categoryHints: ["campaign", "sale"],
    strictAreaFilter: false,
  },
  {
    id: "ecute-ueno-limitedshop",
    name: "エキュート上野 期間限定ショップ",
    url: "https://www.ecute.jp/ueno/limitedshop",
    type: "official_site",
    categoryHints: ["popup", "new_opening"],
    strictAreaFilter: false,
  },
  {
    id: "matsuzakaya-ueno",
    name: "松坂屋上野店",
    url: "https://www.matsuzakaya.co.jp/ueno/event/",
    type: "official_site",
    categoryHints: ["event", "sale", "campaign", "popup"],
    strictAreaFilter: false,
    // 一覧はSPA。ページが読むイベントJSONから取得する
    fetchUrl: "https://www.matsuzakaya.co.jp/spa_assets/events/ueno.json",
    toHtml: matsuzakayaToHtml,
    detailLinkPattern: "/ueno/",
  },
  {
    id: "ueno-kanko",
    name: "上野観光連盟",
    url: "https://www.ueno.or.jp/",
    type: "official_site",
    categoryHints: ["event", "local_news"],
    strictAreaFilter: false,
    detailLinkPattern: "ueno.or.jp/post/",
  },
  {
    id: "yushima-tenjin",
    name: "湯島天満宮 お知らせ",
    url: "https://www.yushimatenjin.or.jp/news/",
    type: "official_site",
    categoryHints: ["event", "facility_news"],
    strictAreaFilter: false,
    detailLinkPattern: "yushimatenjin.or.jp/news/",
  },
]

export const getSource = (id: string) => SOURCES.find((s) => s.id === id)
