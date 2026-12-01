import Link from "next/link"
import { desc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { auditLogs } from "@/lib/db/schema"
import { dateTimeFormatter } from "@/lib/lead-status"
import { PageHeader, EmptyState } from "@/components/admin/page-header"
import { cn } from "@/lib/utils"

export const metadata = { title: "Auditoria" }

const ENTITIES: Record<string, string> = { content: "Conteúdo", lead: "Leads", media: "Mídia", auth: "Acesso" }

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ entity?: string }> }) {
  const { entity } = await searchParams
  const filter = entity && entity in ENTITIES ? entity : undefined

  const rows = await db
    .select()
    .from(auditLogs)
    .where(filter ? eq(auditLogs.entity, filter) : undefined)
    .orderBy(desc(auditLogs.createdAt))
    .limit(200)

  return (
    <>
      <PageHeader title="Log de auditoria" description="Registro de todas as alterações feitas no painel: quem fez, o quê e quando." />

      <nav aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
        {[["", "Tudo"], ...Object.entries(ENTITIES)].map(([key, label]) => {
          const active = (filter ?? "") === key
          return (
            <Link
              key={key || "all"}
              href={key ? `/admin/auditoria?entity=${key}` : "/admin/auditoria"}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      {rows.length === 0 ? (
        <EmptyState title="Nenhum registro" description="As ações realizadas no painel aparecerão aqui." />
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {rows.map((log) => (
            <li key={log.id} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 flex-col">
                <span className="text-sm">{log.summary ?? log.action}</span>
                <span className="text-xs text-muted-foreground">{log.actorEmail ?? "sistema"}</span>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-full bg-muted px-2 py-0.5">{ENTITIES[log.entity] ?? log.entity}</span>
                <time dateTime={log.createdAt.toISOString()}>{dateTimeFormatter.format(log.createdAt)}</time>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
