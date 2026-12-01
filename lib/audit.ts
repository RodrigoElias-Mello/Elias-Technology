import "server-only"
import { db } from "@/lib/db"
import { auditLogs } from "@/lib/db/schema"

type AuditEntry = {
  actorEmail: string | null
  action: string
  entity: string
  entityId?: string | number | null
  summary?: string
}

export async function logAudit(entry: AuditEntry) {
  try {
    await db.insert(auditLogs).values({
      actorEmail: entry.actorEmail,
      action: entry.action,
      entity: entry.entity,
      entityId: entry.entityId == null ? null : String(entry.entityId),
      summary: entry.summary?.slice(0, 500),
    })
  } catch (error) {
    console.error("Failed to write audit log:", error)
  }
}
