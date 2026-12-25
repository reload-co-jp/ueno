import { FC } from "react"
import { Link } from "@/components/elements/link"

// ジャンル等への横並びリンク。href が # で始まる場合はページ内リンク
export const ChipLinks: FC<{ items: { href: string; label: string }[] }> = ({ items }) => (
  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: ".5rem", fontSize: ".8125rem" }}>
    {items.map(({ href, label }) => {
      const style: React.CSSProperties = {
        display: "inline-block",
        color: "var(--accent)",
        border: "1px solid var(--border)",
        borderRadius: "2px",
        padding: ".25rem .75rem",
        textDecoration: "none",
      }
      return (
        <li key={href}>
          {href.startsWith("#") ? (
            <a href={href} style={style}>
              {label}
            </a>
          ) : (
            <Link href={href} style={style}>
              {label}
            </Link>
          )}
        </li>
      )
    })}
  </ul>
)
