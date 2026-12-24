import { FC } from "react"
import { Link } from "@/components/elements/link"
import { type Guide, guidePath, GUIDES_LABEL } from "@/lib/guides"
import { getI18n } from "@/lib/i18n"

export const GuideLinks: FC<{ guides: Guide[] }> = async ({ guides }) => {
  const { t } = await getI18n()
  if (guides.length === 0) return null
  return (
    <section>
      <h2 style={{ fontSize: "1rem", margin: "0 0 .75rem" }}>{t(GUIDES_LABEL)}</h2>
      <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: ".875rem", lineHeight: 1.9 }}>
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={guidePath(g)}>{t(g.title)}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
