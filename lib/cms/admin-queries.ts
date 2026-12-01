import "server-only"
import { desc, eq, sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { contentBlocks, contentVersions } from "@/lib/db/schema"
import { ALL_BLOCK_KEYS, defaultSectionValue } from "./sections"

export type BlockStatus = "padrao" | "publicado" | "rascunho"

export type BlockSummary = {
  key: string
  status: BlockStatus
  updatedAt: Date | null
  publishedAt: Date | null
  updatedBy: string | null
}

export async function getBlockSummaries(): Promise<Record<string, BlockSummary>> {
  const rows = await db
    .select({
      key: contentBlocks.key,
      updatedAt: contentBlocks.updatedAt,
      publishedAt: contentBlocks.publishedAt,
      updatedBy: contentBlocks.updatedBy,
      hasPublished: sql<boolean>`${contentBlocks.published} is not null`,
      inSync: sql<boolean>`${contentBlocks.draft} = ${contentBlocks.published}`,
    })
    .from(contentBlocks)

  const result: Record<string, BlockSummary> = {}
  for (const key of ALL_BLOCK_KEYS) {
    result[key] = { key, status: "padrao", updatedAt: null, publishedAt: null, updatedBy: null }
  }
  for (const row of rows) {
    result[row.key] = {
      key: row.key,
      status: row.hasPublished && row.inSync ? "publicado" : "rascunho",
      updatedAt: row.updatedAt,
      publishedAt: row.publishedAt,
      updatedBy: row.updatedBy,
    }
  }
  return result
}

export async function getBlockForEditing(key: string) {
  const [row] = await db.select().from(contentBlocks).where(eq(contentBlocks.key, key))
  const versions = await db
    .select({ id: contentVersions.id, authorEmail: contentVersions.authorEmail, createdAt: contentVersions.createdAt })
    .from(contentVersions)
    .where(eq(contentVersions.blockKey, key))
    .orderBy(desc(contentVersions.createdAt))
    .limit(30)

  const fallback = defaultSectionValue(key)
  return {
    draft: (row?.draft ?? row?.published ?? fallback) as unknown,
    shape: fallback as unknown,
    versions,
  }
}
