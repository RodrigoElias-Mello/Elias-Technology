import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PrivacyContent } from "@/components/site/privacy-content"
import { getPublishedContent } from "@/lib/cms/content"
import { buildMetadata } from "@/lib/seo"

type Params = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params
  if (lang !== "en" && lang !== "es") return {}
  const { settings } = await getPublishedContent()
  return buildMetadata(lang, "privacy", settings)
}

export default async function LocalePrivacyPage({ params }: Params) {
  const { lang } = await params
  if (lang !== "en" && lang !== "es") notFound()
  const content = await getPublishedContent()
  return <PrivacyContent lang={lang} content={content} />
}
