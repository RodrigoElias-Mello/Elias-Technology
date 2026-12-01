import { Analytics } from "@vercel/analytics/next"
import type { Lang } from "@/lib/i18n"
import { fontVariables } from "@/lib/fonts"
import { htmlLang, SITE_URL } from "@/lib/locale"
import { site } from "@/lib/site"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description:
    "Estúdio de desenvolvimento digital: landing pages, sites institucionais e comerciais, e-commerce, automação de processos, redesign e soluções web.",
  founder: { "@type": "Person", name: site.founder },
  areaServed: "BR",
  availableLanguage: ["Portuguese", "English", "Spanish"],
  email: site.email,
  telephone: `+${site.whatsappDigits}`,
  url: SITE_URL,
  knowsAbout: ["Web Development", "Landing Pages", "Next.js", "React", "TypeScript", "UI/UX Design", "SEO"],
}

export function RootDocument({
  lang,
  children,
  structuredData = true,
}: {
  lang: Lang
  children: React.ReactNode
  structuredData?: boolean
}) {
  return (
    <html lang={htmlLang[lang]} className={`bg-background ${fontVariables}`}>
      <body className="font-sans antialiased">
        {structuredData ? (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        ) : null}
        {children}
        {process.env.NODE_ENV === "production" ? <Analytics /> : null}
      </body>
    </html>
  )
}
