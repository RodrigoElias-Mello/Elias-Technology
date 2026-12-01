"use server"

import { desc, eq } from "drizzle-orm"
import { revalidatePath, updateTag } from "next/cache"
import { db } from "@/lib/db"
import { contentBlocks, contentVersions } from "@/lib/db/schema"
import { getAdminSession } from "@/lib/require-admin"
import { logAudit } from "@/lib/audit"
import { CMS_TAG } from "@/lib/cms/content"
import { ALL_BLOCK_KEYS, conformsTo, defaultSectionValue, getSection, SETTINGS_KEY } from "@/lib/cms/sections"

export type ContentResult = { ok: true } | { ok: false; error: string }

const MAX_VERSIONS_PER_BLOCK = 30

function sectionLabel(key: string) {
  return key === SETTINGS_KEY ? "Configurações" : (getSection(key)?.label ?? key)
}

async function requireAdmin() {
  const session = await getAdminSession()
  if (!session) throw new Error("Unauthorized")
  return session.user.email
}

function assertKey(key: string) {
  if (!ALL_BLOCK_KEYS.includes(key)) throw new Error("Unknown section")
}

function refreshSite() {
  updateTag(CMS_TAG)
  revalidatePath("/", "layout")
}

export async function saveDraft(key: string, value: unknown): Promise<ContentResult> {
  const actor = await requireAdmin()
  assertKey(key)
  if (!conformsTo(defaultSectionValue(key), value)) {
    return { ok: false, error: "O conteúdo enviado não tem a estrutura esperada." }
  }

  const now = new Date()
  await db
    .insert(contentBlocks)
    .values({ key, draft: value, updatedAt: now, updatedBy: actor })
    .onConflictDoUpdate({ target: contentBlocks.key, set: { draft: value, updatedAt: now, updatedBy: actor } })

  await logAudit({ actorEmail: actor, action: "draft.save", entity: "content", entityId: key, summary: `Rascunho salvo: ${sectionLabel(key)}` })
  revalidatePath("/admin", "layout")
  return { ok: true }
}

export async function publishSection(key: string, value: unknown): Promise<ContentResult> {
  const actor = await requireAdmin()
  assertKey(key)
  if (!conformsTo(defaultSectionValue(key), value)) {
    return { ok: false, error: "O conteúdo enviado não tem a estrutura esperada." }
  }

  const now = new Date()
  await db.transaction(async (tx) => {
    await tx
      .insert(contentBlocks)
      .values({ key, draft: value, published: value, updatedAt: now, publishedAt: now, updatedBy: actor })
      .onConflictDoUpdate({
        target: contentBlocks.key,
        set: { draft: value, published: value, updatedAt: now, publishedAt: now, updatedBy: actor },
      })
    await tx.insert(contentVersions).values({ blockKey: key, data: value, authorEmail: actor, note: "Publicação" })

    const old = await tx
      .select({ id: contentVersions.id })
      .from(contentVersions)
      .where(eq(contentVersions.blockKey, key))
      .orderBy(desc(contentVersions.createdAt))
      .offset(MAX_VERSIONS_PER_BLOCK)
    for (const row of old) await tx.delete(contentVersions).where(eq(contentVersions.id, row.id))
  })

  await logAudit({ actorEmail: actor, action: "content.publish", entity: "content", entityId: key, summary: `Publicado: ${sectionLabel(key)}` })
  refreshSite()
  return { ok: true }
}

export async function discardDraft(key: string): Promise<ContentResult> {
  const actor = await requireAdmin()
  assertKey(key)

  const [row] = await db.select().from(contentBlocks).where(eq(contentBlocks.key, key))
  if (!row) return { ok: true }
  if (row.published) {
    await db.update(contentBlocks).set({ draft: row.published, updatedAt: new Date(), updatedBy: actor }).where(eq(contentBlocks.key, key))
  } else {
    await db.delete(contentBlocks).where(eq(contentBlocks.key, key))
  }

  await logAudit({ actorEmail: actor, action: "draft.discard", entity: "content", entityId: key, summary: `Rascunho descartado: ${sectionLabel(key)}` })
  revalidatePath("/admin", "layout")
  return { ok: true }
}

export async function restoreDefault(key: string): Promise<ContentResult> {
  const actor = await requireAdmin()
  assertKey(key)
  const value = defaultSectionValue(key)
  const now = new Date()
  await db
    .insert(contentBlocks)
    .values({ key, draft: value, updatedAt: now, updatedBy: actor })
    .onConflictDoUpdate({ target: contentBlocks.key, set: { draft: value, updatedAt: now, updatedBy: actor } })

  await logAudit({ actorEmail: actor, action: "draft.default", entity: "content", entityId: key, summary: `Conteúdo original carregado no rascunho: ${sectionLabel(key)}` })
  revalidatePath("/admin", "layout")
  return { ok: true }
}

export async function restoreVersion(versionId: number): Promise<ContentResult> {
  const actor = await requireAdmin()
  if (!Number.isInteger(versionId) || versionId <= 0) return { ok: false, error: "Versão inválida." }

  const [version] = await db.select().from(contentVersions).where(eq(contentVersions.id, versionId))
  if (!version) return { ok: false, error: "Versão não encontrada." }

  await db
    .update(contentBlocks)
    .set({ draft: version.data, updatedAt: new Date(), updatedBy: actor })
    .where(eq(contentBlocks.key, version.blockKey))

  await logAudit({
    actorEmail: actor,
    action: "draft.restore",
    entity: "content",
    entityId: version.blockKey,
    summary: `Versão #${version.id} restaurada no rascunho: ${sectionLabel(version.blockKey)}`,
  })
  revalidatePath("/admin", "layout")
  return { ok: true }
}
