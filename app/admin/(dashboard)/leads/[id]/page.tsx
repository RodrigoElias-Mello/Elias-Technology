import Link from "next/link"
import { notFound } from "next/navigation"
import { desc, eq } from "drizzle-orm"
import { ArrowLeft, Mail, MessageCircle } from "lucide-react"
import { db } from "@/lib/db"
import { leadNotes, leads } from "@/lib/db/schema"
import { dateTimeFormatter, whatsappHref } from "@/lib/lead-status"
import { LeadStatusSelect } from "@/components/admin/lead-status-select"
import { LeadNoteForm } from "@/components/admin/lead-note-form"
import { DeleteLeadButton } from "@/components/admin/delete-lead-button"
import { buttonVariants } from "@/components/ui/button"

export const metadata = { title: "Lead" }

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id) || id <= 0) notFound()

  const [[lead], notes] = await Promise.all([
    db.select().from(leads).where(eq(leads.id, id)),
    db.select().from(leadNotes).where(eq(leadNotes.leadId, id)).orderBy(desc(leadNotes.createdAt)),
  ])
  if (!lead) notFound()

  const details: [string, string | null][] = [
    ["Empresa", lead.company],
    ["WhatsApp", lead.whatsapp],
    ["E-mail", lead.email],
    ["Tipo de projeto", lead.projectType],
    ["Orçamento", lead.budget],
    ["Idioma", lead.locale],
    ["Origem", lead.source],
    ["Recebido em", dateTimeFormatter.format(lead.createdAt)],
    ["Consentimento LGPD", lead.consentAt ? dateTimeFormatter.format(lead.consentAt) : "Não registrado"],
  ]

  return (
    <>
      <Link href="/admin/leads" className="flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Leads
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{lead.name}</h1>
          <p className="text-sm text-muted-foreground">Lead #{lead.id}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {lead.whatsapp ? (
            <a href={whatsappHref(lead.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "sm" })}>
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
          ) : null}
          {lead.email ? (
            <a href={`mailto:${lead.email}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
              <Mail aria-hidden="true" />
              E-mail
            </a>
          ) : null}
          <DeleteLeadButton id={lead.id} name={lead.name} redirectTo="/admin/leads" />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <section aria-labelledby="msg-title" className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
            <h2 id="msg-title" className="text-sm font-medium text-muted-foreground">
              Mensagem
            </h2>
            <p className="whitespace-pre-wrap text-pretty leading-relaxed">{lead.message}</p>
          </section>

          <section aria-labelledby="timeline-title" className="flex flex-col gap-3">
            <h2 id="timeline-title" className="font-display text-lg font-semibold">
              Histórico e anotações
            </h2>
            <LeadNoteForm leadId={lead.id} />
            {notes.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma interação registrada ainda.</p>
            ) : (
              <ol className="flex flex-col gap-3 border-l border-border pl-5">
                {notes.map((note) => (
                  <li key={note.id} className="relative flex flex-col gap-1">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-1.5 size-2.5 rounded-full ${note.kind === "status" ? "bg-primary" : "bg-muted-foreground"}`}
                    />
                    <p className={note.kind === "status" ? "text-sm text-primary" : "whitespace-pre-wrap text-sm"}>{note.body}</p>
                    <span className="text-xs text-muted-foreground">
                      {dateTimeFormatter.format(note.createdAt)} · {note.authorEmail ?? "sistema"}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
            <LeadStatusSelect id={lead.id} status={lead.status} />
          </div>
          <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {details.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-0.5 px-5 py-3">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="break-words text-sm">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  )
}
