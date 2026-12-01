"use server"

import { and, count, eq, gte } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/lib/db"
import { analyticsEvents, leads } from "@/lib/db/schema"
import { getClientIpHash } from "@/lib/request-meta"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value ? value : null))

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: optionalText(120),
  whatsapp: optionalText(40),
  email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((value) => (value ? value : null))
    .refine((value) => value === null || z.email().safeParse(value).success),
  projectType: z.string().trim().min(1).max(80),
  budget: z.string().trim().min(1).max(80),
  message: z.string().trim().min(5).max(4000),
  locale: optionalText(8),
  website: z.string().max(0).optional(),
  consent: z.boolean().optional(),
})

export type LeadInput = z.input<typeof leadSchema>
export type LeadResult =
  | { ok: true }
  | { ok: false; error: "invalid" | "contact" | "consent" | "rate" | "server" }

export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: "invalid" }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- honeypot is stripped before insert
  const { website: _honeypot, consent, ...data } = parsed.data
  if (consent !== true) return { ok: false, error: "consent" }
  if (!data.email && !data.whatsapp) return { ok: false, error: "contact" }

  try {
    const ipHash = await getClientIpHash()
    const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS)
    const [{ value: recent }] = await db
      .select({ value: count() })
      .from(leads)
      .where(and(eq(leads.ipHash, ipHash), gte(leads.createdAt, since)))
    if (recent >= RATE_LIMIT_MAX) return { ok: false, error: "rate" }

    await db.insert(leads).values({ ...data, ipHash, consentAt: new Date(), source: "site" })
    await db
      .insert(analyticsEvents)
      .values({ type: "lead_submit", path: "/", label: data.projectType, locale: data.locale })
      .catch(() => undefined)
    return { ok: true }
  } catch (error) {
    console.error("Failed to save lead:", error)
    return { ok: false, error: "server" }
  }
}
