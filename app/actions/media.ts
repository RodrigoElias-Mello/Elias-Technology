"use server"

import { del, put } from "@vercel/blob"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { media } from "@/lib/db/schema"
import { getAdminSession } from "@/lib/require-admin"
import { logAudit } from "@/lib/audit"

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]
const MAX_SIZE = 5 * 1024 * 1024

export type MediaResult = { ok: true } | { ok: false; error: string }

async function requireAdmin() {
  const session = await getAdminSession()
  if (!session) throw new Error("Unauthorized")
  return session.user.email
}

function safeName(name: string) {
  const base = name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, "-").replace(/-+/g, "-")
  return base.slice(-80) || "imagem"
}

async function uploadToBlob(pathname: string, file: File) {
  try {
    const blob = await put(pathname, file, { access: "private", addRandomSuffix: true, contentType: file.type })
    return { pathname: blob.pathname, privateStore: true, url: blob.url }
  } catch (error) {
    if (!String(error).toLowerCase().includes("access")) throw error
    const blob = await put(pathname, file, { access: "public", addRandomSuffix: true, contentType: file.type })
    return { pathname: blob.pathname, privateStore: false, url: blob.url }
  }
}

export async function uploadMedia(formData: FormData): Promise<MediaResult> {
  const actor = await requireAdmin()
  const file = formData.get("file")
  const alt = String(formData.get("alt") ?? "").trim().slice(0, 200)

  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Selecione uma imagem." }
  if (!ALLOWED_TYPES.includes(file.type)) return { ok: false, error: "Formato não suportado. Use JPG, PNG, WebP, AVIF ou GIF." }
  if (file.size > MAX_SIZE) return { ok: false, error: "A imagem deve ter no máximo 5 MB." }

  try {
    const uploaded = await uploadToBlob(`midia/${safeName(file.name)}`, file)
    const [row] = await db
      .insert(media)
      .values({
        url: uploaded.privateStore ? "" : uploaded.url,
        pathname: uploaded.pathname,
        filename: file.name.slice(0, 200),
        contentType: file.type,
        size: file.size,
        alt,
        uploadedBy: actor,
      })
      .returning({ id: media.id })

    if (uploaded.privateStore) {
      await db.update(media).set({ url: `/api/media/${row.id}` }).where(eq(media.id, row.id))
    }

    await logAudit({ actorEmail: actor, action: "media.upload", entity: "media", entityId: row.id, summary: `Imagem enviada: ${file.name}` })
    revalidatePath("/admin/midia")
    return { ok: true }
  } catch (error) {
    console.error("Media upload failed:", error)
    return { ok: false, error: "Não foi possível enviar a imagem." }
  }
}

export async function updateMediaAlt(id: number, alt: string): Promise<MediaResult> {
  const actor = await requireAdmin()
  if (!Number.isInteger(id) || id <= 0) return { ok: false, error: "Item inválido." }
  await db.update(media).set({ alt: alt.trim().slice(0, 200) }).where(eq(media.id, id))
  await logAudit({ actorEmail: actor, action: "media.update", entity: "media", entityId: id, summary: "Texto alternativo atualizado" })
  revalidatePath("/admin/midia")
  return { ok: true }
}

export async function deleteMedia(id: number): Promise<MediaResult> {
  const actor = await requireAdmin()
  if (!Number.isInteger(id) || id <= 0) return { ok: false, error: "Item inválido." }

  const [row] = await db.select().from(media).where(eq(media.id, id))
  if (!row) return { ok: true }

  try {
    await del(row.pathname)
  } catch (error) {
    console.error("Blob delete failed:", error)
  }
  await db.delete(media).where(eq(media.id, id))
  await logAudit({ actorEmail: actor, action: "media.delete", entity: "media", entityId: id, summary: `Imagem removida: ${row.filename}` })
  revalidatePath("/admin/midia")
  return { ok: true }
}
