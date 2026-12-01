import Link from "next/link"
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm"
import { Download, Search } from "lucide-react"
import { db } from "@/lib/db"
import { LEAD_STATUSES, leads, type LeadStatus } from "@/lib/db/schema"
import { LEAD_STATUS_LABELS, LEAD_STATUS_STYLES, dateTimeFormatter } from "@/lib/lead-status"
import { PageHeader, EmptyState } from "@/components/admin/page-header"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export const metadata = { title: "Leads" }

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const params = await searchParams
  const status = LEAD_STATUSES.includes(params.status as LeadStatus) ? (params.status as LeadStatus) : undefined
  const q = (params.q ?? "").trim().slice(0, 100)

  const filters: SQL[] = []
  if (status) filters.push(eq(leads.status, status))
  if (q) {
    const term = `%${q.replace(/[%_\\]/g, "\\$&")}%`
    const match = or(ilike(leads.name, term), ilike(leads.email, term), ilike(leads.company, term), ilike(leads.whatsapp, term))
    if (match) filters.push(match)
  }

  const [rows, counts] = await Promise.all([
    db.select().from(leads).where(filters.length ? and(...filters) : undefined).orderBy(desc(leads.createdAt)).limit(200),
    db.select({ status: leads.status, value: count() }).from(leads).groupBy(leads.status),
  ])

  const countBy = Object.fromEntries(counts.map((c) => [c.status, c.value])) as Partial<Record<LeadStatus, number>>
  const total = counts.reduce((sum, c) => sum + c.value, 0)

  const hrefFor = (s?: LeadStatus) => {
    const sp = new URLSearchParams()
    if (s) sp.set("status", s)
    if (q) sp.set("q", q)
    const qs = sp.toString()
    return qs ? `/admin/leads?${qs}` : "/admin/leads"
  }

  return (
    <>
      <PageHeader
        title="Leads"
        description="Contatos recebidos pelo formulário do site. Acompanhe cada oportunidade até o fechamento."
        actions={
          <a href="/api/admin/leads/export" download className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Download aria-hidden="true" />
            Exportar CSV
          </a>
        }
      />

      <div className="flex flex-col gap-4">
        <form role="search" className="flex gap-2">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <label htmlFor="lead-search" className="sr-only">
            Buscar leads
          </label>
          <Input id="lead-search" name="q" defaultValue={q} placeholder="Buscar por nome, e-mail, empresa ou telefone" />
          <Button type="submit" variant="outline">
            <Search aria-hidden="true" />
            Buscar
          </Button>
        </form>

        <nav aria-label="Filtrar por status" className="flex flex-wrap gap-2">
          <FilterChip href={hrefFor()} active={!status} label={`Todos (${total})`} />
          {LEAD_STATUSES.map((s) => (
            <FilterChip key={s} href={hrefFor(s)} active={status === s} label={`${LEAD_STATUS_LABELS[s]} (${countBy[s] ?? 0})`} />
          ))}
        </nav>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title={q || status ? "Nenhum lead encontrado" : "Nenhum lead ainda"}
          description={q || status ? "Ajuste a busca ou o filtro de status." : "Os contatos enviados pelo site aparecerão aqui."}
        />
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {rows.map((lead) => (
            <li key={lead.id}>
              <Link href={`/admin/leads/${lead.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-muted/50 sm:px-5">
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">
                    {lead.name}
                    {lead.company ? <span className="font-normal text-muted-foreground"> · {lead.company}</span> : null}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {lead.projectType} · {lead.budget} · {dateTimeFormatter.format(lead.createdAt)}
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
    </>
  )
}

function FilterChip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-3 py-1 text-sm transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </Link>
  )
}
