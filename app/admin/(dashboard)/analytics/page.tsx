import { and, desc, gte, ne, sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { daysAgo } from "@/lib/dates"
import { analyticsEvents, leads } from "@/lib/db/schema"
import { PageHeader, StatCard, EmptyState } from "@/components/admin/page-header"

export const metadata = { title: "Analytics" }

const DAYS = 30
const TZ = "America/Sao_Paulo"

const EVENT_LABELS: Record<string, string> = {
  pageview: "Visitas",
  whatsapp_click: "Cliques no WhatsApp",
  email_click: "Cliques no e-mail",
  cta_click: "Cliques em “fale conosco”",
}

export default async function AnalyticsPage() {
  const since = daysAgo(DAYS)
  const dayExpr = (col: typeof analyticsEvents.createdAt | typeof leads.createdAt) =>
    sql<string>`to_char((${col} at time zone ${TZ})::date, 'YYYY-MM-DD')`

  const [daily, leadDaily, byType, topLabels, devices, locales, referrers] = await Promise.all([
    db
      .select({
        day: dayExpr(analyticsEvents.createdAt),
        views: sql<number>`(count(*) filter (where ${analyticsEvents.type} = 'pageview'))::int`,
      })
      .from(analyticsEvents)
      .where(gte(analyticsEvents.createdAt, since))
      .groupBy(sql`1`),
    db
      .select({ day: dayExpr(leads.createdAt), value: sql<number>`count(*)::int` })
      .from(leads)
      .where(gte(leads.createdAt, since))
      .groupBy(sql`1`),
    db
      .select({ type: analyticsEvents.type, value: sql<number>`count(*)::int` })
      .from(analyticsEvents)
      .where(gte(analyticsEvents.createdAt, since))
      .groupBy(analyticsEvents.type),
    db
      .select({ type: analyticsEvents.type, label: analyticsEvents.label, value: sql<number>`count(*)::int` })
      .from(analyticsEvents)
      .where(and(gte(analyticsEvents.createdAt, since), ne(analyticsEvents.type, "pageview")))
      .groupBy(analyticsEvents.type, analyticsEvents.label)
      .orderBy(desc(sql`3`))
      .limit(8),
    groupCount(analyticsEvents.device, since),
    groupCount(analyticsEvents.locale, since),
    groupCount(analyticsEvents.referrer, since),
  ])

  const viewsByDay = new Map(daily.map((d) => [d.day, d.views]))
  const leadsByDay = new Map(leadDaily.map((d) => [d.day, d.value]))
  const days = Array.from({ length: DAYS }, (_, i) => {
    const date = daysAgo(DAYS - 1 - i)
    const key = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(date)
    return { key, views: viewsByDay.get(key) ?? 0, leads: leadsByDay.get(key) ?? 0 }
  })
  const maxViews = Math.max(1, ...days.map((d) => d.views))

  const typeCount = Object.fromEntries(byType.map((t) => [t.type, t.value]))
  const totalViews = typeCount.pageview ?? 0
  const totalLeads = days.reduce((s, d) => s + d.leads, 0)
  const contactClicks = (typeCount.whatsapp_click ?? 0) + (typeCount.email_click ?? 0)
  const conversion = totalViews > 0 ? `${((totalLeads / totalViews) * 100).toFixed(1)}%` : "—"

  return (
    <>
      <PageHeader title="Analytics" description={`Desempenho do site nos últimos ${DAYS} dias. Coleta anônima, sem cookies de rastreamento.`} />

      <section aria-label="Indicadores" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Visitas" value={totalViews} />
        <StatCard label="Leads" value={totalLeads} hint={`Conversão: ${conversion}`} />
        <StatCard label="Cliques de contato" value={contactClicks} hint="WhatsApp + e-mail" />
        <StatCard label="Cliques em CTA" value={typeCount.cta_click ?? 0} />
      </section>

      <section aria-labelledby="chart-title" className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="chart-title" className="font-display text-lg font-semibold">
            Visitas por dia
          </h2>
          <span className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2.5 rounded-sm bg-primary/70" /> Visitas
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-foreground" /> Dia com lead
            </span>
          </span>
        </div>
        <div className="flex h-44 items-end gap-1" role="img" aria-label={`Gráfico de visitas diárias: total de ${totalViews} visitas e ${totalLeads} leads`}>
          {days.map((d) => (
            <div key={d.key} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${d.key}: ${d.views} visitas, ${d.leads} leads`}>
              {d.leads > 0 ? <span className="size-1.5 rounded-full bg-foreground" /> : null}
              <div className="w-full rounded-t-sm bg-primary/70" style={{ height: `${Math.max(2, (d.views / maxViews) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{days[0].key.split("-").reverse().slice(0, 2).join("/")}</span>
          <span>Hoje</span>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Breakdown
          title="Cliques mais frequentes"
          rows={topLabels.map((r) => ({ label: `${EVENT_LABELS[r.type] ?? r.type}${r.label ? ` · ${r.label}` : ""}`, value: r.value }))}
        />
        <Breakdown title="Origem das visitas" rows={referrers.map((r) => ({ label: r.key ?? "Acesso direto", value: r.value }))} />
        <Breakdown title="Dispositivos" rows={devices.map((r) => ({ label: r.key ?? "Desconhecido", value: r.value }))} />
        <Breakdown title="Idiomas" rows={locales.map((r) => ({ label: (r.key ?? "—").toUpperCase(), value: r.value }))} />
      </div>
    </>
  )
}

function groupCount(
  column: typeof analyticsEvents.device | typeof analyticsEvents.locale | typeof analyticsEvents.referrer,
  since: Date,
) {
  return db
    .select({ key: column, value: sql<number>`count(*)::int` })
    .from(analyticsEvents)
    .where(and(gte(analyticsEvents.createdAt, since), sql`${analyticsEvents.type} = 'pageview'`))
    .groupBy(column)
    .orderBy(desc(sql`2`))
    .limit(6)
}

function Breakdown({ title, rows }: { title: string; rows: { label: string; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
      <h2 className="font-display text-base font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <EmptyState title="Sem dados" description="Ainda não há eventos suficientes neste período." />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {rows.map((r) => (
            <li key={r.label} className="flex flex-col gap-1">
              <div className="flex justify-between gap-3 text-sm">
                <span className="truncate">{r.label}</span>
                <span className="tabular-nums text-muted-foreground">{r.value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(r.value / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
