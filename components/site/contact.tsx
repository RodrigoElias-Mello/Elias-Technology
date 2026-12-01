import { ArrowUpRight, Mail, MessageCircle } from "lucide-react"
import type { Dict, Lang } from "@/lib/i18n"
import type { SiteSettings } from "@/lib/cms/settings"
import { privacyPath } from "@/lib/locale"
import { ContactForm } from "./contact-form"
import { container, Kicker } from "./primitives"

export function Contact({
  lang,
  contact,
  privacy,
  settings,
  whatsappHref,
}: {
  lang: Lang
  contact: Dict["contact"]
  privacy: Dict["privacy"]
  settings: SiteSettings
  whatsappHref: string
}) {
  return (
    <section id="contato" aria-labelledby="contact-title" className="bg-ink py-20 text-ink-foreground lg:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-5">
          <Kicker index="08" className="text-ink-muted">
            {contact.kicker}
          </Kicker>
          <h2
            id="contact-title"
            className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {contact.title}
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-ink-muted">{contact.subtitle}</p>

          <div className="mt-12 border-t border-ink-border pt-8">
            <p className="font-semibold">{contact.directTitle}</p>
            <p className="mt-1 text-sm text-ink-muted">{contact.directDesc}</p>
            <ul className="mt-6 flex flex-col">
              <li className="border-t border-ink-border">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                    {settings.whatsappDisplay}
                  </span>
                  <ArrowUpRight className="size-4 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
              <li className="border-y border-ink-border">
                <a
                  href={`mailto:${settings.email}`}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{settings.email}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm
            lang={lang}
            form={contact.form}
            privacy={{
              consentLabel: privacy.consentLabel,
              linkLabel: privacy.linkLabel,
              errorConsent: privacy.errorConsent,
              errorRate: privacy.errorRate,
            }}
            privacyHref={privacyPath(lang)}
            whatsappDigits={settings.whatsappDigits}
          />
        </div>
      </div>
    </section>
  )
}
