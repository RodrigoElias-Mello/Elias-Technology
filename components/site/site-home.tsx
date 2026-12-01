import type { Lang } from "@/lib/i18n"
import type { SiteContent } from "@/lib/cms/sections"
import { buildWhatsappLink } from "@/lib/cms/settings"
import { Authority } from "./authority"
import { Contact } from "./contact"
import { Differentials } from "./differentials"
import { Faq } from "./faq"
import { Founder } from "./founder"
import { Hero } from "./hero"
import { Methodology } from "./methodology"
import { Portfolio } from "./portfolio"
import { Services } from "./services"
import { SiteShell } from "./site-shell"

export function SiteHome({ lang, content, track = true }: { lang: Lang; content: SiteContent; track?: boolean }) {
  const t = content.dictionaries[lang]
  const { settings } = content
  const whatsappHref = buildWhatsappLink(settings.whatsappDigits, t.waMessage)

  return (
    <SiteShell lang={lang} kind="home" content={content} track={track}>
      <Hero hero={t.hero} settings={settings} />
      <Authority authority={t.authority} />
      <Services services={t.services} />
      <Portfolio portfolio={t.portfolio} />
      <Differentials differentials={t.differentials} />
      <Methodology methodology={t.methodology} howItWorks={t.howItWorks} />
      <Founder founder={t.founder} settings={settings} whatsappHref={whatsappHref} />
      <Faq faq={t.faq} />
      <Contact lang={lang} contact={t.contact} privacy={t.privacy} settings={settings} whatsappHref={whatsappHref} />
    </SiteShell>
  )
}
