import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Dict } from "@/lib/i18n"
import type { SiteSettings } from "@/lib/cms/settings"
import { Reveal } from "./reveal"
import { buttonVariants, container, Kicker } from "./primitives"

export function Founder({
  founder,
  settings,
  whatsappHref,
}: {
  founder: Dict["founder"]
  settings: SiteSettings
  whatsappHref: string
}) {
  return (
    <section id="sobre" aria-labelledby="founder-title" className="border-b border-border py-20 lg:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-8 rounded-lg border border-border bg-card p-6 sm:p-8">
            <div className="relative aspect-[6/5] overflow-hidden rounded-md bg-muted">
              <Image
                src="/images/founder.jpg"
                alt={founder.name}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[70%_center]"
              />
            </div>
            <dl className="grid gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{founder.kicker}</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight">{founder.name}</dd>
              </div>
              <div>
                <dd className="text-muted-foreground">{founder.role}</dd>
              </div>
              <div>
                <dd className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{settings.location}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Kicker index="06">{founder.kicker}</Kicker>
          <h2 id="founder-title" className="sr-only">
            {founder.name}
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            {founder.bio.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-pretty text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
                    : "text-pretty leading-relaxed text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonVariants.primary}>
              {founder.cta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            {settings.linkedin ? (
              <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className={buttonVariants.outline}>
                LinkedIn
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
