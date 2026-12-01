import Link from "next/link"
import { ChevronRight, Eye } from "lucide-react"
import { getBlockSummaries, type BlockStatus } from "@/lib/cms/admin-queries"
import { SECTIONS, SETTINGS_KEY } from "@/lib/cms/sections"
import { dateTimeFormatter } from "@/lib/lead-status"
import { PageHeader } from "@/components/admin/page-header"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata = { title: "Conteúdo do site" }

const STATUS: Record<BlockStatus, { label: string; className: string }> = {
  padrao: { label: "Original", className: "bg-muted text-muted-foreground" },
  publicado: { label: "Publicado", className: "bg-primary/15 text-primary" },
  rascunho: { label: "Rascunho pendente", className: "bg-primary text-primary-foreground" },
}

export default async function ContentPage() {
  const summaries = await getBlockSummaries()
  const items = [
    { key: SETTINGS_KEY, label: "Configurações gerais", description: "Contatos, redes sociais, WhatsApp e SEO." },
    ...SECTIONS,
  ]

  return (
    <>
      <PageHeader
        title="Conteúdo do site"
        description="Edite textos, serviços, portfólio e políticas. As alterações só aparecem no site depois de publicadas."
        actions={
          <a href="/admin/preview" target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Eye aria-hidden="true" />
            Pré-visualizar rascunhos
          </a>
        }
      />

      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {items.map((item) => {
          const summary = summaries[item.key]
          const status = STATUS[summary.status]
          return (
            <li key={item.key}>
              <Link href={`/admin/conteudo/${item.key}`} className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50 sm:px-5">
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-medium">{item.label}</span>
                  <span className="truncate text-sm text-muted-foreground">{item.description}</span>
                  {summary.updatedAt ? (
                    <span className="text-xs text-muted-foreground">
                      Atualizado em {dateTimeFormatter.format(summary.updatedAt)}
                      {summary.updatedBy ? ` por ${summary.updatedBy}` : ""}
                    </span>
                  ) : null}
                </div>
                <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium", status.className)}>{status.label}</span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
