import type { Metadata } from "next"
import { PrivacyContent } from "@/components/site/privacy-content"
import { getPublishedContent } from "@/lib/cms/content"
import { buildMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublishedContent()
  return buildMetadata("pt", "privacy", settings)
}

export default async function PrivacyPage() {
  const content = await getPublishedContent()
  return <PrivacyContent lang="pt" content={content} />
}
