"use client"

import { useEffect } from "react"
import type { Lang } from "@/lib/i18n"

function send(payload: Record<string, string | undefined>) {
  const body = JSON.stringify(payload)
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "text/plain" }))
  } else {
    fetch("/api/events", { method: "POST", body, keepalive: true }).catch(() => undefined)
  }
}

export function EventTracker({ lang }: { lang: Lang }) {
  useEffect(() => {
    const key = `elias-pv:${location.pathname}`
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1")
      send({ type: "pageview", path: location.pathname, referrer: document.referrer || undefined, locale: lang })
    }

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a")
      if (!anchor) return
      const href = anchor.getAttribute("href") ?? ""
      const label = (anchor.getAttribute("aria-label") || anchor.textContent || "").trim().slice(0, 80)
      if (href.includes("wa.me")) send({ type: "whatsapp_click", path: location.pathname, label, locale: lang })
      else if (href.startsWith("mailto:")) send({ type: "email_click", path: location.pathname, label, locale: lang })
      else if (href.endsWith("#contato")) send({ type: "cta_click", path: location.pathname, label, locale: lang })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [lang])

  return null
}
