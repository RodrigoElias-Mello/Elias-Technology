import { desc } from "drizzle-orm"
import { db } from "@/lib/db"
import { leads } from "@/lib/db/schema"
import { getAdminSession } from "@/lib/require-admin"
import { logAudit } from "@/lib/audit"
import { LEAD_STATUS_LABELS } from "@/lib/lead-status"

function cell(value: unknown) {
  let text = value == null ? "" : value instanceof Date ? value.toISOString() : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export async function GET() {
  const session = await getAdminSession()
  if (!session) return new Response("Unauthorized", { status: 401 })

  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt))
  const header = ["id", "nome", "empresa", "whatsapp", "email", "tipo", "orcamento", "status", "idioma", "mensagem", "consentimento", "criado_em"]
  const lines = rows.map((r) =>
    [r.id, r.name, r.company, r.whatsapp, r.email, r.projectType, r.budget, LEAD_STATUS_LABELS[r.status], r.locale, r.message, r.consentAt, r.createdAt]
      .map(cell)
      .join(","),
  )

  await logAudit({ actorEmail: session.user.email, action: "lead.export", entity: "lead", summary: `Exportação CSV (${rows.length} leads)` })

  return new Response(`\uFEFF${[header.join(","), ...lines].join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  })
}
