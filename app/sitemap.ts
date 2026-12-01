import type { MetadataRoute } from "next"
import { languageAlternates, LOCALES, pathFor, SITE_URL, type PageKind } from "@/lib/locale"

export default function sitemap(): MetadataRoute.Sitemap {
  const kinds: PageKind[] = ["home", "privacy"]
  return kinds.flatMap((kind) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}${pathFor(kind, lang)}`,
      lastModified: new Date(),
      changeFrequency: kind === "home" ? ("monthly" as const) : ("yearly" as const),
      priority: kind === "home" ? (lang === "pt" ? 1 : 0.8) : 0.3,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(kind)).map(([code, path]) => [code, `${SITE_URL}${path}`]),
        ),
      },
    })),
  )
}
