import "server-only"
import { createHash } from "node:crypto"
import { headers } from "next/headers"

export async function getClientIpHash() {
  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown"
  return createHash("sha256")
    .update(`${ip}:${process.env.BETTER_AUTH_SECRET ?? ""}`)
    .digest("hex")
    .slice(0, 32)
}

export function deviceFromUserAgent(ua: string | null) {
  if (!ua) return "desconhecido"
  if (/bot|crawler|spider|crawling/i.test(ua)) return "bot"
  if (/ipad|tablet/i.test(ua)) return "tablet"
  if (/mobi|android|iphone/i.test(ua)) return "mobile"
  return "desktop"
}
