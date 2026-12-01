import "../globals.css"
import { notFound } from "next/navigation"
import { RootDocument } from "@/components/site/root-document"
import { INTL_LOCALES } from "@/lib/locale"
import { siteViewport } from "@/lib/seo"

export const viewport = siteViewport
export const dynamicParams = false

export function generateStaticParams() {
  return INTL_LOCALES.map((lang) => ({ lang }))
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params
  if (lang !== "en" && lang !== "es") notFound()
  return <RootDocument lang={lang}>{children}</RootDocument>
}
