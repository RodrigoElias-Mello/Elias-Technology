import Link from "next/link"
import { notFound } from "next/navigation"
import { desc } from "drizzle-orm"
import { ArrowLeft } from "lucide-react"
import { db } from "@/lib/db"
import { media } from "@/lib/db/schema"
import { getBlockForEditing, getBlockSummaries } from "@/lib/cms/admin-queries"
import { ALL_BLOCK_KEYS, getSection, SETTINGS_KEY } from "@/lib/cms/sections"
import { ContentEditor } from "@/components/admin/content-editor"

export default async function EditSectionPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  if (!ALL_BLOCK_KEYS.includes(key)) notFound()

  const [block, summaries, mediaRows] = await Promise.all([
    getBlockForEditing(key),
    getBlockSummaries(),
    db.select({ id: media.id, url: media.url, alt: media.alt, filename: media.filename }).from(media).orderBy(desc(media.createdAt)),
  ])

  const section = getSection(key)
  const isSettings = key === SETTINGS_KEY
  const summary = summaries[key]
  const revision = `${summary.updatedAt?.toISOString() ?? "default"}-${block.versions.length}`

  return (
    <>
      <Link href="/admin/conteudo" className="flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Conteúdo do site
      </Link>
      <ContentEditor
        key={revision}
        sectionKey={key}
        label={isSettings ? "Configurações gerais" : (section?.label ?? key)}
        description={isSettings ? "Contatos, redes sociais, WhatsApp e SEO usados em todo o site." : (section?.description ?? "")}
        localized={!isSettings}
        initialValue={block.draft}
        shape={block.shape}
        status={summary.status}
        media={mediaRows}
        versions={block.versions.map((v) => ({ id: v.id, authorEmail: v.authorEmail, createdAt: v.createdAt.toISOString() }))}
      />
    </>
  )
}
