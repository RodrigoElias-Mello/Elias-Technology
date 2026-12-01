import type { Lang } from "@/lib/i18n"
import type { SiteContent } from "@/lib/cms/sections"
import { buildWhatsappLink } from "@/lib/cms/settings"
import type { PageKind } from "@/lib/locale"
import { EventTracker } from "./event-tracker"
import { SiteFooter } from "./site-footer"
import { SiteNav } from "./site-nav"
import { WhatsappFab } from "./whatsapp-fab"

export function SiteShell({
  lang,
  kind,
  content,
  track = true,
  children,
}: {
  lang: Lang
  kind: PageKind
  content: SiteContent
  track?: boolean
  children: React.ReactNode
}) {
  const t = content.dictionaries[lang]
  const { settings } = content
  const whatsappHref = buildWhatsappLink(settings.whatsappDigits, t.waMessage)

  return (
    <>
      <SiteNav lang={lang} kind={kind} items={t.nav} cta={t.navCta} whatsappHref={whatsappHref} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter lang={lang} kind={kind} t={t} settings={settings} whatsappHref={whatsappHref} />
      <WhatsappFab href={whatsappHref} label={t.contact.form.whatsappButton} />
      {track ? <EventTracker lang={lang} /> : null}
    </>
  )
}
