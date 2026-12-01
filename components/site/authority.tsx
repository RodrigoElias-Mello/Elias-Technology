import type { Dict } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { container, pad, SectionHeader } from "./primitives"
import { cn } from "@/lib/utils"

export function Authority({ authority }: { authority: Dict["authority"] }) {
  return (
    <section aria-labelledby="authority-title" className="border-b border-border py-20 lg:py-28">
      <div className={container}>
        <SectionHeader index="01" kicker={authority.kicker} title={authority.title} subtitle={authority.subtitle} />
        <span id="authority-title" className="sr-only">
          {authority.kicker}
        </span>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {authority.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className="flex flex-col gap-10 bg-card p-6 lg:p-8">
              <span aria-hidden="true" className="font-mono text-xs text-primary">
                {pad(i + 1)}
              </span>
              <div>
                <h3 className={cn("text-lg font-semibold tracking-tight")}>{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
