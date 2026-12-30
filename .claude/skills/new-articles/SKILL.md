---
name: new-articles
description: 上野・御徒町エリアのニュース記事を新規取得して公開する定型フロー。「新規記事取得」「新しい記事を取って」「記事を更新」などと言われたときに使う。スクレイプ→抽出→重複排除→下書きレビュー→生成・公開・加筆→店舗登録→翻訳→型チェック→mainへcommit/pushまで行う。
---

# 新規記事取得

作業は main ブランチで直接行い、PR は作らない。最後に main へ commit / push する。

## 1. 取得〜重複排除

```bash
pnpm scrape && pnpm extract && pnpm dedupe-and-link
```

- `extract` は20分以上かかる。Bash の `run_in_background: true`、`timeout: 7200000` で実行し、完了通知を待つ。
- 途中で止まった場合は `pnpm extract && pnpm dedupe-and-link` だけ再実行する（同一内容はキャッシュ再利用される）。
- dedupe の出力（公開済み重複数・除外リスト一致数・終了済み数・残り下書き数）を控えておく。

## 2. 下書きレビュー（`data/drafts/articles.json`）

各下書きについて以下に当てはまるものを除外する。

- 公開済み記事（`data/news.json`）と同じ話題の重複。続報で内容が別なら残してよい
- 開催・販売期間が終了したイベント／キャンペーン
- 広告・PR色が強いもの、求人、スクール勧誘
- 弱い情報源: docomo irohameguri、SPA!、t.co 短縮リンクのみ、出典不明
- エリア外: 目安は緯度 35.698–35.728 / 経度 139.76–139.795（上野・御徒町・湯島・根岸・入谷周辺）
- 古いニュース: Walkerplus は数年前の記事の再掲が多い。ソースページを `curl -sL URL | grep -o '"datePublished":"[^"]*"'` で確認する（tv-asahi は取得不可）
- 臨時休業など一時的で価値の低い告知、行政の用地取得など読者向けでない話題

判断後:

- 残す下書きだけを `data/drafts/articles.json` に書き戻す。
- 除外したものは `data/excluded-articles.json` に `{"title": ..., "reason": ...}` で追記する。**このファイルは末尾改行なし**を維持する（書き換えで改行が付いたら `truncate -s -1`）。

## 3. 画像チェック

- goguynet（`*.goguynet.jp`）の下書きはマスコット画像 `mega-sato-face.png` がプレースホルダとして入っていることがある。記事ページの `og:image` に差し替える。
- 画像保存は `scripts/lib/save-image.ts` の `downloadAndSaveImage("articles", url)` を tsx スクリプトの async IIFE 内で呼ぶ。
- 記事の画像フィールド名は `imageUrl`（`image` ではない）。

## 3.5 公開後の本文チェック

- 抽出時のメモ（「一覧ページでは見出しが途中で省略」「具体的な日付は不明」など）がタイトル・要約・本文に残っていないか確認する。残っていればソースページから正しい情報を取って直す。
- タイトルが「…」で途切れていたら og:title を元に付け直す。
- `data/news.json` を手で書き換えたら、**末尾改行なし**を維持する。

## 4. 生成〜店舗登録

`--since` には今日の日付（YYYY-MM-DD）を入れる。

```bash
pnpm generate-articles && pnpm publish-drafts && pnpm enrich-articles 1200 --since=YYYY-MM-DD && pnpm register-stores
```

- `generate-articles` は情報源ページと、Web検索で特定した公式ページ・プレスリリース・報道記事の本文を読み、1500〜2500字を目安に本文を書く。1件ごとに検索と取得が入るため、`run_in_background: true` で実行する。
- 根拠に使ったページは `sources` に自動で追加される。追加されたURLが別の年・別会場の催しでないか確認する。
- 加筆後も1200字未満の記事は、公式サイトやプレスリリースを自分で調べ、見どころ・料金・時間・予約方法などを補う。確認できる事実が無ければ短いままでよい（言い換えや一般論で字数を増やさない）。
- 展覧会・主要イベントは `eventFee`・`eventLocation`・`eventOfficialUrl` も埋める。有料の催しの `eventFee` に「無料」の語を入れない（無料扱いになる）。
- `register-stores` が番地不足などでスキップした新店舗は、住所を調べるかユーザーに確認して手動登録する。
  - 座標は国土地理院: `https://msearch.gsi.go.jp/address-search/AddressSearch?q=<住所>`
  - `data/stores.json` のフィールド: id, name, category, address, lat, lng, hours, openingDate, officialUrl, source, area
  - 該当記事の `relatedStoreIds` に店舗 id を追加する。
- 店舗ではないもの（イベント・施設企画など）は登録しない。

## 5. 翻訳と型チェック

```bash
pnpm translate && pnpm -s tsc --noEmit -p .
```

- `data/i18n/en.json` と `data/i18n/zh-cn.json` に新規記事 id・新規店舗がすべて入っていることを確認する。

## 6. commit / push

- 変更対象: `data/news.json`、`data/stores.json`、`data/excluded-articles.json`、`data/i18n/*.json`、`public/images/articles/*`（不要になったプレースホルダ画像は削除）。
- コミットメッセージは通常の日本語で、公開した記事の一覧と除外件数を書く。
- `git push origin main`（ネットワークエラー時はバックオフして最大4回リトライ）。

## 注意

- `scripts/lib/fetch-raw.ts` は個人情報を含むため、編集する場合は Edit ツールのみを使う。

## 報告

最後にユーザーへ以下を簡潔に報告する。

- dedupe の内訳と、残した件数／除外件数（除外理由の要約）
- 公開した記事の id とタイトル
- 加筆・店舗登録の結果（手動対応が必要なものがあれば明記）
- 翻訳・型チェックの結果と push したコミットハッシュ
