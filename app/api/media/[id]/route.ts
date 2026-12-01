import { get } from "@vercel/blob"
import { eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { media } from "@/lib/db/schema"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 })

  const [row] = await db.select({ pathname: media.pathname }).from(media).where(eq(media.id, id))
  if (!row) return new Response("Not found", { status: 404 })

  try {
    const result = await get(row.pathname, {
      access: "private",
      ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
    })
    if (!result) return new Response("Not found", { status: 404 })

    const cacheControl = "public, max-age=300, stale-while-revalidate=86400"
    if (result.statusCode === 304) {
      return new Response(null, { status: 304, headers: { ETag: result.blob.etag, "Cache-Control": cacheControl } })
    }
    return new Response(result.stream, {
      headers: {
        "Content-Type": result.blob.contentType,
        ETag: result.blob.etag,
        "Cache-Control": cacheControl,
      },
    })
  } catch (error) {
    console.error("Failed to serve media:", error)
    return new Response("Error", { status: 500 })
  }
}
