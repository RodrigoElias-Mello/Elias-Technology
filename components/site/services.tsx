import { ArrowRight } from "lucide-react"
import type { Dict } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { buttonVariants, container, pad, SectionHeader } from "./primitives"

export function Services({ services }: { services: Dict["services"] }) {
  return (
    <section id="servicos" aria-label={services.kicker} className="border-b border-border py-20 lg:py-28">
      <div className={container}>
        <SectionHeader index="02" kicker={services.kicker} title={services.title} subtitle={services.subtitle} />

        <ol className="mt-14 border-b border-border">
          {services.items.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              className="grid gap-6 border-t border-border py-8 transition-colors hover:bg-card md:grid-cols-12 md:gap-10 md:px-4 lg:py-10"
            >
              <span aria-hidden="true" className="font-mono text-sm text-primary md:col-span-1">
                {pad(i + 1)}
              </span>
              <div className="md:col-span-5">
                <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">{s.name}</h3>
                <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
              <dl className="grid gap-5 text-sm sm:grid-cols-2 md:col-span-6">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {services.problemLabel}
                  </dt>
                  <dd className="mt-2 leading-relaxed">{s.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-primary">{services.benefitLabel}</dt>
                  <dd className="mt-2 leading-relaxed">{s.benefit}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10">
          <a href="#contato" className={buttonVariants.accent}>
            {services.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
