import { z } from "zod"
import { db } from "@/lib/db"
import { analyticsEvents } from "@/lib/db/schema"
import { deviceFromUserAgent } from "@/lib/request-meta"

const eventSchema = z.object({
  type: z.enum(["pageview", "whatsapp_click", "email_click", "cta_click"]),
  path: z.string().max(200).optional(),
  label: z.string().max(120).optional(),
  referrer: z.string().max(300).optional(),
  locale: z.string().max(8).optional(),
})

function referrerHost(value?: string) {
  if (!value) return null
  try {
    return new URL(value).hostname.slice(0, 120)
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  const device = deviceFromUserAgent(request.headers.get("user-agent"))
  if (device === "bot") return new Response(null, { status: 204 })

  let body: unknown
  try {
    body = JSON.parse(await request.text())
  } catch {
    return new Response(null, { status: 400 })
  }
  const parsed = eventSchema.safeParse(body)
  if (!parsed.success) return new Response(null, { status: 400 })

  const { type, path, label, referrer, locale } = parsed.data
  try {
    await db.insert(analyticsEvents).values({
      type,
      path: path ?? null,
      label: label ?? null,
      referrer: referrerHost(referrer),
      device,
      locale: locale ?? null,
    })
  } catch (error) {
    console.error("Failed to record event:", error)
  }
  return new Response(null, { status: 204 })
}
