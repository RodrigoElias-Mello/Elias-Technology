import { ArrowDownRight, ArrowRight } from "lucide-react"
import type { Dict } from "@/lib/i18n"
import type { SiteSettings } from "@/lib/cms/settings"
import { buttonVariants, container, pad } from "./primitives"
import { cn } from "@/lib/utils"

export function Hero({ hero, settings }: { hero: Dict["hero"]; settings: SiteSettings }) {
  return (
    <section id="topo" aria-labelledby="hero-title" className="border-b border-border">
      <div className={cn(container, "pb-14 pt-28 lg:pb-20 lg:pt-36")}>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            {hero.badge}
          </span>
          <span>{settings.location}</span>
        </div>

        <h1
          id="hero-title"
          className="mt-8 max-w-6xl text-balance text-[2.6rem] font-semibold leading-[1] tracking-tighter sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          {hero.title} <span className="text-primary">{hero.titleAccent}</span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            {hero.subtitle}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <a href="#contato" className={buttonVariants.primary}>
              {hero.ctaPrimary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#projetos" className={buttonVariants.outline}>
              {hero.ctaSecondary}
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-2 border-t border-border md:grid-cols-4">
        {hero.trust.map((item, i) => (
          <li
            key={item}
            className={cn(
              "flex items-center gap-3 border-border px-5 py-5 text-sm sm:px-8",
              i % 2 === 0 && "border-r",
              i < 2 && "border-b md:border-b-0",
              "md:border-r md:last:border-r-0",
            )}
          >
            <span aria-hidden="true" className="font-mono text-xs text-primary">
              {pad(i + 1)}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
