"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { LEAD_STATUSES, leadNotes, leads, type LeadStatus } from "@/lib/db/schema"
import { getAdminSession } from "@/lib/require-admin"
import { logAudit } from "@/lib/audit"
import { LEAD_STATUS_LABELS } from "@/lib/lead-status"

async function requireAdmin() {
  const session = await getAdminSession()
  if (!session) throw new Error("Unauthorized")
  return session.user.email
}

function assertId(id: number) {
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid id")
}

export async function deleteLead(id: number) {
  const actor = await requireAdmin()
  assertId(id)

  const [row] = await db.delete(leads).where(eq(leads.id, id)).returning({ name: leads.name })
  if (row) await logAudit({ actorEmail: actor, action: "lead.delete", entity: "lead", entityId: id, summary: `Lead removido: ${row.name}` })
  revalidatePath("/admin", "layout")
}

export async function updateLeadStatus(id: number, status: LeadStatus) {
  const actor = await requireAdmin()
  assertId(id)
  if (!LEAD_STATUSES.includes(status)) throw new Error("Invalid status")

  const [current] = await db.select({ status: leads.status, name: leads.name }).from(leads).where(eq(leads.id, id))
  if (!current || current.status === status) return

  await db.update(leads).set({ status, updatedAt: new Date() }).where(eq(leads.id, id))
  const body = `Status alterado de "${LEAD_STATUS_LABELS[current.status]}" para "${LEAD_STATUS_LABELS[status]}"`
  await db.insert(leadNotes).values({ leadId: id, kind: "status", body, authorEmail: actor })
  await logAudit({ actorEmail: actor, action: "lead.status", entity: "lead", entityId: id, summary: `${current.name}: ${body}` })
  revalidatePath("/admin", "layout")
}

export async function addLeadNote(id: number, body: string) {
  const actor = await requireAdmin()
  assertId(id)
  const text = body.trim().slice(0, 2000)
  if (!text) return

  await db.insert(leadNotes).values({ leadId: id, kind: "note", body: text, authorEmail: actor })
  await db.update(leads).set({ updatedAt: new Date() }).where(eq(leads.id, id))
  await logAudit({ actorEmail: actor, action: "lead.note", entity: "lead", entityId: id, summary: "Anotação adicionada" })
  revalidatePath(`/admin/leads/${id}`)
}
