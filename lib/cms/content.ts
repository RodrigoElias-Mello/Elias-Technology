import "server-only"
import { unstable_cache } from "next/cache"
import { db } from "@/lib/db"
import { contentBlocks } from "@/lib/db/schema"
import { buildContent, type SiteContent } from "./sections"

export const CMS_TAG = "cms-published"

async function loadBlocks(column: "draft" | "published") {
  try {
    const rows = await db.select().from(contentBlocks)
    const blocks: Record<string, unknown> = {}
    for (const row of rows) {
      const value = column === "draft" ? row.draft : row.published
      if (value) blocks[row.key] = value
    }
    return blocks
  } catch (error) {
    console.error("Failed to load CMS content, falling back to defaults:", error)
    return {}
  }
}

// Only the DB rows are cached; defaults are merged per request so code changes to defaults show immediately.
const getPublishedBlocks = unstable_cache(() => loadBlocks("published"), ["cms-published-blocks"], {
  tags: [CMS_TAG],
  revalidate: 3600,
})

export async function getPublishedContent(): Promise<SiteContent> {
  return buildContent(await getPublishedBlocks())
}

export async function getDraftContent(): Promise<SiteContent> {
  const [drafts, published] = await Promise.all([loadBlocks("draft"), loadBlocks("published")])
  return buildContent({ ...published, ...drafts })
}
