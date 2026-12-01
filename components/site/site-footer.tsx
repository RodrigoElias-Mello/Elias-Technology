import Link from "next/link"
import type { Dict, Lang } from "@/lib/i18n"
import type { SiteSettings } from "@/lib/cms/settings"
import { homePath, privacyPath, type PageKind } from "@/lib/locale"
import { LogoMark } from "./logo"
import { container } from "./primitives"

export function SiteFooter({
  lang,
  kind,
  t,
  settings,
  whatsappHref,
}: {
  lang: Lang
  kind: PageKind
  t: Pick<Dict, "nav" | "footer" | "privacy">
  settings: SiteSettings
  whatsappHref: string
}) {
  const base = kind === "home" ? "" : homePath(lang)
  const year = new Date().getFullYear()
  const linkClass = "text-ink-muted transition-colors hover:text-ink-foreground"

  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <LogoMark className="size-8 text-ink-foreground" />
            <span className="text-lg font-semibold tracking-tight">Elias Technology</span>
          </div>
          <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-ink-muted">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.nav} className="md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">{t.footer.nav}</p>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {t.nav.map((item) => (
              <li key={item.href}>
                <a href={`${base}${item.href}`} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">{t.footer.contact}</p>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp · {settings.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className={`${linkClass} break-all`}>
                {settings.email}
              </a>
            </li>
            {settings.linkedin ? (
              <li>
                <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                </a>
              </li>
            ) : null}
            <li>
              <Link href={privacyPath(lang)} className={linkClass}>
                {t.privacy.title}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={container}>
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-[13.5vw] font-semibold leading-[0.8] tracking-tighter text-ink-foreground/[0.07] xl:text-[11.5rem]"
        >
          Elias Technology
        </p>
      </div>

      <div className="border-t border-ink-border">
        <div
          className={`${container} flex flex-col gap-2 py-6 font-mono text-[11px] uppercase tracking-wider text-ink-muted sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>
            © {year} Elias Technology · {t.footer.rights}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
