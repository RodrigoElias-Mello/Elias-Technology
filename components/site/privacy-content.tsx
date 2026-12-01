import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Lang } from "@/lib/i18n"
import type { SiteContent } from "@/lib/cms/sections"
import { homePath, uiStrings } from "@/lib/locale"
import { container } from "./primitives"
import { SiteShell } from "./site-shell"

export function PrivacyContent({ lang, content }: { lang: Lang; content: SiteContent }) {
  const p = content.dictionaries[lang].privacy
  const { settings } = content

  return (
    <SiteShell lang={lang} kind="privacy" content={content}>
      <article className={`${container} max-w-3xl py-28 sm:py-36`}>
        <Link
          href={homePath(lang)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {uiStrings[lang].backHome}
        </Link>
        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.updated}</p>
        <p className="mt-6 text-pretty leading-relaxed text-foreground/85">{p.intro}</p>
        <div className="mt-10 flex flex-col gap-8">
          {p.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-medium">{section.title}</h2>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          <a href={`mailto:${settings.email}`} className="text-foreground underline underline-offset-4">
            {settings.email}
          </a>
        </p>
      </article>
    </SiteShell>
  )
}
