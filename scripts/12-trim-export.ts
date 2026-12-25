// next build の出力(out/)から、公開に不要なファイルを取り除く(pnpm build から自動実行)。
// GitHub Pages の公開サイズ上限(1GB)に収めるため。
//
// - __next._full.txt: index.txt と同内容で、クライアントからは参照されない
// - 許可一覧だけの店舗ページの .txt: 画面遷移用データ。該当ページへは通常の<a>でリンクしており使われない
import { readdir, rm, stat } from "node:fs/promises"
import path from "node:path"
import { isLicenseOnlyStore, stores } from "@/lib/data"

const OUT_DIR = path.join(process.cwd(), "out")
const SIZE_LIMIT_MB = 1000
// 言語別の出力先(lib/i18n はNext.jsのランタイムに依存しスクリプトから読めないため直接書く)
const LOCALE_DIRS = ["", "en", "zh-cn"]

const main = async () => {
  const licenseOnlyDirs = new Set(
    LOCALE_DIRS.flatMap((dir) =>
      stores.filter(isLicenseOnlyStore).map((s) => path.join(OUT_DIR, dir, "stores", s.id))
    )
  )
  let removed = 0
  let total = 0
  for (const entry of await readdir(OUT_DIR, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue
    const file = path.join(entry.parentPath, entry.name)
    const { size } = await stat(file)
    if (entry.name === "__next._full.txt" || (entry.name.endsWith(".txt") && licenseOnlyDirs.has(entry.parentPath))) {
      await rm(file)
      removed += size
    } else {
      total += size
    }
  }
  const mb = (n: number) => Math.round(n / 1e6)
  console.log(`不要ファイルを${mb(removed)}MB削除。公開サイズ ${mb(total)}MB`)
  if (mb(total) > SIZE_LIMIT_MB) console.warn(`警告: GitHub Pages の上限の目安(${SIZE_LIMIT_MB}MB)を超えている`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
