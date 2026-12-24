"use client"

import { sendGAEvent } from "@next/third-parties/google"
import { FC, useEffect, useState } from "react"

type Method = "x" | "facebook" | "line" | "copy_link"
type CopyState = "idle" | "copied" | "failed"

// 文言はサーバー側で言語を解決して渡す(lib/i18nは翻訳データを含むためクライアントから参照しない)
export type ShareLabels = {
  heading: string
  copy: string
  copied: string
  failed: string
}

export const ShareButtonList: FC<{
  url: string
  title: string
  itemId: string
  contentType: string
  labels: ShareLabels
}> = ({ url, title, itemId, contentType, labels }) => {
  const [copyState, setCopyState] = useState<CopyState>("idle")

  useEffect(() => {
    if (copyState === "idle") return
    const timer = setTimeout(() => setCopyState("idle"), 2000)
    return () => clearTimeout(timer)
  }, [copyState])

  // GA4の推奨イベント「share」。method・content_type・item_idは標準パラメータ
  const track = (method: Method) =>
    sendGAEvent("event", "share", {
      method,
      content_type: contentType,
      item_id: itemId,
    })

  const copy = async () => {
    track("copy_link")
    try {
      await navigator.clipboard.writeText(url)
      setCopyState("copied")
    } catch {
      setCopyState("failed")
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const links: { method: Method; label: string; href: string }[] = [
    {
      method: "x",
      label: "X",
      href: `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodedUrl}`,
    },
    {
      method: "facebook",
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      method: "line",
      label: "LINE",
      href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`,
    },
  ]

  return (
    <div role="group" aria-label={labels.heading} className="share-buttons">
      <span className="share-heading">{labels.heading}</span>
      {links.map(({ method, label, href }) => (
        <a
          key={method}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track(method)}
        >
          {label}
        </a>
      ))}
      <button type="button" onClick={copy}>
        <span aria-live="polite">
          {copyState === "idle" ? labels.copy : labels[copyState]}
        </span>
      </button>
    </div>
  )
}
