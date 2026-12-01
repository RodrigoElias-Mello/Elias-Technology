import type { Metadata, Viewport } from "next"
import type { Lang } from "@/lib/i18n"
import type { SiteSettings } from "@/lib/cms/settings"
import { languageAlternates, localeSeo, ogLocale, pathFor, SITE_URL, type PageKind } from "@/lib/locale"

export const siteViewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f7f5f0",
}

export function buildMetadata(lang: Lang, kind: PageKind, settings: SiteSettings): Metadata {
  const isHome = kind === "home"
  const seo =
    lang === "pt"
      ? {
          title: settings.seoTitle,
          description: settings.seoDescription,
          privacyTitle: "Política de Privacidade",
          privacyDescription: "Como a Elias Technology coleta, usa e protege os seus dados pessoais (LGPD).",
        }
      : localeSeo[lang]

  const title = isHome ? { absolute: seo.title } : seo.privacyTitle
  const description = isHome ? seo.description : seo.privacyDescription
  const path = pathFor(kind, lang)

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "Elias Technology",
    authors: [{ name: "Rodrigo Elias" }],
    creator: "Rodrigo Elias",
    alternates: { canonical: path, languages: languageAlternates(kind) },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: Object.entries(ogLocale)
        .filter(([code]) => code !== lang)
        .map(([, value]) => value),
      url: path,
      siteName: "Elias Technology",
      title: isHome ? seo.title : `${seo.privacyTitle} | Elias Technology`,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Elias Technology" }],
    },
    twitter: {
      card: "summary_large_image",
      title: isHome ? seo.title : `${seo.privacyTitle} | Elias Technology`,
      description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: "/apple-icon.png",
    },
  }
}
