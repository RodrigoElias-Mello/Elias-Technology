import Link from "next/link"
import { count, desc, eq, gte, and } from "drizzle-orm"
import { ArrowRight } from "lucide-react"
import { db } from "@/lib/db"
import { daysAgo } from "@/lib/dates"
import { analyticsEvents, auditLogs, leads } from "@/lib/db/schema"
import { getBlockSummaries } from "@/lib/cms/admin-queries"
import { LEAD_STATUS_LABELS, LEAD_STATUS_STYLES, dateTimeFormatter } from "@/lib/lead-status"
import { PageHeader, StatCard, EmptyState } from "@/components/admin/page-header"
import { cn } from "@/lib/utils"

export const metadata = { title: "Visão geral" }

export default async function OverviewPage() {
  const since = daysAgo(30)

  const [[newLeads], [leads30], [views30], recentLeads, recentAudit, summaries] = await Promise.all([
    db.select({ value: count() }).from(leads).where(eq(leads.status, "novo")),
    db.select({ value: count() }).from(leads).where(gte(leads.createdAt, since)),
    db
      .select({ value: count() })
      .from(analyticsEvents)
      .where(and(eq(analyticsEvents.type, "pageview"), gte(analyticsEvents.createdAt, since))),
    db.select().from(leads).orderBy(desc(leads.createdAt)).limit(5),
    db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(6),
    getBlockSummaries(),
  ])

  const pendingDrafts = Object.values(summaries).filter((s) => s.status === "rascunho").length
  const conversion = views30.value > 0 ? `${((leads30.value / views30.value) * 100).toFixed(1)}%` : "—"

  return (
    <>
      <PageHeader title="Visão geral" description="Resumo da operação do site da Elias Technology." />

      <section aria-label="Indicadores" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Leads novos" value={newLeads.value} hint="Aguardando primeiro contato" />
        <StatCard label="Leads (30 dias)" value={leads30.value} />
        <StatCard label="Visitas (30 dias)" value={views30.value} hint={`Conversão: ${conversion}`} />
        <StatCard label="Rascunhos pendentes" value={pendingDrafts} hint="Seções não publicadas" />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Últimos leads</h2>
            <Link href="/admin/leads" className="flex items-center gap-1 text-sm text-primary hover:underline">
              Ver todos <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <EmptyState title="Nenhum lead ainda" description="Os contatos enviados pelo site aparecerão aqui." />
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {recentLeads.map((lead) => (
                <li key={lead.id}>
                  <Link href={`/admin/leads/${lead.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/50">
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{lead.name}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {lead.projectType} · {dateTimeFormatter.format(lead.createdAt)}
                      </span>
                    </div>
                    <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium", LEAD_STATUS_STYLES[lead.status])}>
                      {LEAD_STATUS_LABELS[lead.status]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Atividade recente</h2>
            <Link href="/admin/auditoria" className="flex items-center gap-1 text-sm text-primary hover:underline">
              Ver log <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          {recentAudit.length === 0 ? (
            <EmptyState title="Sem atividade" description="Alterações feitas no painel serão registradas aqui." />
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {recentAudit.map((log) => (
                <li key={log.id} className="flex flex-col px-4 py-3">
                  <span className="text-sm">{log.summary ?? log.action}</span>
                  <span className="text-xs text-muted-foreground">
                    {dateTimeFormatter.format(log.createdAt)} · {log.actorEmail ?? "sistema"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
