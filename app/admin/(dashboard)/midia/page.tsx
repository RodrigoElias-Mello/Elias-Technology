import { desc } from "drizzle-orm"
import { db } from "@/lib/db"
import { media } from "@/lib/db/schema"
import { PageHeader, EmptyState } from "@/components/admin/page-header"
import { MediaUploader } from "@/components/admin/media-uploader"
import { MediaItem } from "@/components/admin/media-item"

export const metadata = { title: "Mídia" }

export default async function MediaPage() {
  const rows = await db.select().from(media).orderBy(desc(media.createdAt))

  return (
    <>
      <PageHeader
        title="Biblioteca de mídia"
        description="Envie imagens para usar no portfólio e em outras seções. Depois, escolha a imagem no editor de conteúdo."
      />
      <MediaUploader />
      {rows.length === 0 ? (
        <EmptyState title="Nenhuma imagem enviada" description="As imagens enviadas ficarão disponíveis para todas as seções do site." />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <MediaItem
              key={row.id}
              item={{ id: row.id, url: row.url, alt: row.alt, filename: row.filename, size: row.size, createdAt: row.createdAt.toISOString() }}
            />
          ))}
        </ul>
      )}
    </>
  )
}
