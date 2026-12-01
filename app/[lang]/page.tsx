import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHome } from "@/components/site/site-home"
import { getPublishedContent } from "@/lib/cms/content"
import { buildMetadata } from "@/lib/seo"

type Params = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params
  if (lang !== "en" && lang !== "es") return {}
  const { settings } = await getPublishedContent()
  return buildMetadata(lang, "home", settings)
}

export default async function LocaleHomePage({ params }: Params) {
  const { lang } = await params
  if (lang !== "en" && lang !== "es") notFound()
  const content = await getPublishedContent()
  return <SiteHome lang={lang} content={content} />
}
