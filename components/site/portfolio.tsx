"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import type { Dict } from "@/lib/i18n"
import { container, pad, SectionHeader } from "./primitives"
import { cn } from "@/lib/utils"

export function Portfolio({ portfolio }: { portfolio: Dict["portfolio"] }) {
  const [active, setActive] = useState("all")

  const categories = useMemo(() => {
    const seen = new Map<string, string>()
    for (const c of portfolio.cases) if (!seen.has(c.category)) seen.set(c.category, c.tag)
    return [{ id: "all", label: portfolio.all }, ...Array.from(seen, ([id, label]) => ({ id, label }))]
  }, [portfolio])

  const filtered = active === "all" ? portfolio.cases : portfolio.cases.filter((p) => p.category === active)

  return (
    <section id="projetos" aria-label={portfolio.kicker} className="border-b border-border bg-muted/60 py-20 lg:py-28">
      <div className={container}>
        <SectionHeader index="03" kicker={portfolio.kicker} title={portfolio.title} subtitle={portfolio.subtitle} />

        {categories.length > 2 ? (
          <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label={portfolio.kicker}>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={active === c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "h-9 rounded-md border px-4 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active === c.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-input bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {filtered.map((p) => {
            const index = portfolio.cases.indexOf(p) + 1
            return (
              <li key={p.id} className="flex flex-col bg-card">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- CMS media is served by a same-origin route
                  <img
                    src={p.image}
                    alt={p.imageAlt || p.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full border-b border-border object-cover"
                  />
                ) : null}
                <article className="flex flex-1 flex-col p-6 lg:p-8">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
                    <span className="text-primary">{pad(index)}</span>
                    <span className="text-muted-foreground">{p.tag}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-primary"
                      >
                        {p.name}
                        <ArrowUpRight className="size-5" aria-hidden="true" />
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>

                  <dl className="mt-6 flex flex-col gap-4 text-sm">
                    <CaseRow label={portfolio.labels.problem} value={p.problem} />
                    <CaseRow label={portfolio.labels.strategy} value={p.strategy} />
                    <CaseRow label={portfolio.labels.solution} value={p.solution} />
                    <CaseRow label={portfolio.labels.delivery} value={p.delivery} />
                  </dl>

                  <div className="mt-auto pt-6">
                    <p className="sr-only">{portfolio.labels.tech}</p>
                    <ul className="flex flex-wrap gap-1.5 border-t border-border pt-5">
                      {p.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">{portfolio.note}</p>
      </div>
    </section>
  )
}

function CaseRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
      <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
      <dd className="leading-relaxed">{value}</dd>
    </div>
  )
}
