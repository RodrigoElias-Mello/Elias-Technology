import type { Metadata } from "next"
import { SiteHome } from "@/components/site/site-home"
import { getPublishedContent } from "@/lib/cms/content"
import { buildMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublishedContent()
  return buildMetadata("pt", "home", settings)
}

export default async function HomePage() {
  const content = await getPublishedContent()
  return <SiteHome lang="pt" content={content} />
}
