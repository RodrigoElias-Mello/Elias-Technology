import type { Dict } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { container, pad, SectionHeader } from "./primitives"

export function Differentials({ differentials }: { differentials: Dict["differentials"] }) {
  return (
    <section aria-label={differentials.kicker} className="bg-ink py-20 text-ink-foreground lg:py-28">
      <div className={container}>
        <SectionHeader
          tone="ink"
          index="04"
          kicker={differentials.kicker}
          title={differentials.title}
          subtitle={differentials.subtitle}
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
          {differentials.items.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 3) * 60} className="flex flex-col gap-8 bg-ink p-6 lg:p-8">
              <span aria-hidden="true" className="font-mono text-xs text-primary">
                {pad(i + 1)}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
