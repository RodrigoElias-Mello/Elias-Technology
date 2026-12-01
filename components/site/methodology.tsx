import type { Dict } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { container, pad, SectionHeader } from "./primitives"

export function Methodology({
  methodology,
  howItWorks,
}: {
  methodology: Dict["methodology"]
  howItWorks: Dict["howItWorks"]
}) {
  return (
    <section id="processo" aria-label={methodology.kicker} className="border-b border-border py-20 lg:py-28">
      <div className={container}>
        <SectionHeader index="05" kicker={methodology.kicker} title={methodology.title} subtitle={methodology.subtitle} />

        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {methodology.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 60} className="border-t border-foreground pt-6">
              <span className="font-mono text-4xl font-medium tracking-tight text-primary">{s.n || pad(i + 1)}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <div id="como-funciona" className="mt-20 rounded-lg border border-border bg-card p-6 sm:p-8 lg:mt-28 lg:p-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{howItWorks.kicker}</p>
              <h3 className="mt-4 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{howItWorks.title}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{howItWorks.subtitle}</p>
            </div>
            <ol className="flex flex-col lg:col-span-7">
              {howItWorks.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0">
                  <span aria-hidden="true" className="font-mono text-sm text-primary">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
